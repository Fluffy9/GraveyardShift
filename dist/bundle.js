(()=>{var zE=Object.defineProperty;var ai=(n,e)=>{for(var t in e)zE(n,t,{get:e[t],enumerable:!0})};var nv=0,a0=1,iv=2;var l0=0,Zc=1,sv=2,ol=3,fs=0,In=1,Ii=2,Fo=0,al=1,ps=2,c0=3,u0=4,rv=5;var Bo=100,ov=101,av=102,lv=103,cv=104,uv=200,hv=201,dv=202,fv=203,h0=204,d0=205,pv=206,mv=207,gv=208,xv=209,_v=210,yv=211,vv=212,bv=213,Mv=214,td=0,nd=1,id=2,Va=3,sd=4,rd=5,od=6,ad=7,f0=0,Sv=1,wv=2,ms=0,p0=1,m0=2,g0=3,x0=4,_0=5,y0=6,v0=7,Ym="attached",Ev="detached",b0=300,Ho=301,ll=302,Ad=303,Rd=304,kr=1e3,Ai=1001,Wa=1002,mt=1003,Cd=1004;var zo=1005;var dn=1006,cl=1007;var Pi=1008;var ii=1009,M0=1010,S0=1011,ul=1012,Id=1013,Ki=1014,di=1015,fi=1016,Pd=1017,Ld=1018,Go=1020,w0=35902,E0=35899,T0=1021,A0=1022,Li=1023,qs=1026,nr=1027,Nd=1028,Dd=1029,Gr=1030,Od=1031;var kd=1033,Jc=33776,Qc=33777,eu=33778,tu=33779,Ud=35840,Fd=35841,Bd=35842,Hd=35843,zd=36196,Gd=37492,Vd=37496,Wd=37488,Xd=37489,nu=37490,qd=37491,$d=37808,Yd=37809,Kd=37810,jd=37811,Zd=37812,Jd=37813,Qd=37814,ef=37815,tf=37816,nf=37817,sf=37818,rf=37819,of=37820,af=37821,lf=36492,cf=36494,uf=36495,hf=36283,df=36284,iu=36285,ff=36286;var Ao=2300,Ro=2301,Qh=2302,Km=2303,jm=2400,Zm=2401,Jm=2402,Tv=2500;var R0=0,su=1,hl=2,Av=3200;var ru=0,Rv=1,ir="",Ut="srgb",Cn="srgb-linear",Rc="linear",vt="srgb";var ed=7680;var Cv=519,Iv=512,Pv=513,Lv=514,C0=515,Nv=516,Dv=517,I0=518,P0=519,L0=35044;var N0="300 es",Ri=2e3,Xa=2001;function GE(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function VE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ov(){let n=qa("canvas");return n.style.display="block",n}var dy={},$a=null;function Cc(...n){let e="THREE."+n.shift();$a?$a("log",e,...n):console.log(e,...n)}function kv(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=kv(n);let e="THREE."+n.shift();if($a)$a("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=kv(n);let e="THREE."+n.shift();if($a)$a("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function To(...n){let e=n.join(" ");e in dy||(dy[e]=!0,Ge(...n))}function Uv(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Fv={[td]:td,[id]:od,[sd]:sd,[Va]:rd,[nd]:nd,[od]:id,[ad]:ad,[rd]:Va},cs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fy=1234567,Tc=Math.PI/180,Co=180/Math.PI;function gs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function D0(n,e){return(n%e+e)%e}function WE(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function XE(n,e,t){return n!==e?(t-n)/(e-n):0}function Ac(n,e,t){return(1-t)*n+t*e}function qE(n,e,t,i){return Ac(n,e,1-Math.exp(-t*i))}function $E(n,e=1){return e-Math.abs(D0(n,e*2)-e)}function YE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function KE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jE(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ZE(n,e){return n+Math.random()*(e-n)}function JE(n){return n*(.5-Math.random())}function QE(n){n!==void 0&&(fy=n);let e=fy+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function eT(n){return n*Tc}function tT(n){return n*Co}function nT(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function iT(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function O0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sT(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*u,a*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function k0(n,e){if(e.constructor===Float32Array)return n;let t=pf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function U0(n,e){if(e.constructor===Float32Array)return n;let t=pf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Je={DEG2RAD:Tc,RAD2DEG:Co,generateUUID:gs,clamp:lt,euclideanModulo:D0,mapLinear:WE,inverseLerp:XE,lerp:Ac,damp:qE,pingpong:$E,smoothstep:YE,smootherstep:KE,randInt:jE,randFloat:ZE,randFloatSpread:JE,seededRandom:QE,degToRad:eT,radToDeg:tT,isPowerOfTwo:nT,ceilPowerOfTwo:iT,floorPowerOfTwo:O0,setQuaternionFromProperEuler:sT,normalize:U0,denormalize:k0},ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),w=Math.sin(y);m=Math.sin(m*y)/w,a=Math.sin(a*y)/w,l=l*m+d*a,c=c*m+f*a,u=u*m+p*a,h=h*m+v*a}else{l=l*m+d*a,c=c*m+f*a,u=u*m+p*a,h=h*m+v*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(py.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(py.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mm.copy(this).projectOnVector(e),this.sub(Mm)}reflect(e){return this.sub(Mm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mm=new L,py=new $n,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],v=s[0],g=s[3],m=s[6],y=s[1],w=s[4],b=s[7],A=s[2],T=s[5],_=s[8];return r[0]=o*v+a*y+l*A,r[3]=o*g+a*w+l*T,r[6]=o*m+a*b+l*_,r[1]=c*v+u*y+h*A,r[4]=c*g+u*w+h*T,r[7]=c*m+u*b+h*_,r[2]=d*v+f*y+p*A,r[5]=d*g+f*w+p*T,r[8]=d*m+f*b+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return To("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sm.makeScale(e,t)),this}rotate(e){return To("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sm.makeRotation(-e)),this}translate(e,t){return To("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sm=new Ze,my=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gy=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rT(){let n={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Ga(s.r),s.g=Ga(s.g),s.b=Ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ir?Rc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cn]:{primaries:e,whitePoint:i,transfer:Rc,toXYZ:my,fromXYZ:gy,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:my,fromXYZ:gy,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var at=rT();function Xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wa,ld=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wa===void 0&&(wa=qa("canvas")),wa.width=e.width,wa.height=e.height;let s=wa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xs(t[i]/255)*255):t[i]=Xs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},oT=0,Ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wm(s[o].image)):r.push(wm(s[o]))}else r=wm(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function wm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ld.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var aT=0,Em=new L,fn=class n extends cs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ai,s=Ai,r=dn,o=Pi,a=Li,l=ii,c=n.DEFAULT_ANISOTROPY,u=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aT++}),this.uuid=gs(),this.name="",this.source=new Ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Em).x}get height(){return this.source.getSize(Em).y}get depth(){return this.source.getSize(Em).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==b0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kr:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kr:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=b0;fn.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(f+1)/2,A=(m+1)/2,T=(u+d)/4,_=(h+v)/4,E=(p+g)/4;return w>b&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=_/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=E/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cd=class extends cs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ya(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends cd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ic=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ud=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,v,g)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ea.setFromMatrixColumn(e,0).length(),r=1/Ea.setFromMatrixColumn(e,1).length(),o=1/Ea.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lT,e,cT)}lookAt(e,t,i){let s=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),Ir.crossVectors(i,li),Ir.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Ir.crossVectors(i,li)),Ir.normalize(),Eh.crossVectors(li,Ir),s[0]=Ir.x,s[4]=Eh.x,s[8]=li.x,s[1]=Ir.y,s[5]=Eh.y,s[9]=li.y,s[2]=Ir.z,s[6]=Eh.z,s[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],y=i[3],w=i[7],b=i[11],A=i[15],T=s[0],_=s[4],E=s[8],U=s[12],I=s[1],F=s[5],H=s[9],X=s[13],D=s[2],q=s[6],Z=s[10],$=s[14],ce=s[3],j=s[7],re=s[11],ae=s[15];return r[0]=o*T+a*I+l*D+c*ce,r[4]=o*_+a*F+l*q+c*j,r[8]=o*E+a*H+l*Z+c*re,r[12]=o*U+a*X+l*$+c*ae,r[1]=u*T+h*I+d*D+f*ce,r[5]=u*_+h*F+d*q+f*j,r[9]=u*E+h*H+d*Z+f*re,r[13]=u*U+h*X+d*$+f*ae,r[2]=p*T+v*I+g*D+m*ce,r[6]=p*_+v*F+g*q+m*j,r[10]=p*E+v*H+g*Z+m*re,r[14]=p*U+v*X+g*$+m*ae,r[3]=y*T+w*I+b*D+A*ce,r[7]=y*_+w*F+b*q+A*j,r[11]=y*E+w*H+b*Z+A*re,r[15]=y*U+w*X+b*$+A*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15],y=l*f-c*d,w=a*f-c*h,b=a*d-l*h,A=o*f-c*u,T=o*d-l*u,_=o*h-a*u;return t*(v*y-g*w+m*b)-i*(p*y-g*A+m*T)+s*(p*w-v*A+m*_)-r*(p*b-v*T+g*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=t*a-i*o,w=t*l-s*o,b=t*c-r*o,A=i*l-s*a,T=i*c-r*a,_=s*c-r*l,E=u*v-h*p,U=u*g-d*p,I=u*m-f*p,F=h*g-d*v,H=h*m-f*v,X=d*m-f*g,D=y*X-w*H+b*F+A*I-T*U+_*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/D;return e[0]=(a*X-l*H+c*F)*q,e[1]=(s*H-i*X-r*F)*q,e[2]=(v*_-g*T+m*A)*q,e[3]=(d*T-h*_-f*A)*q,e[4]=(l*I-o*X-c*U)*q,e[5]=(t*X-s*I+r*U)*q,e[6]=(g*b-p*_-m*w)*q,e[7]=(u*_-d*b+f*w)*q,e[8]=(o*H-a*I+c*E)*q,e[9]=(i*I-t*H-r*E)*q,e[10]=(p*T-v*b+m*y)*q,e[11]=(h*b-u*T-f*y)*q,e[12]=(a*U-o*F-l*E)*q,e[13]=(t*F-i*U+s*E)*q,e[14]=(v*w-p*A-g*y)*q,e[15]=(u*A-h*w+d*y)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,v=o*u,g=o*h,m=a*h,y=l*c,w=l*u,b=l*h,A=i.x,T=i.y,_=i.z;return s[0]=(1-(v+m))*A,s[1]=(f+b)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(d+m))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(p+w)*_,s[9]=(g-y)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ea.set(s[0],s[1],s[2]).length(),a=Ea.set(s[4],s[5],s[6]).length(),l=Ea.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wi.copy(this);let c=1/o,u=1/a,h=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=h,Wi.elements[9]*=h,Wi.elements[10]*=h,t.setFromRotationMatrix(Wi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ri,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Ri)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Xa)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ri,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Ri)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Xa)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ea=new L,Wi=new Ke,lT=new L(0,0,0),cT=new L(1,1,1),Ir=new L,Eh=new L,li=new L,xy=new Ke,_y=new $n,$i=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xy,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _y.setFromEuler(this),this.setFromQuaternion(_y,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uT=0,yy=new L,Ta=new $n,Fs=new Ke,Th=new L,pc=new L,hT=new L,dT=new $n,vy=new L(1,0,0),by=new L(0,1,0),My=new L(0,0,1),Sy={type:"added"},fT={type:"removed"},Aa={type:"childadded",child:null},Tm={type:"childremoved",child:null},Bt=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uT++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new $i,i=new $n,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ze}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.premultiply(Ta),this}rotateX(e){return this.rotateOnAxis(vy,e)}rotateY(e){return this.rotateOnAxis(by,e)}rotateZ(e){return this.rotateOnAxis(My,e)}translateOnAxis(e,t){return yy.copy(e).applyQuaternion(this.quaternion),this.position.add(yy.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vy,e)}translateY(e){return this.translateOnAxis(by,e)}translateZ(e){return this.translateOnAxis(My,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Th.copy(e):Th.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(pc,Th,this.up):Fs.lookAt(Th,pc,this.up),this.quaternion.setFromRotationMatrix(Fs),s&&(Fs.extractRotation(s.matrixWorld),Ta.setFromRotationMatrix(Fs),this.quaternion.premultiply(Ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sy),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fT),Tm.child=e,this.dispatchEvent(Tm),Tm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sy),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pc,e,hT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pc,dT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bt.DEFAULT_UP=new L(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pe=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},pT={type:"move"},ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pT)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},Ah={h:0,s:0,l:0};function Am(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var de=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=D0(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Am(o,r,e+1/3),this.g=Am(o,r,e),this.b=Am(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=Bv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}copyLinearToSRGB(e){return this.r=Ga(e.r),this.g=Ga(e.g),this.b=Ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return at.workingToColorSpace(Un.copy(this),e),Math.round(lt(Un.r*255,0,255))*65536+Math.round(lt(Un.g*255,0,255))*256+Math.round(lt(Un.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Un.copy(this),t);let i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Ut){at.workingToColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,s=Un.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(Ah);let i=Ac(Pr.h,Ah.h,t),s=Ac(Pr.s,Ah.s,t),r=Ac(Pr.l,Ah.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new de;de.NAMES=Bv;var Pc=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new de(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Za=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xi=new L,Bs=new L,Rm=new L,Hs=new L,Ra=new L,Ca=new L,wy=new L,Cm=new L,Im=new L,Pm=new L,Lm=new Tt,Nm=new Tt,Dm=new Tt,Ws=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xi.subVectors(e,t),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xi.subVectors(s,t),Bs.subVectors(i,t),Rm.subVectors(e,t);let o=Xi.dot(Xi),a=Xi.dot(Bs),l=Xi.dot(Rm),c=Bs.dot(Bs),u=Bs.dot(Rm),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hs)===null?!1:Hs.x>=0&&Hs.y>=0&&Hs.x+Hs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hs.x),l.addScaledVector(o,Hs.y),l.addScaledVector(a,Hs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Lm.setScalar(0),Nm.setScalar(0),Dm.setScalar(0),Lm.fromBufferAttribute(e,t),Nm.fromBufferAttribute(e,i),Dm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lm,r.x),o.addScaledVector(Nm,r.y),o.addScaledVector(Dm,r.z),o}static isFrontFacing(e,t,i,s){return Xi.subVectors(i,t),Bs.subVectors(e,t),Xi.cross(Bs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),Bs.subVectors(this.a,this.b),Xi.cross(Bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ra.subVectors(s,i),Ca.subVectors(r,i),Cm.subVectors(e,i);let l=Ra.dot(Cm),c=Ca.dot(Cm);if(l<=0&&c<=0)return t.copy(i);Im.subVectors(e,s);let u=Ra.dot(Im),h=Ca.dot(Im);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Ra,o);Pm.subVectors(e,r);let f=Ra.dot(Pm),p=Ca.dot(Pm);if(p>=0&&f<=p)return t.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Ca,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return wy.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(wy,a);let m=1/(g+v+d);return o=v*m,a=d*m,t.copy(i).addScaledVector(Ra,o).addScaledVector(Ca,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qi):qi.fromBufferAttribute(r,o),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rh.copy(i.boundingBox)),Rh.applyMatrix4(e.matrixWorld),this.union(Rh)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mc),Ch.subVectors(this.max,mc),Ia.subVectors(e.a,mc),Pa.subVectors(e.b,mc),La.subVectors(e.c,mc),Lr.subVectors(Pa,Ia),Nr.subVectors(La,Pa),Mo.subVectors(Ia,La);let t=[0,-Lr.z,Lr.y,0,-Nr.z,Nr.y,0,-Mo.z,Mo.y,Lr.z,0,-Lr.x,Nr.z,0,-Nr.x,Mo.z,0,-Mo.x,-Lr.y,Lr.x,0,-Nr.y,Nr.x,0,-Mo.y,Mo.x,0];return!Om(t,Ia,Pa,La,Ch)||(t=[1,0,0,0,1,0,0,0,1],!Om(t,Ia,Pa,La,Ch))?!1:(Ih.crossVectors(Lr,Nr),t=[Ih.x,Ih.y,Ih.z],Om(t,Ia,Pa,La,Ch))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zs=[new L,new L,new L,new L,new L,new L,new L,new L],qi=new L,Rh=new hi,Ia=new L,Pa=new L,La=new L,Lr=new L,Nr=new L,Mo=new L,mc=new L,Ch=new L,Ih=new L,So=new L;function Om(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){So.fromArray(n,r);let a=s.x*Math.abs(So.x)+s.y*Math.abs(So.y)+s.z*Math.abs(So.z),l=e.dot(So),c=t.dot(So),u=i.dot(So);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var on=new L,Ph=new ne,mT=0,Ft=class extends cs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=L0,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?pf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ph.fromBufferAttribute(this,t),Ph.applyMatrix3(e),this.setXY(t,Ph.x,Ph.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):k0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):U0(e,this.array)}};var Lc=class extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Nc=class extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},gT=new hi,gc=new L,km=new L,ei=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gT.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gc.subVectors(e,this.center);let t=gc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(gc,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(km.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gc.copy(e.center).add(km)),this.expandByPoint(gc.copy(e.center).sub(km))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xT=0,Ti=new Ke,Um=new Bt,Na=new L,ci=new hi,xc=new hi,Mn=new L,Gt=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xT++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(GE(e)?Nc:Lc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return Um.lookAt(e),Um.updateMatrix(),this.applyMatrix4(Um.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Na).negate(),this.translate(Na.x,Na.y,Na.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xc.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ci.min,xc.min),ci.expandByPoint(Mn),Mn.addVectors(ci.max,xc.max),ci.expandByPoint(Mn)):(ci.expandByPoint(xc.min),ci.expandByPoint(xc.max))}ci.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(Na.fromBufferAttribute(e,c),Mn.add(Na)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ft(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)a[U]=new L,l[U]=new L;let u=new L,h=new L,d=new L,f=new ne,p=new ne,v=new ne,g=new L,m=new L;function y(U,I,F){c[U]=c[I]=c[F]=1,u.fromBufferAttribute(i,U),h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,F),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,I),v.fromBufferAttribute(r,F),h.sub(u),d.sub(u),p.sub(f),v.sub(f);let H=1/(p.x*v.y-v.x*p.y);isFinite(H)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(H),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(H),a[U].add(g),a[I].add(g),a[F].add(g),l[U].add(m),l[I].add(m),l[F].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,I=w.length;U<I;++U){let F=w[U],H=F.start,X=F.count;for(let D=H,q=H+X;D<q;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new L,A=new L,T=new L,_=new L;function E(U){T.fromBufferAttribute(s,U),_.copy(T);let I=a[U];b.copy(I),b.sub(T.multiplyScalar(T.dot(I))).normalize(),A.crossVectors(_,I);let H=A.dot(l[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,H)}for(let U=0,I=i.count;U<I;++U)c[U]&&E(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new Ft(d,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=L0,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ey(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ey(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ey(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=gs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var qn=new L,Ur=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?pf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Cc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):k0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):U0(e,this.data.array)}},Fm=new L,_T=new L,yT=new Ze,ui=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fm.subVectors(i,t).cross(_T.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Fm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||yT.getNormalMatrix(e),s=this.coplanarPoint(Fm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vT=0,Fn=class extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vT++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=al,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=h0,this.blendDst=d0,this.blendEquation=Bo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ed,this.stencilZFail=ed,this.stencilZPass=ed,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new de().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ja=class extends Fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Da,_c=new L,Oa=new L,ka=new L,Ua=new ne,yc=new ne,Hv=new Ke,Lh=new L,vc=new L,Nh=new L,Ty=new ne,Bm=new ne,Ay=new ne,Dc=class extends Bt{constructor(e=new Ja){if(super(),this.isSprite=!0,this.type="Sprite",Da===void 0){Da=new Gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Io(t,5);Da.setIndex([0,1,2,0,2,3]),Da.setAttribute("position",new Ur(i,3,0,!1)),Da.setAttribute("uv",new Ur(i,2,3,!1))}this.geometry=Da,this.material=e,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oa.setFromMatrixScale(this.matrixWorld),Hv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ka.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oa.multiplyScalar(-ka.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Dh(Lh.set(-.5,-.5,0),ka,o,Oa,s,r),Dh(vc.set(.5,-.5,0),ka,o,Oa,s,r),Dh(Nh.set(.5,.5,0),ka,o,Oa,s,r),Ty.set(0,0),Bm.set(1,0),Ay.set(1,1);let a=e.ray.intersectTriangle(Lh,vc,Nh,!1,_c);if(a===null&&(Dh(vc.set(-.5,.5,0),ka,o,Oa,s,r),Bm.set(0,1),a=e.ray.intersectTriangle(Lh,Nh,vc,!1,_c),a===null))return;let l=e.ray.origin.distanceTo(_c);l<e.near||l>e.far||t.push({distance:l,point:_c.clone(),uv:Ws.getInterpolation(_c,Lh,vc,Nh,Ty,Bm,Ay,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Dh(n,e,t,i,s,r){Ua.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(yc.x=r*Ua.x-s*Ua.y,yc.y=s*Ua.x+r*Ua.y):yc.copy(Ua),n.copy(e),n.x+=yc.x,n.y+=yc.y,n.applyMatrix4(Hv)}var Gs=new L,Hm=new L,Oh=new L,kh=new L,Fr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gs.copy(this.origin).addScaledVector(this.direction,t),Gs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Hm.copy(e).add(t).multiplyScalar(.5),Oh.copy(t).sub(e).normalize(),kh.copy(this.origin).sub(Hm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Oh),a=kh.dot(this.direction),l=-kh.dot(Oh),c=kh.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Hm).addScaledVector(Oh,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gs.subVectors(e.center,this.origin);let i=Gs.dot(this.direction),s=Gs.dot(Gs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gs)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,v=t.y-o.y,g=t.z-o.z,m=i.x-o.x,y=i.y-o.y,w=i.z-o.z,b=Math.abs(l),A=Math.abs(c),T=Math.abs(u),_,E,U,I,F,H,X,D,q,Z,$,ce;if(b>=A&&b>=T?(U=l,H=h,q=p,ce=m,l>=0?(_=c,E=u,I=d,F=f,X=v,D=g,Z=y,$=w):(_=u,E=c,I=f,F=d,X=g,D=v,Z=w,$=y)):A>=T?(U=c,H=d,q=v,ce=y,c>=0?(_=u,E=l,I=f,F=h,X=g,D=p,Z=w,$=m):(_=l,E=u,I=h,F=f,X=p,D=g,Z=m,$=w)):(U=u,H=f,q=g,ce=w,u>=0?(_=l,E=c,I=h,F=d,X=p,D=v,Z=m,$=y):(_=c,E=l,I=d,F=h,X=v,D=p,Z=y,$=m)),U===0)return null;let j=_/U,re=E/U,ae=1/U,He=I-j*H,et=F-re*H,ee=X-j*q,Ee=D-re*q,Ue=Z-j*ce,Xe=$-re*ce,Te=Ue*Ee-Xe*ee,nt=He*Xe-et*Ue,sn=ee*et-Ee*He;if(s){if(Te<0||nt<0||sn<0)return null}else if((Te<0||nt<0||sn<0)&&(Te>0||nt>0||sn>0))return null;let $e=Te+nt+sn;if($e===0)return null;let wt=ae*(Te*H+nt*q+sn*ce);return($e>0?wt<0:wt>0)?null:this.at(wt/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=f0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ry=new Ke,wo=new Fr,Uh=new ei,Cy=new L,Fh=new L,Bh=new L,Hh=new L,zm=new L,zh=new L,Iy=new L,Gh=new L,Ne=class extends Bt{constructor(e=new Gt,t=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){zh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(zm.fromBufferAttribute(h,e),o?zh.addScaledVector(zm,u):zh.addScaledVector(zm.sub(t),u))}t.add(zh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uh.copy(i.boundingSphere),Uh.applyMatrix4(r),wo.copy(e.ray).recast(e.near),!(Uh.containsPoint(wo.origin)===!1&&(wo.intersectSphere(Uh,Cy)===null||wo.origin.distanceToSquared(Cy)>(e.far-e.near)**2))&&(Ry.copy(r).invert(),wo.copy(e.ray).applyMatrix4(Ry),!(i.boundingBox!==null&&wo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,wo)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,A=w;b<A;b+=3){let T=a.getX(b),_=a.getX(b+1),E=a.getX(b+2);s=Vh(this,m,e,i,c,u,h,T,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let y=a.getX(g),w=a.getX(g+1),b=a.getX(g+2);s=Vh(this,o,e,i,c,u,h,y,w,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,A=w;b<A;b+=3){let T=b,_=b+1,E=b+2;s=Vh(this,m,e,i,c,u,h,T,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let y=g,w=g+1,b=g+2;s=Vh(this,o,e,i,c,u,h,y,w,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function bT(n,e,t,i,s,r,o,a){let l;if(e.side===In?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===fs,a),l===null)return null;Gh.copy(a),Gh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Gh);return c<t.near||c>t.far?null:{distance:c,point:Gh.clone(),object:n}}function Vh(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Fh),n.getVertexPosition(l,Bh),n.getVertexPosition(c,Hh);let u=bT(n,e,t,i,Fh,Bh,Hh,Iy);if(u){let h=new L;Ws.getBarycoord(Iy,Fh,Bh,Hh,h),s&&(u.uv=Ws.getInterpolatedAttribute(s,a,l,c,h,new ne)),r&&(u.uv1=Ws.getInterpolatedAttribute(r,a,l,c,h,new ne)),o&&(u.normal=Ws.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Ws.getNormal(Fh,Bh,Hh,d.normal),u.face=d,u.barycoord=h}return u}var bc=new Tt,Py=new Tt,Ly=new Tt,MT=new Tt,Ny=new Ke,Wh=new L,Gm=new ei,Dy=new Ke,Vm=new Fr,Oc=class extends Ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ym,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Wh),this.boundingBox.expandByPoint(Wh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Wh),this.boundingSphere.expandByPoint(Wh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gm.copy(this.boundingSphere),Gm.applyMatrix4(s),e.ray.intersectsSphere(Gm)!==!1&&(Dy.copy(s).invert(),Vm.copy(e.ray).applyMatrix4(Dy),!(this.boundingBox!==null&&Vm.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vm)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ym?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ev?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Py.fromBufferAttribute(s.attributes.skinIndex,e),Ly.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(bc.copy(t),t.set(0,0,0,0)):(bc.set(t.x,t.y,t.z,1),t.set(0,0,0)),bc.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Ly.getComponent(r);if(o!==0){let a=Py.getComponent(r);Ny.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(MT.copy(bc).applyMatrix4(Ny),o)}}return t.isVector4&&(t.w=bc.w),t.applyMatrix4(this.bindMatrixInverse)}},Qa=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Br=class extends fn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=mt,u=mt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oy=new Ke,ST=new Ke,kc=class n{constructor(e=[],t=[]){this.uuid=gs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ST;Oy.multiplyMatrices(a,t[r]),Oy.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Br(t,e,e,Li,di);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ge("Skeleton: No bone found with UUID:",r),o=new Qa),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},$s=class extends Ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fa=new Ke,ky=new Ke,Xh=[],Uy=new hi,wT=new Ke,Mc=new Ne,Sc=new ei,Po=class extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,wT)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fa),Uy.copy(e.boundingBox).applyMatrix4(Fa),this.boundingBox.union(Uy)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fa),Sc.copy(e.boundingSphere).applyMatrix4(Fa),this.boundingSphere.union(Sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Mc.geometry=this.geometry,Mc.material=this.material,Mc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(i),e.ray.intersectsSphere(Sc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fa),ky.multiplyMatrices(i,Fa),Mc.matrixWorld=ky,Mc.raycast(e,Xh);for(let o=0,a=Xh.length;o<a;o++){let l=Xh[o];l.instanceId=r,l.object=this,t.push(l)}Xh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(s*this.count),s,this.count,Nd,di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Eo=new ei,ET=new ne(.5,.5),qh=new L,Hr=class{constructor(e=new ui,t=new ui,i=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],w=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,m-p,A-y).normalize(),s[1].setComponents(c+o,f+u,m+p,A+y).normalize(),s[2].setComponents(c+a,f+h,m+v,A+w).normalize(),s[3].setComponents(c-a,f-h,m-v,A-w).normalize(),i)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,f-d,m-g,A-b).normalize();else if(s[4].setComponents(c-l,f-d,m-g,A-b).normalize(),t===Ri)s[5].setComponents(c+l,f+d,m+g,A+b).normalize();else if(t===Xa)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Eo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Eo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Eo)}intersectsSprite(e){Eo.center.set(0,0,0);let t=ET.distanceTo(e.center);return Eo.radius=.7071067811865476+t,Eo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Eo)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(qh.x=s.normal.x>0?e.max.x:e.min.x,qh.y=s.normal.y>0?e.max.y:e.min.y,qh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fy=new Ke,hd=class n{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Fy.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Hr),i[s].setFromProjectionMatrix(Fy,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var el=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dd=new L,fd=new L,By=new Ke,wc=new Fr,$h=new ei,Wm=new L,Hy=new L,Lo=class extends Bt{constructor(e=new Gt,t=new el){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)dd.fromBufferAttribute(t,s-1),fd.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=dd.distanceTo(fd);e.setAttribute("lineDistance",new bt(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$h.copy(i.boundingSphere),$h.applyMatrix4(s),$h.radius+=r,e.ray.intersectsSphere($h)===!1)return;By.copy(s).invert(),wc.copy(e.ray).applyMatrix4(By);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=u.getX(v),y=u.getX(v+1),w=Yh(this,e,wc,l,m,y,v);w&&t.push(w)}if(this.isLineLoop){let v=u.getX(p-1),g=u.getX(f),m=Yh(this,e,wc,l,v,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=Yh(this,e,wc,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Yh(this,e,wc,l,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yh(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(dd.fromBufferAttribute(a,s),fd.fromBufferAttribute(a,r),t.distanceSqToSegment(dd,fd,Wm,Hy)>i)return;Wm.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Wm);if(!(c<e.near||c>e.far))return{distance:c,point:Hy.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var zy=new L,Gy=new L,Uc=class extends Lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)zy.fromBufferAttribute(t,s),Gy.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zy.distanceTo(Gy);e.setAttribute("lineDistance",new bt(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fc=class extends Lo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},tl=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vy=new Ke,Qm=new Fr,Kh=new ei,jh=new L,Ys=class extends Bt{constructor(e=new Gt,t=new tl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kh.copy(i.boundingSphere),Kh.applyMatrix4(s),Kh.radius+=r,e.ray.intersectsSphere(Kh)===!1)return;Vy.copy(s).invert(),Qm.copy(e.ray).applyMatrix4(Vy);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){let g=c.getX(p);jh.fromBufferAttribute(h,g),Wy(jh,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,v=f;p<v;p++)jh.fromBufferAttribute(h,p),Wy(jh,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wy(n,e,t,i,s,r,o){let a=Qm.distanceSqToPoint(n);if(a<t){let l=new L;Qm.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Bc=class extends fn{constructor(e=[],t=Ho,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kn=class extends fn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ks=class extends fn{constructor(e,t,i=Ki,s,r,o,a=mt,l=mt,c,u=qs,h=1){if(u!==qs&&u!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Hc=class extends Ks{constructor(e,t=Ki,i=Ho,s,r,o=mt,a=mt,l,c=qs){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zc=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nl=class n extends Gt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(h,2));function p(v,g,m,y,w,b,A,T,_,E,U){let I=b/_,F=A/E,H=b/2,X=A/2,D=T/2,q=_+1,Z=E+1,$=0,ce=0,j=new L;for(let re=0;re<Z;re++){let ae=re*F-X;for(let He=0;He<q;He++){let et=He*I-H;j[v]=et*y,j[g]=ae*w,j[m]=D,c.push(j.x,j.y,j.z),j[v]=0,j[g]=0,j[m]=T>0?1:-1,u.push(j.x,j.y,j.z),h.push(He/_),h.push(1-re/E),$+=1}}for(let re=0;re<E;re++)for(let ae=0;ae<_;ae++){let He=d+ae+q*re,et=d+ae+q*(re+1),ee=d+(ae+1)+q*(re+1),Ee=d+(ae+1)+q*re;l.push(He,et,Ee),l.push(et,ee,Ee),ce+=6}a.addGroup(f,ce,U),f+=ce,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Yi=class n extends Gt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,u=new ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(a,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gc=class n extends Gt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,v=[],g=i/2,m=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function y(){let b=new L,A=new L,T=0,_=(t-e)/i;for(let E=0;E<=r;E++){let U=[],I=E/r,F=I*(t-e)+e;for(let H=0;H<=s;H++){let X=H/s,D=X*l+a,q=Math.sin(D),Z=Math.cos(D);A.x=F*q,A.y=-I*i+g,A.z=F*Z,h.push(A.x,A.y,A.z),b.set(q,_,Z).normalize(),d.push(b.x,b.y,b.z),f.push(X,1-I),U.push(p++)}v.push(U)}for(let E=0;E<s;E++)for(let U=0;U<r;U++){let I=v[U][E],F=v[U+1][E],H=v[U+1][E+1],X=v[U][E+1];(e>0||U!==0)&&(u.push(I,F,X),T+=3),(t>0||U!==r-1)&&(u.push(F,H,X),T+=3)}c.addGroup(m,T,0),m+=T}function w(b){let A=p,T=new ne,_=new L,E=0,U=b===!0?e:t,I=b===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,g*I,0),d.push(0,I,0),f.push(.5,.5),p++;let F=p;for(let H=0;H<=s;H++){let D=H/s*l+a,q=Math.cos(D),Z=Math.sin(D);_.x=U*Z,_.y=g*I,_.z=U*q,h.push(_.x,_.y,_.z),d.push(0,I,0),T.x=q*.5+.5,T.y=Z*.5*I+.5,f.push(T.x,T.y),p++}for(let H=0;H<s;H++){let X=A+H,D=F+H;b===!0?u.push(D,D+1,X):u.push(D+1,D,X),E+=3}c.addGroup(m,E,b===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pd=class n extends Gt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new L,b=new L,A=new L;for(let T=0;T<t.length;T+=3)f(t[T+0],w),f(t[T+1],b),f(t[T+2],A),l(w,b,A,y)}function l(y,w,b,A){let T=A+1,_=[];for(let E=0;E<=T;E++){_[E]=[];let U=y.clone().lerp(b,E/T),I=w.clone().lerp(b,E/T),F=T-E;for(let H=0;H<=F;H++)H===0&&E===T?_[E][H]=U:_[E][H]=U.clone().lerp(I,H/F)}for(let E=0;E<T;E++)for(let U=0;U<2*(T-E)-1;U++){let I=Math.floor(U/2);U%2===0?(d(_[E][I+1]),d(_[E+1][I]),d(_[E][I])):(d(_[E][I+1]),d(_[E+1][I+1]),d(_[E+1][I]))}}function c(y){let w=new L;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(y),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function u(){let y=new L;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let b=g(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;o.push(b,1-A)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let w=o[y+0],b=o[y+2],A=o[y+4],T=Math.max(w,b,A),_=Math.min(w,b,A);T>.9&&_<.1&&(w<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let b=y*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function p(){let y=new L,w=new L,b=new L,A=new L,T=new ne,_=new ne,E=new ne;for(let U=0,I=0;U<r.length;U+=9,I+=6){y.set(r[U+0],r[U+1],r[U+2]),w.set(r[U+3],r[U+4],r[U+5]),b.set(r[U+6],r[U+7],r[U+8]),T.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),E.set(o[I+4],o[I+5]),A.copy(y).add(w).add(b).divideScalar(3);let F=g(A);v(T,I+0,y,F),v(_,I+2,w,F),v(E,I+4,b,F)}}function v(y,w,b,A){A<0&&y.x===1&&(o[w]=y.x-1),b.x===0&&b.z===0&&(o[w]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var md=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ne:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],o=[],a=new L,l=new Ke;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function TT(n,e){let t=1-n;return t*t*e}function AT(n,e){return 2*(1-n)*n*e}function RT(n,e){return n*n*e}function Xm(n,e,t,i){return TT(n,e)+AT(n,t)+RT(n,i)}var No=class extends md{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Xm(e,s.x,r.x,o.x),Xm(e,s.y,r.y,o.y),Xm(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var js=class n extends pd{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Nt=class n extends Gt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let y=m*d-o;for(let w=0;w<c;w++){let b=w*h-r;p.push(b,-y,0),v.push(0,0,1),g.push(w/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let w=y+c*m,b=y+c*(m+1),A=y+1+c*(m+1),T=y+1+c*m;f.push(w,b,T),f.push(b,A,T)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ti=class n extends Gt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new L,p=new ne;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let v=0;v<s;v++){let g=v*(i+1);for(let m=0;m<i;m++){let y=m+g,w=y,b=y+i+1,A=y+i+2,T=y+1;a.push(w,b,T),a.push(b,A,T)}}this.setIndex(a),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Do=class n extends Gt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let y=[],w=m/i,b=o+w*a,A=e*Math.cos(b),T=Math.sqrt(e*e-A*A),_=0;m===0&&o===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let U=E/t,I=s+U*r;h.x=-T*Math.cos(I),h.y=A,h.z=T*Math.sin(I),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(U+_,1-w),y.push(c++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let w=u[m][y+1],b=u[m][y],A=u[m+1][y],T=u[m+1][y+1];(m!==0||o>0)&&f.push(w,b,T),(m!==i-1||l<Math.PI)&&f.push(b,A,T)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Vo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Xy(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Xy(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Bn(n){let e={};for(let t=0;t<n.length;t++){let i=Vo(n[t]);for(let s in i)e[s]=i[s]}return e}function Xy(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function CT(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function F0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var zv={clone:Vo,merge:Bn},IT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IT,this.fragmentShader=PT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vo(e.uniforms),this.uniformsGroups=CT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new de().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gd=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oo=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jn=class extends Oo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return To('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){To('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ci=class extends Fn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new de(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xd=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Av,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_d=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Or(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ec(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function LT(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function qy(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function NT(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yd=class extends us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jm,endingEnd:jm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zm:r=e,a=2*t-i;break;case Jm:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zm:o=e,l=2*i-t;break;case Jm:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,y=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,w=(-1-f)*g+(1.5+f)*v+.5*p,b=f*g-f*v;for(let A=0;A!==a;++A)r[A]=m*o[u+A]+y*o[c+A]+w*o[l+A]+b*o[h+A];return r}},vd=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},bd=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Md=class extends us{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),v=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let v=o[c+p],g=o[l+p],m=f*d+p*2,y=h[m],w=h[m+1],b=e*d+p*2,A=u[b],T=u[b+1],_=OT(i,t,y,A,s);r[p]=Gv(_,v,w,T,g)}return r}};function Gv(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function DT(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function OT(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Gv(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=DT(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Or(t,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Or(e.times,Array),values:Or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ec(e.settings)&&(i.settings={inTangents:Or(e.settings.inTangents,Array),outTangents:Or(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Md(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case Ro:t=this.InterpolantFactoryMethodLinear;break;case Qh:t=this.InterpolantFactoryMethodSmooth;break;case Km:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return Qh;case this.InterpolantFactoryMethodBezier:return Km}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ec(this.settings)&&($y(this.settings.inTangents,e),$y(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ec(this.settings)&&(Yy(this.settings.inTangents,e),Yy(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ye("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&VE(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let v=t[h+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $y(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Yy(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Ro;var Zs=class extends ni{constructor(e,t,i){super(e,t,i)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Ao;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};Vc.prototype.ValueTypeName="color";var Js=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};Js.prototype.ValueTypeName="number";var Sd=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)$n.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qs=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Sd(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends ni{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Ao;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};zr.prototype.ValueTypeName="vector";var Wc=class{constructor(e="",t=-1,i=[],s=Tv){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=gs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(UT(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(ni.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=LT(l);l=qy(l,1,u),c=qy(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Js(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function kT(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Js;case"vector":case"vector2":case"vector3":case"vector4":return zr;case"color":return Vc;case"quaternion":return Qs;case"bool":case"boolean":return Zs;case"string":return er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function UT(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=kT(n.type);if(n.times===void 0){let i=[],s=[];NT(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Ec(n.settings)&&(t.settings={inTangents:Or(n.settings.inTangents,Float32Array),outTangents:Or(n.settings.outTangents,Float32Array)}),t}var ls={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ky(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ky(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ky(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var wd=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vv=new wd,hs=class{constructor(e){this.manager=e!==void 0?e:Vv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs={},e0=class extends Error{constructor(e,t){super(e),this.response=t}},il=class extends hs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ls.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Vs[e]!==void 0){Vs[e].push({onLoad:t,onProgress:i,onError:s});return}Vs[e]=[],Vs[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Vs[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,v=0,g=new ReadableStream({start(m){y();function y(){h.read().then(({done:w,value:b})=>{if(w)m.close();else{v+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let T=0,_=u.length;T<_;T++){let E=u[T];E.onProgress&&E.onProgress(A)}m.enqueue(b),y()}},w=>{m.error(w)})}}});return new Response(g)}else throw new e0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ls.add(`file:${e}`,c);let u=Vs[e];delete Vs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Vs[e];if(u===void 0)throw this.manager.itemError(e),c;delete Vs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ba=new WeakMap,Ed=class extends hs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ls.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ba.get(o);h===void 0&&(h=[],Ba.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=qa("img");function l(){u(),t&&t(this);let h=Ba.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ba.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ls.remove(`image:${e}`);let d=Ba.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Ba.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ls.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Xc=class extends hs{constructor(e){super(e)}load(e,t,i,s){let r=new fn,o=new Ed(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ko=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qc=class extends ko{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},qm=new Ke,jy=new L,Zy=new L,sl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;jy.setFromMatrixPosition(e.matrixWorld),t.position.copy(jy),Zy.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zy),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){qm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qm,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Xa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(qm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zh=new L,Jh=new $n,as=new L,$c=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zh,Jh,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zh,Jh,as.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Zh,Jh,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zh,Jh,as.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Dr=new L,Jy=new ne,Qy=new ne,Rn=class extends $c{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(Tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,Jy,Qy),t.subVectors(Qy,Jy)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},t0=class extends sl{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Co*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Yc=class extends ko{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new t0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},n0=class extends sl{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},xt=class extends ko{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new n0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ds=class extends $c{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},i0=class extends sl{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new i0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var tr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var $m=new WeakMap,Kc=class extends hs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ls.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{$m.has(o)===!0?(s&&s($m.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ls.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),$m.set(l,c),ls.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ls.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ha=-90,za=1,rl=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Ha,za,e,t);s.layers=this.layers,this.add(s);let r=new Rn(Ha,za,e,t);r.layers=this.layers,this.add(r);let o=new Rn(Ha,za,e,t);o.layers=this.layers,this.add(o);let a=new Rn(Ha,za,e,t);a.layers=this.layers,this.add(a);let l=new Rn(Ha,za,e,t);l.layers=this.layers,this.add(l);let c=new Rn(Ha,za,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Td=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var B0="\\[\\]\\.:\\/",FT=new RegExp("["+B0+"]","g"),H0="[^"+B0+"]",BT="[^"+B0.replace("\\.","")+"]",HT=/((?:WC+[\/:])*)/.source.replace("WC",H0),zT=/(WCOD+)?/.source.replace("WCOD",BT),GT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",H0),VT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",H0),WT=new RegExp("^"+HT+zT+GT+VT+"$"),XT=["material","materials","bones","map"],s0=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(FT,"")}static parseTrackName(e){let t=WT.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);XT.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=s0;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bD=new Float32Array(1);var ev=new Ke,jc=class{constructor(e,t,i=0,s=1/0){this.ray=new Fr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ev.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ev),this}intersectObject(e,t=!0,i=[]){return r0(e,this,i,t),i.sort(tv),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)r0(e[s],this,i,t);return i.sort(tv),i}};function tv(n,e){return n.distance-e.distance}function r0(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)r0(r[o],e,t,!0)}}var o0=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function z0(n,e,t,i){let s=qT(i);switch(t){case T0:return n*e;case Nd:return n*e/s.components*s.byteLength;case Dd:return n*e/s.components*s.byteLength;case Gr:return n*e*2/s.components*s.byteLength;case Od:return n*e*2/s.components*s.byteLength;case A0:return n*e*3/s.components*s.byteLength;case Li:return n*e*4/s.components*s.byteLength;case kd:return n*e*4/s.components*s.byteLength;case Jc:case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case eu:case tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fd:case Hd:return Math.max(n,16)*Math.max(e,8)/4;case Ud:case Bd:return Math.max(n,8)*Math.max(e,8)/2;case zd:case Gd:case Wd:case Xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vd:case nu:case qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $d:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Kd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ef:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case tf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case nf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case of:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case af:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lf:case cf:case uf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hf:case df:return Math.ceil(n/4)*Math.ceil(e/4)*8;case iu:case ff:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qT(n){switch(n){case ii:case M0:return{byteLength:1,components:1};case ul:case S0:case fi:return{byteLength:2,components:1};case Pd:case Ld:return{byteLength:2,components:4};case Ki:case Id:case di:return{byteLength:4,components:1};case w0:case E0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hb(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function YT(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],v=h[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let v=h[f];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var KT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jT=`#ifdef USE_ALPHAHASH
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
#endif`,ZT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tA=`#ifdef USE_AOMAP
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
#endif`,nA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iA=`#ifdef USE_BATCHING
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
#endif`,sA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,aA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lA=`#ifdef USE_IRIDESCENCE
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
#endif`,cA=`#ifdef USE_BUMPMAP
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
#endif`,uA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_A=`#define PI 3.141592653589793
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
} // validated`,yA=`vec3 transformedNormal = objectNormal;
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
#endif`,vA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,SA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wA="gl_FragColor = linearToOutputTexel( gl_FragColor );",EA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TA=`#ifdef USE_ENVMAP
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
#endif`,AA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RA=`#ifdef USE_ENVMAP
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
#endif`,CA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IA=`#ifdef USE_ENVMAP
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
#endif`,PA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,OA=`#ifdef USE_GRADIENTMAP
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
}`,kA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,FA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,HA=`#ifdef USE_ENVMAP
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
#endif`,zA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,GA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XA=`PhysicalMaterial material;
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
#endif`,qA=`uniform sampler2D dfgLUT;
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
}`,$A=`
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
#endif`,YA=`#if defined( RE_IndirectDiffuse )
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
#endif`,KA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sR=`#if defined( USE_POINTS_UV )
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
#endif`,rR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lR=`#if defined( USE_MORPHCOLORS )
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
#endif`,cR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uR=`#ifdef USE_MORPHTARGETS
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
#endif`,hR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xR=`#ifdef USE_NORMALMAP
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
#endif`,_R=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ER=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NR=`float getShadowMask() {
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
}`,DR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OR=`#ifdef USE_SKINNING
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
#endif`,kR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,UR=`#ifdef USE_SKINNING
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
#endif`,FR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GR=`#ifdef USE_TRANSMISSION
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
#endif`,VR=`#ifdef USE_TRANSMISSION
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
#endif`,WR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$R=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KR=`uniform sampler2D t2D;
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
}`,jR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZR=`uniform float backgroundBlurriness;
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
}`,JR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`#include <common>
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
}`,t2=`#if DEPTH_PACKING == 3200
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
}`,n2=`#define DISTANCE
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
}`,i2=`#define DISTANCE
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
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`uniform float scale;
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
}`,a2=`uniform vec3 diffuse;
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
}`,l2=`#include <common>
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
}`,c2=`uniform vec3 diffuse;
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
}`,u2=`#define LAMBERT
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
}`,h2=`#define LAMBERT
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
}`,d2=`#define MATCAP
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
}`,f2=`#define MATCAP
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
}`,p2=`#define NORMAL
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
}`,m2=`#define NORMAL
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
}`,g2=`#define PHONG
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
}`,x2=`#define PHONG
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
}`,_2=`#define STANDARD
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
}`,y2=`#define STANDARD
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
}`,v2=`#define TOON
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
}`,b2=`#define TOON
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
}`,M2=`uniform float size;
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
}`,S2=`uniform vec3 diffuse;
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
}`,w2=`#include <common>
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
}`,E2=`uniform vec3 color;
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
}`,T2=`uniform float rotation;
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
}`,A2=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:KT,alphahash_pars_fragment:jT,alphamap_fragment:ZT,alphamap_pars_fragment:JT,alphatest_fragment:QT,alphatest_pars_fragment:eA,aomap_fragment:tA,aomap_pars_fragment:nA,batching_pars_vertex:iA,batching_vertex:sA,begin_vertex:rA,beginnormal_vertex:oA,bsdfs:aA,iridescence_fragment:lA,bumpmap_pars_fragment:cA,clipping_planes_fragment:uA,clipping_planes_pars_fragment:hA,clipping_planes_pars_vertex:dA,clipping_planes_vertex:fA,color_fragment:pA,color_pars_fragment:mA,color_pars_vertex:gA,color_vertex:xA,common:_A,defaultnormal_vertex:yA,displacementmap_pars_vertex:vA,displacementmap_vertex:bA,emissivemap_fragment:MA,emissivemap_pars_fragment:SA,colorspace_fragment:wA,colorspace_pars_fragment:EA,envmap_fragment:TA,envmap_common_pars_fragment:AA,envmap_pars_fragment:RA,envmap_pars_vertex:CA,envmap_physical_pars_fragment:HA,envmap_vertex:IA,fog_vertex:PA,fog_pars_vertex:LA,fog_fragment:NA,fog_pars_fragment:DA,gradientmap_pars_fragment:OA,lightmap_pars_fragment:kA,lights_lambert_fragment:UA,lights_lambert_pars_fragment:FA,lights_pars_begin:BA,lights_toon_fragment:zA,lights_toon_pars_fragment:GA,lights_phong_fragment:VA,lights_phong_pars_fragment:WA,lights_physical_fragment:XA,lights_physical_pars_fragment:qA,lights_fragment_begin:$A,lights_fragment_maps:YA,lights_fragment_end:KA,lightprobes_pars_fragment:jA,logdepthbuf_fragment:ZA,logdepthbuf_pars_fragment:JA,logdepthbuf_pars_vertex:QA,logdepthbuf_vertex:eR,map_fragment:tR,map_pars_fragment:nR,map_particle_fragment:iR,map_particle_pars_fragment:sR,metalnessmap_fragment:rR,metalnessmap_pars_fragment:oR,morphinstance_vertex:aR,morphcolor_vertex:lR,morphnormal_vertex:cR,morphtarget_pars_vertex:uR,morphtarget_vertex:hR,normal_fragment_begin:dR,normal_fragment_maps:fR,normal_pars_fragment:pR,normal_pars_vertex:mR,normal_vertex:gR,normalmap_pars_fragment:xR,clearcoat_normal_fragment_begin:_R,clearcoat_normal_fragment_maps:yR,clearcoat_pars_fragment:vR,iridescence_pars_fragment:bR,opaque_fragment:MR,packing:SR,premultiplied_alpha_fragment:wR,project_vertex:ER,dithering_fragment:TR,dithering_pars_fragment:AR,roughnessmap_fragment:RR,roughnessmap_pars_fragment:CR,shadowmap_pars_fragment:IR,shadowmap_pars_vertex:PR,shadowmap_vertex:LR,shadowmask_pars_fragment:NR,skinbase_vertex:DR,skinning_pars_vertex:OR,skinning_vertex:kR,skinnormal_vertex:UR,specularmap_fragment:FR,specularmap_pars_fragment:BR,tonemapping_fragment:HR,tonemapping_pars_fragment:zR,transmission_fragment:GR,transmission_pars_fragment:VR,uv_pars_fragment:WR,uv_pars_vertex:XR,uv_vertex:qR,worldpos_vertex:$R,background_vert:YR,background_frag:KR,backgroundCube_vert:jR,backgroundCube_frag:ZR,cube_vert:JR,cube_frag:QR,depth_vert:e2,depth_frag:t2,distance_vert:n2,distance_frag:i2,equirect_vert:s2,equirect_frag:r2,linedashed_vert:o2,linedashed_frag:a2,meshbasic_vert:l2,meshbasic_frag:c2,meshlambert_vert:u2,meshlambert_frag:h2,meshmatcap_vert:d2,meshmatcap_frag:f2,meshnormal_vert:p2,meshnormal_frag:m2,meshphong_vert:g2,meshphong_frag:x2,meshphysical_vert:_2,meshphysical_frag:y2,meshtoon_vert:v2,meshtoon_frag:b2,points_vert:M2,points_frag:S2,shadow_vert:w2,shadow_frag:E2,sprite_vert:T2,sprite_frag:A2},we={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},_s={basic:{uniforms:Bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Bn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Bn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new de(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Bn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Bn([we.points,we.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Bn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Bn([we.common,we.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Bn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Bn([we.sprite,we.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Bn([we.common,we.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Bn([we.lights,we.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};_s.physical={uniforms:Bn([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var mf={r:0,b:0,g:0},R2=new Ke,db=new Ze;db.set(-1,0,0,0,1,0,0,0,1);function C2(n,e,t,i,s,r){let o=new de(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let b=y.backgroundBlurriness>0;w=e.get(w,b)}return w}function p(y){let w=!1,b=f(y);b===null?g(o,a):b&&b.isColor&&(g(b,1),w=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,w){let b=f(w);b&&b.isCubeTexture?(c===void 0&&(c=new Ne(new nl(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Vo(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R2.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(db),c.material.toneMapped=at.getTransfer(b.colorSpace)!==vt,(u!==b||h!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ne(new Nt(2,2),new jt({name:"BackgroundMaterial",uniforms:Vo(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=at.getTransfer(b.colorSpace)!==vt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,w){y.getRGB(mf,F0(n)),t.buffers.color.setClear(mf.r,mf.g,mf.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:p,addToRenderList:v,dispose:m}}function I2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(F,H,X,D,q){let Z=!1,$=h(F,D,X,H);r!==$&&(r=$,c(r.object)),Z=f(F,D,X,q),Z&&p(F,D,X,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,b(F,H,X,D),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function h(F,H,X,D){let q=D.wireframe===!0,Z=i[H.id];Z===void 0&&(Z={},i[H.id]=Z);let $=F.isInstancedMesh===!0?F.id:0,ce=Z[$];ce===void 0&&(ce={},Z[$]=ce);let j=ce[X.id];j===void 0&&(j={},ce[X.id]=j);let re=j[q];return re===void 0&&(re=d(l()),j[q]=re),re}function d(F){let H=[],X=[],D=[];for(let q=0;q<t;q++)H[q]=0,X[q]=0,D[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:X,attributeDivisors:D,object:F,attributes:{},index:null}}function f(F,H,X,D){let q=r.attributes,Z=H.attributes,$=0,ce=X.getAttributes();for(let j in ce)if(ce[j].location>=0){let ae=q[j],He=Z[j];if(He===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(He=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(He=F.instanceColor)),ae===void 0||ae.attribute!==He||He&&ae.data!==He.data)return!0;$++}return r.attributesNum!==$||r.index!==D}function p(F,H,X,D){let q={},Z=H.attributes,$=0,ce=X.getAttributes();for(let j in ce)if(ce[j].location>=0){let ae=Z[j];ae===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(ae=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(ae=F.instanceColor));let He={};He.attribute=ae,ae&&ae.data&&(He.data=ae.data),q[j]=He,$++}r.attributes=q,r.attributesNum=$,r.index=D}function v(){let F=r.newAttributes;for(let H=0,X=F.length;H<X;H++)F[H]=0}function g(F){m(F,0)}function m(F,H){let X=r.newAttributes,D=r.enabledAttributes,q=r.attributeDivisors;X[F]=1,D[F]===0&&(n.enableVertexAttribArray(F),D[F]=1),q[F]!==H&&(n.vertexAttribDivisor(F,H),q[F]=H)}function y(){let F=r.newAttributes,H=r.enabledAttributes;for(let X=0,D=H.length;X<D;X++)H[X]!==F[X]&&(n.disableVertexAttribArray(X),H[X]=0)}function w(F,H,X,D,q,Z,$){$===!0?n.vertexAttribIPointer(F,H,X,q,Z):n.vertexAttribPointer(F,H,X,D,q,Z)}function b(F,H,X,D){v();let q=D.attributes,Z=X.getAttributes(),$=H.defaultAttributeValues;for(let ce in Z){let j=Z[ce];if(j.location>=0){let re=q[ce];if(re===void 0&&(ce==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),ce==="instanceColor"&&F.instanceColor&&(re=F.instanceColor)),re!==void 0){let ae=re.normalized,He=re.itemSize,et=e.get(re);if(et===void 0)continue;let ee=et.buffer,Ee=et.type,Ue=et.bytesPerElement,Xe=Ee===n.INT||Ee===n.UNSIGNED_INT||re.gpuType===Id;if(re.isInterleavedBufferAttribute){let Te=re.data,nt=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,sn=re.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let $e=0;$e<j.locationSize;$e++)m(j.location+$e,Te.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let $e=0;$e<j.locationSize;$e++)g(j.location+$e);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let $e=0;$e<j.locationSize;$e++)w(j.location+$e,He/j.locationSize,Ee,ae,nt*Ue,(sn+He/j.locationSize*$e)*Ue,Xe)}else{if(re.isInstancedBufferAttribute){for(let Te=0;Te<j.locationSize;Te++)m(j.location+Te,re.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Te=0;Te<j.locationSize;Te++)g(j.location+Te);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Te=0;Te<j.locationSize;Te++)w(j.location+Te,He/j.locationSize,Ee,ae,He*Ue,He/j.locationSize*Te*Ue,Xe)}}else if($!==void 0){let ae=$[ce];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(j.location,ae);break;case 3:n.vertexAttrib3fv(j.location,ae);break;case 4:n.vertexAttrib4fv(j.location,ae);break;default:n.vertexAttrib1fv(j.location,ae)}}}}y()}function A(){U();for(let F in i){let H=i[F];for(let X in H){let D=H[X];for(let q in D){let Z=D[q];for(let $ in Z)u(Z[$].object),delete Z[$];delete D[q]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;let H=i[F.id];for(let X in H){let D=H[X];for(let q in D){let Z=D[q];for(let $ in Z)u(Z[$].object),delete Z[$];delete D[q]}}delete i[F.id]}function _(F){for(let H in i){let X=i[H];for(let D in X){let q=X[D];if(q[F.id]===void 0)continue;let Z=q[F.id];for(let $ in Z)u(Z[$].object),delete Z[$];delete q[F.id]}}}function E(F){for(let H in i){let X=i[H],D=F.isInstancedMesh===!0?F.id:0,q=X[D];if(q!==void 0){for(let Z in q){let $=q[Z];for(let ce in $)u($[ce].object),delete $[ce];delete q[Z]}delete X[D],Object.keys(X).length===0&&delete i[H]}}}function U(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function P2(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function L2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Li&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ii&&_!==di&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:T}}function N2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ui,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:i,w=y*4,b=m.clippingState||null;l.value=b,b=u(p,d,w,f);for(let A=0;A!==w;++A)b[A]=t[A];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,b=f;w!==v;++w,b+=4)o.copy(h[w]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var lu=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Bc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nl(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:Vo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Fo});r.uniforms.tEquirect.value=t;let o=new Ne(s,r),a=t.minFilter;return t.minFilter===Pi&&(t.minFilter=dn),new rl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Wv=256,D2=3,O2=20,fb=256,pb=16,k2=3,U2=new L,F2=new de,xf=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rl(1,10,null),this._boxMesh=new Ne(new nl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=U2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(F2));let g=new rl(i,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$v(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wv,O0(e))}_fromTexture(e,t){e.mapping===Ho||e.mapping===ll?this._setSize(e.image.length===0?Wv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Xv(e,!1,!1),i=Math.log2(e)-D2;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ho||e.mapping===ll?(this._cubemapMaterial===null&&(this._cubemapMaterial=$v()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=B2(),this._integrationMaterial=H2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pb);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-k2)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(fb*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=z2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Xv(n,e,t){return new lu(n,{minFilter:Pi,generateMipmaps:e,type:fi,colorSpace:Cn,depthBuffer:t})}function cu(n,e,t){return new jt({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:In,blending:Fo,depthTest:!1,depthWrite:!1})}function B2(){return cu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fb}u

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
	`)}function H2(){return cu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pb}},`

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
	`)}function z2(){return cu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O2}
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
	`)}function qv(){return cu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $v(){return cu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G2(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ad||f===Rd)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new lu(p.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ad||f===Rd,v=f===Ho||f===ll;if(p||v){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new xf(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new xf(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===Ad?d.mapping=Ho:f===Rd&&(d.mapping=ll),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function V2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&To("WebGLRenderer: "+i+" extension not supported."),s}}}function W2(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function h(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=v!==null?v.array.length:g.array.length/3-1,w=g.count>=65535?Nc:Lc,b=new w(Math.ceil(y/3)*6,1),A=b.array;if(v!==null){let _=v.array;m=v.version;for(let E=0,U=0;E<y;E+=3){let I=_[E+0],F=_[E+1],H=_[E+2];A[U++]=I,A[U++]=F,A[U++]=F,A[U++]=H,A[U++]=H,A[U++]=I}}else{m=g.version;for(let _=0,E=0;_<y;_+=3){let U=_+0,I=_+1,F=_+2;A[E++]=U,A[E++]=I,A[E++]=I,A[E++]=F,A[E++]=F,A[E++]=U}}b.version=m;let T=r.get(p);T&&e.remove(T),r.set(p,b)}function d(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function X2(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function q2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $2(n,e,t){let i=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let U=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let b=a.attributes.position.count*w,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*A*4*h),_=new Ic(T,b,A,h);_.type=di,_.needsUpdate=!0;let E=w*4;for(let I=0;I<h;I++){let F=g[I],H=m[I],X=y[I],D=b*A*4*I;for(let q=0;q<F.count;q++){let Z=q*E;f===!0&&(s.fromBufferAttribute(F,q),T[D+Z+0]=s.x,T[D+Z+1]=s.y,T[D+Z+2]=s.z,T[D+Z+3]=0),p===!0&&(s.fromBufferAttribute(H,q),T[D+Z+4]=s.x,T[D+Z+5]=s.y,T[D+Z+6]=s.z,T[D+Z+7]=0),v===!0&&(s.fromBufferAttribute(X,q),T[D+Z+8]=s.x,T[D+Z+9]=s.y,T[D+Z+10]=s.z,T[D+Z+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new ne(b,A)},i.set(a,d),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Y2(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var K2={[p0]:"LINEAR_TONE_MAPPING",[m0]:"REINHARD_TONE_MAPPING",[g0]:"CINEON_TONE_MAPPING",[x0]:"ACES_FILMIC_TONE_MAPPING",[y0]:"AGX_TONE_MAPPING",[v0]:"NEUTRAL_TONE_MAPPING",[_0]:"CUSTOM_TONE_MAPPING"};function j2(n,e,t,i,s,r){let o=new Yn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Gt;u.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new bt([0,2,0,0,2,0],2));let h=new gd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ne(u,h),f=new ds(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,y=null,w=[],b=!1;this.setSize=function(A,T){o.setSize(A,T),a!==null&&a.setSize(A,T),l!==null&&l.setSize(A,T);for(let _=0;_<w.length;_++){let E=w[_];E.setSize&&E.setSize(A,T)}},this.setEffects=function(A){w=A,b=w.length>0&&w[0].isRenderPass===!0;let T=o.width,_=o.height;w.length>0&&a===null&&(a=new Yn(T,_,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(T,_,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(U=>U.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ks(T,_),r===!0&&(c.format=nr,c.type=Go)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let U=0;U<w.length;U++){let I=w[U];I.setSize&&I.setSize(T,_),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(A,T){if(g||A.toneMapping===ms&&w.length===0)return!1;if(y=T,T!==null){let _=T.width,E=T.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return b===!1&&A.setRenderTarget(o),m=A.toneMapping,A.toneMapping=ms,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=m,g=!0;let _=o,E=a;for(let U=0;U<w.length;U++){let I=w[U];I.enabled!==!1&&(I.render(A,E,_,T),I.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(p!==A.outputColorSpace||v!==A.toneMapping){p=A.outputColorSpace,v=A.toneMapping,h.defines={},at.getTransfer(p)===vt&&(h.defines.SRGB_TRANSFER="");let U=K2[v];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var mb=new fn,gb=new Ks(1,1),xb=new Hc(1),_b=new Ic,yb=new ud,vb=new Bc,Yv=[],Kv=[],jv=new Float32Array(16),Zv=new Float32Array(9),Jv=new Float32Array(4);function fl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yv[s];if(r===void 0&&(r=new Float32Array(s),Yv[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yf(n,e){let t=Kv[e];t===void 0&&(t=new Int32Array(e),Kv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Z2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function J2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function Q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function eC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function tC(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Jv.set(i),n.uniformMatrix2fv(this.addr,!1,Jv),mn(t,i)}}function nC(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Zv.set(i),n.uniformMatrix3fv(this.addr,!1,Zv),mn(t,i)}}function iC(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;jv.set(i),n.uniformMatrix4fv(this.addr,!1,jv),mn(t,i)}}function sC(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function oC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function aC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function lC(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function uC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function hC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function vf(n){return n.version===0&&(n.compareFunction=P0,n.needsUpdate=!0),n}function dC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=vf(gb):r=mb,t.setTexture2D(e||r,s)}function fC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||yb,s)}function pC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=vf(xb):r=vb,t.setTextureCube(e||r,s)}function mC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_b,s)}function gC(n){switch(n){case 5126:return Z2;case 35664:return J2;case 35665:return Q2;case 35666:return eC;case 35674:return tC;case 35675:return nC;case 35676:return iC;case 5124:case 35670:return sC;case 35667:case 35671:return rC;case 35668:case 35672:return oC;case 35669:case 35673:return aC;case 5125:return lC;case 36294:return cC;case 36295:return uC;case 36296:return hC;case 35678:case 36198:case 36298:case 36306:case 35682:return dC;case 35679:case 36299:case 36307:return fC;case 35680:case 36300:case 36308:case 36293:return pC;case 36289:case 36303:case 36311:case 36292:return mC}}function xC(n,e){n.uniform1fv(this.addr,e)}function _C(n,e){let t=fl(e,this.size,2);n.uniform2fv(this.addr,t)}function yC(n,e){let t=fl(e,this.size,3);n.uniform3fv(this.addr,t)}function vC(n,e){let t=fl(e,this.size,4);n.uniform4fv(this.addr,t)}function bC(n,e){let t=fl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function MC(n,e){let t=fl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function SC(n,e){let t=fl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wC(n,e){n.uniform1iv(this.addr,e)}function EC(n,e){n.uniform2iv(this.addr,e)}function TC(n,e){n.uniform3iv(this.addr,e)}function AC(n,e){n.uniform4iv(this.addr,e)}function RC(n,e){n.uniform1uiv(this.addr,e)}function CC(n,e){n.uniform2uiv(this.addr,e)}function IC(n,e){n.uniform3uiv(this.addr,e)}function PC(n,e){n.uniform4uiv(this.addr,e)}function LC(n,e,t){let i=this.cache,s=e.length,r=yf(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=vf(gb):o=mb;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function NC(n,e,t){let i=this.cache,s=e.length,r=yf(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yb,r[o])}function DC(n,e,t){let i=this.cache,s=e.length,r=yf(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=vf(xb):o=vb;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function OC(n,e,t){let i=this.cache,s=e.length,r=yf(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_b,r[o])}function kC(n){switch(n){case 5126:return xC;case 35664:return _C;case 35665:return yC;case 35666:return vC;case 35674:return bC;case 35675:return MC;case 35676:return SC;case 5124:case 35670:return wC;case 35667:case 35671:return EC;case 35668:case 35672:return TC;case 35669:case 35673:return AC;case 5125:return RC;case 36294:return CC;case 36295:return IC;case 36296:return PC;case 35678:case 36198:case 36298:case 36306:case 35682:return LC;case 35679:case 36299:case 36307:return NC;case 35680:case 36300:case 36308:case 36293:return DC;case 36289:case 36303:case 36311:case 36292:return OC}}var W0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gC(t.type)}},X0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kC(t.type)}},q0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},G0=/(\w+)(\])?(\[|\.)?/g;function Qv(n,e){n.seq.push(e),n.map[e.id]=e}function UC(n,e,t){let i=n.name,s=i.length;for(G0.lastIndex=0;;){let r=G0.exec(i),o=G0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qv(t,c===void 0?new W0(a,n,e):new X0(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new q0(a),Qv(t,h)),t=h}}}var dl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);UC(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function eb(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var FC=37297,BC=0;function HC(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var tb=new Ze;function zC(n){at._getMatrix(tb,at.workingColorSpace,n);let e=`mat3( ${tb.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Rc:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nb(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+HC(n.getShaderSource(e),a)}else return r}function GC(n,e){let t=zC(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var VC={[p0]:"Linear",[m0]:"Reinhard",[g0]:"Cineon",[x0]:"ACESFilmic",[y0]:"AgX",[v0]:"Neutral",[_0]:"Custom"};function WC(n,e){let t=VC[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gf=new L;function XC(){at.getLuminanceCoefficients(gf);let n=gf.x.toFixed(4),e=gf.y.toFixed(4),t=gf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qC(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(au).join(`
`)}function $C(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YC(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function au(n){return n!==""}function ib(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sb(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var KC=/^[ \t]*#include +<([\w\d./]+)>/gm;function $0(n){return n.replace(KC,jC)}function jC(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $0(t)}var ZC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rb(n){return n.replace(ZC,JC)}function JC(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ob(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var QC={[Zc]:"SHADOWMAP_TYPE_PCF",[ol]:"SHADOWMAP_TYPE_VSM"};function eI(n){return QC[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tI={[ll]:"ENVMAP_MODE_REFRACTION"};function nI(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tI[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iI={[f0]:"ENVMAP_BLENDING_MULTIPLY",[Sv]:"ENVMAP_BLENDING_MIX",[wv]:"ENVMAP_BLENDING_ADD"};function sI(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iI[n.combine]||"ENVMAP_BLENDING_NONE"}function rI(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=eI(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=nI(t),h=sI(t),d=qC(t),f=$C(r),p=s.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(au).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(au).join(`
`),g.length>0&&(g+=`
`)):(v=[ob(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(au).join(`
`),g=[ob(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ms?"#define TONE_MAPPING":"",t.toneMapping!==ms?ot.tonemapping_pars_fragment:"",t.toneMapping!==ms?WC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,GC("linearToOutputTexel",t.outputColorSpace),XC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(au).join(`
`)),o=$0(o),o=ib(o,t),o=sb(o,t),a=$0(a),a=ib(a,t),a=sb(a,t),o=rb(o),a=rb(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===N0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===N0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+v+o,w=m+g+a,b=eb(s,s.VERTEX_SHADER,y),A=eb(s,s.FRAGMENT_SHADER,w);s.attachShader(p,b),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(I){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",H=s.getShaderInfoLog(b)||"",X=s.getShaderInfoLog(A)||"",D=F.trim(),q=H.trim(),Z=X.trim(),$=!0,ce=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,A);else{let j=nb(s,b,"vertex"),re=nb(s,A,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+j+`
`+re)}else D!==""?Ge("WebGLProgram: Program Info Log:",D):(q===""||Z==="")&&(ce=!1);ce&&(I.diagnostics={runnable:$,programLog:D,vertexShader:{log:q,prefix:v},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(b),s.deleteShader(A),_=new dl(s,p),E=YC(s,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,FC)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BC++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}var oI=0,Y0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new K0(e),t.set(e,i)),i}},K0=class{constructor(e){this.id=oI++,this.code=e,this.usedTimes=0}};function aI(n){return n===Gr||n===nu||n===iu}function lI(n,e,t,i,s,r){let o=new Ka,a=new Y0,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,U,I,F,H){let X=I.fog,D=F.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=e.get(_.envMap||q,Z),ce=d[_.type],j=i.precision;_.precision!==null&&(j=i.getMaxPrecision(_.precision),j!==_.precision&&Ge("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let re=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ae=re!==void 0?re.length:0,He=0;D.morphAttributes.position!==void 0&&(He=1),D.morphAttributes.normal!==void 0&&(He=2),D.morphAttributes.color!==void 0&&(He=3);let et,ee,Ee,Ue;if(ce){let Se=_s[ce];et=Se.vertexShader,ee=Se.fragmentShader}else{et=_.vertexShader,ee=_.fragmentShader;let Se=a.getVertexShaderStage(_),Et=a.getFragmentShaderStage(_);a.update(_,Se,Et),Ee=Se.id,Ue=Et.id}let Xe=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),nt=F.isInstancedMesh===!0,sn=F.isBatchedMesh===!0,$e=!!_.map,wt=!!_.matcap,It=!!$,dt=It&&$.isPMREMTexture===!0,Tn=!!_.aoMap,un=!!_.lightMap,Qn=!!_.bumpMap&&_.wireframe===!1,Xt=!!_.normalMap,os=!!_.displacementMap,yn=!!_.emissiveMap,Mi=!!_.metalnessMap,Si=!!_.roughnessMap,wi=_.anisotropy>0,B=_.clearcoat>0,Ei=_.diffuseRoughness>0,Ht=_.dispersion>0,zt=_.retroreflectivity>0,be=_.iridescence>0,hn=_.sheen>0,qe=_.transmission>0,Qe=wi&&!!_.anisotropyMap,C=B&&!!_.clearcoatMap,M=B&&!!_.clearcoatNormalMap,G=B&&!!_.clearcoatRoughnessMap,le=Ei&&!!_.diffuseRoughnessMap,ie=be&&!!_.iridescenceMap,pe=be&&!!_.iridescenceThicknessMap,ye=hn&&!!_.sheenColorMap,J=hn&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ge=!!_.specularColorMap,P=!!_.specularIntensityMap,te=qe&&!!_.transmissionMap,K=qe&&!!_.thicknessMap,xe=!!_.gradientMap,fe=!!_.alphaMap,me=_.alphaTest>0,Ve=!!_.alphaHash,rt=!!_.extensions,ue=ms;_.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(ue=n.toneMapping);let We=dt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,st={shaderID:ce,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:ee,defines:_.defines,customVertexShaderID:Ee,customFragmentShaderID:Ue,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:sn,batchingColor:sn&&F._colorsTexture!==null,instancing:nt,instancingColor:nt&&F.instanceColor!==null,instancingMorph:nt&&F.morphTexture!==null,outputColorSpace:Xe===null?n.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:$e,matcap:wt,envMap:It,envMapMode:It&&$.mapping,envMapPMREM:dt,envMapMaxLod:dt?We.length-1:null,envMapSize:dt?We[0].width:null,aoMap:Tn,lightMap:un,bumpMap:Qn,normalMap:Xt,displacementMap:os,emissiveMap:yn,normalMapObjectSpace:Xt&&_.normalMapType===Rv,normalMapTangentSpace:Xt&&_.normalMapType===ru,packedNormalMap:Xt&&_.normalMapType===ru&&aI(_.normalMap.format),metalnessMap:Mi,roughnessMap:Si,anisotropy:wi,anisotropyMap:Qe,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:Ei,diffuseRoughnessMap:le,dispersion:Ht,retroreflection:zt,iridescence:be,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:hn,sheenColorMap:ye,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ge,specularIntensityMap:P,transmission:qe,transmissionMap:te,thicknessMap:K,gradientMap:xe,opaque:_.transparent===!1&&_.blending===al&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:me,alphaHash:Ve,combine:_.combine,mapUv:$e&&f(_.map.channel),aoMapUv:Tn&&f(_.aoMap.channel),lightMapUv:un&&f(_.lightMap.channel),bumpMapUv:Qn&&f(_.bumpMap.channel),normalMapUv:Xt&&f(_.normalMap.channel),displacementMapUv:os&&f(_.displacementMap.channel),emissiveMapUv:yn&&f(_.emissiveMap.channel),metalnessMapUv:Mi&&f(_.metalnessMap.channel),roughnessMapUv:Si&&f(_.roughnessMap.channel),anisotropyMapUv:Qe&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:ge&&f(_.specularColorMap.channel),specularIntensityMapUv:P&&f(_.specularIntensityMap.channel),transmissionMapUv:te&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:fe&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Xt||wi),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&($e||fe),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Te,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:He,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:H.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:$e&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:yn&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ii,flipSided:_.side===In,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||sn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function v(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)E.push(U),E.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(g(E,_),m(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let E=d[_.type],U;if(E){let I=_s[E];U=zv.clone(I.uniforms)}else U=_.uniforms;return U}function w(_,E){let U=u.get(E);return U!==void 0?++U.usedTimes:(U=new rI(n,E,_,s),c.push(U),u.set(E,U)),U}function b(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:T}}function cI(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function uI(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ab(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lb(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,g,m){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=g,y.group=m),e++,y}function l(d,f,p,v,g,m,y){y.reversedDepth===!0&&(g=-g);let w=a(d,f,p,v,g,m);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(d,f,p,v,g,m){let y=a(d,f,p,v,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||uI),i.length>1&&i.sort(f||ab),s.length>1&&s.sort(f||ab)}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function hI(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new lb,n.set(i,[o])):s>=r.length?(o=new lb,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function dI(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new de};break;case"SpotLight":t={position:new L,direction:new L,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new de,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new de,groundColor:new de};break;case"RectAreaLight":t={color:new de,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function fI(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var pI=0;function mI(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gI(n){let e=new dI,t=fI(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new Ke,o=new Ke;function a(c){let u=0,h=0,d=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,y=0,w=0,b=0,A=0,T=0,_=0,E=0,U=0,I=0;c.sort(mI);for(let H=0,X=c.length;H<X;H++){let D=c[H],q=D.color,Z=D.intensity,$=D.distance,ce=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Gr?ce=D.shadow.map.texture:ce=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=q.r*Z,h+=q.g*Z,d+=q.b*Z;else if(D.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(D.sh.coefficients[j],Z);I++}else if(D.isSunLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let re=D.shadow,ae=t.get(D);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[p]=ae,i.sunShadowMap[p]=ce;let He=re.getViewportCount();for(let et=0;et<He;et++)i.sunShadowMatrix[v+et]=re.getMatrix(et),i.sunShadowCascade[v+et]=re._cascadeData[et];v+=He,p++}i.sun[f]=j,f++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let re=D.shadow,ae=t.get(D);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,i.directionalShadow[g]=ae,i.directionalShadowMap[g]=ce,i.directionalShadowMatrix[g]=D.shadow.matrix,A++}i.directional[g]=j,g++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(q).multiplyScalar(Z),j.distance=$,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[y]=j;let re=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,re.updateMatrices(D),D.castShadow&&U++),i.spotLightMatrix[y]=re.matrix,D.castShadow){let ae=t.get(D);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,i.spotShadow[y]=ae,i.spotShadowMap[y]=ce,_++}y++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(q).multiplyScalar(Z),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=j,w++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let re=D.shadow,ae=t.get(D);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,ae.shadowCameraNear=re.camera.near,ae.shadowCameraFar=re.camera.far,i.pointShadow[m]=ae,i.pointShadowMap[m]=ce,i.pointShadowMatrix[m]=D.shadow.matrix,T++}i.point[m]=j,m++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(Z),j.groundColor.copy(D.groundColor).multiplyScalar(Z),i.hemi[b]=j,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let F=i.hash;(F.sunLength!==f||F.directionalLength!==g||F.pointLength!==m||F.spotLength!==y||F.rectAreaLength!==w||F.hemiLength!==b||F.numSunShadows!==p||F.numDirectionalShadows!==A||F.numPointShadows!==T||F.numSpotShadows!==_||F.numSpotMaps!==E||F.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=g,i.spot.length=y,i.rectArea.length=w,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-U,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=I,F.sunLength=f,F.directionalLength=g,F.pointLength=m,F.spotLength=y,F.rectAreaLength=w,F.hemiLength=b,F.numSunShadows=p,F.numDirectionalShadows=A,F.numPointShadows=T,F.numSpotShadows=_,F.numSpotMaps=E,F.numLightProbes=I,i.version=pI++)}function l(c,u){let h=0,d=0,f=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let b=c[y];if(b.isSunLight){let A=i.sun[h];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),h++}else if(b.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(b.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function cb(n){let e=new gI(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function xI(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cb(n),e.set(s,[a])):r>=o.length?(a=new cb(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var _I=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yI=`uniform sampler2D shadow_pass;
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
}`,vI=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],bI=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],ub=new Ke,ou=new L,V0=new L;function MI(n,e,t){let i=new Hr,s=new ne,r=new ne,o=new Tt,a=new xd,l=new _d,c={},u=t.maxTextureSize,h={[fs]:In,[In]:fs,[Ii]:Ii},d=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:_I,fragmentShader:yI}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Gt;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zc;let m=this.type;this.render=function(T,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===sv&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zc);let U=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Fo),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let X=m!==this.type;X&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(q=>q.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,q=T.length;D<q;D++){let Z=T[D],$=Z.shadow;if($===void 0){Ge("WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ce=$.getFrameExtents();s.multiply(ce),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,$.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=j,$.map===null||X===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ol){if(Z.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Yn(s.x,s.y,{format:Gr,type:fi,minFilter:dn,magFilter:dn,generateMipmaps:!1}),$.map.texture.name=Z.name+".shadowMap",$.map.depthTexture=new Ks(s.x,s.y,di),$.map.depthTexture.name=Z.name+".shadowMapDepth",$.map.depthTexture.format=qs,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=mt,$.map.depthTexture.magFilter=mt}else Z.isPointLight?($.map=new lu(s.x),$.map.depthTexture=new Hc(s.x,Ki)):($.map=new Yn(s.x,s.y),$.map.depthTexture=new Ks(s.x,s.y,Ki)),$.map.depthTexture.name=Z.name+".shadowMap",$.map.depthTexture.format=qs,this.type===Zc?($.map.depthTexture.compareFunction=j?I0:C0,$.map.depthTexture.minFilter=dn,$.map.depthTexture.magFilter=dn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=mt,$.map.depthTexture.magFilter=mt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let re=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Z.isPointLight!==!0&&$.updateMatrices(Z,E);let ae=($.camera.layers.mask&4294967294)!==0?$.camera.layers:E.layers;for(let He=0;He<re;He++){let et=$.getCamera(He);if(Z.isPointLight){let ee=$.camera,Ee=$.matrix,Ue=Z.distance||ee.far;Ue!==ee.far&&(ee.far=Ue,ee.updateProjectionMatrix()),ou.setFromMatrixPosition(Z.matrixWorld),ee.position.copy(ou),V0.copy(ee.position),V0.add(vI[He]),ee.up.copy(bI[He]),ee.lookAt(V0),ee.updateMatrixWorld(),Ee.makeTranslation(-ou.x,-ou.y,-ou.z),ub.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),$._frustum.setFromProjectionMatrix(ub,ee.coordinateSystem,ee.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,He),n.clear();else{He===0&&(n.setRenderTarget($.map),n.clear());let ee=$.getViewport(He);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),H.viewport(o)}i=$.getFrustum(He),b(_,E,et,Z,ae,this.type)}$.isPointLightShadow!==!0&&this.type===ol&&y($,E),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(U,I,F)};function y(T,_){let E=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Yn(s.x,s.y,{format:Gr,type:fi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,E,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,E,f,v,null)}function w(T,_,E,U){let I=null,F=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)I=F;else if(I=E.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=I.uuid,X=_.uuid,D=c[H];D===void 0&&(D={},c[H]=D);let q=D[X];q===void 0&&(q=I.clone(),D[X]=q,_.addEventListener("dispose",A)),I=q}if(I.visible=_.visible,I.wireframe=_.wireframe,U===ol?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:h[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=n.properties.get(I);H.light=E}return I}function b(T,_,E,U,I,F){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===ol)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let D=e.update(T),q=T.material;if(Array.isArray(q)){let Z=D.groups;for(let $=0,ce=Z.length;$<ce;$++){let j=Z[$],re=q[j.materialIndex];if(re&&re.visible){let ae=w(T,re,U,F);T.onBeforeShadow(n,T,_,E,D,ae,j),n.renderBufferDirect(E,null,D,ae,T,j),T.onAfterShadow(n,T,_,E,D,ae,j)}}}else if(q.visible){let Z=w(T,q,U,F);T.onBeforeShadow(n,T,_,E,D,Z,null),n.renderBufferDirect(E,null,D,Z,T,null),T.onAfterShadow(n,T,_,E,D,Z,null)}}let X=T.children;for(let D=0,q=X.length;D<q;D++)b(X[D],_,E,U,I,F)}function A(T){T.target.removeEventListener("dispose",A);for(let E in c){let U=c[E],I=T.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function SI(n,e){function t(){let P=!1,te=new Tt,K=null,xe=new Tt(0,0,0,0);return{setMask:function(fe){K!==fe&&!P&&(n.colorMask(fe,fe,fe,fe),K=fe)},setLocked:function(fe){P=fe},setClear:function(fe,me,Ve,rt,ue){ue===!0&&(fe*=rt,me*=rt,Ve*=rt),te.set(fe,me,Ve,rt),xe.equals(te)===!1&&(n.clearColor(fe,me,Ve,rt),xe.copy(te))},reset:function(){P=!1,K=null,xe.set(-1,0,0,0)}}}function i(){let P=!1,te=!1,K=null,xe=null,fe=null;return{setReversed:function(me){if(te!==me){let Ve=e.get("EXT_clip_control");me?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),te=me;let rt=fe;fe=null,this.setClear(rt)}},getReversed:function(){return te},setTest:function(me){me?Te(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(me){K!==me&&!P&&(n.depthMask(me),K=me)},setFunc:function(me){if(te&&(me=Fv[me]),xe!==me){switch(me){case td:n.depthFunc(n.NEVER);break;case nd:n.depthFunc(n.ALWAYS);break;case id:n.depthFunc(n.LESS);break;case Va:n.depthFunc(n.LEQUAL);break;case sd:n.depthFunc(n.EQUAL);break;case rd:n.depthFunc(n.GEQUAL);break;case od:n.depthFunc(n.GREATER);break;case ad:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=me}},setLocked:function(me){P=me},setClear:function(me){fe!==me&&(fe=me,te&&(me=1-me),n.clearDepth(me))},reset:function(){P=!1,K=null,xe=null,fe=null,te=!1}}}function s(){let P=!1,te=null,K=null,xe=null,fe=null,me=null,Ve=null,rt=null,ue=null;return{setTest:function(We){P||(We?Te(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(We){te!==We&&!P&&(n.stencilMask(We),te=We)},setFunc:function(We,st,Se){(K!==We||xe!==st||fe!==Se)&&(n.stencilFunc(We,st,Se),K=We,xe=st,fe=Se)},setOp:function(We,st,Se){(me!==We||Ve!==st||rt!==Se)&&(n.stencilOp(We,st,Se),me=We,Ve=st,rt=Se)},setLocked:function(We){P=We},setClear:function(We){ue!==We&&(n.clearStencil(We),ue=We)},reset:function(){P=!1,te=null,K=null,xe=null,fe=null,me=null,Ve=null,rt=null,ue=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,w=null,b=null,A=null,T=null,_=null,E=new de(0,0,0),U=0,I=!1,F=null,H=null,X=null,D=null,q=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ce=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=ce>=1):j.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=ce>=2);let re=null,ae={},He=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),ee=new Tt().fromArray(He),Ee=new Tt().fromArray(et);function Ue(P,te,K,xe){let fe=new Uint8Array(4),me=n.createTexture();n.bindTexture(P,me),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<K;Ve++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(te+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return me}let Xe={};Xe[n.TEXTURE_2D]=Ue(n.TEXTURE_2D,n.TEXTURE_2D,1),Xe[n.TEXTURE_CUBE_MAP]=Ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[n.TEXTURE_2D_ARRAY]=Ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xe[n.TEXTURE_3D]=Ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Te(n.DEPTH_TEST),o.setFunc(Va),Qn(!1),Xt(a0),Te(n.CULL_FACE),Tn(Fo);function Te(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function nt(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function sn(P,te){return d[P]!==te?(n.bindFramebuffer(P,te),d[P]=te,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function $e(P,te){let K=p,xe=!1;if(P){K=f.get(te),K===void 0&&(K=[],f.set(te,K));let fe=P.textures;if(K.length!==fe.length||K[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Ve=fe.length;me<Ve;me++)K[me]=n.COLOR_ATTACHMENT0+me;K.length=fe.length,xe=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,xe=!0);xe&&n.drawBuffers(K)}function wt(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let It={[Bo]:n.FUNC_ADD,[ov]:n.FUNC_SUBTRACT,[av]:n.FUNC_REVERSE_SUBTRACT};It[lv]=n.MIN,It[cv]=n.MAX;let dt={[uv]:n.ZERO,[hv]:n.ONE,[dv]:n.SRC_COLOR,[h0]:n.SRC_ALPHA,[_v]:n.SRC_ALPHA_SATURATE,[gv]:n.DST_COLOR,[pv]:n.DST_ALPHA,[fv]:n.ONE_MINUS_SRC_COLOR,[d0]:n.ONE_MINUS_SRC_ALPHA,[xv]:n.ONE_MINUS_DST_COLOR,[mv]:n.ONE_MINUS_DST_ALPHA,[yv]:n.CONSTANT_COLOR,[vv]:n.ONE_MINUS_CONSTANT_COLOR,[bv]:n.CONSTANT_ALPHA,[Mv]:n.ONE_MINUS_CONSTANT_ALPHA};function Tn(P,te,K,xe,fe,me,Ve,rt,ue,We){if(P===Fo){g===!0&&(nt(n.BLEND),g=!1);return}if(g===!1&&(Te(n.BLEND),g=!0),P!==rv){if(P!==m||We!==I){if((y!==Bo||A!==Bo)&&(n.blendEquation(n.FUNC_ADD),y=Bo,A=Bo),We)switch(P){case al:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ps:n.blendFunc(n.ONE,n.ONE);break;case c0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case u0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",P);break}else switch(P){case al:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case c0:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case u0:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",P);break}w=null,b=null,T=null,_=null,E.set(0,0,0),U=0,m=P,I=We}return}fe=fe||te,me=me||K,Ve=Ve||xe,(te!==y||fe!==A)&&(n.blendEquationSeparate(It[te],It[fe]),y=te,A=fe),(K!==w||xe!==b||me!==T||Ve!==_)&&(n.blendFuncSeparate(dt[K],dt[xe],dt[me],dt[Ve]),w=K,b=xe,T=me,_=Ve),(rt.equals(E)===!1||ue!==U)&&(n.blendColor(rt.r,rt.g,rt.b,ue),E.copy(rt),U=ue),m=P,I=!1}function un(P,te){P.side===Ii?nt(n.CULL_FACE):Te(n.CULL_FACE);let K=P.side===In;te&&(K=!K),Qn(K),P.blending===al&&P.transparent===!1?Tn(Fo):Tn(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let xe=P.stencilWrite;a.setTest(xe),xe&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),yn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qn(P){F!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),F=P)}function Xt(P){P!==nv?(Te(n.CULL_FACE),P!==H&&(P===a0?n.cullFace(n.BACK):P===iv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),H=P}function os(P){P!==X&&($&&n.lineWidth(P),X=P)}function yn(P,te,K){P?(Te(n.POLYGON_OFFSET_FILL),(D!==te||q!==K)&&(D=te,q=K,o.getReversed()&&(te=-te,K=-K),n.polygonOffset(te,K))):nt(n.POLYGON_OFFSET_FILL)}function Mi(P){P?Te(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function Si(P){P===void 0&&(P=n.TEXTURE0+Z-1),re!==P&&(n.activeTexture(P),re=P)}function wi(P,te,K){K===void 0&&(re===null?K=n.TEXTURE0+Z-1:K=re);let xe=ae[K];xe===void 0&&(xe={type:void 0,texture:void 0},ae[K]=xe),(xe.type!==P||xe.texture!==te)&&(re!==K&&(n.activeTexture(K),re=K),n.bindTexture(P,te||Xe[P]),xe.type=P,xe.texture=te)}function B(){let P=ae[re];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ei(){try{n.compressedTexImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Ht(){try{n.compressedTexImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function zt(){try{n.texSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function be(){try{n.texSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function hn(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Qe(){try{n.texStorage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function C(){try{n.texStorage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function M(){try{n.texImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function G(){try{n.texImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function le(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function ie(P,te){h[P]!==te&&(n.pixelStorei(P,te),h[P]=te)}function pe(P){ee.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),ee.copy(P))}function ye(P){Ee.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Ee.copy(P))}function J(P,te){let K=c.get(te);K===void 0&&(K=new WeakMap,c.set(te,K));let xe=K.get(P);xe===void 0&&(xe=n.getUniformBlockIndex(te,P.name),n.uniformBlockBinding(te,xe,xe),K.set(P,xe))}function Q(P,te,K){let fe=c.get(te).get(P);l[fe]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,K),l[fe]=K)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},re=null,ae={},d={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,w=null,b=null,A=null,T=null,_=null,E=new de(0,0,0),U=0,I=!1,F=null,H=null,X=null,D=null,q=null,ee.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Te,disable:nt,bindFramebuffer:sn,drawBuffers:$e,useProgram:wt,setBlending:Tn,setMaterial:un,setFlipSided:Qn,setCullFace:Xt,setLineWidth:os,setPolygonOffset:yn,setScissorTest:Mi,activeTexture:Si,bindTexture:wi,unbindTexture:B,compressedTexImage2D:Ei,compressedTexImage3D:Ht,texImage2D:M,texImage3D:G,pixelStorei:ie,getParameter:le,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Qe,texStorage3D:C,texSubImage2D:zt,texSubImage3D:be,compressedTexSubImage2D:hn,compressedTexSubImage3D:qe,scissor:pe,viewport:ye,reset:ge}}function wI(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return g?new OffscreenCanvas(C,M):qa("canvas")}function y(C,M,G){let le=1,ie=Qe(C);if((ie.width>G||ie.height>G)&&(le=G/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(le*ie.width),ye=Math.floor(le*ie.height);d===void 0&&(d=m(pe,ye));let J=M?m(pe,ye):d;return J.width=pe,J.height=ye,J.getContext("2d").drawImage(C,0,0,pe,ye),Ge("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+ye+")."),J}else return"data"in C&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function w(C){return C.generateMipmaps}function b(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,M,G,le,ie,pe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye;le&&(ye=e.get("EXT_texture_norm16"),ye||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&ye&&(J=ye.R16_EXT),G===n.SHORT&&ye&&(J=ye.R16_SNORM_EXT)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),M===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&ye&&(J=ye.RG16_EXT),G===n.SHORT&&ye&&(J=ye.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_SHORT&&ye&&(J=ye.RGB16_EXT),G===n.SHORT&&ye&&(J=ye.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let Q=pe?Rc:at.getTransfer(ie);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=Q===vt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ye&&(J=ye.RGBA16_EXT),G===n.SHORT&&ye&&(J=ye.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(C,M){let G;return C?M===null||M===Ki||M===Go?G=n.DEPTH24_STENCIL8:M===di?G=n.DEPTH32F_STENCIL8:M===ul&&(G=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ki||M===Go?G=n.DEPTH_COMPONENT24:M===di?G=n.DEPTH_COMPONENT32F:M===ul&&(G=n.DEPTH_COMPONENT16),G}function E(C,M){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==mt&&C.minFilter!==dn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function U(C){let M=new WeakRef(C);i.get(C).__ref=M,p.add(M),v.register(C,M,M)}function I(C){let M=i.get(C).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function F(C){X(C.target)}function H(C){D(C.target)}function X(C){C.removeEventListener("dispose",F),I(C),Z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function D(C){C.removeEventListener("dispose",H),I(C),ce(C)}function q(){for(let C of p){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):X(M))}p.clear(),h.clear()}function Z(C){let M=i.get(C);if(M.__webglInit===void 0)return;let G=C.source,le=f.get(G);if(le){let ie=le[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&$(C),Object.keys(le).length===0&&f.delete(G)}i.remove(C)}function $(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let G=C.source,le=f.get(G);delete le[M.__cacheKey],o.memory.textures--}function ce(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&X(G),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let pe=0;pe<M.__webglFramebuffer[ie].length;pe++)n.deleteFramebuffer(M.__webglFramebuffer[ie][pe]);else n.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[ie]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let le=C.textures;for(let ie=0,pe=le.length;ie<pe;ie++){let ye=i.get(le[ie]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(le[ie])}i.remove(C)}let j=0;function re(){j=0}function ae(){return j}function He(C){j=C}function et(){let C=j;return C>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function ee(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Ee(C,M){let G=i.get(C);if(C.isVideoTexture&&hn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let le=C.image;if(le===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{un(G,C,M);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function Ue(C,M){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){un(G,C,M);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function Xe(C,M){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){un(G,C,M);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function Te(C,M){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Qn(G,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let nt={[kr]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[Wa]:n.MIRRORED_REPEAT},sn={[mt]:n.NEAREST,[Cd]:n.NEAREST_MIPMAP_NEAREST,[zo]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[cl]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},$e={[Iv]:n.NEVER,[P0]:n.ALWAYS,[Pv]:n.LESS,[C0]:n.LEQUAL,[Lv]:n.EQUAL,[I0]:n.GEQUAL,[Nv]:n.GREATER,[Dv]:n.NOTEQUAL};function wt(C,M){if(M.type===di&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===dn||M.magFilter===cl||M.magFilter===zo||M.magFilter===Pi||M.minFilter===dn||M.minFilter===cl||M.minFilter===zo||M.minFilter===Pi)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,nt[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,nt[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,nt[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,sn[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,sn[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,$e[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mt||M.minFilter!==zo&&M.minFilter!==Pi||M.type===di&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function It(C,M){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",F),U(M));let le=M.source,ie=f.get(le);ie===void 0&&(ie={},f.set(le,ie));let pe=ee(M);if(pe!==C.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[pe].usedTimes++;let ye=ie[C.__cacheKey];ye!==void 0&&(ie[C.__cacheKey].usedTimes--,ye.usedTimes===0&&$(M)),C.__cacheKey=pe,C.__webglTexture=ie[pe].texture}return G}function dt(C,M,G){return Math.floor(Math.floor(C/G)/M)}function Tn(C,M,G,le){let pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,le,M.data);else{pe.sort((P,te)=>P.start-te.start);let ye=0;for(let P=1;P<pe.length;P++){let te=pe[ye],K=pe[P],xe=te.start+te.count,fe=dt(K.start,M.width,4),me=dt(te.start,M.width,4);K.start<=xe+1&&fe===me&&dt(K.start+K.count-1,M.width,4)===fe?te.count=Math.max(te.count,K.start+K.count-te.start):(++ye,pe[ye]=K)}pe.length=ye+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let P=0,te=pe.length;P<te;P++){let K=pe[P],xe=Math.floor(K.start/4),fe=Math.ceil(K.count/4),me=xe%M.width,Ve=Math.floor(xe/M.width),rt=fe,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(n.TEXTURE_2D,0,me,Ve,rt,ue,G,le,M.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function un(C,M,G){let le=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=n.TEXTURE_3D);let ie=It(C,M),pe=M.source;t.bindTexture(le,C.__webglTexture,n.TEXTURE0+G);let ye=i.get(pe);if(pe.version!==ye.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ue=at.getPrimaries(at.workingColorSpace),We=M.colorSpace===ir?null:at.getPrimaries(M.colorSpace),st=M.colorSpace===ir||ue===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=y(M.image,!1,s.maxTextureSize);Q=qe(M,Q);let ge=r.convert(M.format,M.colorSpace),P=r.convert(M.type),te=T(M.internalFormat,ge,P,M.normalized,M.colorSpace,M.isVideoTexture);wt(le,M);let K,xe=M.mipmaps,fe=M.isVideoTexture!==!0,me=ye.__version===void 0||ie===!0,Ve=pe.dataReady,rt=E(M,Q);if(M.isDepthTexture)te=_(M.format===nr,M.type),me&&(fe?t.texStorage2D(n.TEXTURE_2D,1,te,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,te,Q.width,Q.height,0,ge,P,null));else if(M.isDataTexture)if(xe.length>0){fe&&me&&t.texStorage2D(n.TEXTURE_2D,rt,te,xe[0].width,xe[0].height);for(let ue=0,We=xe.length;ue<We;ue++)K=xe[ue],fe?Ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,ge,P,K.data):t.texImage2D(n.TEXTURE_2D,ue,te,K.width,K.height,0,ge,P,K.data);M.generateMipmaps=!1}else fe?(me&&t.texStorage2D(n.TEXTURE_2D,rt,te,Q.width,Q.height),Ve&&Tn(M,Q,ge,P)):t.texImage2D(n.TEXTURE_2D,0,te,Q.width,Q.height,0,ge,P,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){fe&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,te,xe[0].width,xe[0].height,Q.depth);for(let ue=0,We=xe.length;ue<We;ue++)if(K=xe[ue],M.format!==Li)if(ge!==null)if(fe){if(Ve)if(M.layerUpdates.size>0){let st=z0(K.width,K.height,M.format,M.type);for(let Se of M.layerUpdates){let Et=K.data.subarray(Se*st/K.data.BYTES_PER_ELEMENT,(Se+1)*st/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Se,K.width,K.height,1,ge,Et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,Q.depth,ge,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,te,K.width,K.height,Q.depth,0,K.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,Q.depth,ge,P,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,te,K.width,K.height,Q.depth,0,ge,P,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{fe&&me&&t.texStorage2D(n.TEXTURE_2D,rt,te,xe[0].width,xe[0].height);for(let ue=0,We=xe.length;ue<We;ue++)K=xe[ue],M.format!==Li?ge!==null?fe?Ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,ge,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,te,K.width,K.height,0,K.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,ge,P,K.data):t.texImage2D(n.TEXTURE_2D,ue,te,K.width,K.height,0,ge,P,K.data)}else if(M.isDataArrayTexture)if(fe){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,te,Q.width,Q.height,Q.depth),Ve)if(M.layerUpdates.size>0){let ue=z0(Q.width,Q.height,M.format,M.type);for(let We of M.layerUpdates){let st=Q.data.subarray(We*ue/Q.data.BYTES_PER_ELEMENT,(We+1)*ue/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,Q.width,Q.height,1,ge,P,st)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,P,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,Q.width,Q.height,Q.depth,0,ge,P,Q.data);else if(M.isData3DTexture)fe?(me&&t.texStorage3D(n.TEXTURE_3D,rt,te,Q.width,Q.height,Q.depth),Ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,P,Q.data)):t.texImage3D(n.TEXTURE_3D,0,te,Q.width,Q.height,Q.depth,0,ge,P,Q.data);else if(M.isFramebufferTexture){if(me)if(fe)t.texStorage2D(n.TEXTURE_2D,rt,te,Q.width,Q.height);else{let ue=Q.width,We=Q.height;for(let st=0;st<rt;st++)t.texImage2D(n.TEXTURE_2D,st,te,ue,We,0,ge,P,null),ue>>=1,We>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),Q.parentNode!==ue){ue.appendChild(Q),h.add(M),ue.onpaint=We=>{let st=We.changedElements;for(let Se of h)st.includes(Se.image)&&(Se.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let st=n.RGBA,Se=n.RGBA,Et=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,st,Se,Et,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(fe&&me){let ue=Qe(xe[0]);t.texStorage2D(n.TEXTURE_2D,rt,te,ue.width,ue.height)}for(let ue=0,We=xe.length;ue<We;ue++)K=xe[ue],fe?Ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ge,P,K):t.texImage2D(n.TEXTURE_2D,ue,te,ge,P,K);M.generateMipmaps=!1}else if(fe){if(me){let ue=Qe(Q);t.texStorage2D(n.TEXTURE_2D,rt,te,ue.width,ue.height)}Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,P,Q)}else t.texImage2D(n.TEXTURE_2D,0,te,ge,P,Q);w(M)&&M.mipmapsAutoUpdate===!0&&b(le),ye.__version=pe.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Qn(C,M,G){if(M.image.length!==6)return;let le=It(C,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let pe=i.get(ie);if(ie.version!==pe.__version||le===!0){t.activeTexture(n.TEXTURE0+G);let ye=at.getPrimaries(at.workingColorSpace),J=M.colorSpace===ir?null:at.getPrimaries(M.colorSpace),Q=M.colorSpace===ir||ye===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,te=[];for(let Se=0;Se<6;Se++)!ge&&!P?te[Se]=y(M.image[Se],!0,s.maxCubemapSize):te[Se]=P?M.image[Se].image:M.image[Se],te[Se]=qe(M,te[Se]);let K=te[0],xe=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),me=T(M.internalFormat,xe,fe,M.normalized,M.colorSpace),Ve=M.isVideoTexture!==!0,rt=pe.__version===void 0||le===!0,ue=ie.dataReady,We=E(M,K);wt(n.TEXTURE_CUBE_MAP,M);let st;if(M.isDepthTexture){if(me=_(M.format===nr,M.type),rt)if(Ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,K.width,K.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,K.width,K.height,0,xe,fe,null)}else if(ge){Ve&&rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,me,K.width,K.height);for(let Se=0;Se<6;Se++){st=te[Se].mipmaps;for(let Et=0;Et<st.length;Et++){let vn=st[Et];M.format!==Li?xe!==null?Ve?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Et,0,0,vn.width,vn.height,xe,vn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Et,me,vn.width,vn.height,0,vn.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Et,0,0,vn.width,vn.height,xe,fe,vn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Et,me,vn.width,vn.height,0,xe,fe,vn.data)}}}else{if(st=M.mipmaps,Ve&&rt){st.length>0&&We++;let Se=Qe(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,me,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(P){Ve?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,te[Se].width,te[Se].height,xe,fe,te[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,te[Se].width,te[Se].height,0,xe,fe,te[Se].data);for(let Et=0;Et<st.length;Et++){let Rr=st[Et].image[Se].image;Ve?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Et+1,0,0,Rr.width,Rr.height,xe,fe,Rr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Et+1,me,Rr.width,Rr.height,0,xe,fe,Rr.data)}}else{Ve?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,xe,fe,te[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,xe,fe,te[Se]);for(let Et=0;Et<st.length;Et++){let vn=st[Et];Ve?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Et+1,0,0,xe,fe,vn.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Et+1,me,xe,fe,vn.image[Se])}}}w(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),pe.__version=ie.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Xt(C,M,G,le,ie,pe){let ye=r.convert(G.format,G.colorSpace),J=r.convert(G.type),Q=T(G.internalFormat,ye,J,G.normalized,G.colorSpace),ge=i.get(M),P=i.get(G);if(P.__renderTarget=M,!ge.__hasExternalTextures){let te=Math.max(1,M.width>>pe),K=Math.max(1,M.height>>pe);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,Q,te,K,M.depth,0,ye,J,null):t.texImage2D(ie,pe,Q,te,K,0,ye,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),be(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ie,P.__webglTexture,0,zt(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ie,P.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function os(C,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let le=M.depthTexture,ie=le&&le.isDepthTexture?le.type:null,pe=_(M.stencilBuffer,ie),ye=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(M),pe,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(M),pe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,pe,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,C)}else{let le=M.textures;for(let ie=0;ie<le.length;ie++){let pe=le[ie],ye=r.convert(pe.format,pe.colorSpace),J=r.convert(pe.type),Q=T(pe.internalFormat,ye,J,pe.normalized,pe.colorSpace);be(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(M),Q,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(M),Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yn(C,M,G){let le=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(M.depthTexture);ie.__renderTarget=M;let pe=le?M.depthTexture.image[0]:M.depthTexture.image;(!ie.__webglTexture||pe.width!==M.width||pe.height!==M.height)&&(pe.width=M.width,pe.height=M.height,M.depthTexture.needsUpdate=!0),le?Te(M.depthTexture,0):Ee(M.depthTexture,0);let ye=ie.__webglTexture,J=zt(M),Q=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ge=M.depthTexture.format===nr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===qs)be(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,ye,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,ye,0);else if(M.depthTexture.format===nr)be(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,ye,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mi(C){let M=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=le}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let le=0;le<6;le++)yn(M.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?yn(M.__webglFramebuffer[0],C,0):yn(M.__webglFramebuffer,C,0);else if(G){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=n.createRenderbuffer(),os(M.__webglDepthbuffer[le],C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),os(M.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Si(C,M,G){let le=i.get(C);M!==void 0&&Xt(le.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Mi(C)}function wi(C){let M=C.texture,G=i.get(C),le=i.get(M);C.addEventListener("dispose",H),U(C);let ie=C.textures,pe=C.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(ye||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=M.version,o.memory.textures++),pe){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let Q=0;Q<M.mipmaps.length;Q++)G.__webglFramebuffer[J][Q]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ye)for(let J=0,Q=ie.length;J<Q;J++){let ge=i.get(ie[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&be(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<ie.length;J++){let Q=ie[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ge=r.convert(Q.format,Q.colorSpace),P=r.convert(Q.type),te=T(Q.internalFormat,ge,P,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),K=zt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,te,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),os(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),wt(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Xt(G.__webglFramebuffer[J][Q],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else Xt(G.__webglFramebuffer[J],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let J=0,Q=ie.length;J<Q;J++){let ge=ie[J],P=i.get(ge),te=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,P.__webglTexture),wt(te,ge),Xt(G.__webglFramebuffer,C,ge,n.COLOR_ATTACHMENT0+J,te,0),w(ge)&&b(te)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,le.__webglTexture),wt(J,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Xt(G.__webglFramebuffer[Q],C,M,n.COLOR_ATTACHMENT0,J,Q);else Xt(G.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,J,0);w(M)?b(J):M.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Mi(C)}function B(C){let M=C.textures;for(let G=0,le=M.length;G<le;G++){let ie=M[G];if(w(ie)&&ie.mipmapsAutoUpdate===!0){let pe=A(C),ye=i.get(ie).__webglTexture;t.bindTexture(pe,ye),b(pe),t.unbindTexture()}}}let Ei=[];function Ht(C){if(C.samples>0){if(be(C)===!1){let M=C.textures,G=C.width,le=C.height,ie=n.COLOR_BUFFER_BIT,pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(C),J=M.length>1;if(J)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let P=i.get(M[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,G,le,0,0,G,le,ie,n.NEAREST),l===!0&&(Ei.length=0,Ei.push(n.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ei.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ei))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let P=i.get(M[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function zt(C){return Math.min(s.maxSamples,C.samples)}function be(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function hn(C){let M=o.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function qe(C,M){let G=C.colorSpace,le=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Cn&&G!==ir&&(at.getTransfer(G)===vt?(le!==Li||ie!==ii)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",G)),M}function Qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=re,this.getTextureUnits=ae,this.setTextureUnits=He,this.setTexture2D=Ee,this.setTexture2DArray=Ue,this.setTexture3D=Xe,this.setTextureCube=Te,this.rebindTextures=Si,this.setupRenderTarget=wi,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Mi,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=be,this.dispose=q}function EI(n,e){function t(i,s=ir){let r,o=at.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===Pd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ld)return n.UNSIGNED_SHORT_5_5_5_1;if(i===w0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===E0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===M0)return n.BYTE;if(i===S0)return n.SHORT;if(i===ul)return n.UNSIGNED_SHORT;if(i===Id)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===fi)return n.HALF_FLOAT;if(i===T0)return n.ALPHA;if(i===A0)return n.RGB;if(i===Li)return n.RGBA;if(i===qs)return n.DEPTH_COMPONENT;if(i===nr)return n.DEPTH_STENCIL;if(i===Nd)return n.RED;if(i===Dd)return n.RED_INTEGER;if(i===Gr)return n.RG;if(i===Od)return n.RG_INTEGER;if(i===kd)return n.RGBA_INTEGER;if(i===Jc||i===Qc||i===eu||i===tu)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ud||i===Fd||i===Bd||i===Hd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ud)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zd||i===Gd||i===Vd||i===Wd||i===Xd||i===nu||i===qd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zd||i===Gd)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vd)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wd)return r.COMPRESSED_R11_EAC;if(i===Xd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===nu)return r.COMPRESSED_RG11_EAC;if(i===qd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$d||i===Yd||i===Kd||i===jd||i===Zd||i===Jd||i===Qd||i===ef||i===tf||i===nf||i===sf||i===rf||i===of||i===af)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$d)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yd)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kd)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jd)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zd)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jd)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qd)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ef)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tf)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nf)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sf)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rf)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===of)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===af)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lf||i===cf||i===uf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lf)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hf||i===df||i===iu||i===ff)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===hf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===df)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ff)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var TI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AI=`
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

}`,j0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new zc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jt({vertexShader:TI,fragmentShader:AI,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Nt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Z0=class extends cs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new j0,m={},y=t.getContextAttributes(),w=null,b=null,A=[],T=[],_=new ne,E=null,U=null,I=new Rn;I.viewport=new Tt;let F=new Rn;F.viewport=new Tt;let H=[I,F],X=new Td,D=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Ee=A[ee];return Ee===void 0&&(Ee=new ja,A[ee]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ee){let Ee=A[ee];return Ee===void 0&&(Ee=new ja,A[ee]=Ee),Ee.getGripSpace()},this.getHand=function(ee){let Ee=A[ee];return Ee===void 0&&(Ee=new ja,A[ee]=Ee),Ee.getHandSpace()};function Z(ee){let Ee=T.indexOf(ee.inputSource);if(Ee===-1)return;let Ue=A[Ee];Ue!==void 0&&(Ue.update(ee.inputSource,ee.frame,c||o),Ue.dispatchEvent({type:ee.type,data:ee.inputSource}))}function $(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ce);for(let ee=0;ee<A.length;ee++){let Ee=T[ee];Ee!==null&&(T[ee]=null,A[ee].disconnect(Ee))}D=null,q=null,g.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(w),f=null,d=null,h=null,s=null,b=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),U!==null){let ee=U.camera;ee.fov=U.fov,ee.zoom=U.zoom,ee.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Xe=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=y.stencil?nr:qs,Xe=y.stencil?Go:Ki);let nt={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Yn(d.textureWidth,d.textureHeight,{format:Li,type:ii,depthTexture:new Ks(d.textureWidth,d.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Yn(f.framebufferWidth,f.framebufferHeight,{format:Li,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(ee){for(let Ee=0;Ee<ee.removed.length;Ee++){let Ue=ee.removed[Ee],Xe=T.indexOf(Ue);Xe>=0&&(T[Xe]=null,A[Xe].disconnect(Ue))}for(let Ee=0;Ee<ee.added.length;Ee++){let Ue=ee.added[Ee],Xe=T.indexOf(Ue);if(Xe===-1){for(let nt=0;nt<A.length;nt++)if(nt>=T.length){T.push(Ue),Xe=nt;break}else if(T[nt]===null){T[nt]=Ue,Xe=nt;break}if(Xe===-1)break}let Te=A[Xe];Te&&Te.connect(Ue)}}function j(ee,Ee){Ee===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Ee.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Ee=ee.near,Ue=ee.far;g.texture!==null&&(g.depthNear>0&&(Ee=g.depthNear),g.depthFar>0&&(Ue=g.depthFar)),X.near=F.near=I.near=Ee,X.far=F.far=I.far=Ue,(D!==X.near||q!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,q=X.far),X.layers.mask=ee.layers.mask|6,I.layers.mask=X.layers.mask&-5,F.layers.mask=X.layers.mask&-3;let Xe=ee.parent,Te=X.cameras;j(X,Xe);for(let nt=0;nt<Te.length;nt++)j(Te[nt],Xe);X.projectionMatrix.copy(I.projectionMatrix),X.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&ee.isPerspectiveCamera&&(U={camera:ee,fov:ee.fov,zoom:ee.zoom}),re(ee,X,Xe)};function re(ee,Ee,Ue){Ue===null?ee.matrix.copy(Ee.matrixWorld):(ee.matrix.copy(Ue.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Ee.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Ee.projectionMatrix),ee.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Co*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(ee){return m[ee]};let ae=null;function He(ee,Ee){if(u=Ee.getViewerPose(c||o),p=Ee,u!==null){let Ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Xe=!1;Ue.length!==X.cameras.length&&(X.cameras.length=0,Xe=!0);for(let $e=0;$e<Ue.length;$e++){let wt=Ue[$e],It=null;if(f!==null)It=f.getViewport(wt);else{let Tn=h.getViewSubImage(d,wt);It=Tn.viewport,$e===0&&(e.setRenderTargetTextures(b,Tn.colorTexture,Tn.depthStencilTexture),e.setRenderTarget(b))}let dt=H[$e];dt===void 0&&(dt=new Rn,dt.layers.enable($e),dt.viewport=new Tt,H[$e]=dt),dt.matrix.fromArray(wt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(wt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(It.x,It.y,It.width,It.height),$e===0&&(X.matrix.copy(dt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Xe===!0&&X.cameras.push(dt)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let $e=h.getDepthInformation(Ue[0]);$e&&$e.isValid&&$e.texture&&g.init($e,s.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let $e=0;$e<Ue.length;$e++){let wt=Ue[$e].camera;if(wt){let It=m[wt];It||(It=new zc,m[wt]=It);let dt=h.getCameraImage(wt);It.sourceTexture=dt}}}}for(let Ue=0;Ue<A.length;Ue++){let Xe=T[Ue],Te=A[Ue];Xe!==null&&Te!==void 0&&Te.update(Xe,Ee,c||o)}ae&&ae(ee,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),p=null}let et=new hb;et.setAnimationLoop(He),this.setAnimationLoop=function(ee){ae=ee},this.dispose=function(){}}},RI=new Ke,bb=new Ze;bb.set(-1,0,0,0,1,0,0,0,1);function CI(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,F0(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,w,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===In&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===In&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),w=y.envMap,b=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(RI.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bb),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function II(n,e,t,i){let s={},r={};function o(y,w){let b=w.program;i.uniformBlockBinding(y,b,s[y.id])}function a(y,w){let b=s[y.id];b===void 0&&(p(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",g));let A=w.program;i.updateUBOMapping(y,A);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let w=n.createBuffer(),b=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],b=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,_=b.length;T<_;T++){let E=b[T];if(Array.isArray(E))for(let U=0,I=E.length;U<I;U++)u(E[U],T,U,A);else u(E,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,w,b,A){if(d(y,w,b,A)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let U=0;U<_.length;U++){let I=_[U],F=v(I,!0);h(I,y.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function h(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function d(y,w,b,A){let T=y.value,_=w+"_"+b;if(Array.isArray(T)){A[_]===void 0&&(A[_]=[]);let E=A[_],U=!1;for(let I=0;I<T.length;I++)f(T[I],E,I)===!0&&(U=!0);return U}return f(T,A,_)}function f(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let A=w[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let w=y.uniforms,b=0,A=16;for(let _=0,E=w.length;_<E;_++){let U=Array.isArray(w[_])?w[_]:[w[_]];for(let I=0,F=U.length;I<F;I++){let H=U[I],X=Array.isArray(H.value)?H.value:[H.value],D=Array.isArray(w[_])||Array.isArray(H.value),q=b;for(let $=0,ce=X.length;$<ce;$++){let j=X[$],re=v(j,D),ae=b%A,He=ae%re.boundary,et=ae+He;b+=He,et!==0&&A-et<re.storage&&(b+=A-et),$===0&&(q=b),b+=re.storage}let Z=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Z((b-q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=q}}let T=b%A;return T>0&&(b+=A-T),y.__size=b,y.__cache={},this}function v(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let w=y.target;w.removeEventListener("dispose",g),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var PI=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xs=null;function LI(){return xs===null&&(xs=new Br(PI,16,16,Gr,fi),xs.name="DFG_LUT",xs.minFilter=dn,xs.magFilter=dn,xs.wrapS=Ai,xs.wrapT=Ai,xs.generateMipmaps=!1,xs.needsUpdate=!0),xs}var _f=class{constructor(e={}){let{canvas:t=Ov(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ii}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=f,g=new Set([kd,Od,Dd]),m=new Set([ii,Ki,ul,Go,Pd,Ld]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,T=null,_=[],E=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,H=null,X=null,D=null,q=null;this._outputColorSpace=Ut;let Z=0,$=0,ce=null,j=-1,re=null,ae=new Tt,He=new Tt,et=null,ee=new de(0),Ee=0,Ue=t.width,Xe=t.height,Te=1,nt=null,sn=null,$e=new Tt(0,0,Ue,Xe),wt=new Tt(0,0,Ue,Xe),It=!1,dt=new Hr,Tn=new hd,un=!1,Qn=!1,Xt=new Ke,os=new L,yn=new Tt,Mi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Si=!1;function wi(){return ce===null?Te:1}let B=i;function Ei(S,O){return t.getContext(S,O)}let Ht,zt,be,hn,qe,Qe,C,M,G,le,ie,pe,ye,J,Q,ge,P,te,K,xe,fe,me,Ve;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){let O="webgl2";if(B=Ei(O,S),B===null)throw Ei(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(S){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ye("WebGLRenderer: "+S.message),S}function rt(){Ht=new V2(B),Ht.init(),fe=new EI(B,Ht),zt=new L2(B,Ht,e,fe),be=new SI(B,Ht),zt.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),X=B.createFramebuffer(),D=B.createFramebuffer(),q=B.createFramebuffer(),hn=new q2(B),qe=new cI,Qe=new wI(B,Ht,be,qe,zt,fe,hn),C=new G2(I),M=new YT(B),me=new I2(B,M),G=new W2(B,M,hn,me),le=new Y2(B,G,M,me,hn),te=new $2(B,zt,Qe),Q=new N2(qe),ie=new lI(I,C,Ht,zt,me,Q),pe=new CI(I,qe),ye=new hI,J=new xI(Ht),P=new C2(I,C,be,le,p,l),ge=new MI(I,le,zt),Ve=new II(B,hn,zt,be),K=new P2(B,Ht,hn),xe=new X2(B,Ht,hn),hn.programs=ie.programs,I.capabilities=zt,I.extensions=Ht,I.properties=qe,I.renderLists=ye,I.shadowMap=ge,I.state=be,I.info=hn}v!==ii&&(U=new j2(v,t.width,t.height,a,s,r));let ue=new Z0(I,B);this.xr=ue,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=Ht.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ht.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(S){S!==void 0&&(Te=S,this.setSize(Ue,Xe,!1))},this.getSize=function(S){return S.set(Ue,Xe)},this.setSize=function(S,O,W=!0){if(ue.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=S,Xe=O,t.width=Math.floor(S*Te),t.height=Math.floor(O*Te),W===!0&&(t.style.width=S+"px",t.style.height=O+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Ue*Te,Xe*Te).floor()},this.setDrawingBufferSize=function(S,O,W){Ue=S,Xe=O,Te=W,t.width=Math.floor(S*W),t.height=Math.floor(O*W),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(v===ii){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ae)},this.getViewport=function(S){return S.copy($e)},this.setViewport=function(S,O,W,z){S.isVector4?$e.set(S.x,S.y,S.z,S.w):$e.set(S,O,W,z),be.viewport(ae.copy($e).multiplyScalar(wi()).round())},this.getScissor=function(S){return S.copy(wt)},this.setScissor=function(S,O,W,z){S.isVector4?wt.set(S.x,S.y,S.z,S.w):wt.set(S,O,W,z),be.scissor(He.copy(wt).multiplyScalar(wi()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(S){be.setScissorTest(It=S)},this.setOpaqueSort=function(S){nt=S},this.setTransparentSort=function(S){sn=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,W=!0){let z=0;if(S){let V=!1;if(ce!==null){let ve=ce.texture.format;V=g.has(ve)}if(V){let ve=ce.texture.type,Oe=m.has(ve),_e=P.getClearColor(),Ae=P.getClearAlpha(),ze=_e.r,tt=_e.g,ft=_e.b;Oe?(y[0]=ze,y[1]=tt,y[2]=ft,y[3]=Ae,B.clearBufferuiv(B.COLOR,0,y)):(w[0]=ze,w[1]=tt,w[2]=ft,w[3]=Ae,B.clearBufferiv(B.COLOR,0,w))}else z|=B.COLOR_BUFFER_BIT}O&&(z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&B.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),H=S},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),P.dispose(),ye.dispose(),J.dispose(),Qe.dispose(),qe.dispose(),C.dispose(),le.dispose(),G.dispose(),me.dispose(),Ve.dispose(),ie.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ny),ue.removeEventListener("sessionend",iy),yo.stop()};function We(S){S.preventDefault(),Cc("WebGLRenderer: Context Lost."),F=!0}function st(){Cc("WebGLRenderer: Context Restored."),F=!1;let S=hn.autoReset,O=ge.enabled,W=ge.autoUpdate,z=ge.needsUpdate,V=ge.type;rt(),hn.autoReset=S,ge.enabled=O,ge.autoUpdate=W,ge.needsUpdate=z,ge.type=V}function Se(S){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Et(S){let O=S.target;O.removeEventListener("dispose",Et),vn(O)}function vn(S){Rr(S),qe.remove(S)}function Rr(S){let O=qe.get(S).programs;O!==void 0&&(O.forEach(function(W){ie.releaseProgram(W)}),S.isShaderMaterial&&ie.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,W,z,V,ve){O===null&&(O=Mi);let Oe=V.isMesh&&V.matrixWorld.determinantAffine()<0,_e=FE(S,O,W,z,V);be.setMaterial(z,Oe);let Ae=W.index,ze=1;if(z.wireframe===!0){if(Ae=G.getWireframeAttribute(W),Ae===void 0)return;ze=2}let tt=W.drawRange,ft=W.attributes.position,Fe=tt.start*ze,pt=(tt.start+tt.count)*ze;ve!==null&&(Fe=Math.max(Fe,ve.start*ze),pt=Math.min(pt,(ve.start+ve.count)*ze)),Ae!==null?(Fe=Math.max(Fe,0),pt=Math.min(pt,Ae.count)):ft!=null&&(Fe=Math.max(Fe,0),pt=Math.min(pt,ft.count));let rn=pt-Fe;if(rn<0||rn===1/0)return;me.setup(V,z,_e,W,Ae);let kt,Pt=K;if(Ae!==null&&(kt=M.get(Ae),Pt=xe,Pt.setIndex(kt)),V.isMesh)z.wireframe===!0?(be.setLineWidth(z.wireframeLinewidth*wi()),Pt.setMode(B.LINES)):Pt.setMode(B.TRIANGLES);else if(V.isLine){let Dn=z.linewidth;Dn===void 0&&(Dn=1),be.setLineWidth(Dn*wi()),V.isLineSegments?Pt.setMode(B.LINES):V.isLineLoop?Pt.setMode(B.LINE_LOOP):Pt.setMode(B.LINE_STRIP)}else V.isPoints?Pt.setMode(B.POINTS):V.isSprite&&Pt.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))Pt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Dn=V._multiDrawStarts,Be=V._multiDrawCounts,Xn=V._multiDrawCount,_t=Ae?M.get(Ae).bytesPerElement:1,vo=qe.get(z).currentProgram.getUniforms();for(let On=0;On<Xn;On++)vo.setValue(B,"_gl_DrawID",On),Pt.render(Dn[On]/_t,Be[On])}else if(V.isInstancedMesh)Pt.renderInstances(Fe,rn,V.count);else if(W.isInstancedBufferGeometry){let Dn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Be=Math.min(W.instanceCount,Dn);Pt.renderInstances(Fe,rn,Be)}else Pt.render(Fe,rn)};function ty(S,O,W,z){H!==null&&S.isNodeMaterial&&H.setObject(z,S),un===!0&&Q.setState(S,W,!1),S.transparent===!0&&S.side===Ii&&S.forceSinglePass===!1?(S.side=In,S.needsUpdate=!0,fc(S,O,z),S.side=fs,S.needsUpdate=!0,fc(S,O,z),S.side=Ii):fc(S,O,z)}this.compile=function(S,O,W=null){W===null&&(W=S),H!==null&&H.renderStart(S,O,W),T=J.get(W),T.init(O),E.push(T),W.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),S!==W&&S.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),H!==null&&H.updateLights(T.state.lightsArray),Qn=this.localClippingEnabled,un=Q.init(this.clippingPlanes,Qn),un===!0&&Q.setGlobalState(this.clippingPlanes,O),H!==null&&ge.render(T.state.shadowsArray,W,O);let z=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ve=V.material;if(ve)if(Array.isArray(ve))for(let Oe=0;Oe<ve.length;Oe++){let _e=ve[Oe];ty(_e,W,O,V),z.add(_e)}else ty(ve,W,O,V),z.add(ve)}),T=E.pop(),H!==null&&H.renderEnd(),z},this.compileAsync=function(S,O,W=null){let z=this.compile(S,O,W);return new Promise(V=>{function ve(){if(z.forEach(function(Oe){let Ae=qe.get(Oe).currentProgram;(Ae===void 0||Ae.isReady())&&z.delete(Oe)}),z.size===0){V(S);return}setTimeout(ve,10)}Ht.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let vm=null;function kE(S){vm&&vm(S)}function ny(){yo.stop()}function iy(){yo.start()}let yo=new hb;yo.setAnimationLoop(kE),typeof self<"u"&&yo.setContext(self),this.setAnimationLoop=function(S){vm=S,ue.setAnimationLoop(S),S===null?yo.stop():yo.start()},ue.addEventListener("sessionstart",ny),ue.addEventListener("sessionend",iy),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(S,O);let W=ue.enabled===!0&&ue.isPresenting===!0,z=U!==null&&(ce===null||W)&&U.begin(I,ce);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,O,ce),T=J.get(S,E.length),T.init(O),T.state.textureUnits=Qe.getTextureUnits(),E.push(T),Xt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Tn.setFromArrayCamera(O):dt.setFromProjectionMatrix(Xt,Ri,O.reversedDepth),Qn=this.localClippingEnabled,un=Q.init(this.clippingPlanes,Qn),A=ye.get(S,_.length),A.init(),_.push(A),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Oe=I.xr.getDepthSensingMesh();Oe!==null&&bm(Oe,O,-1/0,I.sortObjects)}bm(S,O,0,I.sortObjects),A.finish(),H!==null&&H.updateLights(T.state.lightsArray),I.sortObjects===!0&&A.sort(nt,sn),Si=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Si&&P.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),un===!0&&Q.beginShadows();let V=T.state.shadowsArray;if(ge.render(V,S,O),un===!0&&Q.endShadows(),(z&&U.hasRenderPass())===!1){let Oe=A.opaque,_e=A.transmissive;if(T.setupLights(),O.isArrayCamera){let Ae=O.cameras;if(_e.length>0)for(let ze=0,tt=Ae.length;ze<tt;ze++){let ft=Ae[ze];ry(Oe,_e,S,ft)}Si&&P.render(S);for(let ze=0,tt=Ae.length;ze<tt;ze++){let ft=Ae[ze];sy(A,S,ft,ft.viewport)}}else _e.length>0&&ry(Oe,_e,S,O),Si&&P.render(S),sy(A,S,O)}ce!==null&&$===0&&(Qe.updateMultisampleRenderTarget(ce),Qe.updateRenderTargetMipmap(ce)),z&&U.end(I),S.isScene===!0&&S.onAfterRender(I,S,O),me.resetDefaultState(),j=-1,re=null,E.pop(),E.length>0?(T=E[E.length-1],Qe.setTextureUnits(T.state.textureUnits),un===!0&&Q.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,H!==null&&H.renderEnd()};function bm(S,O,W,z){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Oe=O.isArrayCamera?Tn:dt;if(!S.frustumCulled||S.intersectsFrustum(Oe)){z&&yn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Xt);let _e=le.update(S),Ae=S.material;Ae.visible&&A.push(S,_e,Ae,W,yn.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let Oe=O.isArrayCamera?Tn:dt;if(!S.frustumCulled||S.intersectsFrustum(Oe)){let _e=le.update(S),Ae=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),yn.copy(S.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),yn.copy(_e.boundingSphere.center)),yn.applyMatrix4(S.matrixWorld).applyMatrix4(Xt)),Array.isArray(Ae)){let ze=_e.groups;for(let tt=0,ft=ze.length;tt<ft;tt++){let Fe=ze[tt],pt=Ae[Fe.materialIndex];pt&&pt.visible&&A.push(S,_e,pt,W,yn.z,Fe,O)}}else Ae.visible&&A.push(S,_e,Ae,W,yn.z,null,O)}}}let ve=S.children;for(let Oe=0,_e=ve.length;Oe<_e;Oe++)bm(ve[Oe],O,W,z)}function sy(S,O,W,z){let{opaque:V,transmissive:ve,transparent:Oe}=S;T.setupLightsView(W),un===!0&&Q.setGlobalState(I.clippingPlanes,W),z&&be.viewport(ae.copy(z)),V.length>0&&Sh(V,O,W),ve.length>0&&Sh(ve,O,W),Oe.length>0&&Sh(Oe,O,W),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ry(S,O,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Fe=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new Yn(1,1,{generateMipmaps:!0,type:Fe?fi:ii,minFilter:Pi,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let ve=T.state.transmissionRenderTarget[z.id],Oe=z.viewport||ae;ve.setSize(Oe.z*I.transmissionResolutionScale,Oe.w*I.transmissionResolutionScale);let _e=I.getRenderTarget(),Ae=I.getActiveCubeFace(),ze=I.getActiveMipmapLevel();I.setRenderTarget(ve),I.getClearColor(ee),Ee=I.getClearAlpha(),Ee<1&&I.setClearColor(16777215,.5),I.clear(),Si&&P.render(W);let tt=I.toneMapping;I.toneMapping=ms;let ft=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),un===!0&&Q.setGlobalState(I.clippingPlanes,z),Sh(S,W,z),Qe.updateMultisampleRenderTarget(ve),Qe.updateRenderTargetMipmap(ve),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let pt=0,rn=O.length;pt<rn;pt++){let kt=O[pt],{object:Pt,geometry:Dn,material:Be,group:Xn}=kt;if(Be.side===Ii&&Pt.layers.test(z.layers)){let _t=Be.side;Be.side=In,Be.needsUpdate=!0,oy(Pt,W,z,Dn,Be,Xn),Be.side=_t,Be.needsUpdate=!0,Fe=!0}}Fe===!0&&(Qe.updateMultisampleRenderTarget(ve),Qe.updateRenderTargetMipmap(ve))}I.setRenderTarget(_e,Ae,ze),I.setClearColor(ee,Ee),ft!==void 0&&(z.viewport=ft),I.toneMapping=tt}function Sh(S,O,W){let z=O.isScene===!0?O.overrideMaterial:null;for(let V=0,ve=S.length;V<ve;V++){let Oe=S[V],{object:_e,geometry:Ae,group:ze}=Oe,tt=Oe.material;tt.allowOverride===!0&&z!==null&&(tt=z),_e.layers.test(W.layers)&&oy(_e,O,W,Ae,tt,ze)}}function oy(S,O,W,z,V,ve){H!==null&&V.isNodeMaterial&&H.setObject(S,V),S.onBeforeRender(I,O,W,z,V,ve),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(I,O,W,z,S,ve),V.transparent===!0&&V.side===Ii&&V.forceSinglePass===!1?(V.side=In,V.needsUpdate=!0,I.renderBufferDirect(W,O,z,V,S,ve),V.side=fs,V.needsUpdate=!0,I.renderBufferDirect(W,O,z,V,S,ve),V.side=Ii):I.renderBufferDirect(W,O,z,V,S,ve),S.onAfterRender(I,O,W,z,V,ve)}function ay(S){let O=0;for(let W of S)W.texture!==null&&O++;return O}function fc(S,O,W){O.isScene!==!0&&(O=Mi);let z=qe.get(S),V=T.state.lights,ve=T.state.shadowsArray,Oe=V.state.version,_e=ie.getParameters(S,V.state,ve,O,W,T.state.lightProbeGridArray),Ae=ie.getProgramCacheKey(_e),ze=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,z.fog=O.fog;let tt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=C.get(S.envMap||z.environment,tt),z.envMapRotation=z.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,ze===void 0&&(S.addEventListener("dispose",Et),ze=new Map,z.programs=ze,z.programVariants=new Map);let ft=ze.get(Ae);if(ft!==void 0){if(z.currentProgram===ft&&z.lightsStateVersion===Oe)return cy(S,_e),ft}else _e.uniforms=ie.getUniforms(S),H!==null&&S.isNodeMaterial&&H.build(S,W,_e),S.onBeforeCompile(_e,I),ft=ie.acquireProgram(_e,Ae),ze.set(Ae,ft),z.uniforms=_e.uniforms;let Fe=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Fe.clippingPlanes=Q.uniform),cy(S,_e),z.needsLights=HE(S),z.lightsStateVersion=Oe,z.needsLights&&(Fe.ambientLightColor.value=V.state.ambient,Fe.lightProbe.value=V.state.probe,Fe.sunLights.value=V.state.sun,Fe.sunLightShadows.value=V.state.sunShadow,Fe.directionalLights.value=V.state.directional,Fe.directionalLightShadows.value=V.state.directionalShadow,Fe.spotLights.value=V.state.spot,Fe.spotLightShadows.value=V.state.spotShadow,Fe.rectAreaLights.value=V.state.rectArea,Fe.ltc_1.value=V.state.rectAreaLTC1,Fe.ltc_2.value=V.state.rectAreaLTC2,Fe.pointLights.value=V.state.point,Fe.pointLightShadows.value=V.state.pointShadow,Fe.hemisphereLights.value=V.state.hemi,Fe.sunShadowMatrix.value=V.state.sunShadowMatrix,Fe.sunShadowCascade.value=V.state.sunShadowCascade,Fe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Fe.spotLightMatrix.value=V.state.spotLightMatrix,Fe.spotLightMap.value=V.state.spotLightMap,Fe.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=ay(T.state.lightProbeGridArray),z.currentProgram=ft,z.uniformsList=null,ft}function UE(S,O,W,z,V){let ve=qe.get(S),Oe=ve.currentProgram.id+","+z+","+V,_e=ve.programVariants.get(Oe);return _e===void 0?(_e=fc(S,O,W),ve.programVariants.set(Oe,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=z,ve.toneMapping=V),_e}function ly(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=dl.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function cy(S,O){let W=qe.get(S);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function FE(S,O,W,z,V){O.isScene!==!0&&(O=Mi),Qe.resetTextureUnits();let ve=O.fog,Oe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?O.environment:null,_e=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:at.workingColorSpace,Ae=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ze=C.get(z.envMap||Oe,Ae),tt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ft=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Fe=!!W.morphAttributes.position,pt=!!W.morphAttributes.normal,rn=!!W.morphAttributes.color,kt=ms;z.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(kt=I.toneMapping);let Pt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Dn=Pt!==void 0?Pt.length:0,Be=qe.get(z),Xn=T.state.lights;if(un===!0&&(Qn===!0||S!==re)){let qt=S===re&&z.id===j;Q.setState(z,S,qt)}let _t=!1,vo=!1;z.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Xn.state.version||V.isBatchedMesh&&Be.batching===!1||!V.isBatchedMesh&&Be.batching===!0||V.isBatchedMesh&&Be.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Be.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Be.instancing===!1||!V.isInstancedMesh&&Be.instancing===!0||V.isSkinnedMesh&&Be.skinning===!1||!V.isSkinnedMesh&&Be.skinning===!0||V.isInstancedMesh&&Be.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Be.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Be.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Be.instancingMorph===!1&&V.morphTexture!==null||Be.envMap!==ze||z.fog===!0&&Be.fog!==ve||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Q.numPlanes||Be.numIntersection!==Q.numIntersection)||Be.vertexAlphas!==tt||Be.vertexTangents!==ft||Be.morphTargets!==Fe||Be.morphNormals!==pt||Be.morphColors!==rn||Be.morphTargetsCount!==Dn||Be.numLightProbeGrids!==ay(T.state.lightProbeGridArray)?_t=!0:(Be.outputColorSpace!==_e||Be.toneMapping!==kt)&&(vo=!0):(_t=!0,Be.__version=z.version);let On=Be.currentProgram;(_t===!0||vo===!0)&&(On=vo===!0?UE(z,O,V,_e,kt):fc(z,O,V),H&&z.isNodeMaterial&&H.onUpdateProgram(z,On,Be));let wh=!1,Cr=!1,bo=!1,gt=On.getUniforms(),An=Be.uniforms;if(be.useProgram(On.program)&&(wh=!0,Cr=!0,bo=!0),z.id!==j&&(j=z.id,Cr=!0),wh||re!==S){be.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),gt.setValue(B,"projectionMatrix",S.projectionMatrix),gt.setValue(B,"viewMatrix",S.matrixWorldInverse);let bn=gt.map.cameraPosition;bn!==void 0&&bn.setValue(B,os.setFromMatrixPosition(S.matrixWorld)),zt.logarithmicDepthBuffer&&gt.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&gt.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),re!==S&&(re=S,Cr=!0,bo=!0)}if(Be.needsLights&&(Xn.state.sunShadowMap.length>0&&gt.setValue(B,"sunShadowMap",Xn.state.sunShadowMap,Qe),Xn.state.directionalShadowMap.length>0&&gt.setValue(B,"directionalShadowMap",Xn.state.directionalShadowMap,Qe),Xn.state.spotShadowMap.length>0&&gt.setValue(B,"spotShadowMap",Xn.state.spotShadowMap,Qe),Xn.state.pointShadowMap.length>0&&gt.setValue(B,"pointShadowMap",Xn.state.pointShadowMap,Qe)),V.isSkinnedMesh){gt.setOptional(B,V,"bindMatrix"),gt.setOptional(B,V,"bindMatrixInverse");let qt=V.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),gt.setValue(B,"boneTexture",qt.boneTexture,Qe))}V.isBatchedMesh&&(gt.setOptional(B,V,"batchingTexture"),gt.setValue(B,"batchingTexture",V._matricesTexture,Qe),gt.setOptional(B,V,"batchingIdTexture"),gt.setValue(B,"batchingIdTexture",V._indirectTexture,Qe),gt.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&gt.setValue(B,"batchingColorTexture",V._colorsTexture,Qe));let Vi=W.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&te.update(V,W,On),(Cr||Be.receiveShadow!==V.receiveShadow)&&(Be.receiveShadow=V.receiveShadow,gt.setValue(B,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&O.environment!==null&&(An.envMapIntensity.value=O.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=LI()),Cr){if(gt.setValue(B,"toneMappingExposure",I.toneMappingExposure),Be.needsLights&&BE(An,bo),ve&&z.fog===!0&&pe.refreshFogUniforms(An,ve),pe.refreshMaterialUniforms(An,z,Te,Xe,T.state.transmissionRenderTarget[S.id]),Be.needsLights&&Be.numLightProbeGrids>0){let qt=b,bn=0;for(let Us of T.state.lightProbeGridArray)Us.texture!==null&&(qt.textures[bn]=Us.texture,qt.min[bn]=Us.boundingBox.min,qt.max[bn]=Us.boundingBox.max,qt.resolution[bn]=Us.resolution,bn++);for(let Us in qt)qt[Us].length=bn;An.probesSH.value=qt.textures,An.probesMin.value=qt.min,An.probesMax.value=qt.max,An.probesResolution.value=qt.resolution}dl.upload(B,ly(Be),An,Qe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(dl.upload(B,ly(Be),An,Qe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&gt.setValue(B,"center",V.center),gt.setValue(B,"modelViewMatrix",V.modelViewMatrix),gt.setValue(B,"normalMatrix",V.normalMatrix),gt.setValue(B,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let qt=z.uniformsGroups;for(let bn=0,Us=qt.length;bn<Us;bn++){let hy=qt[bn];Ve.update(hy,On),Ve.bind(hy,On)}}return On}function BE(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function HE(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(S,O,W){let z=qe.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),qe.get(S.texture).__webglTexture=O,qe.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let W=qe.get(S);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,W=0){ce=S,Z=O,$=W;let z=null,V=!1,ve=!1;if(S){let _e=qe.get(S);if(_e.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(B.FRAMEBUFFER,_e.__webglFramebuffer),ae.copy(S.viewport),He.copy(S.scissor),et=S.scissorTest,be.viewport(ae),be.scissor(He),be.setScissorTest(et),j=-1;return}else if(_e.__webglFramebuffer===void 0)Qe.setupRenderTarget(S);else if(_e.__hasExternalTextures)Qe.rebindTextures(S,qe.get(S.texture).__webglTexture,qe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let tt=S.depthTexture;if(_e.__boundDepthTexture!==tt){if(tt!==null&&qe.has(tt)&&(S.width!==tt.image.width||S.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(S)}}let Ae=S.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ve=!0);let ze=qe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?z=ze[O][W]:z=ze[O],V=!0):S.samples>0&&Qe.useMultisampledRTT(S)===!1?z=qe.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[W]:z=ze,ae.copy(S.viewport),He.copy(S.scissor),et=S.scissorTest}else ae.copy($e).multiplyScalar(Te).floor(),He.copy(wt).multiplyScalar(Te).floor(),et=It;if(W!==0&&(z=X),be.bindFramebuffer(B.FRAMEBUFFER,z)&&be.drawBuffers(S,z),be.viewport(ae),be.scissor(He),be.setScissorTest(et),V){let _e=qe.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,W)}else if(ve){let _e=O;for(let Ae=0;Ae<S.textures.length;Ae++){let ze=qe.get(S.textures[Ae]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ae,ze.__webglTexture,W,_e)}}else if(S!==null&&W!==0){let _e=qe.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,W)}j=-1};function uy(S){let O=qe.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=zt.textureFormatReadable(S.format),O.__typeReadable=zt.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,W,z,V,ve,Oe,_e=0){if(!(S&&S.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=qe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ae=Ae[Oe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){be.bindFramebuffer(B.FRAMEBUFFER,Ae);try{let ze=S.textures[_e],tt=ze.format,ft=ze.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);let Fe=uy(ze);if(Fe.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-z&&W>=0&&W<=S.height-V&&B.readPixels(O,W,z,V,fe.convert(tt),fe.convert(ft),ve)}finally{let ze=ce!==null?qe.get(ce).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(S,O,W,z,V,ve,Oe,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=qe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ae=Ae[Oe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(O>=0&&O<=S.width-z&&W>=0&&W<=S.height-V){be.bindFramebuffer(B.FRAMEBUFFER,Ae);let ze=S.textures[_e],tt=ze.format,ft=ze.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);let Fe=uy(ze);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(O,W,z,V,fe.convert(tt),fe.convert(ft),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let rn=ce!==null?qe.get(ce).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,rn);let kt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Uv(B,kt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(pt),B.deleteSync(kt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,W=0){let z=Math.pow(2,-W),V=Math.floor(S.image.width*z),ve=Math.floor(S.image.height*z),Oe=O!==null?O.x:0,_e=O!==null?O.y:0;Qe.setTexture2D(S,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,Oe,_e,V,ve),be.unbindTexture()},this.copyTextureToTexture=function(S,O,W=null,z=null,V=0,ve=0){let Oe,_e,Ae,ze,tt,ft,Fe,pt,rn,kt=S.isCompressedTexture?S.mipmaps[ve]:S.image;if(W!==null)Oe=W.max.x-W.min.x,_e=W.max.y-W.min.y,Ae=W.isBox3?W.max.z-W.min.z:1,ze=W.min.x,tt=W.min.y,ft=W.isBox3?W.min.z:0;else{let gt=Math.pow(2,-V);Oe=Math.floor(kt.width*gt),_e=Math.floor(kt.height*gt),S.isDataArrayTexture?Ae=kt.depth:S.isData3DTexture?Ae=Math.floor(kt.depth*gt):Ae=1,ze=0,tt=0,ft=0}z!==null?(Fe=z.x,pt=z.y,rn=z.z):(Fe=0,pt=0,rn=0);let Pt=fe.convert(O.format),Dn=fe.convert(O.type),Be;O.isData3DTexture?(Qe.setTexture3D(O,0),Be=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Qe.setTexture2DArray(O,0),Be=B.TEXTURE_2D_ARRAY):(Qe.setTexture2D(O,0),Be=B.TEXTURE_2D),be.activeTexture(B.TEXTURE0),be.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),be.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),be.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Xn=be.getParameter(B.UNPACK_ROW_LENGTH),_t=be.getParameter(B.UNPACK_IMAGE_HEIGHT),vo=be.getParameter(B.UNPACK_SKIP_PIXELS),On=be.getParameter(B.UNPACK_SKIP_ROWS),wh=be.getParameter(B.UNPACK_SKIP_IMAGES);be.pixelStorei(B.UNPACK_ROW_LENGTH,kt.width),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,kt.height),be.pixelStorei(B.UNPACK_SKIP_PIXELS,ze),be.pixelStorei(B.UNPACK_SKIP_ROWS,tt),be.pixelStorei(B.UNPACK_SKIP_IMAGES,ft);let Cr=S.isDataArrayTexture||S.isData3DTexture,bo=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let gt=qe.get(S),An=qe.get(O),Vi=qe.get(gt.__renderTarget),qt=qe.get(An.__renderTarget);be.bindFramebuffer(B.READ_FRAMEBUFFER,Vi.__webglFramebuffer),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let bn=0;bn<Ae;bn++)Cr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.get(S).__webglTexture,V,ft+bn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.get(O).__webglTexture,ve,rn+bn)),B.blitFramebuffer(ze,tt,ze+Oe,tt+_e,Fe,pt,Fe+Oe,pt+_e,B.DEPTH_BUFFER_BIT,B.NEAREST);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||qe.has(S)){let gt=qe.get(S),An=qe.get(O);be.bindFramebuffer(B.READ_FRAMEBUFFER,D),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Vi=0;Vi<Ae;Vi++)Cr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gt.__webglTexture,V,ft+Vi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,V),bo?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,An.__webglTexture,ve,rn+Vi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,An.__webglTexture,ve),V!==0?B.blitFramebuffer(ze,tt,ze+Oe,tt+_e,Fe,pt,Fe+Oe,pt+_e,B.COLOR_BUFFER_BIT,B.NEAREST):bo?B.copyTexSubImage3D(Be,ve,Fe,pt,rn+Vi,ze,tt,Oe,_e):B.copyTexSubImage2D(Be,ve,Fe,pt,ze,tt,Oe,_e);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else bo?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Be,ve,Fe,pt,rn,Oe,_e,Ae,Pt,Dn,kt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Be,ve,Fe,pt,rn,Oe,_e,Ae,Pt,kt.data):B.texSubImage3D(Be,ve,Fe,pt,rn,Oe,_e,Ae,Pt,Dn,kt):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,Fe,pt,Oe,_e,Pt,Dn,kt.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,Fe,pt,kt.width,kt.height,Pt,kt.data):B.texSubImage2D(B.TEXTURE_2D,ve,Fe,pt,Oe,_e,Pt,Dn,kt);be.pixelStorei(B.UNPACK_ROW_LENGTH,Xn),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_t),be.pixelStorei(B.UNPACK_SKIP_PIXELS,vo),be.pixelStorei(B.UNPACK_SKIP_ROWS,On),be.pixelStorei(B.UNPACK_SKIP_IMAGES,wh),ve===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Be),be.unbindTexture()},this.initRenderTarget=function(S){qe.get(S).__webglFramebuffer===void 0&&Qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Qe.setTextureCube(S,0):S.isData3DTexture?Qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Qe.setTexture2DArray(S,0):Qe.setTexture2D(S,0),be.unbindTexture()},this.resetState=function(){Z=0,$=0,ce=null,be.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var J0=Object.freeze({arena:Object.freeze({x:10.2,z:8,playerPad:.6,enemyPad:.4}),run:Object.freeze({totalTime:180,startSpawnClock:2.5,startGhosts:3}),player:Object.freeze({speed:6.5,maxHp:3,startPos:Object.freeze([0,6.5]),hitInvuln:1.1,minStickMag:.35,bubbleInvuln:.8}),dash:Object.freeze({distance:5.2,duration:.18,cooldown:.8,hitRadius:.85,refundPerKill:.18,cooldownFloor:.12,invulnPad:.12,landGrace:.9,aimRangePad:.6,aimCone:.6}),combo:Object.freeze({window:3,baseScore:100}),enemy:Object.freeze({spawnWindup:.8,spawnMinDist:5.5,contactRadius:.8,contactKnockback:1.2,inactiveDrift:.25,wandererSpeed:1.6,wandererSpeedPerSec:.01,wispSpeed:1.1,wispKeepMin:5,wispKeepMax:7,wispShootInterval:2.5,wispChargeWindow:.5,separation:.9,detour:Object.freeze({minDelay:.3,spread:5,time:1.3,angle:1.35,pinned:.25})}),projectile:Object.freeze({speed:4.5,life:5,hitRadius:.55}),night:Object.freeze({intermission:5,spawnMinDist:3}),spirits:Object.freeze({moth:Object.freeze({speed:2.5,zig:1.4,zigFreq:4.5}),bell:Object.freeze({speed:.9,keepMin:3.2,keepMax:5,interval:3.6,windup:.8,waveSpeed:4.5,waveMax:4.2,band:.4}),bloom:Object.freeze({interval:3.2,windup:.6,shots:3,spread:.32,creep:.15}),choir:Object.freeze({speed:.85,shield:1,shieldPoints:50})}),campaign:Object.freeze({portalAperture:2.5,exitRadius:1.3,relicWatch:.8,relicKey:1.25,soulPickup:.9,soulSpeed:.15,soulSpeedCap:15,soulScatterLock:1.2,shrineRadius:1.3,soulGoal:25,soulScore:150,soulCap:32,wardHp:100,wardBonus:500,wardAttack:.65,bossHp:12,bossRadius:1.35,bossScore:250,bossRoute:Object.freeze([[-4,-2],[0,-3.2],[4,-2],[4,1.5],[0,2.8],[-4,1.5]]),bossCorners:Object.freeze([[8.2,-5],[8.2,5.8],[-8.2,5.8],[-8.2,-5]]),bossSpeed:Object.freeze([1.5,1.8,2.2]),bossCornerEvery:Object.freeze([4,3,2]),bossCharge:.9,bossRunSpeed:15,bossReturnSpeed:6,bossPerch:Object.freeze([2.8,2.5,2.2]),bossPerchRing:.5,sweepSpeed:Object.freeze([0,1,1.4]),sweepLen:14,sweepHalf:.6,sweepDelay:.85,sweepLife:3.4,sweepAfter:.4,gear:Object.freeze({radius:1.35,fall:1,linger:.8,every:Object.freeze([5,3.4,2.4]),awayEvery:1.1,near:.65}),bossFlyout:.8,bossAway:Object.freeze([0,5,6]),bossPortal:1.3,bossEmerge:.9,bossPortals:Object.freeze([[-5,-2],[5,-2],[0,-3.4],[0,1.5],[-6,2.5],[6,2.5]]),awayGhosts:3,bossFlip:5,bossFlipTell:.8,decoyPenalty:1.6,bossAttackCd:Object.freeze([3.4,2.8,2.2]),bossFirstAttack:2,ring:Object.freeze({tell:.85,speed:6,life:4.6}),strike:Object.freeze({end:1.05,r:1.8,life:1.2}),bossStartAdds:4,bossAddCap:4,bossRage:1.2,bossEmergeCd:1.5,bossEmergeGrace:.6,soulSpawn:Object.freeze({first:2,gap:2.2,gapDrop:.012,gapMin:.7,pairsAfter:25,mothsAfter:20,mothChance:.3}),wardWaves:Object.freeze([Object.freeze({n:12,size:4,gap:2.5,intra:.18,speed:1.3,dps:5}),Object.freeze({n:20,size:5,gap:1.8,intra:.18,speed:1.5,dps:6}),Object.freeze({n:30,size:6,gap:1.8,intra:.18,speed:1.7,dps:7}),Object.freeze({n:38,size:6,gap:1.6,intra:.18,speed:1.85,dps:8}),Object.freeze({n:46,size:7,gap:1.5,intra:.16,speed:2,dps:9})]),wardWindup:.45,wardFirst:.4,unstick:1.5}),difficulty:Object.freeze({tier:3,count:1,wardDps:1,wardSpeed:1,bossCd:1,loot:1,bossAdds:1,ring:1,gears:1}),items:Object.freeze({cap:3,pickupLife:14,pickupFade:3,pickupRadius:.85,pickupLabel:2.6,drop:Object.freeze({base:.03,pity:.006,weights:Object.freeze({heart:3,shield:2,hourglass:2,magnet:2,parcel:6,swift:0}),parcel:Object.freeze({lure_paper:5,lure_brass:3,lure_spirit:1,spellbook:2,bellstone:1.5})}),hourglass:Object.freeze({time:3}),swift:Object.freeze({time:12,dist:1.35,cd:.6}),magnet:Object.freeze({time:4,speed:9}),lure:Object.freeze({maxActive:2,contact:.7,dps:1,offset:.9,lure_paper:Object.freeze({hp:3,range:8}),lure_brass:Object.freeze({hp:8,range:11}),lure_spirit:Object.freeze({hp:16,range:14})}),spellbook:Object.freeze({life:9,interval:1.7,radius:5.6,push:3.2,stun:.9}),bellstone:Object.freeze({radius:8.5,push:4.5,stun:.9,life:1.6})}),hitStop:Object.freeze({duration:.05,timeScale:.08}),pacing:Object.freeze({cap:n=>n<30?5:n<60?8:n<105?11:n<180?14:Math.min(18,14+Math.floor((n-180)/90)),interval:n=>Math.max(.8,n<30?3.2:n<105?2.6-n/130:n<150?1.4:n<300?.95:.85),groupAfter:25,groupChance:.33,wispAfter:60,wispChance:.27,bigGroupAfter:70})}),Mb=n=>Array.isArray(n)?[...n]:n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,typeof t=="function"?t:Mb(t)])):n,Sb=J0,R=Mb(J0);function wb(){let n=(e,t)=>{for(let i of Object.keys(t))Array.isArray(t[i])?e[i]=[...t[i]]:t[i]&&typeof t[i]=="object"?n(e[i],t[i]):e[i]=t[i]};n(R,J0)}var sr=R.arena.x,rr=R.arena.z,xU=R.player.speed,pl=R.dash.distance,_U=R.dash.duration,Eb=R.dash.cooldown,uu=R.run.totalTime,bf=1e3,ml=1.4,Q0=1.3,Ce={charcoal:2169389,plum:5127004,stone:9141133,parchment:16243632,amber:16758875,orange:12152136,lavender:12165608,blue:7453429,pink:15761301,moss:6449733,violet:11106559},Tb=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;Tb&&document.body.classList.add("touch");var or=()=>Tb||document.body.classList.contains("touch"),Ab=(()=>{try{return new URLSearchParams(location.search).get("mode")==="night"?"night":"overtime"}catch{return"overtime"}})();var Vr=480,Wr=270,Wo=document.getElementById("game"),Hn=new _f({canvas:Wo,antialias:!1,powerPreference:"high-performance"});Hn.setPixelRatio(1);Hn.setSize(Vr,Wr,!1);Hn.shadowMap.enabled=!0;Hn.shadowMap.autoUpdate=!1;Hn.shadowMap.type=l0;var hu=new Yn(Vr,Wr,{type:fi,magFilter:mt,minFilter:mt});hu.texture.colorSpace=Cn;var Zi=new jt({uniforms:{tScene:{value:hu.texture},realm:{value:0},flash:{value:0},hurt:{value:0},ripple:{value:new L(.5,.5,-1)},time:{value:0},aspect:{value:16/9},glitch:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
    precision highp float;
    uniform sampler2D tScene; uniform float realm, flash, hurt, time, aspect, glitch; uniform vec3 ripple;
    varying vec2 vUv;
    float bayer(vec2 p){
      ivec2 i = ivec2(mod(p, 4.));
      // Same 4x4 Bayer matrix as before; mat4 columns avoid a fragment-shader index loop.
      mat4 m = mat4(
        0.,12.,3.,15.,
        8.,4.,11.,7.,
        2.,14.,1.,13.,
        10.,6.,9.,5.
      );
      return m[i.x][i.y] / 16.;
    }
    void main(){
      vec2 uv = vUv;
      if (ripple.z >= 0.) {
        vec2 d = (uv - ripple.xy) * vec2(aspect, 1.);
        float r = length(d), w = ripple.z * 1.6;
        float ring = smoothstep(0.06, 0., abs(r - w)) * (1. - ripple.z);
        uv -= normalize(d + 1e-5) * ring * 0.012;
      }
      vec3 c;
      float gl = 0.;
      if (glitch > 0.) {
        // digital tear: horizontal bands slide sideways in jolts, the colour channels split, a few bands invert
        float st = floor(time * 20.);
        float band = floor(uv.y * 22.);
        float h = fract(sin(band * 12.9898 + st * 78.233) * 43758.5453);
        float on = step(1. - glitch * .6, h);
        float sh = (fract(h * 17.) - .5) * .32 * glitch * on;
        uv.x += sh;
        float sp = (.012 + .02 * h) * glitch;
        c = vec3(texture2D(tScene, uv + vec2(sp, 0.)).r, texture2D(tScene, uv).g, texture2D(tScene, uv - vec2(sp, 0.)).b);
        gl = on * step(.93, fract(h * 31.));
      } else c = texture2D(tScene, uv).rgb;
      c = pow(max(c, 0.), vec3(1./2.2));
      if (glitch > 0.) {
        c = mix(c, 1. - c, gl);
        c *= 1. - .22 * glitch * step(.5, fract(gl_FragCoord.y * .5));          // scanlines
        c += glitch * .12 * vec3(.9, .2, 1.) * step(.985, fract(sin(floor(uv.y * 60.) + floor(time * 30.)) * 4375.5));
      }
      float l = dot(c, vec3(.3, .55, .15));
      vec3 spirit = mix(vec3(l) * vec3(.72, .74, 1.22) + vec3(.02, .015, .07), c * vec3(.82, .86, 1.2), .45);
      c = mix(c * vec3(1.04, .98, .92), spirit, realm);
      vec2 q = vUv - .5; c *= 1. - dot(q, q) * .9;
      c = mix(c, vec3(.94, .44, .52), hurt * .35 * (1. - smoothstep(.2, .7, length(q))) + hurt * .25);
      c += flash * vec3(.55, .5, .65);
      float L = 14.;
      float b = bayer(floor(gl_FragCoord.xy)) - .5;
      c = floor(c * L + b * .85 + .5) / L;
      gl_FragColor = vec4(c, 1.);
    }`,depthTest:!1,depthWrite:!1}),eg=new Za,Rb=new ds(-1,1,1,-1,0,1);eg.add(new Ne(new Nt(2,2),Zi));var Le=new Za;Le.background=new de(Ce.charcoal);Le.fog=new Pc(Ce.charcoal,34,60);var Sn=new ds(-14,14,8,-8,.1,200);function tg(){let n=window.innerWidth,e=window.innerHeight,t=n/e,i=t<1.15;i?(Vr=288,Wr=Math.round(288/t)):(Wr=270,Vr=Math.round(270*Math.min(t,2.4))),Hn.setSize(Vr,Wr,!1),hu.setSize(Vr,Wr);let o=Math.max(8,(i?12:14.2)/t),a=o*t;Object.assign(Sn,{left:-a,right:a,top:o,bottom:-o}),Sn.updateProjectionMatrix(),Zi.uniforms.aspect.value=t;let l=Math.min(n/Vr,e/Wr);Wo.style.width=Math.round(Vr*l)+"px",Wo.style.height=Math.round(Wr*l)+"px";let c=Math.max(2,Math.min(4,Math.floor(Math.min(n/400,e/225))));document.documentElement.style.setProperty("--hs",c),document.body.classList.toggle("vert",i)}window.addEventListener("resize",tg);window.addEventListener("orientationchange",()=>setTimeout(tg,200));var ng=new L(0,23,20.8),NI=new L(0,0,-1.9);Sn.position.copy(ng);Sn.lookAt(NI);tg();var Mf=new qc(13219558,3812933,1.45);Le.add(Mf);var ji=new Uo(13220095,1.1);ji.position.set(-9,18,-8);ji.target.position.set(0,0,0);ji.castShadow=!0;ji.shadow.mapSize.set(1024,1024);Object.assign(ji.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:60});ji.shadow.bias=-.002;Le.add(ji,ji.target);var Xr=(()=>{let n=new Uint8Array([70,70,70,255,150,150,150,255,255,255,255,255]),e=new Br(n,3,1);return e.magFilter=e.minFilter=mt,e.needsUpdate=!0,e})();function ig(n,e){if(e===R0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===hl||e===su){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===hl)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Cb(n){let e=new Map,t=new Map,i=n.clone();return Ib(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Ib(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Ib(n.children[i],e.children[i],t)}var Sf=class extends hs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ug(t)}),this.register(function(t){return new hg(t)}),this.register(function(t){return new dg(t)}),this.register(function(t){return new bg(t)}),this.register(function(t){return new Mg(t)}),this.register(function(t){return new Sg(t)}),this.register(function(t){return new pg(t)}),this.register(function(t){return new mg(t)}),this.register(function(t){return new gg(t)}),this.register(function(t){return new xg(t)}),this.register(function(t){return new cg(t)}),this.register(function(t){return new _g(t)}),this.register(function(t){return new fg(t)}),this.register(function(t){return new vg(t)}),this.register(function(t){return new yg(t)}),this.register(function(t){return new ag(t)}),this.register(function(t){return new wf(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new wf(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wg(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=tr.extractUrlBase(e);o=tr.resolveURL(c,this.path)}else o=tr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new il(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ob){try{o[ct.KHR_BINARY_GLTF]=new Eg(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Lg(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:o[h]=new lg;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[h]=new Tg(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[h]=new Ag;break;case ct.KHR_MESH_QUANTIZATION:o[h]=new Rg;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function DI(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function $t(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ag=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new de(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Cn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Uo(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new xt(u),c.distance=h;break;case"spot":c=new Yc(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ys(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},lg=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return je}extendParams(e,t,i){let s=[];e.color=new de(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(s)}},cg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},ug=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $t(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(r,r)}return Promise.all(s)}},hg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return $t(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},dg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},fg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $t(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},pg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return $t(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new de(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Cn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Ut)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},mg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},gg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return $t(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new de().setRGB(r[0],r[1],r[2],Cn),Promise.all(s)}},xg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},_g=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new de().setRGB(r[0],r[1],r[2],Cn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Ut)),Promise.all(s)}},yg=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return $t(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},vg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $t(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},bg=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Mg=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Sg=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},wf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},wg=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Ni.TRIANGLES&&c.mode!==Ni.TRIANGLE_STRIP&&c.mode!==Ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let v=new Ke,g=new L,m=new $n,y=new L(1,1,1),w=new Po(p.geometry,p.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,A),l.SCALE&&y.fromBufferAttribute(l.SCALE,A),w.setMatrixAt(A,v.compose(g,m,y));let b=null;for(let A in l)if(A==="_COLOR_0"){let T=l[A];w.instanceColor=new $s(T.array,T.itemSize,T.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(b===null){let _=w.geometry;b=new Gt,b.name=_.name;for(let E in _.attributes)b.setAttribute(E,_.attributes[E]);for(let E in _.morphAttributes)b.morphAttributes[E]=_.morphAttributes[E];_.index!==null&&b.setIndex(_.index),b.morphTargetsRelative=_.morphTargetsRelative;for(let E of _.groups)b.addGroup(E.start,E.count,E.materialIndex);_.boundingBox!==null&&(b.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(b.boundingSphere=_.boundingSphere.clone()),b.drawRange.start=_.drawRange.start,b.drawRange.count=_.drawRange.count,b.userData=Object.assign({},_.userData),w.geometry=b}let T=l[A];b.setAttribute(A,new $s(T.array,T.itemSize,T.normalized))}Bt.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),f.push(w)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Ob="glTF",du=12,Pb={JSON:1313821514,BIN:5130562},Eg=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,du),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ob)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-du,r=new DataView(e,du),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Pb.JSON){let c=new Uint8Array(e,du+o,a);this.content=i.decode(c)}else if(l===Pb.BIN){let c=du+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tg=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Ig[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Ig[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=gl[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let v=f.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}h(f)},a,c,Cn,d)})})}},Ag=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Rg=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},Ef=class extends us{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,p=e*c,v=p-c,g=-2*f+3*d,m=f-d,y=1-g,w=m-d+h;for(let b=0;b!==a;b++){let A=o[v+b+a],T=o[v+b+l]*u,_=o[p+b+a],E=o[p+b]*u;r[b]=y*A+w*T+g*_+m*E}return r}},OI=new $n,Cg=class extends Ef{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return OI.fromArray(r).normalize().toArray(r),r}},Ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},gl={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lb={9728:mt,9729:dn,9984:Cd,9985:cl,9986:zo,9987:Pi},Nb={33071:Ai,33648:Wa,10497:kr},sg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ig={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},kI={CUBICSPLINE:void 0,LINEAR:Ro,STEP:Ao},rg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function UI(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Oo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fs})),n.DefaultMaterial}function Xo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ys(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function FI(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function BI(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function HI(n){let e,t=n.extensions&&n.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+og(t.attributes):e=n.indices+":"+og(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+og(n.targets[i]);return e}function og(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Pg(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zI(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var GI=new Ke,Lg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new DI,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new Xc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Kc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new il(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Xo(r,a,s),ys(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(tr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=sg[s.type],a=gl[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ft(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=sg[s.type],c=gl[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,v,g;if(f&&f!==h){let m=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,w=t.cache.get(y);w||(v=new c(a,m*f,s.count*f/u),w=new Io(v,f/u),t.cache.add(y,w)),g=new Ur(w,l,d%f/u,p)}else a===null?v=new c(s.count*l):v=new c(a,d,s.count*l),g=new Ft(v,l,p);if(s.sparse!==void 0){let m=sg.SCALAR,y=gl[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new y(o[1],w,s.sparse.count*m),T=new c(o[2],b,s.sparse.count*l);a!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,E=A.length;_<E;_++){let U=A[_];if(g.setX(U,T[_*l]),l>=2&&g.setY(U,T[_*l+1]),l>=3&&g.setZ(U,T[_*l+2]),l>=4&&g.setW(U,T[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Lb[d.magFilter]||dn,u.minFilter=Lb[d.minFilter]||Pi,u.wrapS=Nb[d.wrapS]||kr,u.wrapT=Nb[d.wrapT]||kr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==mt&&u.minFilter!==dn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let v=f;t.isImageBitmapLoader===!0&&(v=function(g){let m=new fn(g);m.needsUpdate=!0,f(m)}),t.load(tr.resolveURL(d,r.path),v,void 0,p)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),ys(d,o),d.userData.mimeType=o.mimeType||zI(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new tl,Fn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new el,Fn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Oo}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let h=s[ct.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new de(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Cn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ut)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ii);let u=r.alphaMode||rg.OPAQUE;if(u===rg.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===rg.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==je&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==je&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==je){let h=r.emissiveFactor;a.emissive=new de().setRGB(h[0],h[1],h[2],Cn)}return r.emissiveTexture!==void 0&&o!==je&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ys(h,r),t.associations.set(h,{materials:e}),r.extensions&&Xo(s,h,r),h})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Db(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=HI(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Db(new Gt,c,t),c.mode===Ni.TRIANGLE_STRIP?d=d.then(f=>ig(f,su)):c.mode===Ni.TRIANGLE_FAN&&(d=d.then(f=>ig(f,hl))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?UI(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let v=u[f],g=o[f],m,y=c[f];if(g.mode===Ni.TRIANGLES||g.mode===Ni.TRIANGLE_STRIP||g.mode===Ni.TRIANGLE_FAN||g.mode===void 0){let w=r.isSkinnedMesh===!0,b=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");w&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=w&&b?new Oc(v,y):new Ne(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Ni.LINES)m=new Uc(v,y);else if(g.mode===Ni.LINE_STRIP)m=new Lo(v,y);else if(g.mode===Ni.LINE_LOOP)m=new Fc(v,y);else if(g.mode===Ni.POINTS)m=new Ys(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&BI(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ys(m,r),g.extensions&&Xo(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Xo(s,h[0],r),h[0];let d=new Pe;r.extensions&&Xo(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Rn(Je.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ds(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ys(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new kc(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],v=f.target,g=v.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],v=h[3],g=h[4],m=[];for(let w=0,b=d.length;w<b;w++){let A=d[w],T=f[w],_=p[w],E=v[w],U=g[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let I=i._createAnimationTracks(A,T,_,E,U);if(I)for(let F=0;F<I.length;F++)m.push(I[F])}let y=new Wc(r,void 0,m);return ys(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,GI)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Qa:c.length>1?u=new Pe:c.length===1?u=c[0]:u=new Bt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ys(u,r),r.extensions&&Xo(i,u,r),r.matrix!==void 0){let h=new Ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Pe;i.name&&(r.name=s.createUniqueName(i.name)),ys(r,i),i.extensions&&Xo(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Cb(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Fn||d instanceof fn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}qr[r.path]===qr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(qr[r.path]){case qr.weights:u=Js;break;case qr.rotation:u=Qs;break;case qr.translation:case qr.scale:u=zr;break;default:i.itemSize===1?u=Js:u=zr;break}let h=s.interpolation!==void 0?kI[s.interpolation]:Ro,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let v=new u(l[f]+"."+qr[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Pg(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Qs?Cg:Ef;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function VI(n,e,t){let i=e.attributes,s=new hi;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=Pg(gl[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let v=Pg(gl[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new ei;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Db(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Ig[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return at.workingColorSpace!==Cn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),ys(n,e),VI(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?FI(n,e.targets,t):n})}var xl={file:"assets.bin?v=89a0d01d43",index:{balustrade:[0,15536],barrier_living:[15536,20116],barrier_post_living:[35652,11460],barrier_post_spirit:[47112,11492],barrier_spirit:[58604,20116],bell_clapper:[78720,2792],bell_frame:[81512,16504],bell_gear:[98016,5308],bellstone:[103324,29840],bellstone_bands:[133164,10908],bellstone_feet:[144072,4628],bench:[148700,13864],bone_pile:[162564,9704],broken_clock:[172268,29656],candelabrum:[201924,9932],candles:[211856,7348],caretaker:[219204,16664],chapel:[235868,41936],coffin_broken:[277804,9680],collapsed_tomb:[287484,16892],conservatory:[304376,69708],crypt_column:[374084,5660],crypt_door:[379744,36100],dead_tree_big:[415844,19052],dead_tree_small:[434896,8260],entrance_stairs:[443156,13976],fence:[457132,7564],floating_rock:[464696,9280],flowerbed:[473976,24284],fountain:[498260,40560],gargoyle:[538820,18512],gate:[557332,24188],glowbloom:[581520,28284],grand_sarcophagus:[609804,25072],grave_a:[634876,5116],grave_b:[639992,5216],grave_c:[645208,4440],gravestone_cracked:[649648,7356],great_bell:[657004,19032],half_wall:[676036,8244],hedge:[684280,9216],lamp:[693496,6276],lantern:[699772,5536],lure_brass:[705308,28208],lure_brass_flame:[733516,3980],lure_paper:[737496,28268],lure_spirit:[765764,29304],lure_spirit_core:[795068,5932],lure_spirit_halo:[801e3,7604],marble_post:[808604,6376],marble_rail:[814980,11316],marble_stairs:[826296,12284],marble_wall:[838580,7860],memorial_relief:[846440,7948],obelisk:[854388,6460],open_grave:[860848,13040],ossuary_wall:[873888,44092],parapet:[917980,9536],parapet_broken:[927516,11104],pickup_heart:[938620,11676],pickup_hourglass:[950296,18352],pickup_magnet:[968648,16440],pickup_parcel:[985088,27720],pickup_shield:[1012808,21256],pillar:[1034064,2392],portal_arch:[1036456,48868],ritual_banner:[1085324,7688],rosebush:[1093012,8144],rubble:[1101156,5152],ruined_gate:[1106308,22864],sarcophagus:[1129172,12548],signal_brazier:[1141720,15732],soul_flame:[1157452,4316],soul_orb:[1161768,3768],soul_shrine:[1165536,25924],spawn_alcove:[1191460,23032],spellbook_book:[1214492,27024],spellbook_runes:[1241516,7428],spellbook_sigil:[1248944,11292],spirit_bell:[1260236,15908],spirit_bell_tongue:[1276144,6684],spirit_bloom:[1282828,14076],spirit_bloom_petal:[1296904,4272],spirit_bramble:[1301176,12360],spirit_choir_core:[1313536,10472],spirit_choir_skull:[1324008,10804],spirit_digger:[1334812,19996],spirit_digger_shovel:[1354808,4256],spirit_mask:[1359064,13132],spirit_mask_ribbon:[1372196,3596],spirit_moth:[1375792,22244],spirit_moth_wing:[1398036,8052],spirit_mourner:[1406088,16800],spirit_mourner_veil:[1422888,9412],spirit_raven:[1432300,11660],spirit_raven_wing:[1443960,4560],spirit_shackle_ball:[1448520,10460],spirit_shackle_link:[1458980,4668],spirit_shackled:[1463648,13484],spirit_vessel:[1477132,14564],spirit_wick:[1491696,13772],spirit_wick_flame:[1505468,5912],stained_glass:[1511380,45184],statue_mourner:[1556564,19032],topiary:[1575596,9928],tower_window:[1585524,18400],tree:[1603924,13996],urn:[1617920,7176],wall_ruin:[1625096,15784],wanderer:[1640880,7676],ward_crystal:[1648556,3356],ward_pillar:[1651912,14268],ward_pillar_broken:[1666180,13280],ward_pillar_damaged:[1679460,16720],warden_body:[1696180,16572],warden_halo:[1712752,6888],warden_lantern:[1719640,6624],warden_link:[1726264,2356],weeping_angel:[1728620,30292],willow:[1758912,22252],wisp:[1781164,7320]}};var WI=new Sf,Mt={};function XI(n,{cast:e=!0,receive:t=!0}={}){return n.traverse(i=>{if(!i.isMesh)return;let s=i.material,r=s.emissive&&s.emissive.r+s.emissive.g+s.emissive.b>.01,o=new Ci({color:s.color.clone(),gradientMap:Xr,emissive:r?s.color.clone():new de(0)});r&&(o.emissiveIntensity=1.15),i.material=o,i.castShadow=e,i.receiveShadow=t,i.geometry.computeVertexNormals()}),n}async function kb(n=()=>{}){let e=await fetch(xl.file);if(!e.ok)throw new Error(`${xl.file}: HTTP ${e.status}`);let t=Math.max(...Object.values(xl.index).map(([s,r])=>s+r))||+e.headers.get("content-length")||0,i;if(e.body&&e.body.getReader&&t){let s=e.body.getReader(),r=new Uint8Array(t),o=0;for(;;){let{done:a,value:l}=await s.read();if(a)break;if(o+l.length>r.length)throw new Error("model file larger than expected");r.set(l,o),o+=l.length,n(o/t*.85)}i=r.buffer}else i=await e.arrayBuffer();n(.85),await Promise.all(Object.entries(xl.index).map(([s,[r,o]])=>new Promise((a,l)=>WI.parse(i.slice(r,r+o),"",c=>{Mt[s]=XI(c.scene),n(.85+.15*Object.keys(Mt).length/Object.keys(xl.index).length),a()},l)))),n(1)}var Ub=null,Dg=n=>{Ub=n};function Y(n,e,t,i=0,s=1,r=Ub||Le){let o=Mt[n].clone(!0);return o.position.set(e,0,t),o.rotation.y=i,o.scale.setScalar(s),r.add(o),o}function Fb(n){n.traverse(e=>{if(e.isMesh&&e.material)for(let t of[].concat(e.material))t.dispose()})}function Og(n){return n.traverse(e=>{e.isMesh&&(e.material=e.material.clone())}),n}var qI=n=>new jt({uniforms:{color:{value:new de(n)},thick:{value:.045},opacity:{value:1}},vertexShader:"uniform float thick; void main(){ vec3 p = position + normal * thick; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",fragmentShader:"uniform vec3 color; uniform float opacity; void main(){ gl_FragColor = vec4(pow(color, vec3(2.2)), opacity); }",side:In,transparent:!0});function fu(n,e=1183258){let t=qI(e),i=[];n.traverse(s=>{s.isMesh&&!s.userData.outline&&i.push(s)});for(let s of i){let r=new Ne(s.geometry,t);r.userData.outline=!0,r.castShadow=!1,s.add(r)}return t}var $I=(()=>{let n=document.createElement("canvas");n.width=n.height=16;let e=n.getContext("2d");for(let i=0;i<16;i++)for(let s=0;s<16;s++){let r=Math.hypot(s-7.5,i-7.5)/8;r<1&&(e.fillStyle=`rgba(14,8,22,${r<.7?.6:.35})`,e.fillRect(s,i,1,1))}let t=new Kn(n);return t.magFilter=t.minFilter=mt,t})(),Ng=new Map,YI=new je({map:$I,transparent:!0,depthWrite:!1});function pu(n){Ng.has(n)||Ng.set(n,new Nt(n,n));let e=new Ne(Ng.get(n),YI);return e.rotation.x=-Math.PI/2,e.position.y=.03,e.renderOrder=1,e}var Bb={levels:{old_churchyard:"The Old Churchyard",forgotten_gardens:"Forgotten Gardens",catacombs:"Catacombs",last_ward:"The Last Ward",hollow_grounds:"Hollow Grounds",bell_tower:"The Bell Tower"},title:"Graveyard Shift",loading:"LOADING",loadFail:"THE GATE WON'T OPEN. TAP TO TRY AGAIN.",loadSlow:"STILL LOADING. CHECK YOUR CONNECTION.",ot:{title:"OVERTIME",today:"TODAY",practiceTag:"PRACTICE",archiveTag:"PRACTICE ONLY",rounds:"3 ROUNDS OF {s} S",best:"BEST",noBest:"NONE YET",play:"PLAY",practice:"PRACTICE",reddit:{memes:["THIS IS THE WAY","UPVOTED","NICE.","SO MUCH THIS","TOP COMMENT ENERGY","OP DELIVERS","WHOLESOME 100","THIS."],goldMemes:["GOLD, KIND STRANGER!","FRONT PAGE MATERIAL","EDIT: THANKS FOR THE GOLD"],milestones:[8,16,24,32],goldFrom:16,delayMs:650,holdMs:3200,minGapMs:1e4,passed:"PASSED U/{name}"},board:{title:"TODAY'S BOARD",empty:"NO RUNS YET",you:"YOU",failed:"FELL",completed:"DONE",town:"{runs} RUNS TODAY | {kills} GHOSTS BANISHED"},back:"BACK",retry:"RETRY",brief:"BRIEF",keys:"ENTER play | P practice | B board | ARROWS browse | ESC back",notToday:"THAT SHIFT IS OVER: PRACTICE ONLY",hud:{round:"ROUND {n}/{total}",next:"ROUND {n} IN {s}",pillars:"PILLARS {n}",souls:"CARRY {c} BANK {b}",shrine:"SHRINE {s}",dashes:"DASH {n}/{max}",kills:"KILLS {n}"},round:{first:"ROUND 1",more:["ROUND 2: THEY RUN FASTER","ROUND 3: FASTER STILL"]},results:{complete:"SHIFT COMPLETE",failed:"SHIFT INCOMPLETE",death:"THE DEAD GOT YOU",wards:"EVERY PILLAR FELL",saving:"SAVING...",rank:"RANK {n} OF {of}",best:"PERSONAL BEST",newBest:"NEW PERSONAL BEST",recorded:"SCORE RECORDED",held:"SCORE UNDER REVIEW",saveFailed:"COULD NOT SAVE, TRY AGAIN",tooLate:"TOO LATE TO RECORD",boardNote:"TODAY'S BOARD",share:"SHARE",sharing:"POSTING...",shared:"SHARED",shareFailed:"TRY AGAIN",practiceNote:"PRACTICE SHIFT"},metric:{score:"SCORE",bestChain:"BEST CHAIN",kills:"KILLS",hp:"HEARTS",unusedDashes:"DASHES LEFT",wardMilli:"PILLAR HP",weighted:"WEIGHTED",banked:"BANKED"},challenges:{chain_reaction:{name:"CHAIN REACTION",objective:"Banish ghosts back to back. Every kill raises your chain, and each banish scores 100 x chain.",rule:"The chain breaks after 3 s without a kill."},outrun_the_dead:{name:"OUTRUN THE DEAD",objective:"Every ghost runs exactly as fast as you walk.",rule:"Walking will not lose them. Cross, dash and use the portals."},ghost_hunt:{name:"GHOST HUNT",objective:"Hunt the ghosts that shoot back. Kills come first.",rule:"Hunters live in their own world, and walls are cover."},tools_of_the_trade:{name:"TOOLS OF THE TRADE",objective:"Keep four pillars standing through three rounds.",rule:"Each round you get 2 lanterns, a spellbook and a bellstone. Nothing is repaired."},high_stakes:{name:"HIGH STAKES",objective:"Every kill drops a soul. Bank them at the shrine in the middle.",rule:"Big deposits pay more. Get hit and you drop everything you carry."},running_on_empty:{name:"RUNNING ON EMPTY",objective:"You get 8 dashes a round. Make every one count.",rule:"A missed dash costs a charge too. Unused charges score."},night_watch:{name:"NIGHT WATCH",objective:"Hold four pillars against the dead. No tools.",rule:"Nothing is repaired. Remaining pillar health is your score."},overcharged:{name:"OVERCHARGED",objective:"A fast, far dash against a huge crowd.",rule:"Your dash recharges in 0.35 s and goes 45 percent further."},special_delivery:{name:"SPECIAL DELIVERY",objective:"Bank souls at the lit shrine. It moves every 15 s.",rule:"Only the lit shrine takes deposits."},one_foot_in_the_grave:{name:"ONE FOOT IN THE GRAVE",objective:"One heart. Nothing heals.",rule:"The first hit ends the shift."}}},phases:[{until:30,label:"OPENING HOURS"},{until:60,label:"VISITING HOURS"},{until:105,label:"AFTER HOURS"},{until:150,label:"LATE SHIFT"},{until:181,label:"WITCHING HOUR"}],results:{newBest:"NEW HIGH SCORE",score:"SCORE",souls:"SOULS",chain:"BEST CHAIN",best:"HIGH SCORE"},modeSelect:{title:"SELECT YOUR SHIFT",locked:"COMING SOON",choose:"SELECT",clockIn:"CLOCK IN",back:"BACK",tapCard:"SELECT A SHIFT",tapAgain:"TAP AGAIN TO CLOCK IN",change:"CHANGE SHIFT",difficulty:{label:"DIFFICULTY",tiers:["VERY EASY","EASY","MEDIUM","HARD","VERY HARD"],keys:"W/S"},modes:{night:{name:"NIGHT SHIFT",desc:"One night. Six haunted grounds.",lines:[["book","STORY"],["layers","6 LEVELS"]]},quick:{name:"QUICK SHIFT",desc:"A shorter shift featuring campaign highlights.",lines:[["hourglass","5-10 MIN"],["lightning","HIGHLIGHTS"]]},overtime:{name:"OVERTIME",desc:"Three one-minute rounds. A new challenge every day.",lines:[["hourglass","3 X 60 S"],["trophy","BEST {best}"]]}}},rounds:{label:"ROUND {n}/{total}",next:"NEXT ROUND IN {s}",start:"ROUND {n}",clear:"ROUND CLEAR"},story:{skip:"SKIP"},campaign:{relicTitle:"CHOOSE A RELIC",exit:"EXIT OPEN",exitHint:"ENTER TO CONTINUE",watch:"POCKET WATCH",watchDesc:"20% SHORTER DASH COOLDOWN",key:"CARETAKER'S KEY",keyDesc:"25% LONGER DASH",flowers:"WARD BUBBLE",flowersDesc:"BLOCKS THE NEXT HIT",owned:"ALREADY OWNED",level:"LEVEL {n}/6",souls:"SOULS {have}/{need}",wards:"WARDS {n}",boss:"WARDEN {hp}"},items:{lure_paper:{name:"PAPER LANTERN",desc:"Distracts nearby ghosts until destroyed."},lure_brass:{name:"BRASS LANTERN",desc:"A tougher decoy with a wider attraction range."},lure_spirit:{name:"SPIRIT LANTERN",desc:"A long-lasting decoy that attracts crowds of ghosts."},spellbook:{name:"SPELLBOOK",desc:"Repels nearby ghosts in both realms."},bellstone:{name:"BELLSTONE",desc:"Releases a shockwave that knocks back ghosts in both realms."},heart:{name:"HEART"},shield:{name:"WARD BUBBLE"},magnet:{name:"SOUL DRAW"},hourglass:{name:"STILLWATER"},parcel:{name:"PARCEL"},swift:{name:"FLEET FOOT"}},bag:{title:"BAG",empty:"EMPTY",use:"USE",close:"CLOSE",hint:"1-5 use | I close",hintPause:"1-5 or Enter: place item and resume",hintTc:"Tap an item to use it",reach:"{m} M",full:"BAG FULL",tooMany:"LANTERN LIMIT REACHED",button:"BAG",got:"{item} +1",heart:"+1 HEART",shield:"WARD ACTIVE",magnet:"SOUL DRAW ACTIVE",hourglass:"TIME SLOWED",swift:"DASH BOOSTED",popped:"WARD BROKEN"},hud:{crossKey:"<kbd>SPACE</kbd> CROSS",tapCross:"<kbd>DOUBLE TAP</kbd>",chain:"CHAIN x{n}",pauseAria:"Pause",mutedAria:"Sound is off. Press M or select to turn it on.",pauseLabel:"PAUSE",continueKey:"PRESS ANY KEY",continueTap:"<kbd>TAP</kbd>",continueSuffix:"TO CONTINUE"},stats:{score:"SCORE",souls:"SOULS BANISHED",bestChain:"BEST CHAIN",highScore:"HIGH SCORE"},titleScreen:{moveKb:"<kbd>WASD</kbd> / <kbd>ARROWS</kbd> move",crossKb:"<kbd>SPACE</kbd> dash into the other realm",moveTc:"<kbd>DRAG</kbd> anywhere to move",crossTc:"<kbd>DOUBLE TAP</kbd> to dash into the other realm",startKb:"PRESS <kbd>ENTER</kbd>",startTc:"<kbd>TAP</kbd>",startSuffix:"TO CLOCK IN",hints:"<kbd>P</kbd> pause | <kbd>M</kbd> mute",best:"BEST {n}"},pause:{title:"PAUSED",resumeKb:"<kbd>P</kbd> to resume",resumeTc:"<kbd>TAP</kbd> TO RESUME"},menu:{title:"PAUSED",tabs:{pause:"PAUSE",bag:"BAG",howto:"HOW TO PLAY",controls:"CONTROLS",settings:"SETTINGS",credits:"CREDITS"},slides:{prev:"Previous",next:"Next",loading:"Loading"},pause:{lead:"The dead can wait."},settings:{sfx:"Sound effects",music:"Music",muteHint:"<kbd>M</kbd> toggles mute."},credits:{lead:"Credits",items:[{title:"Keyboard & touch icons",body:'Pixel keyboard and touch-gesture UI by <a href="https://szatanik-studio.itch.io/" target="_blank" rel="noopener noreferrer">Szatanik Studio</a>.'},{title:"Chiptune music",body:"Chiptune score by Justin Bright."},{title:"Cutscenes & story scenes",body:'Pre-rendered with <a href="https://github.com/siliconjungle/shapeshift-labs-ink-studio" target="_blank" rel="noopener noreferrer">Ink Studio</a> by siliconjungle.'}]},resume:"RESUME",restart:"RESTART",hintKb:"<kbd>P</kbd> or <kbd>ESC</kbd> to resume<br><kbd>M</kbd> mute",hintTc:"<kbd>TAP</kbd> Resume to continue"},win:{title:"SHIFT COMPLETE",againKb:"<kbd>ENTER</kbd>",againTc:"<kbd>TAP</kbd>",againSuffix:"to clock in again"},lose:{title:"SHIFT INCOMPLETE",againKb:"<kbd>ENTER</kbd>",againTc:"<kbd>TAP</kbd>",againSuffix:"to try again"}};var Hb={titleScreen:{ariaLabel:"Graveyard Shift",flavor:"The dead don't stay dead.<br>Unfortunately, you're on the clock.",howto:"Ghosts in the other world are dim. Cross through them to banish.",howtoTouch:"<kbd>DOUBLE TAP</kbd> a dim ghost to dash at it.",howtoEnd:""},tips:{intro:"Your shift begins at nine.<br>Please return the deceased to their graves.",crossKb:"Dim ghosts are in the <b>other</b> world.<br>Face them and press <kbd>SPACE</kbd> to cross through.",crossTc:"Dim ghosts are in the <b>other</b> world.<br>Face them (or aim at one) and <kbd>DOUBLE TAP</kbd> to cross through.",wisp:'"Not all the deceased are the same but, a gentle reminder<br>of their condition is usually sufficient."',moth:"Lantern Moths weave as they come.<br>Lead them with your dash.",bloom:"Bloom Wraiths stay rooted and spray <b>pollen</b> in a fan.<br>Slip between the shots.",choir:"The Ossuary Choir hides behind its skulls.<br>The <b>first</b> dash breaks the ring. The <b>second</b> sends it home.",bell:"Bell Imps toll a <b>shockwave</b>.<br>Watch the ring flicker, then step aside, cross over or dash through it."},menu:{howto:{lead:"Night shift orientation",clips:[{id:"cross",src:"clips/cross.gif",caption:"Face the ghosts and press <kbd>SPACE</kbd> to cross through.",captionTc:"Face the ghosts and <kbd>DOUBLE TAP</kbd> to cross through."},{id:"shift",src:"clips/shift.gif",caption:"Dim ghosts can't hurt you. Ghosts in your world can.",captionTc:"Dim ghosts can't hurt you. Ghosts in your world can."},{id:"chain",src:"clips/chain.gif",caption:"Chain banishes to boost your score.",captionTc:"Chain banishes to boost your score."}]},controls:{keyboard:[{keys:"<kbd>WASD</kbd> / <kbd>ARROWS</kbd>",action:"Move"},{keys:"<kbd>SPACE</kbd>",action:"Cross worlds + dash"},{keys:"<kbd>I</kbd> / <kbd>TAB</kbd>",action:"Open the bag (Night Shift)"},{keys:"<kbd>1</kbd>-<kbd>5</kbd>",action:"Use a bag item"},{keys:"<kbd>P</kbd> / <kbd>ESC</kbd>",action:"Pause / resume"},{keys:"<kbd>M</kbd>",action:"Mute / unmute"}],touch:[{keys:"<kbd>DRAG</kbd>",action:"Move (floating stick)"},{keys:"<kbd>DOUBLE TAP</kbd>",action:"Cross worlds + dash"},{keys:"<kbd>TAP</kbd> Ghost",action:"Aim dash at a dim ghost"},{keys:"Bag",action:"Open the bag, tap an item to use it"},{keys:"Pause",action:"Open this menu"},{keys:"<kbd>TAP</kbd>",action:"Clock back in"}]}},win:{flavor:'"Congratulations on completing your first shift.<br>Please report for duty tomorrow."'},lose:{flavor:"The lantern gutters out at {time}."},toasts:{midnight:"Almost midnight. Hold on."}};var Tf={w:{spr:"key_w",label:"W"},a:{spr:"key_a",label:"A"},s:{spr:"key_s",label:"S"},d:{spr:"key_d",label:"D"},p:{spr:"key_p",label:"P"},r:{spr:"key_r",label:"R"},m:{spr:"key_m",label:"M"},space:{spr:"key_space",label:"Space"},esc:{spr:"key_esc",label:"Escape"},enter:{spr:"key_enter",label:"Enter"},up:{spr:"key_up",label:"Up arrow"},down:{spr:"key_down",label:"Down arrow"},left:{spr:"key_left",label:"Left arrow"},right:{spr:"key_right",label:"Right arrow"}},Ug={tap:{spr:"gesture_tap",label:"Tap"},double_tap:{spr:"gesture_double_tap",label:"Double-tap"},move:{spr:"gesture_move",label:"Drag"},swipe:{spr:"gesture_swipe",label:"Swipe"}},zb={spacebar:"space"," ":"space",escape:"esc",arrows:"arrows",wasd:"wasd","double tap":"double_tap","double-tap":"double_tap",doubletap:"double_tap","tap x2":"double_tap","tap\xD72":"double_tap",drag:"move","drag anywhere":"move"};function ZI(n){let e=String(n).trim(),t=e.toLowerCase();return Tf[t]||Ug[t]?t:zb[t]?zb[t]:e.length===1&&Tf[t]?t:null}function Vb(n,e){return`<kbd class="keyicon" title="${e}"><span class="spr-${n}" aria-hidden="true"></span><span class="vh">${e}</span></kbd>`}function Wb(n){let e=Tf[n];return e?Vb(e.spr,e.label):""}function JI(n){let e=Ug[n];return e?Vb(e.spr,e.label):""}function Gb(n,e=""){return n.map(Wb).filter(Boolean).join(e)}function QI(n){return String(n).replace(/<kbd>([^<]*)<\/kbd>/gi,(e,t)=>{let i=ZI(t);return i==="wasd"?Gb(["w","a","s","d"]):i==="arrows"?Gb(["up","left","down","right"]):i&&Tf[i]?Wb(i):i&&Ug[i]?JI(i):`<kbd>${t}</kbd>`})}function kg(n){if(typeof n=="string")return QI(n);if(Array.isArray(n))return n.map(kg);if(n&&typeof n=="object"){let e={};for(let[t,i]of Object.entries(n))e[t]=kg(i);return e}return n}function Xb(n){return kg(n)}function Fg(n,e){if(Array.isArray(e))return e.slice();if(!e||typeof e!="object")return e;let t={...n&&typeof n=="object"&&!Array.isArray(n)?n:{}};for(let[i,s]of Object.entries(e))t[i]=s&&typeof s=="object"&&!Array.isArray(s)&&t[i]&&typeof t[i]=="object"&&!Array.isArray(t[i])?Fg(t[i],s):Fg(void 0,s);return t}var oe=Xb(Fg(Bb,Hb));function yt(n,e={}){return String(n).replace(/\{(\w+)\}/g,(t,i)=>e[i]===void 0||e[i]===null?"":String(e[i]))}function _l(n,e,t=""){let i=t?` ${t}`:"";return`<span class="kb">${n}</span><span class="tc">${e}</span>${i}`}function qb(){let n=document.getElementById("loading");n&&(n.textContent=oe.loading);let e=document.getElementById("phase");e&&(e.textContent=oe.phases[0].label);let t=document.querySelector("#lanternbox .key");t&&(t.innerHTML=oe.hud.crossKey);let i=document.getElementById("crossbtn");if(i){let o=i.querySelector(".ring");i.innerHTML="",o&&i.appendChild(o);let a=document.createElement("span");a.innerHTML=oe.hud.tapCross,i.appendChild(a)}let s=document.getElementById("pausebtn");if(s){s.setAttribute("aria-label",oe.hud.pauseAria);let o=s.querySelector(".pause-label");o&&(o.textContent=oe.hud.pauseLabel||oe.hud.pauseAria)}let r=document.getElementById("mutebadge");r&&(r.setAttribute("aria-label",oe.hud.mutedAria),r.title=oe.hud.mutedAria),document.title=`${oe.title} - Demo`}var yl={},Bg=performance.now(),Af=0,$b=!1,Hg=()=>document.getElementById("loading");function zg(n,e){yl[n]={w:e,f:0},Yb()}function Gg(n,e){let t=yl[n];if(!t)return;let i=Math.max(t.f,Math.min(1,e));i!==t.f&&(t.f=i,Bg=performance.now(),Yb())}var e3=()=>{let n=0,e=0;for(let t in yl)n+=yl[t].w,e+=yl[t].w*yl[t].f;return n?e/n:0};function Yb(){let n=Hg();if(!n||$b)return;let e=n.querySelector(".load-bar");e||(n.innerHTML='<div class="load-box"><div class="load-label"></div><div class="load-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="load-note"></div></div>',n.querySelector(".load-label").textContent=oe.loading,e=n.querySelector(".load-bar"));let t=Math.round(e3()*100);e.firstElementChild.style.width=t+"%",e.setAttribute("aria-valuenow",String(t)),n.querySelector(".load-label").textContent=`${oe.loading} ${t}%`}function Kb(n=12e3){clearInterval(Af),Af=setInterval(()=>{let e=Hg()?.querySelector(".load-note");e&&(e.textContent=performance.now()-Bg>n?oe.loadSlow:"")},1e3)}var jb=()=>performance.now()-Bg;function Zb(){clearInterval(Af)}function Vg(n){clearInterval(Af),$b=!0,console.error("[boot]",n),window.__bootError=String(n&&(n.stack||n.message)||n);let e=Hg();e&&(e.innerHTML='<div class="load-box fail"><div class="load-label"></div></div>',e.querySelector(".load-label").textContent=oe.loadFail,e.title=window.__bootError.slice(0,300),e.style.cursor="pointer",e.addEventListener("click",()=>location.reload(),{once:!0}))}var vs=new Pe;vs.name="set:old_churchyard";Le.add(vs);function t3(){let e=document.createElement("canvas");e.width=e.height=384;let t=e.getContext("2d"),i=7,s=()=>(i=i*16807%2147483647)/2147483647;t.fillStyle="#463a52",t.fillRect(0,0,384,384);let r=384/32;for(let c=0;c<2600;c++)t.fillStyle=["#463a4c","#41384a","#4a4148","#52493f","#3f4636"][Math.floor(s()*5)],t.fillRect(Math.floor(s()*384),Math.floor(s()*384),2+Math.floor(s()*3),2);let o=384/2,a=384/2+1*r;for(let c=0;c<384;c+=6)for(let u=c/6%2?0:4;u<384;u+=9){let h=(u-o)/(8.2*r),d=(c-a)/(7.2*r);if(h*h+d*d>1+s()*.25)continue;let p=Math.floor(s()*3);t.fillStyle=["#6a5a6e","#62536a","#715f75"][p],t.fillRect(u,c,8,5),t.fillStyle="#7c6a80",t.fillRect(u,c,8,1)}for(let c=a+7*r;c<384;c+=6)for(let u=o-2*r+(c/6%2?0:4);u<o+2*r;u+=9)t.fillStyle="#56485b",t.fillRect(u,c,8,5),t.fillStyle="#665669",t.fillRect(u,c,8,1);for(let c=0;c<260;c++){let u=Math.floor(s()*384),h=Math.floor(s()*384);t.fillStyle=["#b96d48","#c4503a","#e08a3c","#626a45","#6f7a4a"][Math.floor(s()*5)],t.fillRect(u,h,2,2),s()<.5&&t.fillRect(u+1,h-1,1,1)}let l=new Kn(e);return l.magFilter=mt,l.minFilter=mt,l.colorSpace=Ut,l}var Rf=new Ne(new Nt(32,32),new Ci({map:t3(),gradientMap:Xr}));Rf.rotation.x=-Math.PI/2;Rf.position.z=-1;Rf.receiveShadow=!0;vs.add(Rf);var Cf=new Ne(new Nt(120,120),new Ci({color:2892854,gradientMap:Xr}));Cf.rotation.x=-Math.PI/2;Cf.position.y=-.02;Cf.receiveShadow=!0;Le.add(Cf);var $r={lamps:[],chapel:null};function Jb(){Dg(vs);let n=11.6,e=-9.6,t=9.6,i=(g,m,y,w,b)=>{let A=Math.hypot(y-g,w-m),T=Math.round(A/3.2),_=Math.atan2(-(w-m),y-g);for(let E=0;E<=T;E++){let U=E/T,I=g+(y-g)*U,F=m+(w-m)*U;if(Y("pillar",I,F),E<T){let H=I+(y-g)/T/2,X=F+(w-m)/T/2;(!b||!b(H,X))&&Y("fence",H,X,_,.95)}}};i(-n,e,n,e,g=>Math.abs(g)<2.5),i(-n,t,n,t,g=>Math.abs(g)<1.7),i(-n,e,-n,t),i(n,e,n,t),Y("lamp",-2.2,t+.1),Y("lamp",2.2,t+.1),Y("chapel",0,-12.2,0,.82),$r.chapel=new xt(Ce.amber,18,9,1.6),$r.chapel.position.set(0,2.4,-9.6),vs.add($r.chapel),Y("tree",-13.2,-10.8,.4,1.05),Y("tree",13.4,-10.4,2,1.15),Y("tree",-14.5,4.5,1.2,.9),Y("tree",14.6,6.5,3,.85);for(let[g,m]of[[-9.6,-7.4],[9.6,-7.4],[-9.6,7.6],[9.6,7.6]]){Y("lamp",g,m);let y=new xt(Ce.amber,14,7.5,1.6);y.position.set(g,2.1,m),vs.add(y),$r.lamps.push(y)}for(let[g,m]of[[-2.2,t+.1],[2.2,t+.1]]){let y=new xt(Ce.amber,8,5,1.6);y.position.set(g,2.1,m),vs.add(y),$r.lamps.push(y)}let s=11,r=()=>(s=s*16807%2147483647)/2147483647,o=(g,m)=>{let y=g/8.2,w=(m+1)/7.2;return y*y+w*w<1.12||Math.abs(g)<2.4&&m>3.6},a=(g,m)=>{let y=g,w=m;for(let b=0;b<12&&o(y,w);b++){let A=Math.hypot(y,w+1)||1;y+=y/A*.55,w+=(w+1)/A*.55}return[y,w]},l=[[-8.8,-5.6],[-7.4,-7.4],[-9.6,-2.8],[-8.6,.4],[-9.8,3.2],[-8.2,5.4],[-7.2,7.2],[9,-5.8],[7.6,-7.6],[9.8,-2.2],[8.6,1],[9.6,3.8],[8,6],[6.8,7.4],[-5.4,-8.4],[5.2,-8.6]];for(let[g,m]of l){let[y,w]=a(g+(r()-.5)*.35,m+(r()-.5)*.3),b=["grave_a","grave_a","grave_b","grave_c"][Math.floor(r()*4)];Y(b,y,w,(r()-.5)*.5,.85+r()*.3)}let c=new Nt(.22,.16),u=new Ci({gradientMap:Xr}),h=new Po(c,u,140),d=new Ke,f=new $n,p=new $i,v=[12152136,12865594,14715452,9321022].map(g=>new de(g));for(let g=0;g<140;g++){let m=(r()-.5)*24,y=(r()-.5)*20-.5;p.set(-Math.PI/2,0,r()*6.28),f.setFromEuler(p),d.compose(new L(m,.02,y),f,new L(1,1,1)),h.setMatrixAt(g,d),h.setColorAt(g,v[Math.floor(r()*4)])}h.receiveShadow=!0,vs.add(h),Dg(null)}var Zt={};function Qb(){let n=new Pe;Le.add(n);let e=Mt.caretaker.clone(!0);e.scale.setScalar(ml),e.traverse(c=>{c.isMesh&&(c.castShadow=!1)}),n.add(e);let t=fu(e),i=Mt.lantern.clone(!0);i.position.set(.42,.18,.12),i.scale.setScalar(1.15),i.traverse(c=>{c.isMesh&&(c.castShadow=!1)}),e.add(i),fu(i);let s=new xt(Ce.amber,10,6,1.5);s.position.set(.42,.6,.2),e.add(s);let r=pu(1.7);Le.add(r);let o=new je({color:Ce.parchment,transparent:!0,opacity:.7,depthWrite:!1}),a=new Pe;for(let c=0;c<9;c++){let u=new Ne(new Nt(.22,.22),o);u.rotation.x=-Math.PI/2,u.position.y=.05,a.add(u)}let l=new Ne(new ti(.28,.42,4),o);l.rotation.x=-Math.PI/2,l.position.y=.05,a.add(l),Le.add(a),Object.assign(Zt,{player:n,body:e,outline:t,lantern:i,lanternLight:s,shadow:r,dashGuide:a,dashGuideMat:o})}var vl=.7,eM=1.1,tM=new de(16758875),nM=new de(8250367),iM=new de(9071320),n3=new de(6277360),i3=[.22,.44,.66],s3=new de(15134200);function sM(n){return n.traverse(e=>{if(!e.isMesh)return;e.material=e.material.clone();let t=e.material;t.userData.keep=!0,t.color.copy(s3),t.map&&(t.map=null),"vertexColors"in t&&(t.vertexColors=!1),t.emissive&&(t.emissive.set(3820138),t.emissiveIntensity=1),"metalness"in t&&(t.metalness=.6,t.roughness=.35)}),n}var rM=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)};function r3(n){let t=Math.floor(n/4.6),i=t*4.6+1.2+rM(t)*2.4,s=n-i;return s<0||s>.6?{e:0,dir:1}:{e:s<.04?s/.04:Math.pow(1-(s-.04)/.56,2),dir:rM(t+.5)<.5?-1:1}}function oM(n){let e=r3(n),t=Math.sin(n*.45)*.55,i=Math.sin(n*.9)*.25,s=Math.cos(n*.45)*.45*.55;return{x:t,z:i,y:Math.sin(n*1.6)*.12+Math.sin(n*.53)*.05,lean:-s*.35,pitch:.04+Math.sin(n*.7)*.03,turn:Math.sin(n*.31)*.12+e.dir*e.e*.38,tilt:Math.sin(n*.37)*.07+e.dir*e.e*.12,breath:1+Math.sin(n*1.1)*.035,tw:e.e}}var o3="clamp((1.9 - position.y) / 1.9, 0.0, 1.0)";function If(n,e,t,{weight:i=o3,amp:s=.13,speed:r=1}={}){let o=`
  #include <begin_vertex>
  {
    float w = ${i}; w = w * w;
    float a = atan(position.z, position.x);
    float tt = uTime * ${r.toFixed(3)};
    transformed.x += sin(tt * 2.1 + position.y * 3.1 + a * 3.0) * ${s.toFixed(3)} * w;
    transformed.z += cos(tt * 1.7 + position.y * 2.6 + a * 2.0) * ${s.toFixed(3)} * w;
    transformed.y += sin(tt * 2.9 + a * 4.0) * ${(s*.4).toFixed(3)} * w;
  }`;return n.onBeforeCompile=a=>{a.uniforms.uTime=e,a.vertexShader=`uniform float uTime;
`+a.vertexShader.replace("#include <begin_vertex>",o)},n.customProgramCacheKey=()=>t+i+s+r,n}var qo=n=>Math.max(0,Math.min(1,n)),bl=n=>n*n*(3-2*n),Wg=()=>({sx:1,sy:1,y:0,lean:0,pitch:0,halo:0,haloScale:1,flat:0,lift:0,pull:0,back:0,lash:1,glow:0,shake:0}),a3={coil:{dur:.9,fn(n,e){let t=bl(n);e.sy=1-.2*t,e.sx=1+.1*t,e.pitch=.3*t,e.back=t,e.pull=.25*t,e.halo=-n*2,e.glow=1.4*t,e.lash=1-.5*t,e.shake=.04*t}},sprint:{dur:1/0,fn(n,e){let t=bl(qo(n/.15));e.sy=1-.15*t,e.sx=1+.08*t,e.flat=1.1*t,e.lash=1+1.5*t,e.glow=.8*t,e.halo=n*10}},toll:{dur:.95,fn(n,e){let t=qo(n/.22),i=bl(qo((n-.22)/.36)),s=bl(qo((n-.6)/.4)),r=i*(1-s);e.y=-.5*t*(1-i),e.sy=1-.25*t*(1-i)+.08*r,e.sx=1+.12*t*(1-i),e.lift=r,e.pull=r,e.haloScale=1+.3*r,e.glow=3*Math.exp(-(((n-.6)/.08)**2))+r}},stagger:{dur:.6,fn(n,e){let t=1-n;e.pitch=-.45*t*t,e.lean=Math.sin(n*30)*.18*t,e.sy=1-.12*Math.sin(Math.PI*Math.min(1,n*2)),e.lash=1+3*t,e.halo=Math.sin(n*40)*.6*t,e.glow=2*t,e.shake=.08*t}},rage:{dur:3,fn(n,e){let t=bl(qo(n/.15)),i=bl(qo((n-.85)/.15)),s=t*(1-i);e.y=.7*s,e.sy=1+.18*s,e.sx=1-.08*s,e.pitch=-.2*s,e.lift=s,e.pull=-.6*s,e.halo=n*14,e.haloScale=1+.45*s,e.glow=3*s+Math.sin(n*60)*.4*s,e.shake=.05*s,e.lash=1+s}}};function Xg(n,{decoy:e=!1}={}){let t=new Pe;t.name="warden";let i=new Pe;i.scale.setScalar(eM),t.add(i);let s=new Pe;i.add(s);let r=n("warden_body");r.position.y=vl,s.add(r);let o={value:0};r.traverse(m=>{m.isMesh&&(m.material=If(m.material.clone(),o,"warden-flow"))});let a=n("warden_halo");a.position.set(0,vl+3.15,-.38),s.add(a);let l=i3.map((m,y)=>{let w=new Pe;w.scale.setScalar(eM),t.add(w);let b=new Pe;w.add(b);let A={value:0},T=If(new je({color:iM,transparent:!0,opacity:.24-y*.065,depthWrite:!1}),A,"warden-ghost");return r.traverse(_=>{if(_.isMesh){let E=new Ne(_.geometry,T);E.position.y=vl,E.renderOrder=-1,b.add(E)}}),{g:w,inner:b,u:A,mat:T,lag:m}}),c=[];for(let m of[-1,1]){let y=new Pe;s.add(y);let w=[];for(let _=0;_<4;_++){let E=sM(n("warden_link"));E.scale.setScalar(.85),y.add(E),w.push(E)}let b=new Pe;y.add(b);let A=n("warden_lantern");A.scale.setScalar(1.25),b.add(A);let T=sM(n("warden_link"));T.scale.setScalar(.55),T.position.set(0,-1.45,0),T.rotateY(Math.PI/2),b.add(T),c.push({s:m,links:w,pivot:b,lantern:A})}let u=[];t.traverse(m=>{!m.isMesh||!m.material.emissive||!m.material.emissive.getHex()||m.material.userData.keep||(m.material=m.material.clone(),u.push(m.material))});let h=new Ne(new Yi(1.4,20),new je({color:919574,transparent:!0,opacity:.45,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.03,t.add(h);let d=new L(0,1,0),f=new L,p=new No(new L,new L,new L),v=(m,y,w,b=null)=>{m.position.set(w.x,w.y,w.z),y.rotation.set(w.pitch,w.turn,w.lean+w.tilt);let A=b?b.sx:1,T=b?b.sy:1;y.scale.set(A/Math.sqrt(w.breath),w.breath*T,A/Math.sqrt(w.breath))},g={root:t,rig:i,body:r,halo:a,sides:c,glows:u,realm:0,vel:new ne,mods:Wg(),anim:null,animT:0,setRealm(m){g.realm=m;for(let y of u)y.color.copy(m?nM:tM),y.emissive.copy(m?nM:tM);for(let y of l)y.mat.color.copy(m?n3:iM)},setAnim(m){g.anim=m?a3[m]??null:null,g.animT=0,g.animName=g.anim?m:"",g.anim||(g.mods=Wg())},stepAnim(m){if(!g.anim)return;g.animT+=m;let y=g.anim.dur,w=Number.isFinite(y)?qo(g.animT/y):g.animT;g.mods=Wg(),g.anim.fn(w,g.mods),Number.isFinite(y)&&g.animT>=y&&g.setAnim(null)},tick(m){let y=oM(m),w=g.vel,b=g.mods;y.x+=Math.sin(m*90)*b.shake,y.z+=Math.cos(m*77)*b.shake,y.y+=b.y,y.lean+=b.lean,y.pitch+=b.pitch,y.lean-=Je.clamp(w.x*.045,-.5,.5),y.pitch+=Je.clamp(w.y*.04,-.4,.4),o.value=m,v(i,s,y,b),a.rotation.z=m*.45+y.tw*1.4+b.halo,a.rotation.x=Math.sin(m*.8)*.14+b.flat,a.scale.setScalar((1+Math.sin(m*2)*.04+y.tw*.08)*b.haloScale);for(let T of l)v(T.g,T.inner,oM(m-T.lag)),T.u.value=m-T.lag,T.g.position.x-=Je.clamp(w.x*T.lag*.5,-3,3),T.g.position.z-=Je.clamp(w.y*T.lag*.5,-3,3);for(let{s:T,links:_,pivot:E,lantern:U}of c){let I=Math.sin(m*1.3+T*.9-.4)*.22*b.lash;p.v0.set(T*.7,vl+2.75,-.1);let F=Je.clamp(w.x*.12,-1.5,1.5),H=Je.clamp(w.y*.12,-1.5,1.5);p.v1.set(T*(1.7+I*.4)*(1-b.pull*.5)-F*.5,vl+1.7+Math.sin(m*1.9+T)*.12+b.lift*1,.05+I-b.back*.4-H*.5),p.v2.set(T*(2.35+Math.sin(m*.8+T)*.08-b.pull*1.9)-F,vl+2+Math.sin(m*1.3+T*2)*.1+b.lift*1.8,.15+I*.6-b.back*.8-H),_.forEach((X,D)=>{let q=(D+.5)/_.length;X.position.copy(p.getPoint(q)),X.quaternion.setFromUnitVectors(d,p.getTangent(q,f).normalize()),D%2&&X.rotateY(Math.PI/2)}),E.position.copy(p.v2),E.rotation.set(Math.sin(m*1.5+T)*.18*b.lash,0,Math.sin(m*1.2+T*.7-.6)*.22*T*b.lash),U.rotation.y=Math.sin(m*.9+T)*.5}let A=.85+.15*Math.sin(m*13)*Math.sin(m*7.3)+y.tw*.6;for(let T of u)T.emissiveIntensity=A+b.glow}};if(e){for(let m of l)m.g.visible=!1;h.visible=!1,t.traverse(m=>{m.isMesh&&m.material&&m!==h&&(m.material=m.material.clone(),m.material.transparent=!0,m.material.opacity=.4,m.material.depthWrite=!1)}),u.length=0,t.traverse(m=>{m.isMesh&&m.material.emissive&&m.material.emissive.getHex()&&!m.material.userData.keep&&u.push(m.material)}),t.visible=!1}return g.setRealm(0),g.tick(0),g}var aM=Math.PI*2,Ji=n=>Math.sin(n)*.6+Math.sin(n*2.3+1.7)*.3+Math.sin(n*5.1+.4)*.1;function bs(n,e=.5){let t=new Ne(new Yi(e,16),new je({color:919574,transparent:!0,opacity:.4,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.02,n.add(t),t}function Ml(n,e,t,i){return n.traverse(s=>{s.isMesh&&(s.material=If(s.material.clone(),e,t,i))}),n}function mu(n){let e=[];return n.traverse(t=>{t.isMesh&&t.material.emissive?.getHex()&&(t.material=t.material.clone(),e.push(t.material))}),e}var lM=(n,e,t,i)=>(n.position.set(e,t,i),n),gn=(n,e,t,i)=>{let s=new Pe;return s.position.set(e,t,i),n.add(s),s},gu={mourner:{name:"Veiled Mourner",level:"last_ward",role:"slow, tanky chaser",build(n,e=0){let t=new Pe,i=gn(t,0,0,0),s={value:0},r=Ml(n("spirit_mourner"),s,"sp-mourner",{weight:"clamp((1.0 - position.y) / 1.0, 0.0, 1.0)",amp:.08});i.add(r);let o=gn(i,0,1.6,.04);return o.add(Ml(n("spirit_mourner_veil"),s,"sp-veil",{weight:"clamp(-position.y / 1.5, 0.0, 1.0)",amp:.12,speed:.8})),bs(t,.45),{root:t,tick(a){a+=e,s.value=a,i.position.y=.12+Math.sin(a*1.1)*.06,i.rotation.z=Math.sin(a*.6)*.05,i.rotation.x=.06+Math.sin(a*.4)*.04,o.rotation.x=-.15-Math.sin(a*1.4)*.1,o.rotation.z=Ji(a*.7)*.06}}}},moth:{name:"Lantern Moth",level:"old_churchyard",role:"fast, erratic flier",build(n,e=0){let t=new Pe,i=gn(t,0,0,0);i.add(n("spirit_moth"));let s=[-1,1].map(o=>{let a=gn(i,o*.1,.76,.08),l=n("spirit_moth_wing");return l.scale.x=o,a.add(l),{p:a,s:o}}),r=mu(i);return bs(t,.35),{root:t,tick(o){o+=e;let a=Math.sin(o*16+Math.sin(o*3)*.8);for(let{p:l,s:c}of s)l.rotation.z=c*(.15+a*.65),l.rotation.y=c*Math.sin(o*16)*.12;i.position.set(Ji(o*1.3)*.2,.35+Math.abs(Math.sin(o*4))*.12+Ji(o*2.1)*.06,Ji(o*1.1+4)*.15),i.rotation.set(.15+a*.05,Ji(o*.9)*.6,Ji(o*1.7)*.15);for(let l of r)l.emissiveIntensity=.8+.4*(.5+.5*Math.sin(o*5))}}}},bell:{name:"Bell Imp",level:"bell_tower",role:"rings out shockwave pulses",build(n,e=0){let t=new Pe,i=gn(t,0,1.7,0),s=lM(n("spirit_bell"),0,-1.28,0);i.add(s);let r=gn(i,0,-.35,0);return r.add(n("spirit_bell_tongue")),bs(t,.45),{root:t,tick(o){o+=e;let a=Math.sin(o*2.4)*.35*(.6+.4*Math.sin(o*.5));i.rotation.z=a,i.rotation.x=Math.sin(o*1.3)*.08,r.rotation.z=-Math.sin(o*2.4-.9)*.45,i.position.y=1.7+Math.sin(o*1.2)*.08}}}},digger:{name:"Gravedigger Shade",level:"hollow_grounds",role:"leaves lingering pits",build(n,e=0){let t=new Pe,i={value:0},s=gn(t,0,.05,0);s.add(Ml(n("spirit_digger"),i,"sp-digger",{weight:"clamp((0.6 - position.y) / 0.6, 0.0, 1.0)",amp:.07}));let r=gn(s,0,.82,.5);return r.add(n("spirit_digger_shovel")),bs(t,.5),{root:t,tick(o){o+=e,i.value=o;let a=o/2.4%1,l=a<.45?a/.45:0,c=a>=.45&&a<.6?(a-.45)/.15:a>=.6?1:0,u=a>=.7?Math.sin((a-.7)/.3*Math.PI):0;r.rotation.x=-.9*l*(1-c)+.55*c-1*u,s.rotation.x=.1+.25*c-.2*u,s.position.y=.05+Math.sin(o*1.5)*.03-.06*c}}}},wick:{name:"Wickling",level:"old_churchyard",role:"leaves a short burning trail",build(n,e=0){let t=new Pe,i=gn(t,0,0,0);i.add(n("spirit_wick"));let s=gn(i,0,.92,0);s.add(n("spirit_wick_flame"));let r=mu(s);return bs(t,.4),{root:t,tick(o){o+=e,i.rotation.z=Math.sin(o*1.1)*.08,i.scale.set(1+Math.sin(o*1.6)*.03,1-Math.sin(o*1.6)*.03,1),s.rotation.z=-i.rotation.z*1.6+Ji(o*6)*.12,s.rotation.x=Ji(o*5+2)*.1,s.scale.set(1+Ji(o*9)*.08,1+Ji(o*7+1)*.2,1);for(let a of r)a.emissiveIntensity=.85+Ji(o*11)*.2}}}},choir:{name:"Ossuary Choir",level:"catacombs",role:"skulls orbit as a moving shield",build(n,e=0){let t=new Pe,i=gn(t,0,0,0);i.add(n("spirit_choir_core"));let s=[0,1,2].map(a=>{let l=n("spirit_choir_skull");return t.add(l),l}),r=mu(t);bs(t,.5);let o=!1;return{root:t,shatter(){o=!0;for(let a of s)a.visible=!1},tick(a){a+=e,i.position.y=Math.sin(a*1.4)*.06,i.scale.setScalar((1+Math.sin(a*3)*.06)*(o?1.15:1)),s.forEach((l,c)=>{let u=a*1.3+c*aM/3;l.position.set(Math.cos(u)*.48,.78+Math.sin(a*2.2+c*2)*.12,Math.sin(u)*.48),l.rotation.set(Math.sin(a*6+c)*.15,-u+Math.PI/2,Math.sin(a*3+c)*.1)});for(let l of r)l.emissiveIntensity=.8+.3*Math.sin(a*3)}}}},raven:{name:"Raven Wraith",level:"bell_tower",role:"swoops in straight lines",build(n,e=0){let t=new Pe,i={value:0},s=gn(t,0,0,0);s.add(Ml(n("spirit_raven"),i,"sp-raven",{weight:"clamp((0.55 - position.y) / 0.55, 0.0, 1.0)",amp:.08}));let r=[-1,1].map(o=>{let a=gn(s,o*.15,.78,.02),l=n("spirit_raven_wing");return l.scale.x=o,a.add(l),{p:a,s:o}});return bs(t,.45),{root:t,tick(o){o+=e,i.value=o;let a=Math.sin(o*.9)>-.2?1:.15,l=Math.sin(o*9)*a;for(let{p:h,s:d}of r)h.rotation.z=d*(-.1+l*.7+(1-a)*-.25);s.position.y=.3+l*.06+Math.sin(o*.9)*.08;let c=Math.floor(o/1.7),u=Math.sin(c*12.9898)*.6;s.rotation.y+=(u-s.rotation.y)*.25,s.rotation.x=.1-l*.05}}}},bloom:{name:"Bloom Wraith",level:"forgotten_gardens",role:"roots in place, sprays pollen shots",build(n,e=0){let t=new Pe,i=gn(t,0,0,0);i.add(n("spirit_bloom"));let s=gn(i,0,1.05,.08),r=[0,1,2,3,4].map(a=>{let l=gn(s,0,0,0);l.rotation.y=a*aM/5;let c=gn(l,0,-.04,.1);return c.add(n("spirit_bloom_petal")),c}),o=mu(i);return bs(t,.5),{root:t,tick(a){a+=e;let l=.5+.5*Math.sin(a*1.2);for(let c of r)c.rotation.x=.35+l*.95;i.rotation.z=Math.sin(a*.8)*.07,i.rotation.x=Math.sin(a*.6+1)*.05,s.rotation.y=a*.3;for(let c of o)c.emissiveIntensity=.7+l*.5}}}},shackled:{name:"Shackled",level:"hollow_grounds",role:"slow, but its ball sweeps an arc",build(n,e=0){let t=new Pe,i={value:0},s=gn(t,0,0,0);s.add(Ml(n("spirit_shackled"),i,"sp-shackled",{weight:"clamp((0.7 - position.y) / 0.7, 0.0, 1.0)",amp:.09}));let r=n("spirit_shackle_ball");t.add(r);let o=Array.from({length:9},()=>{let h=n("spirit_shackle_link");return h.scale.setScalar(1.6),t.add(h),h});bs(t,.5);let a=new No(new L,new L,new L),l=new L(0,1,0),c=new L,u=new L;return{root:t,tick(h){h+=e,i.value=h;let d=h/2.6%1,f=Math.sin(Math.min(1,d/.6)*Math.PI),p=d>.55&&d<.75?(d-.55)/.2:d>=.75?1:0;s.rotation.x=.05+f*.3,s.position.z=f*.18,s.position.y=.1+Math.sin(h*1.3)*.04,r.position.set(1.15,0,-1.05+p*.3),r.rotation.x=p*1.2,u.set(.55,.64,.2).applyEuler(s.rotation).add(s.position);let v=new L(1.15,.42,-1.05+p*.3);a.v0.copy(u),a.v2.copy(v),a.v1.copy(u).lerp(v,.5).setY(.15+f*.3),o.forEach((g,m)=>{let y=(m+.5)/o.length;g.position.copy(a.getPoint(y)),g.quaternion.setFromUnitVectors(l,a.getTangent(y,c).normalize()),m%2&&g.rotateY(Math.PI/2)})}}}},mask:{name:"Hollow Mask",level:"last_ward",role:"blinks between realms",build(n,e=0){let t=new Pe,i={value:0},s=gn(t,0,1.1,0);s.add(n("spirit_mask"));for(let[o,a,l,c,u]of[[-.22,.12,-.5,-.5,.95],[.22,.12,.5,.5,.95],[-.12,-.15,-.2,-.22,1.1],[.12,-.15,.2,.22,1.05],[0,.25,0,0,.8]]){let h=Ml(n("spirit_mask_ribbon"),i,"sp-ribbon",{weight:"clamp(-position.y, 0.0, 1.0)",amp:.16,speed:.9});h.scale.setScalar(u),h.rotation.set(-.9,l,c),s.add(lM(h,o,a,-.1))}let r=mu(s);return bs(t,.35),{root:t,tick(o){o+=e,i.value=o,s.position.y=1.1+Math.sin(o*1)*.1;let a=Math.floor(o/2.3),l=Math.sin(a*78.233)*.4,c=o/2.3%1;s.rotation.z=c<.12?l*c/.12:l*Math.max(0,1-(c-.12)/.6),s.rotation.y=Math.sin(o*.5)*.35,s.rotation.x=Math.sin(o*.7)*.08;for(let u of r)u.emissiveIntensity=.7+.5*Math.max(0,Math.sin(o*2))}}}}},KU=Object.keys(gu);var cM=1234567,it=()=>(cM=cM*16807%2147483647)/2147483647,Qi=n=>Math.sin(n)*.6+Math.sin(n*2.3+1.7)*.3+Math.sin(n*5.1+.4)*.1,xu=n=>{for(let e=n;e;e=e.parent)if(!e.visible)return!1;return!0},l3=(()=>{let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createImageData(64,64);for(let r=0;r<64;r++)for(let o=0;o<64;o++){let a=Math.hypot(o+.5-32,r+.5-32)/32,l=a>=1?0:Math.round(Math.pow(1-a,1.8)*5)/5;i.data.set([255,255,255,l*255],(r*64+o)*4)}t.putImageData(i,0,0);let s=new Kn(e);return s.magFilter=s.minFilter=mt,s})(),uM={candle:n=>.86+Qi(n*11)*.12+Qi(n*23)*.04,lamp:n=>.93+Qi(n*6)*.05-(Math.sin(n*.37)>.97?.25:0),brazier:n=>.82+Qi(n*5)*.16+Qi(n*13)*.08,magic:n=>.85+Math.sin(n*1.3)*.15,window:n=>.97+(Math.sin(n*.21)>.985?-.3*Math.abs(Math.sin(n*40)):0),steady:()=>1},hM=new Set(["candle","lamp","brazier","window"]),qg=[],$g=[];function Ct(n,e,t,i,{color:s=16758875,size:r=1.2,kind:o="candle",opacity:a=.55}={}){let l=new Ja({map:l3,color:s,transparent:!0,opacity:a,blending:ps,depthWrite:!1}),c=new Dc(l);return c.position.set(e,t,i),c.scale.setScalar(r),c.renderOrder=6,n.add(c),qg.push({s:c,kind:o,size:r,opacity:a,phase:it()*100}),c}function Lf(n,e="lamp"){return $g.push({L:n,kind:e,base:n.intensity,phase:it()*100}),n}var Nf=1400,lr=new Gt,Pf=new Float32Array(Nf*3),_u=new Float32Array(Nf*4),fM=new Float32Array(Nf);lr.setAttribute("position",new Ft(Pf,3));lr.setAttribute("color",new Ft(_u,4));lr.setAttribute("size",new Ft(fM,1));lr.setDrawRange(0,0);var c3=new jt({vertexShader:"attribute float size; attribute vec4 color; varying vec4 vC; void main(){ vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_PointSize = size; }",fragmentShader:"varying vec4 vC; void main(){ gl_FragColor = vec4(vC.rgb * vC.a * 1.6, vC.a); }",transparent:!0,depthWrite:!1,blending:ps}),Yg=new Ys(lr,c3);Yg.frustumCulled=!1;Yg.renderOrder=7;Le.add(Yg);var ar=[],zn=n=>new de(n).convertSRGBToLinear(),u3={ember(n,e,t){n.vx+=Qi(t*3+n.k)*e*.8,n.vz+=Qi(t*2.7+n.k*2)*e*.8,n.vy-=e*.15},firefly(n,e,t){n.x=n.ox+Math.sin(t*.6+n.k)*n.r,n.z=n.oz+Math.sin(t*.47+n.k*1.7)*n.r*.8,n.y=n.oy+Math.sin(t*1.1+n.k)*.25,n.blink=.5+.5*Math.sin(t*2.5+n.k*3)},petal(n,e,t){n.vx=Math.sin(t*1.7+n.k)*.35+n.wind,n.vz=Math.cos(t*1.3+n.k)*.2},mote(n,e,t){n.vx=Qi(t*.4+n.k)*.08,n.vz=Qi(t*.35+n.k*1.3)*.08},ash(n,e,t){n.vx=n.wind+Qi(t*1.5+n.k)*.4,n.vz=Qi(t*1.2+n.k)*.3},swirl(n,e,t){n.a+=e*n.w,n.h+=e*n.rise;let i=n.life/n.max,s=n.r*(n.inward?i:1);n.x=n.ox+Math.cos(n.a)*s*n.sx,n.z=n.oz+Math.sin(n.a)*s*n.sz,n.y=n.oy+n.h,n.vx=n.vy=n.vz=0},spark(n,e){n.vy-=e*3}};function Yr(n,e){ar.length>=Nf||ar.push({type:n,vx:0,vy:0,vz:0,k:it()*100,blink:1,sz:1,...e,max:e.life})}var Kg=[];function $o(n,e,t){let i={parent:n,rate:e,fn:t,acc:it()};return Kg.push(i),i}var Ms=(n,e,t,i,{rate:s=3,color:r=16758875,spread:o=.15,up:a=.6,life:l=1.6}={})=>$o(n,s,()=>Yr("ember",{x:e+(it()-.5)*o,y:t,z:i+(it()-.5)*o,vy:a*(.6+it()*.6),life:l*(.6+it()*.6),c0:zn(r),c1:zn(9321022),sz:it()<.3?2:1})),Df=(n,e,t,{n:i=10,area:s=[10,8],color:r=16769690,y:o=.9}={})=>{for(let a=0;a<i;a++)Yr("firefly",{parent:n,ox:e+(it()-.5)*s[0],oz:t+(it()-.5)*s[1],oy:o+it()*1.2,r:.6+it()*1.2,life:1e9,c0:zn(r),c1:zn(r),sz:2})},Of=(n,{rate:e=3,colors:t=[14256836,12868218,16175525],area:i=[24,18],wind:s=.25}={})=>$o(n,e,()=>{let r=t[Math.floor(it()*t.length)];Yr("petal",{x:(it()-.5)*i[0],y:4+it()*2,z:(it()-.5)*i[1]-1,vy:-.45-it()*.2,wind:s*(.5+it()),life:10,c0:zn(r),c1:zn(r),sz:it()<.4?2:1})}),kf=(n,{rate:e=4,color:t=16243632,area:i=[22,18],y:s=[.3,3],life:r=6}={})=>$o(n,e,()=>Yr("mote",{x:(it()-.5)*i[0],y:s[0]+it()*(s[1]-s[0]),z:(it()-.5)*i[1]-1,vy:.03,life:r,c0:zn(t),c1:zn(t),sz:1,fade:!0})),pM=(n,{rate:e=8,wind:t=1.4,colors:i=[10261416,16751164]}={})=>$o(n,e,()=>{let s=i[it()<.8?0:1];Yr("ash",{x:-14+it()*4,y:.5+it()*4,z:(it()-.5)*20-1,vy:-.05,wind:t*(.7+it()*.6),life:14,c0:zn(s),c1:zn(s),sz:it()<.3?2:1,fade:!0})}),es=(n,e,t,i,{rate:s=6,color:r=12165608,r:o=.8,rise:a=.5,w:l=2.5,life:c=2.2,sx:u=1,sz:h=1,inward:d=!1,color2:f}={})=>$o(n,s,()=>Yr("swirl",{ox:e,oy:t,oz:i,a:it()*Math.PI*2,h:0,r:o*(.7+it()*.5),rise:a*(.6+it()*.8),w:l*(it()<.5?1:1.15),sx:u,sz:h,inward:d,life:c,c0:zn(r),c1:zn(f??r),sz:it()<.35?2:1,x:e,y:t,z:i})),wn=(n,e,t,i,{n:s=6,color:r=16769690}={})=>{for(let o=0;o<s;o++){let a=it()*6.28;Yr("spark",{x:e,y:t,z:i,vx:Math.cos(a)*1.2,vy:1+it(),vz:Math.sin(a)*1.2,life:.5+it()*.4,c0:zn(r),c1:zn(14245934),sz:1})}},jg=(n,e,t,{color:i=16758875,color2:s=9321022,up:r=.5,life:o=.9}={})=>Yr("ember",{x:n+(it()-.5)*.12,y:e,z:t+(it()-.5)*.12,vy:r*(.5+it()),life:o*(.6+it()*.6),c0:zn(i),c1:zn(s),sz:1}),Zg=it,dM=0,Sl=0;function mM(n,e=0){let t=Math.min(.1,Math.max(0,n-dM));dM=n,Sl+=(e-Sl)*Math.min(1,t*7);for(let r of qg){if(!xu(r.s))continue;let o=uM[r.kind](n+r.phase),a=hM.has(r.kind);r.s.material.opacity=r.opacity*o*(a?1-Sl*.55:1+Sl*.3),r.s.scale.setScalar(r.size*(.94+(o-.9)*.6))}for(let r of $g)xu(r.L)&&(r.L.intensity=r.base*uM[r.kind](n+r.phase)*(hM.has(r.kind)?1-Sl*.55:1+Sl*.25));for(let r of Kg)if(xu(r.parent))for(r.acc+=r.rate*t;r.acc>=1;)r.acc-=1,r.fn();let i=0;for(let r=0;r<ar.length;r++){let o=ar[r];if(o.parent&&!xu(o.parent)){ar[i++]=o;continue}o.life-=t,!(o.life<=0)&&(u3[o.type](o,t,n),o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.y<.03&&(o.y=.03,o.vy=0),ar[i++]=o)}ar.length=i;let s=0;for(let r of ar){if(r.parent&&!xu(r.parent))continue;let o=r.life/r.max,a=r.fade?Math.min(1,Math.min(o,1-o)*4):Math.min(1,o*2.5);a*=r.blink,Pf[s*3]=r.x,Pf[s*3+1]=r.y,Pf[s*3+2]=r.z;let l=r.c0,c=r.c1,u=1-o;_u[s*4]=l.r+(c.r-l.r)*u,_u[s*4+1]=l.g+(c.g-l.g)*u,_u[s*4+2]=l.b+(c.b-l.b)*u,_u[s*4+3]=a,fM[s]=r.sz+1,s++}lr.setDrawRange(0,s),lr.attributes.position.needsUpdate=lr.attributes.color.needsUpdate=lr.attributes.size.needsUpdate=!0}var gM=()=>({particles:ar.length,glows:qg.length,lights:$g.length,emitters:Kg.length});var x={mode:Ab,state:"title",realm:0,realmVis:0,hp:R.player.maxHp,score:0,combo:0,comboTimer:0,best:0,pos:new ne(0,6.5),facing:new ne(0,-1),timeLeft:uu,elapsed:0,dashCd:0,dashRemaining:0,dashStart:new ne,dashEnd:new ne,dashHit:new Set,invuln:0,spawnClock:0,hitStop:0,shake:0,flash:0,hurt:0,ripple:-1,moving:0,step:0,banished:0,maxCombo:0,seed:0,dashId:0,notes:new Set,crossed:!1,touchCross:!1},Me={enemies:[],projectiles:[]},pi=new Set,si={x:0,y:0,active:!1,mag:1},xM=()=>x.state==="paused"||x.state==="tutorial"||x.state==="story"||x.state==="cutscene"||x.state==="relic"||x.state==="bag";var an={old_churchyard:vs},mi=n=>(an[n]||(an[n]=new Pe,an[n].name="set:"+n,Le.add(an[n])),an[n]),Jg=[],Ss=n=>{Jg.push(n)};function ws(n,e){let s=document.createElement("canvas");s.width=s.height=384;let r=s.getContext("2d"),o=n,a=()=>(o=o*16807%2147483647)/2147483647;e({g:r,N:384,px:12,cx:384/2,cy:384/2+12,rnd:a});let l=new Kn(s);return l.magFilter=l.minFilter=mt,l.colorSpace=Ut,l}var yu=(n,e)=>{let t=n*374761393+e*668265263|0;return t=(t^t>>13)*1274126177,((t^t>>16)>>>0)/4294967295},Gn=16758875,vu=16751164,bu=6287576,Yo=10189823,_M=12165608,wl=(n,e,t=()=>!0)=>n.traverse(i=>{i.isPointLight&&t(i)&&Lf(i,e)});function Es(n,e=32,t=-1){let i=new Ne(new Nt(e,e),new Ci({map:n,gradientMap:Xr}));return i.rotation.x=-Math.PI/2,i.position.z=t,i.receiveShadow=!0,i}function Mu(n,e,t,i,s,r,{skip:o,skipPost:a,scale:l=1}={}){let c=Math.hypot(s-t,r-i),u=Math.round(c/3.2),h=Math.atan2(-(r-i),s-t);for(let d=0;d<=u;d++){let f=d/u,p=t+(s-t)*f,v=i+(r-i)*f;if((!a||!a(p,v))&&Y("pillar",p,v,0,1,n),d<u){let g=p+(s-t)/u/2,m=v+(r-i)/u/2;(!o||!o(g,m))&&Y(e,g,m,h,c/u/3.2*l,n)}}}var Qg={};ai(Qg,{build:()=>h3,fx:()=>d3,light:()=>f3});function h3(){let n=mi("old_churchyard");Y("gate",0,9.6,0,1,n);for(let e of[-1,1])Y("statue_mourner",e*3.5,-10.5,e*-.25,1,n),Y("candles",e*2.75,-10.05,e*.6,1,n),Y("urn",e*3.7,10.7,0,1,n),Y("urn",e*10.7,-8.7,e*.4,.9,n);Y("wall_ruin",-12.75,-3.6,Math.PI/2,1,n),Y("wall_ruin",12.75,1.4,-Math.PI/2+.08,1,n),Y("wall_ruin",-8.1,-11.4,.05,1,n),Y("wall_ruin",8.4,-11.3,Math.PI-.1,1,n),Y("rubble",-12.8,-.6,.4,1,n),Y("rubble",12.8,4.3,2.2,1,n),Y("rubble",-6,-11.7,1.1,.9,n),Y("rubble",6.2,11.1,-.7,.9,n);for(let[e,t,i]of[[-8.7,-4.7,.3],[9.3,2.7,1.2],[-9.1,6.5,2],[7.7,-7.9,.8]])Y("candles",e,t,i,1,n)}function d3(){let n=an.old_churchyard,e=mi("old_churchyard");for(let[t,i]of[[-9.6,-7.4],[9.6,-7.4],[-9.6,7.6],[9.6,7.6],[-2.2,9.7],[2.2,9.7]])Ct(n,t,2.12,i,{color:Gn,size:2.2,kind:"lamp"}),Ms(n,t,2.3,i,{rate:.6,up:.4});Ct(n,0,2.9,-10.1,{color:Gn,size:4.5,kind:"window",opacity:.45});for(let[t,i]of[[-2.75,-10.05],[2.75,-10.05],[-8.7,-4.7],[9.3,2.7],[-9.1,6.5],[7.7,-7.9]])Ct(e,t,.6,i,{color:Gn,size:1.1,kind:"candle"}),Ms(e,t,.65,i,{rate:.5,up:.3,life:1});Df(n,0,-1,{n:14,area:[22,17],color:16765562,y:.6}),Of(n,{rate:1.2,colors:[14715452,12865594,12152136],wind:.35})}var f3={hemi:13219558,hemiI:1.45,moon:13220095,moonI:1.1};var tx={};ai(tx,{build:()=>m3,fx:()=>x3,light:()=>_3});var Di=(n,e,t)=>({kind:"wanderer",realm:n,pos:[e,t]}),yM=(n,e,t)=>({kind:"wisp",realm:n,pos:[e,t]}),Ko=Object.freeze({id:"old_churchyard",name:"The Old Churchyard",rounds:[{spawns:[Di(1,-.4,3.4),Di(1,.4,2.1),Di(1,-.4,.8)]},{spawns:[Di(0,-6,-4),Di(0,-6,-2.5),Di(0,-6,-1),Di(1,6,-3),Di(1,6,-1.5)]},{spawns:[Di(0,-5,-5),Di(0,5,-5),Di(1,-4,2),Di(1,4,2),yM(0,-7,-6),yM(1,7,-6)]}]});var De=(n,e,t)=>({kind:"wanderer",realm:n,pos:[e,t]}),Oi=(n,e,t)=>({kind:"wisp",realm:n,pos:[e,t]}),ts=(n,e,t)=>({kind:"moth",realm:n,pos:[e,t]}),cr=(n,e,t)=>({kind:"bloom",realm:n,pos:[e,t]}),ur=(n,e,t)=>({kind:"choir",realm:n,pos:[e,t]}),p3=[De(1,8,-1.2),De(1,8.4,0),De(1,8,1.2),De(0,-4.6,5),De(0,-4.6,-5),De(0,5.5,3.2),De(1,5.5,-3.2)],Su=[-6.6,6.6],Kr=(n,e,t,i)=>Array.from({length:n},(s,r)=>De(e,t,i+(r-(n-1)/2)*1.3)),Vn=[{id:"old_churchyard",kind:"rounds",relic:!0,start:[0,6.5],facing:[0,-1],exit:[0,-6.6],rounds:[...Ko.rounds.slice(0,2),{spawns:[...Ko.rounds[2].spawns,ts(0,0,-6),ts(1,0,-4.4)]},{spawns:[De(0,-6,-4),De(0,-6,-1.5),De(0,-6,1),De(1,6,-4),De(1,6,-1.5),De(1,6,1),Oi(0,-7,-6),Oi(1,7,-6),ts(0,0,-6.5),ts(1,-3,-6.5)]},{spawns:[De(0,-7,-5),De(0,7,-5),De(0,-7,3),De(0,7,3),De(1,-3.5,-6),De(1,3.5,-6),De(1,-3.5,4),De(1,3.5,4),Oi(0,0,-6.5),Oi(1,0,-4.5),Oi(0,-8,0),Oi(1,8,0),ts(0,-5,-6),ts(1,5,-6),ts(0,5,5)]}]},{id:"forgotten_gardens",kind:"rounds",relic:!0,portals:!0,portalsNS:Su,solids:[{x:0,z:0,r:1.25}],start:[-8.2,0],facing:[-1,0],exit:[0,-6.6],rounds:[{spawns:p3},{spawns:[...Kr(5,0,-5,0),...Kr(5,1,5,0),cr(1,0,-4.6)]},{spawns:[...Kr(5,0,-4,-1),...Kr(5,1,4,1),Oi(0,-2,5),Oi(1,2,-5),cr(0,-3.4,-4.8),cr(1,3.4,4.8)]},{spawns:[...Kr(4,0,-5,-1),...Kr(4,1,5,1),cr(0,3.4,-4.8),cr(1,-3.4,4.8),ts(0,-2,5),ts(1,2,-5),Oi(0,-2,-5),Oi(1,2,5)]},{spawns:[...Kr(5,0,-4,0),...Kr(5,1,4,0),cr(0,0,-4.6),cr(1,0,4.6),cr(0,-3.4,4.8),cr(1,3.4,-4.8),ts(0,-6,3),ts(1,6,-3),Oi(0,-2,5),Oi(1,2,-5)]}]},{id:"catacombs",kind:"rounds",relic:!0,walls:!0,start:[0,6.2],facing:[0,-1],exit:[0,-6.6],rounds:[{spawns:[De(1,0,-5.5),De(1,-1.2,-4.2),De(1,1.2,-4.2),De(0,-7,2),De(0,7,2)]},{spawns:[De(1,-7,-5),De(1,-7,0),De(1,7,-5),De(1,7,0),De(0,-7,4),De(0,7,4),De(0,0,5.5),De(0,0,-5.5),ur(1,0,-3)]},{spawns:[De(0,-7,5),De(0,-7,1),De(0,7,5),De(0,7,1),De(1,-7,-5),De(1,-7,-1),De(1,7,-5),De(1,7,-1),De(0,0,0),De(1,1.5,0),ur(1,0,-4.2),ur(0,0,3.4)]},{spawns:[De(1,-7,-5),De(1,-7,0),De(1,7,-5),De(1,7,0),De(0,-7,4),De(0,7,4),De(0,0,5.5),De(1,0,-5.5),ur(1,0,-3),ur(0,0,3.4)]},{spawns:[De(0,-7,5),De(0,-7,1),De(0,7,5),De(0,7,1),De(1,-7,-5),De(1,-7,-1),De(1,7,-5),De(1,7,-1),De(0,0,0),De(1,1.5,0),ur(1,0,-4.2),ur(0,0,3.4),ur(0,-7,-1),ur(1,7,1),De(0,-5,-6),De(1,5,6)]}]},{id:"last_ward",kind:"wards",relic:!0,start:[0,6.2],facing:[0,-1],exit:[0,-6.6]},{id:"hollow_grounds",kind:"souls",relic:!0,start:[0,5.5],facing:[0,-1],exit:[0,0]},{id:"bell_tower",kind:"boss",relic:!1,start:[0,5.8],facing:[0,-1],exit:[0,0]}];for(let n of Vn)Object.defineProperty(n,"name",{get:()=>oe.levels[n.id],enumerable:!0});var El=[{x:-4,z:-3.5,w:.6,h:4.8,realm:0},{x:-4,z:3.5,w:.6,h:4.8,realm:1},{x:4,z:-3.5,w:.6,h:4.8,realm:1},{x:4,z:3.5,w:.6,h:4.8,realm:0},{x:0,z:-2,w:3.6,h:.6,realm:1},{x:0,z:2,w:3.6,h:.6,realm:0}],hr=[[-4.5,-3.5],[4.5,-3.5],[-4.5,3.5],[4.5,3.5]];function m3(){let n=mi("forgotten_gardens");n.add(Es(g3()));let e=11.6,t=9.6,i=8,s=Su,r=c=>s.some(u=>Math.abs(c-u)<3.4),o={skip:(c,u)=>Math.abs(u)<3.3,skipPost:(c,u)=>Math.abs(u)<3.3};Mu(n,"balustrade",-e,-t,e,-t,{skip:c=>Math.abs(c)<2.6||r(c),skipPost:c=>r(c)}),Mu(n,"balustrade",-e,t,e,t,{skip:c=>Math.abs(c)<1.7||r(c),skipPost:c=>r(c)}),Mu(n,"balustrade",-e,-t,-e,t,o),Mu(n,"balustrade",e,-t,e,t,o),Y("portal_arch",-10.85,0,Math.PI/2,1,n),Y("portal_arch",10.85,0,-Math.PI/2,1,n);for(let c of[-1,1]){let u=new xt(10189823,9,6,1.6);u.position.set(c*10.2,1.6,0),n.add(u),n.add(ex(c*10.25,0,!1))}for(let c of s){Y("portal_arch",c,-i-.65,0,1,n),Y("portal_arch",c,i+.65,Math.PI,1,n).traverse(d=>{if(!d.isMesh)return;d.material=d.material.clone();let f=d.material.emissive&&d.material.emissive.getHex();d.material.transparent=!0,d.material.opacity=f?.35:.55,d.material.depthWrite=!1}),n.add(ex(c,-i,!0)),n.add(ex(c,i,!0));let h=new xt(10189823,8,6,1.6);h.position.set(c,1.6,-i+.3),n.add(h)}Y("conservatory",0,-13.1,0,.9,n);let a=new xt(Ce.amber,14,9,1.6);a.position.set(0,2.2,-10.4),n.add(a),Y("fountain",0,0,.4,1,n);let l=new xt(5234888,6,5,1.6);l.position.set(0,2.4,.6),n.add(l),Y("gate",0,t,0,1,n);for(let c of[-1,1]){for(let[u,h,d,f]of[[c*2.4,t+.2,5234888,1.1],[c*11,-8.6,9403647,1.3],[c*11,8.7,5234888,1.3],[c*12.7,-1*c,9403647,1.1]]){Y("glowbloom",u,h,u*.7,f,n);let p=new xt(d,11,7,1.5);p.position.set(u,1.5,h),n.add(p)}Y("weeping_angel",c*3.3,10.5,c*-.25,1,n),Y("bench",c*2.6,-10.9,c*-.5,.9,n),Y("urn",c*2.75,-9.95,0,.9,n),Y("flowerbed",c*1.6,-8.8,0,.7,n),Y("topiary",c*10.05,-4,0,.9,n),Y("topiary",c*10.05,4,0,.9,n),Y("hedge",c*12.9,-6.3,Math.PI/2,1,n),Y("hedge",c*12.9,6.3,Math.PI/2,1,n),Y("rosebush",c*12.8,-10.4,c,1,n),Y("rosebush",c*10.4,10.6,c*2,.9,n),Y("rosebush",c*13,8.8,c*.5,1,n)}Y("willow",-13.7,-9.4,.3,1,n),Y("willow",13.9,-8.9,2.1,.95,n),Y("rubble",-12.6,-7.6,.5,.8,n),n.visible=!1}var vM=[];function ex(n,e,t){let r=document.createElement("canvas");r.width=56,r.height=100;let o=r.getContext("2d"),a=o.createImageData(56,100);for(let u=0;u<100;u++)for(let h=0;h<56;h++){let d=(h+.5)/56*2-1,f=(u+.5)/100*2-1,p=Math.hypot(d,f);if(p>1)continue;let v=Math.atan2(f,d),g=(Math.sin(v*2+p*9)+1)/2,m=p>.86?3:g>.62?2:g>.3?1:0,y=[[60,40,120],[125,107,255],[185,161,232],[239,224,255]][m],w=(u*56+h)*4;a.data.set([...y,p>.86?230:150+m*30],w)}o.putImageData(a,0,0);let l=new Kn(r);l.magFilter=l.minFilter=mt,l.colorSpace=Ut;let c=new Ne(new Nt(2.6,5.6),new je({map:l,transparent:!0,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.set(n,.04,e),c.renderOrder=1,t&&(c.rotation.z=Math.PI/2),vM.push(c),c}Ss(n=>{for(let e of vM)e.parent?.visible&&(e.material.opacity=.8+.2*Math.sin(n*3))});var g3=()=>ws(23,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{let o=(u,h)=>[i+u*t,s+h*t];n.fillStyle="#3d5639",n.fillRect(0,0,e,e);for(let u=0;u<9e3;u++){n.fillStyle=["#44613f","#385035","#4b6a43","#3a5a3d","#52704a","#33492f"][Math.floor(r()*6)];let h=Math.floor(r()*e),d=Math.floor(r()*e);n.fillRect(h,d,1,2+Math.floor(r()*2))}let a=(u,h)=>Math.abs(h-.35*Math.sin(u*.45))<.75&&Math.abs(u)<15||Math.abs(u-.25*Math.sin(h*.6))<.65&&h>-10.2&&h<16||Su.some(d=>Math.abs(u-d-.3*Math.sin(h*.5))<.55&&Math.abs(h)<8.6);for(let u=0;u<e;u++)for(let h=0;h<e;h++){let d=(h-i)/t,f=(u-s)/t;a(d,f)&&(n.fillStyle=(h+u)%5?"#4a4336":"#433c31",n.fillRect(h,u,1,1))}for(let u=0;u<26e3;u++){let h=(r()-.5)*32,d=(r()-.5)*32-1;if(!a(h,d))continue;let[f,p]=o(h,d),v=2+Math.floor(r()*3),g=2+Math.floor(r()*2);n.fillStyle="#2f3a2e",n.fillRect(Math.round(f),Math.round(p)+1,v,g),n.fillStyle=["#7a7182","#8a8090","#6c6474","#9a90a0"][Math.floor(r()*4)],n.fillRect(Math.round(f),Math.round(p),v,g)}let l=2.3;for(let u=-l*t;u<=l*t;u++)for(let h=-l*t;h<=l*t;h++){let d=Math.hypot(h,u)/t;if(d>l)continue;let f=Math.atan2(u,h),p=Math.floor(d/.6),v=Math.floor((f/(2*Math.PI)+1)*(6+p*5)+p*.5),g=d/.6%1<.12||((f/(2*Math.PI)+1)*(6+p*5)+p*.5)%1<.08;n.fillStyle=g?"#3a3540":["#7a7182","#857b8c","#6f6778"][(v*7+p)%3],n.fillRect(Math.round(i+h),Math.round(s+u),1,1)}let c=["#c45a7a","#d98ac4","#efe0ff","#ffe29a","#b9a1e8","#f07f95"];for(let u=0;u<70;u++){let h=(r()-.5)*30,d=(r()-.5)*28-1,f=c[Math.floor(r()*c.length)],p=Math.max(Math.abs(h)/10,Math.abs(d+0)/8),v=6+Math.floor((.4+p)*16*r());for(let g=0;g<v;g++){let m=h+(r()-.5)*2.2,y=d+(r()-.5)*1.6;if(a(m,y)||Math.hypot(m,y)<l+.2)continue;let[w,b]=o(m,y);n.fillStyle=f,n.fillRect(Math.round(w),Math.round(b),2,2),n.fillStyle="#2c4029",n.fillRect(Math.round(w)+1,Math.round(b)+2,1,1)}}for(let u=0;u<160;u++)n.fillStyle=["#c45a7a","#d98ac4","#e0a8b8"][Math.floor(r()*3)],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),1,1)});function x3(){let n=an.forgotten_gardens;n.traverse(e=>{e.isPointLight&&(e.color.getHex()===5234888||e.color.getHex()===9403647)&&(Lf(e,"magic"),Ct(n,e.position.x,1.35,e.position.z,{color:e.color.getHex(),size:2.2,kind:"magic"}))});for(let[e,t,i,s]of[[-10.25,0,.35,1],[10.25,0,.35,1],...Su.flatMap(r=>[[r,-8,1,.35],[r,8,1,.35]])])es(n,e,.15,t,{rate:12,color:15720703,color2:8219647,r:1.9,rise:1.3,w:2.2,sx:i,sz:s,life:1.8});Ct(n,0,2.2,-10.6,{color:Gn,size:4.5,kind:"window",opacity:.4}),es(n,0,1,0,{rate:4,color:bu,r:.7,rise:.8,w:1.4,life:1.6}),Df(n,0,-1,{n:18,area:[22,17],color:10479784,y:.5}),Of(n,{rate:2.5,colors:[14256836,12868218,16175525,15720703],wind:.2})}var _3={hemi:12113616,hemiI:1.35,moon:12116223,moonI:1};var nx={};ai(nx,{build:()=>y3,fx:()=>b3,light:()=>M3});var Uf=[],bM=-1;Ss((n,e)=>{if(!(e===bM||!Uf.length)){bM=e;for(let t of Uf)for(let i of t.mats)i.transparent=!0,i.opacity=t.realm===e?1:.22,i.depthWrite=t.realm===e}});function y3(){let n=mi("catacombs");n.add(Es(v3()));let e=11.2,t=9;for(let i=-3;i<=3;i++){let s=i*3.2;i===0?Y("crypt_door",0,-t-.25,0,1,n):Y("ossuary_wall",s,-t-.1,0,1,n),i<3&&i!==-1&&i!==0&&Y("crypt_column",s+1.6,-t+.05,0,1,n)}Y("crypt_column",-11.2,-t+.05,0,1,n),Y("crypt_column",11.2,-t+.05,0,1,n);for(let i of[-1,1]){for(let s=0;s<6;s++){let r=-t+1.5+s*3;Y("ossuary_wall",i*(e+.15),r,-i*Math.PI/2,.94,n),s<5&&Y("crypt_column",i*e,r+1.5,0,.9,n)}Y("crypt_column",i*e,t,0,.9,n)}for(let i of[-9.6,-6.4,-3.2,3.2,6.4,9.6])Y("half_wall",i,t+.1,0,1,n);Y("entrance_stairs",0,t-.25,0,1,n);for(let i of[-1,1])Y("urn",i*2,t+.3,0,.9,n);for(let i of El){let s=i.h>i.w,r=s?i.h:i.w,o=s?Math.PI/2:0,a=new Pe;n.add(a);let l=i.realm?"spirit":"living";Y("barrier_"+l,i.x,i.z,o,1,a).scale.set((r-.2)/2.4,1,1);for(let h of[-1,1])Y("barrier_post_"+l,i.x+(s?0:h*r/2),i.z+(s?h*r/2:0),0,1,a);let u=[];a.traverse(h=>{h.isMesh&&(h.material=h.material.clone(),u.push(h.material))}),Uf.push({node:a,realm:i.realm,mats:u})}for(let i of[-1,1])Y("statue_mourner",i*3.1,-8.45,0,.95,n),Y("candles",i*2.5,-8,i,1,n),Y("sarcophagus",i*8.4,-8.35,Math.PI/2,1,n),Y("candles",i*6.9,-8.2,i*2,1,n),Y("ritual_banner",i*4.8,-8.75,0,1,n),Y("memorial_relief",i*7.9,-8.85,0,.9,n),Y("coffin_broken",i*9,8.3,i*1.3,1,n),Y("bone_pile",i*10.3,-3.4,i*.8,1,n),Y("bone_pile",i*10.3,4.6,i*2.1,.9,n),Y("candles",i*10.4,1,i*.3,1,n),Y("candles",i*10.2,-6.6,i*1.4,1,n),Y("candles",i*6.2,8.4,i*.7,1,n),Y("rubble",i*4.6,8.5,i,.8,n);for(let[i,s,r,o,a]of[[0,-7.6,Ce.amber,16,8],[-9.6,-7,Ce.amber,12,7],[9.6,-7,Ce.amber,12,7],[-9.6,6.6,Ce.amber,10,7],[9.6,6.6,Ce.amber,10,7],[0,2,10189823,6,8]]){let l=new xt(r,o,a,1.6);l.position.set(i,2,s),n.add(l)}n.visible=!1}var v3=()=>ws(41,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#2a2230",n.fillRect(0,0,e,e);for(let c=0;c<3e3;c++)n.fillStyle=["#2f2634","#261f2b","#33293a"][Math.floor(r()*3)],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),3,2);let o=["#5e4b44","#665046","#57463f","#6b5549","#52423d","#604d4a"],a=18,l=25;for(let c=0;c*l<e;c++){let u=-Math.floor(r()*a);for(;u<e;){let h=a+Math.floor(r()*3-1)*5,d=c*l,f=(u+h/2-i)/t,p=(d+l/2-s)/t;Math.abs(f)<=11.3&&Math.abs(p)<=9.2&&(n.fillStyle="#2c2329",n.fillRect(u,d,h,l),n.fillStyle=o[Math.floor(r()*o.length)],n.fillRect(u+1,d+1,h-2,l-2),n.fillStyle="rgba(255,230,190,0.07)",n.fillRect(u+1,d+1,h-2,1),r()<.35&&(n.fillStyle="rgba(30,20,30,0.35)",n.fillRect(u+2+Math.floor(r()*(h-8)),d+4+Math.floor(r()*12),2+Math.floor(r()*5),1))),u+=h}}n.strokeStyle="rgba(154,107,60,0.75)",n.lineWidth=2,n.beginPath(),n.arc(i,s,3*t,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(i,s,1.4*t,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(154,107,60,0.55)";for(let c=0;c<8;c++){let u=c*Math.PI/4,h=(c%2?2.2:3.6)*t;n.beginPath(),n.moveTo(i+Math.cos(u)*h,s+Math.sin(u)*h),n.lineTo(i+Math.cos(u+.18)*.5*t,s+Math.sin(u+.18)*.5*t),n.lineTo(i+Math.cos(u-.18)*.5*t,s+Math.sin(u-.18)*.5*t),n.fill()}for(let c=0;c<900;c++)n.fillStyle=["rgba(232,220,192,0.18)","rgba(20,14,22,0.25)"][c%2],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),1,1)});function b3(){let n=an.catacombs;wl(n,"candle",e=>e.color.getHex()!==10189823);for(let e of Uf)e.node.children.forEach(t=>{if(!t.name&&t.position.y===0&&e.node.children.indexOf(t)>0){let i=Ct(e.node,t.position.x,1.82,t.position.z,{color:e.realm?Yo:vu,size:1.3,kind:e.realm?"magic":"brazier"});e.mats.push(i.material)}});for(let[e,t]of[[-2.5,-8],[2.5,-8],[-6.9,-8.2],[6.9,-8.2],[-10.4,1],[10.4,1],[-10.2,-6.6],[10.2,-6.6],[-6.2,8.4],[6.2,8.4]])Ct(n,e,.6,t,{color:Gn,size:1.1,kind:"candle"}),Ms(n,e,.65,t,{rate:.4,up:.3,life:.9});Ct(n,0,1.55,-8.6,{color:vu,size:2.4,kind:"brazier",opacity:.5}),kf(n,{rate:5,color:16243632,area:[20,16],y:[.4,3.2],life:7})}var M3={hemi:13150368,hemiI:1.05,moon:16763040,moonI:.55};var ix={};ai(ix,{build:()=>S3,fx:()=>E3,light:()=>T3,setWardState:()=>jo});var Ff=[];function jo(n,e){let t=Ff[n];if(t){for(let i in t.states)t.states[i].visible=i===e;t.crystal.visible=e!=="broken",t.light.intensity=e==="intact"?10:e==="damaged"?5:0,t.light.color.set(e==="intact"?Ce.amber:14245934)}}Ss(n=>{for(let e of Ff)e.crystal.parent?.parent?.visible&&e.crystal.visible&&(e.crystal.rotation.y=n*1.2+e.i,e.crystal.position.y=e.cy+Math.sin(n*2+e.i)*.08)});function S3(){let n=mi("last_ward");n.add(Es(w3()));let e=11.3,t=9.4,i={[-3]:"stained_glass",[-2]:"spawn_alcove",[-1]:"stained_glass",1:"stained_glass",2:"spawn_alcove",3:"stained_glass"};for(let o=-3;o<=3;o++)if(o===0){Y("marble_wall",0,-t-1.6,0,1,n);for(let a of[-1,1])Y("marble_wall",a*1.6,-t-.3,-a*Math.PI/2,.45,n)}else Y(i[o],o*3.2,-t-.1,0,1,n);for(let o of[-1,1])for(let a=0;a<6;a++)Y("marble_wall",o*(e+.15),-t+1.55+a*3.1,-o*Math.PI/2,.97,n);let s=t+.2;for(let o=0;o<=7;o++){let a=-e+o*(2*e/7);if(Y("marble_post",a,s,0,1,n),o<7){let l=a+e/7;Math.abs(l)>1.7&&Y("marble_rail",l,s,0,2*e/7/3.2,n)}}Y("marble_stairs",0,s-.3,0,1,n),Y("grand_sarcophagus",0,-9.25,0,1,n),hr.forEach(([o,a],l)=>{let c={intact:Y("ward_pillar",o,a,0,1,n),damaged:Y("ward_pillar_damaged",o,a,l,1,n),broken:Y("ward_pillar_broken",o,a,l*2,1,n)},u=Y("ward_crystal",o,a,0,1.25,n),h=2;u.position.y=h;let d=new xt(Ce.amber,10,6,1.6);d.position.set(o,1.6,a),n.add(d),Ff.push({i:l,states:c,crystal:u,light:d,cy:h}),jo(l,"intact")});for(let o of[-1,1]){Y("statue_mourner",o*2.75,-9.9,0,.95,n),Y("candelabrum",o*2.4,-7.75,0,1,n),Y("statue_mourner",o*10.2,-8.5,-o*.5,.95,n);for(let l of[-4.6,1.6,6.4])Y("candelabrum",o*10.45,l,o*Math.PI/2,1,n);for(let l of[-1.5,4])Y("ritual_banner",o*10.75,l,-o*Math.PI/2,1,n);Y("urn",o*2.3,s+.15,0,.9,n),Y("candles",o*9.5,8.6,o,1,n),Y("candles",o*5.8,-8.4,o*2,1,n);let a=new xt(10189823,7,7,1.6);a.position.set(o*6.4,2.6,-8.2),n.add(a)}let r=new xt(Ce.amber,6,7,1.6);r.position.set(0,2.4,-7.4),n.add(r),n.visible=!1}var w3=()=>ws(57,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#2a2230",n.fillRect(0,0,e,e);let o=14;for(let l=0;l<e;l++)for(let c=0;c<e;c++){let u=(c-i)/t,h=(l-s)/t;if(Math.abs(u)>11.4||Math.abs(h)>9.6)continue;let d=Math.floor((c+l*1.4)/o),f=Math.floor((c-l*1.4)/o),p=d+f&1,v=(c+l*1.4)%o<1||(c-l*1.4+4e3)%o<1;n.fillStyle=v?"#54485f":p?"#7f748c":"#6c617a",n.fillRect(c,l,1,1)}for(let l=0;l<1400;l++)n.fillStyle=["rgba(255,255,255,0.08)","rgba(20,10,30,0.12)"][l%2],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),2,1);let a=Math.hypot(4.5,3.5)*t;n.strokeStyle="#c9a046",n.lineWidth=2;for(let l of[a,2*t])n.beginPath(),n.ellipse(i,s,l,l,0,0,Math.PI*2),n.stroke();n.lineWidth=1;for(let[l,c]of[[4.5,3.5],[-4.5,3.5],[4.5,-3.5],[-4.5,-3.5]])n.beginPath(),n.moveTo(i+l*.35*t,s+c*.35*t),n.lineTo(i+l*t,s+c*t),n.stroke(),n.fillStyle="#c9a046",n.save(),n.translate(i+l*t,s+c*t),n.rotate(Math.PI/4),n.fillRect(-9,-9,18,18),n.restore(),n.fillStyle="#4a3f55",n.save(),n.translate(i+l*t,s+c*t),n.rotate(Math.PI/4),n.fillRect(-7,-7,14,14),n.restore();for(let l=0;l<4;l++){let c=l*Math.PI/2+Math.PI/4;n.beginPath(),n.moveTo(i+Math.cos(c)*.6*t,s+Math.sin(c)*.6*t),n.lineTo(i+Math.cos(c)*1.8*t,s+Math.sin(c)*1.8*t),n.stroke()}for(let l=0;l<220;l++){let c=(r()-.5)*22.4,u=(r()<.5?-1:1)*(7.6+r()*1.8);n.fillStyle=["#c45a7a","#d98ac4","#f7dbb0"][Math.floor(r()*3)],n.fillRect(Math.round(i+c*t),Math.round(s+u*t),2,1)}});function E3(){let n=an.last_ward;for(let e of Ff){let t=Ct(e.crystal,0,.35,0,{color:Yo,size:1.3,kind:"magic"});e.glow=t;let[i,s]=hr[e.i];es(e.crystal,i,1.75,s,{rate:3,color:_M,color2:16769690,r:.45,rise:.5,w:3,life:1.3}),Ct(e.states.intact,0,.95,0,{color:Gn,size:1.6,kind:"candle",opacity:.45})}for(let e of[-1,1]){for(let t of[-4.6,1.6,6.4])Ct(n,e*10.45,1.75,t,{color:Gn,size:1.2,kind:"candle"});Ct(n,e*2.4,1.75,-7.75,{color:Gn,size:1.2,kind:"candle"});for(let t of[3.2,9.6])Ct(n,e*t,2.2,-9,{color:e*t>5?12868218:8219647,size:2.6,kind:"window",opacity:.35})}kf(n,{rate:4,color:14274528,area:[20,16],y:[.6,3.5],life:8})}var T3={hemi:12562672,hemiI:1.3,moon:13680895,moonI:.9};var sx={};ai(sx,{build:()=>A3,fx:()=>C3,light:()=>I3,shrineParts:()=>Bf});var MM=[],SM=[];Ss(n=>{for(let e of MM)e.parent?.visible&&(e.scale.set(1+Math.sin(n*7)*.06,1+Math.sin(n*5.3)*.12,1+Math.cos(n*6.1)*.06),e.rotation.y=n*.8);for(let e of SM)e.node.parent?.visible&&(e.node.position.y=e.y+Math.sin(n*.7+e.p)*.2)});var Bf=[];function A3(){let n=mi("hollow_grounds");n.add(Es(R3()));let e=Y("soul_shrine",0,0,Math.PI/8,1,n),t=Y("spirit_vessel",0,0,0,1,n);t.position.y=.22;let i=Y("soul_flame",0,0,0,1.1,n);i.position.y=.95,MM.push(i);let s=new xt(6287576,16,8,1.5);s.position.set(0,1.6,0),n.add(s),Bf.push(e,t,i,s);for(let[r,o,a]of[[-9.4,-9.5,0],[-3.5,-9.9,.05],[3.8,-9.7,-.05],[-11.9,-4,Math.PI/2],[-11.9,4.4,Math.PI/2+.1],[11.9,-1.5,Math.PI/2],[11.9,5.6,Math.PI/2-.1],[-7,9.6,.05],[7.4,9.5,-.04]])Y("wall_ruin",r,o,a,1,n);for(let[r,o,a]of[[-5.6,9.7,0],[4.6,9.8,.1],[11.8,2.2,Math.PI/2],[-11.8,.4,Math.PI/2]])Y("fence",r,o,a,.95,n);Y("ruined_gate",0,9.7,0,1,n),Y("dead_tree_big",-8.2,-11.2,.6,1,n),Y("collapsed_tomb",9.4,-10.1,-.3,1,n);for(let r of[-1,1])Y("obelisk",r*1+r*.6,-10.2,r*.2,1,n);for(let[r,o,a]of[[-13.6,7.6,1.2],[13.8,-7.6,2.7],[13.5,8.6,.4],[-14,-2.2,2]])Y("dead_tree_small",r,o,a,1,n);for(let[r,o,a]of[[-9.6,8.5,.2],[9.3,8.4,-.3],[-10.2,-7.9,Math.PI/2]])Y("open_grave",r,o,a,.9,n);for(let[r,o,a]of[[-6.2,-8.9,.2],[6.6,-8.8,-.3],[-10.6,2.6,1.4],[10.6,-4.8,-1.3],[10.8,3.6,-1.6],[-4.2,8.9,.1],[3,9,-.2],[-10.7,-1.6,1.7]])Y("gravestone_cracked",r,o,a,1,n);for(let[r,o]of[[-7.8,-8.3],[8,7.9],[-10.9,6],[10.7,-7],[5.6,-9.4]])Y("spirit_bramble",r,o,r,1,n);for(let[r,o,a]of[[-12.6,-6.8,.4],[12.7,.6,1.9],[-2,10.4,2.6],[2.6,-9,.9]])Y("rubble",r,o,a,.9,n);for(let[r,o,a,l]of[[-13.2,-9.4,3.2,.9],[14.2,-4.6,2.6,.7],[13.8,5,3.6,.6],[-14.4,3.2,2.2,.55]]){let c=Y("floating_rock",r,o,r*.3,l,n);c.position.y=a,SM.push({node:c,y:a,p:r})}for(let r of[-1,1])for(let o of[-7.6,7.8]){Y("lamp",r*9.8,o,0,1,n);let a=new xt(Ce.amber,10,6.5,1.6);a.position.set(r*9.8,2.1,o),n.add(a)}for(let[r,o]of[[-9,-8.5],[9,8]]){let a=new xt(10189823,5,5,1.6);a.position.set(r,1,o),n.add(a)}n.visible=!1}var R3=()=>ws(71,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#4e4044",n.fillRect(0,0,e,e);for(let a=0;a<6e3;a++)n.fillStyle=["#544548","#483b40","#5a4a44","#443840","#57494d"][Math.floor(r()*5)],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),2+Math.floor(r()*3),2);n.fillStyle="#2e252b";for(let a=0;a<160;a++){let l=r()*e,c=r()*e,u=r()*6.28;for(let h=0;h<10;h++)n.fillRect(Math.round(l),Math.round(c),1,1),u+=(r()-.5)*1.2,l+=Math.cos(u)*2,c+=Math.sin(u)*2}let o=["#6e6270","#665a69","#746878","#5f5462"];for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=(l-i)/t,u=(a-s)/t,h=Math.hypot(c,u);if(h<2.1||h>5.6)continue;let d=Math.floor((h-2.1)/.9),f=(h-2.1)/.9%1,p=Math.round(2*Math.PI*(2.55+d*.9)/1),v=((Math.atan2(u,c)/(2*Math.PI)+1)*p+d*.5)%p,g=Math.floor(v),m=yu(d,g);if(m<d*.2-.05)continue;let y=f<.08||v%1<.07*(2.55+d*.9)/2.5;n.fillStyle=y?"#2f262c":o[Math.floor(m*4)],n.fillRect(l,a,1,1)}for(let a=0;a<9;a++){let l=a/9*Math.PI*2+r()*.4,c=5.2+r(),u=i+Math.cos(l)*c*t,h=s+Math.sin(l)*c*t;for(let d=0;d<30;d++)if(n.fillStyle="#5a3f86",n.fillRect(Math.round(u)-1,Math.round(h),3,1),n.fillStyle="#9b7bff",n.fillRect(Math.round(u),Math.round(h),1,1),l+=(r()-.5)*.6,u+=Math.cos(l)*2.2,h+=Math.sin(l)*2.2,r()<.08){let f=u,p=h,v=l+(r()<.5?.9:-.9);for(let g=0;g<6;g++)n.fillStyle="#7d6bff",n.fillRect(Math.round(f),Math.round(p),1,1),f+=Math.cos(v)*2,p+=Math.sin(v)*2}}for(let a=0;a<700;a++){let l=Math.floor(r()*e),c=Math.floor(r()*e);Math.hypot(l-i,c-s)<6.5*t||(n.fillStyle=["#7a6a4a","#6a5c44","#5c6a45"][Math.floor(r()*3)],n.fillRect(l,c,1,2),n.fillRect(l+1,c-1,1,2),n.fillRect(l-1,c,1,1))}for(let a=0;a<70;a++){let l=r()*e,c=r()*e;if(!(Math.hypot(l-i,c-s)<5*t))for(let u=0;u<22;u++)n.fillStyle=["#a8344a","#c4503a","#8e3a3e"][Math.floor(r()*3)],n.fillRect(Math.round(l+(r()-.5)*22),Math.round(c+(r()-.5)*16),2,1)}});function C3(){let n=an.hollow_grounds;wl(n,"lamp",e=>e.color.getHex()===Ce.amber);for(let[e,t]of[[-9.8,-7.6],[9.8,-7.6],[-9.8,7.8],[9.8,7.8]])Ct(n,e,2.12,t,{color:Gn,size:2,kind:"lamp"}),Ms(n,e,2.3,t,{rate:.6});Ct(n,0,1.3,0,{color:bu,size:3.2,kind:"magic",opacity:.5}),es(n,0,.3,0,{rate:10,color:bu,color2:15720703,r:1.7,rise:1.1,w:2,life:2,inward:!0});for(let e=0;e<9;e++){let t=e/9*Math.PI*2;Ms(n,Math.cos(t)*6,.05,Math.sin(t)*6,{rate:.5,color:Yo,spread:1.6,up:.35,life:2.4})}for(let[e,t]of[[-7.8,-8.3],[8,7.9],[-10.9,6],[10.7,-7],[5.6,-9.4]])Ct(n,e,.7,t,{color:Yo,size:1.4,kind:"magic",opacity:.4})}var I3={hemi:13149886,hemiI:1.25,moon:14196928,moonI:.95};var ox={};ai(ox,{bellKick:()=>Eu,bellTowerDecoys:()=>Tl,bellTowerWarden:()=>jr,build:()=>P3,fx:()=>N3,light:()=>D3});var Zo=null,ns=null,wu=0,rx=[];function Eu(){wu=1}var jr=()=>ns,Tl=()=>rx;Ss(n=>{Zo&&Zo.parent?.parent?.visible&&(wu=Math.max(0,wu-.012),Zo.rotation.x=Math.sin(n*(.9+wu*4))*(.05+wu*.3)),ns&&ns.root.visible&&ns.root.parent?.visible&&ns.tick(n);for(let e of rx)e.root.visible&&e.root.parent?.visible&&e.tick(n+1.7)});function P3(){let n=mi("bell_tower");n.add(Es(L3()));let e=[[-9,-9.6],[9,-9.6],[11.6,-7.2],[11.6,7.2],[9,9.6],[-9,9.6],[-11.6,7.2],[-11.6,-7.2]];for(let[l,c]of[[-7.4,"tower_window"],[-4.4,"broken_clock"],[4.4,"tower_window"],[7.4,"tower_window"]])Y(c,l,-9.9,0,.94,n);for(let l of[-1,1])Y("tower_window",l*2.95,-11.3,-l*Math.PI/2,.85,n);Y("tower_window",0,-12.7,0,1,n);let t=Y("bell_frame",0,-10.5,0,.92,n),i=new Pe;i.position.set(0,4.45,-10.5),n.add(i),Zo=new Pe,i.add(Zo);let s=Y("great_bell",0,0,0,.92,Zo);s.position.y=-3.1;let r=Y("bell_clapper",0,0,0,.92,Zo);r.position.y=-3;for(let l=1;l<e.length;l++){let[c,u]=e[l],[h,d]=e[(l+1)%e.length],f=Math.hypot(h-c,d-u),p=Math.max(1,Math.round(f/3.2)),v=Math.atan2(-(d-u),h-c);for(let g=0;g<p;g++){let m=(g+.5)/p,y=c+(h-c)*m,w=u+(d-u)*m;Math.abs(w-9.6)<.1&&Math.abs(y)<1.8||Y((l+g)%4===2?"parapet_broken":"parapet",y,w,v,f/p/3.2,n)}}for(let[l,c,u]of[[-11.6,7.2,.6],[11.6,7.2,-.6],[-1.9,9.7,0],[1.9,9.7,0],[-11.6,-7.2,2.4],[11.6,-7.2,-2.4]])Y("gargoyle",l,c,u,.9,n);for(let l of[-1,1])Y("weeping_angel",l*3.7,-9.2,l*-.3,1,n),Y("ritual_banner",l*5.9,-9.25,0,1.1,n),Y("candles",l*2.4,-8.6,l,1,n),Y("candles",l*9.4,-8.3,l*2,1,n),Y("bell_gear",l*10.2,3,l,1,n),Y("rubble",l*7.2,9,l*.8,.9,n);for(let[l,c]of[[-10.4,-7.8],[10.4,-7.8],[-10.4,7.8],[10.4,7.8]]){Y("signal_brazier",l,c,0,1,n);let u=new xt(16751164,12,7.5,1.6);u.position.set(l,2.2,c),n.add(u)}let o=new xt(Ce.amber,10,8,1.6);o.position.set(0,2.6,-7.9),n.add(o),ns=Xg(l=>Mt[l].clone(!0)),n.add(ns.root);for(let l=0;l<2;l++){let c=Xg(u=>Mt[u].clone(!0),{decoy:!0});n.add(c.root),rx.push(c)}let a=new xt(10189823,8,7,1.6);a.position.set(0,3,.5),ns.root.add(a),n.visible=!1}var L3=()=>ws(89,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#1b1628",n.fillRect(0,0,e,e);for(let c=0;c<260;c++)n.fillStyle=["#2a2238","#231d33"][c%2],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),2,3);let o=(c,u)=>Math.abs(c)<=11.7&&Math.abs(u)<=9.7&&Math.abs(c)+Math.abs(u)<=18.9,a=["#5f5868","#58516a","#666070","#524b5c"],l=["#6a6276","#635b70","#70687c"];for(let c=0;c<e;c++)for(let u=0;u<e;u++){let h=(u-i)/t,d=(c-s)/t;if(!o(h,d))continue;let f=Math.hypot(h,d),p;if(f<7.4){let v=Math.floor(f/.95),g=Math.max(6,Math.round(2*Math.PI*(v+.5)*.95/1)),m=((Math.atan2(d,h)/(2*Math.PI)+1)*g+v*.5)%g;p=f/.95%1<.08||m%1<.06?"#3a3346":l[Math.floor(yu(v,Math.floor(m))*3)]}else{let v=Math.floor((u+3)/16),g=Math.floor(c/22);p=(u+3)%16<1||c%22<1?"#3a3346":a[Math.floor(yu(v,g)*4)]}n.fillStyle=p,n.fillRect(u,c,1,1)}n.strokeStyle="rgba(201,160,70,0.55)",n.lineWidth=2;for(let c of[7.3,6.4,2.2])n.beginPath(),n.arc(i,s,c*t,0,Math.PI*2),n.stroke();n.fillStyle="rgba(201,160,70,0.35)";for(let c=0;c<8;c++){let u=c*Math.PI/4,h=(c%2?4:6.2)*t;n.beginPath(),n.moveTo(i+Math.cos(u)*h,s+Math.sin(u)*h),n.lineTo(i+Math.cos(u+.22)*1.2*t,s+Math.sin(u+.22)*1.2*t),n.lineTo(i+Math.cos(u-.22)*1.2*t,s+Math.sin(u-.22)*1.2*t),n.fill()}n.fillStyle="rgba(201,160,70,0.6)";for(let c=0;c<24;c++){let u=c/24*Math.PI*2;n.fillRect(Math.round(i+Math.cos(u)*6.85*t)-1,Math.round(s+Math.sin(u)*6.85*t)-1,3,3)}for(let c=0;c<120;c++){let u=Math.floor(r()*e),h=Math.floor(r()*e),d=(u-i)/t,f=(h-s)/t;!o(d,f)||Math.hypot(d,f)<7.6||(n.fillStyle=r()<.5?"#a8344a":"#2c2536",n.fillRect(u,h,2,1))}});function N3(){let n=an.bell_tower;wl(n,"brazier",e=>e.color.getHex()===16751164);for(let[e,t]of[[-10.4,-7.8],[10.4,-7.8],[-10.4,7.8],[10.4,7.8]])Ct(n,e,1.7,t,{color:vu,size:2.6,kind:"brazier"}),Ms(n,e,1.8,t,{rate:9,color:16765562,spread:.4,up:1.4,life:2.4});if(pM(n,{rate:14,wind:1.3}),ns){es(ns.rig,0,.6,0,{rate:8,color:9071320,color2:8250367,r:1.9,rise:1.6,w:1.6,life:2.4});for(let e of ns.sides)Ct(e.pivot,0,-.7,0,{color:16758875,size:1.6,kind:"candle",opacity:.6})}}var D3={hemi:11056368,hemiI:1.3,moon:14213375,moonI:1.6};var ax={old_churchyard:Qg,forgotten_gardens:tx,catacombs:nx,last_ward:ix,hollow_grounds:sx,bell_tower:ox};function wM(n,e=0){mM(n,e);for(let t of EM)t.tick(n);for(let t of Jg)t(n,e)}var EM=[];function TM(n,e,t,i=0){let s=gu[n].build(r=>Mt[r].clone(!0),i);return s.root.position.set(e,0,t),Le.add(s.root),EM.push(s),s}function O3(){Ct(Zt.body,.42,.3,.14,{color:Gn,size:1.4,kind:"lamp",opacity:.6});let n=new L;$o(Zt.player,8,()=>{x.state!=="playing"&&x.state!=="tutorial"||(Zt.lantern.getWorldPosition(n),x.realm?Zg()<.6&&jg(n.x,n.y+.1,n.z,{color:14272767,color2:8219647,up:.6,life:1.1}):(x.moving>.3||Zg()<.15)&&jg(n.x,n.y+.15,n.z,{up:.4}))})}function AM(){for(let n of Object.values(ax))n.build();for(let n of Object.values(ax))n.fx();O3()}var lx=Object.fromEntries(Object.entries(ax).map(([n,e])=>[n,e.light])),Al={...lx.old_churchyard},Hf=0;function dr(n){Hf++;for(let e in an)an[e].visible=e===n;Object.assign(Al,lx[n]||lx.old_churchyard)}var N={on:!1,index:0,relics:[],phase:"play",entry:null,level:null,t:0,pending:null,armed:!1,holding:!1,wards:[],wave:0,waveN:0,queued:0,wait:0,spawned:0,souls:{carried:0,banked:0,orbs:[],lock:0},boss:null,attacks:[],props:null,gears:[],gearCd:0},ri=()=>Vn[N.index],Rl=n=>(n==null||x.realm===n)&&x.invuln<=0&&x.dashRemaining<=0;var k3=new de(16758875),U3=new de(8250367),zf=n=>n?U3:k3,cx=new Nt(1,1);function ux(){return new jt({uniforms:{color:{value:new de},alpha:{value:1},r:{value:1},w:{value:.8},fill:{value:0},size:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 color; uniform float alpha, r, w, fill, size; varying vec2 vUv;
      void main(){ float d = length(vUv - 0.5) * size;                           // world-space distance from the centre
        float band = step(r - w * 0.5, d) * step(d, r + w * 0.5);             // the hit band
        float disc = step(d, r * fill) * 0.35;                                // charging fill
        float edge = step(r - 0.08, d) * step(d, r + 0.08) * 0.6;             // thin outline
        float a = max(band, max(disc, edge)) * alpha; if (a < 0.01) discard;
        gl_FragColor = vec4(color * (1.0 + band * 0.6), a); }`,transparent:!0,depthWrite:!1,blending:ps})}function Gf(n){let e=[];return{list:e,get(t){for(;e.length<=t;){let i=new Ne(cx,ux());i.rotation.x=-Math.PI/2,i.position.y=n,i.renderOrder=3,Le.add(i),e.push(i)}return e[t]},hideFrom(t){for(let i=t;i<e.length;i++)e[i].visible=!1}}}var RM=new de(10474751),hx=Gf(.07);function CM(n){let e=R.spirits.bell,t=(e.waveMax+1)*2,i=0;for(let s of Me.enemies){if(s.kind!=="bell"||s.spawn>0)continue;let r=s.realm===x.realm;if(s.pulse){let o=hx.get(i++),a=o.material.uniforms;o.visible=!0,o.scale.set(t,t,1),o.position.set(s.pulse.x,.07,s.pulse.z),a.size.value=t,a.color.value.copy(RM),a.r.value=s.pulse.r,a.w.value=e.band*2,a.fill.value=0,a.alpha.value=(r?.85:.2)*(1-Math.pow(s.pulse.r/e.waveMax,3))}if(s.charge>0){let o=hx.get(i++),a=o.material.uniforms;o.visible=!0,o.scale.set(t,t,1),o.position.set(s.pos.x,.07,s.pos.y),a.size.value=t,a.color.value.copy(RM),a.r.value=e.waveMax,a.w.value=.06,a.fill.value=s.charge*.25,a.alpha.value=(r?.7:.15)*(.5+.5*Math.abs(Math.sin(n*14)))}}hx.hideFrom(i)}var IM=.35,en=null,Jo=n=>{en=n},PM=()=>en,Cl=()=>R.arena.x,Il=()=>R.arena.z,dx=()=>R.arena.playerPad;function B3(n){return Math.abs(n)<=R.campaign.portalAperture}function LM(n,e=dx()){return n.x=Je.clamp(n.x,-Cl()+e,Cl()-e),n.y=Je.clamp(n.y,-Il()+e,Il()-e),n}function H3(n){return en?.walls?El.filter(e=>e.realm===n):[]}var z3=()=>en?.solids||[];function Jt(n,e,t=IM){for(let i of H3(e)){let s=i.w/2+t,r=i.h/2+t;if(Math.abs(n.x-i.x)<s&&Math.abs(n.y-i.z)<r)return i}for(let i of z3())if(Math.hypot(n.x-i.x,n.y-i.z)<i.r+t)return i;return null}function NM(n,e,t=IM){let i=Jt(n,e,t);if(!i)return n;if(i.r!==void 0){let u=n.x-i.x,h=n.y-i.z,d=Math.hypot(u,h)||1,f=(i.r+t+1e-4)/d;return n.x=i.x+(d>1e-6?u:1)*f,n.y=i.z+(d>1e-6?h:0)*f,n}let s=i.w/2+t,r=i.h/2+t,o=n.x-i.x,a=n.y-i.z,l=s-Math.abs(o),c=r-Math.abs(a);return l<c?n.x+=Math.sign(o||1)*l:n.y+=Math.sign(a||1)*c,n}function G3(n,e,t){if(!en?.walls&&!en?.solids||!Jt(e,t))return e;let i=new ne(e.x,n.y),s=new ne(n.x,e.y);return Jt(i,t)?Jt(s,t)?n.clone():s:i}function V3(){let n=[];if(en?.portals)for(let e of[-Cl(),Cl()])n.push({axis:"x",v:e,open:t=>B3(t)});if(en?.portalsNS)for(let e of[-Il(),Il()])n.push({axis:"y",v:e,open:t=>en.portalsNS.some(i=>Math.abs(t-i)<=R.campaign.portalAperture)});return n}function W3(n,e){let t=null;for(let i of V3()){let s=i.axis==="x"?"y":"x",r=n[i.axis],o=e[i.axis],a=o-r;if(Math.abs(a)<1e-8||!(r>i.v&&o<=i.v||r<i.v&&o>=i.v||r===i.v&&Math.sign(a)===Math.sign(i.v)))continue;let l=(i.v-r)/a;if(l<0||l>1||t&&l>=t.t)continue;let c=n[s]+(e[s]-n[s])*l;if(!i.open(c))continue;let u=new ne,h=new ne,d=new ne;u[i.axis]=i.v,u[s]=c,h[i.axis]=-i.v,h[s]=c,d[i.axis]=-i.v+(o-i.v),d[s]=c+(e[s]-c),t={t:l,at:u,out:h,rest:d}}return t}var fx=!1;function X3(n,e,t){if(!en?.walls&&!en?.solids||!Jt(e,t))return e;fx=!0;let i=NM(e.clone(),t);if(!Jt(i,t))return i;for(let s=.95;s>0;s-=.05){let r=n.clone().lerp(e,s);if(!Jt(r,t))return r}return n.clone()}function Qo(n,e,t,i=!1){let s=[],r=n.clone(),o=e.clone();for(let a=0;a<3;a++){let l=W3(r,o);if(!l)break;s.push([r.clone(),l.at.clone()]),r=l.out.clone(),o=l.rest.clone()}if(o=i?X3(r,o,t):G3(r,o,t),!en?.portals&&!en?.portalsNS)LM(o);else{let a=en.portals?0:dx(),l=en.portalsNS?0:dx();o.x=Je.clamp(o.x,-Cl()+a,Cl()-a),o.y=Je.clamp(o.y,-Il()+l,Il()-l)}return(en?.walls||en?.solids)&&NM(o,t),s.push([r.clone(),o.clone()]),{pos:o,segs:s}}function Vf(n,e,t,i){let s=n.clone().addScaledVector(e,t);fx=!1;let r=Qo(n,s,i,!0);return r.adjusted=fx,r}function DM(n,e){let t=n.map(([r,o])=>r.distanceTo(o)),i=t.reduce((r,o)=>r+o,0)||1,s=Je.clamp(e,0,1)*i;for(let r=0;r<n.length;r++){if(s<=t[r]||r===n.length-1){let[o,a]=n[r],l=t[r]<1e-6?1:s/t[r];return o.clone().lerp(a,Je.clamp(l,0,1))}s-=t[r]}return n[n.length-1][1].clone()}function OM(n,e){if(!en?.walls&&!en?.solids||!Jt(n,e))return n.clone();let t=R.campaign.unstick;for(let i=.25;i<=t+1e-6;i+=.25)for(let s=0;s<16;s++){let r=s/16*Math.PI*2,o=new ne(n.x+Math.cos(r)*i,n.y+Math.sin(r)*i);if(LM(o),!Jt(o,e))return o}return null}function kM(n,e){return!!Jt(n,e,.15)}function Tu(n,e,t,i=.15){if(!en?.walls&&!en?.solids)return null;let s=n.distanceTo(e),r=Math.max(1,Math.ceil(s/.08)),o=new ne;for(let a=1;a<=r;a++)if(o.copy(n).lerp(e,a/r),Jt(o,t,i))return o.clone();return null}var px=[{id:1,name:"Dusk",hp:5,invuln:1.6,speed:.76,fire:1.5,proj:.85,count:.6,wardHp:1.8,wardDps:.6,souls:16,bossHp:7,bossCd:1.5,loot:1.6,bossAdds:.5,ring:.6,gears:2.2,swift:0},{id:2,name:"Nightfall",hp:4,invuln:1.3,speed:.9,fire:1.18,proj:.95,count:.85,wardHp:1.25,wardDps:.85,souls:21,bossHp:10,bossCd:1.18,loot:1.3,bossAdds:.75,ring:.8,gears:1.5,swift:0},{id:3,name:"Midnight",hp:3,invuln:1,speed:1,fire:1,proj:1,count:1,wardHp:1,wardDps:1,souls:25,bossHp:12,bossCd:1,loot:1,bossAdds:1,ring:1,gears:1,swift:0},{id:4,name:"Witching Hour",hp:3,invuln:.9,speed:1.08,fire:.88,proj:1.06,count:1.18,wardHp:.82,wardDps:1.12,souls:27,bossHp:13,bossCd:.9,loot:1.8,bossAdds:1,ring:1,gears:1,swift:2},{id:5,name:"Dead of Night",hp:2,invuln:1,speed:1.12,fire:.8,proj:1.1,count:1.25,wardHp:.75,wardDps:1.2,souls:29,bossHp:13,bossCd:.88,loot:2.4,bossAdds:1,ring:1,gears:1,swift:3}],Wf=3,UM=Wf,Au=()=>UM;function Ts(n){let e=px[Math.min(5,Math.max(1,Math.round(+n||Wf)))-1];UM=e.id,wb();let t=R,i=Sb;return t.player.maxHp=e.hp,t.player.hitInvuln=i.player.hitInvuln*e.invuln,t.enemy.wandererSpeed=i.enemy.wandererSpeed*e.speed,t.enemy.wandererSpeedPerSec=i.enemy.wandererSpeedPerSec*e.speed,t.enemy.wispShootInterval=i.enemy.wispShootInterval*e.fire,t.projectile.speed=i.projectile.speed*e.proj,t.spirits.moth.speed=i.spirits.moth.speed*e.speed,t.spirits.choir.speed=i.spirits.choir.speed*e.speed,t.spirits.bell.interval=i.spirits.bell.interval*e.fire,t.spirits.bell.waveSpeed=i.spirits.bell.waveSpeed*e.proj,t.spirits.bloom.interval=i.spirits.bloom.interval*e.fire,t.campaign.wardHp=i.campaign.wardHp*e.wardHp,t.campaign.soulGoal=e.souls,t.campaign.bossHp=e.bossHp,Object.assign(t.difficulty,{tier:e.id,count:e.count,wardDps:e.wardDps,wardSpeed:e.speed,bossCd:e.bossCd,loot:e.loot,bossAdds:e.bossAdds,ring:e.ring,gears:e.gears}),t.items.drop.weights.swift=e.swift,e}function FM(n,e){let t=R.difficulty.count;if(e===0||t===1)return n;let i=[];return t<1?(n.forEach((s,r)=>{Math.floor((r+1)*t)>Math.floor(r*t)&&i.push(s)}),i.length?i:n.slice(0,1)):(n.forEach((s,r)=>{i.push(s),(s.kind==="wanderer"||s.kind==="wisp")&&Math.floor((r+1)*(t-1))>Math.floor(r*(t-1))&&i.push({...s,pos:[-s.pos[0],s.pos[1]+.9]})}),i)}function BM(n){return()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Zr(n=1){let e=BM(n),t=()=>e();return t.seed=i=>(t.current=i>>>0,e=BM(t.current),t.current),t.current=n>>>0,t.range=(i,s)=>i+(s-i)*e(),t.int=i=>Math.floor(e()*i),t.chance=i=>e()<i,t.sign=()=>e()<.5?-1:1,t}var Dt=Zr(1),At=Zr(2);function q3(){try{return crypto.getRandomValues(new Uint32Array(1))[0]}catch{return(Date.now()^Math.random()*4294967296)>>>0}}function Xf(n=q3()){return Dt.seed(n),At.seed(n^2654435769),n>>>0}var Yf=900,fr=new Gt,qf=new Float32Array(Yf*3),$f=new Float32Array(Yf*3),zM=new Float32Array(Yf);fr.setAttribute("position",new Ft(qf,3));fr.setAttribute("color",new Ft($f,3));fr.setAttribute("size",new Ft(zM,1));fr.setDrawRange(0,0);var $3=new jt({vertexShader:"attribute float size; attribute vec3 color; varying vec3 vC; void main(){ vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_PointSize = size; }",fragmentShader:"varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.); }",depthWrite:!1}),mx=new Ys(fr,$3);mx.frustumCulled=!1;mx.renderOrder=5;Le.add(mx);var ea=[],HM=0;function Yt(n,e,t,{n:i=8,color:s=Ce.amber,speed:r=3,up:o=2,life:a=.6,size:l=2,spread:c=1,grav:u=-4,vx:h=0,vz:d=0}={}){let f=new de(s).convertSRGBToLinear();for(let p=0;p<i&&ea.length<Yf;p++){let v=At()*Math.PI*2,g=r*(.3+At()*.7);ea.push({x:n+(At()-.5)*c*.3,y:e,z:t+(At()-.5)*c*.3,vx:Math.cos(v)*g+h,vy:o*(.5+At()),vz:Math.sin(v)*g+d,life:a,max:a,c:f,size:l+(At()<.3?1:0),grav:u})}}function GM(n){let e=0;for(let t=0;t<ea.length;t++){let i=ea[t];i.life-=n,!(i.life<=0)&&(i.vy+=i.grav*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n,i.vx*=1-2.5*n,i.vz*=1-2.5*n,i.y<.02&&(i.y=.02,i.vy*=-.3),ea[e++]=i)}if(ea.length=e,!(e===0&&HM===0)){for(let t=0;t<e;t++){let i=ea[t];qf[t*3]=i.x,qf[t*3+1]=i.y,qf[t*3+2]=i.z;let s=Math.min(1,i.life/i.max*2);$f[t*3]=i.c.r*s+.02,$f[t*3+1]=i.c.g*s+.02,$f[t*3+2]=i.c.b*s+.03,zM[t]=i.size}fr.setDrawRange(0,e),HM=e,e!==0&&(fr.attributes.position.needsUpdate=fr.attributes.color.needsUpdate=fr.attributes.size.needsUpdate=!0)}}var YM="gs_settings",ke,Ll,eo,mr,As,na,ia,sa,En=!1,ra=!1,Pu=!1,tp=null,Qr=!1,ta=!1,Nl=.7,oa=.55;function Y3(){try{let n=JSON.parse(localStorage.getItem(YM)||"{}");typeof n.sfx=="number"&&(Nl=np(n.sfx)),typeof n.music=="number"&&(oa=np(n.music)),typeof n.muted=="boolean"&&(En=n.muted)}catch{}}function gx(){try{localStorage.setItem(YM,JSON.stringify({sfx:Nl,music:oa,muted:En}))}catch{}}var VM=[],np=n=>Math.max(0,Math.min(1,n));Y3();function Rs(){if(ke)return!0;let n=window.AudioContext||window.webkitAudioContext;return n?(ke=new n,Ll=ke.createGain(),Ll.gain.value=En?0:1,Ll.connect(ke.destination),eo=ke.createGain(),eo.gain.value=Nl,eo.connect(Ll),mr=ke.createGain(),mr.gain.value=En?0:oa,mr.connect(Ll),As=ke.createGain(),As.gain.value=0,As.connect(mr),na=ke.createGain(),na.gain.value=0,na.connect(mr),ia=ke.createGain(),ia.gain.value=0,ia.connect(mr),sa=ke.createGain(),sa.gain.value=0,sa.connect(mr),!0):!1}var Jf=1.5,K3=.7;function Ru(n,e,t){if(n._to===e)return;n._to=e;let i=ke.currentTime,s=n.gain.value;if(n.gain.cancelAndHoldAtTime?n.gain.cancelAndHoldAtTime(i):(n.gain.cancelScheduledValues(i),n.gain.setValueAtTime(s,i)),t<=.2||s===e){n.gain.linearRampToValueAtTime(e,i+t);return}let r=48,o=new Float32Array(r);for(let a=0;a<r;a++){let l=a/(r-1)*Math.PI/2;o[a]=e>s?s+(e-s)*Math.sin(l):e+(s-e)*Math.cos(l)}n.gain.setValueCurveAtTime(o,i+.01,t)}function pr(){if(!Rs())return;Ll.gain.value=En?0:1,eo.gain.value=Nl,Ru(mr,En?0:oa,.15);let n=ra&&!Jr;Ru(As,n&&!Qr&&!ta?1:0,Jf),Ru(sa,n&&ta&&!Qr?1:0,Jf),Ru(ia,n&&Qr?.5:0,Jf),Ru(na,Pu||Jr?1:0,K3)}function Qt(n,e,{type:t="square",vol:i=.15,slide:s=0,delay:r=0,attack:o=.005,dest:a}={}){if(!Rs()||En)return;let l=ke.currentTime+r,c=ke.createOscillator(),u=ke.createGain();c.type=t,c.frequency.setValueAtTime(n,l),s&&c.frequency.exponentialRampToValueAtTime(Math.max(20,n*s),l+e),u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(i,l+o),u.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(u),u.connect(a||eo),c.start(l),c.stop(l+e+.05)}function gi(n,{vol:e=.2,f0:t=800,f1:i=3e3,q:s=1.5,delay:r=0,dest:o}={}){if(!Rs()||En)return;let a=ke.currentTime+r,l=Math.floor(ke.sampleRate*n),c=ke.createBuffer(1,l,ke.sampleRate),u=c.getChannelData(0);for(let p=0;p<l;p++)u[p]=At()*2-1;let h=ke.createBufferSource();h.buffer=c;let d=ke.createBiquadFilter();d.type="bandpass",d.Q.value=s,d.frequency.setValueAtTime(t,a),d.frequency.exponentialRampToValueAtTime(i,a+n);let f=ke.createGain();f.gain.setValueAtTime(e,a),f.gain.exponentialRampToValueAtTime(1e-4,a+n),h.connect(d),d.connect(f),f.connect(o||eo),h.start(a)}var j3={swap:"audio/sfx_world_switch.ogg"},yx={night:{clean:"audio/melodic_clean_loop.ogg",spirit:"audio/melodic_spirit_reverb_loop.ogg"},overtime:{clean:"audio/overtime_clean_loop.ogg",spirit:"audio/overtime_spirit_reverb_loop.ogg"}},KM="audio/title_minimal_melody_loop.ogg",Ot=null,xx=null,Jr=!1;function ip(n){let e=new Audio;return e.loop=!0,e.preload="auto",e.src=n,e.load(),e}try{Ot=ip(KM)}catch{Ot=null}function jM(){if(!Rs())return!1;if(!Ot)try{Ot=ip(KM)}catch{Ot=null}if(!Ot||Ot._wired)return!!Ot;try{ke.createMediaElementSource(Ot).connect(na),Ot._wired=!0}catch{Ot=null}return!!Ot}function Kf(){if(!(!ke||!jM())){if(clearTimeout(xx),xx=null,Pu||Jr){let n=()=>{Ot.play().catch(()=>{})};n(),Ot.readyState<2&&Ot.addEventListener("canplay",n,{once:!0})}else xx=setTimeout(()=>{!Pu&&Ot&&Ot.pause()},450);pr()}}var ZM={boss:"audio/boss_theme_loop.ogg",scene:"audio/story_chiptune.ogg"},gr={};function JM(n){if(!gr[n])try{gr[n]={el:ip(ZM[n]),wired:!1}}catch{return null}return gr[n]}function WM(n,e){let t=JM(n);if(!t||!Rs())return;if(!t.wired)try{ke.createMediaElementSource(t.el).connect(n==="boss"?sa:ia),t.wired=!0}catch{return}clearTimeout(t.timer);let i=n==="boss"?sa:ia;if(e&&(t.el.paused||i.gain.value<.05))try{t.el.currentTime=0}catch{}let s=()=>t.el.play().catch(()=>{});s(),t.el.readyState<2&&t.el.addEventListener("canplay",s,{once:!0})}function jf(n){let e=gr[n];e&&(clearTimeout(e.timer),e.timer=setTimeout(()=>{(n==="boss"?ta:Qr)||e.el.pause()},Jf*1e3+300))}var Z3=.27,J3=.25,Q3=.03,St=null,xr=!1,Lu=0,Qf=null,Dl=null,is=null,to="night",no={},Ol=()=>!!St&&!xr;function QM(n){let e={};for(let t of["clean","spirit"]){let i=ip(yx[n][t]);i.addEventListener("error",()=>{to===n?(xr=!0,ra&&!tp&&(tp=setInterval(eS,230))):no[n]&&(no[n].failed=!0)}),e[t]=i}return e}function vx(){if(!is)try{is=QM(to)}catch{is=null,xr=!0}}function eP(n){if(!yx[n]||n===to){n===to&&vx();return}if(!no[n]?.loopEls)try{no[n]={loopEls:QM(n),loops:null,failed:!1}}catch{no[n]={loopEls:null,loops:null,failed:!0}}}function tP(n){if(!yx[n]||n===to)return;if(clearTimeout(Dl),Dl=null,St)for(let t in St)try{St[t].el.pause()}catch{}no[to]={loopEls:is,loops:St,failed:xr};let e=no[n]||{loopEls:null,loops:null,failed:!1};delete no[n],to=n,is=e.loopEls,St=e.loops,xr=e.failed,Lu=0}function nP(n,e=2e4,t=()=>{}){return!n||n.readyState>=4?(t(1),Promise.resolve()):new Promise(i=>{let s=()=>{clearTimeout(o),t(1),i()},r=()=>{try{let a=n.duration;a>0&&isFinite(a)&&n.buffered.length&&t(n.buffered.end(n.buffered.length-1)/a)}catch{}};n.addEventListener("progress",r),n.addEventListener("canplaythrough",s,{once:!0}),n.addEventListener("error",s,{once:!0});let o=setTimeout(s,e)})}function ep(){if(St||xr||!Rs())return Ol();if(vx(),!is)return!1;try{St={};for(let n of["clean","spirit"]){let e=is[n],t=ke.createGain();t.gain.value=n==="clean"?1:0,ke.createMediaElementSource(e).connect(t),t.connect(As),St[n]={el:e,g:t}}fetch(j3.swap).then(n=>n.arrayBuffer()).then(n=>ke.decodeAudioData(n)).then(n=>{Qf=n}).catch(()=>{})}catch{St=null,xr=!0}return Ol()}function iP(){if(!ep())return;clearTimeout(Dl),Dl=null;let n=!St.clean.el.paused;Lu=0;for(let e of["clean","spirit"]){let{el:t,g:i}=St[e];if(i.gain.cancelScheduledValues(ke.currentTime),i.gain.value=e==="clean"?1:0,!n)try{t.currentTime=0}catch{}t.play().catch(()=>{})}}function sP(){St&&(clearTimeout(Dl),Dl=setTimeout(()=>{if(!ra)for(let n in St)St[n].el.pause()},300))}var rP=Float32Array.from({length:16},(n,e)=>Math.cos(e/15*Math.PI/2)),oP=Float32Array.from({length:16},(n,e)=>Math.sin(e/15*Math.PI/2));function XM(n,e=0){if(!Ol()||n===Lu)return;Lu=n;let t=n?St.clean:St.spirit,i=n?St.spirit:St.clean;try{Math.abs(i.el.currentTime-t.el.currentTime)>Q3&&(i.el.currentTime=t.el.currentTime)}catch{}let s=ke.currentTime+e;for(let[r,o]of[[t,rP],[i,oP]]){let a=r.g.gain;a.cancelAndHoldAtTime?a.cancelAndHoldAtTime(ke.currentTime):a.cancelScheduledValues(ke.currentTime),a.setValueCurveAtTime(o,s,J3)}}var _x=[0,3,5,7,10,12,15,17,19,22],Iu=(n,e)=>n*Math.pow(2,_x[e%_x.length]/12+Math.floor(e/_x.length)),Pl=0;function eS(){if(!ra||En||oa<=.001||Ol())return;let n=[110,110,98,103.8][Math.floor(Pl/8)%4];Pl%8===0&&Qt(n/2,1.6,{type:"triangle",vol:.22,dest:As,attack:.05}),Pl%2===0&&At()<.6&&Qt(Iu(n*2,[0,2,4,3,5,4,2,1][Pl%8]),.5,{type:"triangle",vol:.07,dest:As,attack:.01}),Pl%4===2&&gi(.05,{vol:.03,f0:6e3,f1:7e3,q:3,dest:As}),Pl++}var Cu=null,tS=()=>{if(Cu)return Cu;let n=ke.sampleRate*3;Cu=ke.createBuffer(1,n,ke.sampleRate);let e=Cu.getChannelData(0),t=0;for(let i=0;i<n;i++){let s=Math.random()*2-1;t=(t+.02*s)/1.02,e[i]=(s*.6+t*6)*.5}return Cu},aP={rain:{layers:[{type:"bandpass",f:5200,q:.35,vol:.075},{type:"bandpass",f:1900,q:.5,vol:.05},{type:"lowpass",f:240,q:.7,vol:.05,lfo:.08,depth:.5}],events:[[n=>gi(.05,{vol:.05,f0:3400,f1:1800,q:4,dest:n}),180,900]],loopMs:6e3,onLoop:n=>{gi(.1,{vol:.07,f0:1800,f1:400,q:1,delay:2,dest:n}),qM(n,2.8,3.4,.2),gi(.08,{vol:.03,f0:1600,f1:500,q:1,delay:4.35,dest:n}),qM(n,5.2,1.7,.08)}},hall:{layers:[{type:"bandpass",f:520,q:.9,vol:.055,lfo:.11,depth:.8},{type:"bandpass",f:1500,q:7,vol:.012,lfo:.07,depth:.9},{type:"lowpass",f:140,q:.7,vol:.05,lfo:.05,depth:.4}],drones:[[55,.028],[82.4,.012]],events:[[n=>{Qt(1100+Math.random()*500,.9,{type:"sine",vol:.012,slide:.7,dest:n})},2500,7e3]]},hall_calm:{layers:[{type:"bandpass",f:460,q:.9,vol:.03,lfo:.09,depth:.8},{type:"lowpass",f:130,q:.7,vol:.035,lfo:.05,depth:.4}],drones:[[55,.02],[110,.006]],events:[]},draft:{layers:[{type:"lowpass",f:260,q:.8,vol:.075,lfo:.2,depth:.6},{type:"bandpass",f:700,q:2,vol:.02,lfo:.13,depth:.9}],events:[[n=>gi(.025+Math.random()*.03,{vol:.03,f0:4e3+Math.random()*2e3,f1:2500,q:1.5,dest:n}),60,420],[n=>{let e=1200+Math.random()*500;for(let t=0;t<3;t++)Qt(e,.12,{type:"sine",vol:.045/(1+t*1.6),slide:.6,delay:t*.28,dest:n})},2600,6200]]},candles:{layers:[{type:"bandpass",f:420,q:.8,vol:.035,lfo:.09,depth:.7},{type:"lowpass",f:200,q:.7,vol:.02,lfo:.06,depth:.5}],events:[[n=>gi(.02+Math.random()*.02,{vol:.016,f0:3800,f1:2200,q:2,dest:n}),150,800],[n=>Qt(2400+Math.random()*900,.5,{type:"sine",vol:.006,slide:.98,dest:n}),3500,9e3]]}};function qM(n,e,t,i){if(!ke)return;let s=ke.currentTime+e,r=ke.createBufferSource();r.buffer=tS();let o=ke.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(260,s),o.frequency.exponentialRampToValueAtTime(70,s+t),o.Q.value=.8;let a=ke.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(i,s+t*.18),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(n),r.start(s,Math.random()*2),r.stop(s+t+.1)}var Zf=null,$M={start(n){let e=aP[n];if(!e||!Rs())return;this.stop(!0);let t=ke.createGain();t.gain.setValueAtTime(0,ke.currentTime),t.gain.linearRampToValueAtTime(.45,ke.currentTime+1.4),t.connect(eo);let i=[],s=[];for(let o of e.layers){let a=ke.createBufferSource();a.buffer=tS(),a.loop=!0,a.playbackRate.value=.9+Math.random()*.2;let l=ke.createBiquadFilter();l.type=o.type,l.frequency.value=o.f,l.Q.value=o.q;let c=ke.createGain();if(c.gain.value=o.vol,o.lfo){let u=ke.createOscillator(),h=ke.createGain();u.frequency.value=o.lfo,h.gain.value=o.vol*o.depth,u.connect(h),h.connect(c.gain),u.start(),i.push(u)}a.connect(l),l.connect(c),c.connect(t),a.start(0,Math.random()*2),i.push(a)}for(let[o,a]of e.drones||[]){let l=ke.createOscillator(),c=ke.createGain(),u=ke.createOscillator(),h=ke.createGain();l.type="sine",l.frequency.value=o,c.gain.value=a,u.frequency.value=.06+Math.random()*.05,h.gain.value=a*.5,u.connect(h),h.connect(c.gain),l.connect(c),c.connect(t),l.start(),u.start(),i.push(l,u)}let r=([o,a,l])=>{let c=()=>{En||o(t),s.push(setTimeout(c,a+Math.random()*(l-a)))};s.push(setTimeout(c,a*Math.random()))};if((e.events||[]).forEach(r),e.onLoop){let o=()=>{En||e.onLoop(t),s.push(setTimeout(o,e.loopMs))};o()}Zf={out:t,nodes:i,timers:s}},stop(n=!1){if(!Zf||!ke)return;let{out:e,nodes:t,timers:i}=Zf;Zf=null,i.forEach(clearTimeout);let s=ke.currentTime,r=n?.05:.7;e.gain.cancelScheduledValues(s),e.gain.setValueAtTime(e.gain.value,s),e.gain.linearRampToValueAtTime(0,s+r),setTimeout(()=>{t.forEach(o=>{try{o.stop()}catch{}});try{e.disconnect()}catch{}},r*1e3+100)}},he={preloadMusic(n=()=>{}){vx();let e=[Ot,is&&is.clean,is&&is.spirit].filter(Boolean),t=e.map(()=>0);return Promise.all(e.map((i,s)=>nP(i,2e4,r=>{t[s]=Math.max(t[s],r),n(t.reduce((o,a)=>o+a,0)/e.length)})))},unlock(){Rs()&&(ke.state==="suspended"&&ke.resume(),jM(),Ot&&Ot.readyState<3&&Ot.addEventListener("canplay",ep,{once:!0}),setTimeout(ep,2500),Ot&&Ot.readyState>=3&&ep(),Pu&&Ot&&Ot.paused&&Kf())},theme(n){if(Pu=!!n,!n&&ra&&St&&!xr){let e=()=>St.clean.el.readyState>=3;if(!e()){Jr=!0;let t=()=>{!Jr||!e()||(Jr=!1,Kf())};St.clean.el.addEventListener("canplay",t),setTimeout(()=>{Jr=!1,Kf()},3e3)}}n&&(Jr=!1),ke&&(Kf(),pr())},start(){this.unlock(),pr()},getVolumes(){return{sfx:Nl,music:oa,muted:En}},setSfxVolume(n){Nl=np(n),pr(),gx()},setMusicVolume(n){oa=np(n),pr(),gx()},toggleMute(){En=!En,pr(),gx(),VM.forEach(n=>n(En))},isMuted(){return En},onMute(n){VM.push(n),n(En)},score(n){tP(n)},warmScore(n){eP(n)},music(n){Rs()&&(ra=n,ta=!1,Qr=!1,jf("boss"),jf("scene"),pr(),n?(iP(),!Ol()&&!tp&&(tp=setInterval(eS,230))):sP())},musicState(){return{run:ra,scene:Qr,boss:ta}},warm(n){!gr[n]&&ZM[n]&&JM(n)},bossMusic(n,e=!1){n===ta&&!e||(ta=n,n?WM("boss",!0):jf("boss"),ke&&pr())},sceneMusic(n,e=!1){n===Qr&&!e||(Qr=n,n?WM("scene",e):jf("scene"),ke&&pr())},cross(n){if(Qf&&Rs()&&!En){let e=ke.createBufferSource();e.buffer=Qf,e.connect(eo),e.start(),XM(n,Z3);return}gi(.22,{vol:.28,f0:n?600:2200,f1:n?3200:500,q:2}),Qt(n?330:440,.18,{type:"sine",vol:.12,slide:n?1.5:.66}),XM(n)},audioState(){return{ctx:ke?[ke.state,+ke.currentTime.toFixed(2)]:null,g:ke?[mr.gain.value,As.gain.value,na.gain.value]:null,buses:ke?{game:As.gain.value,title:na.gain.value,scene:ia.gain.value,boss:sa.gain.value}:null,els:{scene:gr.scene?!gr.scene.el.paused:!1,boss:gr.boss?!gr.boss.el.paused:!1},title:Ot?!Ot.paused:!1,loops:Ol(),failed:xr,realm:Lu,score:to,swapReady:!!Qf,playing:!!St&&!St.clean.el.paused,t:St?[St.clean.el.currentTime,St.spirit.el.currentTime]:null,gain:St?[St.clean.g.gain.value,St.spirit.g.gain.value]:null}},banish(n){Qt(Iu(523.25,n-1),.25,{type:"square",vol:.09}),Qt(Iu(523.25,n+1),.3,{type:"triangle",vol:.1,delay:.05}),gi(.12,{vol:.12,f0:4e3,f1:9e3,q:1})},ambience(n){this.unlock(),$M.start(n)},ambienceStop(){$M.stop()},hit(){Qt(140,.3,{type:"sawtooth",vol:.2,slide:.4}),gi(.25,{vol:.25,f0:300,f1:100,q:.8})},blip(n=!0){this.unlock(),Qt(n?784:659,.06,{type:"square",vol:.045})},deny(){this.unlock(),Qt(180,.12,{type:"square",vol:.06,slide:.8})},pickup(){Qt(660,.09,{type:"triangle",vol:.08}),Qt(990,.14,{type:"triangle",vol:.07,delay:.06})},drop(){Qt(300,.12,{type:"sine",vol:.09,slide:.6}),gi(.08,{vol:.06,f0:1200,f1:400})},pop(){gi(.14,{vol:.16,f0:3200,f1:1400,q:2}),Qt(880,.1,{type:"sine",vol:.08,slide:.5})},pulse(){Qt(140,.35,{type:"sine",vol:.12,slide:.5}),gi(.2,{vol:.1,f0:600,f1:200,q:.8})},toll(){Qt(196,.9,{type:"sine",vol:.11}),Qt(392*1.19,.6,{type:"triangle",vol:.05})},crack(){gi(.18,{vol:.2,f0:2600,f1:700,q:1.2}),Qt(330,.12,{type:"square",vol:.05,slide:.6})},zap(){Qt(900,.18,{type:"square",vol:.04,slide:.35})},win(){[0,2,4,5,7].forEach((n,e)=>Qt(Iu(392,n),.5,{type:"triangle",vol:.12,delay:e*.12}))},lose(){[4,3,1,0].forEach((n,e)=>Qt(Iu(196,n),.6,{type:"triangle",vol:.12,delay:e*.18}))}};var lP=.016666666666666666,io={tick:0};function sp(n=lP,e=3){let t=0;return{feed(i,s){t+=i;let r=0;for(;t>=n-1e-6&&r<e;)s(n),t-=n,r++;return t>=n&&(t=0),r},reset(){t=0}}}var Nu=new Map,kl=[],cP=512,uP=0;function Vt(n,e){return Nu.has(n)||Nu.set(n,new Set),Nu.get(n).add(e),()=>Nu.get(n).delete(e)}function Re(n,e={}){let t={seq:++uP,type:n,tick:io.tick,t:x.elapsed,...e};kl.push(t),kl.length>cP&&kl.shift();for(let i of[n,"*"])for(let s of Nu.get(i)??[])try{s(t)}catch(r){console.error(r)}return t}function nS(){kl.length=0}var bx={moth:"moth",bell:"bell",bloom:"bloom",choir:"choir"},sS=1,rS=()=>{sS=1},Sx=[new de(16769720),new de(13218559)],hP=new ti(.62,.78,16);function dP(n){let e=hP,t=new je({color:n?Ce.lavender:Ce.amber,transparent:!0,depthWrite:!1}),i=new Ne(e,t);return i.rotation.x=-Math.PI/2,i.position.y=.045,i}function tn(n={}){let e=n.wisp??(x.elapsed>R.pacing.wispAfter&&Dt.chance(R.pacing.wispChance)),t=n.realm??(Dt.chance(.5)?0:1),i=n.pos;if(!i)for(let p=0;p<20;p++){let v=Dt.int(4);if(i=new ne(Dt.range(-1,1)*(sr-1),Dt.range(-1,1)*(rr-.5)),v===0?i.x=-sr+.8:v===1?i.x=sr-.8:v===2?i.y=-rr+.6:i.y=rr-.6,i.distanceTo(x.pos)>R.enemy.spawnMinDist&&!Jt(i,t,.5))break}let s=n.kind&&bx[n.kind]?n.kind:e?"wisp":"wanderer",r=new Pe,o=null,a;bx[s]?(o=gu[bx[s]].build(p=>Mt[p].clone(!0),At()*20),a=Og(o.root)):a=Og(Mt[e?"wisp":"wanderer"].clone(!0)),a.traverse(p=>{p.isMesh&&(p.castShadow=!1,p.material.transparent=!0)}),e||a.scale.setScalar(1),r.add(a);let l=fu(a),c=dP(t);r.add(c);let u=null;o||(u=pu(1.4),r.add(u)),Le.add(r);let h=[];a.traverse(p=>{p.isMesh&&!p.userData.outline&&p.material.emissive&&h.push({m:p.material,base:p.material.color.clone(),em:p.material.emissive.clone()})});let d=[];a.traverse(p=>{p.userData.outline&&d.push(p)});let f={id:sS++,node:r,body:a,outline:l,ring:c,mats:h,shadow:u,hulls:d,pos:i,realm:t,wisp:e,shoot:1.2+Dt()*1.1,bob:At()*6.28,spawn:R.enemy.spawnWindup,dead:!1,targeted:!1,vis:-1,charge:0,kind:s,rig:o,shield:s==="choir"?R.spirits.choir.shield:0,pulse:null,zig:s==="moth"?Dt()*6.28:0};return s==="bell"&&(f.shoot=1.5+Dt()*1.2),s==="bloom"&&(f.shoot=1+Dt()*1.2),r.position.set(i.x,0,i.y),Me.enemies.push(f),Re("enemy_spawned",{id:f.id,wisp:e,realm:t,kind:s}),Yt(i.x,.2,i.y,{n:14,color:t?Ce.lavender:Ce.parchment,speed:1.2,up:2.5,life:.9,grav:.5}),f}function Zn(n){n.dead=!0,Le.remove(n.node),Fb(n.body),n.ring.material.dispose(),Me.enemies=Me.enemies.filter(e=>e!==n)}var fP=new js(.2,0),pP=new js(.11,0),Mx=new Map,iS=n=>(Mx.has(n)||Mx.set(n,new je({color:n})),Mx.get(n));function aa(n,e,t,i=Ce.violet,s={}){let r=new Pe,o=new Ne(fP,iS(i)),a=new Ne(pP,iS(15984383));o.position.y=a.position.y=.7,r.add(o,a);let l=pu(.5);r.add(l),Le.add(r),Me.projectiles.push({node:r,pos:n.clone(),dir:e.clone(),realm:t,life:s.life??R.projectile.life,speed:s.speed,ot:!!s.ot}),he.zap()}var so=n=>Math.sin(n)*.6+Math.sin(n*2.3+1.7)*.3+Math.sin(n*5.1+.4)*.1,oS=(n,e,t,i)=>(n.position.set(e,t,i),n),ki=(n,e,t,i)=>{let s=new Pe;return s.position.set(e,t,i),n.add(s),s};function Fl(n){let e=[];return n.traverse(t=>{t.isMesh&&t.material.emissive?.getHex()&&(t.material=t.material.clone(),e.push(t.material))}),e}function Bl(n,e){let t=new Ne(new Yi(e,16),new je({color:919574,transparent:!0,opacity:.4,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.02,n.add(t)}var la=(n,e)=>{for(let t of n)t.emissiveIntensity=e};function wx(n,e){let t=-1e9,i=0,s=-1;return{fire(){t=i},at(r){if(i=r,n){let a=Math.floor(r/2.5);a!==s&&(s=a,t=r)}let o=r-t;return{age:o,d:o>=0&&o<e?1-o/e:0}}}}var rp={lure_paper:{name:"Paper Lantern",tier:1,build(n,e=0){let t=new Pe,i=ki(t,0,.8,0),s=oS(n("lure_paper"),0,-.8,0);i.add(s);let r=Fl(s);return Bl(t,.2),{root:t,tick(o){o+=e,i.rotation.z=Math.sin(o*1.3)*.06+so(o*.7)*.03,i.rotation.x=Math.sin(o*.9+1)*.04,s.scale.setScalar(1+Math.sin(o*3.1)*.012),la(r,.85+.3*(.5+.5*so(o*4)))},fire(){}}}},lure_brass:{name:"Brass Lantern",tier:2,build(n,e=0){let t=new Pe,i=n("lure_brass");t.add(i);let s=ki(t,0,.28,0);s.add(n("lure_brass_flame"));let r=Fl(i);return Bl(t,.22),{root:t,tick(o){o+=e,s.scale.set(1+so(o*9)*.1,1+so(o*7+2)*.25,1+so(o*8+4)*.1),s.position.x=so(o*5)*.012,s.rotation.z=so(o*6+1)*.15,la(r,.9+.2*so(o*7+2))},fire(){}}}},lure_spirit:{name:"Spirit Lantern",tier:3,build(n,e=0){let t=new Pe,i=ki(t,0,0,0),s=n("lure_spirit");i.add(s);let r=ki(i,0,.38,0);r.add(n("lure_spirit_core"));let o=ki(i,0,.9,0);o.add(n("lure_spirit_halo"));let a=Fl(i);return Bl(t,.24),{root:t,tick(l){l+=e,i.position.y=.06+Math.sin(l*1.4)*.04,r.scale.setScalar(1+Math.sin(l*3)*.12),o.rotation.set(Math.sin(l*.8)*.12,l*1.2,Math.cos(l*.6)*.1),o.position.y=.9+Math.sin(l*1.7)*.02,la(a,.9+.3*(.5+.5*Math.sin(l*3)))},fire(){}}}},spellbook:{name:"Spellbook Turret",tier:0,build(n,e=0,{demo:t=!1}={}){let i=new Pe,s=wx(t,.6),r=ki(i,0,.08,0);r.add(n("spellbook_sigil"));let o=ki(i,0,.6,0);o.add(n("spellbook_book"));let a=ki(i,0,.6,0);a.add(n("spellbook_runes"));let l=Fl(i);return Bl(i,.36),{root:i,fire:s.fire,tick(c){c+=e;let{d:u}=s.at(c),h=u*u,d=.6+Math.sin(c*1.3)*.04;o.position.set(0,d,-.1*h),o.rotation.set(Math.sin(c*.7)*.03+.25*h,Math.sin(c*.5)*.08,Math.sin(c*.9)*.04),a.position.y=d+Math.sin(c*2)*.02,a.rotation.y=c*.9+5*(1-(1-u)*(1-u))*(u>0?1:0),a.scale.setScalar(1+.35*h),r.rotation.y=-c*.6,r.scale.setScalar(1+.5*h),la(l,.9+.2*Math.sin(c*2.4)+1.6*h)}}}},bellstone:{name:"Bellstone",tier:0,build(n,e=0,{demo:t=!1}={}){let i=new Pe,s=wx(t,1.4);i.add(n("bellstone_feet"));let r=ki(i,0,.07,0);r.add(oS(n("bellstone"),0,-.07,0));let o=ki(i,0,.34,0);o.add(n("bellstone_bands"));let a=Fl(i);return Bl(i,.38),{root:i,fire:s.fire,tick(l){l+=e;let{age:c,d:u}=s.at(l);r.rotation.z=Math.sin(l*1.6)*.012+.16*u*u*Math.sin(Math.max(c,0)*22),r.rotation.x=.1*u*u*Math.sin(Math.max(c,0)*17+1),o.position.y=.34+Math.sin(l*1.5)*.015+.03*u,o.rotation.y=l*.8+3*(1-u)*(u>0?1:0);let h=u>0?1+.45*Math.sin((1-u)*Math.PI):1;o.scale.set(h,1,h),la(a,.9+.15*Math.sin(l*2.2)+1.3*u)}}}}},L5=Object.keys(rp);function Ul(n,e,{y:t=.32,spin:i=1.2,shadowR:s=.16,extra:r,tint:o}={}){return{name:n,build(a,l=0,{demo:c=!1}={}){let u=new Pe,h=wx(c,.3),d=ki(u,0,t,0),f=ki(d,0,0,0);f.add(a(e)),o&&f.traverse(g=>{g.isMesh&&(g.material=g.material.clone(),g.material.color?.set(o.color),g.material.emissive?.set(o.glow))});let p=Fl(f);Bl(u,s);let v=r?.(f,d,a);return{root:u,fire:h.fire,tick(g){g+=l;let{age:m,d:y}=h.at(g);d.position.y=t+Math.sin(g*2)*.05,f.rotation.y=g*i,v?.tick(g,f,d),la(p,.9+.3*Math.sin(g*3.2));let w=y>0?(1+.8*(1-y))*y:1;u.scale.setScalar(w),y>0&&la(p,2.2)}}}}}var op={heart:Ul("Heart","pickup_heart",{extra:()=>({tick(n,e){let t=Math.pow(Math.max(0,Math.sin(n*6)),3);e.scale.setScalar(1+.14*t)}})}),shield:Ul("Ward Bubble","pickup_shield",{spin:0,extra:()=>({tick(n,e){e.rotation.set(n*.7,n*1.1,n*.5)}})}),magnet:Ul("Soul Draw","pickup_magnet",{extra:()=>({tick(n,e){e.rotation.z=Math.sin(n*1.6)*.25}})}),hourglass:Ul("Stillwater","pickup_hourglass",{spin:.6,extra:()=>({tick(n,e){let t=n/4%1,i=Math.floor(n/4),s=t>.8?(t-.8)/.2:0;e.rotation.z=Math.PI*(i+s*s*(3-2*s))}})}),swift:Ul("Fleet Foot","pickup_magnet",{spin:2.4,tint:{color:9109441,glow:3135114},extra:()=>({tick(n,e){e.rotation.z=Math.sin(n*3)*.2}})}),parcel:Ul("Parcel","pickup_parcel",{y:.26,extra:()=>({tick(n,e){let t=n/3%1,i=t<.25?Math.sin(t/.25*Math.PI*3)*(1-t/.25):0;e.rotation.z=i*.18,e.scale.set(1+i*.04,1-i*.04,1+i*.04)}})})},N5=Object.keys(op);var Rt=["lure_paper","lure_brass","lure_spirit","spellbook","bellstone"],ap=n=>n.startsWith("lure_"),Rx=()=>Object.fromEntries(Rt.map(n=>[n,0])),se={inv:Rx(),bubble:0,freeze:0,magnet:0,swift:0,pickups:[],lures:[],turrets:[],pity:0,preview:null},xn={walk:(n,e)=>e,popup:()=>{},toast:()=>{},canUse:()=>!0,used:()=>{}},Cx=Zr(7),ro=new Pe;ro.name="loot";Le.add(ro);var fS=1,mP=n=>Mt[n].clone(!0),Tx={pickup:2.2,lure:1.7,turret:1.8},Hl=new Ne(new js(.7,2),new je({color:10475775,transparent:!0,opacity:.24,depthWrite:!1})),zl=new Ne(new js(.7,1),new je({color:15720703,wireframe:!0,transparent:!0,opacity:.35,depthWrite:!1}));Hl.visible=zl.visible=!1;Le.add(Hl,zl);function Ix(){return se.bubble?!1:(se.bubble=1,Re("bubble_gained",{}),!0)}function pS(){return se.bubble?(se.bubble=0,x.invuln=Math.max(x.invuln,R.player.bubbleInvuln),x.shake=Math.max(x.shake,.2),x.flash=.25,Yt(x.pos.x,.8,x.pos.y,{n:30,color:10475775,speed:4.5,up:1.5,life:.6,spread:1}),Yt(x.pos.x,.8,x.pos.y,{n:10,color:16777215,speed:2,up:3,life:.5,size:2}),xn.popup(x.pos,oe.bag.popped,!1),he.pop(),Re("bubble_popped",{}),!0):!1}function _r(n){for(let e of n)ro.remove(e.node);n.length=0}function mS(n=1){_r(se.pickups),_r(se.lures),_r(se.turrets),se.inv=Rx(),se.bubble=0,se.freeze=0,se.magnet=0,se.swift=0,se.pity=0,fS=1,Cx.seed((n>>>0^1374490631)>>>0)}function Vl(){_r(se.pickups),_r(se.lures),_r(se.turrets),se.freeze=0,se.magnet=0,se.swift=0}var gS=()=>({inv:{...se.inv},bubble:se.bubble});function xS(n){_r(se.pickups),_r(se.lures),_r(se.turrets),se.freeze=0,se.magnet=0,se.swift=0,se.inv=n?{...n.inv}:Rx(),se.bubble=n?n.bubble:0}var yr=()=>Rt.reduce((n,e)=>n+se.inv[e],0),gP=()=>yr()>=R.items.cap,Px=n=>ap(n)?R.items.lure[n].range:R.items[n].radius;function Ax(n,e,t,i,s={}){let r=fS++,o=n.build(mP,r*1.7,s.opts),a=new Pe;a.add(o.root);let l=new Ne(new ti(.3,.4,20),new je({color:i?Ce.lavender:Ce.amber,transparent:!0,opacity:.45,depthWrite:!1}));return l.rotation.x=-Math.PI/2,l.position.y=.04,a.add(l),a.position.set(t.x,0,t.y),a.scale.setScalar(s.scale||1),ro.add(a),{id:r,model:e,pos:t.clone(),realm:i,rig:o,node:a,ring:l,...s}}var xP=new ti(.975,1,96),aS=new Nt(2,2),_P=40,Du=1.05,lS=.62,Ex=new Map;function yP(n){let e=[];for(let t=0;t<16;t++){let i=[],s=3+Math.floor(n()*3);for(let r=0;r<s;r++)i.push([Math.floor(n()*3)-1,Math.floor(n()*3)-1]);e.push({pts:i,dot:n()<.4,ring:n()<.25,bar:n()<.3})}return e}function _S(n){let e=Math.round(n*2)/2;if(Ex.has(e))return Ex.get(e);let t=7,i=()=>{t=t+1831565813|0;let f=Math.imul(t^t>>>15,1|t);return f=f+Math.imul(f^f>>>7,61|f)^f,((f^f>>>14)>>>0)/4294967296},s=yP(i),r=Math.min(2048,Math.max(512,Math.round(2*n*_P))),o=document.createElement("canvas");o.width=o.height=r;let a=o.getContext("2d"),l=r/(2*n),c=r/2;a.lineCap="round",a.lineJoin="round",a.strokeStyle=a.fillStyle="#fff";let u=f=>Math.max(0,1-Math.pow(f/n,1.35)),h=(f,p)=>{a.globalAlpha=Math.min(1,u(f)+.05),a.lineWidth=p,a.beginPath(),a.arc(c,c,f*l,0,Math.PI*2),a.stroke()};h(n*.985,1.5);for(let f=n-Du*.55,p=0;f>Du*.9;f-=Du,p++){h(f+Du*.5,1.5),h(f-Du*.5,1.5);let v=lS*1.25,g=Math.max(6,Math.floor(2*Math.PI*f/v)),m=i()*6.28;for(let y=0;y<g;y++){let w=s[Math.floor(i()*s.length)],b=m+y/g*Math.PI*2,A=lS*l/2;a.save(),a.translate(c+Math.cos(b)*f*l,c+Math.sin(b)*f*l),a.rotate(b+Math.PI/2),a.globalAlpha=Math.min(1,u(f)*1.1+.04),a.lineWidth=2.6,a.beginPath(),w.pts.forEach(([T,_],E)=>E?a.lineTo(T*A,_*A):a.moveTo(T*A,_*A)),a.stroke(),w.dot&&(a.beginPath(),a.arc(0,-A*1.05,2.6,0,7),a.fill()),w.ring&&(a.beginPath(),a.arc(0,0,A*1.15,0,7),a.stroke()),w.bar&&(a.beginPath(),a.moveTo(-A,A*1.1),a.lineTo(A,A*1.1),a.stroke()),a.restore()}}let d=new Kn(o);return d.anisotropy=4,Ex.set(e,d),d}function yS(n,e=6){let t=new Pe,i=new Ne(aS,new je({color:n,map:_S(e),transparent:!0,opacity:.5,depthWrite:!1})),s=new Ne(aS,new je({color:n,transparent:!0,opacity:0,depthWrite:!1}));s.visible=!1;let r=new Ne(xP,new je({color:16777215,transparent:!0,opacity:0,depthWrite:!1}));for(let o of[i,s,r])o.rotation.x=-Math.PI/2,o.renderOrder=2,t.add(o);return i.position.y=.05,s.position.y=.045,r.position.y=.055,t.userData={edge:i,fill:s,wave:r},t}function cS(n,e){let t=yS(n.realm?Ce.lavender:Ce.amber,e);t.scale.setScalar(e/n.node.scale.x),n.node.add(t),n.area=t,n.wave=-1}var Gl=yS(16777215);Gl.visible=!1;Le.add(Gl);function Lx(n,e,t,i=x.realm,s=null){let r=Ax(op[n],n,new ne(e,t),i,{kind:n,item:s,life:R.items.pickupLife,scale:Tx.pickup});return se.pickups.push(r),Re("pickup_spawned",{id:r.id,kind:n,item:s,realm:i}),r}function lp(n){return n?n.kind==="parcel"&&n.item&&oe.items[n.item]?oe.items[n.item].name:oe.items[n.kind]?.name||op[n.kind]?.name||n.kind:""}function cp(n=R.items.pickupLabel){let e=null,t=n;for(let i of se.pickups){if(i.taken||i.realm!==x.realm)continue;let s=i.pos.distanceTo(x.pos);s<t&&(t=s,e=i)}return e}function uS(n){let e=Object.keys(n),t=0;for(let s of e)t+=n[s];let i=Cx()*t;for(let s of e)if(i-=n[s],i<=0)return s;return e[e.length-1]}function up(n,e={}){if(x.mode!=="night")return null;let t=R.items.drop,i=(t.base+se.pity)*(R.difficulty.loot??1);if(Cx()>=i)return se.pity+=t.pity,null;se.pity=0;let s={...t.weights};x.hp>=R.player.maxHp&&(s.heart*=.2),se.bubble&&(s.shield*=.2),e.souls||(s.magnet=0);let r=uS(s);return Lx(r,n.pos.x,n.pos.y,x.realm,r==="parcel"?uS(t.parcel):null)}function vP(n){let e=oe.bag;switch(n.kind){case"heart":if(x.hp>=R.player.maxHp)return!1;x.hp+=1,xn.popup(n.pos,e.heart,!1);break;case"shield":if(!Ix())return!1;xn.popup(n.pos,e.shield,!1);break;case"magnet":se.magnet=R.items.magnet.time,xn.popup(n.pos,e.magnet,!1);break;case"swift":se.swift=R.items.swift.time,x.flash=.25,xn.popup(n.pos,e.swift,!0);break;case"hourglass":se.freeze=Math.max(se.freeze,R.items.hourglass.time),x.flash=.3,xn.popup(n.pos,e.hourglass,!0);break;case"parcel":if(gP())return n.fullShown||(n.fullShown=!0,xn.popup(n.pos,e.full,!1)),!1;se.inv[n.item]+=1,xn.popup(n.pos,yt(e.got,{item:oe.items[n.item].name}),!0);break}return Yt(n.pos.x,.5,n.pos.y,{n:16,color:Ce.amber,speed:2.5,up:2.5,life:.6}),he.pickup(),Re("pickup_collected",{id:n.id,kind:n.kind,item:n.item}),!0}function Ui(n){if(x.state!=="playing"||!(se.inv[n]>0)||!xn.canUse())return!1;let e=R.items;if(ap(n)){if(se.lures.length>=e.lure.maxActive)return xn.toast(oe.bag.tooMany,1.5),!1;let t=x.pos.clone().addScaledVector(x.facing,e.lure.offset),i=xn.walk(x.pos.clone(),t,x.realm),s=Ax(rp[n],n,i,x.realm,{hp:e.lure[n].hp,max:e.lure[n].hp,range:e.lure[n].range,scale:Tx.lure});cS(s,e.lure[n].range),se.lures.push(s),Yt(i.x,.5,i.y,{n:12,color:Ce.amber,speed:1.5,up:2,life:.5})}else{let t=n==="spellbook"?e.spellbook:e.bellstone,i=Ax(rp[n],n,x.pos,x.realm,{opts:{demo:!1},scale:Tx.turret,life:t.life,next:n==="spellbook"?.5:.2});cS(i,t.radius),se.turrets.push(i)}return se.inv[n]-=1,he.drop(),Re("item_used",{id:n,realm:x.realm}),xn.used(n),!0}function hp(n,e=1){se.inv[n]=(se.inv[n]||0)+Math.max(0,Math.min(e,R.items.cap-yr()))}function Nx(n){if(!se.lures.length||n.kind==="choir"&&n.shield>0)return null;let e=null,t=1/0;for(let i of se.lures){if(i.realm!==n.realm)continue;let s=i.pos.distanceTo(n.pos);s<i.range&&s<t&&(t=s,e=i)}return e}function Ou(n,e){n.hp<=0||(n.hp-=e,n.hit=.15,n.hp<=0&&(Yt(n.pos.x,.5,n.pos.y,{n:22,color:16758875,speed:3,up:3,life:.7}),Yt(n.pos.x,.5,n.pos.y,{n:8,color:16777215,speed:2,up:4,life:.4,size:2}),Re("lure_broken",{id:n.id,model:n.model})))}function hS(n,e,t,i){for(let s of Me.enemies){if(s.ward||s.spawn>0||s.dead)continue;let r=s.pos.x-n.pos.x,o=s.pos.y-n.pos.y,a=Math.hypot(r,o);if(a>e)continue;let l=t*(.45+.55*(1-a/e)),c=a>.01?r/a:1,u=a>.01?o/a:0;s.kb=(s.kb||new ne).add(new ne(c*l,u*l)),s.stun=Math.max(s.stun||0,i),s.pulse&&(s.pulse=null)}for(let s of Me.projectiles)s.pos.distanceTo(n.pos)<e&&(s.life=0);for(let s=0;s<28;s++){let r=s/28*Math.PI*2;Yt(n.pos.x+Math.cos(r)*.5,.3,n.pos.y+Math.sin(r)*.5,{n:1,color:6287576,speed:5,up:.4,life:.5,grav:0,vx:Math.cos(r)*4,vz:Math.sin(r)*4})}n.rig.fire(),n.wave=0}var bP=12,dS=new ne;function MP(n){let e=1-Math.exp(-bP*n);for(let t of Me.enemies){if(!t.kb)continue;let i=t.kb.lengthSq()<4e-4;dS.copy(t.kb).multiplyScalar(i?1:e),t.pos.copy(xn.walk(t.pos.clone(),dS.add(t.pos),t.realm)),i?t.kb=null:t.kb.multiplyScalar(1-e)}}function vS(n){for(let e of se.turrets)if(e.life>0&&e.pos.distanceTo(n)<R.items[e.model].radius)return!0;return!1}var q5=new ne;function bS(n){let e=R.items;MP(n),se.freeze=Math.max(0,se.freeze-n),se.magnet=Math.max(0,se.magnet-n),se.swift=Math.max(0,se.swift-n);for(let t of[...se.pickups]){if(t.life-=n,t.life<=0){ro.remove(t.node),se.pickups.splice(se.pickups.indexOf(t),1);continue}!t.taken&&t.realm===x.realm&&t.pos.distanceTo(x.pos)<e.pickupRadius&&vP(t)&&(t.rig.fire(),t.life=Math.min(t.life,.3),t.taken=!0)}for(let t of[...se.lures])t.hit>0&&(t.hit-=n),t.hp<=0&&(ro.remove(t.node),se.lures.splice(se.lures.indexOf(t),1));for(let t of[...se.turrets])t.life-=n,t.model==="spellbook"?(t.next-=n,t.next<=0&&t.life>.3&&(t.next=e.spellbook.interval,hS(t,e.spellbook.radius,e.spellbook.push,e.spellbook.stun),he.pulse(),Re("turret_pulse",{id:t.id}))):t.next!==null&&(t.next-=n,t.next<=0&&(t.next=null,hS(t,e.bellstone.radius,e.bellstone.push,e.bellstone.stun),he.toll(),x.shake=Math.max(x.shake,.25),Re("bellstone_tolled",{id:t.id}))),t.life<=0&&(ro.remove(t.node),se.turrets.splice(se.turrets.indexOf(t),1))}var SP=new Set(["playing","paused","tutorial","story","relic","bag","won","lost"]);function MS(n,e){ro.visible=SP.has(x.state);let t=s=>{let r=s.realm===x.realm;return s.rig.root.visible=r,s.ring.visible=!r,r};for(let s of se.pickups)t(s),s.rig.tick(e),s.taken||(s.node.visible=s.life>wP()||Math.sin(e*18)>-.2);for(let s of se.lures)t(s),s.rig.tick(e),s.rig.root.scale.setScalar(.55+.45*Math.max(.15,s.hp/s.max)+(s.hit>0?.06:0));for(let s of se.turrets)t(s),s.rig.tick(e);for(let s of[...se.lures,...se.turrets])EP(s,n,e);TP(e);let i=se.bubble>0;if(Hl.visible=zl.visible=i,i){let s=1+Math.sin(e*3)*.03;Hl.position.set(x.pos.x,.85,x.pos.y),zl.position.copy(Hl.position),Hl.scale.setScalar(s),zl.scale.setScalar(s),zl.rotation.y=e*.6}}var wP=()=>R.items.pickupFade;function EP(n,e,t){if(!n.area)return;let i=n.realm===x.realm,{edge:s,fill:r,wave:o}=n.area.userData,a=n.life!==void 0?Math.min(1,n.life/.6):1;n.born===void 0&&(n.born=t);let l=(t*.22+n.id*.37)%1,c=l<.3?Math.sin(l/.3*Math.PI):0,u=Math.max(c,1-(t-n.born)/2.2,n.wave>=0?1-n.wave:0,.08);if(s.material.opacity=(i||!ap(n.model)?.5:.18)*Math.min(1,u)*a,s.rotation.z=t*.12*(n.id%2?1:-1),n.wave>=0){n.wave+=e/.35;let h=Math.min(1,n.wave);o.scale.setScalar(Math.max(.05,h)),o.material.opacity=(i?.8:.25)*(1-h),n.wave>=1&&(n.wave=-1)}else o.material.opacity=0}function TP(n){let e=se.preview&&(x.state==="bag"||x.state==="paused")?se.preview:null;if(Gl.visible=!!e,!e)return;let t=Px(e),i=ap(e)?x.pos.clone().addScaledVector(x.facing,R.items.lure.offset):x.pos,{edge:s}=Gl.userData,r=x.realm?Ce.lavender:Ce.amber;s.material.color.set(r),s.material.opacity=.55;let o=_S(t);s.material.map!==o&&(s.material.map=o,s.material.needsUpdate=!0),s.rotation.z=n*.12,Gl.position.set(i.x,0,i.y),Gl.scale.setScalar(t)}var Bx={};ai(Bx,{BREAK_TICKS:()=>RP,BUDGET:()=>ca,CHALLENGE_IDS:()=>Jn,DELIVERY_EVERY_PRACTICE:()=>wS,DELIVERY_SPOTS:()=>Cs,HUNT:()=>Pn,LAUNCH_DATE:()=>kx,OT_VERSION:()=>Ox,PRACTICE_ROUND_TICKS:()=>CP,ROUNDS:()=>vr,ROUND_TICKS:()=>AP,SCORE_POLICIES:()=>ua,SOUL:()=>Ln,STD:()=>oo,TICKS_PER_SEC:()=>Wl,WARD:()=>Ux,buildDefinition:()=>ha,challengeEntry:()=>NP,dailyFor:()=>lo,dailySeed:()=>ku,dayIndex:()=>SS,dayNumber:()=>Dx,fnv:()=>ao,utcDate:()=>Is,validate:()=>ES});var Ox=1,kx="2026-12-07",Wl=60,AP=3600,RP=180,vr=3,CP=900,oo=Object.freeze({speedMul:[.95,1.05,1.15],waveEvery:[8,7,6],cap:65,capOvercharged:110,windup:.45,minDist:3,hearts:3}),Ln=Object.freeze({pursuitPer:.015,pursuitCap:30,pickup:.9,bank:1.3,scatterLock:1.2,deliveryEvery:15,tiers:Object.freeze([[15,8],[10,6],[5,5],[1,4]])}),Cs=Object.freeze([[-6.5,-4.5],[6.5,4.5],[6.5,-4.5],[-6.5,4.5]]),Ux=Object.freeze({dps:4}),Pn=Object.freeze({rangedCap:[3,4,5],meleeCap:[0,2,3],rangedAsk:[4,5,6],meleeAsk:[2,3,3],retreat:[.7,.75,.8],interval:[2.5,2.2,1.9],windup:.35,shotSpeed:[.78,.91,1.04],retreatBelow:4.9,holdBelow:7.1,fireRange:8.5,approach:3,shotLife:4,lingerAfterBlock:.5}),ca=Object.freeze({dashes:8,formationAt:[0,20,40],size:6,cols:3,gap:1.3}),IP={hearts:1},Fx=[{id:"chain_reaction",day:1,stage:"old_churchyard",objective:{kind:"survive"},score:"chain",wave:[3,5,6]},{id:"outrun_the_dead",day:2,stage:"forgotten_gardens",objective:{kind:"survive"},score:"outrun",wave:[3,4,5],pursuit:"walk"},{id:"ghost_hunt",day:3,stage:"catacombs",objective:{kind:"survive"},score:"hunt",hunt:!0},{id:"tools_of_the_trade",day:4,stage:"last_ward",objective:{kind:"wards"},score:"wards",wave:[4,5,7],loadout:{lure_brass:2,spellbook:1,bellstone:1}},{id:"high_stakes",day:5,stage:"hollow_grounds",objective:{kind:"souls",shrine:"center"},score:"stakes",wave:[3,5,6]},{id:"running_on_empty",day:6,stage:"old_churchyard",objective:{kind:"budget"},score:"budget",budget:!0},{id:"night_watch",day:7,stage:"last_ward",objective:{kind:"wards"},score:"wards",wave:[4,5,7]},{id:"overcharged",day:8,stage:"old_churchyard",objective:{kind:"survive"},score:"chain",wave:[6,8,10],cap:oo.capOvercharged,dash:{cooldownMul:.35/.8,distMul:1.45}},{id:"special_delivery",day:9,stage:"hollow_grounds",objective:{kind:"souls",shrine:"rotate"},score:"delivery",wave:[3,5,6]},{id:"one_foot_in_the_grave",day:10,stage:"old_churchyard",objective:{kind:"survive"},score:"foot",wave:[2,3,4],...IP,melee:!0}],Jn=Fx.map(n=>n.id),ua=Object.freeze({chain:["score","bestChain","kills"],foot:["score","kills","hp"],hunt:["kills","score","hp"],budget:["kills","unusedDashes","score"],wards:["wardMilli","score"],stakes:["weighted","banked","hp"],delivery:["banked","hp","score"],outrun:["score","kills","hp"]});function ao(n,e=2166136261){for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}var Dx=n=>Math.floor(Date.UTC(+n.slice(0,4),+n.slice(5,7)-1,+n.slice(8,10))/864e5),Is=(n=Date.now())=>new Date(n).toISOString().slice(0,10),SS=(n,e=kx)=>((Dx(n)-Dx(e))%Jn.length+Jn.length)%Jn.length,ku=(n,e=1)=>(ao(`gs-overtime:${e}:${n}`)^1831565813)>>>0;function ha(n,{seed:e,date:t=null,practice:i=!1}={}){let s=Fx.find(a=>a.id===n);if(!s)throw new Error(`unknown challenge ${n}`);let r=[0,1,2].map(a=>{let l={speedMul:oo.speedMul[a],waveEverySec:oo.waveEvery[a]};return s.wave&&(l.wave=s.wave[a]),s.hunt&&Object.assign(l,{rangedCap:Pn.rangedCap[a],meleeCap:Pn.meleeCap[a],rangedAsk:Pn.rangedAsk[a],meleeAsk:Pn.meleeAsk[a],retreat:Pn.retreat[a],shotInterval:Pn.interval[a],shotSpeed:Pn.shotSpeed[a]}),s.pursuit==="walk"&&(l.pursuitSpeed="walk"),l}),o={id:n,version:1,date:t,stageId:s.stage,seed:(e??ku(t||kx))>>>0,roundTicks:i?900:3600,breakTicks:180,practice:i,hearts:s.hearts??oo.hearts,loadout:{...s.loadout||{}},roundOverrides:r,spawnPolicy:{cap:s.cap??oo.cap,windup:oo.windup,minDist:oo.minDist,melee:!!s.melee,formations:!!s.budget,hunt:!!s.hunt},objective:{...s.objective,...s.budget?{dashes:ca.dashes}:{},...s.objective.shrine==="rotate"?{every:i?wS:Ln.deliveryEvery}:{}},scorePolicy:s.score,dash:s.dash?{...s.dash}:null};return ES(o),o.hash=ao(JSON.stringify(o)).toString(16).padStart(8,"0"),Object.freeze(o)}var wS=3.75,PP=["old_churchyard","forgotten_gardens","catacombs","last_ward","hollow_grounds"],LP={wards:["last_ward"],souls:["hollow_grounds"]};function ES(n){let e=i=>{throw new Error(`invalid overtime definition ${n.id}: ${i}`)};PP.includes(n.stageId)||e(`stage ${n.stageId}`);let t=LP[n.objective.kind];t&&!t.includes(n.stageId)&&e(`objective ${n.objective.kind} on ${n.stageId}`),(!(n.roundTicks>0)||!(n.breakTicks>0))&&e("timings"),(!(n.spawnPolicy.cap>0)||!(n.spawnPolicy.windup>0))&&e("caps"),n.roundOverrides.length!==3&&e("rounds"),ua[n.scorePolicy]||e(`score policy ${n.scorePolicy}`);for(let i of Object.keys(n.loadout))["lure_paper","lure_brass","lure_spirit","spellbook","bellstone"].includes(i)||e(`loadout ${i}`);for(let i of n.roundOverrides)(!(i.speedMul>0)||!(i.waveEverySec>0))&&e("round override");return n}function lo(n){let e=Jn[SS(n)];return ha(e,{seed:ku(n),date:n})}var NP=n=>Fx.find(e=>e.id===n);var Vx={};ai(Vx,{better:()=>Gx,compare:()=>Uu,depositQuarters:()=>Hx,makeResult:()=>zx,primaryText:()=>fp,rankRows:()=>Fu,tupleFor:()=>dp});var Hx=n=>{for(let[e,t]of Ln.tiers)if(n>=e)return n*t;return 0};function dp(n,e){return ua[n].map(t=>Math.round(e[t]??0))}var zx=(n,e,t,i)=>({done:!!e,ticks:t,tuple:dp(n,i),policy:n});function Uu(n,e){if(n.done!==e.done)return n.done?-1:1;if(!n.done&&n.ticks!==e.ticks)return n.ticks>e.ticks?-1:1;let t=Math.max(n.tuple.length,e.tuple.length);for(let i=0;i<t;i++){let s=n.tuple[i]??0,r=e.tuple[i]??0;if(s!==r)return s>r?-1:1}return 0}var Gx=(n,e)=>Uu(n,e)<0;function Fu(n){let e=[...n].sort((i,s)=>Uu(i.result,s.result)||(i.id<s.id?-1:i.id>s.id?1:0)),t=0;return e.map((i,s)=>((s===0||Uu(e[s-1].result,i.result)!==0)&&(t=s+1),{...i,rank:t}))}function fp(n,e){let t=e.tuple[0];return n==="stakes"?(t/4).toFixed(2).replace(/\.?0+$/,""):String(n==="wards"?Math.round(t/1e3):t)}var Xx=60,qx=1/Xx,k={on:!1,phase:"idle",def:null,round:0,t:0,active:0,n:0,wave:0,nextWave:0,pursuit:1,dashesLeft:0,unused:0,banked:0,weighted:0,shrine:0,shrineT:0,rounds:[],result:null,hash:0,log:[],events:[],lastIn:[NaN,NaN],rng:null,replay:!1,runId:null,ranked:!1,gen:0},_i={finish:()=>{},toast:()=>{},popup:()=>{},results:()=>{},restart:null},xi=()=>k.def?.objective.kind,DP=()=>Vn.find(n=>n.id===k.def.stageId),mp=()=>k.def.roundOverrides[Math.min(2,k.round)];var gp=()=>k.on&&k.def?.dash?k.def.dash.cooldownMul:1,xp=()=>k.on&&k.def?.dash?k.def.dash.distMul:1,CS=()=>!(k.on&&k.phase==="round"&&xi()==="budget"&&k.dashesLeft<=0),IS=()=>!k.on||k.phase==="round";function PS(){k.on&&(FP(),k.phase==="round"&&xi()==="budget"&&(k.dashesLeft=Math.max(0,k.dashesLeft-1)))}var LS=()=>mp(),OP=["enemy_spawned","enemy_banished","player_damaged","dash_started","item_used","ward_destroyed","ot_banked","ot_scatter","ot_round_started","ot_round_ended","ot_shot"],Bu=[],kP=()=>k.n;function UP(){Bu.forEach(n=>n()),Bu=[];for(let n of OP)Bu.push(Vt(n,e=>{k.hash=ao(`${n}|${kP()}|${e.id??""}|${e.realm??""}|${e.combo??""}|${e.n??""}`,k.hash)}))}function $x(n,e,t){k.on&&!k.replay&&k.phase!=="idle"&&k.log.push([k.n,n,e,t])}function NS(n,e){(k.lastIn[0]!==n||k.lastIn[1]!==e)&&(k.lastIn=[n,e],$x("m",n,e))}function FP(){$x("d",x.facing.x,x.facing.y)}function DS(n){$x("i",n,0)}function OS(n){k.gen++,Ts(3),R.player.maxHp=n.hearts;let e=Object.values(n.loadout).reduce((i,s)=>i+s,0)*3;R.items.cap=Math.max(R.items.cap,e),Object.assign(k,{on:!0,def:n,phase:"loading",round:0,t:0,n:0,active:0,wave:0,nextWave:0,pursuit:1,unused:0,banked:0,weighted:0,shrine:0,shrineT:0,rounds:[],result:null,hash:2166136261,log:[],events:[],lastIn:[NaN,NaN],rng:Zr((n.seed^946669)>>>0),dashesLeft:0}),k.runId=k.runId??null,UP();let t=DP();Jo(t),dr(t.id),N.on=!1,N.level=null,N.phase="play",N.wards=xi()==="wards"?hr.map(([i,s],r)=>({id:r,x:i,z:s,hp:R.campaign.wardHp,alive:!0})):[];for(let i of N.souls.orbs)Le.remove(i.node);N.souls={carried:0,banked:0,orbs:[],lock:0},x.hp=n.hearts,x.score=0,x.banished=0,x.maxCombo=0,x.pos.set(t.start[0],t.start[1]),x.facing.set(t.facing[0],t.facing[1]),Re("ot_stage_started",{id:t.id}),Re("ot_run_started",{id:n.id,version:n.version,seed:n.seed,hash:n.hash,practice:n.practice}),kS(0)}function co(n=3){if(!(!k.on&&k.phase==="idle")){k.on=!1,k.phase="idle",k.gen++,Bu.forEach(e=>e()),Bu=[],[...Me.enemies].forEach(Zn);for(let e of Me.projectiles)Le.remove(e.node);Me.projectiles=[],Vl();for(let e of N.souls.orbs)Le.remove(e.node);N.souls={carried:0,banked:0,orbs:[],lock:0},N.wards=[],Re("ot_stage_started",{id:null}),Ts(n)}}function kS(n){k.round=n,k.phase="round",k.t=0,k.wave=0,k.nextWave=0,[...Me.enemies].forEach(Zn);for(let e of Me.projectiles)Le.remove(e.node);Me.projectiles=[],Vl(),x.combo=0,x.comboTimer=0,x.dashCd=0,x.dashRemaining=0,x.invuln=0,x.dashHit.clear(),x.hitStop=0,k.dashesLeft=k.def.objective.dashes??0;for(let[e,t]of Object.entries(k.def.loadout))hp(e,t);k.shrine=n%Cs.length,k.shrineT=0,Re("ot_round_started",{round:n+1,n:n+1}),_i.toast?.("round",n)}var TS=.9;function Wx(n,e,t=k.def.spawnPolicy.minDist){let i=R.arena,s=k.rng,r=null;for(let o=0;o<36;o++){let a=s.int(4),l=s.range(-1,1),c=new ne(a<2?(a?1:-1)*(i.x-TS):l*(i.x-1.2),a<2?l*(i.z-1.2):(a===2?-1:1)*(i.z-TS));if(r=c,!(Jt(c,n,.5)||c.distanceTo(x.pos)<t)&&!(o<24&&e.some(u=>u.distanceTo(c)<1)))return c}for(let o=-i.x+1.2;o<=i.x-1.2;o+=1.1)for(let a=-i.z+1.2;a<=i.z-1.2;a+=1.1){let l=new ne(o,a);if(!Jt(l,n,.5)&&l.distanceTo(x.pos)>=t)return l}return r}var BP=()=>R.enemy.wandererSpeed;function pp(n,e,t={}){let i=k.def.spawnPolicy,s=mp(),r=tn({wisp:!!t.hunter,realm:n,pos:e});r.spawn=i.windup;let o=s.pursuitSpeed==="walk",a=o?R.player.speed:BP()*s.speedMul;return xi()==="wards"?(r.ward=!0,r.wardSpeed=a,r.dps=Ux.dps,r.atk=R.campaign.wardWindup):t.hunter||(r.spd=a,o&&(r.pursue=!0)),k.hash=ao(`sp|${k.n}|${r.id}|${Math.round(e.x*1e3)}|${Math.round(e.y*1e3)}`,k.hash),t.hunter&&(r.hunter={wind:0,cool:1+r.id%5*.3,commit:0,heading:null,side:r.id%2?1:-1,stuck:0,lateral:0}),r}var AS=n=>Me.enemies.reduce((e,t)=>e+(n(t)?1:0),0);function RS(){let n=k.def.spawnPolicy,e=mp(),t=n.cap,i=[],s=(k.wave+k.round)%2;if(n.hunt){let r=Math.min(e.rangedAsk,e.rangedCap-AS(a=>a.hunter)),o=Math.min(e.meleeAsk,e.meleeCap-AS(a=>!a.hunter));for(let a=0;a<r&&Me.enemies.length<t;a++){let l=(a+s)%2,c=Wx(l,i,6);i.push(c),pp(l,c,{hunter:!0})}for(let a=0;a<o&&Me.enemies.length<t;a++){let l=(a+s)%2,c=Wx(l,i);i.push(c),pp(l,c)}return}if(n.formations)return zP();for(let r=0;r<e.wave&&!(Me.enemies.length>=t);r++){let o=(r+s)%2,a=Wx(o,i);i.push(a),pp(o,a)}}var HP=[[-6.5,-3.5],[6.5,-3.5],[-6.5,3.5],[6.5,3.5],[0,-5],[0,5],[-7.5,0],[7.5,0]];function zP(){let n=ca,e=(k.wave+k.round+1)%2,t=HP.map(([a,l])=>new ne(a,l)).filter(a=>!Jt(a,e,1)).sort((a,l)=>l.distanceTo(x.pos)-a.distanceTo(x.pos)),i=t[k.rng.int(Math.min(3,t.length))]||t[0]||new ne(0,-4),s=x.pos.clone().sub(i),r=s.length()||1;s.multiplyScalar(1/r);let o=new ne(-s.y,s.x);for(let a=0;a<2;a++)for(let l=0;l<n.cols;l++){let c=i.clone().addScaledVector(o,(l-(n.cols-1)/2)*n.gap).addScaledVector(s,(a-.5)*n.gap);c.x=Je.clamp(c.x,-R.arena.x+1,R.arena.x-1),c.y=Je.clamp(c.y,-R.arena.z+1,R.arena.z-1),pp(e,c)}}function US(n,e){let t=Mt.soul_orb?Mt.soul_orb.clone(!0):new Ne(new Do(.18,8,6),new je({color:12165608}));return t.position.set(n,.1,e),t.userData.soul=!0,Le.add(t),t}function Hu(){return xi()!=="souls"?null:k.def.objective.shrine==="rotate"?Cs[k.shrine%Cs.length]:[0,0]}var FS=()=>k.def?.objective.shrine==="rotate"?Math.max(0,k.def.objective.every-k.shrineT*qx):null,BS=()=>N.wards.reduce((n,e)=>n+Math.max(0,Math.round(e.hp*1e3)),0),zu=(...n)=>{k.on&&k.events.push(n)};function HS(n){k.on&&(zu("k",k.n,x.combo),!(xi()!=="souls"||x.hp<=0)&&N.souls.orbs.push({x:n.pos.x,z:n.pos.y,node:US(n.pos.x,n.pos.y),id:n.id}))}function zS(){let n=N.souls;if(!k.on||(zu("h",k.n),xi()!=="souls"||n.carried<=0))return;let e=n.carried;n.carried=0,n.lock=Ln.scatterLock;for(let t=0;t<e;t++){let i=t/e*Math.PI*2,s=Je.clamp(x.pos.x+Math.cos(i)*1.4,-R.arena.x+1,R.arena.x-1),r=Je.clamp(x.pos.y+Math.sin(i)*1.4,-R.arena.z+1,R.arena.z-1);n.orbs.push({x:s,z:r,node:US(s,r),id:`s${t}`})}Re("ot_scatter",{n:e})}function GP(){let n=N.souls;if(n.lock=Math.max(0,n.lock-qx),n.lock<=0)for(let t of[...n.orbs])Math.hypot(t.x-x.pos.x,t.z-x.pos.y)<=Ln.pickup&&(n.carried++,Le.remove(t.node),n.orbs=n.orbs.filter(i=>i!==t));let e=Hu();if(n.carried>0&&Math.hypot(x.pos.x-e[0],x.pos.y-e[1])<=Ln.bank){let t=n.carried;n.carried=0,n.banked+=t,k.banked+=t,k.def.objective.shrine==="center"&&(k.weighted+=Hx(t)),zu("b",k.n,t),Re("ot_banked",{n:t,x:e[0],z:e[1]})}k.pursuit=1+Ln.pursuitPer*Math.min(n.carried,Ln.pursuitCap)}function GS(){if(!k.on||k.phase!=="round")return;let n=mp(),e=k.def.spawnPolicy,t=k.def.roundTicks,i=t/3600;if(xi()==="souls"&&k.def.objective.shrine==="rotate"&&(k.shrineT++,k.shrineT*qx>=k.def.objective.every-1e-9&&(k.shrineT=0,k.shrine=(k.shrine+1)%Cs.length)),e.formations){ca.formationAt.some(s=>Math.round(s*Xx*i)===k.t)&&(RS(),k.wave++);return}k.t===k.nextWave&&(RS(),k.wave++,k.nextWave=k.t+Math.max(1,Math.round(n.waveEverySec*Xx*(t===3600?1:i))))}function VS(){if(!(!k.on||x.state!=="playing")){if(k.n++,k.phase==="break"){++k.t>=k.def.breakTicks&&kS(k.round+1);return}if(k.phase==="round"){if(xi()==="souls"&&GP(),xi()==="wards"&&!N.wards.some(n=>n.alive)){yp(!1,"wards");return}k.t++,k.active++,k.t>=k.def.roundTicks&&VP()}}}function VP(){xi()==="budget"&&(k.unused+=k.dashesLeft),k.rounds.push({round:k.round+1,..._p(),dashesLeft:k.dashesLeft}),xi()==="wards"&&zu("w",k.n,BS()),Re("ot_round_ended",{round:k.round+1,n:k.round+1}),[...Me.enemies].forEach(Zn);for(let n of Me.projectiles)Le.remove(n.node);if(Me.projectiles=[],Vl(),x.combo=0,x.comboTimer=0,k.round+1>=3){yp(!0,"complete");return}k.phase="break",k.t=0,_i.toast?.("break",k.round+1)}function _p(){return{score:x.score,bestChain:x.maxCombo,kills:x.banished,hp:x.hp,unusedDashes:k.unused,banked:k.banked,weighted:k.weighted,wardMilli:N.wards.reduce((n,e)=>n+Math.max(0,Math.round(e.hp*1e3)),0)}}function yp(n,e){if(k.phase==="done")return;k.phase="done";let t=_p();xi()==="wards"&&zu("w",k.n,BS()),!n&&k.rounds.length<k.round+1&&k.rounds.push({round:k.round+1,...t,dashesLeft:k.dashesLeft,partial:!0}),k.result={...zx(k.def.scorePolicy,n,k.active,t),reason:e,stats:t,rounds:k.rounds.map(i=>({...i})),hash:k.hash>>>0,events:k.events,endTick:k.n,id:k.def.id,version:k.def.version,defHash:k.def.hash,seed:k.def.seed,practice:k.def.practice},Re("ot_run_ended",{won:n,reason:e,n:k.active}),_i.finish(n,e)}var Yx=()=>k.round+1,Kx=()=>k.phase==="round"?k.def.roundTicks-k.t:k.phase==="break"?k.def.breakTicks-k.t:0,WS=()=>lo(Is());var jx=(n,e,t)=>{let i=new Ne(new ti(n,e,40),new je({color:t,transparent:!0,opacity:.8,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.06,i.visible=!1,Le.add(i),i},WP=Cs.map(([n,e])=>{let t=Mt.soul_shrine?Mt.soul_shrine.clone(!0):new Pe;t.position.set(n,0,e),t.visible=!1,Le.add(t);let i=new xt(6287576,14,7,1.5);i.position.set(n,1.6,e),i.visible=!1,Le.add(i);let s=jx(Ln.bank-.12,Ln.bank,6287576),r=jx(Ln.bank-.06,Ln.bank,9141133);return s.position.set(n,.06,e),r.position.set(n,.055,e),{model:t,light:i,r:s,faint:r}}),vp=jx(Ln.bank-.12,Ln.bank,6287576);vp.position.set(0,.06,0);Vt("ot_banked",n=>wn(null,n.x,1.2,n.z,{n:30,color:6287576}));function XS(n){let e=k.on&&k.def?.objective.kind==="souls",t=e&&k.def.objective.shrine==="rotate";for(let s of Bf)s.visible=!t;vp.visible=e&&!t,vp.visible&&(vp.material.opacity=.55+Math.sin(n*3)*.2);let i=t?Hu():null;WP.forEach((s,r)=>{let o=t&&i[0]===Cs[r][0]&&i[1]===Cs[r][1];s.model.visible=s.light.visible=s.r.visible=o,s.faint.visible=t&&!o,o&&(s.r.material.opacity=.55+Math.sin(n*5)*.3)})}var Gu={};function qP(n,e){let t=n+","+e;if(Gu[t])return Gu[t];let i=new Pe;i.visible=!1,i.position.set(n,0,e),Le.add(i);let s=new Ne(new ti(.95,1.25,24),new je({color:16758875,transparent:!0,opacity:.85,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.05,i.add(s);let r=new Ne(new Yi(.95,24),new je({color:16758875,transparent:!0,opacity:.18,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.04,i.add(r),Ct(i,0,.6,0,{color:16758875,size:3.2,kind:"magic",opacity:.5}),es(i,n,.1,e,{rate:14,color:16769690,color2:16751164,r:1.1,rise:1.4,w:2.4,life:1.6}),Gu[t]={g:i,ring:s}}var qS=()=>{for(let n in Gu)Gu[n].g.visible=!1};Vt("level_started",qS);function $S(n,e){if(qS(),!e||N.phase!=="exit")return;let t=qP(e.exit[0],e.exit[1]);t.g.visible=!0,t.ring.scale.setScalar(1+Math.sin(n*3)*.06),t.ring.material.opacity=.7+Math.sin(n*3)*.15}var Vu=[];Vt("level_started",()=>{Vu.length=0});Vt("ot_stage_started",()=>{Vu.length=0});Vt("ward_destroyed",n=>{let e=N.wards[n.id];e&&wn(null,e.x,1.4,e.z,{n:40,color:16751164})});var bp=[];function YP(n){if(bp[n])return bp[n];let e=new Pe;e.visible=!1,e.renderOrder=50,Le.add(e);let t=(o,a,l)=>{let c=new Ne(new Nt(o,.16),new je({color:a,transparent:!0,depthTest:!1,depthWrite:!1}));return c.position.z=l,c.renderOrder=50+l*100,e.add(c),c},i=t(1.5,1183258,0),s=t(1.38,3811908,.001),r=t(1.38,7331978,.002);return bp[n]={g:e,edge:i,back:s,fill:r,flash:0}}var KP=new de(7331978),jP=new de(15905626),ZP=new de(14698575),JP=new de(16777215);function QP(n){let e=R.campaign.wardHp;N.wards.forEach((t,i)=>{let s=YP(i),r=Vu[i];if(r&&t.hp<r.hp&&(s.flash=1),s.flash=Math.max(0,s.flash-n*4),!t.alive||t.hp>=e-.01)return;let o=Math.max(0,Math.min(1,t.hp/e));s.g.visible=!0,s.g.position.set(t.x,2.6,t.z),s.g.quaternion.copy(Sn.quaternion),s.fill.scale.x=Math.max(.001,o),s.fill.position.x=-.69*(1-o),s.fill.material.color.copy(o>.5?KP:o>.25?jP:ZP).lerp(JP,s.flash*.7),s.g.scale.setScalar(1.35*(1+s.flash*.15))})}function YS(n,e,t){for(let i of bp)i&&(i.g.visible=!1);t?.kind==="wards"&&(QP(e),N.wards.forEach((i,s)=>{let r=i.alive?i.hp>50?"intact":"damaged":"broken",o=Vu[s];(!o||o.state!==r)&&jo(s,r),o&&i.hp<o.hp&&n-(o.spark||0)>.3&&(wn(null,i.x,1,i.z,{n:5,color:16758875}),o.spark=n),Vu[s]={state:r,hp:i.hp,spark:o?.spark||0}}))}Vt("souls_banked",()=>wn(null,0,1.2,0,{n:30,color:6287576}));var Mp=[];function tL(n){for(;Mp.length<=n;){let e=Mt.soul_orb.clone(!0);e.scale.setScalar(.7),Le.add(e),Mp.push(e)}return Mp[n]}function KS(n,e){let t=N.souls;for(let s of t?.orbs||[])s.node&&(s.node.position.y=.1+Math.sin(n*3+s.x)*.08,s.node.rotation.y=n*2+s.z);let i=e?.kind==="souls"?Math.min(12,t.carried):0;Mp.forEach((s,r)=>{s.visible=r<i});for(let s=0;s<i;s++){let r=tL(s),o=n*2.2+s/i*Math.PI*2,a=.75+s%2*.15;r.visible=!0,r.position.set(x.pos.x+Math.cos(o)*a,.7+Math.sin(n*3+s)*.12,x.pos.y+Math.sin(o)*a)}}var w_={};ai(w_,{bossHit:()=>$p,bossIntangible:()=>Ql,bossPhase:()=>Jl,clear:()=>FL,hudLine:()=>$L,init:()=>BL,popDecoy:()=>Yp,snapshot:()=>S_,sweepAngle:()=>rh,tick:()=>XL});var ht={level:null,round:0,phase:"idle",waited:0},da=()=>ht.level?.rounds.length??0;function Sp(){Object.assign(ht,{level:null,round:0,phase:"idle",waited:0})}function jS(n){Object.assign(ht,{level:n,round:0,phase:"idle",waited:0}),ZS(0)}function iL([n,e]){let t=R.arena.enemyPad+.4,i=R.night.spawnMinDist,s=a=>(a.x=Je.clamp(a.x,-R.arena.x+t,R.arena.x-t),a.y=Je.clamp(a.y,-R.arena.z+t,R.arena.z-t),a),r=s(new ne(n,e));if(r.distanceTo(x.pos)>=i)return r;let o=r.clone().sub(x.pos);return o.lengthSq()<1e-6&&o.set(-x.pos.x||1,-x.pos.y||0),s(r.copy(x.pos).addScaledVector(o.normalize(),i+.01)),r.distanceTo(x.pos)<i&&s(r.set(-r.x,-r.y)),r}function ZS(n){ht.round=n,ht.phase="active",ht.waited=0;let e=FM(ht.level.rounds[n].spawns,n).map(t=>tn({wisp:t.kind==="wisp",kind:t.kind,realm:t.realm,pos:iL(t.pos)}).id);Re("round_started",{round:n+1,total:da(),ids:e})}function JS(n){if(ht.phase==="active"){if(Me.enemies.length>0)return null;if(Re("round_cleared",{round:ht.round+1,total:da()}),ht.round+1>=da())return ht.phase="complete",Re("level_cleared",{level:ht.level.id}),"complete";ht.phase="intermission",ht.waited=0,Re("intermission_started",{next:ht.round+2,seconds:R.night.intermission})}else ht.phase==="intermission"&&(ht.waited+=n,ht.waited>=R.night.intermission-1e-9&&ZS(ht.round+1));return null}var QS=()=>ht.phase==="intermission";var sL=n=>{let e=Math.ceil(Math.max(0,n)/60);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`},e1=()=>k.phase==="round"||k.phase==="break"?sL(Kx()):"0:00";function t1(){let n=oe.ot.hud;if(k.phase==="break")return yt(n.next,{n:Yx()+1,s:Math.max(1,Math.ceil(Kx()/60))});let e=yt(n.round,{n:Yx(),total:3}),t=k.def.objective.kind,i="";if(t==="wards")i=yt(n.pillars,{n:Math.round(N.wards.reduce((s,r)=>s+Math.max(0,r.hp),0))});else if(t==="souls"){let s=FS();i=s==null?yt(n.souls,{c:N.souls.carried,b:k.banked}):yt(n.shrine,{s:Math.ceil(s)})+" "+N.souls.carried+"/"+k.banked}else t==="budget"?i=yt(n.dashes,{n:k.dashesLeft,max:k.def.objective.dashes??ca.dashes}):k.def.scorePolicy==="hunt"&&(i=yt(n.kills,{n:x.banished}));return i?`${e} ${i}`:e}var rL=["neutral","happy","joyful","excited","cheerful","proud","confident","curious","thinking","puzzled","surprised","startled","shocked","amazed","concerned","worried","anxious","nervous","scared","panicked","overwhelmed","sad","disappointed","hurt","crying","heartbroken","lonely","melancholic","angry","frustrated","irritated","determined","serious","relieved","sleepy"];function oL(n){let e=rL.indexOf(n);return e<0?0:e}function wp(n){let e=oL(n),t=e%7,i=Math.floor(e/7);return`${t/6*100}% ${i/4*100}%`}var a1=()=>null,l1=n=>{a1=n},ln=n=>document.getElementById(n),Ie={hearts:ln("hearts"),clock:ln("clock"),phase:ln("phase"),bar:ln("barfill"),lantern:ln("lanternbox"),realm:ln("realm"),score:ln("score"),combo:ln("combo"),overlay:ln("overlay"),note:ln("note"),story:ln("story"),cutscene:ln("cutscene"),sceneloop:ln("sceneloop"),sceneload:ln("sceneload"),pops:ln("pops"),ground:ln("groundtag"),pause:ln("pausebtn"),cross:ln("crossbtn"),bag:ln("bagbtn"),items:ln("itembar")},c1=0,Wu="",Ap=()=>(performance.now()-c1)/1e3;function Kt(n,{interactive:e=!1,cls:t=""}={}){c1=performance.now(),Wu&&Ie.overlay.classList.remove(Wu),Wu=n?t:"",Wu&&Ie.overlay.classList.add(Wu),Ie.overlay.innerHTML=n||"",Ie.overlay.classList.toggle("show",!!n),Ie.overlay.classList.toggle("interactive",!!n&&e),document.body.classList.toggle("menu",!!n)}var Xu=0,Tp=0;function uo(n,e=4){clearTimeout(Tp),Ie.note.innerHTML=`<span class="kit-banner note-toast">${n}</span>`,Ie.note.classList.remove("tip"),Ie.note.classList.add("show"),Xu=e}function u1(n,e="neutral"){let t=oe.hud;clearTimeout(Tp),Ie.note.innerHTML=`<div class="kit-panel note-tip"><span class="avatar note-face" data-mood="${e}" style="background-position:${wp(e)}"></span>
    <div class="note-body"><div class="note-text">${n}</div>
    <div class="tip-prompt" hidden>${_l(t.continueKey,t.continueTap,t.continueSuffix)}</div></div></div>`,Ie.note.classList.add("show","tip"),Xu=0,Tp=setTimeout(()=>{let i=Ie.note.querySelector(".tip-prompt");i&&(i.hidden=!1)},bf)}function fa(){clearTimeout(Tp),Ie.note.classList.remove("show"),Xu=0}function h1(n){Xu>0&&(Xu-=n)<=0&&Ie.note.classList.remove("show")}function t_(){let n=(uu-x.timeLeft)/uu*180,e=9+Math.floor(n/60),t=Math.floor(n%60),i=e>=12?"AM":"PM";return e>12&&(e-=12),`${e}:${String(t).padStart(2,"0")} ${i}`}var Zx=oe.phases.map(n=>[n.until,n.label]);function aL(){let n=a1();return n||(x.mode==="night"&&ht.level?ht.phase==="intermission"?yt(oe.rounds.next,{s:Math.max(1,Math.ceil(R.night.intermission-ht.waited))}):yt(oe.rounds.label,{n:ht.round+1,total:da()}):x.mode==="overtime"&&k.on?t1():(Zx.find(e=>x.elapsed<e[0])||Zx[Zx.length-1])[1])}var Jx=new L;function Rp(n,e,t){Jx.set(n,e,t).project(Sn);let i=Wo.getBoundingClientRect();return[i.left+(Jx.x*.5+.5)*i.width,i.top+(-Jx.y*.5+.5)*i.height]}function Xl(n,e,t,i=900){let s=document.createElement("div");s.className="pop"+(t?" big":"")+(i>900?" hold":""),s.innerHTML=e,i>900&&(s.style.animationDuration=`${i}ms`);let[r,o]=Rp(n.x,1.8,n.y);s.style.left=r+"px",s.style.top=o+"px",Ie.pops.appendChild(s),setTimeout(()=>s.remove(),i)}var Ep="";function lL(){let n=Ie.ground;if(!n)return;let t=x.state==="playing"||x.state==="tutorial"?cp():null;if(!t){Ep&&(n.classList.remove("on"),n.textContent="",Ep="");return}let i=lp(t);i!==Ep&&(n.textContent=i,Ep=i);let[s,r]=Rp(t.pos.x,1.35,t.pos.y);n.style.left=`${s}px`,n.style.top=`${r}px`,n.classList.add("on")}var n1="",Qx=-1,i1=-1,s1=-1,r1=-1,o1="",e_=n=>`<span class="spr-${n}"></span>`;function Ps(){lL(),(Qx!==x.hp||r1!==se.bubble)&&(Ie.hearts.innerHTML=Array.from({length:R.player.maxHp},(r,o)=>e_(o<x.hp?"heart":"heart_empty")).join("")+(se.bubble?'<span class="bubpip"></span>':""),r1=se.bubble,Qx>x.hp&&(Ie.hearts.classList.remove("shake"),Ie.hearts.offsetWidth,Ie.hearts.classList.add("shake")),Qx=x.hp);let n=x.mode==="overtime"?`${oe.bag.button} ${yr()}`:`${oe.bag.button} ${yr()}/${R.items.cap}`;n!==o1&&(o1=n,Ie.bag.textContent=n,Ie.bag.classList.toggle("on",!!n));let e=Rt.map((r,o)=>se.inv[r]>0?`<button type="button" class="it" data-use="${r}"><i>${o+1}</i>${oe.items[r].name} <b>x${se.inv[r]}</b></button>`:"").join("");e!==n1&&(n1=e,Ie.items.innerHTML=e),Ie.clock.textContent=x.mode==="overtime"&&k.on?e1():t_(),Ie.phase.textContent=aL();let t=x.dashCd<=0&&x.dashRemaining<=0,i=Math.min(1,1-x.dashCd/(Eb*gp())),s=Math.round(6*i);s!==i1&&(i1=s,Ie.bar.innerHTML=Array.from({length:6},(r,o)=>e_(o<s?"seg_on":"seg_off")).join("")),Ie.lantern.classList.toggle("ready",t),Ie.cross.classList.toggle("ready",t),Ie.cross.style.setProperty("--cd",i*360+"deg"),Ie.cross.classList.toggle("spirit",x.realm===1),s1!==x.realm&&(s1=x.realm,Ie.realm.innerHTML=e_(x.realm?"tag_spirit":"tag_living")),Ie.score.textContent=String(x.score).padStart(6,"0"),Ie.combo.textContent=yt(oe.hud.chain,{n:x.combo}),Ie.combo.classList.toggle("show",x.combo>1)}Ie.items?.addEventListener("click",n=>{let e=n.target.closest("[data-use]");e&&x.state==="playing"&&Ui(e.dataset.use)});var pa={speakers:{caretaker:{name:"Caretaker",avatar:!0},narrator:{name:"",avatar:!1},warden:{name:"Hollow Warden",avatar:!0,sheet:"warden"}},scenes:{intro:{clip:"intro",fadeIn:1,fadeOut:1,lines:[{at:1.4,to:4.8,mood:"neutral",text:"This must be the place."},{at:5,to:8.4,mood:"curious",text:"Night caretaker. No experience necessary."},{at:9,to:12.8,mood:"thinking",text:"Immediate start. Accommodation included."},{at:13.2,to:17.2,mood:"nervous",text:"Should've asked why."}]},overtime:[{mood:"sleepy",text:"That's the end of my shift."},{mood:"frustrated",text:"Apparently nobody told the dead."}],"after:old_churchyard":{loop:"desk-loop",ambience:"candles",lines:[{mood:"neutral",text:"Hello? I'm the new hire."},{mood:"curious",text:"Anyone?"},{mood:"thinking",text:"There's a duty log here."},{who:"narrator",text:"Bell unrung. Keeper wanted."},{mood:"thinking",text:"Same entry. Every single page."},{mood:"curious",text:"Wait. This is the handwriting from my letter."},{mood:"concerned",text:"So where is everyone?"}]},"after:forgotten_gardens":{loop:"spiral-down-loop",ambience:"draft",lines:[{mood:"thinking",text:"Those gardens made absolutely no sense."},{mood:"puzzled",text:"I walked through one gate and came out the other."},{mood:"curious",text:"Wonder if the lantern has something to do with it."},{mood:"anxious",text:"Hello?"},{mood:"nervous",text:"...Never mind."}]},"after:catacombs":{loop:"hall-loop",ambience:"hall",lines:[{who:"narrator",text:"The four pillars were built to contain the dead."},{who:"narrator",text:"An inscription runs along their foundations."},{who:"narrator",text:"Should the last light fail, nothing shall remain buried."},{mood:"concerned",text:"That's reassuring."},{mood:"determined",text:"Better make sure at least one stays lit."}]},"after:last_ward":{loop:"lantern-loop",ambience:"draft",lines:[{mood:"curious",text:"Another lantern?"},{mood:"puzzled",text:"Same flame as mine."},{mood:"thinking",text:"The ghosts aren't afraid of this one."},{mood:"curious",text:"They're drawn to it."},{mood:"thinking",text:"Come to think of it, I've not seen a single ghost come back out of mine."},{mood:"nervous",text:"That's probably a good thing."}]},"after:hollow_grounds":{loop:"stairs-loop",ambience:"candles",lines:[{mood:"thinking",text:"Someone's been lighting these candles."},{mood:"thinking",text:"Maintaining the wards. Keeping the shrine lit."},{mood:"curious",text:"All this time, I thought I was working alone."},{mood:"nervous",text:"Please be the person who signs my timesheet."},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"You came.",music:"boss"},{who:"caretaker",loop:"keeper-idle-loop",mood:"curious",text:"You sent the letter?"},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"A long time ago. I had given up waiting."},{who:"caretaker",loop:"keeper-idle-loop",mood:"neutral",text:"Well, the grounds are clear. All that's left is the bell."},{who:"warden",loop:"warden-idle-loop",mood:"puzzled",text:"Clear?"},{who:"caretaker",loop:"keeper-idle-loop",mood:"neutral",text:"Every last ghost."},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"And where did you send them?"},{who:"caretaker",loop:"keeper-idle-loop",mood:"thinking",text:"Back to the other side, I suppose."},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"Is that what you were told?"},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"Let me see that lantern."},{who:"caretaker",loop:"keeper-idle-loop",mood:"curious",text:"Why?"},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"Because I used to carry one just like it."},{who:"caretaker",loop:"keeper-idle-loop",mood:"curious",text:"You were the caretaker?"},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"I still am."},{who:"caretaker",loop:"keeper-idle-loop",mood:"puzzled",text:"Then what am I doing here?"},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"Making the same mistake I did."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"serious",text:"Give me the lantern."},{who:"caretaker",loop:"keeper-idle-loop",mood:"nervous",text:"I'm starting to think this wasn't a job interview."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"serious",text:"Please. Before it's too late."},{who:"caretaker",loop:"keeper-idle-loop",mood:"scared",text:"I can't seem to let go."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"melancholic",text:"...Neither could I."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"serious",text:"Forgive me."}]},ending:{loop:"grave-loop",ambience:"rain",lines:[{who:"narrator",text:"The bell rang shortly before dawn."},{who:"narrator",text:"Not a single ghost remained in the cemetery."},{who:"narrator",text:"Neither caretaker was ever seen again."},{who:"narrator",loop:"lantern-dark-loop",text:"Beside an unmarked grave, a lantern continued to burn."},{who:"narrator",loop:"lantern-dark-loop",text:"For a while, there was only the sound of rain."},{who:"narrator",loop:"lantern-dark-loop",text:"Then, from somewhere inside the lantern, a bell began to ring."}]},"boss:phase2":{bark:!0,lines:[{who:"warden",fx:"rumble",mood:"angry",text:"Can't you feel it getting heavier?"}]},"boss:phase3":{bark:!0,lines:[{who:"warden",mood:"serious",text:"Whatever happens, don't let it go out!"}]}}};var uL=n=>n.replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-").replace(/…/g,"...").replace(/;/g,",").replace(/&/g,"and"),n_=n=>n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),qu=n=>pa.speakers[n.who??"caretaker"]??pa.speakers.caretaker,hL=["shake","tremble","wave","pulse","flicker","ghost","hot"],dL=/\{([a-z]+):([^}]*)\}/g,d1=new Map;function f1(n){let e=d1.get(n);if(e)return e;let t="",i=[],s=0,r=(o,a)=>{o=uL(o),t+=o;for(let l=0;l<o.length;l++)i.push(a)};for(let o of n.matchAll(dL))r(n.slice(s,o.index),""),r(o[2],hL.includes(o[1])?o[1]:""),s=o.index+o[0].length;return r(n.slice(s),""),d1.set(n,e={full:t,fx:i}),e}var $u=n=>f1(n.text).full,ma=n=>n.speed>0?n.speed:1,fL=["shake","pop","flash","rumble"],Cp=n=>[].concat(n.fx??[]).filter(e=>fL.includes(e));function Ip(n){let e=Cp(n);(e.includes("rumble")||e.includes("shake"))&&he.pulse()}function Pp(n,{cine:e=!1}={}){let t=qu(n),i=n.mood??"neutral",s=Cp(n).map(r=>" fx-"+r).join("");return`<div class="kit-panel story-box${t.avatar?"":" no-face"}${e?" cine":""}${s}" role="dialog" aria-live="polite" aria-label="${n_(t.name||"Narration")}">
    ${t.avatar?`<span class="avatar st-face${t.sheet?" av-"+t.sheet:""}" data-mood="${i}" style="background-position:${wp(i)}"></span>`:""}
    <div class="st-body">
      ${t.name?`<div class="st-name">${n_(t.name)}</div>`:""}
      <div class="st-text"><span class="st-vis"></span><span class="st-hid">${n_($u(n))}</span></div>
      ${e?"":`<div class="st-prompt" hidden>${_l(oe.hud.continueKey,oe.hud.continueTap,oe.hud.continueSuffix)}</div>`}
    </div>
    ${e?"":`<button type="button" class="link-btn st-skip">${oe.story.skip}</button>`}
  </div>`}function Lp(n,e,t){let i=n.querySelector(".st-vis"),s=n.querySelector(".st-hid"),r=n.querySelector(".st-prompt");if(!i)return;let{full:o,fx:a}=f1(e.text);i._n>t&&(i.textContent="",i._n=0);for(let l=i._n??0;l<t;l++){let c=o[l],u=a[l],h=i.lastChild;if(!u||c===" ")h?.nodeType===3?h.data+=c:i.append(document.createTextNode(c));else{let d=h;d?.nodeType===1&&d.dataset.fx===u&&!d.dataset.done||(d=document.createElement("span"),d.className="fxw",d.dataset.fx=u,i.append(d));let f=document.createElement("i");f.textContent=c,f.style.setProperty("--i",l),d.append(f)}}i._n=t,s.textContent=o.slice(t),r&&(r.hidden=t<o.length)}async function pL(n,e){let t=await fetch(n);if(!t.ok)throw new Error(n+" "+t.status);let i=+t.headers.get("content-length")||0;if(!t.body||!i){let c=await t.arrayBuffer();return e?.(1),c}let s=t.body.getReader(),r=[],o=0;for(;;){let{done:c,value:u}=await s.read();if(c)break;r.push(u),o+=u.length,e?.(Math.min(.99,o/i))}let a=new Uint8Array(o),l=0;for(let c of r)a.set(c,l),l+=c.length;return e?.(1),a.buffer}var i_=new Map;function Dp(n,e,t=i=>i){let i=i_.get(n);return i||(i={p:0,listeners:new Set},i.promise=pL(e,s=>{i.p=s,i.listeners.forEach(r=>r(s))}).then(t),i.promise.catch(()=>i_.delete(n)),i_.set(n,i)),i}function Op(n,e){return n.listeners.add(e),e(n.p),()=>n.listeners.delete(e)}var Yu=Ie.sceneload,p1=20,mL=220,s_=0,Np=0;function kp(){let n=++Np;return clearTimeout(s_),Ku(0),s_=setTimeout(()=>{Np===n&&Yu&&Yu.classList.add("show")},mL),n}function Ku(n){Yu&&Yu.style.setProperty("--p",String(Math.round(Math.max(0,Math.min(1,n))*p1)/p1))}function br(n=Np){n===Np&&(clearTimeout(s_),Yu?.classList.remove("show"))}var gL="cutscenes/",xL=".gsv",x1=350,_L=15e3,yL=30,m1=6,_1="gs.cutscene",Bp=!1;try{Bp=localStorage.getItem(_1)==="0"}catch{}var y1=n=>{Bp=!n;try{localStorage.setItem(_1,n?"1":"0")}catch{}},vL=n=>gL+n+xL,r_=new Set;function v1(n){if(!n||Bp||r_.has(n)||typeof fetch!="function")return;r_.add(n);let e=()=>b1(n).promise.catch(()=>r_.delete(n));(window.requestIdleCallback||(t=>setTimeout(t,800)))(e)}async function bL(n){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())}async function ML(n){let e=new Uint8Array(n),t=new DataView(n);if(String.fromCharCode(...e.subarray(0,4))!=="GSV1")throw new Error("not a gsv clip");let i=t.getUint16(4,!0),s=t.getUint16(6,!0),r=t.getUint8(8),o=t.getUint16(9,!0),a=t.getUint8(11),l=new Uint32Array(a);for(let d=0;d<a;d++)l[d]=255<<24|e[14+d*3]<<16|e[13+d*3]<<8|e[12+d*3];let c=[],u=12+a*3,h=new Uint8Array(i*s);for(let d=0;d<o;d++){let f=t.getUint32(u,!0),p=await bL(e.subarray(u+4,u+4+f));u+=4+f;for(let v=0;v<p.length;v++)p[v]^=h[v];c.push(p),h=p}return{w:i,h:s,fps:r,n:o,pal:l,frames:c}}var b1=n=>Dp("clip:"+n,vL(n),ML),Fi="",Ls=null,o_=null,Up=0,a_=0,ju=!1,u_=0,ql=null,Zu=0,vi=null,oi=0,Ju=0,Fp=-1,l_=null,c_=null,yi=Ie.cutscene?.querySelector("canvas"),Qu=()=>vi?vi.n/vi.fps:0,h_=()=>!!Fi;function eh(n){if(!Fi)return;let e=o_,t=Fi;Fi="",Ls=null,o_=null,ju=!1,ql=null,clearTimeout(a_),cancelAnimationFrame(u_),br(),vi=null,yi.classList.remove("rumble"),Ie.cutscene.classList.remove("show"),document.body.classList.remove("cutscening"),Ie.story.classList.remove("show"),Ie.story.innerHTML="",yi.style.opacity="",x.state==="cutscene"&&(x.state="playing"),Re("cutscene_ended",{id:t,played:n}),e?.(n)}var g1=0;function SL(n){Cp(n).includes("rumble")&&(yi.classList.remove("rumble"),yi.offsetWidth,yi.classList.add("rumble"),clearTimeout(g1),g1=setTimeout(()=>yi.classList.remove("rumble"),700))}function wL(n){let e=new Uint32Array(l_.data.buffer),t=vi.frames[n],i=vi.pal;for(let s=0;s<t.length;s++)e[s]=i[t[s]];c_.putImageData(l_,0,0)}function M1(){if(!Fi)return;u_=requestAnimationFrame(M1);let n=performance.now(),e=Ls.lines;if(vi){oi+=Math.min(.1,(n-Ju)/1e3);let s=Math.min(vi.n-1,Math.floor(oi*vi.fps));if(s!==Fp&&(Fp=s,wL(s)),oi>=Qu())return eh(!0)}Ju=n;let t=1;Ls.fadeIn&&oi<Ls.fadeIn&&(t=oi/Ls.fadeIn),Ls.fadeOut&&vi&&oi>Qu()-Ls.fadeOut&&(t=Math.min(t,(Qu()-oi)/Ls.fadeOut)),yi.style.opacity=String(Math.round(Math.max(0,Math.min(1,t))*m1)/m1);let i=e.find(s=>oi>=s.at&&oi<(s.to??1/0))??null;if(i!==ql&&(ql=i,Zu=0,i?(Ie.story.innerHTML=Pp(i,{cine:!0}),Ie.story.classList.add("show"),Ip(i),SL(i)):(Ie.story.classList.remove("show"),Ie.story.innerHTML="")),i){let s=$u(i),r=Math.min(s.length,Math.floor((oi-i.at)*yL*ma(i)));r!==Zu&&(Zu=r,Lp(Ie.story,i,r),r%3===0&&qu(i).avatar&&he.blip(r%6===0))}}function S1(n,e,t){if(!yi||!e?.clip||Bp||x.botInput||x.botAim||Fi)return!1;Fi=n,Ls=e,o_=t??null,Up=performance.now(),ju=!1,ql=null,Zu=0,vi=null,oi=0,Fp=-1,Ju=performance.now(),yi.style.opacity="0",x.state="cutscene",Ie.cutscene.classList.add("show"),document.body.classList.add("cutscening"),a_=setTimeout(()=>{ju||eh(!1)},_L);let i=n,s=b1(e.clip),r=kp(),o=Op(s,Ku);return s.promise.then(a=>{o(),br(r),Fi===i&&(yi.width=a.w,yi.height=a.h,c_=yi.getContext("2d"),l_=c_.createImageData(a.w,a.h),vi=a,oi=0,Fp=-1,Ju=performance.now(),Up=Ju,ju=!0,clearTimeout(a_))}).catch(()=>{o(),br(r),Fi===i&&eh(!1)}),u_=requestAnimationFrame(M1),Re("cutscene_started",{id:n,clip:e.clip}),!0}function Hp(){Fi&&performance.now()-Up>=x1&&eh(!0)}var w1=()=>Fi?{id:Fi,t:oi,duration:Qu(),playing:ju,age:performance.now()-Up,grace:x1,line:ql?Ls.lines.indexOf(ql):-1,shown:Zu}:null;yi&&Ie.cutscene.addEventListener("click",Hp);function E1(){Hp()}var T1=n=>{vi&&(oi=Math.max(0,Math.min(Qu(),n)))},A1=()=>eh(!0);var EL="cutscenes/",TL=".webp",AL=15e3,Mr=Ie.sceneloop?.querySelector("img"),d_=new Set,RL=n=>EL+n+TL,R1=n=>Dp("loop:"+n,RL(n),e=>URL.createObjectURL(new Blob([e],{type:"image/webp"})));function f_(n){!n||d_.has(n)||typeof fetch!="function"||(d_.add(n),(window.requestIdleCallback||(e=>setTimeout(e,800)))(()=>R1(n).promise.catch(()=>d_.delete(n))))}var $l="",p_=()=>$l;function C1(n,e,t){if(!Mr||!n)return!1;$l=n,Ie.sceneloop.classList.remove("ready"),Mr.removeAttribute("src"),Ie.sceneloop.classList.add("show"),document.body.classList.add("looping");let i=R1(n),s=kp(),r=Op(i,Ku),o=!1,a=()=>{o||(o=!0,r(),br(s),$l===n&&(m_(),t?.()))},l=setTimeout(a,AL);return i.promise.then(c=>{if(o||$l!==n){r(),br(s);return}Mr.onload=()=>{o||$l!==n||(o=!0,clearTimeout(l),r(),br(s),Ie.sceneloop.classList.add("ready"),e?.())},Mr.onerror=a,Mr.src=c},a),!0}function m_(){$l="",Mr&&(Mr.onload=Mr.onerror=null,Ie.sceneloop.classList.remove("show","ready"),document.body.classList.remove("looping"),Mr.removeAttribute("src"),br())}var zp=42,CL=1.3,IL=.18,I1="gs.story",bi=null,Kl=null,ga="",Yl="",Gp=!1,th=!1,ho=!1,fo=0,ss=0,Sr=0,g_=null,__=!1,Vp=!1;try{__=localStorage.getItem(I1)==="0"}catch{}Ie.story.addEventListener("click",()=>jl());function P1(n){__=!n;try{localStorage.setItem(I1,n?"1":"0")}catch{}}var L1=()=>bi?{id:ga,loop:p_(),ambience:Yl,line:fo,of:bi.length,shown:ss,full:ss>=y_().length,mood:bi[fo].mood??null}:null,rs=()=>bi[fo],PL=()=>qu(rs()),y_=()=>$u(rs());function N1(n,e){return C1(n,()=>{ga===e&&(ho=!1,Kl?.ambience&&!Yl&&(Yl=Kl.ambience,he.ambience(Yl)))},()=>{ga===e&&(ho=!1)})}function LL(){let n=rs();Kl?.loop&&n.loop&&n.loop!==p_()&&(ho=N1(n.loop,ga)),n.music==="boss"&&!th&&(he.sceneMusic(!1),Gp=!1,he.bossMusic(!0,!0),th=!0)}function v_(){ss=0,Sr=0,Kl&&LL(),Ie.story.innerHTML=Pp(rs(),{cine:Vp}),Ip(rs()),Ie.story.querySelector(".st-skip")?.addEventListener("click",n=>{n.stopPropagation(),Zl()})}var nh=()=>Lp(Ie.story,rs(),ss);function b_(){let n=g_,e=ga,t=!th&&he.musicState().boss&&e.startsWith("after:");bi=null,Kl=null,g_=null,ga="",Vp=!1,ho=!1,m_(),Yl&&(he.ambienceStop(),Yl=""),Gp&&(he.sceneMusic(!1),Gp=!1),t&&he.bossMusic(!0,!0),th=!1,Ie.story.classList.remove("show"),Ie.story.innerHTML="",document.body.classList.remove("storying"),x.state==="story"&&(x.state="playing"),Re("story_ended",{id:e}),n?.()}var Wp=n=>{let e=pa.scenes[n];if(e&&!Array.isArray(e)){v1(e.clip),f_(e.loop),(e.clip||e.loop)&&he.warm("scene");for(let t of e.lines??[])f_(t.loop)}},NL=n=>Array.isArray(n)?{lines:n}:n;function x_(n,e,t,i=!1,s=null){bi=n,Vp=i,ga=e,fo=0,g_=t??null,x.state="story",Ie.story.classList.add("show"),document.body.classList.add("storying"),(s?.loop||s?.clip)&&(he.sceneMusic(!0),Gp=!0),ho=!1,Kl=s,th=!1,s?.loop&&(ho=N1(s.loop,e)),v_(),nh(),Re("story_started",{id:e,lines:n.length})}function D1(n,e){!bi&&!h_()&&x_(n,"adhoc",e,!1,null)}function wr(n,e){let t=pa.scenes[n]&&NL(pa.scenes[n]),i=t?.lines;return!i?.length||__||x.botInput||x.botAim||bi||h_()?(e?.(),!1):t.clip&&S1(n,t,s=>{s?(he.sceneMusic(!1),e?.()):x_(i,n,e,!!t.bark,t)})?(he.sceneMusic(!0,!0),!0):(x_(i,n,e,!!t.bark,t),!0)}function O1(n){if(!bi||ho)return;Sr+=n;let e=y_().length;if(ss<e){let t=Math.min(e,Math.floor(Sr*zp*ma(rs())));t!==ss&&(ss=t,nh(),ss%3===0&&PL().avatar&&he.blip(ss%6===0))}else Vp&&Sr>=e/(zp*ma(rs()))+(rs().hold??CL)&&(fo>=bi.length-1?b_():(fo++,v_(),Sr=0,nh()))}function jl(){if(!bi)return!1;if(ho)return!0;let n=y_().length;return ss<n?(ss=n,Sr=Math.max(Sr,n/(zp*ma(rs()))),nh(),!0):Sr-n/(zp*ma(rs()))<IL?!0:fo>=bi.length-1?(b_(),!0):(fo++,v_(),Sr=0,nh(),!0)}function Zl(){bi&&b_()}function k1(n){n==="Escape"?Zl():jl()}var ih={kill:null},U1=(n,e)=>Math.max(-e,Math.min(e,n));function F1(){N.gears=[],N.gearCd=0}function B1(){N.gears=[],N.gearCd=R.campaign.gear.every[0]*R.difficulty.gears}function DL(){let n=R.campaign.gear,e,t;if(Dt.chance(n.near)){let i=Dt.range(0,Math.PI*2),s=Dt.range(.8,2.6);e=x.pos.x+Math.cos(i)*s,t=x.pos.y+Math.sin(i)*s}else e=Dt.range(-8,8),t=Dt.range(-6,6);N.gears.push({x:U1(e,9),z:U1(t,7),age:0,landed:!1}),Re("gear_drop",{x:e,z:t})}function OL(n){let e=R.campaign.gear;n.landed=!0;let t=0;for(let s of[...Me.enemies])!s.dead&&Math.hypot(s.pos.x-n.x,s.pos.y-n.z)<=e.radius&&(t++,ih.kill?ih.kill(s):Zn(s));let i=N.boss;if(i)for(let s of i.decoys)!s.hit&&Math.hypot(s.pos.x-n.x,s.pos.y-n.z)<=e.radius&&(s.hit=!0);return Re("gear_land",{x:n.x,z:n.z,kills:t}),Math.hypot(x.pos.x-n.x,x.pos.y-n.z)<=e.radius&&Rl()}function H1(n,e,t){let i=R.campaign.gear,s=!1;e.mode!=="rage"&&(N.gearCd-=n),N.gearCd<=0&&(DL(),N.gearCd=(e.mode==="away"?i.awayEvery:i.every[t]*R.difficulty.bossCd)*R.difficulty.gears);for(let r of N.gears)r.age+=n,!r.landed&&r.age>=i.fall&&OL(r)&&(s=!0);return N.gears=N.gears.filter(r=>r.age<i.fall+i.linger),s}var UL=["rage","flyout","away","portal","emerge"],Ql=n=>UL.includes(n.mode);function Jl(){let n=(N.boss?.hp??0)/R.campaign.bossHp;return n>=.75?0:n>=5/12?1:2}function FL(){N.boss=null,N.attacks=[],F1(),he.bossMusic(!1)}function BL(){he.bossMusic(!0),N.boss={hp:R.campaign.bossHp,realm:1,cd:R.campaign.bossFirstAttack,hitThisDash:!1,pos:new ne(0,0),vel:new ne,mode:"patrol",modeT:0,wp:0,n:0,corner:0,target:null,ringed:!1,swept:!1,decoys:[],flipT:R.campaign.bossFlip,flipTold:!1},N.attacks=[],B1();for(let n=0;n<R.campaign.bossStartAdds;n++)tn({wisp:!1,realm:n%2,pos:new ne(Math.cos(n)*4,Math.sin(n)*3)})}var Xp=new ne;function M_(n,e,t,i,s,r=6){Xp.set(e-n.pos.x,t-n.pos.y);let o=Xp.length();o>1e-4&&Xp.multiplyScalar(i/o),n.vel.lerp(Xp,Math.min(1,r*s));let a=n.vel.length()*s;return a>=o?(n.pos.set(e,t),n.vel.multiplyScalar(.5),0):(n.pos.addScaledVector(n.vel,s),o-a)}function z1(n){let e=0,t=1/0;return R.campaign.bossRoute.forEach(([i,s],r)=>{let o=Math.hypot(i-n.pos.x,s-n.pos.y);o<t&&(t=o,e=r)}),e}var sh=(n,e,t)=>{n.mode=e,Re("boss_move",{mode:e,...t})};function HL(n,e,t){let i=R.campaign;switch(n.mode){case"patrol":{let[s,r]=i.bossRoute[n.wp];M_(n,s,r,i.bossSpeed[t],e)<.35&&(n.wp=(n.wp+1)%i.bossRoute.length);break}case"charge":n.vel.multiplyScalar(Math.max(0,1-8*e)),n.modeT-=e,n.modeT<=0&&sh(n,"run");break;case"run":if(M_(n,n.target[0],n.target[1],i.bossRunSpeed,e,14)===0){if(n.mode="perch",n.modeT=i.bossPerch[t],n.ringed=!1,n.swept=!1,n.vel.set(0,0),t>=2){let s=(n.corner-1)%i.bossCorners.length,r=i.bossCorners.length;n.decoys=[(s+1)%r,(s+r-1)%r].map(o=>({pos:new ne(i.bossCorners[o][0],i.bossCorners[o][1]),hit:!1}))}Re("boss_move",{mode:"perch"})}break;case"perch":if(n.modeT-=e,!n.ringed&&n.modeT<=i.bossPerch[t]-i.bossPerchRing){n.ringed=!0,qp("ring",n.pos.x,n.pos.y);for(let s of n.decoys)s.hit||qp("ring",s.pos.x,s.pos.y)}!n.swept&&t>=1&&n.modeT<=i.bossPerch[t]-i.bossPerchRing-i.sweepAfter&&(n.swept=!0,zL(n,t)),n.modeT<=0&&(n.wp=z1(n),n.target=null,n.decoys=[],sh(n,"return"));break;case"rage":n.modeT-=e,n.modeT<=0&&(n.modeT=i.bossFlyout,sh(n,"flyout"));break;case"flyout":if(n.modeT-=e,n.modeT<=0){n.mode="away",n.modeT=i.bossAway[t]||5,N.attacks=[],N.gearCd=Math.min(N.gearCd,.6);let s=Math.max(0,Math.round(i.bossAddCap*R.difficulty.count)-Me.enemies.length);for(let r=0;r<Math.min(Math.round(i.awayGhosts*R.difficulty.bossAdds*R.difficulty.count),s);r++)tn({wisp:!1,realm:r%2,pos:new ne(Math.cos(r*2.1+1)*5,Math.sin(r*2.1+1)*3.5)});Re("boss_move",{mode:"away"})}break;case"away":if(n.modeT-=e,n.modeT<=0){let s=i.bossPortals[0],r=-1;for(let o of i.bossPortals){let a=Math.hypot(o[0]-x.pos.x,o[1]-x.pos.y);a>r&&(r=a,s=o)}n.pos.set(s[0],s[1]),n.modeT=i.bossPortal,sh(n,"portal",{x:s[0],z:s[1]})}break;case"portal":n.modeT-=e,n.modeT<=0&&(n.mode="emerge",n.modeT=i.bossEmerge,qp("ring",n.pos.x,n.pos.y),Re("boss_move",{mode:"emerge"}));break;case"emerge":n.modeT-=e,n.modeT<=0&&(n.wp=z1(n),n.cd=i.bossEmergeCd,x.invuln=Math.max(x.invuln,i.bossEmergeGrace),sh(n,"return"));break;case"return":{let[s,r]=i.bossRoute[n.wp];M_(n,s,r,i.bossReturnSpeed,e)<.35&&(n.mode="patrol");break}}}var G1=()=>R.campaign.ring.speed*R.difficulty.ring;function zL(n,e){let t=Math.atan2(x.pos.y-n.pos.y,x.pos.x-n.pos.x);N.attacks.push({kind:"sweep",realm:x.realm,age:0,hit:!1,ox:n.pos.x,oz:n.pos.y,ang0:t,dir:n.n%2?1:-1,w:R.campaign.sweepSpeed[e],r:0})}var rh=n=>n.ang0+n.dir*n.w*Math.max(0,n.age-R.campaign.sweepDelay);function qp(n,e,t){N.attacks.push({kind:n,realm:x.realm,age:0,hit:!1,x:x.pos.x,z:x.pos.y,ox:e,oz:t,r:0})}function GL(n,e){let t=R.campaign;n.age+=e;let i=t.ring.tell;if(n.kind==="ring"&&n.age>i&&(n.r+=G1()*e),n.hit)return!1;if(n.kind==="ring"){if(n.age<=i)return!1;let s=n.r-G1()*e,r=Math.hypot(x.pos.x-n.ox,x.pos.y-n.oz);return r<=n.r+.4&&r>=s-.4&&Rl(n.realm)}if(n.kind==="sweep"){if(n.age<=t.sweepDelay)return!1;let s=rh(n),r=x.pos.x-n.ox,o=x.pos.y-n.oz,a=r*Math.cos(s)+o*Math.sin(s),l=-r*Math.sin(s)+o*Math.cos(s);return Math.abs(l)<t.sweepHalf&&Math.abs(a)<t.sweepLen&&Rl(n.realm)}return n.age>=i&&n.age<=t.strike.end&&Math.hypot(x.pos.x-n.x,x.pos.y-n.z)<=t.strike.r&&Rl(n.realm)}var VL=n=>n.kind==="ring"?R.campaign.ring.life:n.kind==="sweep"?R.campaign.sweepDelay+R.campaign.sweepLife:R.campaign.strike.life;function WL(n,e){let t=R.campaign,i=e===0||Dt.chance(.5)?"ring":"strike";qp(i,n.pos.x,n.pos.y),n.cd=t.bossAttackCd[e]*R.difficulty.bossCd,n.n++,n.n%t.bossCornerEvery[e]===0&&(n.mode="charge",n.modeT=t.bossCharge,n.target=t.bossCorners[n.corner++%t.bossCorners.length],Re("boss_move",{mode:"charge",x:n.target[0],z:n.target[1]}));let s=Math.max(1,Math.round(t.bossAddCap*R.difficulty.count*R.difficulty.bossAdds));if(Me.enemies.length<s){let r=Math.min(s,s+3-Me.enemies.length),o=e>=1&&!Me.enemies.some(a=>a.kind==="bell");for(let a=0;a<r;a++)tn({wisp:!1,kind:o&&a===0?"bell":void 0,realm:a%2,pos:new ne(Math.cos(a)*4,Math.sin(a)*3)})}}function XL(n){let e=N.boss;if(!e||e.hp<=0)return null;let t=Jl(),i=R.campaign;HL(e,n,t);let s=H1(n,e,t);t===2&&!Ql(e)&&(e.flipT-=n,e.flipT<=i.bossFlipTell&&!e.flipTold&&(e.flipTold=!0,Re("boss_flip",{tell:!0})),e.flipT<=0&&(e.realm=1-e.realm,e.flipT=i.bossFlip,e.flipTold=!1,Re("boss_flip",{tell:!1,realm:e.realm}))),e.mode==="patrol"&&(e.cd-=n,e.cd<=0&&WL(e,t));for(let r of N.attacks)if(GL(r,n))return r.hit=!0,"hurt";return N.attacks=N.attacks.filter(r=>r.age<VL(r)),s?"hurt":null}function $p(){let n=N.boss;if(!n||n.hp<=0||x.realm!==n.realm||Ql(n)||n.hitThisDash)return!1;let e=Jl();return n.hitThisDash=!0,n.hp-=1,n.realm=1-n.realm,n.flipT=R.campaign.bossFlip,n.flipTold=!1,x.score+=R.campaign.bossScore,Re("boss_hit",{hp:n.hp,realm:n.realm}),n.hp<=0?([...Me.enemies].forEach(Zn),N.attacks=[],N.gears=[],n.decoys=[],Re("boss_defeated",{}),he.bossMusic(!1),N.pending="clear","dead"):(Jl()>e&&qL(n,Jl()),!0)}function qL(n,e){n.mode="rage",n.vel.set(0,0),n.decoys=[],n.target=null,N.attacks=[],Re("boss_phase",{phase:e+1}),n.modeT=R.campaign.bossRage;let t=!1;t=wr("boss:phase"+(e+1),()=>{t&&(n.modeT=0)}),t&&(n.modeT=99)}function Yp(n){return n.hit?!1:(n.hit=!0,x.dashCd=Math.max(x.dashCd,R.campaign.decoyPenalty),Re("decoy_popped",{x:n.pos.x,z:n.pos.y}),!0)}var $L=(n,e)=>N.boss?`${n.name}  ${e.boss.replace("{hp}",N.boss.hp)}`:n.name;function S_(){let n=N.boss;return{boss:n?{hp:n.hp,realm:n.realm,mode:n.mode,x:n.pos.x,z:n.pos.y,phase:Jl()+1,decoys:n.decoys.filter(e=>!e.hit).length,gears:N.gears.length}:null}}var YL=new de(14852682),oh=[];function KL(n){for(;oh.length<=n;){let e=new Pe,t=new Ne(cx,ux());t.rotation.x=-Math.PI/2,t.position.y=.06,t.renderOrder=3,e.add(t);let i=new Pe,s=Mt.bell_gear?Mt.bell_gear.clone(!0):new Ne(new Gc(1,1,.3,10),new je({color:12159562}));s.scale.setScalar(2.4),i.add(s),e.add(i),e.userData={ring:t,spin:i},Le.add(e),oh.push(e)}return oh[n]}Vt("gear_land",n=>{wn(null,n.x,.5,n.z,{n:30,color:14852682}),n.kills&&wn(null,n.x,.9,n.z,{n:14*n.kills,color:16777215}),he.crack(),x.shake=Math.max(x.shake,.22)});function V1(n){let e=R.campaign.gear;n.forEach((t,i)=>{let s=KL(i),{ring:r,spin:o}=s.userData,a=r.material.uniforms;s.visible=!0,s.position.set(t.x,0,t.z);let l=Math.min(1,t.age/e.fall),c=Math.max(0,(t.age-e.fall-e.linger+.3)/.3);o.position.y=t.landed?.15:.15+10*(1-l*l),o.rotation.set(t.landed?0:Math.sin(t.age*5)*.25,t.age*(t.landed?0:7),0),o.scale.setScalar(1-c);let u=4;r.scale.set(u,u,1),a.size.value=u,a.color.value.copy(YL),a.r.value=e.radius,a.w.value=.14,a.fill.value=t.landed?1:l,a.alpha.value=t.landed?Math.max(0,.9-(t.age-e.fall)*3):.55+.4*Math.abs(Math.sin(t.age*12))*l}),E_(n.length)}function E_(n){for(let e=n;e<oh.length;e++)oh[e].visible=!1}var xa=(()=>{let n=new Ne(new Nt(1,1),new jt({uniforms:{t:{value:0},open:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform float t, open; varying vec2 vUv;
      void main(){ vec2 p = (vUv - .5) * 2.; float r = length(p), a = atan(p.y, p.x);
        float sw = sin(a * 5. + t * 4. - r * 10.) * .5 + .5;
        float edge = smoothstep(1., .9, r), rim = smoothstep(.1, 0., abs(r - .88));
        vec3 col = mix(vec3(.55, .35, .95), vec3(.5, .9, 1.), sw) * (.55 + rim * 1.4);
        col *= mix(.08, 1., smoothstep(0., .7, r));                      // a dark well in the middle
        float al = edge * (.55 + .4 * sw + rim) * open; if (al < .01) discard;
        gl_FragColor = vec4(col, min(1., al)); }`}));return n.rotation.x=-Math.PI/2,n.position.y=.05,n.renderOrder=3,n.visible=!1,Le.add(n),n})(),tc=0,q1=1,$1=1,W1=(n,e)=>{tc=n,q1=n,$1=e};function ZL(n){tc=Math.max(0,tc-n),Zi.uniforms.glitch.value=tc>0?$1*Math.min(1,tc/q1*1.6):0}var JL=new Nt(1,1),ah=[];function QL(n,e){for(;ah.length<=n;){let l=new Pe,c=new Ne(JL,new je({transparent:!0,depthWrite:!1,blending:ps}));c.rotation.x=-Math.PI/2,c.renderOrder=3,l.add(c),l.userData.m=c,l.position.y=.07,Le.add(l),ah.push(l)}let t=ah[n],i=t.userData.m,s=R.campaign,r=e.realm===x.realm,o=e.age>s.sweepDelay;t.visible=!0,t.position.set(e.ox,.07,e.oz),t.rotation.y=-rh(e),i.scale.set(s.sweepLen*2,o?s.sweepHalf*2:.18,1),i.material.color.copy(zf(e.realm));let a=o?Math.max(0,1-(e.age-s.sweepDelay-s.sweepLife+.5)/.5):.4+.6*Math.abs(Math.sin(e.age*14));i.material.opacity=(o?.85:.7)*(r?1:.25)*Math.min(1,a)}var Y1=(n=0)=>{for(let e=n;e<ah.length;e++)ah[e].visible=!1},ec=Gf(.06);function eN(n,e){let t=R.campaign.ring.tell,i=R.campaign.strike.end,s=R.campaign.strike.r,r=n.material.uniforms,o=e.realm===x.realm;if(n.visible=!0,r.color.value.copy(zf(e.realm)),e.kind==="ring"){let a=Math.max(4,(e.r+1)*2.2);n.scale.set(a,a,1),n.position.set(e.ox,.06,e.oz),r.size.value=a,e.age<t?(r.r.value=1.2+e.age/t*.6,r.w.value=.15,r.fill.value=0,r.alpha.value=(.4+.6*Math.abs(Math.sin(e.age*12)))*(o?1:.3)):(r.r.value=Math.max(.3,e.r),r.w.value=.8,r.fill.value=0,r.alpha.value=(o?.9:.25)*Math.max(0,1-(e.age-t)/3.2))}else n.scale.set(4.2,4.2,1),n.position.set(e.x,.06,e.z),r.size.value=4.2,r.r.value=s,r.w.value=e.age>=t&&e.age<=i?s*2:.12,r.fill.value=Math.min(1,e.age/t),r.alpha.value=(o?.9:.3)*(e.age>i?Math.max(0,1-(e.age-i)/.15):1)}function tN(n,e,t,i){let s=n.material.uniforms,r=e.mode==="charge"?1-Math.max(0,e.modeT)/R.campaign.bossCharge:1;n.visible=!0,n.scale.set(4.2,4.2,1),n.position.set(t[0],.06,t[1]),s.size.value=4.2,s.color.value.copy(zf(e.realm)),s.r.value=1.7,s.w.value=.14,s.fill.value=r,s.alpha.value=.55+.45*Math.abs(Math.sin(i*14))}var nn={flash:0,dying:0,realm:-1,mode:"",tell:0},T_=0;Vt("level_started",()=>{nn={flash:0,dying:0,realm:-1,mode:"",tell:0},T_=0;for(let e of Tl())e.root.visible=!1;tc=0,xa.visible=!1;let n=jr();n&&(n.root.visible=!0,n.root.scale.setScalar(1),n.root.position.set(0,0,0),n.root.rotation.y=0,n.vel.set(0,0),n.setAnim(null))});Vt("boss_hit",()=>{nn.flash=1;let n=jr();n&&N.boss?.mode!=="rage"&&N.boss?.hp>0&&n.setAnim("stagger"),wn(null,0,3,0,{n:24,color:15720703})});Vt("boss_move",n=>{let e=N.boss;e&&(n.mode==="flyout"?he.toll():n.mode==="away"?(W1(.8,.8),he.crack(),he.pulse()):n.mode==="portal"?he.zap():n.mode==="emerge"&&(W1(.35,.5),he.toll()),n.mode==="perch"?(wn(null,e.pos.x,.6,e.pos.y,{n:28,color:e.realm?8250367:16758875}),Eu()):n.mode==="run"&&wn(null,e.pos.x,.8,e.pos.y,{n:18,color:9071320}))});Vt("boss_phase",()=>{he.toll();let n=N.boss;n&&wn(null,n.pos.x,1.6,n.pos.y,{n:50,color:15720703})});Vt("boss_flip",n=>{if(n.tell)nn.tell=.8,he.zap();else{let e=N.boss;e&&wn(null,e.pos.x,2.2,e.pos.y,{n:30,color:e.realm?8250367:16758875})}});Vt("decoy_popped",n=>{wn(null,n.x,1.2,n.z,{n:26,color:9071320}),he.crack()});Vt("boss_defeated",()=>{nn.dying=1e-4,wn(null,0,2.5,0,{n:60,color:8250367})});var X1=new L;function nN(n,e){let t=R.campaign;if(n.root.position.set(e.pos.x,0,e.pos.y),n.root.scale.setScalar(1),n.root.rotation.y=0,n.root.visible=!0,n.vel.copy(e.vel),e.mode==="flyout"){let i=1-Math.max(0,e.modeT)/t.bossFlyout,s=i*i,r=Sn.position.distanceTo(n.root.position);X1.copy(Sn.position).sub(n.root.position).normalize(),n.root.position.addScaledVector(X1,r*1.2*s),n.root.position.y+=1.5*i,n.root.scale.setScalar(1+2.6*s),n.root.rotation.y=i*6}else if(e.mode==="away"||e.mode==="portal")n.root.visible=!1;else if(e.mode==="emerge"){let i=1-Math.max(0,e.modeT)/t.bossEmerge,s=i*i*(3-2*i);n.root.position.y=-3.4*(1-s),n.root.scale.setScalar(.7+.3*s),n.root.rotation.y=(1-s)*6}}function iN(n,e){if(!n||n.mode!=="portal"&&n.mode!=="emerge"){xa.visible=!1;return}let t=R.campaign,i=n.mode==="portal"?1-Math.max(0,n.modeT)/t.bossPortal:Math.min(1,Math.max(0,n.modeT)/.3);xa.visible=!0,xa.position.set(n.pos.x,.05,n.pos.y);let s=4.6*(.2+.8*i);xa.scale.set(s,s,1),xa.material.uniforms.t.value=e,xa.material.uniforms.open.value=i}function sN(n,e){if(!e||e.mode===nn.mode)return;let t=nn.mode;nn.mode=e.mode,e.mode==="charge"?n.setAnim("coil"):e.mode==="run"?n.setAnim("sprint"):e.mode==="perch"||e.mode==="return"&&t==="emerge"?n.setAnim("toll"):e.mode==="rage"?n.setAnim("rage"):(n.animName==="sprint"||n.animName==="coil")&&n.setAnim(null)}function rN(){ec.hideFrom(0),Y1(),E_(0);for(let n of Tl())n.root.visible=!1}function K1(n,e,t){ZL(e);let i=jr(),s=N.boss;if(!i||t?.kind!=="boss"){rN();return}if(s&&s.realm!==nn.realm&&(i.setRealm(s.realm),nn.realm=s.realm),nn.flash>0){nn.flash=Math.max(0,nn.flash-e*3),i.rig.scale.setScalar(1.1*(1+nn.flash*.12));for(let l of i.glows)l.emissiveIntensity=1+nn.flash*3}else i.rig.scale.setScalar(1.1);if(s&&!(nn.dying>0)&&nN(i,s),iN(s,n),sN(i,s),i.stepAnim(e),nn.tell>0){nn.tell-=e;for(let l of i.glows)l.emissiveIntensity=1.2+2.5*Math.abs(Math.sin(n*24))}if(Tl().forEach((l,c)=>{let u=s&&nn.dying<=0?s.decoys.filter(h=>!h.hit)[c]:null;l.root.visible=!!u,u&&(l.root.position.set(u.pos.x,0,u.pos.y),l.realm!==s.realm&&l.setRealm(s.realm))}),nn.dying>0){nn.dying+=e/1.4;let l=Math.min(1,nn.dying);i.root.scale.setScalar(1-l*.6),i.root.position.y=-l*1.5,i.root.rotation.y=l*4,l>=1&&(i.root.visible=!1)}V1(N.gears);let r=N.attacks;r.length>T_&&r.some(l=>l.kind==="ring"&&l.age<.1)&&Eu(),T_=r.length;let o=0;r.forEach((l,c)=>{if(l.kind==="sweep"){ec.list[c]&&(ec.list[c].visible=!1),QL(o++,l);return}eN(ec.get(c),l)});let a=s&&(s.mode==="charge"||s.mode==="run")?s.target:null;a&&tN(ec.get(r.length),s,a,n),ec.hideFrom(r.length+(a?1:0)),Y1(o)}var aN=()=>Vn.find(n=>n.id===k.def.stageId),j1=0;function Z1(n){CM(n);let e=Math.min(.1,Math.max(0,n-j1));j1=n;let t=N.on?N.level:null;$S(n,t);let i=N.on?N.level:k.on?aN():null;YS(n,e,i),KS(n,i),XS(n),K1(n,e,t)}var C_={};ai(C_,{GOLD_MEMES:()=>pN,MEMES:()=>fN,MILESTONES:()=>mN,chance:()=>aw,load:()=>dw,meme:()=>rw,passed:()=>ow,redditPop:()=>R_,setRivals:()=>hw,setStats:()=>uw,shown:()=>Qp});var lN=900*1e3,cN=600*1e3,J1=25,Kp=()=>Date.now(),po=(n,e)=>{try{let t=localStorage.getItem(n);return t?JSON.parse(t):e}catch{return e}},nc=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},jp=(n,e,t=!1)=>Object.assign(new Error(e),{code:n,retryable:t}),Er=n=>`${n.id}:${n.version}:${n.date}`,uN=n=>Date.parse(`${n}T00:00:00Z`)+864e5,Zp={kind:"local",async getDaily(n=Is()){let e=lo(n);return{definition:e,date:n,version:e.version,hash:e.hash,seed:e.seed,open:!0,serverTime:Kp(),local:!0}},async startRun(n,e){if(!n||n.version!==1)throw jp("VERSION_MISMATCH","This challenge version is no longer playable");let t=`gs_ot:req:${e}`,i=e?po(t,null):null;if(i)return i;let s=Kp(),r=Math.min(s+lN,uN(n.date||Is())+cN),o=`r${s.toString(36)}${ao(`${n.hash}:${e}:${s}`).toString(36)}`,a={runId:o,definition:n,startedAt:s,expiresAt:r,status:"started"};return nc(`gs_ot:run:${o}`,a),e&&nc(t,a),a},async submitRun(n,e,t){let i=po(`gs_ot:run:${n}`,null);if(!i)throw jp("INVALID_INPUT","Unknown run");if(i.submitted)return i.submitted;if(Kp()>i.expiresAt)throw i.status="expired",nc(`gs_ot:run:${n}`,i),jp("RUN_EXPIRED","This run expired before it was submitted");if(!t||!Array.isArray(t.tuple)||!Number.isFinite(t.ticks))throw jp("INVALID_INPUT","Malformed result");let s=i.definition,r=Er(s),o={id:n,result:{done:!!t.done,ticks:t.ticks,tuple:t.tuple.map(Math.round)},at:Kp(),verification:"local",logLen:e?.length??0},a=po(`gs_ot:board:${r}`,[]);a.push(o);let l=Fu(a).slice(0,50).map(({rank:f,...p})=>p);nc(`gs_ot:board:${r}`,l);let c=po(`gs_ot:best:${r}`,null),u=!c||Gx(o.result,c.result);u&&nc(`gs_ot:best:${r}`,o);let h=Fu(l).find(f=>f.id===n),d={status:"local",verified:!1,runId:n,tuple:o.result.tuple,personalBest:(u?o:c).result,newBest:u,rank:h?.rank??null,of:l.length};return i.status="submitted",i.submitted=d,nc(`gs_ot:run:${n}`,i),d},async getLeaderboard(n,e=0,t=J1){let i=Fu(po(`gs_ot:board:${Er(n)}`,[])),s=i.slice(e,e+Math.min(t,J1)),r=po(`gs_ot:best:${Er(n)}`,null);return{rows:s,next:e+s.length<i.length?e+s.length:null,viewerBest:r,total:i.length}},async getPersonalBest(n){return po(`gs_ot:best:${Er(n)}`,null)},async getRunStatus(n){let e=po(`gs_ot:run:${n}`,null);return e?{status:e.status}:{status:"unknown"}}};var _a=async(n,e,t=e===void 0?"GET":"POST")=>{let i;try{i=await fetch(n,{method:t,headers:{"content-type":"application/json"},body:t==="POST"?JSON.stringify(e||{}):void 0})}catch{throw Object.assign(new Error("Network problem, please try again"),{code:"TEMPORARY_FAILURE",retryable:!0})}let s=await i.json().catch(()=>({}));if(!i.ok)throw Object.assign(new Error(s.message||"Request failed"),{code:s.code||"TEMPORARY_FAILURE",retryable:!!s.retryable});return s};async function ic(n,e=4){for(let t=0;;t++)try{return await n()}catch(i){if(!i.retryable||t>=e-1)throw i;await new Promise(s=>setTimeout(s,250*2**t))}}var Q1={kind:"reddit",getDaily:()=>ic(()=>_a("/api/daily")),startRun:(n,e)=>ic(()=>_a("/api/run/start",{definitionId:n.id,version:n.version,hash:n.hash,requestId:e})),submitRun:(n,e,t)=>ic(()=>_a("/api/run/submit",{runId:n,inputLog:e,events:t.events,end:{done:!!t.done,tick:t.endTick,reason:t.reason}})),share:n=>_a("/api/share",{runId:n}),getLeaderboard:(n,e=null,t=25)=>ic(()=>_a("/api/leaderboard",{boardId:Er(n),cursor:typeof e=="string"?e:null,limit:t})),getPersonalBest:n=>ic(()=>_a("/api/best",{boardId:Er(n)})),getRunStatus:n=>ic(()=>_a("/api/run/status",{runId:n}))};var Jp=Zp;try{typeof window<"u"&&(window.__GS_PLATFORM==="reddit"||new URLSearchParams(location.search).get("platform")==="reddit")&&(Jp=Q1)}catch{}var ew=n=>{Jp=n},A_=()=>Jp.kind==="reddit",Tr=new Proxy({},{get:(n,e)=>Jp[e]});var hN=(n,e,t)=>Math.max(e,Math.min(t,n)),dN=(n,e)=>n[Math.floor(e()*n.length)%n.length],Bi=()=>oe.ot.reddit,fN=Bi().memes,pN=Bi().goldMemes,mN=Bi().milestones,rw=(n,e=Math.random)=>Bi().milestones.includes(n)?dN(n>=Bi().goldFrom?Bi().goldMemes:Bi().memes,e):null;function ow(n,e,t){for(let i=n.length-1;i>=0;i--){let s=n[i];if(s.score>0&&e>s.score&&!t.has(s.name))return t.add(s.name),{name:s.name,top:i===0}}return null}var aw=n=>hN(.07+.025*Math.sqrt(Math.max(0,n.score))+.02*Math.sqrt(Math.max(0,n.comments)),.07,.4),Qp=[],lw={score:0,comments:0},cw=[],tw=new Set,nw=!1,iw=-1e9;function uw(n){n&&Number.isFinite(n.score)&&(lw={score:n.score,comments:n.comments|0})}function hw(n,e){cw=ua[e]&&ua[e][0]==="score"?(n||[]).filter(t=>t&&t.userName&&t.result&&Number.isFinite(t.result.tuple?.[0])).map(t=>({name:String(t.userName).replace(/[^A-Za-z0-9_-]/g,"").slice(0,12),score:t.result.tuple[0]})).filter(t=>t.name).sort((t,i)=>i.score-t.score):[]}function dw(){nw||!A_()||(nw=!0,Promise.resolve().then(async()=>{let n=await Tr.getDaily();if(uw(n&&n.postStats),n&&n.definition){let e=await Tr.getLeaderboard(n.definition,null,25);hw(e&&e.rows,n.definition.scorePolicy)}}).catch(()=>{}))}var sw=(n,e,t,i)=>Xl({x:n.x+(t()-.5)*.8,y:n.y},e,!1,i);function R_(n,e={},t=Math.random,i=Date.now()){try{if(!A_())return null;dw(),e.banished<=1&&(tw=new Set);let s=i-iw>(Bi().minGapMs??1e4)&&(e.combo!=null||e.score!=null)?(()=>{let o=rw(e.combo,t);if(o)return{kind:"meme",text:o,gold:e.combo>=Bi().goldFrom};let a=e.score!=null?ow(cw,e.score,tw):null;return a?{kind:"pass",text:yt(Bi().passed,{name:a.name}).toUpperCase(),gold:a.top}:null})():null;if(s){iw=i,Qp.push({kind:s.kind,text:s.text,at:i}),Qp.length>50&&Qp.shift();let o={x:n.x,y:n.y-.6},a=`<span class="rdm${s.gold?" gold":""}">${s.text}</span>`;return setTimeout(()=>{try{sw(o,a,()=>.5,Bi().holdMs??1500)}catch{}},Bi().delayMs??650),s.kind}if(t()>=aw(lw))return null;let r=t()<.08;return sw(n,`<span class="rdt ${r?"gold":"up"}"></span>`,t),r?"gold":"arrow"}catch{return null}}var I_={};ai(I_,{clear:()=>xN,hudLine:()=>yN,init:()=>gN,snapshot:()=>vN,tick:()=>_N});function gN(n){jS({id:n.id,name:n.name,rounds:n.rounds})}function xN(){}function _N(){return null}var yN=n=>ht.level?null:n.name,vN=()=>({});var D_={};ai(D_,{clear:()=>bN,driveWard:()=>em,hudLine:()=>wN,init:()=>MN,snapshot:()=>N_,tick:()=>SN});var P_=R.campaign.wardWaves,L_=R.campaign.wardWindup;function bN(){N.wards=[]}function MN(){N.wards=hr.map(([n,e],t)=>({id:t,x:n,z:e,hp:R.campaign.wardHp,alive:!0})),N.wave=0,N.spawned=0,N.queued=0,N.wait=0,N.bonusPaid=!1,fw(0)}function fw(n){let e=P_[n];N.wave=n,N.waveN=Math.max(e.size,Math.round(e.n*R.difficulty.count)),N.spawned=0,N.queued=N.waveN,N.queueAt=R.campaign.wardFirst,N.groupLeft=e.size,N.holding=!1}function SN(n){if(!N.wards.some(t=>t.alive))return"lose";if(N.wait>0)return N.wait-=n,N.wait<=0&&fw(N.wave+1),null;if(N.queued>0&&(N.queueAt-=n,N.queueAt<=0)){let t=P_[N.wave],i=new ne(Dt.range(-6,6),Dt.range(-2,5)),s=tn({wisp:!1,realm:N.spawned%2,pos:i});s.ward=!0,s.wardSpeed=t.speed*R.difficulty.wardSpeed,s.dps=t.dps*R.difficulty.wardDps,s.atk=L_,N.spawned+=1,N.queued-=1,N.groupLeft-=1,N.queueAt=N.groupLeft>0?t.intra:t.gap,N.groupLeft<=0&&(N.groupLeft=t.size)}if(N.spawned>=N.waveN&&N.queued<=0&&Me.enemies.length===0){if(N.wave>=P_.length-1){if(!N.bonusPaid){let t=N.wards.filter(i=>i.alive).length;x.score+=t*R.campaign.wardBonus,N.bonusPaid=!0,Re("ward_bonus",{alive:t,score:x.score})}return"clear"}N.holding||(N.wait=R.night.intermission,N.holding=!0)}return null}function em(n,e){let t=N.wards.filter(o=>o.alive);if(!t.length)return;t.sort((o,a)=>(o.x-n.pos.x)**2+(o.z-n.pos.y)**2-((a.x-n.pos.x)**2+(a.z-n.pos.y)**2)||o.id-a.id);let i=t[0],s=new ne(i.x-n.pos.x,i.z-n.pos.y),r=s.length()||1;if(n.pos.addScaledVector(s.multiplyScalar(1/r),n.wardSpeed*e),r>=R.campaign.wardAttack){n.atk=L_;return}n.atk=Math.max(0,(n.atk??L_)-e),!(n.atk>0)&&(i.hp=Math.max(0,i.hp-n.dps*e),i.hp<=0&&i.alive&&(i.alive=!1,Re("ward_destroyed",{id:i.id})))}var wN=(n,e)=>`${n.name}  ${e.wards.replace("{n}",N.wards.filter(t=>t.alive).length)}`,N_=()=>({wards:N.wards.map(n=>n.hp)});var k_={};ai(k_,{clear:()=>EN,hudLine:()=>RN,init:()=>TN,onBanish:()=>nm,onDamaged:()=>im,snapshot:()=>O_,speedBonus:()=>tm,tick:()=>AN});var pw=()=>({carried:0,banked:0,orbs:[],lock:0});function mw(n,e){let t=Mt.soul_orb?Mt.soul_orb.clone(!0):new Ne(new Do(.18,8,6),new je({color:12165608}));return t.position.set(n,.1,e),t.userData.soul=!0,Le.add(t),t}function EN(){for(let n of N.souls.orbs)Le.remove(n.node);N.souls=pw()}function TN(){N.souls={...pw(),next:R.campaign.soulSpawn.first};for(let[n,e]of[[-3.6,2.4],[3.6,2.4],[0,-4.2]])tn({wisp:!1,realm:1,pos:new ne(n,e)});for(let n=0;n<6;n++){let e=n/6*Math.PI*2+.5;tn({wisp:!1,realm:n%2,pos:new ne(Math.cos(e)*8.2,Math.sin(e)*6.2)})}}var tm=()=>N.level?.kind==="souls"?R.campaign.soulSpeed*Math.min(N.souls.carried,R.campaign.soulSpeedCap):0;function nm(n){ri()?.kind!=="souls"||x.hp<=0||N.souls.orbs.push({x:n.pos.x,z:n.pos.y,node:mw(n.pos.x,n.pos.y),id:n.id})}function im(){let n=N.souls;if(ri()?.kind!=="souls"||n.carried<=0)return;let e=n.carried;n.carried=0,n.lock=R.campaign.soulScatterLock;for(let t=0;t<e;t++){let i=t/e*Math.PI*2,s=Je.clamp(x.pos.x+Math.cos(i)*1.4,-R.arena.x+1,R.arena.x-1),r=Je.clamp(x.pos.y+Math.sin(i)*1.4,-R.arena.z+1,R.arena.z-1);n.orbs.push({x:s,z:r,node:mw(s,r),id:`s${t}`})}}function AN(n){let e=N.souls;if(e.lock=Math.max(0,e.lock-n),se.magnet>0&&e.lock<=0)for(let t of e.orbs){let i=x.pos.x-t.x,s=x.pos.y-t.z,r=Math.hypot(i,s);if(r>.01){let o=Math.min(r,R.items.magnet.speed*n)/r;t.x+=i*o,t.z+=s*o,t.node.position.set(t.x,.1,t.z)}}if(e.lock<=0)for(let t of[...e.orbs])Math.hypot(t.x-x.pos.x,t.z-x.pos.y)<=R.campaign.soulPickup&&(e.carried+=1,Le.remove(t.node),e.orbs=e.orbs.filter(i=>i!==t));if(e.carried>0&&Math.hypot(x.pos.x,x.pos.y)<=R.campaign.shrineRadius&&(x.score+=e.carried*R.campaign.soulScore,e.banked+=e.carried,e.carried=0,Re("souls_banked",{banked:e.banked})),e.banked>=R.campaign.soulGoal)return"clear";if(e.next-=n,e.next<=0&&Me.enemies.length<R.campaign.soulCap){let t=Dt.int(4),i=new ne(Dt.range(-1,1)*8,Dt.range(-1,1)*6);t===0?i.x=-8:t===1?i.x=8:t===2?i.y=-6:i.y=6;let s=R.campaign.soulSpawn,r=N.t>s.pairsAfter?2:1;for(let o=0;o<r&&Me.enemies.length<R.campaign.soulCap;o++)tn({wisp:!1,kind:N.t>s.mothsAfter&&Dt.chance(s.mothChance)?"moth":void 0,pos:i.clone()});e.next=Math.max(s.gapMin,s.gap-N.t*s.gapDrop)/R.difficulty.count}return null}var RN=(n,e)=>`${n.name}  ${e.souls.replace("{have}",N.souls.banked).replace("{need}",R.campaign.soulGoal)}`,O_=()=>({souls:{carried:N.souls.carried,banked:N.souls.banked,orbs:N.souls.orbs.length}});var xw={rounds:I_,wards:D_,souls:k_,boss:w_},U_=n=>xw[n.kind],_w=[{id:"watch",name:()=>oe.campaign.watch,desc:()=>oe.campaign.watchDesc},{id:"key",name:()=>oe.campaign.key,desc:()=>oe.campaign.keyDesc},{id:"flowers",name:()=>oe.campaign.flowers,desc:()=>oe.campaign.flowersDesc}],yw=()=>(N.relics.includes("watch")?R.campaign.relicWatch:1)*(se.swift>0?R.items.swift.cd:1)*gp(),F_=()=>(N.relics.includes("key")?R.campaign.relicKey:1)*(se.swift>0?R.items.swift.dist:1)*xp(),vw=()=>{let n=ri()?.exit;return!n||N.phase!=="exit"?!1:Math.hypot(x.pos.x-n[0],x.pos.y-n[1])<=R.campaign.exitRadius};function bw(){[...Me.enemies].forEach(Zn);for(let n of Me.projectiles)Le.remove(n.node);Me.projectiles=[];for(let n of Object.values(xw))n.clear()}function sm(n=!0){let e=ri();N.level=e,N.phase="play",N.armed=!1,N.t=0,N.pending=null,N.holding=!1,Jo(e),bw(),Vl(),x.realm=0,x.combo=0,x.comboTimer=0,x.dashCd=0,x.dashRemaining=0,x.invuln=0,x.dashHit.clear(),x.pos.set(e.start[0],e.start[1]),x.facing.set(e.facing[0],e.facing[1]),x.state!=="tutorial"&&(x.state="playing"),Sp(),U_(e).init(e),n&&(N.entry={index:N.index,hp:x.hp,score:x.score,relics:[...N.relics],banished:x.banished,elapsed:x.elapsed,loot:gS()}),dr(e.id),e.id==="hollow_grounds"&&he.warm("boss"),Wp("after:"+e.id),Re("level_started",{id:e.id,index:N.index+1})}function Mw(n=0){N.on=!0,N.index=n,N.relics=[],x.hp=R.player.maxHp,x.score=0,x.banished=0,sm(!0),n||wr("intro")}function ch(){if(!N.on||!N.entry)return!1;let n=N.entry;return N.index=n.index,N.relics=[...n.relics],x.hp=n.hp,x.score=n.score,x.banished=n.banished,x.elapsed=n.elapsed??0,sm(!1),xS(n.loot),N.entry=n,!0}function Sw(){N.on=!1,N.level=null,N.phase="play",N.pending=null,N.relics=[],Jo(null),bw(),dr("old_churchyard")}var ww=n=>{let e=+n;return Number.isInteger(e)&&e>=1&&e<=Vn.length?e-1:Vn.findIndex(t=>t.id===n)};function Ew(n){let e=Vn.findIndex(t=>t.id===n);return e<0?!1:(N.on=!0,N.index=e,x.mode="night",sm(!0),!0)}function Tw(){if(Re("level_completed",{id:ri().id}),N.index>=Vn.length-1)return"win";let n=ri().id;return N.index+=1,sm(!0),wr("after:"+n),null}var gw=()=>ri()?.relic?(Aw(),null):Tw();function Aw(){N.phase="relic",x.state="relic";let n=_w.filter(t=>t.id==="flowers"||!N.relics.includes(t.id)),e=oe.campaign;Kt(`
    <div class="kit-panel res-panel" role="dialog" aria-label="${e.relicTitle}">
      <div class="kit-head"><span class="kit-divider"></span><h2>${e.relicTitle}</h2><span class="kit-divider"></span></div>
      <div class="res-actions">
        ${n.map(t=>`<button type="button" class="kit-btn" data-relic="${t.id}">${t.name()}<br><span class="tiny">${t.desc()}</span></button>`).join("")}
      </div>
    </div>`,{interactive:!0,cls:"results"}),document.querySelectorAll("[data-relic]").forEach(t=>t.addEventListener("click",()=>lh(t.dataset.relic))),Re("relic_offered",{options:n.map(t=>t.id)}),Ps()}function lh(n){return N.phase!=="relic"||n!=="flowers"&&N.relics.includes(n)||!_w.some(e=>e.id===n)?!1:(n==="flowers"?Ix()||(x.hp=Math.min(R.player.maxHp,x.hp+1)):N.relics.push(n),Re("relic_selected",{id:n,hp:x.hp}),N.phase="exit",x.state="playing",Kt(null),N.armed=!vw(),Re("exit_unlocked",{level:ri().id}),Ps(),!0)}function Rw(n){if(x.state!=="relic")return!1;let e=[...document.querySelectorAll("[data-relic]")],t=n==="Digit1"?0:n==="Digit2"?1:n==="Digit3"?2:-1;if(t>=0&&e[t])return lh(e[t].dataset.relic);if(n==="Enter"||n==="Space"){let i=e[0];if(i)return lh(i.dataset.relic)}return!1}var Cw=()=>N.on?N.level:PM();function sc(){let n=Cw();return!!(n&&(n.portals||n.portalsNS||n.walls||n.solids))}var Iw=()=>{let n=Cw();return!!(n&&(n.walls||n.solids))};function Pw(n){if(!N.on||x.mode!=="night"||N.phase==="relic")return null;if(N.t+=n,N.pending==="clear")return N.pending=null,gw();if(N.phase==="exit"){if(!vw())N.armed=!0;else if(N.armed)return Tw();return null}let e=ri();if(!e)return null;let t=U_(e).tick(n);return t==="clear"?gw():t==="hurt"||t==="lose"?t:null}function Lw(){let n=ri();return!N.on||!n?.relic?"win":(Aw(),null)}l1(CN);function CN(){if(!N.on||x.mode!=="night")return null;let n=ri();return n?N.phase==="exit"?oe.campaign.exitHint:U_(n).hudLine(n,oe.campaign):null}function Nw(){return{on:N.on,index:N.index,phase:N.phase,relics:[...N.relics],level:ri()?.id||null,hp:x.hp,score:x.score,...O_(),...S_(),...N_()}}var Ow=n=>n==="night"?Au()===Wf?"gs_best_night":`gs_best_night_t${Au()}`:"gs_best";function uh(n){try{return+localStorage.getItem(Ow(n))||0}catch{return 0}}function rm(n,e){try{localStorage.setItem(Ow(n),String(e))}catch{}}function kw(){try{let n=localStorage.getItem("gs_mode");return n==="endless"?"overtime":n}catch{return null}}function Uw(n){try{localStorage.setItem("gs_mode",n)}catch{}}var Dw=1;function om(){try{let n=+localStorage.getItem("gs_tier");return n>=1&&n<=5?n:Dw}catch{return Dw}}function am(n){try{localStorage.setItem("gs_tier",String(n))}catch{}}var ya=0,mo={again:()=>{},modes:()=>{}},lm=(n,e,t)=>`
  <div class="kit-tile res-stat">
    <span class="${n}"></span>
    <span class="res-label">${e}</span>
    <b class="res-value${String(t).length>=6?" long":""}">${t}</b>
  </div>`;function IN(){let n=oe.modeSelect.modes[x.mode==="night"?"night":"overtime"].name,e=x.mode==="night"&&ht.level?` - ${yt(oe.rounds.label,{n:ht.round+1,total:da()})}`:"";return`<span class="kit-tab res-mode">${n}${e}</span>`}function Fw({won:n,flavor:e,newBest:t,again:i,modes:s}){mo={again:i,modes:s},ya=0;let r=n?oe.win:oe.lose,o=oe.results,a=oe.modeSelect,l=t?`<span class="kit-tab on res-flag">${oe.results.newBest}</span>`:"";Kt(`
    <div class="kit-panel res-panel${n?" hl":""}" role="dialog" aria-label="${r.title}">
      <div class="kit-head"><span class="kit-divider"></span><h2 class="res-title${n?"":" bad"}">${r.title}</h2><span class="kit-divider"></span></div>
      <div class="res-chips">${IN()}${l}</div>
      <p class="res-flavor">${e}</p>
      <div class="res-stats">
        ${lm("ui-icon_chart",o.score,x.score)}
        ${lm("spr-icon_ghost",o.souls,x.banished)}
        ${lm("ui-icon_lightning",o.chain,`x${x.maxCombo}`)}
        ${lm("ui-icon_trophy",o.best,x.best)}
      </div>
      <div class="res-actions">
        <button type="button" class="kit-btn" data-res="again"><span class="kb"><span class="spr-key_enter"></span></span>${r.againSuffix}</button>
        <button type="button" class="kit-btn" data-res="modes"><span class="kb"><span class="spr-key_esc"></span></span>${a.change}</button>
      </div>
    </div>`,{interactive:!0,cls:"results"}),Bw()}function Bw(){document.querySelectorAll("[data-res]").forEach((n,e)=>{n.addEventListener("pointerenter",t=>{t.pointerType==="mouse"&&(ya=e,B_())}),n.addEventListener("click",()=>n.dataset.res==="again"?mo.again():mo.modes())}),B_(),zw()}function Hw(n,e){mo=e,ya=0,Kt(n,{interactive:!0,cls:"results"}),Bw()}function zw(){let n=document.querySelector(".res-panel");n&&(n.classList.remove("compact"),n.getBoundingClientRect().height>window.innerHeight-8&&n.classList.add("compact"))}window.addEventListener("resize",zw);function B_(){document.querySelectorAll("[data-res]").forEach((n,e)=>n.classList.toggle("on",e===ya))}function Gw(n){return n==="ArrowLeft"||n==="ArrowRight"||n==="KeyA"||n==="KeyD"||n==="Tab"?(ya=1-ya,B_(),!0):n==="Enter"||n==="Space"?((ya===0?mo.again:mo.modes)(),!0):n==="KeyR"?(mo.again(),!0):n==="Escape"?(mo.modes(),!0):!1}var Hi="pause",go=0,Vw=!1,cm=!1,z_=()=>{},Xw=()=>{},qw=()=>"";function $w(n){qw=n}var hh=new Map,Ww=!1,PN=["pause","bag","howto","controls","settings","credits"];function xo(n){return Math.round(Yw(n)*100)}function Yw(n){return Math.max(0,Math.min(1,Number(n)||0))}function G_(){return oe.menu.howto?.clips||[]}function V_(){if(!Ww){Ww=!0;for(let n of G_()){if(!n?.src||hh.has(n.src))continue;hh.set(n.src,"loading");let e=new Image;e.decoding="async",e.onload=()=>{hh.set(n.src,"ready"),cm&&Hi==="howto"&&rc()},e.onerror=()=>{hh.set(n.src,"error"),cm&&Hi==="howto"&&rc()},e.src=n.src}}}function LN(n){return hh.get(n)||"loading"}function NN(){let n=oe.menu,e=n.pause?.lead||"",t="";try{t=qw()}catch{}return`
    <div class="menu-actions">
      ${t||(e?`<p class="menu-lead">${e}</p>`:"")}
      <button type="button" class="menu-btn kit-btn on" data-action="resume">${n.resume}</button>
      <button type="button" class="menu-btn ghost kit-btn" data-action="restart">${n.restart}</button>
      <p class="tiny menu-hint">${or()?n.hintTc:n.hintKb}</p>
    </div>`}var Ar=-1,Kw=n=>`${yr()}/${R.items.cap} \xB7 ${oe.items[n].desc||""}`,W_=(n,e)=>`<span class="bag-n">${e+1}</span><span class="bag-txt">${oe.items[n].name}</span><span class="bag-r">${yt(oe.bag.reach,{m:+Px(n).toFixed(1)})}</span><b class="bag-c">x${se.inv[n]}</b>`;function DN(){let n=oe.bag;se.inv[Rt[Ar]]>0||(Ar=Rt.findIndex(i=>se.inv[i]>0));let e=Rt.map((i,s)=>{let r=se.inv[i],o=oe.items[i];return`<button type="button" class="kit-btn bag-row${s===Ar?" on":""}" data-use="${i}"${r?"":" disabled"} data-desc="${o.desc||""}">
      ${W_(i,s)}</button>`}).join(""),t=Rt[Ar]||Rt[0];return se.preview=Ar>=0?Rt[Ar]:null,`<p class="bag-desc" id="pbagdesc">${Kw(t)}</p><div class="res-actions bag-list">${e}</div><p class="tiny menu-hint">${or()?n.hintTc:n.hintPause}</p>`}function H_(n){return se.inv[n]>0?(se.preview=null,z_(),Ui(n),!0):!1}function jw(n){let e=/^Digit([1-5])$/.exec(n);if(e)return H_(Rt[+e[1]-1]);if(Hi!=="bag")return!1;let t=Rt.map((i,s)=>se.inv[i]>0?s:-1).filter(i=>i>=0);if(!t.length)return!1;if(n==="ArrowUp"||n==="KeyW"||n==="ArrowDown"||n==="KeyS"){let i=t.indexOf(Ar);return Ar=t[(i+(n==="ArrowUp"||n==="KeyW"?-1:1)+t.length)%t.length],rc(),!0}return n==="Enter"||n==="Space"?H_(Rt[Ar]):!1}function ON(){let n=oe.menu.howto,e=G_();if(!e.length)return`<p class="menu-lead">${n.lead}</p>`;go=Math.max(0,Math.min(go,e.length-1));let t=e[go],i=or()&&t.captionTc||t.caption,r=LN(t.src)!=="ready",o=oe.menu.slides||{prev:"Prev",next:"Next",loading:"Loading"};return`
    <div class="menu-slides" aria-label="${n.lead}">
      <figure class="menu-clip kit-tile">
        <div class="menu-clip-media">
          <div class="menu-clip-loading"${r?"":" hidden"}>${o.loading}</div>
          <img src="${t.src}" alt="" width="480" height="270" decoding="async" class="${r?"is-loading":""}" />
        </div>
        <figcaption>${i}</figcaption>
      </figure>
      <div class="menu-slide-nav">
        <button type="button" class="menu-slide-btn kit-tab" data-slide="-1"${go<=0?" disabled":""}>${o.prev}</button>
        <span class="menu-slide-meta">${go+1} / ${e.length}</span>
        <button type="button" class="menu-slide-btn kit-tab" data-slide="1"${go>=e.length-1?" disabled":""}>${o.next}</button>
      </div>
    </div>`}function kN(){return`<ul class="menu-controls">${(or()?oe.menu.controls.touch:oe.menu.controls.keyboard).map(e=>`
    <li><span class="menu-key">${e.keys}</span><span class="menu-act">${e.action}</span></li>`).join("")}</ul>`}function UN(){let n=he.getVolumes(),e=oe.menu.settings;return`
    <div class="menu-setting">
      <label for="vol-sfx">${e.sfx}</label>
      <div class="menu-slider">
        <input id="vol-sfx" type="range" min="0" max="100" step="5" value="${xo(n.sfx)}" data-vol="sfx" style="--pct:${xo(n.sfx)}%" />
        <span class="menu-vol" data-vol-label="sfx">${xo(n.sfx)}</span>
      </div>
    </div>
    <div class="menu-setting">
      <label for="vol-music">${e.music}</label>
      <div class="menu-slider">
        <input id="vol-music" type="range" min="0" max="100" step="5" value="${xo(n.music)}" data-vol="music" style="--pct:${xo(n.music)}%" />
        <span class="menu-vol" data-vol-label="music">${xo(n.music)}</span>
      </div>
    </div>
    <p class="tiny menu-mute">${e.muteHint}</p>`}function FN(){let n=oe.menu.credits||{lead:"Credits",items:[]},e=(n.items||[]).map(t=>`
    <div class="menu-credit">
      <h3>${t.title}</h3>
      <p>${t.body}</p>
    </div>`).join("");return`
    <p class="menu-lead">${n.lead}</p>
    ${e||'<p class="menu-credit">Thanks for playing.</p>'}`}function BN(){return Hi==="bag"?DN():Hi==="howto"?ON():Hi==="controls"?kN():Hi==="settings"?UN():Hi==="credits"?FN():NN()}function HN(){let n=oe.menu;return`
    <div class="menu-panel kit-panel" role="dialog" aria-modal="true" aria-label="${n.title}">
      <div class="menu-head kit-head"><span class="kit-divider"></span><h2>${n.title}</h2><span class="kit-divider"></span></div>
      <div class="menu-tabs" role="tablist">
        ${PN.map(e=>`<button type="button" class="menu-tab kit-tab${Hi===e?" on":""}" data-tab="${e}" role="tab" aria-selected="${Hi===e}">${n.tabs[e]}</button>`).join("")}
      </div>
      <div class="menu-pane" role="tabpanel">${BN()}</div>
    </div>`}function rc(){Kt(HN(),{interactive:!0})}function Zw({resume:n,restart:e}){z_=n,Xw=e,Hi="pause",cm=!0,V_(),rc(),zN()}function Jw(){cm=!1,se.preview=null,Kt(null)}function zN(){if(Vw)return;Vw=!0;let n=document.getElementById("overlay");n.addEventListener("click",e=>{let t=e.target.closest("[data-tab]");if(t){Hi=t.getAttribute("data-tab"),rc();return}let i=e.target.closest("[data-slide]");if(i){let a=Number(i.getAttribute("data-slide"))||0,l=Math.max(0,G_().length-1);go=Math.max(0,Math.min(l,go+a)),rc();return}let s=e.target.closest("[data-use]");if(s){H_(s.getAttribute("data-use"));return}let r=e.target.closest("[data-action]");if(!r)return;let o=r.getAttribute("data-action");o==="resume"&&z_(),o==="restart"&&Xw()}),n.addEventListener("mouseover",e=>{let t=e.target.closest("[data-use]"),i=document.getElementById("pbagdesc"),s=t?.getAttribute("data-use");s&&i&&(i.textContent=Kw(s)),s&&se.inv[s]>0&&(se.preview=s)}),n.addEventListener("input",e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||!t.dataset.vol)return;let i=Yw(Number(t.value)/100);t.dataset.vol==="sfx"&&he.setSfxVolume(i),t.dataset.vol==="music"&&he.setMusicVolume(i),t.style.setProperty("--pct",`${xo(i)}%`);let s=n.querySelector(`[data-vol-label="${t.dataset.vol}"]`);s&&(s.textContent=String(xo(i)))}),n.addEventListener("touchstart",e=>{e.target.closest(".menu-panel")&&e.stopPropagation()},{capture:!0})}var cn=()=>oe.ot,dm=n=>cn().challenges[n],Ns=0,um=Is(),hm=null,fh="brief";var GN=n=>oe.levels[n.stageId];$w(()=>{if(!k.on||!k.def)return"";let n=dm(k.def.id);return n?`<div class="menu-brief"><h3 class="menu-brief-name">${n.name}</h3><p class="menu-lead">${n.objective}</p><p class="menu-lead menu-rule">${n.rule}</p></div>`:""});var zi=()=>document.getElementById("overlay"),Qw=(n,e,t)=>e==="wardMilli"?String(Math.round(t/1e3)):e==="weighted"?(t/4).toFixed(2).replace(/\.?0+$/,""):String(t);function dh(n,e){return ha(Jn[n],{seed:ku(um),date:um,practice:e})}function q_(n=null){co(),um=Is(),hm=lo(um).id,Ns=n??Jn.indexOf(hm),fh="brief",x.state="brief",he.theme(!0),he.warmScore("overtime"),fm()}function fm(){let n=Jn[Ns],e=dm(n),t=n===hm,i=dh(Ns,!1),s=tE(i);dr(i.stageId),Kt(`
    <div class="kit-panel res-panel ot-brief${t?" hl":""}" role="dialog" aria-label="${e.name}">
      <div class="kit-head"><span class="kit-divider"></span><h2 class="res-title">${e.name}</h2><span class="kit-divider"></span></div>
      <div class="res-chips"><span class="kit-tab ${t?"on":""} res-mode">${t?cn().today:cn().archiveTag}</span><span class="kit-tab res-mode">${GN(i)}</span><span class="kit-tab res-mode">${yt(cn().rounds,{s:Math.round(i.roundTicks/60)})}</span></div>
      <p class="res-flavor ot-obj">${e.objective}</p>
      <p class="res-flavor ot-rule">${e.rule}</p>
      <div class="res-stats"><div class="kit-tile res-stat ot-best"><span class="ui-icon_trophy"></span><span class="res-label">${cn().best}</span><b class="res-value${s.length>=6?" long":""}">${s}</b></div>
        <div class="kit-tile res-stat"><span class="ui-icon_hourglass"></span><span class="res-label">${Jn.indexOf(n)+1}/${Jn.length}</span><b class="res-value">${t?"":"-"}</b></div></div>
      ${t?"":`<p class="tiny ot-note">${cn().notToday}</p>`}
      <div class="res-actions">
        ${t?`<button type="button" class="kit-btn" data-ot="play"><span class="kb"><span class="spr-key_enter"></span></span>${cn().play}</button>`:""}
        <button type="button" class="kit-btn${t?" ghost":""}" data-ot="${t?"practice":"play"}">${cn().practice}</button>
        <button type="button" class="kit-btn ghost" data-ot="board">${cn().board.title}</button>
        <button type="button" class="kit-btn ghost" data-ot="prev" aria-label="Previous"><span class="ui-arrow_l"></span></button>
        <button type="button" class="kit-btn ghost" data-ot="next" aria-label="Next"><span class="ui-arrow_r"></span></button>
        <button type="button" class="kit-btn ghost" data-ot="back"><span class="kb"><span class="spr-key_esc"></span></span>${cn().back}</button>
      </div>
    </div>`,{interactive:!0,cls:"results"}),zi().querySelectorAll("[data-ot]").forEach(r=>r.addEventListener("click",()=>va(r.dataset.ot))),nE()}function eE(){try{return tE(lo(Is()))}catch{return"-"}}function tE(n){try{let e=JSON.parse(localStorage.getItem(`gs_ot:best:${Er(n)}`)||"null");return e?fp(n.scorePolicy,e.result):cn().noBest}catch{return"-"}}function nE(){let n=zi()?.querySelector(".res-panel");n&&(n.classList.remove("compact"),n.getBoundingClientRect().height>window.innerHeight-8&&n.classList.add("compact"))}window.addEventListener("resize",nE);function va(n){if(n==="play")return Ns!==Jn.indexOf(hm)?X_(dh(Ns,!0),!1):sE(dh(Ns,!1));if(n==="practice")return X_(dh(Ns,!0),!1);if(n==="board")return VN();if(n==="prev"||n==="next")return Ns=(Ns+(n==="next"?1:Jn.length-1))%Jn.length,he.blip(n==="next"),fm();if(n==="back")return Ds()}function iE(n){if(fh==="board"){(n==="Escape"||n==="Enter"||n==="Space"||n==="KeyB")&&(fm(),fh="brief");return}if(n==="Enter"||n==="Space")return va("play");if(n==="KeyP")return va("practice");if(n==="KeyB"||n==="KeyL")return va("board");if(n==="ArrowLeft"||n==="KeyA")return va("prev");if(n==="ArrowRight"||n==="KeyD")return va("next");if(n==="Escape"||n==="Backspace")return va("back")}function X_(n,e){k.ranked=e,k.runId=null,k.pendingRun=null,Nn({mode:"overtime",def:n})}async function sE(n){try{let e=await Tr.startRun(n,`${n.hash}:${Date.now()}:${Math.random().toString(36).slice(2)}`);k.ranked=!0,k.runId=e.runId,Nn({mode:"overtime",def:e.definition})}catch(e){uo(`${e.message}`,3)}}_i.restart=()=>k.ranked&&k.def?sE(k.def):X_(k.def,!1);_i.toast=(n,e)=>{n==="round"?uo(e===0?cn().round.first:cn().round.more[e-1],2.2):n==="break"&&uo(yt("{t}",{t:cn().round.more[e-1]||""}),2.5)};async function VN(){fh="board";let n=dh(Ns,!1),e=cn().board,t=await Tr.getLeaderboard(n,0,25),i=t.rows.map(s=>`<div class="kit-tile ot-row${s.avatar?" has-av":""}"><b>${s.rank}</b>${s.avatar?`<img class="ot-av" src="${String(s.avatar).replace(/"/g,"")}" alt="" referrerpolicy="no-referrer">`:""}<span class="res-label">${s.userName||e.you}</span><span class="res-value">${fp(n.scorePolicy,s.result)}</span><span class="tiny">${s.result.done?e.completed:e.failed}</span></div>`).join("");Kt(`
    <div class="kit-panel res-panel compact ot-board" role="dialog" aria-label="${e.title}">
      <div class="kit-head"><span class="kit-divider"></span><h2>${e.title}</h2><span class="kit-divider"></span></div>
      <p class="tiny ot-note">${dm(n.id).name}</p>${t.community&&t.community.runs>0?`<p class="tiny ot-note">${yt(e.town,{runs:t.community.runs,kills:t.community.kills})}</p>`:""}
      <div class="ot-rows">${i||`<p class="res-flavor">${e.empty}</p>`}</div>
      <div class="res-actions"><button type="button" class="kit-btn" data-ot="close"><span class="kb"><span class="spr-key_esc"></span></span>${cn().back}</button></div>
    </div>`,{interactive:!0,cls:"results"}),zi().querySelectorAll(".ot-av").forEach(s=>s.addEventListener("error",()=>{s.parentElement?.classList.remove("has-av"),s.remove()})),zi().querySelector('[data-ot="close"]').addEventListener("click",()=>{fh="brief",fm()})}var WN=(n,e,t)=>`<div class="kit-tile res-stat"><span class="${n}"></span><span class="res-label">${e}</span><b class="res-value${String(t).length>=6?" long":""}">${t}</b></div>`;_i.results=n=>{let e=cn().results,t=cn().metric,i=k.def,s=i.scorePolicy,r=Object.keys(t),o=["score","bestChain","kills","hp","unusedDashes","wardMilli","weighted","banked"],a=XN(s),l=a.slice(0,3).map((h,d)=>WN(["ui-icon_chart","ui-icon_lightning","spr-icon_ghost"][d],t[h],Qw(s,h,n.tuple[d]))).join(""),c=n.rounds.map(h=>`<span class="tiny">${yt(oe.ot.hud.round,{n:h.round,total:3})}  ${Qw(s,a[0],dp(s,h)[0])}  ${t.hp} ${h.hp}${h.partial?"  X":""}</span>`).join(""),u=k.ranked&&!i.practice;Hw(`
    <div class="kit-panel res-panel ot-results${n.done?" hl":""}" role="dialog" aria-label="${n.done?e.complete:e.failed}">
      <div class="kit-head"><span class="kit-divider"></span><h2 class="res-title${n.done?"":" bad"}">${n.done?e.complete:e.failed}</h2><span class="kit-divider"></span></div>
      <div class="res-chips"><span class="kit-tab res-mode">${dm(i.id).name}</span><span class="kit-tab res-mode ot-status">${u?e.saving:e.practiceNote}</span></div>
      ${n.done?"":`<p class="res-flavor">${n.reason==="wards"?e.wards:e.death}</p>`}
      <div class="res-stats">${l}<div class="kit-tile res-stat ot-rank"><span class="ui-icon_trophy"></span><span class="res-label">${e.best}</span><b class="res-value">-</b></div></div>
      <div class="ot-rounds">${c}</div>
      <div class="res-actions">
        <button type="button" class="kit-btn" data-res="again"><span class="kb"><span class="spr-key_enter"></span></span>${cn().retry}</button>
        <button type="button" class="kit-btn" data-res="modes"><span class="kb"><span class="spr-key_esc"></span></span>${cn().brief}</button>
      </div>
    </div>`,{again:()=>_i.restart(),modes:()=>q_(Jn.indexOf(i.id))}),u&&k.runId&&Tr.submitRun(k.runId,k.log,n).then(h=>{let d=zi()?.querySelector(".ot-status"),f=zi()?.querySelector(".ot-rank .res-value");if(d&&(d.textContent=h.status==="quarantined"?e.held:e.recorded),f&&(f.textContent=h.rank?`#${h.rank}`:"-"),Tr.share&&h.status!=="quarantined"&&zi()?.querySelector(".res-actions")&&!zi().querySelector("[data-share]")){let p=document.createElement("button");p.type="button",p.className="kit-btn ghost",p.dataset.share="1",p.textContent=e.share,p.addEventListener("click",async()=>{if(!p.disabled){p.disabled=!0,p.textContent=e.sharing;try{let v=await Tr.share(k.runId);p.textContent=e.shared,(!v||!v.posted&&!v.already)&&(p.disabled=!1,p.textContent=e.shareFailed)}catch{p.disabled=!1,p.textContent=e.shareFailed}}}),zi().querySelector(".res-actions").prepend(p)}h.newBest&&zi()?.querySelector(".res-panel")&&(zi().querySelector(".ot-rank .res-label").textContent=e.newBest.slice(0,12)),k.submit=h}).catch(h=>{let d=zi()?.querySelector(".ot-status");d&&(d.textContent=h.code==="RUN_EXPIRED"?e.tooLate:e.saveFailed)})};var XN=n=>({chain:["score","bestChain","kills"],outrun:["score","kills","hp"],foot:["score","kills","hp"],hunt:["kills","score","hp"],budget:["kills","unusedDashes","score"],wards:["wardMilli","score"],stakes:["weighted","banked","hp"],delivery:["banked","hp","score"]})[n];var Gi=[{id:"night",mode:"night",art:"mode_night"},{id:"quick",mode:null,art:"mode_quick",locked:!0},{id:"overtime",mode:"overtime",art:"mode_overtime"}],_n=0,ph=-1,_o=1,qN=()=>{let n=oe.titleScreen,e=0;return`
    <span class="ui-corner_l ms-corner l"></span><span class="ui-corner_r ms-corner r"></span>
    <span class="spr-logo title-logo" role="img" aria-label="${n.ariaLabel}"></span>
    <div class="kit-head title-rule"><span class="kit-divider"></span><span class="ui-pip"></span><span class="kit-divider"></span></div>
    <p class="flavor">${n.flavor}</p>
    <div class="howto title-chips">
      <span class="kit-tile kb">${n.moveKb}</span><span class="kit-tile kb">${n.crossKb}</span>
      <span class="kit-tile tc">${n.moveTc}</span><span class="kit-tile tc">${n.crossTc}</span>
      <div class="sub">${n.howto}<span class="tc"><br>${n.howtoTouch}</span>${n.howtoEnd?`<br>${n.howtoEnd}`:""}</div>
    </div>
    <button type="button" class="kit-btn on title-start" data-start><span class="title-start-text">${_l(n.startKb,n.startTc,n.startSuffix)}</span></button>
    <p class="tiny"><span class="kb">${n.hints}</span>${e?` | ${yt(n.best,{n:e})}`:""}</p>`};function xh(){x.state="title",he.theme(!0),Kt(qN(),{interactive:!0,cls:"title"}),_h().querySelector("[data-start]")?.addEventListener("click",()=>{he.unlock(),Ds()})}function $N(n,e){let t=oe.modeSelect.modes[n.id],i={rounds:Ko.rounds.length,best:n.id==="overtime"?eE():"-"},s=t.lines.map(([o,a])=>`<span class="ms-line"><span class="ui-icon_${o}"></span>${yt(a,i)}</span>`).join(""),r=n.locked?`${n.art}_locked`:n.art;return`<button type="button" class="ms-card${n.locked?" locked":""}" data-i="${e}" role="option" aria-label="${t.name}${n.locked?` (${oe.modeSelect.locked})`:""}">
      <span class="ms-pip t"></span><span class="ms-pip b"></span><span class="ms-pip l"></span><span class="ms-pip r"></span>
      <span class="ui-spark ms-spark a"></span><span class="ui-spark_s ms-spark b"></span>
      <span class="ms-art"><span class="ui-${r}"></span></span>
      <span class="ms-name">${t.name}</span>
      <span class="ms-rule"><span class="ui-${n.locked?"pip_lock":"pip"}"></span></span>
      ${n.locked?`<span class="ms-line ms-locked"><span class="ui-icon_lock"></span>${oe.modeSelect.locked}</span>`:s}
    </button>`}function YN(){let n=oe.modeSelect;return`
    <span class="ui-corner_l ms-corner l"></span><span class="ui-corner_r ms-corner r"></span>
    <div class="ms-head"><span class="ms-divider"></span><h2 class="ms-title">${n.title}</h2><span class="ms-divider"></span></div>
    <div class="ms-cards" role="listbox" aria-label="${n.title}">${Gi.map($N).join("")}</div>
    <div class="ms-bar">
      <button type="button" class="ms-arrow l" data-step="-1" aria-label="Previous"><span class="ui-arrow_l"></span></button>
      <p class="ms-desc"></p>
      <button type="button" class="ms-arrow r" data-step="1" aria-label="Next"><span class="ui-arrow_r"></span></button>
    </div>
    <div class="ms-diff" role="group" aria-label="${n.difficulty.label}">
      <button type="button" class="ms-darrow l" data-tier="-1" aria-label="Easier"><span class="ui-arrow_l"></span></button>
      <span class="ms-diff-label">${n.difficulty.label}</span>
      <span class="ms-diff-name"></span>
      <span class="ms-diff-pips">${[1,2,3,4,5].map(()=>'<span class="ui-dot_off"></span>').join("")}</span>
      <button type="button" class="ms-darrow r" data-tier="1" aria-label="Harder"><span class="ui-arrow_r"></span></button>
      <span class="ms-hint kb ms-diff-keys">${n.difficulty.keys}</span>
    </div>
    <div class="ms-foot">
      <span class="ms-hint kb"><span class="spr-key_esc"></span> ${n.back}</span>
      <span class="ms-dots">${Gi.map(()=>'<span class="ui-dot_off"></span>').join("")}</span>
      <span class="ms-hint kb"><span class="spr-key_enter"></span> ${n.clockIn}</span>
      <span class="ms-hint tc ms-taphint"></span>
    </div>`}var _h=()=>document.getElementById("overlay");function mh(){let n=_h();if(!n)return;Gi[_n].mode==="overtime"&&he.warmScore("overtime"),n.querySelectorAll(".ms-card").forEach((o,a)=>{o.classList.toggle("sel",a===_n),o.setAttribute("aria-selected",a===_n?"true":"false")}),n.querySelectorAll(".ms-dots > span").forEach((o,a)=>{o.className=a===_n?"ui-dot_on":"ui-dot_off"});let e=Gi[_n],t=oe.modeSelect,i=ph===_n&&!e.locked;n.querySelector(".ms-desc").textContent=i&&document.body.classList.contains("touch")?t.tapAgain:t.modes[e.id].desc,n.querySelector(".ms-taphint").textContent=i?t.tapAgain:t.tapCard;let s=n.querySelector(".ms-diff"),r=e.mode==="night";s.classList.toggle("off",!r),s.querySelector(".ms-diff-name").textContent=t.difficulty.tiers[_o-1],s.querySelectorAll(".ms-diff-pips > span").forEach((o,a)=>{o.className=a<_o?"ui-dot_on":"ui-dot_off"}),rE()}function rE(){let n=_h();if(!n||!n.classList.contains("modesel"))return;let e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hs"))||2,t=window.innerWidth/e,i=window.innerHeight/e;n.classList.toggle("ms-narrow",t<336),n.classList.toggle("ms-short",i<212),n.classList.toggle("ms-tiny",i<206),n.style.setProperty("--bgk",String(Math.max(1,Math.ceil(Math.max(t/480,i/270)))))}window.addEventListener("resize",rE);function Ds(){co(),x.state="select",he.theme(!0);let n=kw(),e=Gi.findIndex(i=>i.mode&&i.mode===(n||"night"));_n=e>=0?e:0,ph=-1,_o=om(),Kt(YN(),{interactive:!0,cls:"modesel"});let t=_h();t.querySelectorAll(".ms-card").forEach(i=>{let s=+i.dataset.i;i.addEventListener("pointerenter",r=>{r.pointerType==="mouse"&&_n!==s&&(_n=s,he.blip(),mh())}),i.addEventListener("click",r=>KN(s,r.pointerType||"mouse"))}),t.querySelectorAll(".ms-arrow").forEach(i=>i.addEventListener("click",()=>gh(+i.dataset.step))),t.querySelectorAll(".ms-darrow").forEach(i=>i.addEventListener("click",()=>$_(+i.dataset.tier))),mh()}function gh(n){_n=(_n+n+Gi.length)%Gi.length,ph=-1,he.blip(n>0),mh()}function $_(n){if(Gi[_n].mode!=="night")return;let e=Math.min(5,Math.max(1,_o+n));if(e===_o){he.deny();return}_o=e,am(_o),he.blip(n>0),mh()}function KN(n,e){if(e==="touch"&&(_n!==n||ph!==n)){_n!==n&&he.blip(),_n=n,ph=n,mh();return}_n=n,pm()}function pm(){let n=Gi[_n];if(n.locked){he.deny();let e=_h()?.querySelector(`.ms-card[data-i="${_n}"]`);return e&&(e.classList.remove("nope"),e.offsetWidth,e.classList.add("nope")),!1}return Uw(n.mode),n.mode==="overtime"?(q_(),!0):(Ts(_o),Nn({mode:n.mode}),!0)}var oE=()=>Gi[_n];function aE(n){n==="ArrowLeft"||n==="KeyA"?gh(-1):n==="ArrowRight"||n==="KeyD"?gh(1):n==="ArrowUp"||n==="KeyW"?$_(1):n==="ArrowDown"||n==="KeyS"?$_(-1):n==="Enter"||n==="Space"?pm():(n==="Escape"||n==="Backspace")&&xh()}var oc=new ne,lE=new ne,Y_=new ne,jN=.35;function ZN(n,e,t){let i=Math.atan2(e.y,e.x),s=n.hunter;for(let o=0;o<=8;o++){let a=o===0?0:Math.ceil(o/2)*(Math.PI/8)*((o%2?1:-1)*s.side),l=i+a;Y_.set(Math.cos(l),Math.sin(l));let c=n.pos.clone().addScaledVector(Y_,.9);if(!(Math.abs(c.x)>R.arena.x-.7||Math.abs(c.y)>R.arena.z-.7)&&!Jt(c,n.realm,jN))return Y_.clone()}let r=i+Math.PI/2*s.side;return new ne(Math.cos(r),Math.sin(r))}function cE(n,e,t){let i=n.hunter,s=x.pos;oc.copy(s).sub(n.pos);let r=oc.length()||.001;if(i.cool-=e,i.wind>0){if(Tu(n.pos,s,n.realm,.15)){i.wind=0,n.charge=0,i.cool=Math.max(i.cool,Pn.lingerAfterBlock);return}if(i.wind-=e,n.charge=1-Math.max(0,i.wind)/Pn.windup,i.wind<=0){n.charge=0,i.cool=t.shotInterval;let l=s.clone().sub(n.pos).normalize();aa(n.pos,l,n.realm,n.realm?Ce.lavender:Ce.amber,{speed:t.shotSpeed*R.player.speed,life:Pn.shotLife,ot:!0}),Re("ot_shot",{id:n.id,realm:n.realm})}return}n.charge=0;let o=0,a=null;if(i.commit=Math.max(0,i.commit-e),r<Pn.retreatBelow?((i.commit<=0||!i.heading)&&(i.heading=ZN(n,oc.clone().multiplyScalar(-1/r),r),i.commit=.35),a=i.heading,o=t.retreat*R.player.speed):r>Pn.holdBelow?(i.heading=null,a=oc.clone().multiplyScalar(1/r),o=Pn.approach):i.heading=null,a&&o>0){let l=n.pos.clone();lE.copy(l).addScaledVector(a,o*e),n.pos.copy(Qo(l,lE,n.realm).pos);let c=n.pos.distanceTo(l),u=o*e;i.stuck=c<u*.25?i.stuck+e:Math.max(0,i.stuck-e*2),i.stuck>.3&&(i.stuck=0,i.side=-i.side,i.heading=new ne(-oc.y/r*i.side,oc.x/r*i.side),i.commit=.7)}i.cool<=0&&r<=Pn.fireRange&&!Tu(n.pos,s,n.realm,.15)&&(i.wind=Pn.windup)}var uE=[{id:"intro",at:0,modes:["night"],mood:"happy",html:()=>oe.tips.intro},{id:"cross",at:2,modes:["night"],when:()=>!x.crossed,html:()=>or()?oe.tips.crossTc:oe.tips.crossKb},{id:"wisp",at:0,modes:["night"],mood:"curious",when:()=>Me.enemies.some(n=>n.wisp&&n.spawn<=0),html:()=>oe.tips.wisp},...["moth","bloom","choir","bell"].map(n=>({id:n,at:0,modes:["night"],mood:"concerned",when:()=>Me.enemies.some(e=>e.kind===n&&e.spawn<=0),html:()=>oe.tips[n]}))],hE=uE.map(n=>n.id),mm=null,dE=0;function fE(){for(let n of uE)if(!(x.notes.has(n.id)||n.modes&&!n.modes.includes(x.mode)||x.elapsed<n.at||n.when&&!n.when())){if(x.notes.add(n.id),x.botInput||x.botAim){n.then?.();continue}return mm=n,dE=performance.now(),x.state="tutorial",u1(n.html(),n.mood),!0}return!1}function ba(){if(x.state!=="tutorial"||performance.now()-dE<bf)return!1;x.state="playing",fa();let n=mm;return mm=null,n?.then?.(),!0}function pE(){mm=null}var Wn=new ne,Wt=new ne,JN=new ne;xn.walk=(n,e,t)=>sc()?Qo(n,e,t).pos:(e.x=Je.clamp(e.x,-R.arena.x+R.arena.enemyPad,R.arena.x-R.arena.enemyPad),e.y=Je.clamp(e.y,-R.arena.z+R.arena.enemyPad,R.arena.z-R.arena.enemyPad),e);xn.popup=Xl;xn.toast=uo;xn.canUse=()=>x.mode!=="overtime"||IS();xn.used=n=>{x.mode==="overtime"&&DS(n)};_i.finish=(n,e)=>cc(n,e);function gE(n,e){for(let t of[...Me.enemies])t.realm===x.realm&&!x.dashHit.has(t)&&gm(t.pos,n,e)<R.dash.hitRadius&&(x.dashHit.add(t),t.shield>0?tD(t):yE(t));if(N.boss&&N.boss.hp>0&&gm(N.boss.pos,n,e)<R.campaign.bossRadius&&$p(),N.boss)for(let t of N.boss.decoys)!t.hit&&gm(t.pos,n,e)<R.campaign.bossRadius&&Yp(t)}function QN(n,e,t){let i=n.map(([l,c])=>l.distanceTo(c)),s=i.reduce((l,c)=>l+c,0)||1,r=0,o=e*s,a=t*s;for(let l=0;l<n.length;l++){let c=i[l],u=Math.max(o,r),h=Math.min(a,r+c);if(h>u+1e-6){let[d,f]=n[l],p=c<1e-6?1:c;gE(d.clone().lerp(f,(u-r)/p),d.clone().lerp(f,(h-r)/p))}r+=c}}var xm=null,xE=n=>{xm=n};function eD(n){return n?.def?n.def:n?.challenge?ha(n.challenge,{seed:xm??void 0,practice:!!n.practice}):k.def||WS()}function Nn(n){(n?.mode==="night"||n?.mode==="overtime")&&(x.mode=n.mode);let e=x.mode==="overtime"?eD(n):null;x.mode==="night"&&co(),Me.enemies.forEach(t=>Le.remove(t.node)),Me.projectiles.forEach(t=>Le.remove(t.node)),Me.enemies=[],Me.projectiles=[],rS(),nS(),io.tick=0,Sp(),x.best=uh(x.mode),x.seed=Xf(e?e.seed:xm??void 0),xm=null,x.dashId=0,mS(x.seed),Object.assign(x,{state:"playing",realm:0,hp:R.player.maxHp,score:0,combo:0,comboTimer:0,timeLeft:R.run.totalTime,elapsed:0,dashCd:0,dashRemaining:0,invuln:0,spawnClock:R.run.startSpawnClock,hitStop:0,banished:0,maxCombo:0,crossed:!1}),x.pos.set(...R.player.startPos),x.facing.set(0,-1),x.dashHit.clear(),x.notes=new Set,pE(),Re("run_started",{seed:x.seed,mode:x.mode}),he.start(),he.score(x.mode==="overtime"?"overtime":"night"),he.music(!0),he.theme(!1),x.mode==="night"?Mw(n?.level>0?n.level:0):(Sw(),OS(e)),Kt(null),fa(),Ps()}function lc(){return x.mode==="overtime"?(fa(),_i.restart?_i.restart():Nn(),!1):(x.mode==="night"&&N.on&&he.music(!0),x.mode==="night"&&N.on&&ch()?(fa(),Kt(null),!0):(Nn(),!1))}var mE=()=>{wr("ending",()=>cc(!0))};function cc(n,e){if(x.state=n?"won":"lost",fa(),x.mode==="overtime"){if(k.phase!=="done"){yp(n,e??(n?"complete":"death"));return}Re("run_finished",{won:n,score:x.score,banished:x.banished,maxCombo:x.maxCombo,ranked:!k.def.practice}),he.music(!1),n?he.win():he.lose(),_i.results?.(k.result);return}let t=uh(x.mode);x.best=Math.max(t,x.score),Re("run_finished",{won:n,score:x.score,banished:x.banished,maxCombo:x.maxCombo}),rm(x.mode,x.best),he.music(!1),n?he.win():he.lose(),Fw({won:n,newBest:x.score>t&&x.score>0,flavor:n?oe.win.flavor:yt(oe.lose.flavor,{time:t_()}),again:()=>{n?Nn():lc()},modes:()=>Ds()})}function yh(){x.state==="playing"&&(x.state="paused",Re("paused"),Zw({resume:_m,restart:lc}))}function _m(){x.state==="paused"&&(x.state="playing",Re("resumed"),Jw())}function _E(){x.state==="paused"?_m():yh()}function Ma(){if(x.dashCd>0||x.dashRemaining>0||!CS())return;(x.touchCross||x.botAim)&&nD();let n=x.realm,e=1-n;if(Iw()){let s=OM(x.pos,e);if(!s)return;x.pos.copy(s)}x.realm=e,x.crossed=!0,x.dashCd=R.dash.cooldown*yw(),x.dashRemaining=R.dash.duration,x.dashStart.copy(x.pos);let t=R.dash.distance*F_(),i=0;if(sc()){let s=Vf(x.pos,x.facing,t,x.realm);x.dashEnd.copy(s.pos),x.dashSegs=s.segs,i=s.adjusted?R.dash.landGrace:0}else x.dashEnd.copy(x.pos).addScaledVector(x.facing,t),x.dashEnd.x=Je.clamp(x.dashEnd.x,-R.arena.x+R.arena.playerPad,R.arena.x-R.arena.playerPad),x.dashEnd.y=Je.clamp(x.dashEnd.y,-R.arena.z+R.arena.playerPad,R.arena.z-R.arena.playerPad),x.dashSegs=null;N.boss&&(N.boss.hitThisDash=!1),x.dashHit.clear(),x.dashU=0,x.dashId++,x.invuln=Math.max(x.invuln,R.dash.duration+R.dash.invulnPad+i),Re("realm_changed",{from:n,to:x.realm}),Re("dash_started",{dashId:x.dashId,from:[x.dashStart.x,x.dashStart.y],to:[x.dashEnd.x,x.dashEnd.y],realm:x.realm}),PS(),x.flash=.35,x.ripple=0,he.cross(x.realm),Yt(x.pos.x,.6,x.pos.y,{n:16,color:x.realm?Ce.lavender:Ce.amber,speed:3,up:1.5,life:.5})}function tD(n){n.shield-=1,x.score+=R.spirits.choir.shieldPoints,x.hitStop=R.hitStop.duration*.6,x.shake=Math.max(x.shake,.14),Yt(n.pos.x,.9,n.pos.y,{n:22,color:15260864,speed:4.5,up:3,life:.7,size:2,grav:4}),Xl(n.pos,`+${R.spirits.choir.shieldPoints}`,!1),n.rig?.shatter?.(),Re("enemy_shield_broken",{id:n.id,realm:n.realm,dashId:x.dashId}),he.crack()}function yE(n){if(n.dead)return;x.combo+=1,x.comboTimer=R.combo.window,x.maxCombo=Math.max(x.maxCombo,x.combo);let e=R.combo.baseScore*x.combo;x.score+=e,x.banished++,x.dashCd=Math.max(R.dash.cooldownFloor,x.dashCd-R.dash.refundPerKill),x.hitStop=R.hitStop.duration,x.shake=Math.max(x.shake,.18);let t=n.realm?Ce.lavender:Ce.parchment;Yt(n.pos.x,.8,n.pos.y,{n:26,color:t,speed:4,up:3,life:.8,size:3}),Yt(n.pos.x,.8,n.pos.y,{n:10,color:16777215,speed:2,up:4,life:.5,size:2,grav:2}),Xl(n.pos,`+${e}${x.combo>1?` <i>x${x.combo}</i>`:""}`,x.combo>1),x.mode==="overtime"&&R_(n.pos,{combo:x.combo,score:x.score,banished:x.banished}),Re("enemy_banished",{id:n.id,wisp:n.wisp,realm:n.realm,combo:x.combo,points:e,dashId:x.dashId}),nm(n),HS(n),up(n,{souls:N.level?.kind==="souls"}),he.banish(x.combo);try{navigator.vibrate&&navigator.vibrate(15)}catch{}Zn(n)}ih.kill=n=>{n.shield=0,yE(n)};function ac(n){if(!(n.kind!=="boss"&&vS(x.pos))&&!pS()){x.hp-=1,x.combo=0,x.invuln=R.player.hitInvuln,x.hurt=1,x.shake=.45,Yt(x.pos.x,.8,x.pos.y,{n:18,color:Ce.pink,speed:3.5,up:2.5,life:.6}),Re("player_damaged",{hp:x.hp,source:n}),im(),zS(),he.hit();try{navigator.vibrate&&navigator.vibrate(80)}catch{}x.hp<=0&&cc(!1)}}var gm=(n,e,t)=>{let i=t.clone().sub(e),s=i.lengthSq();if(s<.001)return n.distanceTo(e);let r=Je.clamp(n.clone().sub(e).dot(i)/s,0,1);return n.distanceTo(e.clone().addScaledVector(i,r))};function nD(){let n=null,e=1/0;for(let t of Me.enemies){if(t.realm===x.realm||t.spawn>0)continue;let i=t.pos.clone().sub(x.pos),s=i.length();if(s<.5||s>R.dash.distance+R.dash.aimRangePad)continue;let r=Math.acos(Je.clamp(i.dot(x.facing)/s,-1,1));if(r>R.dash.aimCone)continue;let o=r*3+s*.2;o<e&&(e=o,n=i.divideScalar(s))}n&&x.facing.copy(n)}function vE(n){if(x.elapsed+=n,x.timeLeft=Math.max(0,x.timeLeft-n),x.spawnClock-=n,x.dashCd=Math.max(0,x.dashCd-n),x.invuln=Math.max(0,x.invuln-n),x.mode==="night"&&QS()||(x.comboTimer-=n,x.comboTimer<=0&&(x.combo=0)),x.mode==="night"){let i=ht.phase;if(JS(n)==="complete"&&Lw()==="win"){mE();return}i==="active"&&ht.phase==="intermission"?uo(oe.rounds.clear,2):i==="intermission"&&ht.phase==="active"&&uo(yt(oe.rounds.start,{n:ht.round+1}),2)}else GS();if(fE())return;if(x.dashRemaining>0){x.dashRemaining=Math.max(0,x.dashRemaining-n);let i=1-x.dashRemaining/R.dash.duration,s=1-Math.pow(1-i,2);x.dashSegs?(QN(x.dashSegs,x.dashU||0,s),x.dashU=s,x.pos.copy(DM(x.dashSegs,s))):(x.pos.copy(x.dashStart).lerp(x.dashEnd,s),gE(x.dashStart,x.pos)),Yt(x.pos.x,.5+At()*.6,x.pos.y,{n:4,color:x.realm?Ce.lavender:Ce.amber,speed:.6,up:.3,life:.35,grav:0}),x.moving=1}else{let i=0,s=0;(pi.has("KeyD")||pi.has("ArrowRight"))&&(i+=1),(pi.has("KeyA")||pi.has("ArrowLeft"))&&(i-=1),(pi.has("KeyS")||pi.has("ArrowDown"))&&(s+=1),(pi.has("KeyW")||pi.has("ArrowUp"))&&(s-=1),si.active&&(i=si.x*si.mag,s=si.y*si.mag),x.botInput&&(i=x.botInput.x,s=x.botInput.y),x.mode==="overtime"&&NS(i,s);let r=Math.hypot(i,s);if(r>.01){x.facing.set(i/r,s/r);let o=(R.player.speed+tm())*Math.min(1,Math.max(r,R.player.minStickMag))*n;sc()?x.pos.copy(Qo(x.pos,Wn.copy(x.pos).addScaledVector(x.facing,o),x.realm).pos):x.pos.addScaledVector(x.facing,o),x.moving=Math.min(1,x.moving+n*8),x.step+=n*12,At()<n*10&&Yt(x.pos.x,.05,x.pos.y,{n:1,color:6969966,speed:.4,up:.6,life:.4,grav:-3})}else x.moving=Math.max(0,x.moving-n*8)}sc()||(x.pos.x=Je.clamp(x.pos.x,-R.arena.x+R.arena.playerPad,R.arena.x-R.arena.playerPad),x.pos.y=Je.clamp(x.pos.y,-R.arena.z+R.arena.playerPad,R.arena.z-R.arena.playerPad));let e=x.dashCd<=0&&x.dashRemaining<=0;Wn.copy(x.pos).addScaledVector(x.facing,R.dash.distance*F_()),Wn.x=Je.clamp(Wn.x,-R.arena.x+R.arena.playerPad,R.arena.x-R.arena.playerPad),Wn.y=Je.clamp(Wn.y,-R.arena.z+R.arena.playerPad,R.arena.z-R.arena.playerPad);for(let i of Me.enemies)i.targeted=e&&i.realm!==x.realm&&i.spawn<=0&&gm(i.pos,x.pos,Wn)<R.dash.hitRadius;for(let i of[...Me.enemies]){if(i.bob+=n*2.5,i.spawn>0){i.spawn-=n;continue}if(se.freeze>0)continue;if(i.pulse){let c=i.pulse,u=R.spirits.bell;c.r+=u.waveSpeed*n;let h=Math.hypot(x.pos.x-c.x,x.pos.y-c.z);if(!c.hit&&i.realm===x.realm&&Math.abs(h-c.r)<u.band&&x.invuln<=0&&x.dashRemaining<=0&&(c.hit=!0,ac({kind:"bell",id:i.id}),x.state!=="playing"))return;c.r>=u.waveMax&&(i.pulse=null)}if(i.ward){let c=Nx(i);if(c){Wn.copy(c.pos).sub(i.pos);let u=Wn.length();u>R.items.lure.contact?i.pos.addScaledVector(Wn.multiplyScalar(1/(u||1)),i.wardSpeed*n):Ou(c,R.items.lure.dps*n),i.atk=R.campaign.wardWindup}else em(i,n);if(i.realm===x.realm&&i.pos.distanceTo(x.pos)<R.enemy.contactRadius&&x.invuln<=0&&x.dashRemaining<=0&&(ac({kind:"contact",id:i.id}),x.state!=="playing"))return;continue}if(i.stun>0){i.stun-=n;continue}if(i.hunter){cE(i,n,LS());continue}let s=JN.copy(i.pos),r=Nx(i);Wn.copy(r?r.pos:x.pos).sub(i.pos);let o=Wn.length();o>.01?Wt.copy(Wn).multiplyScalar(1/o):Wt.set(0,0);let a=r?i.pos.distanceTo(x.pos):o;if(i.realm!==x.realm&&!i.pursue){i.pos.addScaledVector(Wt,R.enemy.inactiveDrift*n),r&&o<R.items.lure.contact&&Ou(r,R.items.lure.dps*n);continue}let l=R.spirits;if(i.wisp)o<R.enemy.wispKeepMin?i.pos.addScaledVector(Wt,-R.enemy.wispSpeed*n):o>R.enemy.wispKeepMax&&i.pos.addScaledVector(Wt,R.enemy.wispSpeed*n),i.shoot-=n,i.charge=i.shoot<R.enemy.wispChargeWindow?1-i.shoot/R.enemy.wispChargeWindow:0,i.shoot<=0&&(aa(i.pos,Wt,i.realm),i.shoot=R.enemy.wispShootInterval);else if(i.kind==="moth")i.zig+=n*l.moth.zigFreq,i.pos.addScaledVector(Wt,l.moth.speed*n),i.pos.x+=-Wt.y*Math.cos(i.zig)*l.moth.zig*n*2,i.pos.y+=Wt.x*Math.cos(i.zig)*l.moth.zig*n*2;else if(i.kind==="bell")o<l.bell.keepMin?i.pos.addScaledVector(Wt,-l.bell.speed*n):o>l.bell.keepMax&&i.pos.addScaledVector(Wt,l.bell.speed*n),i.pulse||(i.shoot-=n,i.charge=i.shoot<l.bell.windup?1-i.shoot/l.bell.windup:0,i.shoot<=0&&(i.pulse={x:i.pos.x,z:i.pos.y,r:.3,hit:!1},i.shoot=l.bell.interval,i.charge=0,Re("bell_toll",{id:i.id,realm:i.realm}),he.toll()));else if(i.kind==="bloom"){if(i.pos.addScaledVector(Wt,l.bloom.creep*n),i.shoot-=n,i.charge=i.shoot<l.bloom.windup?1-i.shoot/l.bloom.windup:0,i.shoot<=0){let c=Math.atan2(Wt.y,Wt.x);for(let u=0;u<l.bloom.shots;u++){let h=c+(u-(l.bloom.shots-1)/2)*l.bloom.spread;aa(i.pos,new ne(Math.cos(h),Math.sin(h)),i.realm,Ce.pink)}i.shoot=l.bloom.interval}}else i.kind==="choir"?i.pos.addScaledVector(Wt,l.choir.speed*n):i.pos.addScaledVector(Wt,(i.spd??R.enemy.wandererSpeed+x.elapsed*R.enemy.wandererSpeedPerSec)*(k.on?k.pursuit:1)*n);if(sc()){let c=R.enemy.detour,u=i.pos.distanceTo(s);if(i.detourT>0){i.detourT-=n;let h=c.angle*i.detourSide;i.pos.set(s.x+(Wt.x*Math.cos(h)-Wt.y*Math.sin(h))*u,s.y+(Wt.x*Math.sin(h)+Wt.y*Math.cos(h))*u)}if(i.pos.copy(Qo(s,i.pos,i.realm).pos),u>1e-4&&o>R.enemy.contactRadius+1)if(i.pos.distanceTo(s)<u*c.pinned){i.stuck=(i.stuck||0)+n;let h=(Math.sin(i.id*12.9898)*43758.5453%1+1)%1;!(i.detourT>0)&&i.stuck>c.minDelay+Math.pow(h,1.5)*c.spread&&(i.detourT=c.time*(.7+h*.6),i.detourSide=h<.5?1:-1,i.stuck=0)}else i.stuck=Math.max(0,(i.stuck||0)-n*2)}else i.pos.x=Je.clamp(i.pos.x,-R.arena.x+R.arena.enemyPad,R.arena.x-R.arena.enemyPad),i.pos.y=Je.clamp(i.pos.y,-R.arena.z+R.arena.enemyPad,R.arena.z-R.arena.enemyPad);if(r&&o<R.items.lure.contact&&Ou(r,R.items.lure.dps*n),i.realm===x.realm&&a<R.enemy.contactRadius&&x.invuln<=0&&x.dashRemaining<=0){if(ac({kind:"contact",id:i.id}),r){Wt.copy(x.pos).sub(i.pos);let c=Wt.length();c>.01&&Wt.multiplyScalar(1/c)}if(i.pos.addScaledVector(Wt,-R.enemy.contactKnockback),x.state!=="playing")return}}for(let i=0;i<Me.enemies.length;i++)for(let s=i+1;s<Me.enemies.length;s++){let r=Me.enemies[i],o=Me.enemies[s],a=r.pos.distanceTo(o.pos);a<R.enemy.separation&&a>.001&&(Wn.copy(o.pos).sub(r.pos).multiplyScalar((R.enemy.separation-a)/a*.5),r.pos.sub(Wn),o.pos.add(Wn))}for(let i of[...Me.projectiles]){if(se.freeze>0&&i.realm===x.realm)continue;let s=i.ot?i.pos.clone():null;if(i.pos.addScaledVector(i.dir,(i.speed??R.projectile.speed)*n),i.life-=n,(i.ot?Tu(s,i.pos,i.realm,.15):kM(i.pos,i.realm))&&(i.life=0),At()<n*30&&i.realm===x.realm&&Yt(i.pos.x,.7,i.pos.y,{n:1,color:Ce.violet,speed:.2,up:.2,life:.3,grav:0}),i.life>0){for(let r of se.lures)if(r.realm===i.realm&&r.hp>0&&i.pos.distanceTo(r.pos)<.55){Ou(r,1),i.life=0;break}}if(i.life>0&&i.realm===x.realm&&i.pos.distanceTo(x.pos)<R.projectile.hitRadius&&x.invuln<=0&&(ac({kind:"projectile"}),i.life=0,x.state!=="playing"))return;(Math.abs(i.pos.x)>R.arena.x+1||Math.abs(i.pos.y)>R.arena.z+1)&&(i.life=0),i.life<=0&&(Le.remove(i.node),Me.projectiles=Me.projectiles.filter(r=>r!==i))}if(N.boss&&N.boss.hp>0&&x.realm===N.boss.realm&&N.boss.mode!=="run"&&!Ql(N.boss)&&x.pos.distanceTo(N.boss.pos)<R.campaign.bossRadius&&x.invuln<=0&&x.dashRemaining<=0&&(ac({kind:"boss"}),x.state!=="playing"))return;if(bS(n),x.mode==="overtime"){VS();return}let t=Pw(n);if(t==="hurt"){if(ac({kind:"boss"}),x.state!=="playing")return}else if(t==="win"){mE();return}else if(t==="lose"){cc(!1);return}}var iD={moth:1.3,bell:1.15,bloom:1.35,choir:1.2},sD={moth:Ce.amber,bell:Ce.blue,bloom:Ce.pink,choir:Ce.parchment},ym=new L,bE=new de;function ME(n,e){x.realmVis+=(x.realm-x.realmVis)*Math.min(1,n*7);let t=x.realmVis;Zi.uniforms.realm.value=t,Zi.uniforms.time.value=e,x.flash=Math.max(0,x.flash-n*2.2),Zi.uniforms.flash.value=x.flash,x.hurt=Math.max(0,x.hurt-n*2.5),Zi.uniforms.hurt.value=x.hurt,x.ripple>=0?(x.ripple+=n*1.8,x.ripple>1&&(x.ripple=-1),ym.set(x.pos.x,.8,x.pos.y).project(Sn),Zi.uniforms.ripple.value.set(ym.x*.5+.5,ym.y*.5+.5,x.ripple)):Zi.uniforms.ripple.value.z=-1,Mf.color.setHex(Al.hemi).lerp(bE.setHex(9410047),t),Mf.intensity=Al.hemiI+t*.25,ji.color.setHex(Al.moon),ji.intensity=Al.moonI+t*.6;let i=.92+Math.sin(e*13)*.04+Math.sin(e*7.3)*.04;for(let p of $r.lamps)p.intensity=(p.distance>6?14:8)*(1-t*.6)*i;$r.chapel.intensity=18*(1-t*.5)*i,Zt.lanternLight.color.setHex(Ce.amber).lerp(bE.setHex(Ce.lavender),t),Zt.lanternLight.intensity=10*i*(x.dashRemaining>0?2:1),Zt.player.position.set(x.pos.x,0,x.pos.y);let r=Math.atan2(x.facing.x,x.facing.y)-Zt.body.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r)),Zt.body.rotation.y+=r*Math.min(1,n*18);let o=x.dashRemaining>0,a=Math.abs(Math.sin(x.step))*.12*x.moving;Zt.body.position.y=a+Math.sin(e*2)*.02;let l=o?1.25:1+Math.sin(x.step*2)*.04*x.moving;Zt.body.scale.set(ml/Math.sqrt(l),ml*(o?.85:1),ml*l),Zt.body.rotation.x=o?.35:.12*x.moving,Zt.lantern.rotation.x=-Math.sin(x.step)*.4*x.moving-(o?.6:0),Zt.player.visible=x.invuln<=0||o||Math.floor(e*12)%2===0,Zt.outline.uniforms.color.value.setHex(t>.5?14207231:1183258),Zt.shadow.position.set(x.pos.x,.03,x.pos.y);let c=x.dashCd<=0&&!o&&x.state==="playing";if(Zt.dashGuide.visible=c,c){let p=x.pos.clone().addScaledVector(x.facing,pl);p.x=Je.clamp(p.x,-sr+.6,sr-.6),p.y=Je.clamp(p.y,-rr+.6,rr-.6);let v=Zt.dashGuide.children;for(let m=0;m<v.length-1;m++){let y=(m+1+e*3%1)/v.length;v[m].position.set(x.pos.x+(p.x-x.pos.x)*y,.05,x.pos.y+(p.y-x.pos.y)*y)}let g=v[v.length-1];g.position.set(p.x,.05,p.y),g.rotation.z=e*2,Zt.dashGuideMat.color.setHex(x.realm?Ce.amber:Ce.lavender),Zt.dashGuideMat.opacity=.55+Math.sin(e*8)*.2}MS(n,e);let u=Me.enemies.length,h=u>14,d=u>30;for(let p of Me.enemies){let v=p.realm===x.realm,g=!((d||h&&!v)&&!p.targeted);if(p.hullOn!==g){p.hullOn=g;for(let A of p.hulls)A.visible=g;p.shadow&&(p.shadow.visible=g||v)}let m=p.spawn>0?1-p.spawn/.8:1;if(p.node.position.set(p.pos.x,0,p.pos.y),p.rig){p.rig.tick(e),p.body.position.y=.05;let A=Q0*m*(iD[p.kind]||1)*(1+p.charge*.18+(p.charge>.6?Math.sin(e*40)*.03:0));p.body.scale.setScalar(A)}else{p.body.position.y=.15+Math.sin(p.bob)*.12;let A=Q0*m*(p.wisp?1+Math.sin(e*9+p.bob)*.06+p.charge*.25:1);p.body.scale.set(A,A*(p.wisp?1:1+Math.sin(p.bob*2)*.04),A)}let w=Math.atan2(x.pos.x-p.pos.x,x.pos.y-p.pos.y)-p.body.rotation.y;w=Math.atan2(Math.sin(w),Math.cos(w)),p.body.rotation.y+=w*Math.min(1,n*5),p.body.rotation.z=Math.sin(p.bob*.7)*.08;let b=v?1:p.targeted?.8:.5;for(let{m:A,base:T,em:_}of p.mats)p.wisp||p.rig?(A.color.copy(T),v||A.color.lerp(Sx[p.realm],.3).multiplyScalar(.7),A.emissive.copy(_).multiplyScalar(v?1+p.charge:.45)):(A.color.copy(T).multiply(Sx[p.realm]),v||A.color.multiplyScalar(.7)),A.opacity=b*m,A.depthWrite=v;p.outline.uniforms.color.value.setHex(p.targeted?Math.floor(e*10)%2?16777215:Ce.amber:v?1183258:2760768),p.outline.uniforms.opacity.value=(v||p.targeted?1:.55)*m,p.outline.uniforms.thick.value=p.targeted?.08:.045,p.ring.material.opacity=(v?.9:.35)*m,p.ring.scale.setScalar(p.targeted?1.15+Math.sin(e*12)*.1:1),p.rig&&v&&At()<n*6&&Yt(p.pos.x,.9+At()*.5,p.pos.y,{n:1,color:sD[p.kind],speed:.3,up:1,life:.5,grav:1}),p.wisp&&v&&At()<n*14&&Yt(p.pos.x,1.2+At()*.4,p.pos.y,{n:1,color:At()<.5?Ce.blue:Ce.violet,speed:.3,up:1.2,life:.5,grav:1})}for(let p of Me.projectiles)p.node.position.set(p.pos.x,0,p.pos.y),p.node.visible=p.realm===x.realm,p.node.children[0].rotation.y+=n*8;if(At()<n*6){let p=(At()-.5)*24,v=(At()-.5)*18;Yt(p,.3,v,{n:1,color:t>.5?Ce.lavender:Ce.amber,speed:.15,up:.25,life:2.5,grav:.05,size:1})}GM(n),x.shake=Math.max(0,x.shake-n*1.8);let f=x.shake*x.shake*.6;Sn.position.copy(ng).add(ym.set((At()-.5)*f,(At()-.5)*f,0))}var Os=0,SE=n=>oe.items[n].desc;function K_(){let n=oe.bag,e=Rt.map((t,i)=>{let s=se.inv[t],r=oe.items[t];return`<button type="button" class="kit-btn bag-row${i===Os?" on":""}" data-item="${t}"${s?"":" disabled"}>
      ${W_(t,i)}</button>`}).join("");Kt(`
    <div class="kit-panel res-panel compact bag-panel" role="dialog" aria-label="${n.title}">
      <div class="kit-head"><span class="kit-divider"></span><h2>${n.title} ${yr()}/${R.items.cap}</h2><span class="kit-divider"></span></div>
      <p class="bag-desc" id="bagdesc">${SE(Rt[Os])}</p>
      <div class="res-actions bag-list">${e}<button type="button" class="kit-btn ghost bag-close" data-bag-close>${n.close}</button></div>
      <p class="tiny menu-hint">${or()?n.hintTc:n.hint}</p>
    </div>`,{interactive:!0,cls:"results"}),se.preview=se.inv[Rt[Os]]>0?Rt[Os]:null,document.querySelectorAll("[data-item]").forEach(t=>{t.addEventListener("click",()=>j_(t.dataset.item)),t.addEventListener("mouseenter",()=>{let i=document.getElementById("bagdesc");i&&(i.textContent=SE(t.dataset.item)),se.inv[t.dataset.item]>0&&(se.preview=t.dataset.item)})}),document.querySelector("[data-bag-close]")?.addEventListener("click",vh)}function uc(){return x.state!=="playing"?!1:(x.state="bag",Os=Math.max(0,Rt.findIndex(n=>se.inv[n]>0)),K_(),Re("bag_opened",{}),!0)}function vh(){return x.state!=="bag"?!1:(x.state="playing",Kt(null),se.preview=null,!0)}function j_(n){se.inv[n]>0&&(vh(),Ui(n))}function wE(n){if(n==="Escape"||n==="KeyI"||n==="Tab"||n==="KeyP")return vh();if(n==="ArrowUp"||n==="KeyW"){Os=(Os+Rt.length-1)%Rt.length,K_();return}if(n==="ArrowDown"||n==="KeyS"){Os=(Os+1)%Rt.length,K_();return}if(n==="Enter"||n==="Space")return j_(Rt[Os]);let e=/^Digit([1-5])$/.exec(n);e&&j_(Rt[+e[1]-1])}window.addEventListener("keydown",n=>{if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="Tab"&&(x.state==="playing"||x.state==="bag")&&n.preventDefault(),!n.repeat){if(he.unlock(),n.code==="KeyM"){he.toggleMute();return}if(!/^(Shift|Control|Alt|Meta)/.test(n.code)){if(x.state==="tutorial"){ba();return}if(x.state==="cutscene"){E1();return}if(x.state==="story"){k1(n.code);return}if(pi.add(n.code),x.state==="relic"){Rw(n.code);return}if(x.state==="playing"){n.code==="Space"&&Ma(),(n.code==="KeyP"||n.code==="Escape")&&yh(),(n.code==="KeyI"||n.code==="Tab")&&uc();let e=/^Digit([1-5])$/.exec(n.code);e&&Ui(Rt[+e[1]-1])}else if(x.state==="bag")wE(n.code);else if(x.state==="paused"){if(jw(n.code))return;(n.code==="KeyP"||n.code==="Escape"||n.code==="Enter")&&_m()}else x.state==="select"?aE(n.code):x.state==="brief"?iE(n.code):x.state==="title"?(n.code==="Enter"||n.code==="Space")&&Ds():(x.state==="won"||x.state==="lost")&&Ap()>.6&&Gw(n.code)}}});window.addEventListener("keyup",n=>pi.delete(n.code));window.addEventListener("blur",()=>{pi.clear(),x.botInput||yh()});document.addEventListener("visibilitychange",()=>{document.hidden&&!x.botInput&&yh()});var ks=document.getElementById("stick"),hc=document.getElementById("tapfx"),bh=null,Sa=null,rD=230,oD=16,aD=320,lD=80,Mh=new Map,dc=null,EE=new jc,TE=new ne,cD=new ui(new L(0,1,0),-.7),Z_=new L;function uD(n,e){let t=Wo.getBoundingClientRect();return TE.set((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),EE.setFromCamera(TE,Sn),EE.ray.intersectPlane(cD,Z_)?new ne(Z_.x,Z_.z):null}function hD(n,e){let t=uD(n,e),i=!1;if(t){let s=null,r=2.2;for(let o of Me.enemies){if(o.realm===x.realm||o.spawn>0)continue;let a=o.pos.distanceTo(t);a<r&&o.pos.distanceTo(x.pos)<pl+2.5&&(r=a,s=o)}if(s){let o=s.pos.clone().sub(x.pos);o.lengthSq()>.01&&(x.facing.copy(o.normalize()),i=!0)}}x.touchCross=!i,Ma(),x.touchCross=!1,Ie.cross.classList.remove("press"),Ie.cross.offsetWidth,Ie.cross.classList.add("press"),hc.style.left=n+"px",hc.style.top=e+"px",hc.classList.remove("go"),hc.offsetWidth,hc.classList.add("go"),hc.classList.toggle("spirit",x.realm===1)}function dD(n){if(he.unlock(),document.body.classList.contains("touch")||document.body.classList.add("touch"),n.target.closest&&n.target.closest("#pausebtn")||x.state==="select"||x.state==="brief"||x.state==="relic"||x.state==="bag"||(x.state==="won"||x.state==="lost")&&n.target.closest&&n.target.closest("[data-res]"))return;if(n.preventDefault(),x.state==="tutorial"){ba();return}if(x.state==="cutscene"){Hp();return}if(x.state==="story"){(n.target.closest&&n.target.closest(".st-skip")?Zl:jl)();return}if(x.state==="paused")return n.target.closest&&n.target.closest("#overlay.interactive, .menu-panel, #pausebtn"),void 0;if(x.state==="title"){Ap()>.3&&Ds();return}if(x.state!=="playing"){Ap()>.6&&(x.state==="lost"?lc:Nn)();return}let e=performance.now();for(let t of n.changedTouches){if(dc&&e-dc.t<aD&&Math.hypot(t.clientX-dc.x,t.clientY-dc.y)<lD){dc=null,Mh.set(t.identifier,{t:e,x:t.clientX,y:t.clientY,moved:!0,consumed:!0}),hD(t.clientX,t.clientY);continue}Mh.set(t.identifier,{t:e,x:t.clientX,y:t.clientY,moved:!1}),bh===null&&(bh=t.identifier,Sa=[t.clientX,t.clientY],ks.style.left=t.clientX+"px",ks.style.top=t.clientY+"px",ks.style.setProperty("--dx","0px"),ks.style.setProperty("--dy","0px"))}}function fD(n){n.preventDefault();for(let e of n.changedTouches){let t=Mh.get(e.identifier);if(t&&!t.moved&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>oD&&(t.moved=!0),e.identifier!==bh)continue;let i=e.clientX-Sa[0],s=e.clientY-Sa[1],r=Math.hypot(i,s),o=44;r>8&&ks.classList.add("on"),r>o*1.6&&(Sa[0]=e.clientX-i/r*o*1.6,Sa[1]=e.clientY-s/r*o*1.6,ks.style.left=Sa[0]+"px",ks.style.top=Sa[1]+"px"),si.active=r>8,si.x=i/Math.max(r,1),si.y=s/Math.max(r,1),si.mag=Math.min(1,r/o),ks.style.setProperty("--dx",Math.min(r,o)*si.x+"px"),ks.style.setProperty("--dy",Math.min(r,o)*si.y+"px")}}function AE(n){let e=performance.now();for(let t of n.changedTouches){let i=Mh.get(t.identifier);Mh.delete(t.identifier),i&&!i.moved&&!i.consumed&&e-i.t<rD&&(dc={t:e,x:t.clientX,y:t.clientY}),t.identifier===bh&&(bh=null,si.active=!1,ks.classList.remove("on"))}}window.addEventListener("touchstart",dD,{passive:!1});window.addEventListener("touchmove",fD,{passive:!1});window.addEventListener("touchend",AE);window.addEventListener("touchcancel",AE);function RE(n){n.preventDefault(),n.stopPropagation(),he.unlock(),document.body.classList.contains("touch")||document.body.classList.add("touch"),x.state==="tutorial"?ba():_E()}Ie.pause.addEventListener("click",RE);Ie.pause.addEventListener("touchend",RE,{passive:!1});function CE(n,e,{stepSim:t,maxTicks:i=12e3}={}){k.replay=!0;try{Nn({mode:"overtime",def:n});let s=0;for(let r=0;r<i&&x.state==="playing"&&k.phase!=="done";r++){for(;s<e.length&&e[s][0]<=k.n;){let[,o,a,l]=e[s++];o==="m"?x.botInput={x:a,y:l}:o==="d"?(x.facing.set(a,l),Ma()):o==="i"&&Ui(a)}t(1/60,1)}return k.result?{...k.result}:null}finally{x.botInput=null,k.replay=!1}}function IE({stepManual:n,stepSim:e,frameStats:t}){window.__GS={S:x,scene:Le,director:ht,ot:k,campaign:N,loot:se,TUNING:R,get enemies(){return Me.enemies},get projectiles(){return Me.projectiles},campaignSnap:Nw,vfxStats:gM,frameStats:t,stepSim:e,stepManual:n,setNextSeed:xE,sim:{createStepper:sp,createRng:Zr,seedRun:Xf,tick:()=>io.tick},events:{history:kl,on:Vt},startGame:Nn,restartRun:lc,finish:cc,cross:Ma,dismissTip:ba,skipTips:(i=["intro","cross","wisp"])=>(i==="all"?hE:i).forEach(s=>x.notes.add(s)),setTier:Ts,currentTier:Au,TIERS:px,chooseRelic:lh,loadLevel:Ew,retryLevel:ch,progress:{loadBest:uh,saveBest:rm},ITEM_ORDER:Rt,useItem:Ui,grant:hp,addPickup:Lx,dropFrom:up,nearestPickup:cp,pickupName:lp,openBag:uc,closeBag:vh,LEVELS:Vn,LEVEL1:Ko,setStage:Jo,blocked:Jt,showSet:dr,setWardState:jo,bellTowerWarden:jr,previewSpirit:TM,DASH_DISTANCE:pl,ARENA_X:sr,ARENA_Z:rr,toScreen:(i,s)=>Rp(i,.9,s),cutscene:{info:w1,end:A1,seek:T1,setOn:y1},story:{play:wr,playLines:D1,advance:jl,skip:Zl,info:L1,setOn:P1},modeSelect:{open:Ds,move:gh,confirm:pm,selected:()=>oE().id,MODES:Gi,showTitle:xh},sfx:he,spawnEnemy:tn,addEnemy:(i,s,r,o=!1,a)=>{let l=tn({wisp:o,kind:a,realm:r,pos:new ne(i,s)});return l.spawn=0,l},addProjectile:(i,s,r,o,a)=>aa(new ne(i,s),new ne(r,o),a),clearEnemies:()=>[...Me.enemies].forEach(Zn),removeEnemies:i=>[...Me.enemies].filter(i).forEach(Zn),overtime:{redditFx:C_,useService:ew,stage:()=>Vn.find(i=>i.id===k.def?.stageId)||null,distMul:()=>xp(),state:k,config:Bx,score:Vx,service:Zp,activeShrine:Hu,stats:_p,leave:co,replay:(i,s,r)=>CE(i,s,{stepSim:e,...r})},bot:{LEVELS:Vn,CATACOMB_WALLS:El,WARD_SPOTS:hr,blocked:Jt,planDash:Vf,retry:()=>(Kt(null),ch())}}}var PE=performance.now(),Q_=!1,LE=0,pD=sp();function ey(n){return io.tick++,x.state==="playing"?(x.hitStop>0&&(x.hitStop-=n,x.mode!=="overtime"&&(n*=R.hitStop.timeScale)),vE(n),x.state==="playing"?(Ps(),h1(n)):x.state==="tutorial"&&Ps()):x.state==="story"&&(O1(n),Ps()),n}var J_={calls:0,triangles:0},mD=0,NE=null;function DE(n,e){ME(xM()?0:n,e),wM(e,x.realm),Z1(e),(mD++%3===0||Hf!==NE)&&(Hn.shadowMap.needsUpdate=!0,NE=Hf),Hn.setRenderTarget(hu),Hn.render(Le,Sn),J_={calls:Hn.info.render.calls,triangles:Hn.info.render.triangles},Hn.setRenderTarget(null),Hn.render(eg,Rb)}function OE(n){if(requestAnimationFrame(OE),Q_)return;let e=Math.min(.05,(n-PE)/1e3);PE=n;let t=x.state==="playing"&&x.hitStop>0;pD.feed(e,ey),DE(t?e*R.hitStop.timeScale:e,n/1e3)}function gD(n,e=1){Q_=!0;for(let t=0;t<e;t++)ey(n)}function xD(n,e=4){Q_=!0;for(let t=0;t<e;t++)LE+=n/e,DE(ey(n/e),LE)}function _D(){let n=Hn.getContext(),e=n.getExtension("WEBGL_debug_renderer_info"),t=Hn.info;return{calls:J_.calls,triangles:J_.triangles,geometries:t.memory.geometries,textures:t.memory.textures,renderer:e?String(n.getParameter(e.UNMASKED_RENDERER_WEBGL)):""}}async function yD(){qb(),zg("models",3),zg("music",1),Kb();let n=setInterval(()=>{jb()>45e3&&(clearInterval(n),Vg(new Error("no progress for 45 s")))},2e3);await Promise.all([kb(e=>Gg("models",e)),he.preloadMusic(e=>Gg("music",e))]),clearInterval(n),Zb();{let e=document.getElementById("mutebadge");e&&(e.addEventListener("pointerdown",t=>t.stopPropagation()),e.addEventListener("click",()=>{he.unlock(),he.toggleMute()}),he.onMute(t=>e.classList.toggle("on",t)))}Ts(om());try{let e=new URLSearchParams(location.search).get("tier");e&&(Ts(e),am(+e))}catch{}Jb(),Qb(),AM(),tn({wisp:!1,realm:0,pos:new ne(-3.5,-2)}),tn({wisp:!1,realm:1,pos:new ne(3.8,-3.2)}),tn({wisp:!0,realm:1,pos:new ne(6,1.5)}),Me.enemies.forEach(e=>e.spawn=0),xh();try{let e=new URLSearchParams(location.search).get("ot");e&&Nn({mode:"overtime",challenge:e})}catch(e){console.error(e)}try{let e=new URLSearchParams(location.search).get("level")??new URLSearchParams(location.search).get("area"),t=e?ww(e):-1;t>=0&&Nn({mode:"night",level:t})}catch{}document.body.classList.add("ready"),Wp("intro"),V_(),Ps(),requestAnimationFrame(OE),Ie.bag?.addEventListener("click",uc),IE({stepManual:xD,stepSim:gD,frameStats:_D})}yD().catch(Vg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
