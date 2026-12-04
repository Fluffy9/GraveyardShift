(()=>{var Jw=Object.defineProperty;var wi=(n,e)=>{for(var t in e)Jw(n,t,{get:e[t],enumerable:!0})};var Oy=0,Ym=1,ky=2;var Km=0,Hc=1,Uy=2,el=3,us=0,Cn=1,Ci=2,No=0,tl=1,hs=2,jm=3,Zm=4,Fy=5;var Do=100,By=101,zy=102,Hy=103,Gy=104,Vy=200,Wy=201,Xy=202,qy=203,Jm=204,Qm=205,$y=206,Yy=207,Ky=208,jy=209,Zy=210,Jy=211,Qy=212,ev=213,tv=214,Vh=0,Wh=1,Xh=2,Ua=3,qh=4,$h=5,Yh=6,Kh=7,e0=0,nv=1,iv=2,ds=0,t0=1,n0=2,i0=3,s0=4,r0=5,o0=6,a0=7,Om="attached",sv="detached",l0=300,Oo=301,nl=302,md=303,gd=304,Pr=1e3,Ti=1001,Fa=1002,mt=1003,xd=1004;var ko=1005;var dn=1006,il=1007;var Ii=1008;var ii=1009,c0=1010,u0=1011,sl=1012,_d=1013,Xi=1014,hi=1015,di=1016,yd=1017,vd=1018,Uo=1020,h0=35902,d0=35899,f0=1021,p0=1022,Pi=1023,Ws=1026,er=1027,bd=1028,Md=1029,Ur=1030,Sd=1031;var wd=1033,Gc=33776,Vc=33777,Wc=33778,Xc=33779,Ed=35840,Td=35841,Ad=35842,Rd=35843,Cd=36196,Id=37492,Pd=37496,Ld=37488,Nd=37489,qc=37490,Dd=37491,Od=37808,kd=37809,Ud=37810,Fd=37811,Bd=37812,zd=37813,Hd=37814,Gd=37815,Vd=37816,Wd=37817,Xd=37818,qd=37819,$d=37820,Yd=37821,Kd=36492,jd=36494,Zd=36495,Jd=36283,Qd=36284,$c=36285,ef=36286;var Mo=2300,So=2301,Hh=2302,km=2303,Um=2400,Fm=2401,Bm=2402,rv=2500;var m0=0,Yc=1,rl=2,ov=3200;var Kc=0,av=1,tr="",kt="srgb",Rn="srgb-linear",_c="linear",yt="srgb";var Gh=7680;var lv=519,cv=512,uv=513,hv=514,g0=515,dv=516,fv=517,x0=518,_0=519,y0=35044;var v0="300 es",Ai=2e3,Ba=2001;function Qw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function eE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pv(){let n=za("canvas");return n.style.display="block",n}var X_={},Ha=null;function yc(...n){let e="THREE."+n.shift();Ha?Ha("log",e,...n):console.log(e,...n)}function mv(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=mv(n);let e="THREE."+n.shift();if(Ha)Ha("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=mv(n);let e="THREE."+n.shift();if(Ha)Ha("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function bo(...n){let e=n.join(" ");e in X_||(X_[e]=!0,Ge(...n))}function gv(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var xv={[Vh]:Vh,[Xh]:Yh,[qh]:qh,[Ua]:$h,[Wh]:Wh,[Yh]:Xh,[Kh]:Kh,[$h]:Ua},os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],q_=1234567,gc=Math.PI/180,wo=180/Math.PI;function fs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function b0(n,e){return(n%e+e)%e}function tE(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function nE(n,e,t){return n!==e?(t-n)/(e-n):0}function xc(n,e,t){return(1-t)*n+t*e}function iE(n,e,t,i){return xc(n,e,1-Math.exp(-t*i))}function sE(n,e=1){return e-Math.abs(b0(n,e*2)-e)}function rE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function oE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function aE(n,e){return n+Math.floor(Math.random()*(e-n+1))}function lE(n,e){return n+Math.random()*(e-n)}function cE(n){return n*(.5-Math.random())}function uE(n){n!==void 0&&(q_=n);let e=q_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hE(n){return n*gc}function dE(n){return n*wo}function fE(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function pE(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function M0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mE(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*x,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*x,a*c);break;case"ZYZ":n.set(l*x,l*f,a*u,a*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function S0(n,e){if(e.constructor===Float32Array)return n;let t=tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function w0(n,e){if(e.constructor===Float32Array)return n;let t=tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Je={DEG2RAD:gc,RAD2DEG:wo,generateUUID:fs,clamp:lt,euclideanModulo:b0,mapLinear:tE,inverseLerp:nE,lerp:xc,damp:iE,pingpong:sE,smoothstep:rE,smootherstep:oE,randInt:aE,randFloat:lE,randFloatSpread:cE,seededRandom:uE,degToRad:hE,radToDeg:dE,isPowerOfTwo:fE,ceilPowerOfTwo:pE,floorPowerOfTwo:M0,setQuaternionFromProperEuler:mE,normalize:w0,denormalize:S0},ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],v=r[o+3];if(h!==v||l!==d||c!==f||u!==x){let m=l*d+c*f+u*x+h*v;m<0&&(d=-d,f=-f,x=-x,v=-v,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);p=Math.sin(p*y)/w,a=Math.sin(a*y)/w,l=l*p+d*a,c=c*p+f*a,u=u*p+x*a,h=h*p+v*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+x*a,h=h*p+v*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+u*h+l*f-c*d,e[t+1]=l*x+u*d+c*h-a*f,e[t+2]=c*x+u*f+a*d-l*h,e[t+3]=u*x-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cm.copy(this).projectOnVector(e),this.sub(cm)}reflect(e){return this.sub(cm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cm=new L,$_=new qn,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],x=i[8],v=s[0],m=s[3],p=s[6],y=s[1],w=s[4],b=s[7],A=s[2],T=s[5],_=s[8];return r[0]=o*v+a*y+l*A,r[3]=o*m+a*w+l*T,r[6]=o*p+a*b+l*_,r[1]=c*v+u*y+h*A,r[4]=c*m+u*w+h*T,r[7]=c*p+u*b+h*_,r[2]=d*v+f*y+x*A,r[5]=d*m+f*w+x*T,r[8]=d*p+f*b+x*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,x=t*h+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return bo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(um.makeScale(e,t)),this}rotate(e){return bo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(um.makeRotation(-e)),this}translate(e,t){return bo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(um.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},um=new Ze,Y_=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K_=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gE(){let n={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=ka(s.r),s.g=ka(s.g),s.b=ka(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===tr?_c:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rn]:{primaries:e,whitePoint:i,transfer:_c,toXYZ:Y_,fromXYZ:K_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Y_,fromXYZ:K_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),n}var at=gE();function Vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ka(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _a,jh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_a===void 0&&(_a=za("canvas")),_a.width=e.width,_a.height=e.height;let s=_a.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_a}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vs(t[i]/255)*255):t[i]=Vs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xE=0,Ga=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xE++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hm(s[o].image)):r.push(hm(s[o]))}else r=hm(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var _E=0,dm=new L,fn=class n extends os{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=dn,o=Ii,a=Pi,l=ii,c=n.DEFAULT_ANISOTROPY,u=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_E++}),this.uuid=fs(),this.name="",this.source=new Ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dm).x}get height(){return this.source.getSize(dm).y}get depth(){return this.source.getSize(dm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==l0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pr:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pr:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=l0;fn.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],x=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(f+1)/2,A=(p+1)/2,T=(u+d)/4,_=(h+v)/4,E=(x+m)/4;return w>b&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=_/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=E/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-x)*(m-x)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zh=class extends os{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ga(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Zh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},vc=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jh=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,x,v,m)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,x,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ya.setFromMatrixColumn(e,0).length(),r=1/ya.setFromMatrixColumn(e,1).length(),o=1/ya.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,x=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+x*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=x+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,x=c*u,v=c*h;t[0]=d+v*a,t[4]=x*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-x,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,x=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,x=a*u,v=a*h;t[0]=l*u,t[4]=x*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,x=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=x*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+x,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,f=o*c,x=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-x,t[2]=x*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yE,e,vE)}lookAt(e,t,i){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Er.crossVectors(i,ai),Er.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Er.crossVectors(i,ai)),Er.normalize(),fh.crossVectors(ai,Er),s[0]=Er.x,s[4]=fh.x,s[8]=ai.x,s[1]=Er.y,s[5]=fh.y,s[9]=ai.y,s[2]=Er.z,s[6]=fh.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],x=i[2],v=i[6],m=i[10],p=i[14],y=i[3],w=i[7],b=i[11],A=i[15],T=s[0],_=s[4],E=s[8],k=s[12],I=s[1],U=s[5],z=s[9],X=s[13],D=s[2],q=s[6],Z=s[10],$=s[14],le=s[3],j=s[7],re=s[11],oe=s[15];return r[0]=o*T+a*I+l*D+c*le,r[4]=o*_+a*U+l*q+c*j,r[8]=o*E+a*z+l*Z+c*re,r[12]=o*k+a*X+l*$+c*oe,r[1]=u*T+h*I+d*D+f*le,r[5]=u*_+h*U+d*q+f*j,r[9]=u*E+h*z+d*Z+f*re,r[13]=u*k+h*X+d*$+f*oe,r[2]=x*T+v*I+m*D+p*le,r[6]=x*_+v*U+m*q+p*j,r[10]=x*E+v*z+m*Z+p*re,r[14]=x*k+v*X+m*$+p*oe,r[3]=y*T+w*I+b*D+A*le,r[7]=y*_+w*U+b*q+A*j,r[11]=y*E+w*z+b*Z+A*re,r[15]=y*k+w*X+b*$+A*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],x=e[3],v=e[7],m=e[11],p=e[15],y=l*f-c*d,w=a*f-c*h,b=a*d-l*h,A=o*f-c*u,T=o*d-l*u,_=o*h-a*u;return t*(v*y-m*w+p*b)-i*(x*y-m*A+p*T)+s*(x*w-v*A+p*_)-r*(x*b-v*T+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],x=e[12],v=e[13],m=e[14],p=e[15],y=t*a-i*o,w=t*l-s*o,b=t*c-r*o,A=i*l-s*a,T=i*c-r*a,_=s*c-r*l,E=u*v-h*x,k=u*m-d*x,I=u*p-f*x,U=h*m-d*v,z=h*p-f*v,X=d*p-f*m,D=y*X-w*z+b*U+A*I-T*k+_*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/D;return e[0]=(a*X-l*z+c*U)*q,e[1]=(s*z-i*X-r*U)*q,e[2]=(v*_-m*T+p*A)*q,e[3]=(d*T-h*_-f*A)*q,e[4]=(l*I-o*X-c*k)*q,e[5]=(t*X-s*I+r*k)*q,e[6]=(m*b-x*_-p*w)*q,e[7]=(u*_-d*b+f*w)*q,e[8]=(o*z-a*I+c*E)*q,e[9]=(i*I-t*z-r*E)*q,e[10]=(x*T-v*b+p*y)*q,e[11]=(h*b-u*T-f*y)*q,e[12]=(a*k-o*U-l*E)*q,e[13]=(t*U-i*k+s*E)*q,e[14]=(v*w-x*A-m*y)*q,e[15]=(u*A-h*w+d*y)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,x=r*h,v=o*u,m=o*h,p=a*h,y=l*c,w=l*u,b=l*h,A=i.x,T=i.y,_=i.z;return s[0]=(1-(v+p))*A,s[1]=(f+b)*A,s[2]=(x-w)*A,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(d+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(x+w)*_,s[9]=(m-y)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=ya.set(s[0],s[1],s[2]).length(),a=ya.set(s[4],s[5],s[6]).length(),l=ya.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zi.copy(this);let c=1/o,u=1/a,h=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=u,zi.elements[5]*=u,zi.elements[6]*=u,zi.elements[8]*=h,zi.elements[9]*=h,zi.elements[10]*=h,t.setFromRotationMatrix(zi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ai,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===Ai)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ba)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ai,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===Ai)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ba)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ya=new L,zi=new Ke,yE=new L(0,0,0),vE=new L(1,1,1),Er=new L,fh=new L,ai=new L,j_=new Ke,Z_=new qn,Vi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return j_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(j_,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Z_.setFromEuler(this),this.setFromQuaternion(Z_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bE=0,J_=new L,va=new qn,ks=new Ke,ph=new L,sc=new L,ME=new L,SE=new qn,Q_=new L(1,0,0),ey=new L(0,1,0),ty=new L(0,0,1),ny={type:"added"},wE={type:"removed"},ba={type:"childadded",child:null},fm={type:"childremoved",child:null},Ft=class n extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bE++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Vi,i=new qn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ze}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.multiply(va),this}rotateOnWorldAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.premultiply(va),this}rotateX(e){return this.rotateOnAxis(Q_,e)}rotateY(e){return this.rotateOnAxis(ey,e)}rotateZ(e){return this.rotateOnAxis(ty,e)}translateOnAxis(e,t){return J_.copy(e).applyQuaternion(this.quaternion),this.position.add(J_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Q_,e)}translateY(e){return this.translateOnAxis(ey,e)}translateZ(e){return this.translateOnAxis(ty,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ks.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ph.copy(e):ph.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ks.lookAt(sc,ph,this.up):ks.lookAt(ph,sc,this.up),this.quaternion.setFromRotationMatrix(ks),s&&(ks.extractRotation(s.matrixWorld),va.setFromRotationMatrix(ks),this.quaternion.premultiply(va.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ny),ba.child=e,this.dispatchEvent(ba),ba.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wE),fm.child=e,this.dispatchEvent(fm),fm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ks.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ks.multiply(e.parent.matrixWorld)),e.applyMatrix4(ks),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ny),ba.child=e,this.dispatchEvent(ba),ba.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,e,ME),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,SE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ft.DEFAULT_UP=new L(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pe=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},EE={type:"move"},Wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(EE)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},_v={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},mh={h:0,s:0,l:0};function pm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var he=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=b0(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=pm(o,r,e+1/3),this.g=pm(o,r,e),this.b=pm(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let i=_v[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return at.workingToColorSpace(kn.copy(this),e),Math.round(lt(kn.r*255,0,255))*65536+Math.round(lt(kn.g*255,0,255))*256+Math.round(lt(kn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(kn.copy(this),t);let i=kn.r,s=kn.g,r=kn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=kt){at.workingToColorSpace(kn.copy(this),e);let t=kn.r,i=kn.g,s=kn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(mh);let i=xc(Tr.h,mh.h,t),s=xc(Tr.s,mh.s,t),r=xc(Tr.l,mh.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new he;he.NAMES=_v;var bc=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new he(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xa=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hi=new L,Us=new L,mm=new L,Fs=new L,Ma=new L,Sa=new L,iy=new L,gm=new L,xm=new L,_m=new L,ym=new St,vm=new St,bm=new St,Gs=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hi.subVectors(e,t),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hi.subVectors(s,t),Us.subVectors(i,t),mm.subVectors(e,t);let o=Hi.dot(Hi),a=Hi.dot(Us),l=Hi.dot(mm),c=Us.dot(Us),u=Us.dot(mm),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,x=(o*u-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fs.x),l.addScaledVector(o,Fs.y),l.addScaledVector(a,Fs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ym.setScalar(0),vm.setScalar(0),bm.setScalar(0),ym.fromBufferAttribute(e,t),vm.fromBufferAttribute(e,i),bm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ym,r.x),o.addScaledVector(vm,r.y),o.addScaledVector(bm,r.z),o}static isFrontFacing(e,t,i,s){return Hi.subVectors(i,t),Us.subVectors(e,t),Hi.cross(Us).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),Hi.cross(Us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ma.subVectors(s,i),Sa.subVectors(r,i),gm.subVectors(e,i);let l=Ma.dot(gm),c=Sa.dot(gm);if(l<=0&&c<=0)return t.copy(i);xm.subVectors(e,s);let u=Ma.dot(xm),h=Sa.dot(xm);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Ma,o);_m.subVectors(e,r);let f=Ma.dot(_m),x=Sa.dot(_m);if(x>=0&&f<=x)return t.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Sa,a);let m=u*x-f*h;if(m<=0&&h-u>=0&&f-x>=0)return iy.subVectors(r,s),a=(h-u)/(h-u+(f-x)),t.copy(s).addScaledVector(iy,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(i).addScaledVector(Ma,o).addScaledVector(Sa,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gi):Gi.fromBufferAttribute(r,o),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gh.copy(i.boundingBox)),gh.applyMatrix4(e.matrixWorld),this.union(gh)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rc),xh.subVectors(this.max,rc),wa.subVectors(e.a,rc),Ea.subVectors(e.b,rc),Ta.subVectors(e.c,rc),Ar.subVectors(Ea,wa),Rr.subVectors(Ta,Ea),xo.subVectors(wa,Ta);let t=[0,-Ar.z,Ar.y,0,-Rr.z,Rr.y,0,-xo.z,xo.y,Ar.z,0,-Ar.x,Rr.z,0,-Rr.x,xo.z,0,-xo.x,-Ar.y,Ar.x,0,-Rr.y,Rr.x,0,-xo.y,xo.x,0];return!Mm(t,wa,Ea,Ta,xh)||(t=[1,0,0,0,1,0,0,0,1],!Mm(t,wa,Ea,Ta,xh))?!1:(_h.crossVectors(Ar,Rr),t=[_h.x,_h.y,_h.z],Mm(t,wa,Ea,Ta,xh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bs=[new L,new L,new L,new L,new L,new L,new L,new L],Gi=new L,gh=new ui,wa=new L,Ea=new L,Ta=new L,Ar=new L,Rr=new L,xo=new L,rc=new L,xh=new L,_h=new L,_o=new L;function Mm(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_o.fromArray(n,r);let a=s.x*Math.abs(_o.x)+s.y*Math.abs(_o.y)+s.z*Math.abs(_o.z),l=e.dot(_o),c=t.dot(_o),u=i.dot(_o);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var an=new L,yh=new ne,TE=0,Ut=class extends os{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:TE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=y0,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?tf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yh.fromBufferAttribute(this,t),yh.applyMatrix3(e),this.setXY(t,yh.x,yh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):S0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):w0(e,this.array)}};var Mc=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Sc=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var vt=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},AE=new ui,oc=new L,Sm=new L,ei=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):AE.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oc.subVectors(e,this.center);let t=oc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(oc,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oc.copy(e.center).add(Sm)),this.expandByPoint(oc.copy(e.center).sub(Sm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},RE=0,Ei=new Ke,wm=new Ft,Aa=new L,li=new ui,ac=new ui,bn=new L,Gt=class n extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RE++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qw(e)?Sc:Mc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return wm.lookAt(e),wm.updateMatrix(),this.applyMatrix4(wm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ac.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(li.min,ac.min),li.expandByPoint(bn),bn.addVectors(li.max,ac.max),li.expandByPoint(bn)):(li.expandByPoint(ac.min),li.expandByPoint(ac.max))}li.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(bn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)bn.fromBufferAttribute(a,c),l&&(Aa.fromBufferAttribute(e,c),bn.add(Aa)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ut(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let k=0;k<i.count;k++)a[k]=new L,l[k]=new L;let u=new L,h=new L,d=new L,f=new ne,x=new ne,v=new ne,m=new L,p=new L;function y(k,I,U){c[k]=c[I]=c[U]=1,u.fromBufferAttribute(i,k),h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,U),f.fromBufferAttribute(r,k),x.fromBufferAttribute(r,I),v.fromBufferAttribute(r,U),h.sub(u),d.sub(u),x.sub(f),v.sub(f);let z=1/(x.x*v.y-v.x*x.y);isFinite(z)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(z),p.copy(d).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(z),a[k].add(m),a[I].add(m),a[U].add(m),l[k].add(p),l[I].add(p),l[U].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let k=0,I=w.length;k<I;++k){let U=w[k],z=U.start,X=U.count;for(let D=z,q=z+X;D<q;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new L,A=new L,T=new L,_=new L;function E(k){T.fromBufferAttribute(s,k),_.copy(T);let I=a[k];b.copy(I),b.sub(T.multiplyScalar(T.dot(I))).normalize(),A.crossVectors(_,I);let z=A.dot(l[k])<0?-1:1;o.setXYZW(k,b.x,b.y,b.z,z)}for(let k=0,I=i.count;k<I;++k)c[k]&&E(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)d[x++]=c[f++]}return new Ut(d,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=y0,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sy(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sy(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function sy(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=fs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Xn=new L,Lr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?tf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){yc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):S0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):w0(e,this.data.array)}},Em=new L,CE=new L,IE=new Ze,ci=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Em.subVectors(i,t).cross(CE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Em),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||IE.getNormalMatrix(e),s=this.coplanarPoint(Em).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},PE=0,Un=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PE++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=tl,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jm,this.blendDst=Qm,this.blendEquation=Do,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gh,this.stencilZFail=Gh,this.stencilZPass=Gh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new he().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qa=class extends Un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ra,lc=new L,Ca=new L,Ia=new L,Pa=new ne,cc=new ne,yv=new Ke,vh=new L,uc=new L,bh=new L,ry=new ne,Tm=new ne,oy=new ne,wc=class extends Ft{constructor(e=new qa){if(super(),this.isSprite=!0,this.type="Sprite",Ra===void 0){Ra=new Gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Eo(t,5);Ra.setIndex([0,1,2,0,2,3]),Ra.setAttribute("position",new Lr(i,3,0,!1)),Ra.setAttribute("uv",new Lr(i,2,3,!1))}this.geometry=Ra,this.material=e,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ca.setFromMatrixScale(this.matrixWorld),yv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ca.multiplyScalar(-Ia.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Mh(vh.set(-.5,-.5,0),Ia,o,Ca,s,r),Mh(uc.set(.5,-.5,0),Ia,o,Ca,s,r),Mh(bh.set(.5,.5,0),Ia,o,Ca,s,r),ry.set(0,0),Tm.set(1,0),oy.set(1,1);let a=e.ray.intersectTriangle(vh,uc,bh,!1,lc);if(a===null&&(Mh(uc.set(-.5,.5,0),Ia,o,Ca,s,r),Tm.set(0,1),a=e.ray.intersectTriangle(vh,bh,uc,!1,lc),a===null))return;let l=e.ray.origin.distanceTo(lc);l<e.near||l>e.far||t.push({distance:l,point:lc.clone(),uv:Gs.getInterpolation(lc,vh,uc,bh,ry,Tm,oy,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Mh(n,e,t,i,s,r){Pa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(cc.x=r*Pa.x-s*Pa.y,cc.y=s*Pa.x+r*Pa.y):cc.copy(Pa),n.copy(e),n.x+=cc.x,n.y+=cc.y,n.applyMatrix4(yv)}var zs=new L,Am=new L,Sh=new L,wh=new L,Nr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zs.copy(this.origin).addScaledVector(this.direction,t),zs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Am.copy(e).add(t).multiplyScalar(.5),Sh.copy(t).sub(e).normalize(),wh.copy(this.origin).sub(Am);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sh),a=wh.dot(this.direction),l=-wh.dot(Sh),c=wh.lengthSq(),u=Math.abs(1-o*o),h,d,f,x;if(u>0)if(h=o*l-a,d=o*a-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Am).addScaledVector(Sh,d),f}intersectSphere(e,t){if(e.radius<0)return null;zs.subVectors(e.center,this.origin);let i=zs.dot(this.direction),s=zs.dot(zs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,zs)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,x=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=i.x-o.x,y=i.y-o.y,w=i.z-o.z,b=Math.abs(l),A=Math.abs(c),T=Math.abs(u),_,E,k,I,U,z,X,D,q,Z,$,le;if(b>=A&&b>=T?(k=l,z=h,q=x,le=p,l>=0?(_=c,E=u,I=d,U=f,X=v,D=m,Z=y,$=w):(_=u,E=c,I=f,U=d,X=m,D=v,Z=w,$=y)):A>=T?(k=c,z=d,q=v,le=y,c>=0?(_=u,E=l,I=f,U=h,X=m,D=x,Z=w,$=p):(_=l,E=u,I=h,U=f,X=x,D=m,Z=p,$=w)):(k=u,z=f,q=m,le=w,u>=0?(_=l,E=c,I=h,U=d,X=x,D=v,Z=p,$=y):(_=c,E=l,I=d,U=h,X=v,D=x,Z=y,$=p)),k===0)return null;let j=_/k,re=E/k,oe=1/k,ze=I-j*z,et=U-re*z,ee=X-j*q,Ee=D-re*q,ke=Z-j*le,Xe=$-re*le,Te=ke*Ee-Xe*ee,nt=ze*Xe-et*ke,rn=ee*et-Ee*ze;if(s){if(Te<0||nt<0||rn<0)return null}else if((Te<0||nt<0||rn<0)&&(Te>0||nt>0||rn>0))return null;let $e=Te+nt+rn;if($e===0)return null;let bt=oe*(Te*z+nt*q+rn*le);return($e>0?bt<0:bt>0)?null:this.at(bt/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=e0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ay=new Ke,yo=new Nr,Eh=new ei,ly=new L,Th=new L,Ah=new L,Rh=new L,Rm=new L,Ch=new L,cy=new L,Ih=new L,Ne=class extends Ft{constructor(e=new Gt,t=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ch.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Rm.fromBufferAttribute(h,e),o?Ch.addScaledVector(Rm,u):Ch.addScaledVector(Rm.sub(t),u))}t.add(Ch)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eh.copy(i.boundingSphere),Eh.applyMatrix4(r),yo.copy(e.ray).recast(e.near),!(Eh.containsPoint(yo.origin)===!1&&(yo.intersectSphere(Eh,ly)===null||yo.origin.distanceToSquared(ly)>(e.far-e.near)**2))&&(ay.copy(r).invert(),yo.copy(e.ray).applyMatrix4(ay),!(i.boundingBox!==null&&yo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,yo)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,A=w;b<A;b+=3){let T=a.getX(b),_=a.getX(b+1),E=a.getX(b+2);s=Ph(this,p,e,i,c,u,h,T,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let y=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=Ph(this,o,e,i,c,u,h,y,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,A=w;b<A;b+=3){let T=b,_=b+1,E=b+2;s=Ph(this,p,e,i,c,u,h,T,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let y=m,w=m+1,b=m+2;s=Ph(this,o,e,i,c,u,h,y,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function LE(n,e,t,i,s,r,o,a){let l;if(e.side===Cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===us,a),l===null)return null;Ih.copy(a),Ih.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ih);return c<t.near||c>t.far?null:{distance:c,point:Ih.clone(),object:n}}function Ph(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Th),n.getVertexPosition(l,Ah),n.getVertexPosition(c,Rh);let u=LE(n,e,t,i,Th,Ah,Rh,cy);if(u){let h=new L;Gs.getBarycoord(cy,Th,Ah,Rh,h),s&&(u.uv=Gs.getInterpolatedAttribute(s,a,l,c,h,new ne)),r&&(u.uv1=Gs.getInterpolatedAttribute(r,a,l,c,h,new ne)),o&&(u.normal=Gs.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Gs.getNormal(Th,Ah,Rh,d.normal),u.face=d,u.barycoord=h}return u}var hc=new St,uy=new St,hy=new St,NE=new St,dy=new Ke,Lh=new L,Cm=new ei,fy=new Ke,Im=new Nr,Ec=class extends Ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Om,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Lh),this.boundingBox.expandByPoint(Lh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Lh),this.boundingSphere.expandByPoint(Lh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cm.copy(this.boundingSphere),Cm.applyMatrix4(s),e.ray.intersectsSphere(Cm)!==!1&&(fy.copy(s).invert(),Im.copy(e.ray).applyMatrix4(fy),!(this.boundingBox!==null&&Im.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Im)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Om?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sv?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;uy.fromBufferAttribute(s.attributes.skinIndex,e),hy.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(hc.copy(t),t.set(0,0,0,0)):(hc.set(t.x,t.y,t.z,1),t.set(0,0,0)),hc.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=hy.getComponent(r);if(o!==0){let a=uy.getComponent(r);dy.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(NE.copy(hc).applyMatrix4(dy),o)}}return t.isVector4&&(t.w=hc.w),t.applyMatrix4(this.bindMatrixInverse)}},$a=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dr=class extends fn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=mt,u=mt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},py=new Ke,DE=new Ke,Tc=class n{constructor(e=[],t=[]){this.uuid=fs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:DE;py.multiplyMatrices(a,t[r]),py.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Dr(t,e,e,Pi,hi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ge("Skeleton: No bone found with UUID:",r),o=new $a),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Xs=class extends Ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},La=new Ke,my=new Ke,Nh=[],gy=new ui,OE=new Ke,dc=new Ne,fc=new ei,To=class extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,OE)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,La),gy.copy(e.boundingBox).applyMatrix4(La),this.boundingBox.union(gy)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,La),fc.copy(e.boundingSphere).applyMatrix4(La),this.boundingSphere.union(fc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(dc.geometry=this.geometry,dc.material=this.material,dc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(i),e.ray.intersectsSphere(fc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,La),my.multiplyMatrices(i,La),dc.matrixWorld=my,dc.raycast(e,Nh);for(let o=0,a=Nh.length;o<a;o++){let l=Nh[o];l.instanceId=r,l.object=this,t.push(l)}Nh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(s*this.count),s,this.count,bd,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vo=new ei,kE=new ne(.5,.5),Dh=new L,Or=class{constructor(e=new ci,t=new ci,i=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],v=r[9],m=r[10],p=r[11],y=r[12],w=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,p-x,A-y).normalize(),s[1].setComponents(c+o,f+u,p+x,A+y).normalize(),s[2].setComponents(c+a,f+h,p+v,A+w).normalize(),s[3].setComponents(c-a,f-h,p-v,A-w).normalize(),i)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,p-m,A-b).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-b).normalize(),t===Ai)s[5].setComponents(c+l,f+d,p+m,A+b).normalize();else if(t===Ba)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vo)}intersectsSprite(e){vo.center.set(0,0,0);let t=kE.distanceTo(e.center);return vo.radius=.7071067811865476+t,vo.applyMatrix4(e.matrixWorld),this.intersectsSphere(vo)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Dh.x=s.normal.x>0?e.max.x:e.min.x,Dh.y=s.normal.y>0?e.max.y:e.min.y,Dh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xy=new Ke,Qh=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xy.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Or),i[s].setFromProjectionMatrix(xy,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Or),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ya=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ed=new L,td=new L,_y=new Ke,pc=new Nr,Oh=new ei,Pm=new L,yy=new L,Ao=class extends Ft{constructor(e=new Gt,t=new Ya){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ed.fromBufferAttribute(t,s-1),td.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ed.distanceTo(td);e.setAttribute("lineDistance",new vt(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oh.copy(i.boundingSphere),Oh.applyMatrix4(s),Oh.radius+=r,e.ray.intersectsSphere(Oh)===!1)return;_y.copy(s).invert(),pc.copy(e.ray).applyMatrix4(_y);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let v=f,m=x-1;v<m;v+=c){let p=u.getX(v),y=u.getX(v+1),w=kh(this,e,pc,l,p,y,v);w&&t.push(w)}if(this.isLineLoop){let v=u.getX(x-1),m=u.getX(f),p=kh(this,e,pc,l,v,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let v=f,m=x-1;v<m;v+=c){let p=kh(this,e,pc,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=kh(this,e,pc,l,x-1,f,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kh(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(ed.fromBufferAttribute(a,s),td.fromBufferAttribute(a,r),t.distanceSqToSegment(ed,td,Pm,yy)>i)return;Pm.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Pm);if(!(c<e.near||c>e.far))return{distance:c,point:yy.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var vy=new L,by=new L,Ac=class extends Ao{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)vy.fromBufferAttribute(t,s),by.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+vy.distanceTo(by);e.setAttribute("lineDistance",new vt(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Rc=class extends Ao{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ka=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},My=new Ke,zm=new Nr,Uh=new ei,Fh=new L,qs=class extends Ft{constructor(e=new Gt,t=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uh.copy(i.boundingSphere),Uh.applyMatrix4(s),Uh.radius+=r,e.ray.intersectsSphere(Uh)===!1)return;My.copy(s).invert(),zm.copy(e.ray).applyMatrix4(My);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,v=f;x<v;x++){let m=c.getX(x);Fh.fromBufferAttribute(h,m),Sy(Fh,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let x=d,v=f;x<v;x++)Fh.fromBufferAttribute(h,x),Sy(Fh,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sy(n,e,t,i,s,r,o){let a=zm.distanceSqToPoint(n);if(a<t){let l=new L;zm.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Cc=class extends fn{constructor(e=[],t=Oo,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yn=class extends fn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $s=class extends fn{constructor(e,t,i=Xi,s,r,o,a=mt,l=mt,c,u=Ws,h=1){if(u!==Ws&&u!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ga(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ic=class extends $s{constructor(e,t=Xi,i=Oo,s,r,o=mt,a=mt,l,c=Ws){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pc=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ja=class n extends Gt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2));function x(v,m,p,y,w,b,A,T,_,E,k){let I=b/_,U=A/E,z=b/2,X=A/2,D=T/2,q=_+1,Z=E+1,$=0,le=0,j=new L;for(let re=0;re<Z;re++){let oe=re*U-X;for(let ze=0;ze<q;ze++){let et=ze*I-z;j[v]=et*y,j[m]=oe*w,j[p]=D,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[p]=T>0?1:-1,u.push(j.x,j.y,j.z),h.push(ze/_),h.push(1-re/E),$+=1}}for(let re=0;re<E;re++)for(let oe=0;oe<_;oe++){let ze=d+oe+q*re,et=d+oe+q*(re+1),ee=d+(oe+1)+q*(re+1),Ee=d+(oe+1)+q*re;l.push(ze,et,Ee),l.push(et,ee,Ee),le+=6}a.addGroup(f,le,k),f+=le,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wi=class n extends Gt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,u=new ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lc=class n extends Gt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],x=0,v=[],m=i/2,p=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function y(){let b=new L,A=new L,T=0,_=(t-e)/i;for(let E=0;E<=r;E++){let k=[],I=E/r,U=I*(t-e)+e;for(let z=0;z<=s;z++){let X=z/s,D=X*l+a,q=Math.sin(D),Z=Math.cos(D);A.x=U*q,A.y=-I*i+m,A.z=U*Z,h.push(A.x,A.y,A.z),b.set(q,_,Z).normalize(),d.push(b.x,b.y,b.z),f.push(X,1-I),k.push(x++)}v.push(k)}for(let E=0;E<s;E++)for(let k=0;k<r;k++){let I=v[k][E],U=v[k+1][E],z=v[k+1][E+1],X=v[k][E+1];(e>0||k!==0)&&(u.push(I,U,X),T+=3),(t>0||k!==r-1)&&(u.push(U,z,X),T+=3)}c.addGroup(p,T,0),p+=T}function w(b){let A=x,T=new ne,_=new L,E=0,k=b===!0?e:t,I=b===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*I,0),d.push(0,I,0),f.push(.5,.5),x++;let U=x;for(let z=0;z<=s;z++){let D=z/s*l+a,q=Math.cos(D),Z=Math.sin(D);_.x=k*Z,_.y=m*I,_.z=k*q,h.push(_.x,_.y,_.z),d.push(0,I,0),T.x=q*.5+.5,T.y=Z*.5*I+.5,f.push(T.x,T.y),x++}for(let z=0;z<s;z++){let X=A+z,D=U+z;b===!0?u.push(D,D+1,X):u.push(D+1,D,X),E+=3}c.addGroup(p,E,b===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nd=class n extends Gt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new L,b=new L,A=new L;for(let T=0;T<t.length;T+=3)f(t[T+0],w),f(t[T+1],b),f(t[T+2],A),l(w,b,A,y)}function l(y,w,b,A){let T=A+1,_=[];for(let E=0;E<=T;E++){_[E]=[];let k=y.clone().lerp(b,E/T),I=w.clone().lerp(b,E/T),U=T-E;for(let z=0;z<=U;z++)z===0&&E===T?_[E][z]=k:_[E][z]=k.clone().lerp(I,z/U)}for(let E=0;E<T;E++)for(let k=0;k<2*(T-E)-1;k++){let I=Math.floor(k/2);k%2===0?(d(_[E][I+1]),d(_[E+1][I]),d(_[E][I])):(d(_[E][I+1]),d(_[E+1][I+1]),d(_[E+1][I]))}}function c(y){let w=new L;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(y),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function u(){let y=new L;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let b=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;o.push(b,1-A)}x(),h()}function h(){for(let y=0;y<o.length;y+=6){let w=o[y+0],b=o[y+2],A=o[y+4],T=Math.max(w,b,A),_=Math.min(w,b,A);T>.9&&_<.1&&(w<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let b=y*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function x(){let y=new L,w=new L,b=new L,A=new L,T=new ne,_=new ne,E=new ne;for(let k=0,I=0;k<r.length;k+=9,I+=6){y.set(r[k+0],r[k+1],r[k+2]),w.set(r[k+3],r[k+4],r[k+5]),b.set(r[k+6],r[k+7],r[k+8]),T.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),E.set(o[I+4],o[I+5]),A.copy(y).add(w).add(b).divideScalar(3);let U=m(A);v(T,I+0,y,U),v(_,I+2,w,U),v(E,I+4,b,U)}}function v(y,w,b,A){A<0&&y.x===1&&(o[w]=y.x-1),b.x===0&&b.z===0&&(o[w]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var id=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ne:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],o=[],a=new L,l=new Ke;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function UE(n,e){let t=1-n;return t*t*e}function FE(n,e){return 2*(1-n)*n*e}function BE(n,e){return n*n*e}function Lm(n,e,t,i){return UE(n,e)+FE(n,t)+BE(n,i)}var Ro=class extends id{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Lm(e,s.x,r.x,o.x),Lm(e,s.y,r.y,o.y),Lm(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Ys=class n extends nd{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Lt=class n extends Gt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],x=[],v=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let w=0;w<c;w++){let b=w*h-r;x.push(b,-y,0),v.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let w=y+c*p,b=y+c*(p+1),A=y+1+c*(p+1),T=y+1+c*p;f.push(w,b,T),f.push(b,A,T)}this.setIndex(f),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ti=class n extends Gt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new L,x=new ne;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}h+=d}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let y=p+m,w=y,b=y+i+1,A=y+i+2,T=y+1;a.push(w,b,T),a.push(b,A,T)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Co=class n extends Gt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,f=[],x=[],v=[],m=[];for(let p=0;p<=i;p++){let y=[],w=p/i,b=o+w*a,A=e*Math.cos(b),T=Math.sqrt(e*e-A*A),_=0;p===0&&o===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let k=E/t,I=s+k*r;h.x=-T*Math.cos(I),h.y=A,h.z=T*Math.sin(I),x.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(k+_,1-w),y.push(c++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let w=u[p][y+1],b=u[p][y],A=u[p+1][y],T=u[p+1][y+1];(p!==0||o>0)&&f.push(w,b,T),(p!==i-1||l<Math.PI)&&f.push(b,A,T)}this.setIndex(f),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Fo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(wy(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(wy(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=Fo(n[t]);for(let s in i)e[s]=i[s]}return e}function wy(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zE(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function E0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var vv={clone:Fo,merge:Fn},HE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,GE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=HE,this.fragmentShader=GE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fo(e.uniforms),this.uniformsGroups=zE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new he().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new St().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sd=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Io=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kn=class extends Io{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ri=class extends Un{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new he(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var rd=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ov,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},od=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ir(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function mc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function VE(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Ey(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function WE(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var as=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ad=class extends as{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Um,endingEnd:Um}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fm:r=e,a=2*t-i;break;case Bm:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fm:o=e,l=2*i-t;break;case Bm:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),v=x*x,m=v*x,p=-d*m+2*d*v-d*x,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,w=(-1-f)*m+(1.5+f)*v+.5*x,b=f*m-f*v;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+y*o[c+A]+w*o[l+A]+b*o[h+A];return r}},ld=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},cd=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ud=class extends as{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(i-t)/(s-t),v=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*x;return r}let d=a*2,f=e-1;for(let x=0;x!==a;++x){let v=o[c+x],m=o[l+x],p=f*d+x*2,y=h[p],w=h[p+1],b=e*d+x*2,A=u[b],T=u[b+1],_=qE(i,t,y,A,s);r[x]=bv(_,v,w,T,m)}return r}};function bv(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function XE(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function qE(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=bv(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=XE(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ir(t,this.TimeBufferType),this.values=Ir(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ir(e.times,Array),values:Ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),mc(e.settings)&&(i.settings={inTangents:Ir(e.settings.inTangents,Array),outTangents:Ir(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ud(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mo:t=this.InterpolantFactoryMethodDiscrete;break;case So:t=this.InterpolantFactoryMethodLinear;break;case Hh:t=this.InterpolantFactoryMethodSmooth;break;case km:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return Hh;case this.InterpolantFactoryMethodBezier:return km}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;mc(this.settings)&&(Ty(this.settings.inTangents,e),Ty(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;mc(this.settings)&&(Ay(this.settings.inTangents,e),Ay(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ye("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&eE(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let x=0;x!==i;++x){let v=t[h+x];if(v!==t[d+x]||v!==t[f+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,mc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ty(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ay(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=So;var Ks=class extends ni{constructor(e,t,i){super(e,t,i)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Mo;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};Nc.prototype.ValueTypeName="color";var js=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};js.prototype.ValueTypeName="number";var hd=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zs=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new hd(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends ni{constructor(e,t,i){super(e,t,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Mo;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};kr.prototype.ValueTypeName="vector";var Dc=class{constructor(e="",t=-1,i=[],s=rv){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=fs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(YE(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(ni.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=VE(l);l=Ey(l,1,u),c=Ey(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new js(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $E(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return js;case"vector":case"vector2":case"vector3":case"vector4":return kr;case"color":return Nc;case"quaternion":return Zs;case"bool":case"boolean":return Ks;case"string":return Js}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function YE(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$E(n.type);if(n.times===void 0){let i=[],s=[];WE(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),mc(n.settings)&&(t.settings={inTangents:Ir(n.settings.inTangents,Float32Array),outTangents:Ir(n.settings.outTangents,Float32Array)}),t}var rs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ry(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ry(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ry(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var dd=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mv=new dd,ls=class{constructor(e){this.manager=e!==void 0?e:Mv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs={},Hm=class extends Error{constructor(e,t){super(e),this.response=t}},Za=class extends ls{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=rs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Hs[e]!==void 0){Hs[e].push({onLoad:t,onProgress:i,onError:s});return}Hs[e]=[],Hs[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Hs[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,v=0,m=new ReadableStream({start(p){y();function y(){h.read().then(({done:w,value:b})=>{if(w)p.close();else{v+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:f});for(let T=0,_=u.length;T<_;T++){let E=u[T];E.onProgress&&E.onProgress(A)}p.enqueue(b),y()}},w=>{p.error(w)})}}});return new Response(m)}else throw new Hm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(x=>f.decode(x))}}}).then(c=>{rs.add(`file:${e}`,c);let u=Hs[e];delete Hs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Hs[e];if(u===void 0)throw this.manager.itemError(e),c;delete Hs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Na=new WeakMap,fd=class extends ls{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Na.get(o);h===void 0&&(h=[],Na.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=za("img");function l(){u(),t&&t(this);let h=Na.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Na.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),rs.remove(`image:${e}`);let d=Na.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(h)}Na.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),rs.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Oc=class extends ls{constructor(e){super(e)}load(e,t,i,s){let r=new fn,o=new fd(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Po=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},kc=class extends Po{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nm=new Ke,Cy=new L,Iy=new L,Ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cy.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cy),Iy.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Iy),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Nm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Nm,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ba||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Nm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bh=new L,zh=new qn,ss=new L,Uc=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bh,zh,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bh,zh,ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Bh,zh,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bh,zh,ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cr=new L,Py=new ne,Ly=new ne,An=class extends Uc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,Py,Ly),t.subVectors(Ly,Py)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gm=class extends Ja{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=wo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Fc=class extends Po{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Vm=class extends Ja{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},xt=class extends Po{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cs=class extends Uc{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wm=class extends Ja{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lo=class extends Po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Wm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Dm=new WeakMap,Bc=class extends ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Dm.has(o)===!0?(s&&s(Dm.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return rs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Dm.set(l,c),rs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});rs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Da=-90,Oa=1,Qa=class extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Da,Oa,e,t);s.layers=this.layers,this.add(s);let r=new An(Da,Oa,e,t);r.layers=this.layers,this.add(r);let o=new An(Da,Oa,e,t);o.layers=this.layers,this.add(o);let a=new An(Da,Oa,e,t);a.layers=this.layers,this.add(a);let l=new An(Da,Oa,e,t);l.layers=this.layers,this.add(l);let c=new An(Da,Oa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},pd=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var T0="\\[\\]\\.:\\/",KE=new RegExp("["+T0+"]","g"),A0="[^"+T0+"]",jE="[^"+T0.replace("\\.","")+"]",ZE=/((?:WC+[\/:])*)/.source.replace("WC",A0),JE=/(WCOD+)?/.source.replace("WCOD",jE),QE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",A0),eT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",A0),tT=new RegExp("^"+ZE+JE+QE+eT+"$"),nT=["material","materials","bones","map"],Xm=class{constructor(e,t,i){let s=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(KE,"")}static parseTrackName(e){let t=tT.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);nT.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Xm;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MN=new Float32Array(1);var Ny=new Ke,zc=class{constructor(e,t,i=0,s=1/0){this.ray=new Nr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ny.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ny),this}intersectObject(e,t=!0,i=[]){return qm(e,this,i,t),i.sort(Dy),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)qm(e[s],this,i,t);return i.sort(Dy),i}};function Dy(n,e){return n.distance-e.distance}function qm(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)qm(r[o],e,t,!0)}}var $m=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function R0(n,e,t,i){let s=iT(i);switch(t){case f0:return n*e;case bd:return n*e/s.components*s.byteLength;case Md:return n*e/s.components*s.byteLength;case Ur:return n*e*2/s.components*s.byteLength;case Sd:return n*e*2/s.components*s.byteLength;case p0:return n*e*3/s.components*s.byteLength;case Pi:return n*e*4/s.components*s.byteLength;case wd:return n*e*4/s.components*s.byteLength;case Gc:case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wc:case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Td:case Rd:return Math.max(n,16)*Math.max(e,8)/4;case Ed:case Ad:return Math.max(n,8)*Math.max(e,8)/2;case Cd:case Id:case Ld:case Nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pd:case qc:case Dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Od:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $d:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Kd:case jd:case Zd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jd:case Qd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $c:case ef:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iT(n){switch(n){case ii:case c0:return{byteLength:1,components:1};case sl:case u0:case di:return{byteLength:2,components:1};case yd:case vd:return{byteLength:2,components:4};case Xi:case _d:case hi:return{byteLength:4,components:1};case h0:case d0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Wv(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function rT(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<h.length;f++){let x=h[d],v=h[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,x=h.length;f<x;f++){let v=h[f];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var oT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aT=`#ifdef USE_ALPHAHASH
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
#endif`,lT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dT=`#ifdef USE_AOMAP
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
#endif`,fT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pT=`#ifdef USE_BATCHING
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
#endif`,mT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_T=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yT=`#ifdef USE_IRIDESCENCE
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
#endif`,vT=`#ifdef USE_BUMPMAP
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
#endif`,bT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,MT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ST=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ET=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,TT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,AT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,RT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,CT=`#define PI 3.141592653589793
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
} // validated`,IT=`vec3 transformedNormal = objectNormal;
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
#endif`,PT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OT="gl_FragColor = linearToOutputTexel( gl_FragColor );",kT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,UT=`#ifdef USE_ENVMAP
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
#endif`,FT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,BT=`#ifdef USE_ENVMAP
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
#endif`,zT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HT=`#ifdef USE_ENVMAP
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
#endif`,GT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,WT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,XT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qT=`#ifdef USE_GRADIENTMAP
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
}`,$T=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,KT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ZT=`#ifdef USE_ENVMAP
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
#endif`,JT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,QT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nA=`PhysicalMaterial material;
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
#endif`,iA=`uniform sampler2D dfgLUT;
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
}`,sA=`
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
#endif`,rA=`#if defined( RE_IndirectDiffuse )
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
#endif`,oA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,aA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mA=`#if defined( USE_POINTS_UV )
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
#endif`,gA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_A=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yA=`#if defined( USE_MORPHCOLORS )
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
#endif`,vA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bA=`#ifdef USE_MORPHTARGETS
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
#endif`,MA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,EA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,RA=`#ifdef USE_NORMALMAP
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
#endif`,CA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,PA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,NA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,DA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,OA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,UA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,BA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,WA=`float getShadowMask() {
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
}`,XA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qA=`#ifdef USE_SKINNING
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
#endif`,$A=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,YA=`#ifdef USE_SKINNING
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
#endif`,KA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ZA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,JA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,QA=`#ifdef USE_TRANSMISSION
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
#endif`,eR=`#ifdef USE_TRANSMISSION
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
#endif`,tR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oR=`uniform sampler2D t2D;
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
}`,aR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lR=`uniform float backgroundBlurriness;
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
}`,cR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hR=`#include <common>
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
}`,dR=`#if DEPTH_PACKING == 3200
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
}`,fR=`#define DISTANCE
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
}`,pR=`#define DISTANCE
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
}`,mR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xR=`uniform float scale;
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
}`,_R=`uniform vec3 diffuse;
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
}`,yR=`#include <common>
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
}`,vR=`uniform vec3 diffuse;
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
}`,bR=`#define LAMBERT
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
}`,MR=`#define LAMBERT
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
}`,SR=`#define MATCAP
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
}`,wR=`#define MATCAP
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
}`,ER=`#define NORMAL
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
}`,TR=`#define NORMAL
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
}`,AR=`#define PHONG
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
}`,RR=`#define PHONG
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
}`,CR=`#define STANDARD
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
}`,IR=`#define STANDARD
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
}`,PR=`#define TOON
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
}`,LR=`#define TOON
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
}`,NR=`uniform float size;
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
}`,DR=`uniform vec3 diffuse;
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
}`,OR=`#include <common>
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
}`,kR=`uniform vec3 color;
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
}`,UR=`uniform float rotation;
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
}`,FR=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:oT,alphahash_pars_fragment:aT,alphamap_fragment:lT,alphamap_pars_fragment:cT,alphatest_fragment:uT,alphatest_pars_fragment:hT,aomap_fragment:dT,aomap_pars_fragment:fT,batching_pars_vertex:pT,batching_vertex:mT,begin_vertex:gT,beginnormal_vertex:xT,bsdfs:_T,iridescence_fragment:yT,bumpmap_pars_fragment:vT,clipping_planes_fragment:bT,clipping_planes_pars_fragment:MT,clipping_planes_pars_vertex:ST,clipping_planes_vertex:wT,color_fragment:ET,color_pars_fragment:TT,color_pars_vertex:AT,color_vertex:RT,common:CT,defaultnormal_vertex:IT,displacementmap_pars_vertex:PT,displacementmap_vertex:LT,emissivemap_fragment:NT,emissivemap_pars_fragment:DT,colorspace_fragment:OT,colorspace_pars_fragment:kT,envmap_fragment:UT,envmap_common_pars_fragment:FT,envmap_pars_fragment:BT,envmap_pars_vertex:zT,envmap_physical_pars_fragment:ZT,envmap_vertex:HT,fog_vertex:GT,fog_pars_vertex:VT,fog_fragment:WT,fog_pars_fragment:XT,gradientmap_pars_fragment:qT,lightmap_pars_fragment:$T,lights_lambert_fragment:YT,lights_lambert_pars_fragment:KT,lights_pars_begin:jT,lights_toon_fragment:JT,lights_toon_pars_fragment:QT,lights_phong_fragment:eA,lights_phong_pars_fragment:tA,lights_physical_fragment:nA,lights_physical_pars_fragment:iA,lights_fragment_begin:sA,lights_fragment_maps:rA,lights_fragment_end:oA,lightprobes_pars_fragment:aA,logdepthbuf_fragment:lA,logdepthbuf_pars_fragment:cA,logdepthbuf_pars_vertex:uA,logdepthbuf_vertex:hA,map_fragment:dA,map_pars_fragment:fA,map_particle_fragment:pA,map_particle_pars_fragment:mA,metalnessmap_fragment:gA,metalnessmap_pars_fragment:xA,morphinstance_vertex:_A,morphcolor_vertex:yA,morphnormal_vertex:vA,morphtarget_pars_vertex:bA,morphtarget_vertex:MA,normal_fragment_begin:SA,normal_fragment_maps:wA,normal_pars_fragment:EA,normal_pars_vertex:TA,normal_vertex:AA,normalmap_pars_fragment:RA,clearcoat_normal_fragment_begin:CA,clearcoat_normal_fragment_maps:IA,clearcoat_pars_fragment:PA,iridescence_pars_fragment:LA,opaque_fragment:NA,packing:DA,premultiplied_alpha_fragment:OA,project_vertex:kA,dithering_fragment:UA,dithering_pars_fragment:FA,roughnessmap_fragment:BA,roughnessmap_pars_fragment:zA,shadowmap_pars_fragment:HA,shadowmap_pars_vertex:GA,shadowmap_vertex:VA,shadowmask_pars_fragment:WA,skinbase_vertex:XA,skinning_pars_vertex:qA,skinning_vertex:$A,skinnormal_vertex:YA,specularmap_fragment:KA,specularmap_pars_fragment:jA,tonemapping_fragment:ZA,tonemapping_pars_fragment:JA,transmission_fragment:QA,transmission_pars_fragment:eR,uv_pars_fragment:tR,uv_pars_vertex:nR,uv_vertex:iR,worldpos_vertex:sR,background_vert:rR,background_frag:oR,backgroundCube_vert:aR,backgroundCube_frag:lR,cube_vert:cR,cube_frag:uR,depth_vert:hR,depth_frag:dR,distance_vert:fR,distance_frag:pR,equirect_vert:mR,equirect_frag:gR,linedashed_vert:xR,linedashed_frag:_R,meshbasic_vert:yR,meshbasic_frag:vR,meshlambert_vert:bR,meshlambert_frag:MR,meshmatcap_vert:SR,meshmatcap_frag:wR,meshnormal_vert:ER,meshnormal_frag:TR,meshphong_vert:AR,meshphong_frag:RR,meshphysical_vert:CR,meshphysical_frag:IR,meshtoon_vert:PR,meshtoon_frag:LR,points_vert:NR,points_frag:DR,shadow_vert:OR,shadow_frag:kR,sprite_vert:UR,sprite_frag:FR},Se={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ms={basic:{uniforms:Fn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Fn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Fn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Fn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Fn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new he(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Fn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Fn([Se.points,Se.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Fn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Fn([Se.common,Se.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Fn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Fn([Se.sprite,Se.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Fn([Se.common,Se.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Fn([Se.lights,Se.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ms.physical={uniforms:Fn([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var nf={r:0,b:0,g:0},BR=new Ke,Xv=new Ze;Xv.set(-1,0,0,0,1,0,0,0,1);function zR(n,e,t,i,s,r){let o=new he(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let b=y.backgroundBlurriness>0;w=e.get(w,b)}return w}function x(y){let w=!1,b=f(y);b===null?m(o,a):b&&b.isColor&&(m(b,1),w=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,w){let b=f(w);b&&b.isCubeTexture?(c===void 0&&(c=new Ne(new ja(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Fo(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(BR.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xv),c.material.toneMapped=at.getTransfer(b.colorSpace)!==yt,(u!==b||h!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ne(new Lt(2,2),new jt({name:"BackgroundMaterial",uniforms:Fo(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=at.getTransfer(b.colorSpace)!==yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(nf,E0(n)),t.buffers.color.setClear(nf.r,nf.g,nf.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:x,addToRenderList:v,dispose:p}}function HR(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(U,z,X,D,q){let Z=!1,$=h(U,D,X,z);r!==$&&(r=$,c(r.object)),Z=f(U,D,X,q),Z&&x(U,D,X,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,b(U,z,X,D),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function h(U,z,X,D){let q=D.wireframe===!0,Z=i[z.id];Z===void 0&&(Z={},i[z.id]=Z);let $=U.isInstancedMesh===!0?U.id:0,le=Z[$];le===void 0&&(le={},Z[$]=le);let j=le[X.id];j===void 0&&(j={},le[X.id]=j);let re=j[q];return re===void 0&&(re=d(l()),j[q]=re),re}function d(U){let z=[],X=[],D=[];for(let q=0;q<t;q++)z[q]=0,X[q]=0,D[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:X,attributeDivisors:D,object:U,attributes:{},index:null}}function f(U,z,X,D){let q=r.attributes,Z=z.attributes,$=0,le=X.getAttributes();for(let j in le)if(le[j].location>=0){let oe=q[j],ze=Z[j];if(ze===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(ze=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(ze=U.instanceColor)),oe===void 0||oe.attribute!==ze||ze&&oe.data!==ze.data)return!0;$++}return r.attributesNum!==$||r.index!==D}function x(U,z,X,D){let q={},Z=z.attributes,$=0,le=X.getAttributes();for(let j in le)if(le[j].location>=0){let oe=Z[j];oe===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor));let ze={};ze.attribute=oe,oe&&oe.data&&(ze.data=oe.data),q[j]=ze,$++}r.attributes=q,r.attributesNum=$,r.index=D}function v(){let U=r.newAttributes;for(let z=0,X=U.length;z<X;z++)U[z]=0}function m(U){p(U,0)}function p(U,z){let X=r.newAttributes,D=r.enabledAttributes,q=r.attributeDivisors;X[U]=1,D[U]===0&&(n.enableVertexAttribArray(U),D[U]=1),q[U]!==z&&(n.vertexAttribDivisor(U,z),q[U]=z)}function y(){let U=r.newAttributes,z=r.enabledAttributes;for(let X=0,D=z.length;X<D;X++)z[X]!==U[X]&&(n.disableVertexAttribArray(X),z[X]=0)}function w(U,z,X,D,q,Z,$){$===!0?n.vertexAttribIPointer(U,z,X,q,Z):n.vertexAttribPointer(U,z,X,D,q,Z)}function b(U,z,X,D){v();let q=D.attributes,Z=X.getAttributes(),$=z.defaultAttributeValues;for(let le in Z){let j=Z[le];if(j.location>=0){let re=q[le];if(re===void 0&&(le==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),le==="instanceColor"&&U.instanceColor&&(re=U.instanceColor)),re!==void 0){let oe=re.normalized,ze=re.itemSize,et=e.get(re);if(et===void 0)continue;let ee=et.buffer,Ee=et.type,ke=et.bytesPerElement,Xe=Ee===n.INT||Ee===n.UNSIGNED_INT||re.gpuType===_d;if(re.isInterleavedBufferAttribute){let Te=re.data,nt=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,rn=re.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let $e=0;$e<j.locationSize;$e++)p(j.location+$e,Te.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let $e=0;$e<j.locationSize;$e++)m(j.location+$e);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let $e=0;$e<j.locationSize;$e++)w(j.location+$e,ze/j.locationSize,Ee,oe,nt*ke,(rn+ze/j.locationSize*$e)*ke,Xe)}else{if(re.isInstancedBufferAttribute){for(let Te=0;Te<j.locationSize;Te++)p(j.location+Te,re.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Te=0;Te<j.locationSize;Te++)m(j.location+Te);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Te=0;Te<j.locationSize;Te++)w(j.location+Te,ze/j.locationSize,Ee,oe,ze*ke,ze/j.locationSize*Te*ke,Xe)}}else if($!==void 0){let oe=$[le];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(j.location,oe);break;case 3:n.vertexAttrib3fv(j.location,oe);break;case 4:n.vertexAttrib4fv(j.location,oe);break;default:n.vertexAttrib1fv(j.location,oe)}}}}y()}function A(){k();for(let U in i){let z=i[U];for(let X in z){let D=z[X];for(let q in D){let Z=D[q];for(let $ in Z)u(Z[$].object),delete Z[$];delete D[q]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;let z=i[U.id];for(let X in z){let D=z[X];for(let q in D){let Z=D[q];for(let $ in Z)u(Z[$].object),delete Z[$];delete D[q]}}delete i[U.id]}function _(U){for(let z in i){let X=i[z];for(let D in X){let q=X[D];if(q[U.id]===void 0)continue;let Z=q[U.id];for(let $ in Z)u(Z[$].object),delete Z[$];delete q[U.id]}}}function E(U){for(let z in i){let X=i[z],D=U.isInstancedMesh===!0?U.id:0,q=X[D];if(q!==void 0){for(let Z in q){let $=q[Z];for(let le in $)u($[le].object),delete $[le];delete q[Z]}delete X[D],Object.keys(X).length===0&&delete i[z]}}}function k(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function GR(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function VR(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Pi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ii&&_!==hi&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:T}}function WR(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ci,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,w=y*4,b=p.clippingState||null;l.value=b,b=u(x,d,w,f);for(let A=0;A!==w;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,x){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=f;w!==v;++w,b+=4)o.copy(h[w]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Jc=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Cc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ja(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:Fo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:No});r.uniforms.tEquirect.value=t;let o=new Ne(s,r),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=dn),new Qa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Sv=256,XR=3,qR=20,qv=256,$v=16,$R=3,YR=new L,KR=new he,rf=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qa(1,10,null),this._boxMesh=new Ne(new ja(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=YR}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(KR));let m=new Qa(i,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ev(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sv,M0(e))}_fromTexture(e,t){e.mapping===Oo||e.mapping===nl?this._setSize(e.image.length===0?Sv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=wv(e,!1,!1),i=Math.log2(e)-XR;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Oo||e.mapping===nl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ev()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jR(),this._integrationMaterial=ZR());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$v);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-$R)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(qv*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=JR());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function wv(n,e,t){return new Jc(n,{minFilter:Ii,generateMipmaps:e,type:di,colorSpace:Rn,depthBuffer:t})}function Qc(n,e,t){return new jt({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Cn,blending:No,depthTest:!1,depthWrite:!1})}function jR(){return Qc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qv}u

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
	`)}function ZR(){return Qc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$v}},`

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
	`)}function JR(){return Qc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qR}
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
	`)}function Ev(){return Qc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tv(){return Qc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function QR(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===md||f===gd)if(e.has(d)){let x=e.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new Jc(x.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===md||f===gd,v=f===Oo||f===nl;if(x||v){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new rf(n)),m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return x&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new rf(n)),m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===md?d.mapping=Oo:f===gd&&(d.mapping=nl),d}function l(d){let f=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function e2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&bo("WebGLRenderer: "+i+" extension not supported."),s}}}function t2(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(x){let v=x.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function h(x){let v=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?Sc:Mc,b=new w(Math.ceil(y/3)*6,1),A=b.array;if(v!==null){let _=v.array;p=v.version;for(let E=0,k=0;E<y;E+=3){let I=_[E+0],U=_[E+1],z=_[E+2];A[k++]=I,A[k++]=U,A[k++]=U,A[k++]=z,A[k++]=z,A[k++]=I}}else{p=m.version;for(let _=0,E=0;_<y;_+=3){let k=_+0,I=_+1,U=_+2;A[E++]=k,A[E++]=I,A[E++]=I,A[E++]=U,A[E++]=U,A[E++]=k}}b.version=p;let T=r.get(x);T&&e.remove(T),r.set(x,b)}function d(x){let v=r.get(x);if(v){let m=x.index;m!==null&&v.version<m.version&&h(x)}else h(x);return r.get(x)}function f(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function n2(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function i2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function s2(n,e,t){let i=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let k=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),x===!0&&(w=2),v===!0&&(w=3);let b=a.attributes.position.count*w,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*A*4*h),_=new vc(T,b,A,h);_.type=hi,_.needsUpdate=!0;let E=w*4;for(let I=0;I<h;I++){let U=m[I],z=p[I],X=y[I],D=b*A*4*I;for(let q=0;q<U.count;q++){let Z=q*E;f===!0&&(s.fromBufferAttribute(U,q),T[D+Z+0]=s.x,T[D+Z+1]=s.y,T[D+Z+2]=s.z,T[D+Z+3]=0),x===!0&&(s.fromBufferAttribute(z,q),T[D+Z+4]=s.x,T[D+Z+5]=s.y,T[D+Z+6]=s.z,T[D+Z+7]=0),v===!0&&(s.fromBufferAttribute(X,q),T[D+Z+8]=s.x,T[D+Z+9]=s.y,T[D+Z+10]=s.z,T[D+Z+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new ne(b,A)},i.set(a,d),a.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function r2(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var o2={[t0]:"LINEAR_TONE_MAPPING",[n0]:"REINHARD_TONE_MAPPING",[i0]:"CINEON_TONE_MAPPING",[s0]:"ACES_FILMIC_TONE_MAPPING",[o0]:"AGX_TONE_MAPPING",[a0]:"NEUTRAL_TONE_MAPPING",[r0]:"CUSTOM_TONE_MAPPING"};function a2(n,e,t,i,s,r){let o=new $n(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Gt;u.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vt([0,2,0,0,2,0],2));let h=new sd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ne(u,h),f=new cs(-1,1,1,-1,0,1),x=null,v=null,m=!1,p,y=null,w=[],b=!1;this.setSize=function(A,T){o.setSize(A,T),a!==null&&a.setSize(A,T),l!==null&&l.setSize(A,T);for(let _=0;_<w.length;_++){let E=w[_];E.setSize&&E.setSize(A,T)}},this.setEffects=function(A){w=A,b=w.length>0&&w[0].isRenderPass===!0;let T=o.width,_=o.height;w.length>0&&a===null&&(a=new $n(T,_,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new $n(T,_,{type:di,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(k=>k.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new $s(T,_),r===!0&&(c.format=er,c.type=Uo)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let k=0;k<w.length;k++){let I=w[k];I.setSize&&I.setSize(T,_),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(A,T){if(m||A.toneMapping===ds&&w.length===0)return!1;if(y=T,T!==null){let _=T.width,E=T.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return b===!1&&A.setRenderTarget(o),p=A.toneMapping,A.toneMapping=ds,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=p,m=!0;let _=o,E=a;for(let k=0;k<w.length;k++){let I=w[k];I.enabled!==!1&&(I.render(A,E,_,T),I.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(x!==A.outputColorSpace||v!==A.toneMapping){x=A.outputColorSpace,v=A.toneMapping,h.defines={},at.getTransfer(x)===yt&&(h.defines.SRGB_TRANSFER="");let k=o2[v];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Yv=new fn,Kv=new $s(1,1),jv=new Ic(1),Zv=new vc,Jv=new Jh,Qv=new Cc,Av=[],Rv=[],Cv=new Float32Array(16),Iv=new Float32Array(9),Pv=new Float32Array(4);function al(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Av[s];if(r===void 0&&(r=new Float32Array(s),Av[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function af(n,e){let t=Rv[e];t===void 0&&(t=new Int32Array(e),Rv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function l2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function c2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function u2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function h2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function d2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Pv.set(i),n.uniformMatrix2fv(this.addr,!1,Pv),mn(t,i)}}function f2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Iv.set(i),n.uniformMatrix3fv(this.addr,!1,Iv),mn(t,i)}}function p2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Cv.set(i),n.uniformMatrix4fv(this.addr,!1,Cv),mn(t,i)}}function m2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function g2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function _2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function y2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function v2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function b2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function M2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function lf(n){return n.version===0&&(n.compareFunction=_0,n.needsUpdate=!0),n}function S2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=lf(Kv):r=Yv,t.setTexture2D(e||r,s)}function w2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jv,s)}function E2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=lf(jv):r=Qv,t.setTextureCube(e||r,s)}function T2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Zv,s)}function A2(n){switch(n){case 5126:return l2;case 35664:return c2;case 35665:return u2;case 35666:return h2;case 35674:return d2;case 35675:return f2;case 35676:return p2;case 5124:case 35670:return m2;case 35667:case 35671:return g2;case 35668:case 35672:return x2;case 35669:case 35673:return _2;case 5125:return y2;case 36294:return v2;case 36295:return b2;case 36296:return M2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return w2;case 35680:case 36300:case 36308:case 36293:return E2;case 36289:case 36303:case 36311:case 36292:return T2}}function R2(n,e){n.uniform1fv(this.addr,e)}function C2(n,e){let t=al(e,this.size,2);n.uniform2fv(this.addr,t)}function I2(n,e){let t=al(e,this.size,3);n.uniform3fv(this.addr,t)}function P2(n,e){let t=al(e,this.size,4);n.uniform4fv(this.addr,t)}function L2(n,e){let t=al(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function N2(n,e){let t=al(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function D2(n,e){let t=al(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function O2(n,e){n.uniform1iv(this.addr,e)}function k2(n,e){n.uniform2iv(this.addr,e)}function U2(n,e){n.uniform3iv(this.addr,e)}function F2(n,e){n.uniform4iv(this.addr,e)}function B2(n,e){n.uniform1uiv(this.addr,e)}function z2(n,e){n.uniform2uiv(this.addr,e)}function H2(n,e){n.uniform3uiv(this.addr,e)}function G2(n,e){n.uniform4uiv(this.addr,e)}function V2(n,e,t){let i=this.cache,s=e.length,r=af(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=lf(Kv):o=Yv;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function W2(n,e,t){let i=this.cache,s=e.length,r=af(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jv,r[o])}function X2(n,e,t){let i=this.cache,s=e.length,r=af(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=lf(jv):o=Qv;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function q2(n,e,t){let i=this.cache,s=e.length,r=af(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zv,r[o])}function $2(n){switch(n){case 5126:return R2;case 35664:return C2;case 35665:return I2;case 35666:return P2;case 35674:return L2;case 35675:return N2;case 35676:return D2;case 5124:case 35670:return O2;case 35667:case 35671:return k2;case 35668:case 35672:return U2;case 35669:case 35673:return F2;case 5125:return B2;case 36294:return z2;case 36295:return H2;case 36296:return G2;case 35678:case 36198:case 36298:case 36306:case 35682:return V2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return q2}}var P0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=A2(t.type)}},L0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$2(t.type)}},N0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},C0=/(\w+)(\])?(\[|\.)?/g;function Lv(n,e){n.seq.push(e),n.map[e.id]=e}function Y2(n,e,t){let i=n.name,s=i.length;for(C0.lastIndex=0;;){let r=C0.exec(i),o=C0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lv(t,c===void 0?new P0(a,n,e):new L0(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new N0(a),Lv(t,h)),t=h}}}var ol=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Y2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Nv(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var K2=37297,j2=0;function Z2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Dv=new Ze;function J2(n){at._getMatrix(Dv,at.workingColorSpace,n);let e=`mat3( ${Dv.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case _c:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ov(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Z2(n.getShaderSource(e),a)}else return r}function Q2(n,e){let t=J2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eC={[t0]:"Linear",[n0]:"Reinhard",[i0]:"Cineon",[s0]:"ACESFilmic",[o0]:"AgX",[a0]:"Neutral",[r0]:"Custom"};function tC(n,e){let t=eC[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sf=new L;function nC(){at.getLuminanceCoefficients(sf);let n=sf.x.toFixed(4),e=sf.y.toFixed(4),t=sf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iC(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zc).join(`
`)}function sC(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rC(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Zc(n){return n!==""}function kv(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var oC=/^[ \t]*#include +<([\w\d./]+)>/gm;function D0(n){return n.replace(oC,aC)}function aC(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return D0(t)}var lC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fv(n){return n.replace(lC,cC)}function cC(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var uC={[Hc]:"SHADOWMAP_TYPE_PCF",[el]:"SHADOWMAP_TYPE_VSM"};function hC(n){return uC[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dC={[nl]:"ENVMAP_MODE_REFRACTION"};function fC(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dC[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pC={[e0]:"ENVMAP_BLENDING_MULTIPLY",[nv]:"ENVMAP_BLENDING_MIX",[iv]:"ENVMAP_BLENDING_ADD"};function mC(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pC[n.combine]||"ENVMAP_BLENDING_NONE"}function gC(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=hC(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=fC(t),h=mC(t),d=iC(t),f=sC(r),x=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Zc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Zc).join(`
`),m.length>0&&(m+=`
`)):(v=[Bv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zc).join(`
`),m=[Bv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?ot.tonemapping_pars_fragment:"",t.toneMapping!==ds?tC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Q2("linearToOutputTexel",t.outputColorSpace),nC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zc).join(`
`)),o=D0(o),o=kv(o,t),o=Uv(o,t),a=D0(a),a=kv(a,t),a=Uv(a,t),o=Fv(o),a=Fv(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===v0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===v0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+v+o,w=p+m+a,b=Nv(s,s.VERTEX_SHADER,y),A=Nv(s,s.FRAGMENT_SHADER,w);s.attachShader(x,b),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(b)||"",X=s.getShaderInfoLog(A)||"",D=U.trim(),q=z.trim(),Z=X.trim(),$=!0,le=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,A);else{let j=Ov(s,b,"vertex"),re=Ov(s,A,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+j+`
`+re)}else D!==""?Ge("WebGLProgram: Program Info Log:",D):(q===""||Z==="")&&(le=!1);le&&(I.diagnostics={runnable:$,programLog:D,vertexShader:{log:q,prefix:v},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(b),s.deleteShader(A),_=new ol(s,x),E=rC(s,x)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(x,K2)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=A,this}var xC=0,O0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new k0(e),t.set(e,i)),i}},k0=class{constructor(e){this.id=xC++,this.code=e,this.usedTimes=0}};function _C(n){return n===Ur||n===qc||n===$c}function yC(n,e,t,i,s,r){let o=new Va,a=new O0,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,E,k,I,U,z){let X=I.fog,D=U.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=e.get(_.envMap||q,Z),le=d[_.type],j=i.precision;_.precision!==null&&(j=i.getMaxPrecision(_.precision),j!==_.precision&&Ge("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let re=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,oe=re!==void 0?re.length:0,ze=0;D.morphAttributes.position!==void 0&&(ze=1),D.morphAttributes.normal!==void 0&&(ze=2),D.morphAttributes.color!==void 0&&(ze=3);let et,ee,Ee,ke;if(le){let Me=ms[le];et=Me.vertexShader,ee=Me.fragmentShader}else{et=_.vertexShader,ee=_.fragmentShader;let Me=a.getVertexShaderStage(_),Mt=a.getFragmentShaderStage(_);a.update(_,Me,Mt),Ee=Me.id,ke=Mt.id}let Xe=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),nt=U.isInstancedMesh===!0,rn=U.isBatchedMesh===!0,$e=!!_.map,bt=!!_.matcap,Ct=!!$,dt=Ct&&$.isPMREMTexture===!0,En=!!_.aoMap,un=!!_.lightMap,Qn=!!_.bumpMap&&_.wireframe===!1,Xt=!!_.normalMap,is=!!_.displacementMap,_n=!!_.emissiveMap,vi=!!_.metalnessMap,bi=!!_.roughnessMap,Mi=_.anisotropy>0,B=_.clearcoat>0,Si=_.diffuseRoughness>0,zt=_.dispersion>0,Ht=_.retroreflectivity>0,be=_.iridescence>0,hn=_.sheen>0,qe=_.transmission>0,Qe=Mi&&!!_.anisotropyMap,C=B&&!!_.clearcoatMap,M=B&&!!_.clearcoatNormalMap,G=B&&!!_.clearcoatRoughnessMap,ae=Si&&!!_.diffuseRoughnessMap,ie=be&&!!_.iridescenceMap,fe=be&&!!_.iridescenceThicknessMap,ye=hn&&!!_.sheenColorMap,J=hn&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ge=!!_.specularColorMap,P=!!_.specularIntensityMap,te=qe&&!!_.transmissionMap,K=qe&&!!_.thicknessMap,xe=!!_.gradientMap,de=!!_.alphaMap,pe=_.alphaTest>0,Ve=!!_.alphaHash,rt=!!_.extensions,ue=ds;_.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(ue=n.toneMapping);let We=dt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,st={shaderID:le,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:ee,defines:_.defines,customVertexShaderID:Ee,customFragmentShaderID:ke,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:rn,batchingColor:rn&&U._colorsTexture!==null,instancing:nt,instancingColor:nt&&U.instanceColor!==null,instancingMorph:nt&&U.morphTexture!==null,outputColorSpace:Xe===null?n.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:$e,matcap:bt,envMap:Ct,envMapMode:Ct&&$.mapping,envMapPMREM:dt,envMapMaxLod:dt?We.length-1:null,envMapSize:dt?We[0].width:null,aoMap:En,lightMap:un,bumpMap:Qn,normalMap:Xt,displacementMap:is,emissiveMap:_n,normalMapObjectSpace:Xt&&_.normalMapType===av,normalMapTangentSpace:Xt&&_.normalMapType===Kc,packedNormalMap:Xt&&_.normalMapType===Kc&&_C(_.normalMap.format),metalnessMap:vi,roughnessMap:bi,anisotropy:Mi,anisotropyMap:Qe,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:Si,diffuseRoughnessMap:ae,dispersion:zt,retroreflection:Ht,iridescence:be,iridescenceMap:ie,iridescenceThicknessMap:fe,sheen:hn,sheenColorMap:ye,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ge,specularIntensityMap:P,transmission:qe,transmissionMap:te,thicknessMap:K,gradientMap:xe,opaque:_.transparent===!1&&_.blending===tl&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:pe,alphaHash:Ve,combine:_.combine,mapUv:$e&&f(_.map.channel),aoMapUv:En&&f(_.aoMap.channel),lightMapUv:un&&f(_.lightMap.channel),bumpMapUv:Qn&&f(_.bumpMap.channel),normalMapUv:Xt&&f(_.normalMap.channel),displacementMapUv:is&&f(_.displacementMap.channel),emissiveMapUv:_n&&f(_.emissiveMap.channel),metalnessMapUv:vi&&f(_.metalnessMap.channel),roughnessMapUv:bi&&f(_.roughnessMap.channel),anisotropyMapUv:Qe&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:ge&&f(_.specularColorMap.channel),specularIntensityMapUv:P&&f(_.specularIntensityMap.channel),transmissionMapUv:te&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:de&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Xt||Mi),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&($e||de),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Te,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ze,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:$e&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:_n&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ci,flipSided:_.side===Cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||rn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function v(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let k in _.defines)E.push(k),E.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(m(E,_),p(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function p(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let E=d[_.type],k;if(E){let I=ms[E];k=vv.clone(I.uniforms)}else k=_.uniforms;return k}function w(_,E){let k=u.get(E);return k!==void 0?++k.usedTimes:(k=new gC(n,E,_,s),c.push(k),u.set(E,k)),k}function b(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function T(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:T}}function vC(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function bC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function zv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hv(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,x,v,m,p){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=x,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=p),e++,y}function l(d,f,x,v,m,p,y){y.reversedDepth===!0&&(m=-m);let w=a(d,f,x,v,m,p);x.transmission>0?i.push(w):x.transparent===!0?s.push(w):t.push(w)}function c(d,f,x,v,m,p){let y=a(d,f,x,v,m,p);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||bC),i.length>1&&i.sort(f||zv),s.length>1&&s.sort(f||zv)}function h(){for(let d=e,f=n.length;d<f;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function MC(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Hv,n.set(i,[o])):s>=r.length?(o=new Hv,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function SC(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new he};break;case"SpotLight":t={position:new L,direction:new L,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function wC(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var EC=0;function TC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function AC(n){let e=new SC,t=wC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new Ke,o=new Ke;function a(c){let u=0,h=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let f=0,x=0,v=0,m=0,p=0,y=0,w=0,b=0,A=0,T=0,_=0,E=0,k=0,I=0;c.sort(TC);for(let z=0,X=c.length;z<X;z++){let D=c[z],q=D.color,Z=D.intensity,$=D.distance,le=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ur?le=D.shadow.map.texture:le=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=q.r*Z,h+=q.g*Z,d+=q.b*Z;else if(D.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(D.sh.coefficients[j],Z);I++}else if(D.isSunLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let re=D.shadow,oe=t.get(D);oe.shadowIntensity=re.intensity,oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[x]=oe,i.sunShadowMap[x]=le;let ze=re.getViewportCount();for(let et=0;et<ze;et++)i.sunShadowMatrix[v+et]=re.getMatrix(et),i.sunShadowCascade[v+et]=re._cascadeData[et];v+=ze,x++}i.sun[f]=j,f++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let re=D.shadow,oe=t.get(D);oe.shadowIntensity=re.intensity,oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,i.directionalShadow[m]=oe,i.directionalShadowMap[m]=le,i.directionalShadowMatrix[m]=D.shadow.matrix,A++}i.directional[m]=j,m++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(q).multiplyScalar(Z),j.distance=$,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[y]=j;let re=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,re.updateMatrices(D),D.castShadow&&k++),i.spotLightMatrix[y]=re.matrix,D.castShadow){let oe=t.get(D);oe.shadowIntensity=re.intensity,oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,i.spotShadow[y]=oe,i.spotShadowMap[y]=le,_++}y++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(q).multiplyScalar(Z),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=j,w++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let re=D.shadow,oe=t.get(D);oe.shadowIntensity=re.intensity,oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,oe.shadowCameraNear=re.camera.near,oe.shadowCameraFar=re.camera.far,i.pointShadow[p]=oe,i.pointShadowMap[p]=le,i.pointShadowMatrix[p]=D.shadow.matrix,T++}i.point[p]=j,p++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(Z),j.groundColor.copy(D.groundColor).multiplyScalar(Z),i.hemi[b]=j,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let U=i.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==y||U.rectAreaLength!==w||U.hemiLength!==b||U.numSunShadows!==x||U.numDirectionalShadows!==A||U.numPointShadows!==T||U.numSpotShadows!==_||U.numSpotMaps!==E||U.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=p,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-k,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=I,U.sunLength=f,U.directionalLength=m,U.pointLength=p,U.spotLength=y,U.rectAreaLength=w,U.hemiLength=b,U.numSunShadows=x,U.numDirectionalShadows=A,U.numPointShadows=T,U.numSpotShadows=_,U.numSpotMaps=E,U.numLightProbes=I,i.version=EC++)}function l(c,u){let h=0,d=0,f=0,x=0,v=0,m=0,p=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let b=c[y];if(b.isSunLight){let A=i.sun[h];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),h++}else if(b.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(b.isSpotLight){let A=i.spot[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),x++}else if(b.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function Gv(n){let e=new AC(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function RC(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Gv(n),e.set(s,[a])):r>=o.length?(a=new Gv(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var CC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IC=`uniform sampler2D shadow_pass;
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
}`,PC=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],LC=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Vv=new Ke,jc=new L,I0=new L;function NC(n,e,t){let i=new Or,s=new ne,r=new ne,o=new St,a=new rd,l=new od,c={},u=t.maxTextureSize,h={[us]:Cn,[Cn]:us,[Ci]:Ci},d=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:CC,fragmentShader:IC}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Gt;x.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let p=this.type;this.render=function(T,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Uy&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hc);let k=n.getRenderTarget(),I=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),z=n.state;z.setBlending(No),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let X=p!==this.type;X&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(q=>q.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,q=T.length;D<q;D++){let Z=T[D],$=Z.shadow;if($===void 0){Ge("WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let le=$.getFrameExtents();s.multiply(le),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,$.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=j,$.map===null||X===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===el){if(Z.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new $n(s.x,s.y,{format:Ur,type:di,minFilter:dn,magFilter:dn,generateMipmaps:!1}),$.map.texture.name=Z.name+".shadowMap",$.map.depthTexture=new $s(s.x,s.y,hi),$.map.depthTexture.name=Z.name+".shadowMapDepth",$.map.depthTexture.format=Ws,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=mt,$.map.depthTexture.magFilter=mt}else Z.isPointLight?($.map=new Jc(s.x),$.map.depthTexture=new Ic(s.x,Xi)):($.map=new $n(s.x,s.y),$.map.depthTexture=new $s(s.x,s.y,Xi)),$.map.depthTexture.name=Z.name+".shadowMap",$.map.depthTexture.format=Ws,this.type===Hc?($.map.depthTexture.compareFunction=j?x0:g0,$.map.depthTexture.minFilter=dn,$.map.depthTexture.magFilter=dn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=mt,$.map.depthTexture.magFilter=mt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let re=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Z.isPointLight!==!0&&$.updateMatrices(Z,E);let oe=($.camera.layers.mask&4294967294)!==0?$.camera.layers:E.layers;for(let ze=0;ze<re;ze++){let et=$.getCamera(ze);if(Z.isPointLight){let ee=$.camera,Ee=$.matrix,ke=Z.distance||ee.far;ke!==ee.far&&(ee.far=ke,ee.updateProjectionMatrix()),jc.setFromMatrixPosition(Z.matrixWorld),ee.position.copy(jc),I0.copy(ee.position),I0.add(PC[ze]),ee.up.copy(LC[ze]),ee.lookAt(I0),ee.updateMatrixWorld(),Ee.makeTranslation(-jc.x,-jc.y,-jc.z),Vv.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Vv,ee.coordinateSystem,ee.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,ze),n.clear();else{ze===0&&(n.setRenderTarget($.map),n.clear());let ee=$.getViewport(ze);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),z.viewport(o)}i=$.getFrustum(ze),b(_,E,et,Z,oe,this.type)}$.isPointLightShadow!==!0&&this.type===el&&y($,E),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(k,I,U)};function y(T,_){let E=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new $n(s.x,s.y,{format:Ur,type:di}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,E,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,E,f,v,null)}function w(T,_,E,k){let I=null,U=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)I=U;else if(I=E.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=I.uuid,X=_.uuid,D=c[z];D===void 0&&(D={},c[z]=D);let q=D[X];q===void 0&&(q=I.clone(),D[X]=q,_.addEventListener("dispose",A)),I=q}if(I.visible=_.visible,I.wireframe=_.wireframe,k===el?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:h[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=n.properties.get(I);z.light=E}return I}function b(T,_,E,k,I,U){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===el)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let D=e.update(T),q=T.material;if(Array.isArray(q)){let Z=D.groups;for(let $=0,le=Z.length;$<le;$++){let j=Z[$],re=q[j.materialIndex];if(re&&re.visible){let oe=w(T,re,k,U);T.onBeforeShadow(n,T,_,E,D,oe,j),n.renderBufferDirect(E,null,D,oe,T,j),T.onAfterShadow(n,T,_,E,D,oe,j)}}}else if(q.visible){let Z=w(T,q,k,U);T.onBeforeShadow(n,T,_,E,D,Z,null),n.renderBufferDirect(E,null,D,Z,T,null),T.onAfterShadow(n,T,_,E,D,Z,null)}}let X=T.children;for(let D=0,q=X.length;D<q;D++)b(X[D],_,E,k,I,U)}function A(T){T.target.removeEventListener("dispose",A);for(let E in c){let k=c[E],I=T.target.uuid;I in k&&(k[I].dispose(),delete k[I])}}}function DC(n,e){function t(){let P=!1,te=new St,K=null,xe=new St(0,0,0,0);return{setMask:function(de){K!==de&&!P&&(n.colorMask(de,de,de,de),K=de)},setLocked:function(de){P=de},setClear:function(de,pe,Ve,rt,ue){ue===!0&&(de*=rt,pe*=rt,Ve*=rt),te.set(de,pe,Ve,rt),xe.equals(te)===!1&&(n.clearColor(de,pe,Ve,rt),xe.copy(te))},reset:function(){P=!1,K=null,xe.set(-1,0,0,0)}}}function i(){let P=!1,te=!1,K=null,xe=null,de=null;return{setReversed:function(pe){if(te!==pe){let Ve=e.get("EXT_clip_control");pe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),te=pe;let rt=de;de=null,this.setClear(rt)}},getReversed:function(){return te},setTest:function(pe){pe?Te(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(pe){K!==pe&&!P&&(n.depthMask(pe),K=pe)},setFunc:function(pe){if(te&&(pe=xv[pe]),xe!==pe){switch(pe){case Vh:n.depthFunc(n.NEVER);break;case Wh:n.depthFunc(n.ALWAYS);break;case Xh:n.depthFunc(n.LESS);break;case Ua:n.depthFunc(n.LEQUAL);break;case qh:n.depthFunc(n.EQUAL);break;case $h:n.depthFunc(n.GEQUAL);break;case Yh:n.depthFunc(n.GREATER);break;case Kh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=pe}},setLocked:function(pe){P=pe},setClear:function(pe){de!==pe&&(de=pe,te&&(pe=1-pe),n.clearDepth(pe))},reset:function(){P=!1,K=null,xe=null,de=null,te=!1}}}function s(){let P=!1,te=null,K=null,xe=null,de=null,pe=null,Ve=null,rt=null,ue=null;return{setTest:function(We){P||(We?Te(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(We){te!==We&&!P&&(n.stencilMask(We),te=We)},setFunc:function(We,st,Me){(K!==We||xe!==st||de!==Me)&&(n.stencilFunc(We,st,Me),K=We,xe=st,de=Me)},setOp:function(We,st,Me){(pe!==We||Ve!==st||rt!==Me)&&(n.stencilOp(We,st,Me),pe=We,Ve=st,rt=Me)},setLocked:function(We){P=We},setClear:function(We){ue!==We&&(n.clearStencil(We),ue=We)},reset:function(){P=!1,te=null,K=null,xe=null,de=null,pe=null,Ve=null,rt=null,ue=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],v=null,m=!1,p=null,y=null,w=null,b=null,A=null,T=null,_=null,E=new he(0,0,0),k=0,I=!1,U=null,z=null,X=null,D=null,q=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,le=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=le>=1):j.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=le>=2);let re=null,oe={},ze=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),ee=new St().fromArray(ze),Ee=new St().fromArray(et);function ke(P,te,K,xe){let de=new Uint8Array(4),pe=n.createTexture();n.bindTexture(P,pe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<K;Ve++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(te+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return pe}let Xe={};Xe[n.TEXTURE_2D]=ke(n.TEXTURE_2D,n.TEXTURE_2D,1),Xe[n.TEXTURE_CUBE_MAP]=ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[n.TEXTURE_2D_ARRAY]=ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xe[n.TEXTURE_3D]=ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Te(n.DEPTH_TEST),o.setFunc(Ua),Qn(!1),Xt(Ym),Te(n.CULL_FACE),En(No);function Te(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function nt(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function rn(P,te){return d[P]!==te?(n.bindFramebuffer(P,te),d[P]=te,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function $e(P,te){let K=x,xe=!1;if(P){K=f.get(te),K===void 0&&(K=[],f.set(te,K));let de=P.textures;if(K.length!==de.length||K[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Ve=de.length;pe<Ve;pe++)K[pe]=n.COLOR_ATTACHMENT0+pe;K.length=de.length,xe=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,xe=!0);xe&&n.drawBuffers(K)}function bt(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let Ct={[Do]:n.FUNC_ADD,[By]:n.FUNC_SUBTRACT,[zy]:n.FUNC_REVERSE_SUBTRACT};Ct[Hy]=n.MIN,Ct[Gy]=n.MAX;let dt={[Vy]:n.ZERO,[Wy]:n.ONE,[Xy]:n.SRC_COLOR,[Jm]:n.SRC_ALPHA,[Zy]:n.SRC_ALPHA_SATURATE,[Ky]:n.DST_COLOR,[$y]:n.DST_ALPHA,[qy]:n.ONE_MINUS_SRC_COLOR,[Qm]:n.ONE_MINUS_SRC_ALPHA,[jy]:n.ONE_MINUS_DST_COLOR,[Yy]:n.ONE_MINUS_DST_ALPHA,[Jy]:n.CONSTANT_COLOR,[Qy]:n.ONE_MINUS_CONSTANT_COLOR,[ev]:n.CONSTANT_ALPHA,[tv]:n.ONE_MINUS_CONSTANT_ALPHA};function En(P,te,K,xe,de,pe,Ve,rt,ue,We){if(P===No){m===!0&&(nt(n.BLEND),m=!1);return}if(m===!1&&(Te(n.BLEND),m=!0),P!==Fy){if(P!==p||We!==I){if((y!==Do||A!==Do)&&(n.blendEquation(n.FUNC_ADD),y=Do,A=Do),We)switch(P){case tl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hs:n.blendFunc(n.ONE,n.ONE);break;case jm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",P);break}else switch(P){case tl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jm:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zm:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",P);break}w=null,b=null,T=null,_=null,E.set(0,0,0),k=0,p=P,I=We}return}de=de||te,pe=pe||K,Ve=Ve||xe,(te!==y||de!==A)&&(n.blendEquationSeparate(Ct[te],Ct[de]),y=te,A=de),(K!==w||xe!==b||pe!==T||Ve!==_)&&(n.blendFuncSeparate(dt[K],dt[xe],dt[pe],dt[Ve]),w=K,b=xe,T=pe,_=Ve),(rt.equals(E)===!1||ue!==k)&&(n.blendColor(rt.r,rt.g,rt.b,ue),E.copy(rt),k=ue),p=P,I=!1}function un(P,te){P.side===Ci?nt(n.CULL_FACE):Te(n.CULL_FACE);let K=P.side===Cn;te&&(K=!K),Qn(K),P.blending===tl&&P.transparent===!1?En(No):En(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let xe=P.stencilWrite;a.setTest(xe),xe&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_n(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qn(P){U!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),U=P)}function Xt(P){P!==Oy?(Te(n.CULL_FACE),P!==z&&(P===Ym?n.cullFace(n.BACK):P===ky?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),z=P}function is(P){P!==X&&($&&n.lineWidth(P),X=P)}function _n(P,te,K){P?(Te(n.POLYGON_OFFSET_FILL),(D!==te||q!==K)&&(D=te,q=K,o.getReversed()&&(te=-te,K=-K),n.polygonOffset(te,K))):nt(n.POLYGON_OFFSET_FILL)}function vi(P){P?Te(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function bi(P){P===void 0&&(P=n.TEXTURE0+Z-1),re!==P&&(n.activeTexture(P),re=P)}function Mi(P,te,K){K===void 0&&(re===null?K=n.TEXTURE0+Z-1:K=re);let xe=oe[K];xe===void 0&&(xe={type:void 0,texture:void 0},oe[K]=xe),(xe.type!==P||xe.texture!==te)&&(re!==K&&(n.activeTexture(K),re=K),n.bindTexture(P,te||Xe[P]),xe.type=P,xe.texture=te)}function B(){let P=oe[re];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Si(){try{n.compressedTexImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function zt(){try{n.compressedTexImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Ht(){try{n.texSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function be(){try{n.texSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function hn(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Qe(){try{n.texStorage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function C(){try{n.texStorage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function M(){try{n.texImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function G(){try{n.texImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function ae(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function ie(P,te){h[P]!==te&&(n.pixelStorei(P,te),h[P]=te)}function fe(P){ee.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),ee.copy(P))}function ye(P){Ee.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Ee.copy(P))}function J(P,te){let K=c.get(te);K===void 0&&(K=new WeakMap,c.set(te,K));let xe=K.get(P);xe===void 0&&(xe=n.getUniformBlockIndex(te,P.name),n.uniformBlockBinding(te,xe,xe),K.set(P,xe))}function Q(P,te,K){let de=c.get(te).get(P);l[de]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,K),l[de]=K)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},re=null,oe={},d={},l={},f=new WeakMap,x=[],v=null,m=!1,p=null,y=null,w=null,b=null,A=null,T=null,_=null,E=new he(0,0,0),k=0,I=!1,U=null,z=null,X=null,D=null,q=null,ee.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Te,disable:nt,bindFramebuffer:rn,drawBuffers:$e,useProgram:bt,setBlending:En,setMaterial:un,setFlipSided:Qn,setCullFace:Xt,setLineWidth:is,setPolygonOffset:_n,setScissorTest:vi,activeTexture:bi,bindTexture:Mi,unbindTexture:B,compressedTexImage2D:Si,compressedTexImage3D:zt,texImage2D:M,texImage3D:G,pixelStorei:ie,getParameter:ae,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Qe,texStorage3D:C,texSubImage2D:Ht,texSubImage3D:be,compressedTexSubImage2D:hn,compressedTexSubImage3D:qe,scissor:fe,viewport:ye,reset:ge}}function OC(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,v=new FinalizationRegistry(C=>x.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return m?new OffscreenCanvas(C,M):za("canvas")}function y(C,M,G){let ae=1,ie=Qe(C);if((ie.width>G||ie.height>G)&&(ae=G/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let fe=Math.floor(ae*ie.width),ye=Math.floor(ae*ie.height);d===void 0&&(d=p(fe,ye));let J=M?p(fe,ye):d;return J.width=fe,J.height=ye,J.getContext("2d").drawImage(C,0,0,fe,ye),Ge("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+fe+"x"+ye+")."),J}else return"data"in C&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function w(C){return C.generateMipmaps}function b(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,M,G,ae,ie,fe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye;ae&&(ye=e.get("EXT_texture_norm16"),ye||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&ye&&(J=ye.R16_EXT),G===n.SHORT&&ye&&(J=ye.R16_SNORM_EXT)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),M===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&ye&&(J=ye.RG16_EXT),G===n.SHORT&&ye&&(J=ye.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_SHORT&&ye&&(J=ye.RGB16_EXT),G===n.SHORT&&ye&&(J=ye.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let Q=fe?_c:at.getTransfer(ie);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=Q===yt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ye&&(J=ye.RGBA16_EXT),G===n.SHORT&&ye&&(J=ye.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(C,M){let G;return C?M===null||M===Xi||M===Uo?G=n.DEPTH24_STENCIL8:M===hi?G=n.DEPTH32F_STENCIL8:M===sl&&(G=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Xi||M===Uo?G=n.DEPTH_COMPONENT24:M===hi?G=n.DEPTH_COMPONENT32F:M===sl&&(G=n.DEPTH_COMPONENT16),G}function E(C,M){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==mt&&C.minFilter!==dn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function k(C){let M=new WeakRef(C);i.get(C).__ref=M,x.add(M),v.register(C,M,M)}function I(C){let M=i.get(C).__ref;M!==void 0&&(x.delete(M),v.unregister(M))}function U(C){X(C.target)}function z(C){D(C.target)}function X(C){C.removeEventListener("dispose",U),I(C),Z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function D(C){C.removeEventListener("dispose",z),I(C),le(C)}function q(){for(let C of x){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):X(M))}x.clear(),h.clear()}function Z(C){let M=i.get(C);if(M.__webglInit===void 0)return;let G=C.source,ae=f.get(G);if(ae){let ie=ae[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&$(C),Object.keys(ae).length===0&&f.delete(G)}i.remove(C)}function $(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let G=C.source,ae=f.get(G);delete ae[M.__cacheKey],o.memory.textures--}function le(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&X(G),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let fe=0;fe<M.__webglFramebuffer[ie].length;fe++)n.deleteFramebuffer(M.__webglFramebuffer[ie][fe]);else n.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[ie]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ae=C.textures;for(let ie=0,fe=ae.length;ie<fe;ie++){let ye=i.get(ae[ie]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(ae[ie])}i.remove(C)}let j=0;function re(){j=0}function oe(){return j}function ze(C){j=C}function et(){let C=j;return C>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function ee(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Ee(C,M){let G=i.get(C);if(C.isVideoTexture&&hn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ae=C.image;if(ae===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{un(G,C,M);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function ke(C,M){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){un(G,C,M);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function Xe(C,M){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){un(G,C,M);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function Te(C,M){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Qn(G,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let nt={[Pr]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[Fa]:n.MIRRORED_REPEAT},rn={[mt]:n.NEAREST,[xd]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[il]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},$e={[cv]:n.NEVER,[_0]:n.ALWAYS,[uv]:n.LESS,[g0]:n.LEQUAL,[hv]:n.EQUAL,[x0]:n.GEQUAL,[dv]:n.GREATER,[fv]:n.NOTEQUAL};function bt(C,M){if(M.type===hi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===dn||M.magFilter===il||M.magFilter===ko||M.magFilter===Ii||M.minFilter===dn||M.minFilter===il||M.minFilter===ko||M.minFilter===Ii)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,nt[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,nt[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,nt[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,rn[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,rn[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,$e[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mt||M.minFilter!==ko&&M.minFilter!==Ii||M.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ct(C,M){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",U),k(M));let ae=M.source,ie=f.get(ae);ie===void 0&&(ie={},f.set(ae,ie));let fe=ee(M);if(fe!==C.__cacheKey){ie[fe]===void 0&&(ie[fe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[fe].usedTimes++;let ye=ie[C.__cacheKey];ye!==void 0&&(ie[C.__cacheKey].usedTimes--,ye.usedTimes===0&&$(M)),C.__cacheKey=fe,C.__webglTexture=ie[fe].texture}return G}function dt(C,M,G){return Math.floor(Math.floor(C/G)/M)}function En(C,M,G,ae){let fe=C.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,ae,M.data);else{fe.sort((P,te)=>P.start-te.start);let ye=0;for(let P=1;P<fe.length;P++){let te=fe[ye],K=fe[P],xe=te.start+te.count,de=dt(K.start,M.width,4),pe=dt(te.start,M.width,4);K.start<=xe+1&&de===pe&&dt(K.start+K.count-1,M.width,4)===de?te.count=Math.max(te.count,K.start+K.count-te.start):(++ye,fe[ye]=K)}fe.length=ye+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let P=0,te=fe.length;P<te;P++){let K=fe[P],xe=Math.floor(K.start/4),de=Math.ceil(K.count/4),pe=xe%M.width,Ve=Math.floor(xe/M.width),rt=de,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(n.TEXTURE_2D,0,pe,Ve,rt,ue,G,ae,M.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function un(C,M,G){let ae=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ae=n.TEXTURE_3D);let ie=Ct(C,M),fe=M.source;t.bindTexture(ae,C.__webglTexture,n.TEXTURE0+G);let ye=i.get(fe);if(fe.version!==ye.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ue=at.getPrimaries(at.workingColorSpace),We=M.colorSpace===tr?null:at.getPrimaries(M.colorSpace),st=M.colorSpace===tr||ue===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=y(M.image,!1,s.maxTextureSize);Q=qe(M,Q);let ge=r.convert(M.format,M.colorSpace),P=r.convert(M.type),te=T(M.internalFormat,ge,P,M.normalized,M.colorSpace,M.isVideoTexture);bt(ae,M);let K,xe=M.mipmaps,de=M.isVideoTexture!==!0,pe=ye.__version===void 0||ie===!0,Ve=fe.dataReady,rt=E(M,Q);if(M.isDepthTexture)te=_(M.format===er,M.type),pe&&(de?t.texStorage2D(n.TEXTURE_2D,1,te,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,te,Q.width,Q.height,0,ge,P,null));else if(M.isDataTexture)if(xe.length>0){de&&pe&&t.texStorage2D(n.TEXTURE_2D,rt,te,xe[0].width,xe[0].height);for(let ue=0,We=xe.length;ue<We;ue++)K=xe[ue],de?Ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,ge,P,K.data):t.texImage2D(n.TEXTURE_2D,ue,te,K.width,K.height,0,ge,P,K.data);M.generateMipmaps=!1}else de?(pe&&t.texStorage2D(n.TEXTURE_2D,rt,te,Q.width,Q.height),Ve&&En(M,Q,ge,P)):t.texImage2D(n.TEXTURE_2D,0,te,Q.width,Q.height,0,ge,P,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){de&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,te,xe[0].width,xe[0].height,Q.depth);for(let ue=0,We=xe.length;ue<We;ue++)if(K=xe[ue],M.format!==Pi)if(ge!==null)if(de){if(Ve)if(M.layerUpdates.size>0){let st=R0(K.width,K.height,M.format,M.type);for(let Me of M.layerUpdates){let Mt=K.data.subarray(Me*st/K.data.BYTES_PER_ELEMENT,(Me+1)*st/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Me,K.width,K.height,1,ge,Mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,Q.depth,ge,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,te,K.width,K.height,Q.depth,0,K.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,Q.depth,ge,P,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,te,K.width,K.height,Q.depth,0,ge,P,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{de&&pe&&t.texStorage2D(n.TEXTURE_2D,rt,te,xe[0].width,xe[0].height);for(let ue=0,We=xe.length;ue<We;ue++)K=xe[ue],M.format!==Pi?ge!==null?de?Ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,ge,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,te,K.width,K.height,0,K.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,ge,P,K.data):t.texImage2D(n.TEXTURE_2D,ue,te,K.width,K.height,0,ge,P,K.data)}else if(M.isDataArrayTexture)if(de){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,te,Q.width,Q.height,Q.depth),Ve)if(M.layerUpdates.size>0){let ue=R0(Q.width,Q.height,M.format,M.type);for(let We of M.layerUpdates){let st=Q.data.subarray(We*ue/Q.data.BYTES_PER_ELEMENT,(We+1)*ue/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,Q.width,Q.height,1,ge,P,st)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,P,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,Q.width,Q.height,Q.depth,0,ge,P,Q.data);else if(M.isData3DTexture)de?(pe&&t.texStorage3D(n.TEXTURE_3D,rt,te,Q.width,Q.height,Q.depth),Ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,P,Q.data)):t.texImage3D(n.TEXTURE_3D,0,te,Q.width,Q.height,Q.depth,0,ge,P,Q.data);else if(M.isFramebufferTexture){if(pe)if(de)t.texStorage2D(n.TEXTURE_2D,rt,te,Q.width,Q.height);else{let ue=Q.width,We=Q.height;for(let st=0;st<rt;st++)t.texImage2D(n.TEXTURE_2D,st,te,ue,We,0,ge,P,null),ue>>=1,We>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),Q.parentNode!==ue){ue.appendChild(Q),h.add(M),ue.onpaint=We=>{let st=We.changedElements;for(let Me of h)st.includes(Me.image)&&(Me.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let st=n.RGBA,Me=n.RGBA,Mt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,st,Me,Mt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(de&&pe){let ue=Qe(xe[0]);t.texStorage2D(n.TEXTURE_2D,rt,te,ue.width,ue.height)}for(let ue=0,We=xe.length;ue<We;ue++)K=xe[ue],de?Ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ge,P,K):t.texImage2D(n.TEXTURE_2D,ue,te,ge,P,K);M.generateMipmaps=!1}else if(de){if(pe){let ue=Qe(Q);t.texStorage2D(n.TEXTURE_2D,rt,te,ue.width,ue.height)}Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,P,Q)}else t.texImage2D(n.TEXTURE_2D,0,te,ge,P,Q);w(M)&&M.mipmapsAutoUpdate===!0&&b(ae),ye.__version=fe.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Qn(C,M,G){if(M.image.length!==6)return;let ae=Ct(C,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let fe=i.get(ie);if(ie.version!==fe.__version||ae===!0){t.activeTexture(n.TEXTURE0+G);let ye=at.getPrimaries(at.workingColorSpace),J=M.colorSpace===tr?null:at.getPrimaries(M.colorSpace),Q=M.colorSpace===tr||ye===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,te=[];for(let Me=0;Me<6;Me++)!ge&&!P?te[Me]=y(M.image[Me],!0,s.maxCubemapSize):te[Me]=P?M.image[Me].image:M.image[Me],te[Me]=qe(M,te[Me]);let K=te[0],xe=r.convert(M.format,M.colorSpace),de=r.convert(M.type),pe=T(M.internalFormat,xe,de,M.normalized,M.colorSpace),Ve=M.isVideoTexture!==!0,rt=fe.__version===void 0||ae===!0,ue=ie.dataReady,We=E(M,K);bt(n.TEXTURE_CUBE_MAP,M);let st;if(M.isDepthTexture){if(pe=_(M.format===er,M.type),rt)if(Ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,K.width,K.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,K.width,K.height,0,xe,de,null)}else if(ge){Ve&&rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,pe,K.width,K.height);for(let Me=0;Me<6;Me++){st=te[Me].mipmaps;for(let Mt=0;Mt<st.length;Mt++){let yn=st[Mt];M.format!==Pi?xe!==null?Ve?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Mt,0,0,yn.width,yn.height,xe,yn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Mt,pe,yn.width,yn.height,0,yn.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Mt,0,0,yn.width,yn.height,xe,de,yn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Mt,pe,yn.width,yn.height,0,xe,de,yn.data)}}}else{if(st=M.mipmaps,Ve&&rt){st.length>0&&We++;let Me=Qe(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,pe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(P){Ve?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,te[Me].width,te[Me].height,xe,de,te[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,te[Me].width,te[Me].height,0,xe,de,te[Me].data);for(let Mt=0;Mt<st.length;Mt++){let Sr=st[Mt].image[Me].image;Ve?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Mt+1,0,0,Sr.width,Sr.height,xe,de,Sr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Mt+1,pe,Sr.width,Sr.height,0,xe,de,Sr.data)}}else{Ve?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,xe,de,te[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,xe,de,te[Me]);for(let Mt=0;Mt<st.length;Mt++){let yn=st[Mt];Ve?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Mt+1,0,0,xe,de,yn.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Mt+1,pe,xe,de,yn.image[Me])}}}w(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),fe.__version=ie.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Xt(C,M,G,ae,ie,fe){let ye=r.convert(G.format,G.colorSpace),J=r.convert(G.type),Q=T(G.internalFormat,ye,J,G.normalized,G.colorSpace),ge=i.get(M),P=i.get(G);if(P.__renderTarget=M,!ge.__hasExternalTextures){let te=Math.max(1,M.width>>fe),K=Math.max(1,M.height>>fe);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,fe,Q,te,K,M.depth,0,ye,J,null):t.texImage2D(ie,fe,Q,te,K,0,ye,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),be(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ie,P.__webglTexture,0,Ht(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ie,P.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function is(C,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let ae=M.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,fe=_(M.stencilBuffer,ie),ye=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht(M),fe,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht(M),fe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,fe,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,C)}else{let ae=M.textures;for(let ie=0;ie<ae.length;ie++){let fe=ae[ie],ye=r.convert(fe.format,fe.colorSpace),J=r.convert(fe.type),Q=T(fe.internalFormat,ye,J,fe.normalized,fe.colorSpace);be(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht(M),Q,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht(M),Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _n(C,M,G){let ae=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(M.depthTexture);ie.__renderTarget=M;let fe=ae?M.depthTexture.image[0]:M.depthTexture.image;(!ie.__webglTexture||fe.width!==M.width||fe.height!==M.height)&&(fe.width=M.width,fe.height=M.height,M.depthTexture.needsUpdate=!0),ae?Te(M.depthTexture,0):Ee(M.depthTexture,0);let ye=ie.__webglTexture,J=Ht(M),Q=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ge=M.depthTexture.format===er?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ws)be(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,ye,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,ye,0);else if(M.depthTexture.format===er)be(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,ye,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vi(C){let M=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let ae=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ae){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=ae}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let ae=0;ae<6;ae++)_n(M.__webglFramebuffer[ae],C,ae);else C.texture.mipmaps.length>0?_n(M.__webglFramebuffer[0],C,0):_n(M.__webglFramebuffer,C,0);else if(G){M.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ae]),M.__webglDepthbuffer[ae]===void 0)M.__webglDepthbuffer[ae]=n.createRenderbuffer(),is(M.__webglDepthbuffer[ae],C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,fe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),is(M.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bi(C,M,G){let ae=i.get(C);M!==void 0&&Xt(ae.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&vi(C)}function Mi(C){let M=C.texture,G=i.get(C),ae=i.get(M);C.addEventListener("dispose",z),k(C);let ie=C.textures,fe=C.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(ye||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=M.version,o.memory.textures++),fe){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let Q=0;Q<M.mipmaps.length;Q++)G.__webglFramebuffer[J][Q]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ye)for(let J=0,Q=ie.length;J<Q;J++){let ge=i.get(ie[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&be(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<ie.length;J++){let Q=ie[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ge=r.convert(Q.format,Q.colorSpace),P=r.convert(Q.type),te=T(Q.internalFormat,ge,P,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),K=Ht(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,te,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),is(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),bt(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Xt(G.__webglFramebuffer[J][Q],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else Xt(G.__webglFramebuffer[J],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let J=0,Q=ie.length;J<Q;J++){let ge=ie[J],P=i.get(ge),te=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,P.__webglTexture),bt(te,ge),Xt(G.__webglFramebuffer,C,ge,n.COLOR_ATTACHMENT0+J,te,0),w(ge)&&b(te)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ae.__webglTexture),bt(J,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Xt(G.__webglFramebuffer[Q],C,M,n.COLOR_ATTACHMENT0,J,Q);else Xt(G.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,J,0);w(M)?b(J):M.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&vi(C)}function B(C){let M=C.textures;for(let G=0,ae=M.length;G<ae;G++){let ie=M[G];if(w(ie)&&ie.mipmapsAutoUpdate===!0){let fe=A(C),ye=i.get(ie).__webglTexture;t.bindTexture(fe,ye),b(fe),t.unbindTexture()}}}let Si=[];function zt(C){if(C.samples>0){if(be(C)===!1){let M=C.textures,G=C.width,ae=C.height,ie=n.COLOR_BUFFER_BIT,fe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(C),J=M.length>1;if(J)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let P=i.get(M[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,G,ae,0,0,G,ae,ie,n.NEAREST),l===!0&&(Si.length=0,Si.push(n.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Si.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Si))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let P=i.get(M[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ht(C){return Math.min(s.maxSamples,C.samples)}function be(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function hn(C){let M=o.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function qe(C,M){let G=C.colorSpace,ae=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Rn&&G!==tr&&(at.getTransfer(G)===yt?(ae!==Pi||ie!==ii)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",G)),M}function Qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=re,this.getTextureUnits=oe,this.setTextureUnits=ze,this.setTexture2D=Ee,this.setTexture2DArray=ke,this.setTexture3D=Xe,this.setTextureCube=Te,this.rebindTextures=bi,this.setupRenderTarget=Mi,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=vi,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=be,this.dispose=q}function kC(n,e){function t(i,s=tr){let r,o=at.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===yd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===h0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===d0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===c0)return n.BYTE;if(i===u0)return n.SHORT;if(i===sl)return n.UNSIGNED_SHORT;if(i===_d)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===f0)return n.ALPHA;if(i===p0)return n.RGB;if(i===Pi)return n.RGBA;if(i===Ws)return n.DEPTH_COMPONENT;if(i===er)return n.DEPTH_STENCIL;if(i===bd)return n.RED;if(i===Md)return n.RED_INTEGER;if(i===Ur)return n.RG;if(i===Sd)return n.RG_INTEGER;if(i===wd)return n.RGBA_INTEGER;if(i===Gc||i===Vc||i===Wc||i===Xc)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ed||i===Td||i===Ad||i===Rd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ed)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Td)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ad)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cd||i===Id||i===Pd||i===Ld||i===Nd||i===qc||i===Dd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cd||i===Id)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ld)return r.COMPRESSED_R11_EAC;if(i===Nd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qc)return r.COMPRESSED_RG11_EAC;if(i===Dd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Od||i===kd||i===Ud||i===Fd||i===Bd||i===zd||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===qd||i===$d||i===Yd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Od)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ud)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$d)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yd)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kd||i===jd||i===Zd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Kd)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jd||i===Qd||i===$c||i===ef)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ef)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var UC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FC=`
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

}`,U0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Pc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jt({vertexShader:UC,fragmentShader:FC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Lt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},F0=class extends os{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,x=null,v=typeof XRWebGLBinding<"u",m=new U0,p={},y=t.getContextAttributes(),w=null,b=null,A=[],T=[],_=new ne,E=null,k=null,I=new An;I.viewport=new St;let U=new An;U.viewport=new St;let z=[I,U],X=new pd,D=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Ee=A[ee];return Ee===void 0&&(Ee=new Wa,A[ee]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ee){let Ee=A[ee];return Ee===void 0&&(Ee=new Wa,A[ee]=Ee),Ee.getGripSpace()},this.getHand=function(ee){let Ee=A[ee];return Ee===void 0&&(Ee=new Wa,A[ee]=Ee),Ee.getHandSpace()};function Z(ee){let Ee=T.indexOf(ee.inputSource);if(Ee===-1)return;let ke=A[Ee];ke!==void 0&&(ke.update(ee.inputSource,ee.frame,c||o),ke.dispatchEvent({type:ee.type,data:ee.inputSource}))}function $(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",le);for(let ee=0;ee<A.length;ee++){let Ee=T[ee];Ee!==null&&(T[ee]=null,A[ee].disconnect(Ee))}D=null,q=null,m.reset();for(let ee in p)delete p[ee];if(e.setRenderTarget(w),f=null,d=null,h=null,s=null,b=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),k!==null){let ee=k.camera;ee.fov=k.fov,ee.zoom=k.zoom,ee.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",le),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Xe=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=y.stencil?er:Ws,Xe=y.stencil?Uo:Xi);let nt={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new $n(d.textureWidth,d.textureHeight,{format:Pi,type:ii,depthTexture:new $s(d.textureWidth,d.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ke={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ke),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new $n(f.framebufferWidth,f.framebufferHeight,{format:Pi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(ee){for(let Ee=0;Ee<ee.removed.length;Ee++){let ke=ee.removed[Ee],Xe=T.indexOf(ke);Xe>=0&&(T[Xe]=null,A[Xe].disconnect(ke))}for(let Ee=0;Ee<ee.added.length;Ee++){let ke=ee.added[Ee],Xe=T.indexOf(ke);if(Xe===-1){for(let nt=0;nt<A.length;nt++)if(nt>=T.length){T.push(ke),Xe=nt;break}else if(T[nt]===null){T[nt]=ke,Xe=nt;break}if(Xe===-1)break}let Te=A[Xe];Te&&Te.connect(ke)}}function j(ee,Ee){Ee===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Ee.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Ee=ee.near,ke=ee.far;m.texture!==null&&(m.depthNear>0&&(Ee=m.depthNear),m.depthFar>0&&(ke=m.depthFar)),X.near=U.near=I.near=Ee,X.far=U.far=I.far=ke,(D!==X.near||q!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,q=X.far),X.layers.mask=ee.layers.mask|6,I.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;let Xe=ee.parent,Te=X.cameras;j(X,Xe);for(let nt=0;nt<Te.length;nt++)j(Te[nt],Xe);X.projectionMatrix.copy(I.projectionMatrix),X.projectionMatrixInverse.copy(I.projectionMatrixInverse),k===null&&ee.isPerspectiveCamera&&(k={camera:ee,fov:ee.fov,zoom:ee.zoom}),re(ee,X,Xe)};function re(ee,Ee,ke){ke===null?ee.matrix.copy(Ee.matrixWorld):(ee.matrix.copy(ke.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Ee.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Ee.projectionMatrix),ee.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=wo*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(ee){return p[ee]};let oe=null;function ze(ee,Ee){if(u=Ee.getViewerPose(c||o),x=Ee,u!==null){let ke=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Xe=!1;ke.length!==X.cameras.length&&(X.cameras.length=0,Xe=!0);for(let $e=0;$e<ke.length;$e++){let bt=ke[$e],Ct=null;if(f!==null)Ct=f.getViewport(bt);else{let En=h.getViewSubImage(d,bt);Ct=En.viewport,$e===0&&(e.setRenderTargetTextures(b,En.colorTexture,En.depthStencilTexture),e.setRenderTarget(b))}let dt=z[$e];dt===void 0&&(dt=new An,dt.layers.enable($e),dt.viewport=new St,z[$e]=dt),dt.matrix.fromArray(bt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(bt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),$e===0&&(X.matrix.copy(dt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Xe===!0&&X.cameras.push(dt)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let $e=h.getDepthInformation(ke[0]);$e&&$e.isValid&&$e.texture&&m.init($e,s.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let $e=0;$e<ke.length;$e++){let bt=ke[$e].camera;if(bt){let Ct=p[bt];Ct||(Ct=new Pc,p[bt]=Ct);let dt=h.getCameraImage(bt);Ct.sourceTexture=dt}}}}for(let ke=0;ke<A.length;ke++){let Xe=T[ke],Te=A[ke];Xe!==null&&Te!==void 0&&Te.update(Xe,Ee,c||o)}oe&&oe(ee,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),x=null}let et=new Wv;et.setAnimationLoop(ze),this.setAnimationLoop=function(ee){oe=ee},this.dispose=function(){}}},BC=new Ke,eb=new Ze;eb.set(-1,0,0,0,1,0,0,0,1);function zC(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,E0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,w,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),w=y.envMap,b=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(BC.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(eb),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function HC(n,e,t,i){let s={},r={};function o(y,w){let b=w.program;i.uniformBlockBinding(y,b,s[y.id])}function a(y,w){let b=s[y.id];b===void 0&&(x(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let A=w.program;i.updateUBOMapping(y,A);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let w=n.createBuffer(),b=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],b=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,_=b.length;T<_;T++){let E=b[T];if(Array.isArray(E))for(let k=0,I=E.length;k<I;k++)u(E[k],T,k,A);else u(E,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,w,b,A){if(d(y,w,b,A)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let k=0;k<_.length;k++){let I=_[k],U=v(I,!0);h(I,y.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function h(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function d(y,w,b,A){let T=y.value,_=w+"_"+b;if(Array.isArray(T)){A[_]===void 0&&(A[_]=[]);let E=A[_],k=!1;for(let I=0;I<T.length;I++)f(T[I],E,I)===!0&&(k=!0);return k}return f(T,A,_)}function f(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let A=w[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function x(y){let w=y.uniforms,b=0,A=16;for(let _=0,E=w.length;_<E;_++){let k=Array.isArray(w[_])?w[_]:[w[_]];for(let I=0,U=k.length;I<U;I++){let z=k[I],X=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(w[_])||Array.isArray(z.value),q=b;for(let $=0,le=X.length;$<le;$++){let j=X[$],re=v(j,D),oe=b%A,ze=oe%re.boundary,et=oe+ze;b+=ze,et!==0&&A-et<re.storage&&(b+=A-et),$===0&&(q=b),b+=re.storage}let Z=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Z((b-q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=q}}let T=b%A;return T>0&&(b+=A-T),y.__size=b,y.__cache={},this}function v(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let w=y.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var GC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function VC(){return ps===null&&(ps=new Dr(GC,16,16,Ur,di),ps.name="DFG_LUT",ps.minFilter=dn,ps.magFilter=dn,ps.wrapS=Ti,ps.wrapT=Ti,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var of=class{constructor(e={}){let{canvas:t=pv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ii}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let v=f,m=new Set([wd,Sd,Md]),p=new Set([ii,Xi,sl,Uo,yd,vd]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,T=null,_=[],E=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,z=null,X=null,D=null,q=null;this._outputColorSpace=kt;let Z=0,$=0,le=null,j=-1,re=null,oe=new St,ze=new St,et=null,ee=new he(0),Ee=0,ke=t.width,Xe=t.height,Te=1,nt=null,rn=null,$e=new St(0,0,ke,Xe),bt=new St(0,0,ke,Xe),Ct=!1,dt=new Or,En=new Qh,un=!1,Qn=!1,Xt=new Ke,is=new L,_n=new St,vi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bi=!1;function Mi(){return le===null?Te:1}let B=i;function Si(S,O){return t.getContext(S,O)}let zt,Ht,be,hn,qe,Qe,C,M,G,ae,ie,fe,ye,J,Q,ge,P,te,K,xe,de,pe,Ve;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Me,!1),B===null){let O="webgl2";if(B=Si(O,S),B===null)throw Si(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(S){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ye("WebGLRenderer: "+S.message),S}function rt(){zt=new e2(B),zt.init(),de=new kC(B,zt),Ht=new VR(B,zt,e,de),be=new DC(B,zt),Ht.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),X=B.createFramebuffer(),D=B.createFramebuffer(),q=B.createFramebuffer(),hn=new i2(B),qe=new vC,Qe=new OC(B,zt,be,qe,Ht,de,hn),C=new QR(I),M=new rT(B),pe=new HR(B,M),G=new t2(B,M,hn,pe),ae=new r2(B,G,M,pe,hn),te=new s2(B,Ht,Qe),Q=new WR(qe),ie=new yC(I,C,zt,Ht,pe,Q),fe=new zC(I,qe),ye=new MC,J=new RC(zt),P=new zR(I,C,be,ae,x,l),ge=new NC(I,ae,Ht),Ve=new HC(B,hn,Ht,be),K=new GR(B,zt,hn),xe=new n2(B,zt,hn),hn.programs=ie.programs,I.capabilities=Ht,I.extensions=zt,I.properties=qe,I.renderLists=ye,I.shadowMap=ge,I.state=be,I.info=hn}v!==ii&&(k=new a2(v,t.width,t.height,a,s,r));let ue=new F0(I,B);this.xr=ue,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(S){S!==void 0&&(Te=S,this.setSize(ke,Xe,!1))},this.getSize=function(S){return S.set(ke,Xe)},this.setSize=function(S,O,W=!0){if(ue.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=S,Xe=O,t.width=Math.floor(S*Te),t.height=Math.floor(O*Te),W===!0&&(t.style.width=S+"px",t.style.height=O+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(ke*Te,Xe*Te).floor()},this.setDrawingBufferSize=function(S,O,W){ke=S,Xe=O,Te=W,t.width=Math.floor(S*W),t.height=Math.floor(O*W),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(v===ii){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(oe)},this.getViewport=function(S){return S.copy($e)},this.setViewport=function(S,O,W,H){S.isVector4?$e.set(S.x,S.y,S.z,S.w):$e.set(S,O,W,H),be.viewport(oe.copy($e).multiplyScalar(Mi()).round())},this.getScissor=function(S){return S.copy(bt)},this.setScissor=function(S,O,W,H){S.isVector4?bt.set(S.x,S.y,S.z,S.w):bt.set(S,O,W,H),be.scissor(ze.copy(bt).multiplyScalar(Mi()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(S){be.setScissorTest(Ct=S)},this.setOpaqueSort=function(S){nt=S},this.setTransparentSort=function(S){rn=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,W=!0){let H=0;if(S){let V=!1;if(le!==null){let ve=le.texture.format;V=m.has(ve)}if(V){let ve=le.texture.type,Oe=p.has(ve),_e=P.getClearColor(),Ae=P.getClearAlpha(),He=_e.r,tt=_e.g,ft=_e.b;Oe?(y[0]=He,y[1]=tt,y[2]=ft,y[3]=Ae,B.clearBufferuiv(B.COLOR,0,y)):(w[0]=He,w[1]=tt,w[2]=ft,w[3]=Ae,B.clearBufferiv(B.COLOR,0,w))}else H|=B.COLOR_BUFFER_BIT}O&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),P.dispose(),ye.dispose(),J.dispose(),Qe.dispose(),qe.dispose(),C.dispose(),ae.dispose(),G.dispose(),pe.dispose(),Ve.dispose(),ie.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",O_),ue.removeEventListener("sessionend",k_),po.stop()};function We(S){S.preventDefault(),yc("WebGLRenderer: Context Lost."),U=!0}function st(){yc("WebGLRenderer: Context Restored."),U=!1;let S=hn.autoReset,O=ge.enabled,W=ge.autoUpdate,H=ge.needsUpdate,V=ge.type;rt(),hn.autoReset=S,ge.enabled=O,ge.autoUpdate=W,ge.needsUpdate=H,ge.type=V}function Me(S){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Mt(S){let O=S.target;O.removeEventListener("dispose",Mt),yn(O)}function yn(S){Sr(S),qe.remove(S)}function Sr(S){let O=qe.get(S).programs;O!==void 0&&(O.forEach(function(W){ie.releaseProgram(W)}),S.isShaderMaterial&&ie.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,W,H,V,ve){O===null&&(O=vi);let Oe=V.isMesh&&V.matrixWorld.determinantAffine()<0,_e=Kw(S,O,W,H,V);be.setMaterial(H,Oe);let Ae=W.index,He=1;if(H.wireframe===!0){if(Ae=G.getWireframeAttribute(W),Ae===void 0)return;He=2}let tt=W.drawRange,ft=W.attributes.position,Ue=tt.start*He,pt=(tt.start+tt.count)*He;ve!==null&&(Ue=Math.max(Ue,ve.start*He),pt=Math.min(pt,(ve.start+ve.count)*He)),Ae!==null?(Ue=Math.max(Ue,0),pt=Math.min(pt,Ae.count)):ft!=null&&(Ue=Math.max(Ue,0),pt=Math.min(pt,ft.count));let on=pt-Ue;if(on<0||on===1/0)return;pe.setup(V,H,_e,W,Ae);let Ot,It=K;if(Ae!==null&&(Ot=M.get(Ae),It=xe,It.setIndex(Ot)),V.isMesh)H.wireframe===!0?(be.setLineWidth(H.wireframeLinewidth*Mi()),It.setMode(B.LINES)):It.setMode(B.TRIANGLES);else if(V.isLine){let Nn=H.linewidth;Nn===void 0&&(Nn=1),be.setLineWidth(Nn*Mi()),V.isLineSegments?It.setMode(B.LINES):V.isLineLoop?It.setMode(B.LINE_LOOP):It.setMode(B.LINE_STRIP)}else V.isPoints?It.setMode(B.POINTS):V.isSprite&&It.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))It.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Nn=V._multiDrawStarts,Fe=V._multiDrawCounts,Wn=V._multiDrawCount,_t=Ae?M.get(Ae).bytesPerElement:1,mo=qe.get(H).currentProgram.getUniforms();for(let Dn=0;Dn<Wn;Dn++)mo.setValue(B,"_gl_DrawID",Dn),It.render(Nn[Dn]/_t,Fe[Dn])}else if(V.isInstancedMesh)It.renderInstances(Ue,on,V.count);else if(W.isInstancedBufferGeometry){let Nn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Fe=Math.min(W.instanceCount,Nn);It.renderInstances(Ue,on,Fe)}else It.render(Ue,on)};function D_(S,O,W,H){z!==null&&S.isNodeMaterial&&z.setObject(H,S),un===!0&&Q.setState(S,W,!1),S.transparent===!0&&S.side===Ci&&S.forceSinglePass===!1?(S.side=Cn,S.needsUpdate=!0,ic(S,O,H),S.side=us,S.needsUpdate=!0,ic(S,O,H),S.side=Ci):ic(S,O,H)}this.compile=function(S,O,W=null){W===null&&(W=S),z!==null&&z.renderStart(S,O,W),T=J.get(W),T.init(O),E.push(T),W.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),S!==W&&S.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),Qn=this.localClippingEnabled,un=Q.init(this.clippingPlanes,Qn),un===!0&&Q.setGlobalState(this.clippingPlanes,O),z!==null&&ge.render(T.state.shadowsArray,W,O);let H=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ve=V.material;if(ve)if(Array.isArray(ve))for(let Oe=0;Oe<ve.length;Oe++){let _e=ve[Oe];D_(_e,W,O,V),H.add(_e)}else D_(ve,W,O,V),H.add(ve)}),T=E.pop(),z!==null&&z.renderEnd(),H},this.compileAsync=function(S,O,W=null){let H=this.compile(S,O,W);return new Promise(V=>{function ve(){if(H.forEach(function(Oe){let Ae=qe.get(Oe).currentProgram;(Ae===void 0||Ae.isReady())&&H.delete(Oe)}),H.size===0){V(S);return}setTimeout(ve,10)}zt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let am=null;function $w(S){am&&am(S)}function O_(){po.stop()}function k_(){po.start()}let po=new Wv;po.setAnimationLoop($w),typeof self<"u"&&po.setContext(self),this.setAnimationLoop=function(S){am=S,ue.setAnimationLoop(S),S===null?po.stop():po.start()},ue.addEventListener("sessionstart",O_),ue.addEventListener("sessionend",k_),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(S,O);let W=ue.enabled===!0&&ue.isPresenting===!0,H=k!==null&&(le===null||W)&&k.begin(I,le);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,O,le),T=J.get(S,E.length),T.init(O),T.state.textureUnits=Qe.getTextureUnits(),E.push(T),Xt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?En.setFromArrayCamera(O):dt.setFromProjectionMatrix(Xt,Ai,O.reversedDepth),Qn=this.localClippingEnabled,un=Q.init(this.clippingPlanes,Qn),A=ye.get(S,_.length),A.init(),_.push(A),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Oe=I.xr.getDepthSensingMesh();Oe!==null&&lm(Oe,O,-1/0,I.sortObjects)}lm(S,O,0,I.sortObjects),A.finish(),z!==null&&z.updateLights(T.state.lightsArray),I.sortObjects===!0&&A.sort(nt,rn),bi=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,bi&&P.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),un===!0&&Q.beginShadows();let V=T.state.shadowsArray;if(ge.render(V,S,O),un===!0&&Q.endShadows(),(H&&k.hasRenderPass())===!1){let Oe=A.opaque,_e=A.transmissive;if(T.setupLights(),O.isArrayCamera){let Ae=O.cameras;if(_e.length>0)for(let He=0,tt=Ae.length;He<tt;He++){let ft=Ae[He];F_(Oe,_e,S,ft)}bi&&P.render(S);for(let He=0,tt=Ae.length;He<tt;He++){let ft=Ae[He];U_(A,S,ft,ft.viewport)}}else _e.length>0&&F_(Oe,_e,S,O),bi&&P.render(S),U_(A,S,O)}le!==null&&$===0&&(Qe.updateMultisampleRenderTarget(le),Qe.updateRenderTargetMipmap(le)),H&&k.end(I),S.isScene===!0&&S.onAfterRender(I,S,O),pe.resetDefaultState(),j=-1,re=null,E.pop(),E.length>0?(T=E[E.length-1],Qe.setTextureUnits(T.state.textureUnits),un===!0&&Q.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,z!==null&&z.renderEnd()};function lm(S,O,W,H){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Oe=O.isArrayCamera?En:dt;if(!S.frustumCulled||S.intersectsFrustum(Oe)){H&&_n.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Xt);let _e=ae.update(S),Ae=S.material;Ae.visible&&A.push(S,_e,Ae,W,_n.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let Oe=O.isArrayCamera?En:dt;if(!S.frustumCulled||S.intersectsFrustum(Oe)){let _e=ae.update(S),Ae=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),_n.copy(S.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),_n.copy(_e.boundingSphere.center)),_n.applyMatrix4(S.matrixWorld).applyMatrix4(Xt)),Array.isArray(Ae)){let He=_e.groups;for(let tt=0,ft=He.length;tt<ft;tt++){let Ue=He[tt],pt=Ae[Ue.materialIndex];pt&&pt.visible&&A.push(S,_e,pt,W,_n.z,Ue,O)}}else Ae.visible&&A.push(S,_e,Ae,W,_n.z,null,O)}}}let ve=S.children;for(let Oe=0,_e=ve.length;Oe<_e;Oe++)lm(ve[Oe],O,W,H)}function U_(S,O,W,H){let{opaque:V,transmissive:ve,transparent:Oe}=S;T.setupLightsView(W),un===!0&&Q.setGlobalState(I.clippingPlanes,W),H&&be.viewport(oe.copy(H)),V.length>0&&hh(V,O,W),ve.length>0&&hh(ve,O,W),Oe.length>0&&hh(Oe,O,W),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function F_(S,O,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Ue=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new $n(1,1,{generateMipmaps:!0,type:Ue?di:ii,minFilter:Ii,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let ve=T.state.transmissionRenderTarget[H.id],Oe=H.viewport||oe;ve.setSize(Oe.z*I.transmissionResolutionScale,Oe.w*I.transmissionResolutionScale);let _e=I.getRenderTarget(),Ae=I.getActiveCubeFace(),He=I.getActiveMipmapLevel();I.setRenderTarget(ve),I.getClearColor(ee),Ee=I.getClearAlpha(),Ee<1&&I.setClearColor(16777215,.5),I.clear(),bi&&P.render(W);let tt=I.toneMapping;I.toneMapping=ds;let ft=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),un===!0&&Q.setGlobalState(I.clippingPlanes,H),hh(S,W,H),Qe.updateMultisampleRenderTarget(ve),Qe.updateRenderTargetMipmap(ve),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let pt=0,on=O.length;pt<on;pt++){let Ot=O[pt],{object:It,geometry:Nn,material:Fe,group:Wn}=Ot;if(Fe.side===Ci&&It.layers.test(H.layers)){let _t=Fe.side;Fe.side=Cn,Fe.needsUpdate=!0,B_(It,W,H,Nn,Fe,Wn),Fe.side=_t,Fe.needsUpdate=!0,Ue=!0}}Ue===!0&&(Qe.updateMultisampleRenderTarget(ve),Qe.updateRenderTargetMipmap(ve))}I.setRenderTarget(_e,Ae,He),I.setClearColor(ee,Ee),ft!==void 0&&(H.viewport=ft),I.toneMapping=tt}function hh(S,O,W){let H=O.isScene===!0?O.overrideMaterial:null;for(let V=0,ve=S.length;V<ve;V++){let Oe=S[V],{object:_e,geometry:Ae,group:He}=Oe,tt=Oe.material;tt.allowOverride===!0&&H!==null&&(tt=H),_e.layers.test(W.layers)&&B_(_e,O,W,Ae,tt,He)}}function B_(S,O,W,H,V,ve){z!==null&&V.isNodeMaterial&&z.setObject(S,V),S.onBeforeRender(I,O,W,H,V,ve),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(I,O,W,H,S,ve),V.transparent===!0&&V.side===Ci&&V.forceSinglePass===!1?(V.side=Cn,V.needsUpdate=!0,I.renderBufferDirect(W,O,H,V,S,ve),V.side=us,V.needsUpdate=!0,I.renderBufferDirect(W,O,H,V,S,ve),V.side=Ci):I.renderBufferDirect(W,O,H,V,S,ve),S.onAfterRender(I,O,W,H,V,ve)}function z_(S){let O=0;for(let W of S)W.texture!==null&&O++;return O}function ic(S,O,W){O.isScene!==!0&&(O=vi);let H=qe.get(S),V=T.state.lights,ve=T.state.shadowsArray,Oe=V.state.version,_e=ie.getParameters(S,V.state,ve,O,W,T.state.lightProbeGridArray),Ae=ie.getProgramCacheKey(_e),He=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let tt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=C.get(S.envMap||H.environment,tt),H.envMapRotation=H.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",Mt),He=new Map,H.programs=He,H.programVariants=new Map);let ft=He.get(Ae);if(ft!==void 0){if(H.currentProgram===ft&&H.lightsStateVersion===Oe)return G_(S,_e),ft}else _e.uniforms=ie.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,W,_e),S.onBeforeCompile(_e,I),ft=ie.acquireProgram(_e,Ae),He.set(Ae,ft),H.uniforms=_e.uniforms;let Ue=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ue.clippingPlanes=Q.uniform),G_(S,_e),H.needsLights=Zw(S),H.lightsStateVersion=Oe,H.needsLights&&(Ue.ambientLightColor.value=V.state.ambient,Ue.lightProbe.value=V.state.probe,Ue.sunLights.value=V.state.sun,Ue.sunLightShadows.value=V.state.sunShadow,Ue.directionalLights.value=V.state.directional,Ue.directionalLightShadows.value=V.state.directionalShadow,Ue.spotLights.value=V.state.spot,Ue.spotLightShadows.value=V.state.spotShadow,Ue.rectAreaLights.value=V.state.rectArea,Ue.ltc_1.value=V.state.rectAreaLTC1,Ue.ltc_2.value=V.state.rectAreaLTC2,Ue.pointLights.value=V.state.point,Ue.pointLightShadows.value=V.state.pointShadow,Ue.hemisphereLights.value=V.state.hemi,Ue.sunShadowMatrix.value=V.state.sunShadowMatrix,Ue.sunShadowCascade.value=V.state.sunShadowCascade,Ue.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ue.spotLightMatrix.value=V.state.spotLightMatrix,Ue.spotLightMap.value=V.state.spotLightMap,Ue.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=z_(T.state.lightProbeGridArray),H.currentProgram=ft,H.uniformsList=null,ft}function Yw(S,O,W,H,V){let ve=qe.get(S),Oe=ve.currentProgram.id+","+H+","+V,_e=ve.programVariants.get(Oe);return _e===void 0?(_e=ic(S,O,W),ve.programVariants.set(Oe,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=H,ve.toneMapping=V),_e}function H_(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=ol.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function G_(S,O){let W=qe.get(S);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Kw(S,O,W,H,V){O.isScene!==!0&&(O=vi),Qe.resetTextureUnits();let ve=O.fog,Oe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,_e=le===null?I.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:at.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,He=C.get(H.envMap||Oe,Ae),tt=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ft=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ue=!!W.morphAttributes.position,pt=!!W.morphAttributes.normal,on=!!W.morphAttributes.color,Ot=ds;H.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ot=I.toneMapping);let It=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Nn=It!==void 0?It.length:0,Fe=qe.get(H),Wn=T.state.lights;if(un===!0&&(Qn===!0||S!==re)){let qt=S===re&&H.id===j;Q.setState(H,S,qt)}let _t=!1,mo=!1;H.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Wn.state.version||V.isBatchedMesh&&Fe.batching===!1||!V.isBatchedMesh&&Fe.batching===!0||V.isBatchedMesh&&Fe.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Fe.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Fe.instancing===!1||!V.isInstancedMesh&&Fe.instancing===!0||V.isSkinnedMesh&&Fe.skinning===!1||!V.isSkinnedMesh&&Fe.skinning===!0||V.isInstancedMesh&&Fe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Fe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Fe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Fe.instancingMorph===!1&&V.morphTexture!==null||Fe.envMap!==He||H.fog===!0&&Fe.fog!==ve||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Q.numPlanes||Fe.numIntersection!==Q.numIntersection)||Fe.vertexAlphas!==tt||Fe.vertexTangents!==ft||Fe.morphTargets!==Ue||Fe.morphNormals!==pt||Fe.morphColors!==on||Fe.morphTargetsCount!==Nn||Fe.numLightProbeGrids!==z_(T.state.lightProbeGridArray)?_t=!0:(Fe.outputColorSpace!==_e||Fe.toneMapping!==Ot)&&(mo=!0):(_t=!0,Fe.__version=H.version);let Dn=Fe.currentProgram;(_t===!0||mo===!0)&&(Dn=mo===!0?Yw(H,O,V,_e,Ot):ic(H,O,V),z&&H.isNodeMaterial&&z.onUpdateProgram(H,Dn,Fe));let dh=!1,wr=!1,go=!1,gt=Dn.getUniforms(),Tn=Fe.uniforms;if(be.useProgram(Dn.program)&&(dh=!0,wr=!0,go=!0),H.id!==j&&(j=H.id,wr=!0),dh||re!==S){be.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),gt.setValue(B,"projectionMatrix",S.projectionMatrix),gt.setValue(B,"viewMatrix",S.matrixWorldInverse);let vn=gt.map.cameraPosition;vn!==void 0&&vn.setValue(B,is.setFromMatrixPosition(S.matrixWorld)),Ht.logarithmicDepthBuffer&&gt.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&gt.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),re!==S&&(re=S,wr=!0,go=!0)}if(Fe.needsLights&&(Wn.state.sunShadowMap.length>0&&gt.setValue(B,"sunShadowMap",Wn.state.sunShadowMap,Qe),Wn.state.directionalShadowMap.length>0&&gt.setValue(B,"directionalShadowMap",Wn.state.directionalShadowMap,Qe),Wn.state.spotShadowMap.length>0&&gt.setValue(B,"spotShadowMap",Wn.state.spotShadowMap,Qe),Wn.state.pointShadowMap.length>0&&gt.setValue(B,"pointShadowMap",Wn.state.pointShadowMap,Qe)),V.isSkinnedMesh){gt.setOptional(B,V,"bindMatrix"),gt.setOptional(B,V,"bindMatrixInverse");let qt=V.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),gt.setValue(B,"boneTexture",qt.boneTexture,Qe))}V.isBatchedMesh&&(gt.setOptional(B,V,"batchingTexture"),gt.setValue(B,"batchingTexture",V._matricesTexture,Qe),gt.setOptional(B,V,"batchingIdTexture"),gt.setValue(B,"batchingIdTexture",V._indirectTexture,Qe),gt.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&gt.setValue(B,"batchingColorTexture",V._colorsTexture,Qe));let Bi=W.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&te.update(V,W,Dn),(wr||Fe.receiveShadow!==V.receiveShadow)&&(Fe.receiveShadow=V.receiveShadow,gt.setValue(B,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Tn.envMapIntensity.value=O.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=VC()),wr){if(gt.setValue(B,"toneMappingExposure",I.toneMappingExposure),Fe.needsLights&&jw(Tn,go),ve&&H.fog===!0&&fe.refreshFogUniforms(Tn,ve),fe.refreshMaterialUniforms(Tn,H,Te,Xe,T.state.transmissionRenderTarget[S.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let qt=b,vn=0;for(let Os of T.state.lightProbeGridArray)Os.texture!==null&&(qt.textures[vn]=Os.texture,qt.min[vn]=Os.boundingBox.min,qt.max[vn]=Os.boundingBox.max,qt.resolution[vn]=Os.resolution,vn++);for(let Os in qt)qt[Os].length=vn;Tn.probesSH.value=qt.textures,Tn.probesMin.value=qt.min,Tn.probesMax.value=qt.max,Tn.probesResolution.value=qt.resolution}ol.upload(B,H_(Fe),Tn,Qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ol.upload(B,H_(Fe),Tn,Qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&gt.setValue(B,"center",V.center),gt.setValue(B,"modelViewMatrix",V.modelViewMatrix),gt.setValue(B,"normalMatrix",V.normalMatrix),gt.setValue(B,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let qt=H.uniformsGroups;for(let vn=0,Os=qt.length;vn<Os;vn++){let W_=qt[vn];Ve.update(W_,Dn),Ve.bind(W_,Dn)}}return Dn}function jw(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Zw(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(S,O,W){let H=qe.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),qe.get(S.texture).__webglTexture=O,qe.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let W=qe.get(S);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,W=0){le=S,Z=O,$=W;let H=null,V=!1,ve=!1;if(S){let _e=qe.get(S);if(_e.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(B.FRAMEBUFFER,_e.__webglFramebuffer),oe.copy(S.viewport),ze.copy(S.scissor),et=S.scissorTest,be.viewport(oe),be.scissor(ze),be.setScissorTest(et),j=-1;return}else if(_e.__webglFramebuffer===void 0)Qe.setupRenderTarget(S);else if(_e.__hasExternalTextures)Qe.rebindTextures(S,qe.get(S.texture).__webglTexture,qe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let tt=S.depthTexture;if(_e.__boundDepthTexture!==tt){if(tt!==null&&qe.has(tt)&&(S.width!==tt.image.width||S.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(S)}}let Ae=S.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ve=!0);let He=qe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(He[O])?H=He[O][W]:H=He[O],V=!0):S.samples>0&&Qe.useMultisampledRTT(S)===!1?H=qe.get(S).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[W]:H=He,oe.copy(S.viewport),ze.copy(S.scissor),et=S.scissorTest}else oe.copy($e).multiplyScalar(Te).floor(),ze.copy(bt).multiplyScalar(Te).floor(),et=Ct;if(W!==0&&(H=X),be.bindFramebuffer(B.FRAMEBUFFER,H)&&be.drawBuffers(S,H),be.viewport(oe),be.scissor(ze),be.setScissorTest(et),V){let _e=qe.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,W)}else if(ve){let _e=O;for(let Ae=0;Ae<S.textures.length;Ae++){let He=qe.get(S.textures[Ae]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ae,He.__webglTexture,W,_e)}}else if(S!==null&&W!==0){let _e=qe.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,W)}j=-1};function V_(S){let O=qe.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=Ht.textureFormatReadable(S.format),O.__typeReadable=Ht.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,W,H,V,ve,Oe,_e=0){if(!(S&&S.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=qe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ae=Ae[Oe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){be.bindFramebuffer(B.FRAMEBUFFER,Ae);try{let He=S.textures[_e],tt=He.format,ft=He.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);let Ue=V_(He);if(Ue.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-H&&W>=0&&W<=S.height-V&&B.readPixels(O,W,H,V,de.convert(tt),de.convert(ft),ve)}finally{let He=le!==null?qe.get(le).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(S,O,W,H,V,ve,Oe,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=qe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ae=Ae[Oe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(O>=0&&O<=S.width-H&&W>=0&&W<=S.height-V){be.bindFramebuffer(B.FRAMEBUFFER,Ae);let He=S.textures[_e],tt=He.format,ft=He.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);let Ue=V_(He);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(O,W,H,V,de.convert(tt),de.convert(ft),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let on=le!==null?qe.get(le).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,on);let Ot=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await gv(B,Ot,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(pt),B.deleteSync(Ot),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,W=0){let H=Math.pow(2,-W),V=Math.floor(S.image.width*H),ve=Math.floor(S.image.height*H),Oe=O!==null?O.x:0,_e=O!==null?O.y:0;Qe.setTexture2D(S,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,Oe,_e,V,ve),be.unbindTexture()},this.copyTextureToTexture=function(S,O,W=null,H=null,V=0,ve=0){let Oe,_e,Ae,He,tt,ft,Ue,pt,on,Ot=S.isCompressedTexture?S.mipmaps[ve]:S.image;if(W!==null)Oe=W.max.x-W.min.x,_e=W.max.y-W.min.y,Ae=W.isBox3?W.max.z-W.min.z:1,He=W.min.x,tt=W.min.y,ft=W.isBox3?W.min.z:0;else{let gt=Math.pow(2,-V);Oe=Math.floor(Ot.width*gt),_e=Math.floor(Ot.height*gt),S.isDataArrayTexture?Ae=Ot.depth:S.isData3DTexture?Ae=Math.floor(Ot.depth*gt):Ae=1,He=0,tt=0,ft=0}H!==null?(Ue=H.x,pt=H.y,on=H.z):(Ue=0,pt=0,on=0);let It=de.convert(O.format),Nn=de.convert(O.type),Fe;O.isData3DTexture?(Qe.setTexture3D(O,0),Fe=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Qe.setTexture2DArray(O,0),Fe=B.TEXTURE_2D_ARRAY):(Qe.setTexture2D(O,0),Fe=B.TEXTURE_2D),be.activeTexture(B.TEXTURE0),be.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),be.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),be.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Wn=be.getParameter(B.UNPACK_ROW_LENGTH),_t=be.getParameter(B.UNPACK_IMAGE_HEIGHT),mo=be.getParameter(B.UNPACK_SKIP_PIXELS),Dn=be.getParameter(B.UNPACK_SKIP_ROWS),dh=be.getParameter(B.UNPACK_SKIP_IMAGES);be.pixelStorei(B.UNPACK_ROW_LENGTH,Ot.width),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ot.height),be.pixelStorei(B.UNPACK_SKIP_PIXELS,He),be.pixelStorei(B.UNPACK_SKIP_ROWS,tt),be.pixelStorei(B.UNPACK_SKIP_IMAGES,ft);let wr=S.isDataArrayTexture||S.isData3DTexture,go=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let gt=qe.get(S),Tn=qe.get(O),Bi=qe.get(gt.__renderTarget),qt=qe.get(Tn.__renderTarget);be.bindFramebuffer(B.READ_FRAMEBUFFER,Bi.__webglFramebuffer),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let vn=0;vn<Ae;vn++)wr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.get(S).__webglTexture,V,ft+vn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.get(O).__webglTexture,ve,on+vn)),B.blitFramebuffer(He,tt,He+Oe,tt+_e,Ue,pt,Ue+Oe,pt+_e,B.DEPTH_BUFFER_BIT,B.NEAREST);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||qe.has(S)){let gt=qe.get(S),Tn=qe.get(O);be.bindFramebuffer(B.READ_FRAMEBUFFER,D),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Bi=0;Bi<Ae;Bi++)wr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gt.__webglTexture,V,ft+Bi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,V),go?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tn.__webglTexture,ve,on+Bi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tn.__webglTexture,ve),V!==0?B.blitFramebuffer(He,tt,He+Oe,tt+_e,Ue,pt,Ue+Oe,pt+_e,B.COLOR_BUFFER_BIT,B.NEAREST):go?B.copyTexSubImage3D(Fe,ve,Ue,pt,on+Bi,He,tt,Oe,_e):B.copyTexSubImage2D(Fe,ve,Ue,pt,He,tt,Oe,_e);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else go?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Fe,ve,Ue,pt,on,Oe,_e,Ae,It,Nn,Ot.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Fe,ve,Ue,pt,on,Oe,_e,Ae,It,Ot.data):B.texSubImage3D(Fe,ve,Ue,pt,on,Oe,_e,Ae,It,Nn,Ot):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,Ue,pt,Oe,_e,It,Nn,Ot.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,Ue,pt,Ot.width,Ot.height,It,Ot.data):B.texSubImage2D(B.TEXTURE_2D,ve,Ue,pt,Oe,_e,It,Nn,Ot);be.pixelStorei(B.UNPACK_ROW_LENGTH,Wn),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_t),be.pixelStorei(B.UNPACK_SKIP_PIXELS,mo),be.pixelStorei(B.UNPACK_SKIP_ROWS,Dn),be.pixelStorei(B.UNPACK_SKIP_IMAGES,dh),ve===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Fe),be.unbindTexture()},this.initRenderTarget=function(S){qe.get(S).__webglFramebuffer===void 0&&Qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Qe.setTextureCube(S,0):S.isData3DTexture?Qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Qe.setTexture2DArray(S,0):Qe.setTexture2D(S,0),be.unbindTexture()},this.resetState=function(){Z=0,$=0,le=null,be.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var B0=Object.freeze({arena:Object.freeze({x:10.2,z:8,playerPad:.6,enemyPad:.4}),run:Object.freeze({totalTime:180,startSpawnClock:2.5,startGhosts:3}),player:Object.freeze({speed:6.5,maxHp:3,startPos:Object.freeze([0,6.5]),hitInvuln:1.1,minStickMag:.35,bubbleInvuln:.8}),dash:Object.freeze({distance:5.2,duration:.18,cooldown:.8,hitRadius:.85,refundPerKill:.18,cooldownFloor:.12,invulnPad:.12,landGrace:.9,aimRangePad:.6,aimCone:.6}),combo:Object.freeze({window:3,baseScore:100}),enemy:Object.freeze({spawnWindup:.8,spawnMinDist:5.5,contactRadius:.8,contactKnockback:1.2,inactiveDrift:.25,wandererSpeed:1.6,wandererSpeedPerSec:.01,wispSpeed:1.1,wispKeepMin:5,wispKeepMax:7,wispShootInterval:2.5,wispChargeWindow:.5,separation:.9,detour:Object.freeze({minDelay:.3,spread:5,time:1.3,angle:1.35,pinned:.25})}),projectile:Object.freeze({speed:4.5,life:5,hitRadius:.55}),night:Object.freeze({intermission:5,spawnMinDist:3}),spirits:Object.freeze({moth:Object.freeze({speed:2.5,zig:1.4,zigFreq:4.5}),bell:Object.freeze({speed:.9,keepMin:3.2,keepMax:5,interval:3.6,windup:.8,waveSpeed:4.5,waveMax:4.2,band:.4}),bloom:Object.freeze({interval:3.2,windup:.6,shots:3,spread:.32,creep:.15}),choir:Object.freeze({speed:.85,shield:1,shieldPoints:50})}),campaign:Object.freeze({portalAperture:2.5,exitRadius:1.3,relicWatch:.8,relicKey:1.25,soulPickup:.9,soulSpeed:.15,soulSpeedCap:15,soulScatterLock:1.2,shrineRadius:1.3,soulGoal:25,soulScore:150,soulCap:32,wardHp:100,wardBonus:500,wardAttack:.65,bossHp:12,bossRadius:1.35,bossScore:250,bossRoute:Object.freeze([[-4,-2],[0,-3.2],[4,-2],[4,1.5],[0,2.8],[-4,1.5]]),bossCorners:Object.freeze([[8.2,-5],[8.2,5.8],[-8.2,5.8],[-8.2,-5]]),bossSpeed:Object.freeze([1.5,1.8,2.2]),bossCornerEvery:Object.freeze([4,3,2]),bossCharge:.9,bossRunSpeed:15,bossReturnSpeed:6,bossPerch:Object.freeze([2.8,2.5,2.2]),bossPerchRing:.5,sweepSpeed:Object.freeze([0,1,1.4]),sweepLen:14,sweepHalf:.6,sweepDelay:.85,sweepLife:3.4,sweepAfter:.4,gear:Object.freeze({radius:1.35,fall:1,linger:.8,every:Object.freeze([5,3.4,2.4]),awayEvery:1.1,near:.65}),bossFlyout:.8,bossAway:Object.freeze([0,5,6]),bossPortal:1.3,bossEmerge:.9,bossPortals:Object.freeze([[-5,-2],[5,-2],[0,-3.4],[0,1.5],[-6,2.5],[6,2.5]]),awayGhosts:3,bossFlip:5,bossFlipTell:.8,decoyPenalty:1.6,bossAttackCd:Object.freeze([3.4,2.8,2.2]),bossFirstAttack:2,ring:Object.freeze({tell:.85,speed:6,life:4.6}),strike:Object.freeze({end:1.05,r:1.8,life:1.2}),bossStartAdds:4,bossAddCap:4,bossRage:1.2,bossEmergeCd:1.5,bossEmergeGrace:.6,soulSpawn:Object.freeze({first:2,gap:2.2,gapDrop:.012,gapMin:.7,pairsAfter:25,mothsAfter:20,mothChance:.3}),wardWaves:Object.freeze([Object.freeze({n:12,size:4,gap:2.5,intra:.18,speed:1.3,dps:5}),Object.freeze({n:20,size:5,gap:1.8,intra:.18,speed:1.5,dps:6}),Object.freeze({n:30,size:6,gap:1.8,intra:.18,speed:1.7,dps:7}),Object.freeze({n:38,size:6,gap:1.6,intra:.18,speed:1.85,dps:8}),Object.freeze({n:46,size:7,gap:1.5,intra:.16,speed:2,dps:9})]),wardWindup:.45,wardFirst:.4,unstick:1.5}),difficulty:Object.freeze({tier:3,count:1,wardDps:1,wardSpeed:1,bossCd:1,loot:1,bossAdds:1,ring:1,gears:1}),items:Object.freeze({cap:3,pickupLife:14,pickupFade:3,pickupRadius:.85,pickupLabel:2.6,drop:Object.freeze({base:.03,pity:.006,weights:Object.freeze({heart:3,shield:2,hourglass:2,magnet:2,parcel:6,swift:0}),parcel:Object.freeze({lure_paper:5,lure_brass:3,lure_spirit:1,spellbook:2,bellstone:1.5})}),hourglass:Object.freeze({time:3}),swift:Object.freeze({time:12,dist:1.35,cd:.6}),magnet:Object.freeze({time:4,speed:9}),lure:Object.freeze({maxActive:2,contact:.7,dps:1,offset:.9,lure_paper:Object.freeze({hp:3,range:8}),lure_brass:Object.freeze({hp:8,range:11}),lure_spirit:Object.freeze({hp:16,range:14})}),spellbook:Object.freeze({life:9,interval:1.7,radius:5.6,push:3.2,stun:.9}),bellstone:Object.freeze({radius:8.5,push:4.5,stun:.9,life:1.6})}),hitStop:Object.freeze({duration:.05,timeScale:.08}),pacing:Object.freeze({cap:n=>n<30?5:n<60?8:n<105?11:n<180?14:Math.min(18,14+Math.floor((n-180)/90)),interval:n=>Math.max(.8,n<30?3.2:n<105?2.6-n/130:n<150?1.4:n<300?.95:.85),groupAfter:25,groupChance:.33,wispAfter:60,wispChance:.27,bigGroupAfter:70})}),tb=n=>Array.isArray(n)?[...n]:n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,typeof t=="function"?t:tb(t)])):n,nb=B0,R=tb(B0);function ib(){let n=(e,t)=>{for(let i of Object.keys(t))Array.isArray(t[i])?e[i]=[...t[i]]:t[i]&&typeof t[i]=="object"?n(e[i],t[i]):e[i]=t[i]};n(R,B0)}var nr=R.arena.x,ir=R.arena.z,_k=R.player.speed,ll=R.dash.distance,yk=R.dash.duration,sb=R.dash.cooldown,eu=R.run.totalTime,cf=1e3,cl=1.4,z0=1.3,Ce={charcoal:2169389,plum:5127004,stone:9141133,parchment:16243632,amber:16758875,orange:12152136,lavender:12165608,blue:7453429,pink:15761301,moss:6449733,violet:11106559},rb=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;rb&&document.body.classList.add("touch");var sr=()=>rb||document.body.classList.contains("touch"),ob=(()=>{try{return new URLSearchParams(location.search).get("mode")==="night"?"night":"overtime"}catch{return"overtime"}})();var Fr=480,Br=270,Bo=document.getElementById("game"),Bn=new of({canvas:Bo,antialias:!1,powerPreference:"high-performance"});Bn.setPixelRatio(1);Bn.setSize(Fr,Br,!1);Bn.shadowMap.enabled=!0;Bn.shadowMap.autoUpdate=!1;Bn.shadowMap.type=Km;var tu=new $n(Fr,Br,{type:di,magFilter:mt,minFilter:mt});tu.texture.colorSpace=Rn;var $i=new jt({uniforms:{tScene:{value:tu.texture},realm:{value:0},flash:{value:0},hurt:{value:0},ripple:{value:new L(.5,.5,-1)},time:{value:0},aspect:{value:16/9},glitch:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),H0=new Xa,ab=new cs(-1,1,1,-1,0,1);H0.add(new Ne(new Lt(2,2),$i));var Le=new Xa;Le.background=new he(Ce.charcoal);Le.fog=new bc(Ce.charcoal,34,60);var Mn=new cs(-14,14,8,-8,.1,200);function G0(){let n=window.innerWidth,e=window.innerHeight,t=n/e,i=t<1.15;i?(Fr=288,Br=Math.round(288/t)):(Br=270,Fr=Math.round(270*Math.min(t,2.4))),Bn.setSize(Fr,Br,!1),tu.setSize(Fr,Br);let o=Math.max(8,(i?12:14.2)/t),a=o*t;Object.assign(Mn,{left:-a,right:a,top:o,bottom:-o}),Mn.updateProjectionMatrix(),$i.uniforms.aspect.value=t;let l=Math.min(n/Fr,e/Br);Bo.style.width=Math.round(Fr*l)+"px",Bo.style.height=Math.round(Br*l)+"px";let c=Math.max(2,Math.min(4,Math.floor(Math.min(n/400,e/225))));document.documentElement.style.setProperty("--hs",c),document.body.classList.toggle("vert",i)}window.addEventListener("resize",G0);window.addEventListener("orientationchange",()=>setTimeout(G0,200));var V0=new L(0,23,20.8),WC=new L(0,0,-1.9);Mn.position.copy(V0);Mn.lookAt(WC);G0();var uf=new kc(13219558,3812933,1.45);Le.add(uf);var qi=new Lo(13220095,1.1);qi.position.set(-9,18,-8);qi.target.position.set(0,0,0);qi.castShadow=!0;qi.shadow.mapSize.set(1024,1024);Object.assign(qi.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:60});qi.shadow.bias=-.002;Le.add(qi,qi.target);var zr=(()=>{let n=new Uint8Array([70,70,70,255,150,150,150,255,255,255,255,255]),e=new Dr(n,3,1);return e.magFilter=e.minFilter=mt,e.needsUpdate=!0,e})();function W0(n,e){if(e===m0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===rl||e===Yc){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===rl)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function lb(n){let e=new Map,t=new Map,i=n.clone();return cb(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function cb(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)cb(n.children[i],e.children[i],t)}var hf=class extends ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Z0(t)}),this.register(function(t){return new J0(t)}),this.register(function(t){return new Q0(t)}),this.register(function(t){return new lg(t)}),this.register(function(t){return new cg(t)}),this.register(function(t){return new ug(t)}),this.register(function(t){return new tg(t)}),this.register(function(t){return new ng(t)}),this.register(function(t){return new ig(t)}),this.register(function(t){return new sg(t)}),this.register(function(t){return new j0(t)}),this.register(function(t){return new rg(t)}),this.register(function(t){return new eg(t)}),this.register(function(t){return new ag(t)}),this.register(function(t){return new og(t)}),this.register(function(t){return new Y0(t)}),this.register(function(t){return new df(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new df(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new hg(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Qs.extractUrlBase(e);o=Qs.resolveURL(c,this.path)}else o=Qs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Za(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===pb){try{o[ct.KHR_BINARY_GLTF]=new dg(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yg(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:o[h]=new K0;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[h]=new fg(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[h]=new pg;break;case ct.KHR_MESH_QUANTIZATION:o[h]=new mg;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function XC(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function $t(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Y0=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new he(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Rn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Lo(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new xt(u),c.distance=h;break;case"spot":c=new Fc(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),gs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},K0=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return je}extendParams(e,t,i){let s=[];e.color=new he(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Rn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},j0=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Z0=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(r,r)}return Promise.all(s)}},J0=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Q0=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},eg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},tg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new he(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Rn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,kt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},ng=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},ig=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new he().setRGB(r[0],r[1],r[2],Rn),Promise.all(s)}},sg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},rg=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new he().setRGB(r[0],r[1],r[2],Rn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,kt)),Promise.all(s)}},og=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},ag=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},lg=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},cg=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},ug=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},df=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},hg=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Li.TRIANGLES&&c.mode!==Li.TRIANGLE_STRIP&&c.mode!==Li.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let x of h){let v=new Ke,m=new L,p=new qn,y=new L(1,1,1),w=new To(x.geometry,x.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,A),l.SCALE&&y.fromBufferAttribute(l.SCALE,A),w.setMatrixAt(A,v.compose(m,p,y));let b=null;for(let A in l)if(A==="_COLOR_0"){let T=l[A];w.instanceColor=new Xs(T.array,T.itemSize,T.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(b===null){let _=w.geometry;b=new Gt,b.name=_.name;for(let E in _.attributes)b.setAttribute(E,_.attributes[E]);for(let E in _.morphAttributes)b.morphAttributes[E]=_.morphAttributes[E];_.index!==null&&b.setIndex(_.index),b.morphTargetsRelative=_.morphTargetsRelative;for(let E of _.groups)b.addGroup(E.start,E.count,E.materialIndex);_.boundingBox!==null&&(b.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(b.boundingSphere=_.boundingSphere.clone()),b.drawRange.start=_.drawRange.start,b.drawRange.count=_.drawRange.count,b.userData=Object.assign({},_.userData),w.geometry=b}let T=l[A];b.setAttribute(A,new Xs(T.array,T.itemSize,T.normalized))}Ft.prototype.copy.call(w,x),this.parser.assignFinalMaterial(w),f.push(w)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},pb="glTF",nu=12,ub={JSON:1313821514,BIN:5130562},dg=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,nu),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pb)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-nu,r=new DataView(e,nu),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===ub.JSON){let c=new Uint8Array(e,nu+o,a);this.content=i.decode(c)}else if(l===ub.BIN){let c=nu+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fg=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=xg[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=xg[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=ul[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let x in f.attributes){let v=f.attributes[x],m=l[x];m!==void 0&&(v.normalized=m)}h(f)},a,c,Rn,d)})})}},pg=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},mg=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},ff=class extends as{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,x=e*c,v=x-c,m=-2*f+3*d,p=f-d,y=1-m,w=p-d+h;for(let b=0;b!==a;b++){let A=o[v+b+a],T=o[v+b+l]*u,_=o[x+b+a],E=o[x+b]*u;r[b]=y*A+w*T+m*_+p*E}return r}},qC=new qn,gg=class extends ff{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return qC.fromArray(r).normalize().toArray(r),r}},Li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ul={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hb={9728:mt,9729:dn,9984:xd,9985:il,9986:ko,9987:Ii},db={33071:Ti,33648:Fa,10497:Pr},X0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xg={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$C={CUBICSPLINE:void 0,LINEAR:So,STEP:Mo},q0={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function YC(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Io({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:us})),n.DefaultMaterial}function zo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function gs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function KC(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function jC(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ZC(n){let e,t=n.extensions&&n.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$0(t.attributes):e=n.indices+":"+$0(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+$0(n.targets[i]);return e}function $0(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function _g(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function JC(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var QC=new Ke,yg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new XC,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new Oc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Bc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Za(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return zo(r,a,s),gs(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Qs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=X0[s.type],a=ul[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ut(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=X0[s.type],c=ul[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,v,m;if(f&&f!==h){let p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,w=t.cache.get(y);w||(v=new c(a,p*f,s.count*f/u),w=new Eo(v,f/u),t.cache.add(y,w)),m=new Lr(w,l,d%f/u,x)}else a===null?v=new c(s.count*l):v=new c(a,d,s.count*l),m=new Ut(v,l,x);if(s.sparse!==void 0){let p=X0.SCALAR,y=ul[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new y(o[1],w,s.sparse.count*p),T=new c(o[2],b,s.sparse.count*l);a!==null&&(m=new Ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,E=A.length;_<E;_++){let k=A[_];if(m.setX(k,T[_*l]),l>=2&&m.setY(k,T[_*l+1]),l>=3&&m.setZ(k,T[_*l+2]),l>=4&&m.setW(k,T[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=hb[d.magFilter]||dn,u.minFilter=hb[d.minFilter]||Ii,u.wrapS=db[d.wrapS]||Pr,u.wrapT=db[d.wrapT]||Pr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==mt&&u.minFilter!==dn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,x){t.parse(d,f,x)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,x){let v=f;t.isImageBitmapLoader===!0&&(v=function(m){let p=new fn(m);p.needsUpdate=!0,f(p)}),t.load(Qs.resolveURL(d,r.path),v,void 0,x)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),gs(d,o),d.userData.mimeType=o.mimeType||JC(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ka,Un.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ya,Un.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Io}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let h=s[ct.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new he(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Rn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,kt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ci);let u=r.alphaMode||q0.OPAQUE;if(u===q0.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===q0.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==je&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==je&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==je){let h=r.emissiveFactor;a.emissive=new he().setRGB(h[0],h[1],h[2],Rn)}return r.emissiveTexture!==void 0&&o!==je&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),gs(h,r),t.associations.set(h,{materials:e}),r.extensions&&zo(s,h,r),h})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return fb(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=ZC(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=fb(new Gt,c,t),c.mode===Li.TRIANGLE_STRIP?d=d.then(f=>W0(f,Yc)):c.mode===Li.TRIANGLE_FAN&&(d=d.then(f=>W0(f,rl))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?YC(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,x=u.length;f<x;f++){let v=u[f],m=o[f],p,y=c[f];if(m.mode===Li.TRIANGLES||m.mode===Li.TRIANGLE_STRIP||m.mode===Li.TRIANGLE_FAN||m.mode===void 0){let w=r.isSkinnedMesh===!0,b=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");w&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=w&&b?new Ec(v,y):new Ne(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Li.LINES)p=new Ac(v,y);else if(m.mode===Li.LINE_STRIP)p=new Ao(v,y);else if(m.mode===Li.LINE_LOOP)p=new Rc(v,y);else if(m.mode===Li.POINTS)p=new qs(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&jC(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),gs(p,r),m.extensions&&zo(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,x=h.length;f<x;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&zo(s,h[0],r),h[0];let d=new Pe;r.extensions&&zo(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=h.length;f<x;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new An(Je.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new cs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),gs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Tc(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],x=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[x.input]:x.input,y=s.parameters!==void 0?s.parameters[x.output]:x.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(x),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],x=h[2],v=h[3],m=h[4],p=[];for(let w=0,b=d.length;w<b;w++){let A=d[w],T=f[w],_=x[w],E=v[w],k=m[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let I=i._createAnimationTracks(A,T,_,E,k);if(I)for(let U=0;U<I.length;U++)p.push(I[U])}let y=new Dc(r,void 0,p);return gs(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,QC)});for(let f=0,x=h.length;f<x;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,x=h[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new $a:c.length>1?u=new Pe:c.length===1?u=c[0]:u=new Ft,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),gs(u,r),r.extensions&&zo(i,u,r),r.matrix!==void 0){let h=new Ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Pe;i.name&&(r.name=s.createUniqueName(i.name)),gs(r,i),i.extensions&&zo(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(lb(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Un||d instanceof fn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Hr[r.path]===Hr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Hr[r.path]){case Hr.weights:u=js;break;case Hr.rotation:u=Zs;break;case Hr.translation:case Hr.scale:u=kr;break;default:i.itemSize===1?u=js:u=kr;break}let h=s.interpolation!==void 0?$C[s.interpolation]:So,d=this._getArrayFromAccessor(i);for(let f=0,x=l.length;f<x;f++){let v=new u(l[f]+"."+Hr[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=_g(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Zs?gg:ff;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function e3(n,e,t){let i=e.attributes,s=new ui;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=_g(ul[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let v=_g(ul[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new ei;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function fb(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=xg[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return at.workingColorSpace!==Rn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),gs(n,e),e3(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?KC(n,e.targets,t):n})}var vg={file:"assets.bin?v=89a0d01d43",index:{balustrade:[0,15536],barrier_living:[15536,20116],barrier_post_living:[35652,11460],barrier_post_spirit:[47112,11492],barrier_spirit:[58604,20116],bell_clapper:[78720,2792],bell_frame:[81512,16504],bell_gear:[98016,5308],bellstone:[103324,29840],bellstone_bands:[133164,10908],bellstone_feet:[144072,4628],bench:[148700,13864],bone_pile:[162564,9704],broken_clock:[172268,29656],candelabrum:[201924,9932],candles:[211856,7348],caretaker:[219204,16664],chapel:[235868,41936],coffin_broken:[277804,9680],collapsed_tomb:[287484,16892],conservatory:[304376,69708],crypt_column:[374084,5660],crypt_door:[379744,36100],dead_tree_big:[415844,19052],dead_tree_small:[434896,8260],entrance_stairs:[443156,13976],fence:[457132,7564],floating_rock:[464696,9280],flowerbed:[473976,24284],fountain:[498260,40560],gargoyle:[538820,18512],gate:[557332,24188],glowbloom:[581520,28284],grand_sarcophagus:[609804,25072],grave_a:[634876,5116],grave_b:[639992,5216],grave_c:[645208,4440],gravestone_cracked:[649648,7356],great_bell:[657004,19032],half_wall:[676036,8244],hedge:[684280,9216],lamp:[693496,6276],lantern:[699772,5536],lure_brass:[705308,28208],lure_brass_flame:[733516,3980],lure_paper:[737496,28268],lure_spirit:[765764,29304],lure_spirit_core:[795068,5932],lure_spirit_halo:[801e3,7604],marble_post:[808604,6376],marble_rail:[814980,11316],marble_stairs:[826296,12284],marble_wall:[838580,7860],memorial_relief:[846440,7948],obelisk:[854388,6460],open_grave:[860848,13040],ossuary_wall:[873888,44092],parapet:[917980,9536],parapet_broken:[927516,11104],pickup_heart:[938620,11676],pickup_hourglass:[950296,18352],pickup_magnet:[968648,16440],pickup_parcel:[985088,27720],pickup_shield:[1012808,21256],pillar:[1034064,2392],portal_arch:[1036456,48868],ritual_banner:[1085324,7688],rosebush:[1093012,8144],rubble:[1101156,5152],ruined_gate:[1106308,22864],sarcophagus:[1129172,12548],signal_brazier:[1141720,15732],soul_flame:[1157452,4316],soul_orb:[1161768,3768],soul_shrine:[1165536,25924],spawn_alcove:[1191460,23032],spellbook_book:[1214492,27024],spellbook_runes:[1241516,7428],spellbook_sigil:[1248944,11292],spirit_bell:[1260236,15908],spirit_bell_tongue:[1276144,6684],spirit_bloom:[1282828,14076],spirit_bloom_petal:[1296904,4272],spirit_bramble:[1301176,12360],spirit_choir_core:[1313536,10472],spirit_choir_skull:[1324008,10804],spirit_digger:[1334812,19996],spirit_digger_shovel:[1354808,4256],spirit_mask:[1359064,13132],spirit_mask_ribbon:[1372196,3596],spirit_moth:[1375792,22244],spirit_moth_wing:[1398036,8052],spirit_mourner:[1406088,16800],spirit_mourner_veil:[1422888,9412],spirit_raven:[1432300,11660],spirit_raven_wing:[1443960,4560],spirit_shackle_ball:[1448520,10460],spirit_shackle_link:[1458980,4668],spirit_shackled:[1463648,13484],spirit_vessel:[1477132,14564],spirit_wick:[1491696,13772],spirit_wick_flame:[1505468,5912],stained_glass:[1511380,45184],statue_mourner:[1556564,19032],topiary:[1575596,9928],tower_window:[1585524,18400],tree:[1603924,13996],urn:[1617920,7176],wall_ruin:[1625096,15784],wanderer:[1640880,7676],ward_crystal:[1648556,3356],ward_pillar:[1651912,14268],ward_pillar_broken:[1666180,13280],ward_pillar_damaged:[1679460,16720],warden_body:[1696180,16572],warden_halo:[1712752,6888],warden_lantern:[1719640,6624],warden_link:[1726264,2356],weeping_angel:[1728620,30292],willow:[1758912,22252],wisp:[1781164,7320]}};var t3=new hf,wt={};function n3(n,{cast:e=!0,receive:t=!0}={}){return n.traverse(i=>{if(!i.isMesh)return;let s=i.material,r=s.emissive&&s.emissive.r+s.emissive.g+s.emissive.b>.01,o=new Ri({color:s.color.clone(),gradientMap:zr,emissive:r?s.color.clone():new he(0)});r&&(o.emissiveIntensity=1.15),i.material=o,i.castShadow=e,i.receiveShadow=t,i.geometry.computeVertexNormals()}),n}async function mb(){let n=await(await fetch(vg.file)).arrayBuffer();await Promise.all(Object.entries(vg.index).map(([e,[t,i]])=>new Promise((s,r)=>t3.parse(n.slice(t,t+i),"",o=>{wt[e]=n3(o.scene),s()},r))))}var gb=null,Mg=n=>{gb=n};function Y(n,e,t,i=0,s=1,r=gb||Le){let o=wt[n].clone(!0);return o.position.set(e,0,t),o.rotation.y=i,o.scale.setScalar(s),r.add(o),o}function xb(n){n.traverse(e=>{if(e.isMesh&&e.material)for(let t of[].concat(e.material))t.dispose()})}function Sg(n){return n.traverse(e=>{e.isMesh&&(e.material=e.material.clone())}),n}var i3=n=>new jt({uniforms:{color:{value:new he(n)},thick:{value:.045},opacity:{value:1}},vertexShader:"uniform float thick; void main(){ vec3 p = position + normal * thick; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",fragmentShader:"uniform vec3 color; uniform float opacity; void main(){ gl_FragColor = vec4(pow(color, vec3(2.2)), opacity); }",side:Cn,transparent:!0});function iu(n,e=1183258){let t=i3(e),i=[];n.traverse(s=>{s.isMesh&&!s.userData.outline&&i.push(s)});for(let s of i){let r=new Ne(s.geometry,t);r.userData.outline=!0,r.castShadow=!1,s.add(r)}return t}var s3=(()=>{let n=document.createElement("canvas");n.width=n.height=16;let e=n.getContext("2d");for(let i=0;i<16;i++)for(let s=0;s<16;s++){let r=Math.hypot(s-7.5,i-7.5)/8;r<1&&(e.fillStyle=`rgba(14,8,22,${r<.7?.6:.35})`,e.fillRect(s,i,1,1))}let t=new Yn(n);return t.magFilter=t.minFilter=mt,t})(),bg=new Map,r3=new je({map:s3,transparent:!0,depthWrite:!1});function su(n){bg.has(n)||bg.set(n,new Lt(n,n));let e=new Ne(bg.get(n),r3);return e.rotation.x=-Math.PI/2,e.position.y=.03,e.renderOrder=1,e}var xs=new Pe;xs.name="set:old_churchyard";Le.add(xs);function o3(){let e=document.createElement("canvas");e.width=e.height=384;let t=e.getContext("2d"),i=7,s=()=>(i=i*16807%2147483647)/2147483647;t.fillStyle="#463a52",t.fillRect(0,0,384,384);let r=384/32;for(let c=0;c<2600;c++)t.fillStyle=["#463a4c","#41384a","#4a4148","#52493f","#3f4636"][Math.floor(s()*5)],t.fillRect(Math.floor(s()*384),Math.floor(s()*384),2+Math.floor(s()*3),2);let o=384/2,a=384/2+1*r;for(let c=0;c<384;c+=6)for(let u=c/6%2?0:4;u<384;u+=9){let h=(u-o)/(8.2*r),d=(c-a)/(7.2*r);if(h*h+d*d>1+s()*.25)continue;let x=Math.floor(s()*3);t.fillStyle=["#6a5a6e","#62536a","#715f75"][x],t.fillRect(u,c,8,5),t.fillStyle="#7c6a80",t.fillRect(u,c,8,1)}for(let c=a+7*r;c<384;c+=6)for(let u=o-2*r+(c/6%2?0:4);u<o+2*r;u+=9)t.fillStyle="#56485b",t.fillRect(u,c,8,5),t.fillStyle="#665669",t.fillRect(u,c,8,1);for(let c=0;c<260;c++){let u=Math.floor(s()*384),h=Math.floor(s()*384);t.fillStyle=["#b96d48","#c4503a","#e08a3c","#626a45","#6f7a4a"][Math.floor(s()*5)],t.fillRect(u,h,2,2),s()<.5&&t.fillRect(u+1,h-1,1,1)}let l=new Yn(e);return l.magFilter=mt,l.minFilter=mt,l.colorSpace=kt,l}var pf=new Ne(new Lt(32,32),new Ri({map:o3(),gradientMap:zr}));pf.rotation.x=-Math.PI/2;pf.position.z=-1;pf.receiveShadow=!0;xs.add(pf);var mf=new Ne(new Lt(120,120),new Ri({color:2892854,gradientMap:zr}));mf.rotation.x=-Math.PI/2;mf.position.y=-.02;mf.receiveShadow=!0;Le.add(mf);var Gr={lamps:[],chapel:null};function _b(){Mg(xs);let n=11.6,e=-9.6,t=9.6,i=(m,p,y,w,b)=>{let A=Math.hypot(y-m,w-p),T=Math.round(A/3.2),_=Math.atan2(-(w-p),y-m);for(let E=0;E<=T;E++){let k=E/T,I=m+(y-m)*k,U=p+(w-p)*k;if(Y("pillar",I,U),E<T){let z=I+(y-m)/T/2,X=U+(w-p)/T/2;(!b||!b(z,X))&&Y("fence",z,X,_,.95)}}};i(-n,e,n,e,m=>Math.abs(m)<2.5),i(-n,t,n,t,m=>Math.abs(m)<1.7),i(-n,e,-n,t),i(n,e,n,t),Y("lamp",-2.2,t+.1),Y("lamp",2.2,t+.1),Y("chapel",0,-12.2,0,.82),Gr.chapel=new xt(Ce.amber,18,9,1.6),Gr.chapel.position.set(0,2.4,-9.6),xs.add(Gr.chapel),Y("tree",-13.2,-10.8,.4,1.05),Y("tree",13.4,-10.4,2,1.15),Y("tree",-14.5,4.5,1.2,.9),Y("tree",14.6,6.5,3,.85);for(let[m,p]of[[-9.6,-7.4],[9.6,-7.4],[-9.6,7.6],[9.6,7.6]]){Y("lamp",m,p);let y=new xt(Ce.amber,14,7.5,1.6);y.position.set(m,2.1,p),xs.add(y),Gr.lamps.push(y)}for(let[m,p]of[[-2.2,t+.1],[2.2,t+.1]]){let y=new xt(Ce.amber,8,5,1.6);y.position.set(m,2.1,p),xs.add(y),Gr.lamps.push(y)}let s=11,r=()=>(s=s*16807%2147483647)/2147483647,o=(m,p)=>{let y=m/8.2,w=(p+1)/7.2;return y*y+w*w<1.12||Math.abs(m)<2.4&&p>3.6},a=(m,p)=>{let y=m,w=p;for(let b=0;b<12&&o(y,w);b++){let A=Math.hypot(y,w+1)||1;y+=y/A*.55,w+=(w+1)/A*.55}return[y,w]},l=[[-8.8,-5.6],[-7.4,-7.4],[-9.6,-2.8],[-8.6,.4],[-9.8,3.2],[-8.2,5.4],[-7.2,7.2],[9,-5.8],[7.6,-7.6],[9.8,-2.2],[8.6,1],[9.6,3.8],[8,6],[6.8,7.4],[-5.4,-8.4],[5.2,-8.6]];for(let[m,p]of l){let[y,w]=a(m+(r()-.5)*.35,p+(r()-.5)*.3),b=["grave_a","grave_a","grave_b","grave_c"][Math.floor(r()*4)];Y(b,y,w,(r()-.5)*.5,.85+r()*.3)}let c=new Lt(.22,.16),u=new Ri({gradientMap:zr}),h=new To(c,u,140),d=new Ke,f=new qn,x=new Vi,v=[12152136,12865594,14715452,9321022].map(m=>new he(m));for(let m=0;m<140;m++){let p=(r()-.5)*24,y=(r()-.5)*20-.5;x.set(-Math.PI/2,0,r()*6.28),f.setFromEuler(x),d.compose(new L(p,.02,y),f,new L(1,1,1)),h.setMatrixAt(m,d),h.setColorAt(m,v[Math.floor(r()*4)])}h.receiveShadow=!0,xs.add(h),Mg(null)}var Zt={};function yb(){let n=new Pe;Le.add(n);let e=wt.caretaker.clone(!0);e.scale.setScalar(cl),e.traverse(c=>{c.isMesh&&(c.castShadow=!1)}),n.add(e);let t=iu(e),i=wt.lantern.clone(!0);i.position.set(.42,.18,.12),i.scale.setScalar(1.15),i.traverse(c=>{c.isMesh&&(c.castShadow=!1)}),e.add(i),iu(i);let s=new xt(Ce.amber,10,6,1.5);s.position.set(.42,.6,.2),e.add(s);let r=su(1.7);Le.add(r);let o=new je({color:Ce.parchment,transparent:!0,opacity:.7,depthWrite:!1}),a=new Pe;for(let c=0;c<9;c++){let u=new Ne(new Lt(.22,.22),o);u.rotation.x=-Math.PI/2,u.position.y=.05,a.add(u)}let l=new Ne(new ti(.28,.42,4),o);l.rotation.x=-Math.PI/2,l.position.y=.05,a.add(l),Le.add(a),Object.assign(Zt,{player:n,body:e,outline:t,lantern:i,lanternLight:s,shadow:r,dashGuide:a,dashGuideMat:o})}var hl=.7,vb=1.1,bb=new he(16758875),Mb=new he(8250367),Sb=new he(9071320),a3=new he(6277360),l3=[.22,.44,.66],c3=new he(15134200);function wb(n){return n.traverse(e=>{if(!e.isMesh)return;e.material=e.material.clone();let t=e.material;t.userData.keep=!0,t.color.copy(c3),t.map&&(t.map=null),"vertexColors"in t&&(t.vertexColors=!1),t.emissive&&(t.emissive.set(3820138),t.emissiveIntensity=1),"metalness"in t&&(t.metalness=.6,t.roughness=.35)}),n}var Eb=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)};function u3(n){let t=Math.floor(n/4.6),i=t*4.6+1.2+Eb(t)*2.4,s=n-i;return s<0||s>.6?{e:0,dir:1}:{e:s<.04?s/.04:Math.pow(1-(s-.04)/.56,2),dir:Eb(t+.5)<.5?-1:1}}function Tb(n){let e=u3(n),t=Math.sin(n*.45)*.55,i=Math.sin(n*.9)*.25,s=Math.cos(n*.45)*.45*.55;return{x:t,z:i,y:Math.sin(n*1.6)*.12+Math.sin(n*.53)*.05,lean:-s*.35,pitch:.04+Math.sin(n*.7)*.03,turn:Math.sin(n*.31)*.12+e.dir*e.e*.38,tilt:Math.sin(n*.37)*.07+e.dir*e.e*.12,breath:1+Math.sin(n*1.1)*.035,tw:e.e}}var h3="clamp((1.9 - position.y) / 1.9, 0.0, 1.0)";function gf(n,e,t,{weight:i=h3,amp:s=.13,speed:r=1}={}){let o=`
  #include <begin_vertex>
  {
    float w = ${i}; w = w * w;
    float a = atan(position.z, position.x);
    float tt = uTime * ${r.toFixed(3)};
    transformed.x += sin(tt * 2.1 + position.y * 3.1 + a * 3.0) * ${s.toFixed(3)} * w;
    transformed.z += cos(tt * 1.7 + position.y * 2.6 + a * 2.0) * ${s.toFixed(3)} * w;
    transformed.y += sin(tt * 2.9 + a * 4.0) * ${(s*.4).toFixed(3)} * w;
  }`;return n.onBeforeCompile=a=>{a.uniforms.uTime=e,a.vertexShader=`uniform float uTime;
`+a.vertexShader.replace("#include <begin_vertex>",o)},n.customProgramCacheKey=()=>t+i+s+r,n}var Ho=n=>Math.max(0,Math.min(1,n)),dl=n=>n*n*(3-2*n),wg=()=>({sx:1,sy:1,y:0,lean:0,pitch:0,halo:0,haloScale:1,flat:0,lift:0,pull:0,back:0,lash:1,glow:0,shake:0}),d3={coil:{dur:.9,fn(n,e){let t=dl(n);e.sy=1-.2*t,e.sx=1+.1*t,e.pitch=.3*t,e.back=t,e.pull=.25*t,e.halo=-n*2,e.glow=1.4*t,e.lash=1-.5*t,e.shake=.04*t}},sprint:{dur:1/0,fn(n,e){let t=dl(Ho(n/.15));e.sy=1-.15*t,e.sx=1+.08*t,e.flat=1.1*t,e.lash=1+1.5*t,e.glow=.8*t,e.halo=n*10}},toll:{dur:.95,fn(n,e){let t=Ho(n/.22),i=dl(Ho((n-.22)/.36)),s=dl(Ho((n-.6)/.4)),r=i*(1-s);e.y=-.5*t*(1-i),e.sy=1-.25*t*(1-i)+.08*r,e.sx=1+.12*t*(1-i),e.lift=r,e.pull=r,e.haloScale=1+.3*r,e.glow=3*Math.exp(-(((n-.6)/.08)**2))+r}},stagger:{dur:.6,fn(n,e){let t=1-n;e.pitch=-.45*t*t,e.lean=Math.sin(n*30)*.18*t,e.sy=1-.12*Math.sin(Math.PI*Math.min(1,n*2)),e.lash=1+3*t,e.halo=Math.sin(n*40)*.6*t,e.glow=2*t,e.shake=.08*t}},rage:{dur:3,fn(n,e){let t=dl(Ho(n/.15)),i=dl(Ho((n-.85)/.15)),s=t*(1-i);e.y=.7*s,e.sy=1+.18*s,e.sx=1-.08*s,e.pitch=-.2*s,e.lift=s,e.pull=-.6*s,e.halo=n*14,e.haloScale=1+.45*s,e.glow=3*s+Math.sin(n*60)*.4*s,e.shake=.05*s,e.lash=1+s}}};function Eg(n,{decoy:e=!1}={}){let t=new Pe;t.name="warden";let i=new Pe;i.scale.setScalar(vb),t.add(i);let s=new Pe;i.add(s);let r=n("warden_body");r.position.y=hl,s.add(r);let o={value:0};r.traverse(p=>{p.isMesh&&(p.material=gf(p.material.clone(),o,"warden-flow"))});let a=n("warden_halo");a.position.set(0,hl+3.15,-.38),s.add(a);let l=l3.map((p,y)=>{let w=new Pe;w.scale.setScalar(vb),t.add(w);let b=new Pe;w.add(b);let A={value:0},T=gf(new je({color:Sb,transparent:!0,opacity:.24-y*.065,depthWrite:!1}),A,"warden-ghost");return r.traverse(_=>{if(_.isMesh){let E=new Ne(_.geometry,T);E.position.y=hl,E.renderOrder=-1,b.add(E)}}),{g:w,inner:b,u:A,mat:T,lag:p}}),c=[];for(let p of[-1,1]){let y=new Pe;s.add(y);let w=[];for(let _=0;_<4;_++){let E=wb(n("warden_link"));E.scale.setScalar(.85),y.add(E),w.push(E)}let b=new Pe;y.add(b);let A=n("warden_lantern");A.scale.setScalar(1.25),b.add(A);let T=wb(n("warden_link"));T.scale.setScalar(.55),T.position.set(0,-1.45,0),T.rotateY(Math.PI/2),b.add(T),c.push({s:p,links:w,pivot:b,lantern:A})}let u=[];t.traverse(p=>{!p.isMesh||!p.material.emissive||!p.material.emissive.getHex()||p.material.userData.keep||(p.material=p.material.clone(),u.push(p.material))});let h=new Ne(new Wi(1.4,20),new je({color:919574,transparent:!0,opacity:.45,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.03,t.add(h);let d=new L(0,1,0),f=new L,x=new Ro(new L,new L,new L),v=(p,y,w,b=null)=>{p.position.set(w.x,w.y,w.z),y.rotation.set(w.pitch,w.turn,w.lean+w.tilt);let A=b?b.sx:1,T=b?b.sy:1;y.scale.set(A/Math.sqrt(w.breath),w.breath*T,A/Math.sqrt(w.breath))},m={root:t,rig:i,body:r,halo:a,sides:c,glows:u,realm:0,vel:new ne,mods:wg(),anim:null,animT:0,setRealm(p){m.realm=p;for(let y of u)y.color.copy(p?Mb:bb),y.emissive.copy(p?Mb:bb);for(let y of l)y.mat.color.copy(p?a3:Sb)},setAnim(p){m.anim=p?d3[p]??null:null,m.animT=0,m.animName=m.anim?p:"",m.anim||(m.mods=wg())},stepAnim(p){if(!m.anim)return;m.animT+=p;let y=m.anim.dur,w=Number.isFinite(y)?Ho(m.animT/y):m.animT;m.mods=wg(),m.anim.fn(w,m.mods),Number.isFinite(y)&&m.animT>=y&&m.setAnim(null)},tick(p){let y=Tb(p),w=m.vel,b=m.mods;y.x+=Math.sin(p*90)*b.shake,y.z+=Math.cos(p*77)*b.shake,y.y+=b.y,y.lean+=b.lean,y.pitch+=b.pitch,y.lean-=Je.clamp(w.x*.045,-.5,.5),y.pitch+=Je.clamp(w.y*.04,-.4,.4),o.value=p,v(i,s,y,b),a.rotation.z=p*.45+y.tw*1.4+b.halo,a.rotation.x=Math.sin(p*.8)*.14+b.flat,a.scale.setScalar((1+Math.sin(p*2)*.04+y.tw*.08)*b.haloScale);for(let T of l)v(T.g,T.inner,Tb(p-T.lag)),T.u.value=p-T.lag,T.g.position.x-=Je.clamp(w.x*T.lag*.5,-3,3),T.g.position.z-=Je.clamp(w.y*T.lag*.5,-3,3);for(let{s:T,links:_,pivot:E,lantern:k}of c){let I=Math.sin(p*1.3+T*.9-.4)*.22*b.lash;x.v0.set(T*.7,hl+2.75,-.1);let U=Je.clamp(w.x*.12,-1.5,1.5),z=Je.clamp(w.y*.12,-1.5,1.5);x.v1.set(T*(1.7+I*.4)*(1-b.pull*.5)-U*.5,hl+1.7+Math.sin(p*1.9+T)*.12+b.lift*1,.05+I-b.back*.4-z*.5),x.v2.set(T*(2.35+Math.sin(p*.8+T)*.08-b.pull*1.9)-U,hl+2+Math.sin(p*1.3+T*2)*.1+b.lift*1.8,.15+I*.6-b.back*.8-z),_.forEach((X,D)=>{let q=(D+.5)/_.length;X.position.copy(x.getPoint(q)),X.quaternion.setFromUnitVectors(d,x.getTangent(q,f).normalize()),D%2&&X.rotateY(Math.PI/2)}),E.position.copy(x.v2),E.rotation.set(Math.sin(p*1.5+T)*.18*b.lash,0,Math.sin(p*1.2+T*.7-.6)*.22*T*b.lash),k.rotation.y=Math.sin(p*.9+T)*.5}let A=.85+.15*Math.sin(p*13)*Math.sin(p*7.3)+y.tw*.6;for(let T of u)T.emissiveIntensity=A+b.glow}};if(e){for(let p of l)p.g.visible=!1;h.visible=!1,t.traverse(p=>{p.isMesh&&p.material&&p!==h&&(p.material=p.material.clone(),p.material.transparent=!0,p.material.opacity=.4,p.material.depthWrite=!1)}),u.length=0,t.traverse(p=>{p.isMesh&&p.material.emissive&&p.material.emissive.getHex()&&!p.material.userData.keep&&u.push(p.material)}),t.visible=!1}return m.setRealm(0),m.tick(0),m}var Ab=Math.PI*2,Yi=n=>Math.sin(n)*.6+Math.sin(n*2.3+1.7)*.3+Math.sin(n*5.1+.4)*.1;function _s(n,e=.5){let t=new Ne(new Wi(e,16),new je({color:919574,transparent:!0,opacity:.4,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.02,n.add(t),t}function fl(n,e,t,i){return n.traverse(s=>{s.isMesh&&(s.material=gf(s.material.clone(),e,t,i))}),n}function ru(n){let e=[];return n.traverse(t=>{t.isMesh&&t.material.emissive?.getHex()&&(t.material=t.material.clone(),e.push(t.material))}),e}var Rb=(n,e,t,i)=>(n.position.set(e,t,i),n),gn=(n,e,t,i)=>{let s=new Pe;return s.position.set(e,t,i),n.add(s),s},ou={mourner:{name:"Veiled Mourner",level:"last_ward",role:"slow, tanky chaser",build(n,e=0){let t=new Pe,i=gn(t,0,0,0),s={value:0},r=fl(n("spirit_mourner"),s,"sp-mourner",{weight:"clamp((1.0 - position.y) / 1.0, 0.0, 1.0)",amp:.08});i.add(r);let o=gn(i,0,1.6,.04);return o.add(fl(n("spirit_mourner_veil"),s,"sp-veil",{weight:"clamp(-position.y / 1.5, 0.0, 1.0)",amp:.12,speed:.8})),_s(t,.45),{root:t,tick(a){a+=e,s.value=a,i.position.y=.12+Math.sin(a*1.1)*.06,i.rotation.z=Math.sin(a*.6)*.05,i.rotation.x=.06+Math.sin(a*.4)*.04,o.rotation.x=-.15-Math.sin(a*1.4)*.1,o.rotation.z=Yi(a*.7)*.06}}}},moth:{name:"Lantern Moth",level:"old_churchyard",role:"fast, erratic flier",build(n,e=0){let t=new Pe,i=gn(t,0,0,0);i.add(n("spirit_moth"));let s=[-1,1].map(o=>{let a=gn(i,o*.1,.76,.08),l=n("spirit_moth_wing");return l.scale.x=o,a.add(l),{p:a,s:o}}),r=ru(i);return _s(t,.35),{root:t,tick(o){o+=e;let a=Math.sin(o*16+Math.sin(o*3)*.8);for(let{p:l,s:c}of s)l.rotation.z=c*(.15+a*.65),l.rotation.y=c*Math.sin(o*16)*.12;i.position.set(Yi(o*1.3)*.2,.35+Math.abs(Math.sin(o*4))*.12+Yi(o*2.1)*.06,Yi(o*1.1+4)*.15),i.rotation.set(.15+a*.05,Yi(o*.9)*.6,Yi(o*1.7)*.15);for(let l of r)l.emissiveIntensity=.8+.4*(.5+.5*Math.sin(o*5))}}}},bell:{name:"Bell Imp",level:"bell_tower",role:"rings out shockwave pulses",build(n,e=0){let t=new Pe,i=gn(t,0,1.7,0),s=Rb(n("spirit_bell"),0,-1.28,0);i.add(s);let r=gn(i,0,-.35,0);return r.add(n("spirit_bell_tongue")),_s(t,.45),{root:t,tick(o){o+=e;let a=Math.sin(o*2.4)*.35*(.6+.4*Math.sin(o*.5));i.rotation.z=a,i.rotation.x=Math.sin(o*1.3)*.08,r.rotation.z=-Math.sin(o*2.4-.9)*.45,i.position.y=1.7+Math.sin(o*1.2)*.08}}}},digger:{name:"Gravedigger Shade",level:"hollow_grounds",role:"leaves lingering pits",build(n,e=0){let t=new Pe,i={value:0},s=gn(t,0,.05,0);s.add(fl(n("spirit_digger"),i,"sp-digger",{weight:"clamp((0.6 - position.y) / 0.6, 0.0, 1.0)",amp:.07}));let r=gn(s,0,.82,.5);return r.add(n("spirit_digger_shovel")),_s(t,.5),{root:t,tick(o){o+=e,i.value=o;let a=o/2.4%1,l=a<.45?a/.45:0,c=a>=.45&&a<.6?(a-.45)/.15:a>=.6?1:0,u=a>=.7?Math.sin((a-.7)/.3*Math.PI):0;r.rotation.x=-.9*l*(1-c)+.55*c-1*u,s.rotation.x=.1+.25*c-.2*u,s.position.y=.05+Math.sin(o*1.5)*.03-.06*c}}}},wick:{name:"Wickling",level:"old_churchyard",role:"leaves a short burning trail",build(n,e=0){let t=new Pe,i=gn(t,0,0,0);i.add(n("spirit_wick"));let s=gn(i,0,.92,0);s.add(n("spirit_wick_flame"));let r=ru(s);return _s(t,.4),{root:t,tick(o){o+=e,i.rotation.z=Math.sin(o*1.1)*.08,i.scale.set(1+Math.sin(o*1.6)*.03,1-Math.sin(o*1.6)*.03,1),s.rotation.z=-i.rotation.z*1.6+Yi(o*6)*.12,s.rotation.x=Yi(o*5+2)*.1,s.scale.set(1+Yi(o*9)*.08,1+Yi(o*7+1)*.2,1);for(let a of r)a.emissiveIntensity=.85+Yi(o*11)*.2}}}},choir:{name:"Ossuary Choir",level:"catacombs",role:"skulls orbit as a moving shield",build(n,e=0){let t=new Pe,i=gn(t,0,0,0);i.add(n("spirit_choir_core"));let s=[0,1,2].map(a=>{let l=n("spirit_choir_skull");return t.add(l),l}),r=ru(t);_s(t,.5);let o=!1;return{root:t,shatter(){o=!0;for(let a of s)a.visible=!1},tick(a){a+=e,i.position.y=Math.sin(a*1.4)*.06,i.scale.setScalar((1+Math.sin(a*3)*.06)*(o?1.15:1)),s.forEach((l,c)=>{let u=a*1.3+c*Ab/3;l.position.set(Math.cos(u)*.48,.78+Math.sin(a*2.2+c*2)*.12,Math.sin(u)*.48),l.rotation.set(Math.sin(a*6+c)*.15,-u+Math.PI/2,Math.sin(a*3+c)*.1)});for(let l of r)l.emissiveIntensity=.8+.3*Math.sin(a*3)}}}},raven:{name:"Raven Wraith",level:"bell_tower",role:"swoops in straight lines",build(n,e=0){let t=new Pe,i={value:0},s=gn(t,0,0,0);s.add(fl(n("spirit_raven"),i,"sp-raven",{weight:"clamp((0.55 - position.y) / 0.55, 0.0, 1.0)",amp:.08}));let r=[-1,1].map(o=>{let a=gn(s,o*.15,.78,.02),l=n("spirit_raven_wing");return l.scale.x=o,a.add(l),{p:a,s:o}});return _s(t,.45),{root:t,tick(o){o+=e,i.value=o;let a=Math.sin(o*.9)>-.2?1:.15,l=Math.sin(o*9)*a;for(let{p:h,s:d}of r)h.rotation.z=d*(-.1+l*.7+(1-a)*-.25);s.position.y=.3+l*.06+Math.sin(o*.9)*.08;let c=Math.floor(o/1.7),u=Math.sin(c*12.9898)*.6;s.rotation.y+=(u-s.rotation.y)*.25,s.rotation.x=.1-l*.05}}}},bloom:{name:"Bloom Wraith",level:"forgotten_gardens",role:"roots in place, sprays pollen shots",build(n,e=0){let t=new Pe,i=gn(t,0,0,0);i.add(n("spirit_bloom"));let s=gn(i,0,1.05,.08),r=[0,1,2,3,4].map(a=>{let l=gn(s,0,0,0);l.rotation.y=a*Ab/5;let c=gn(l,0,-.04,.1);return c.add(n("spirit_bloom_petal")),c}),o=ru(i);return _s(t,.5),{root:t,tick(a){a+=e;let l=.5+.5*Math.sin(a*1.2);for(let c of r)c.rotation.x=.35+l*.95;i.rotation.z=Math.sin(a*.8)*.07,i.rotation.x=Math.sin(a*.6+1)*.05,s.rotation.y=a*.3;for(let c of o)c.emissiveIntensity=.7+l*.5}}}},shackled:{name:"Shackled",level:"hollow_grounds",role:"slow, but its ball sweeps an arc",build(n,e=0){let t=new Pe,i={value:0},s=gn(t,0,0,0);s.add(fl(n("spirit_shackled"),i,"sp-shackled",{weight:"clamp((0.7 - position.y) / 0.7, 0.0, 1.0)",amp:.09}));let r=n("spirit_shackle_ball");t.add(r);let o=Array.from({length:9},()=>{let h=n("spirit_shackle_link");return h.scale.setScalar(1.6),t.add(h),h});_s(t,.5);let a=new Ro(new L,new L,new L),l=new L(0,1,0),c=new L,u=new L;return{root:t,tick(h){h+=e,i.value=h;let d=h/2.6%1,f=Math.sin(Math.min(1,d/.6)*Math.PI),x=d>.55&&d<.75?(d-.55)/.2:d>=.75?1:0;s.rotation.x=.05+f*.3,s.position.z=f*.18,s.position.y=.1+Math.sin(h*1.3)*.04,r.position.set(1.15,0,-1.05+x*.3),r.rotation.x=x*1.2,u.set(.55,.64,.2).applyEuler(s.rotation).add(s.position);let v=new L(1.15,.42,-1.05+x*.3);a.v0.copy(u),a.v2.copy(v),a.v1.copy(u).lerp(v,.5).setY(.15+f*.3),o.forEach((m,p)=>{let y=(p+.5)/o.length;m.position.copy(a.getPoint(y)),m.quaternion.setFromUnitVectors(l,a.getTangent(y,c).normalize()),p%2&&m.rotateY(Math.PI/2)})}}}},mask:{name:"Hollow Mask",level:"last_ward",role:"blinks between realms",build(n,e=0){let t=new Pe,i={value:0},s=gn(t,0,1.1,0);s.add(n("spirit_mask"));for(let[o,a,l,c,u]of[[-.22,.12,-.5,-.5,.95],[.22,.12,.5,.5,.95],[-.12,-.15,-.2,-.22,1.1],[.12,-.15,.2,.22,1.05],[0,.25,0,0,.8]]){let h=fl(n("spirit_mask_ribbon"),i,"sp-ribbon",{weight:"clamp(-position.y, 0.0, 1.0)",amp:.16,speed:.9});h.scale.setScalar(u),h.rotation.set(-.9,l,c),s.add(Rb(h,o,a,-.1))}let r=ru(s);return _s(t,.35),{root:t,tick(o){o+=e,i.value=o,s.position.y=1.1+Math.sin(o*1)*.1;let a=Math.floor(o/2.3),l=Math.sin(a*78.233)*.4,c=o/2.3%1;s.rotation.z=c<.12?l*c/.12:l*Math.max(0,1-(c-.12)/.6),s.rotation.y=Math.sin(o*.5)*.35,s.rotation.x=Math.sin(o*.7)*.08;for(let u of r)u.emissiveIntensity=.7+.5*Math.max(0,Math.sin(o*2))}}}}},Hk=Object.keys(ou);var Cb=1234567,it=()=>(Cb=Cb*16807%2147483647)/2147483647,Ki=n=>Math.sin(n)*.6+Math.sin(n*2.3+1.7)*.3+Math.sin(n*5.1+.4)*.1,au=n=>{for(let e=n;e;e=e.parent)if(!e.visible)return!1;return!0},f3=(()=>{let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createImageData(64,64);for(let r=0;r<64;r++)for(let o=0;o<64;o++){let a=Math.hypot(o+.5-32,r+.5-32)/32,l=a>=1?0:Math.round(Math.pow(1-a,1.8)*5)/5;i.data.set([255,255,255,l*255],(r*64+o)*4)}t.putImageData(i,0,0);let s=new Yn(e);return s.magFilter=s.minFilter=mt,s})(),Ib={candle:n=>.86+Ki(n*11)*.12+Ki(n*23)*.04,lamp:n=>.93+Ki(n*6)*.05-(Math.sin(n*.37)>.97?.25:0),brazier:n=>.82+Ki(n*5)*.16+Ki(n*13)*.08,magic:n=>.85+Math.sin(n*1.3)*.15,window:n=>.97+(Math.sin(n*.21)>.985?-.3*Math.abs(Math.sin(n*40)):0),steady:()=>1},Pb=new Set(["candle","lamp","brazier","window"]),Tg=[],Ag=[];function At(n,e,t,i,{color:s=16758875,size:r=1.2,kind:o="candle",opacity:a=.55}={}){let l=new qa({map:f3,color:s,transparent:!0,opacity:a,blending:hs,depthWrite:!1}),c=new wc(l);return c.position.set(e,t,i),c.scale.setScalar(r),c.renderOrder=6,n.add(c),Tg.push({s:c,kind:o,size:r,opacity:a,phase:it()*100}),c}function _f(n,e="lamp"){return Ag.push({L:n,kind:e,base:n.intensity,phase:it()*100}),n}var yf=1400,or=new Gt,xf=new Float32Array(yf*3),lu=new Float32Array(yf*4),Nb=new Float32Array(yf);or.setAttribute("position",new Ut(xf,3));or.setAttribute("color",new Ut(lu,4));or.setAttribute("size",new Ut(Nb,1));or.setDrawRange(0,0);var p3=new jt({vertexShader:"attribute float size; attribute vec4 color; varying vec4 vC; void main(){ vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_PointSize = size; }",fragmentShader:"varying vec4 vC; void main(){ gl_FragColor = vec4(vC.rgb * vC.a * 1.6, vC.a); }",transparent:!0,depthWrite:!1,blending:hs}),Rg=new qs(or,p3);Rg.frustumCulled=!1;Rg.renderOrder=7;Le.add(Rg);var rr=[],zn=n=>new he(n).convertSRGBToLinear(),m3={ember(n,e,t){n.vx+=Ki(t*3+n.k)*e*.8,n.vz+=Ki(t*2.7+n.k*2)*e*.8,n.vy-=e*.15},firefly(n,e,t){n.x=n.ox+Math.sin(t*.6+n.k)*n.r,n.z=n.oz+Math.sin(t*.47+n.k*1.7)*n.r*.8,n.y=n.oy+Math.sin(t*1.1+n.k)*.25,n.blink=.5+.5*Math.sin(t*2.5+n.k*3)},petal(n,e,t){n.vx=Math.sin(t*1.7+n.k)*.35+n.wind,n.vz=Math.cos(t*1.3+n.k)*.2},mote(n,e,t){n.vx=Ki(t*.4+n.k)*.08,n.vz=Ki(t*.35+n.k*1.3)*.08},ash(n,e,t){n.vx=n.wind+Ki(t*1.5+n.k)*.4,n.vz=Ki(t*1.2+n.k)*.3},swirl(n,e,t){n.a+=e*n.w,n.h+=e*n.rise;let i=n.life/n.max,s=n.r*(n.inward?i:1);n.x=n.ox+Math.cos(n.a)*s*n.sx,n.z=n.oz+Math.sin(n.a)*s*n.sz,n.y=n.oy+n.h,n.vx=n.vy=n.vz=0},spark(n,e){n.vy-=e*3}};function Vr(n,e){rr.length>=yf||rr.push({type:n,vx:0,vy:0,vz:0,k:it()*100,blink:1,sz:1,...e,max:e.life})}var Cg=[];function Go(n,e,t){let i={parent:n,rate:e,fn:t,acc:it()};return Cg.push(i),i}var ys=(n,e,t,i,{rate:s=3,color:r=16758875,spread:o=.15,up:a=.6,life:l=1.6}={})=>Go(n,s,()=>Vr("ember",{x:e+(it()-.5)*o,y:t,z:i+(it()-.5)*o,vy:a*(.6+it()*.6),life:l*(.6+it()*.6),c0:zn(r),c1:zn(9321022),sz:it()<.3?2:1})),vf=(n,e,t,{n:i=10,area:s=[10,8],color:r=16769690,y:o=.9}={})=>{for(let a=0;a<i;a++)Vr("firefly",{parent:n,ox:e+(it()-.5)*s[0],oz:t+(it()-.5)*s[1],oy:o+it()*1.2,r:.6+it()*1.2,life:1e9,c0:zn(r),c1:zn(r),sz:2})},bf=(n,{rate:e=3,colors:t=[14256836,12868218,16175525],area:i=[24,18],wind:s=.25}={})=>Go(n,e,()=>{let r=t[Math.floor(it()*t.length)];Vr("petal",{x:(it()-.5)*i[0],y:4+it()*2,z:(it()-.5)*i[1]-1,vy:-.45-it()*.2,wind:s*(.5+it()),life:10,c0:zn(r),c1:zn(r),sz:it()<.4?2:1})}),Mf=(n,{rate:e=4,color:t=16243632,area:i=[22,18],y:s=[.3,3],life:r=6}={})=>Go(n,e,()=>Vr("mote",{x:(it()-.5)*i[0],y:s[0]+it()*(s[1]-s[0]),z:(it()-.5)*i[1]-1,vy:.03,life:r,c0:zn(t),c1:zn(t),sz:1,fade:!0})),Db=(n,{rate:e=8,wind:t=1.4,colors:i=[10261416,16751164]}={})=>Go(n,e,()=>{let s=i[it()<.8?0:1];Vr("ash",{x:-14+it()*4,y:.5+it()*4,z:(it()-.5)*20-1,vy:-.05,wind:t*(.7+it()*.6),life:14,c0:zn(s),c1:zn(s),sz:it()<.3?2:1,fade:!0})}),ji=(n,e,t,i,{rate:s=6,color:r=12165608,r:o=.8,rise:a=.5,w:l=2.5,life:c=2.2,sx:u=1,sz:h=1,inward:d=!1,color2:f}={})=>Go(n,s,()=>Vr("swirl",{ox:e,oy:t,oz:i,a:it()*Math.PI*2,h:0,r:o*(.7+it()*.5),rise:a*(.6+it()*.8),w:l*(it()<.5?1:1.15),sx:u,sz:h,inward:d,life:c,c0:zn(r),c1:zn(f??r),sz:it()<.35?2:1,x:e,y:t,z:i})),Sn=(n,e,t,i,{n:s=6,color:r=16769690}={})=>{for(let o=0;o<s;o++){let a=it()*6.28;Vr("spark",{x:e,y:t,z:i,vx:Math.cos(a)*1.2,vy:1+it(),vz:Math.sin(a)*1.2,life:.5+it()*.4,c0:zn(r),c1:zn(14245934),sz:1})}},Ig=(n,e,t,{color:i=16758875,color2:s=9321022,up:r=.5,life:o=.9}={})=>Vr("ember",{x:n+(it()-.5)*.12,y:e,z:t+(it()-.5)*.12,vy:r*(.5+it()),life:o*(.6+it()*.6),c0:zn(i),c1:zn(s),sz:1}),Pg=it,Lb=0,pl=0;function Ob(n,e=0){let t=Math.min(.1,Math.max(0,n-Lb));Lb=n,pl+=(e-pl)*Math.min(1,t*7);for(let r of Tg){if(!au(r.s))continue;let o=Ib[r.kind](n+r.phase),a=Pb.has(r.kind);r.s.material.opacity=r.opacity*o*(a?1-pl*.55:1+pl*.3),r.s.scale.setScalar(r.size*(.94+(o-.9)*.6))}for(let r of Ag)au(r.L)&&(r.L.intensity=r.base*Ib[r.kind](n+r.phase)*(Pb.has(r.kind)?1-pl*.55:1+pl*.25));for(let r of Cg)if(au(r.parent))for(r.acc+=r.rate*t;r.acc>=1;)r.acc-=1,r.fn();let i=0;for(let r=0;r<rr.length;r++){let o=rr[r];if(o.parent&&!au(o.parent)){rr[i++]=o;continue}o.life-=t,!(o.life<=0)&&(m3[o.type](o,t,n),o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.y<.03&&(o.y=.03,o.vy=0),rr[i++]=o)}rr.length=i;let s=0;for(let r of rr){if(r.parent&&!au(r.parent))continue;let o=r.life/r.max,a=r.fade?Math.min(1,Math.min(o,1-o)*4):Math.min(1,o*2.5);a*=r.blink,xf[s*3]=r.x,xf[s*3+1]=r.y,xf[s*3+2]=r.z;let l=r.c0,c=r.c1,u=1-o;lu[s*4]=l.r+(c.r-l.r)*u,lu[s*4+1]=l.g+(c.g-l.g)*u,lu[s*4+2]=l.b+(c.b-l.b)*u,lu[s*4+3]=a,Nb[s]=r.sz+1,s++}or.setDrawRange(0,s),or.attributes.position.needsUpdate=or.attributes.color.needsUpdate=or.attributes.size.needsUpdate=!0}var kb=()=>({particles:rr.length,glows:Tg.length,lights:Ag.length,emitters:Cg.length});var g={mode:ob,state:"title",realm:0,realmVis:0,hp:R.player.maxHp,score:0,combo:0,comboTimer:0,best:0,pos:new ne(0,6.5),facing:new ne(0,-1),timeLeft:eu,elapsed:0,dashCd:0,dashRemaining:0,dashStart:new ne,dashEnd:new ne,dashHit:new Set,invuln:0,spawnClock:0,hitStop:0,shake:0,flash:0,hurt:0,ripple:-1,moving:0,step:0,banished:0,maxCombo:0,seed:0,dashId:0,notes:new Set,crossed:!1,touchCross:!1},we={enemies:[],projectiles:[]},fi=new Set,si={x:0,y:0,active:!1,mag:1},Ub=()=>g.state==="paused"||g.state==="tutorial"||g.state==="story"||g.state==="cutscene"||g.state==="relic"||g.state==="bag";var ln={old_churchyard:xs},pi=n=>(ln[n]||(ln[n]=new Pe,ln[n].name="set:"+n,Le.add(ln[n])),ln[n]),Lg=[],vs=n=>{Lg.push(n)};function bs(n,e){let s=document.createElement("canvas");s.width=s.height=384;let r=s.getContext("2d"),o=n,a=()=>(o=o*16807%2147483647)/2147483647;e({g:r,N:384,px:12,cx:384/2,cy:384/2+12,rnd:a});let l=new Yn(s);return l.magFilter=l.minFilter=mt,l.colorSpace=kt,l}var cu=(n,e)=>{let t=n*374761393+e*668265263|0;return t=(t^t>>13)*1274126177,((t^t>>16)>>>0)/4294967295},Hn=16758875,uu=16751164,hu=6287576,Vo=10189823,Fb=12165608,ml=(n,e,t=()=>!0)=>n.traverse(i=>{i.isPointLight&&t(i)&&_f(i,e)});function Ms(n,e=32,t=-1){let i=new Ne(new Lt(e,e),new Ri({map:n,gradientMap:zr}));return i.rotation.x=-Math.PI/2,i.position.z=t,i.receiveShadow=!0,i}function du(n,e,t,i,s,r,{skip:o,skipPost:a,scale:l=1}={}){let c=Math.hypot(s-t,r-i),u=Math.round(c/3.2),h=Math.atan2(-(r-i),s-t);for(let d=0;d<=u;d++){let f=d/u,x=t+(s-t)*f,v=i+(r-i)*f;if((!a||!a(x,v))&&Y("pillar",x,v,0,1,n),d<u){let m=x+(s-t)/u/2,p=v+(r-i)/u/2;(!o||!o(m,p))&&Y(e,m,p,h,c/u/3.2*l,n)}}}var Ng={};wi(Ng,{build:()=>g3,fx:()=>x3,light:()=>_3});function g3(){let n=pi("old_churchyard");Y("gate",0,9.6,0,1,n);for(let e of[-1,1])Y("statue_mourner",e*3.5,-10.5,e*-.25,1,n),Y("candles",e*2.75,-10.05,e*.6,1,n),Y("urn",e*3.7,10.7,0,1,n),Y("urn",e*10.7,-8.7,e*.4,.9,n);Y("wall_ruin",-12.75,-3.6,Math.PI/2,1,n),Y("wall_ruin",12.75,1.4,-Math.PI/2+.08,1,n),Y("wall_ruin",-8.1,-11.4,.05,1,n),Y("wall_ruin",8.4,-11.3,Math.PI-.1,1,n),Y("rubble",-12.8,-.6,.4,1,n),Y("rubble",12.8,4.3,2.2,1,n),Y("rubble",-6,-11.7,1.1,.9,n),Y("rubble",6.2,11.1,-.7,.9,n);for(let[e,t,i]of[[-8.7,-4.7,.3],[9.3,2.7,1.2],[-9.1,6.5,2],[7.7,-7.9,.8]])Y("candles",e,t,i,1,n)}function x3(){let n=ln.old_churchyard,e=pi("old_churchyard");for(let[t,i]of[[-9.6,-7.4],[9.6,-7.4],[-9.6,7.6],[9.6,7.6],[-2.2,9.7],[2.2,9.7]])At(n,t,2.12,i,{color:Hn,size:2.2,kind:"lamp"}),ys(n,t,2.3,i,{rate:.6,up:.4});At(n,0,2.9,-10.1,{color:Hn,size:4.5,kind:"window",opacity:.45});for(let[t,i]of[[-2.75,-10.05],[2.75,-10.05],[-8.7,-4.7],[9.3,2.7],[-9.1,6.5],[7.7,-7.9]])At(e,t,.6,i,{color:Hn,size:1.1,kind:"candle"}),ys(e,t,.65,i,{rate:.5,up:.3,life:1});vf(n,0,-1,{n:14,area:[22,17],color:16765562,y:.6}),bf(n,{rate:1.2,colors:[14715452,12865594,12152136],wind:.35})}var _3={hemi:13219558,hemiI:1.45,moon:13220095,moonI:1.1};var Fg={};wi(Fg,{build:()=>E3,fx:()=>A3,light:()=>R3});var Ni=(n,e,t)=>({kind:"wanderer",realm:n,pos:[e,t]}),Bb=(n,e,t)=>({kind:"wisp",realm:n,pos:[e,t]}),Wo=Object.freeze({id:"old_churchyard",name:"The Old Churchyard",rounds:[{spawns:[Ni(1,-.4,3.4),Ni(1,.4,2.1),Ni(1,-.4,.8)]},{spawns:[Ni(0,-6,-4),Ni(0,-6,-2.5),Ni(0,-6,-1),Ni(1,6,-3),Ni(1,6,-1.5)]},{spawns:[Ni(0,-5,-5),Ni(0,5,-5),Ni(1,-4,2),Ni(1,4,2),Bb(0,-7,-6),Bb(1,7,-6)]}]});var zb={levels:{old_churchyard:"The Old Churchyard",forgotten_gardens:"Forgotten Gardens",catacombs:"Catacombs",last_ward:"The Last Ward",hollow_grounds:"Hollow Grounds",bell_tower:"The Bell Tower"},title:"Graveyard Shift",loading:"LOADING",ot:{title:"OVERTIME",today:"TODAY",practiceTag:"PRACTICE",archiveTag:"PRACTICE ONLY",localTag:"LOCAL BOARD",rounds:"3 ROUNDS OF {s} S",best:"BEST",noBest:"NONE YET",play:"PLAY",practice:"PRACTICE",board:{title:"TODAY'S BOARD",empty:"NO RUNS YET",you:"YOU",failed:"FELL",completed:"DONE"},back:"BACK",retry:"RETRY",brief:"BRIEF",keys:"ENTER play | P practice | B board | ARROWS browse | ESC back",notToday:"NOT TODAY'S SHIFT: PRACTICE ONLY",hud:{round:"ROUND {n}/{total}",next:"ROUND {n} IN {s}",pillars:"PILLARS {n}",souls:"CARRY {c} BANK {b}",shrine:"SHRINE {s}",dashes:"DASH {n}/{max}",kills:"KILLS {n}"},round:{first:"ROUND 1",more:["ROUND 2: THEY RUN FASTER","ROUND 3: FASTER STILL"]},results:{complete:"SHIFT COMPLETE",failed:"SHIFT INCOMPLETE",death:"THE DEAD GOT YOU",wards:"EVERY PILLAR FELL",saving:"SAVING...",rank:"RANK {n} OF {of}",best:"PERSONAL BEST",newBest:"NEW PERSONAL BEST",unverified:"LOCAL BOARD | NOT VERIFIED",practiceNote:"PRACTICE RUN | NOT SAVED"},metric:{score:"SCORE",bestChain:"BEST CHAIN",kills:"KILLS",hp:"HEARTS",unusedDashes:"DASHES LEFT",wardMilli:"PILLAR HP",weighted:"WEIGHTED",banked:"BANKED"},challenges:{chain_reaction:{name:"CHAIN REACTION",objective:"Banish ghosts back to back. Every kill raises your chain, and each banish scores 100 x chain.",rule:"The chain breaks after 3 s without a kill."},outrun_the_dead:{name:"OUTRUN THE DEAD",objective:"Every ghost runs exactly as fast as you walk.",rule:"Walking will not lose them. Cross, dash and use the portals."},ghost_hunt:{name:"GHOST HUNT",objective:"Hunt the ghosts that shoot back. Kills come first.",rule:"Hunters live in their own world, and walls are cover."},tools_of_the_trade:{name:"TOOLS OF THE TRADE",objective:"Keep four pillars standing through three rounds.",rule:"Each round you get 2 lanterns, a spellbook and a bellstone. Nothing is repaired."},high_stakes:{name:"HIGH STAKES",objective:"Every kill drops a soul. Bank them at the shrine in the middle.",rule:"Big deposits pay more. Get hit and you drop everything you carry."},running_on_empty:{name:"RUNNING ON EMPTY",objective:"You get 8 dashes a round. Make every one count.",rule:"A missed dash costs a charge too. Unused charges score."},night_watch:{name:"NIGHT WATCH",objective:"Hold four pillars against the dead. No tools.",rule:"Nothing is repaired. Remaining pillar health is your score."},overcharged:{name:"OVERCHARGED",objective:"A fast, far dash against a huge crowd.",rule:"Your dash recharges in 0.35 s and goes 45 percent further."},special_delivery:{name:"SPECIAL DELIVERY",objective:"Bank souls at the lit shrine. It moves every 15 s.",rule:"Only the lit shrine takes deposits."},one_foot_in_the_grave:{name:"ONE FOOT IN THE GRAVE",objective:"One heart. Nothing heals.",rule:"The first hit ends the shift."}}},phases:[{until:30,label:"OPENING HOURS"},{until:60,label:"VISITING HOURS"},{until:105,label:"AFTER HOURS"},{until:150,label:"LATE SHIFT"},{until:181,label:"WITCHING HOUR"}],results:{newBest:"NEW HIGH SCORE",score:"SCORE",souls:"SOULS",chain:"BEST CHAIN",best:"HIGH SCORE"},modeSelect:{title:"SELECT YOUR SHIFT",locked:"COMING SOON",choose:"SELECT",clockIn:"CLOCK IN",back:"BACK",tapCard:"SELECT A SHIFT",tapAgain:"TAP AGAIN TO CLOCK IN",change:"CHANGE SHIFT",difficulty:{label:"DIFFICULTY",tiers:["VERY EASY","EASY","MEDIUM","HARD","VERY HARD"],keys:"W/S"},modes:{night:{name:"NIGHT SHIFT",desc:"One night. Six haunted grounds.",lines:[["book","STORY"],["layers","6 LEVELS"]]},quick:{name:"QUICK SHIFT",desc:"A shorter shift featuring campaign highlights.",lines:[["hourglass","5-10 MIN"],["lightning","HIGHLIGHTS"]]},overtime:{name:"OVERTIME",desc:"Three one-minute rounds. A new challenge every day.",lines:[["hourglass","3 X 60 S"],["trophy","BEST {best}"]]}}},rounds:{label:"ROUND {n}/{total}",next:"NEXT ROUND IN {s}",start:"ROUND {n}",clear:"ROUND CLEAR"},story:{skip:"SKIP"},campaign:{relicTitle:"CHOOSE A RELIC",exit:"EXIT OPEN",exitHint:"ENTER TO CONTINUE",watch:"POCKET WATCH",watchDesc:"20% SHORTER DASH COOLDOWN",key:"CARETAKER'S KEY",keyDesc:"25% LONGER DASH",flowers:"WARD BUBBLE",flowersDesc:"BLOCKS THE NEXT HIT",owned:"ALREADY OWNED",level:"LEVEL {n}/6",souls:"SOULS {have}/{need}",wards:"WARDS {n}",boss:"WARDEN {hp}"},items:{lure_paper:{name:"PAPER LANTERN",desc:"Distracts nearby ghosts until destroyed."},lure_brass:{name:"BRASS LANTERN",desc:"A tougher decoy with a wider attraction range."},lure_spirit:{name:"SPIRIT LANTERN",desc:"A long-lasting decoy that attracts crowds of ghosts."},spellbook:{name:"SPELLBOOK",desc:"Repels nearby ghosts in both realms."},bellstone:{name:"BELLSTONE",desc:"Releases a shockwave that knocks back ghosts in both realms."},heart:{name:"HEART"},shield:{name:"WARD BUBBLE"},magnet:{name:"SOUL DRAW"},hourglass:{name:"STILLWATER"},parcel:{name:"PARCEL"},swift:{name:"FLEET FOOT"}},bag:{title:"BAG",empty:"EMPTY",use:"USE",close:"CLOSE",hint:"1-5 use | I close",hintPause:"1-5 or Enter: place item and resume",hintTc:"Tap an item to use it",reach:"{m} M",full:"BAG FULL",tooMany:"LANTERN LIMIT REACHED",button:"BAG",got:"{item} +1",heart:"+1 HEART",shield:"WARD ACTIVE",magnet:"SOUL DRAW ACTIVE",hourglass:"TIME SLOWED",swift:"DASH BOOSTED",popped:"WARD BROKEN"},hud:{crossKey:"<kbd>SPACE</kbd> CROSS",tapCross:"<kbd>DOUBLE TAP</kbd>",chain:"CHAIN x{n}",pauseAria:"Pause",pauseLabel:"PAUSE",continueKey:"PRESS ANY KEY",continueTap:"<kbd>TAP</kbd>",continueSuffix:"TO CONTINUE"},stats:{score:"SCORE",souls:"SOULS BANISHED",bestChain:"BEST CHAIN",highScore:"HIGH SCORE"},titleScreen:{moveKb:"<kbd>WASD</kbd> / <kbd>ARROWS</kbd> move",crossKb:"<kbd>SPACE</kbd> dash into the other realm",moveTc:"<kbd>DRAG</kbd> anywhere to move",crossTc:"<kbd>DOUBLE TAP</kbd> to dash into the other realm",startKb:"PRESS <kbd>ENTER</kbd>",startTc:"<kbd>TAP</kbd>",startSuffix:"TO CLOCK IN",hints:"<kbd>P</kbd> pause | <kbd>R</kbd> restart | <kbd>M</kbd> mute",best:"BEST {n}"},pause:{title:"PAUSED",resumeKb:"<kbd>P</kbd> to resume",resumeTc:"<kbd>TAP</kbd> TO RESUME"},menu:{title:"PAUSED",tabs:{pause:"PAUSE",bag:"BAG",howto:"HOW TO PLAY",controls:"CONTROLS",settings:"SETTINGS",credits:"CREDITS"},slides:{prev:"Previous",next:"Next",loading:"Loading"},pause:{lead:"The dead can wait."},settings:{sfx:"Sound effects",music:"Music",muteHint:"<kbd>M</kbd> toggles mute."},credits:{lead:"Credits",items:[{title:"Keyboard & touch icons",body:'Pixel keyboard and touch-gesture UI by <a href="https://szatanik-studio.itch.io/" target="_blank" rel="noopener noreferrer">Szatanik Studio</a>.'},{title:"Chiptune music",body:"Chiptune score by Justin Bright."},{title:"Cutscenes & story scenes",body:'Pre-rendered with <a href="https://github.com/siliconjungle/shapeshift-labs-ink-studio" target="_blank" rel="noopener noreferrer">Ink Studio</a> by siliconjungle.'}]},resume:"RESUME",restart:"RESTART",hintKb:"<kbd>P</kbd> or <kbd>ESC</kbd> to resume",hintTc:"<kbd>TAP</kbd> Resume to continue"},win:{title:"SHIFT COMPLETE",againKb:"<kbd>ENTER</kbd>",againTc:"<kbd>TAP</kbd>",againSuffix:"to clock in again"},lose:{title:"SHIFT INCOMPLETE",againKb:"<kbd>ENTER</kbd>",againTc:"<kbd>TAP</kbd>",againSuffix:"to try again"}};var Hb={titleScreen:{ariaLabel:"Graveyard Shift",flavor:"The dead don't stay dead.<br>Unfortunately, you're on the clock.",howto:"Ghosts in the other world are dim. Cross through them to banish.",howtoTouch:"<kbd>DOUBLE TAP</kbd> a dim ghost to dash at it.",howtoEnd:""},tips:{intro:"Your shift begins at nine.<br>Please return the deceased to their graves.",crossKb:"Dim ghosts are in the <b>other</b> world.<br>Face them and press <kbd>SPACE</kbd> to cross through.",crossTc:"Dim ghosts are in the <b>other</b> world.<br>Face them (or aim at one) and <kbd>DOUBLE TAP</kbd> to cross through.",wisp:'"Not all the deceased are the same but, a gentle reminder<br>of their condition is usually sufficient."',moth:"Lantern Moths weave as they come.<br>Lead them with your dash.",bloom:"Bloom Wraiths stay rooted and spray <b>pollen</b> in a fan.<br>Slip between the shots.",choir:"The Ossuary Choir hides behind its skulls.<br>The <b>first</b> dash breaks the ring. The <b>second</b> sends it home.",bell:"Bell Imps toll a <b>shockwave</b>.<br>Watch the ring flicker, then step aside, cross over or dash through it."},menu:{howto:{lead:"Night shift orientation",clips:[{id:"cross",src:"clips/cross.gif",caption:"Face the ghosts and press <kbd>SPACE</kbd> to cross through.",captionTc:"Face the ghosts and <kbd>DOUBLE TAP</kbd> to cross through."},{id:"shift",src:"clips/shift.gif",caption:"Dim ghosts can't hurt you. Ghosts in your world can.",captionTc:"Dim ghosts can't hurt you. Ghosts in your world can."},{id:"chain",src:"clips/chain.gif",caption:"Chain banishes to boost your score.",captionTc:"Chain banishes to boost your score."}]},controls:{keyboard:[{keys:"<kbd>WASD</kbd> / <kbd>ARROWS</kbd>",action:"Move"},{keys:"<kbd>SPACE</kbd>",action:"Cross worlds + dash"},{keys:"<kbd>I</kbd> / <kbd>TAB</kbd>",action:"Open the bag (Night Shift)"},{keys:"<kbd>1</kbd>-<kbd>5</kbd>",action:"Use a bag item"},{keys:"<kbd>P</kbd> / <kbd>ESC</kbd>",action:"Pause / resume"},{keys:"<kbd>R</kbd>",action:"Restart shift"},{keys:"<kbd>M</kbd>",action:"Mute / unmute"}],touch:[{keys:"<kbd>DRAG</kbd>",action:"Move (floating stick)"},{keys:"<kbd>DOUBLE TAP</kbd>",action:"Cross worlds + dash"},{keys:"<kbd>TAP</kbd> Ghost",action:"Aim dash at a dim ghost"},{keys:"Bag",action:"Open the bag, tap an item to use it"},{keys:"Pause",action:"Open this menu"},{keys:"<kbd>TAP</kbd>",action:"Clock back in"}]}},win:{flavor:'"Congratulations on completing your first shift.<br>Please report for duty tomorrow."'},lose:{flavor:"The lantern gutters out at {time}."},toasts:{midnight:"Almost midnight. Hold on."}};var Sf={w:{spr:"key_w",label:"W"},a:{spr:"key_a",label:"A"},s:{spr:"key_s",label:"S"},d:{spr:"key_d",label:"D"},p:{spr:"key_p",label:"P"},r:{spr:"key_r",label:"R"},m:{spr:"key_m",label:"M"},space:{spr:"key_space",label:"Space"},esc:{spr:"key_esc",label:"Escape"},enter:{spr:"key_enter",label:"Enter"},up:{spr:"key_up",label:"Up arrow"},down:{spr:"key_down",label:"Down arrow"},left:{spr:"key_left",label:"Left arrow"},right:{spr:"key_right",label:"Right arrow"}},Og={tap:{spr:"gesture_tap",label:"Tap"},double_tap:{spr:"gesture_double_tap",label:"Double-tap"},move:{spr:"gesture_move",label:"Drag"},swipe:{spr:"gesture_swipe",label:"Swipe"}},Gb={spacebar:"space"," ":"space",escape:"esc",arrows:"arrows",wasd:"wasd","double tap":"double_tap","double-tap":"double_tap",doubletap:"double_tap","tap x2":"double_tap","tap\xD72":"double_tap",drag:"move","drag anywhere":"move"};function b3(n){let e=String(n).trim(),t=e.toLowerCase();return Sf[t]||Og[t]?t:Gb[t]?Gb[t]:e.length===1&&Sf[t]?t:null}function Wb(n,e){return`<kbd class="keyicon" title="${e}"><span class="spr-${n}" aria-hidden="true"></span><span class="vh">${e}</span></kbd>`}function Xb(n){let e=Sf[n];return e?Wb(e.spr,e.label):""}function M3(n){let e=Og[n];return e?Wb(e.spr,e.label):""}function Vb(n,e=""){return n.map(Xb).filter(Boolean).join(e)}function S3(n){return String(n).replace(/<kbd>([^<]*)<\/kbd>/gi,(e,t)=>{let i=b3(t);return i==="wasd"?Vb(["w","a","s","d"]):i==="arrows"?Vb(["up","left","down","right"]):i&&Sf[i]?Xb(i):i&&Og[i]?M3(i):`<kbd>${t}</kbd>`})}function Dg(n){if(typeof n=="string")return S3(n);if(Array.isArray(n))return n.map(Dg);if(n&&typeof n=="object"){let e={};for(let[t,i]of Object.entries(n))e[t]=Dg(i);return e}return n}function qb(n){return Dg(n)}function kg(n,e){if(Array.isArray(e))return e.slice();if(!e||typeof e!="object")return e;let t={...n&&typeof n=="object"&&!Array.isArray(n)?n:{}};for(let[i,s]of Object.entries(e))t[i]=s&&typeof s=="object"&&!Array.isArray(s)&&t[i]&&typeof t[i]=="object"&&!Array.isArray(t[i])?kg(t[i],s):kg(void 0,s);return t}var ce=qb(kg(zb,Hb));function Rt(n,e={}){return String(n).replace(/\{(\w+)\}/g,(t,i)=>e[i]===void 0||e[i]===null?"":String(e[i]))}function gl(n,e,t=""){let i=t?` ${t}`:"";return`<span class="kb">${n}</span><span class="tc">${e}</span>${i}`}function $b(){let n=document.getElementById("loading");n&&(n.textContent=ce.loading);let e=document.getElementById("phase");e&&(e.textContent=ce.phases[0].label);let t=document.querySelector("#lanternbox .key");t&&(t.innerHTML=ce.hud.crossKey);let i=document.getElementById("crossbtn");if(i){let r=i.querySelector(".ring");i.innerHTML="",r&&i.appendChild(r);let o=document.createElement("span");o.innerHTML=ce.hud.tapCross,i.appendChild(o)}let s=document.getElementById("pausebtn");if(s){s.setAttribute("aria-label",ce.hud.pauseAria);let r=s.querySelector(".pause-label");r&&(r.textContent=ce.hud.pauseLabel||ce.hud.pauseAria)}document.title=`${ce.title} - Demo`}var De=(n,e,t)=>({kind:"wanderer",realm:n,pos:[e,t]}),Di=(n,e,t)=>({kind:"wisp",realm:n,pos:[e,t]}),Zi=(n,e,t)=>({kind:"moth",realm:n,pos:[e,t]}),ar=(n,e,t)=>({kind:"bloom",realm:n,pos:[e,t]}),lr=(n,e,t)=>({kind:"choir",realm:n,pos:[e,t]}),w3=[De(1,8,-1.2),De(1,8.4,0),De(1,8,1.2),De(0,-4.6,5),De(0,-4.6,-5),De(0,5.5,3.2),De(1,5.5,-3.2)],fu=[-6.6,6.6],Wr=(n,e,t,i)=>Array.from({length:n},(s,r)=>De(e,t,i+(r-(n-1)/2)*1.3)),Gn=[{id:"old_churchyard",kind:"rounds",relic:!0,start:[0,6.5],facing:[0,-1],exit:[0,-6.6],rounds:[...Wo.rounds.slice(0,2),{spawns:[...Wo.rounds[2].spawns,Zi(0,0,-6),Zi(1,0,-4.4)]},{spawns:[De(0,-6,-4),De(0,-6,-1.5),De(0,-6,1),De(1,6,-4),De(1,6,-1.5),De(1,6,1),Di(0,-7,-6),Di(1,7,-6),Zi(0,0,-6.5),Zi(1,-3,-6.5)]},{spawns:[De(0,-7,-5),De(0,7,-5),De(0,-7,3),De(0,7,3),De(1,-3.5,-6),De(1,3.5,-6),De(1,-3.5,4),De(1,3.5,4),Di(0,0,-6.5),Di(1,0,-4.5),Di(0,-8,0),Di(1,8,0),Zi(0,-5,-6),Zi(1,5,-6),Zi(0,5,5)]}]},{id:"forgotten_gardens",kind:"rounds",relic:!0,portals:!0,portalsNS:fu,solids:[{x:0,z:0,r:1.25}],start:[-8.2,0],facing:[-1,0],exit:[0,-6.6],rounds:[{spawns:w3},{spawns:[...Wr(5,0,-5,0),...Wr(5,1,5,0),ar(1,0,-4.6)]},{spawns:[...Wr(5,0,-4,-1),...Wr(5,1,4,1),Di(0,-2,5),Di(1,2,-5),ar(0,-3.4,-4.8),ar(1,3.4,4.8)]},{spawns:[...Wr(4,0,-5,-1),...Wr(4,1,5,1),ar(0,3.4,-4.8),ar(1,-3.4,4.8),Zi(0,-2,5),Zi(1,2,-5),Di(0,-2,-5),Di(1,2,5)]},{spawns:[...Wr(5,0,-4,0),...Wr(5,1,4,0),ar(0,0,-4.6),ar(1,0,4.6),ar(0,-3.4,4.8),ar(1,3.4,-4.8),Zi(0,-6,3),Zi(1,6,-3),Di(0,-2,5),Di(1,2,-5)]}]},{id:"catacombs",kind:"rounds",relic:!0,walls:!0,start:[0,6.2],facing:[0,-1],exit:[0,-6.6],rounds:[{spawns:[De(1,0,-5.5),De(1,-1.2,-4.2),De(1,1.2,-4.2),De(0,-7,2),De(0,7,2)]},{spawns:[De(1,-7,-5),De(1,-7,0),De(1,7,-5),De(1,7,0),De(0,-7,4),De(0,7,4),De(0,0,5.5),De(0,0,-5.5),lr(1,0,-3)]},{spawns:[De(0,-7,5),De(0,-7,1),De(0,7,5),De(0,7,1),De(1,-7,-5),De(1,-7,-1),De(1,7,-5),De(1,7,-1),De(0,0,0),De(1,1.5,0),lr(1,0,-4.2),lr(0,0,3.4)]},{spawns:[De(1,-7,-5),De(1,-7,0),De(1,7,-5),De(1,7,0),De(0,-7,4),De(0,7,4),De(0,0,5.5),De(1,0,-5.5),lr(1,0,-3),lr(0,0,3.4)]},{spawns:[De(0,-7,5),De(0,-7,1),De(0,7,5),De(0,7,1),De(1,-7,-5),De(1,-7,-1),De(1,7,-5),De(1,7,-1),De(0,0,0),De(1,1.5,0),lr(1,0,-4.2),lr(0,0,3.4),lr(0,-7,-1),lr(1,7,1),De(0,-5,-6),De(1,5,6)]}]},{id:"last_ward",kind:"wards",relic:!0,start:[0,6.2],facing:[0,-1],exit:[0,-6.6]},{id:"hollow_grounds",kind:"souls",relic:!0,start:[0,5.5],facing:[0,-1],exit:[0,0]},{id:"bell_tower",kind:"boss",relic:!1,start:[0,5.8],facing:[0,-1],exit:[0,0]}];for(let n of Gn)Object.defineProperty(n,"name",{get:()=>ce.levels[n.id],enumerable:!0});var xl=[{x:-4,z:-3.5,w:.6,h:4.8,realm:0},{x:-4,z:3.5,w:.6,h:4.8,realm:1},{x:4,z:-3.5,w:.6,h:4.8,realm:1},{x:4,z:3.5,w:.6,h:4.8,realm:0},{x:0,z:-2,w:3.6,h:.6,realm:1},{x:0,z:2,w:3.6,h:.6,realm:0}],cr=[[-4.5,-3.5],[4.5,-3.5],[-4.5,3.5],[4.5,3.5]];function E3(){let n=pi("forgotten_gardens");n.add(Ms(T3()));let e=11.6,t=9.6,i=8,s=fu,r=c=>s.some(u=>Math.abs(c-u)<3.4),o={skip:(c,u)=>Math.abs(u)<3.3,skipPost:(c,u)=>Math.abs(u)<3.3};du(n,"balustrade",-e,-t,e,-t,{skip:c=>Math.abs(c)<2.6||r(c),skipPost:c=>r(c)}),du(n,"balustrade",-e,t,e,t,{skip:c=>Math.abs(c)<1.7||r(c),skipPost:c=>r(c)}),du(n,"balustrade",-e,-t,-e,t,o),du(n,"balustrade",e,-t,e,t,o),Y("portal_arch",-10.85,0,Math.PI/2,1,n),Y("portal_arch",10.85,0,-Math.PI/2,1,n);for(let c of[-1,1]){let u=new xt(10189823,9,6,1.6);u.position.set(c*10.2,1.6,0),n.add(u),n.add(Ug(c*10.25,0,!1))}for(let c of s){Y("portal_arch",c,-i-.65,0,1,n),Y("portal_arch",c,i+.65,Math.PI,1,n).traverse(d=>{if(!d.isMesh)return;d.material=d.material.clone();let f=d.material.emissive&&d.material.emissive.getHex();d.material.transparent=!0,d.material.opacity=f?.35:.55,d.material.depthWrite=!1}),n.add(Ug(c,-i,!0)),n.add(Ug(c,i,!0));let h=new xt(10189823,8,6,1.6);h.position.set(c,1.6,-i+.3),n.add(h)}Y("conservatory",0,-13.1,0,.9,n);let a=new xt(Ce.amber,14,9,1.6);a.position.set(0,2.2,-10.4),n.add(a),Y("fountain",0,0,.4,1,n);let l=new xt(5234888,6,5,1.6);l.position.set(0,2.4,.6),n.add(l),Y("gate",0,t,0,1,n);for(let c of[-1,1]){for(let[u,h,d,f]of[[c*2.4,t+.2,5234888,1.1],[c*11,-8.6,9403647,1.3],[c*11,8.7,5234888,1.3],[c*12.7,-1*c,9403647,1.1]]){Y("glowbloom",u,h,u*.7,f,n);let x=new xt(d,11,7,1.5);x.position.set(u,1.5,h),n.add(x)}Y("weeping_angel",c*3.3,10.5,c*-.25,1,n),Y("bench",c*2.6,-10.9,c*-.5,.9,n),Y("urn",c*2.75,-9.95,0,.9,n),Y("flowerbed",c*1.6,-8.8,0,.7,n),Y("topiary",c*10.05,-4,0,.9,n),Y("topiary",c*10.05,4,0,.9,n),Y("hedge",c*12.9,-6.3,Math.PI/2,1,n),Y("hedge",c*12.9,6.3,Math.PI/2,1,n),Y("rosebush",c*12.8,-10.4,c,1,n),Y("rosebush",c*10.4,10.6,c*2,.9,n),Y("rosebush",c*13,8.8,c*.5,1,n)}Y("willow",-13.7,-9.4,.3,1,n),Y("willow",13.9,-8.9,2.1,.95,n),Y("rubble",-12.6,-7.6,.5,.8,n),n.visible=!1}var Yb=[];function Ug(n,e,t){let r=document.createElement("canvas");r.width=56,r.height=100;let o=r.getContext("2d"),a=o.createImageData(56,100);for(let u=0;u<100;u++)for(let h=0;h<56;h++){let d=(h+.5)/56*2-1,f=(u+.5)/100*2-1,x=Math.hypot(d,f);if(x>1)continue;let v=Math.atan2(f,d),m=(Math.sin(v*2+x*9)+1)/2,p=x>.86?3:m>.62?2:m>.3?1:0,y=[[60,40,120],[125,107,255],[185,161,232],[239,224,255]][p],w=(u*56+h)*4;a.data.set([...y,x>.86?230:150+p*30],w)}o.putImageData(a,0,0);let l=new Yn(r);l.magFilter=l.minFilter=mt,l.colorSpace=kt;let c=new Ne(new Lt(2.6,5.6),new je({map:l,transparent:!0,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.set(n,.04,e),c.renderOrder=1,t&&(c.rotation.z=Math.PI/2),Yb.push(c),c}vs(n=>{for(let e of Yb)e.parent?.visible&&(e.material.opacity=.8+.2*Math.sin(n*3))});var T3=()=>bs(23,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{let o=(u,h)=>[i+u*t,s+h*t];n.fillStyle="#3d5639",n.fillRect(0,0,e,e);for(let u=0;u<9e3;u++){n.fillStyle=["#44613f","#385035","#4b6a43","#3a5a3d","#52704a","#33492f"][Math.floor(r()*6)];let h=Math.floor(r()*e),d=Math.floor(r()*e);n.fillRect(h,d,1,2+Math.floor(r()*2))}let a=(u,h)=>Math.abs(h-.35*Math.sin(u*.45))<.75&&Math.abs(u)<15||Math.abs(u-.25*Math.sin(h*.6))<.65&&h>-10.2&&h<16||fu.some(d=>Math.abs(u-d-.3*Math.sin(h*.5))<.55&&Math.abs(h)<8.6);for(let u=0;u<e;u++)for(let h=0;h<e;h++){let d=(h-i)/t,f=(u-s)/t;a(d,f)&&(n.fillStyle=(h+u)%5?"#4a4336":"#433c31",n.fillRect(h,u,1,1))}for(let u=0;u<26e3;u++){let h=(r()-.5)*32,d=(r()-.5)*32-1;if(!a(h,d))continue;let[f,x]=o(h,d),v=2+Math.floor(r()*3),m=2+Math.floor(r()*2);n.fillStyle="#2f3a2e",n.fillRect(Math.round(f),Math.round(x)+1,v,m),n.fillStyle=["#7a7182","#8a8090","#6c6474","#9a90a0"][Math.floor(r()*4)],n.fillRect(Math.round(f),Math.round(x),v,m)}let l=2.3;for(let u=-l*t;u<=l*t;u++)for(let h=-l*t;h<=l*t;h++){let d=Math.hypot(h,u)/t;if(d>l)continue;let f=Math.atan2(u,h),x=Math.floor(d/.6),v=Math.floor((f/(2*Math.PI)+1)*(6+x*5)+x*.5),m=d/.6%1<.12||((f/(2*Math.PI)+1)*(6+x*5)+x*.5)%1<.08;n.fillStyle=m?"#3a3540":["#7a7182","#857b8c","#6f6778"][(v*7+x)%3],n.fillRect(Math.round(i+h),Math.round(s+u),1,1)}let c=["#c45a7a","#d98ac4","#efe0ff","#ffe29a","#b9a1e8","#f07f95"];for(let u=0;u<70;u++){let h=(r()-.5)*30,d=(r()-.5)*28-1,f=c[Math.floor(r()*c.length)],x=Math.max(Math.abs(h)/10,Math.abs(d+0)/8),v=6+Math.floor((.4+x)*16*r());for(let m=0;m<v;m++){let p=h+(r()-.5)*2.2,y=d+(r()-.5)*1.6;if(a(p,y)||Math.hypot(p,y)<l+.2)continue;let[w,b]=o(p,y);n.fillStyle=f,n.fillRect(Math.round(w),Math.round(b),2,2),n.fillStyle="#2c4029",n.fillRect(Math.round(w)+1,Math.round(b)+2,1,1)}}for(let u=0;u<160;u++)n.fillStyle=["#c45a7a","#d98ac4","#e0a8b8"][Math.floor(r()*3)],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),1,1)});function A3(){let n=ln.forgotten_gardens;n.traverse(e=>{e.isPointLight&&(e.color.getHex()===5234888||e.color.getHex()===9403647)&&(_f(e,"magic"),At(n,e.position.x,1.35,e.position.z,{color:e.color.getHex(),size:2.2,kind:"magic"}))});for(let[e,t,i,s]of[[-10.25,0,.35,1],[10.25,0,.35,1],...fu.flatMap(r=>[[r,-8,1,.35],[r,8,1,.35]])])ji(n,e,.15,t,{rate:12,color:15720703,color2:8219647,r:1.9,rise:1.3,w:2.2,sx:i,sz:s,life:1.8});At(n,0,2.2,-10.6,{color:Hn,size:4.5,kind:"window",opacity:.4}),ji(n,0,1,0,{rate:4,color:hu,r:.7,rise:.8,w:1.4,life:1.6}),vf(n,0,-1,{n:18,area:[22,17],color:10479784,y:.5}),bf(n,{rate:2.5,colors:[14256836,12868218,16175525,15720703],wind:.2})}var R3={hemi:12113616,hemiI:1.35,moon:12116223,moonI:1};var Bg={};wi(Bg,{build:()=>C3,fx:()=>P3,light:()=>L3});var wf=[],Kb=-1;vs((n,e)=>{if(!(e===Kb||!wf.length)){Kb=e;for(let t of wf)for(let i of t.mats)i.transparent=!0,i.opacity=t.realm===e?1:.22,i.depthWrite=t.realm===e}});function C3(){let n=pi("catacombs");n.add(Ms(I3()));let e=11.2,t=9;for(let i=-3;i<=3;i++){let s=i*3.2;i===0?Y("crypt_door",0,-t-.25,0,1,n):Y("ossuary_wall",s,-t-.1,0,1,n),i<3&&i!==-1&&i!==0&&Y("crypt_column",s+1.6,-t+.05,0,1,n)}Y("crypt_column",-11.2,-t+.05,0,1,n),Y("crypt_column",11.2,-t+.05,0,1,n);for(let i of[-1,1]){for(let s=0;s<6;s++){let r=-t+1.5+s*3;Y("ossuary_wall",i*(e+.15),r,-i*Math.PI/2,.94,n),s<5&&Y("crypt_column",i*e,r+1.5,0,.9,n)}Y("crypt_column",i*e,t,0,.9,n)}for(let i of[-9.6,-6.4,-3.2,3.2,6.4,9.6])Y("half_wall",i,t+.1,0,1,n);Y("entrance_stairs",0,t-.25,0,1,n);for(let i of[-1,1])Y("urn",i*2,t+.3,0,.9,n);for(let i of xl){let s=i.h>i.w,r=s?i.h:i.w,o=s?Math.PI/2:0,a=new Pe;n.add(a);let l=i.realm?"spirit":"living";Y("barrier_"+l,i.x,i.z,o,1,a).scale.set((r-.2)/2.4,1,1);for(let h of[-1,1])Y("barrier_post_"+l,i.x+(s?0:h*r/2),i.z+(s?h*r/2:0),0,1,a);let u=[];a.traverse(h=>{h.isMesh&&(h.material=h.material.clone(),u.push(h.material))}),wf.push({node:a,realm:i.realm,mats:u})}for(let i of[-1,1])Y("statue_mourner",i*3.1,-8.45,0,.95,n),Y("candles",i*2.5,-8,i,1,n),Y("sarcophagus",i*8.4,-8.35,Math.PI/2,1,n),Y("candles",i*6.9,-8.2,i*2,1,n),Y("ritual_banner",i*4.8,-8.75,0,1,n),Y("memorial_relief",i*7.9,-8.85,0,.9,n),Y("coffin_broken",i*9,8.3,i*1.3,1,n),Y("bone_pile",i*10.3,-3.4,i*.8,1,n),Y("bone_pile",i*10.3,4.6,i*2.1,.9,n),Y("candles",i*10.4,1,i*.3,1,n),Y("candles",i*10.2,-6.6,i*1.4,1,n),Y("candles",i*6.2,8.4,i*.7,1,n),Y("rubble",i*4.6,8.5,i,.8,n);for(let[i,s,r,o,a]of[[0,-7.6,Ce.amber,16,8],[-9.6,-7,Ce.amber,12,7],[9.6,-7,Ce.amber,12,7],[-9.6,6.6,Ce.amber,10,7],[9.6,6.6,Ce.amber,10,7],[0,2,10189823,6,8]]){let l=new xt(r,o,a,1.6);l.position.set(i,2,s),n.add(l)}n.visible=!1}var I3=()=>bs(41,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#2a2230",n.fillRect(0,0,e,e);for(let c=0;c<3e3;c++)n.fillStyle=["#2f2634","#261f2b","#33293a"][Math.floor(r()*3)],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),3,2);let o=["#5e4b44","#665046","#57463f","#6b5549","#52423d","#604d4a"],a=18,l=25;for(let c=0;c*l<e;c++){let u=-Math.floor(r()*a);for(;u<e;){let h=a+Math.floor(r()*3-1)*5,d=c*l,f=(u+h/2-i)/t,x=(d+l/2-s)/t;Math.abs(f)<=11.3&&Math.abs(x)<=9.2&&(n.fillStyle="#2c2329",n.fillRect(u,d,h,l),n.fillStyle=o[Math.floor(r()*o.length)],n.fillRect(u+1,d+1,h-2,l-2),n.fillStyle="rgba(255,230,190,0.07)",n.fillRect(u+1,d+1,h-2,1),r()<.35&&(n.fillStyle="rgba(30,20,30,0.35)",n.fillRect(u+2+Math.floor(r()*(h-8)),d+4+Math.floor(r()*12),2+Math.floor(r()*5),1))),u+=h}}n.strokeStyle="rgba(154,107,60,0.75)",n.lineWidth=2,n.beginPath(),n.arc(i,s,3*t,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(i,s,1.4*t,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(154,107,60,0.55)";for(let c=0;c<8;c++){let u=c*Math.PI/4,h=(c%2?2.2:3.6)*t;n.beginPath(),n.moveTo(i+Math.cos(u)*h,s+Math.sin(u)*h),n.lineTo(i+Math.cos(u+.18)*.5*t,s+Math.sin(u+.18)*.5*t),n.lineTo(i+Math.cos(u-.18)*.5*t,s+Math.sin(u-.18)*.5*t),n.fill()}for(let c=0;c<900;c++)n.fillStyle=["rgba(232,220,192,0.18)","rgba(20,14,22,0.25)"][c%2],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),1,1)});function P3(){let n=ln.catacombs;ml(n,"candle",e=>e.color.getHex()!==10189823);for(let e of wf)e.node.children.forEach(t=>{if(!t.name&&t.position.y===0&&e.node.children.indexOf(t)>0){let i=At(e.node,t.position.x,1.82,t.position.z,{color:e.realm?Vo:uu,size:1.3,kind:e.realm?"magic":"brazier"});e.mats.push(i.material)}});for(let[e,t]of[[-2.5,-8],[2.5,-8],[-6.9,-8.2],[6.9,-8.2],[-10.4,1],[10.4,1],[-10.2,-6.6],[10.2,-6.6],[-6.2,8.4],[6.2,8.4]])At(n,e,.6,t,{color:Hn,size:1.1,kind:"candle"}),ys(n,e,.65,t,{rate:.4,up:.3,life:.9});At(n,0,1.55,-8.6,{color:uu,size:2.4,kind:"brazier",opacity:.5}),Mf(n,{rate:5,color:16243632,area:[20,16],y:[.4,3.2],life:7})}var L3={hemi:13150368,hemiI:1.05,moon:16763040,moonI:.55};var zg={};wi(zg,{build:()=>N3,fx:()=>O3,light:()=>k3,setWardState:()=>Xo});var Ef=[];function Xo(n,e){let t=Ef[n];if(t){for(let i in t.states)t.states[i].visible=i===e;t.crystal.visible=e!=="broken",t.light.intensity=e==="intact"?10:e==="damaged"?5:0,t.light.color.set(e==="intact"?Ce.amber:14245934)}}vs(n=>{for(let e of Ef)e.crystal.parent?.parent?.visible&&e.crystal.visible&&(e.crystal.rotation.y=n*1.2+e.i,e.crystal.position.y=e.cy+Math.sin(n*2+e.i)*.08)});function N3(){let n=pi("last_ward");n.add(Ms(D3()));let e=11.3,t=9.4,i={[-3]:"stained_glass",[-2]:"spawn_alcove",[-1]:"stained_glass",1:"stained_glass",2:"spawn_alcove",3:"stained_glass"};for(let o=-3;o<=3;o++)if(o===0){Y("marble_wall",0,-t-1.6,0,1,n);for(let a of[-1,1])Y("marble_wall",a*1.6,-t-.3,-a*Math.PI/2,.45,n)}else Y(i[o],o*3.2,-t-.1,0,1,n);for(let o of[-1,1])for(let a=0;a<6;a++)Y("marble_wall",o*(e+.15),-t+1.55+a*3.1,-o*Math.PI/2,.97,n);let s=t+.2;for(let o=0;o<=7;o++){let a=-e+o*(2*e/7);if(Y("marble_post",a,s,0,1,n),o<7){let l=a+e/7;Math.abs(l)>1.7&&Y("marble_rail",l,s,0,2*e/7/3.2,n)}}Y("marble_stairs",0,s-.3,0,1,n),Y("grand_sarcophagus",0,-9.25,0,1,n),cr.forEach(([o,a],l)=>{let c={intact:Y("ward_pillar",o,a,0,1,n),damaged:Y("ward_pillar_damaged",o,a,l,1,n),broken:Y("ward_pillar_broken",o,a,l*2,1,n)},u=Y("ward_crystal",o,a,0,1.25,n),h=2;u.position.y=h;let d=new xt(Ce.amber,10,6,1.6);d.position.set(o,1.6,a),n.add(d),Ef.push({i:l,states:c,crystal:u,light:d,cy:h}),Xo(l,"intact")});for(let o of[-1,1]){Y("statue_mourner",o*2.75,-9.9,0,.95,n),Y("candelabrum",o*2.4,-7.75,0,1,n),Y("statue_mourner",o*10.2,-8.5,-o*.5,.95,n);for(let l of[-4.6,1.6,6.4])Y("candelabrum",o*10.45,l,o*Math.PI/2,1,n);for(let l of[-1.5,4])Y("ritual_banner",o*10.75,l,-o*Math.PI/2,1,n);Y("urn",o*2.3,s+.15,0,.9,n),Y("candles",o*9.5,8.6,o,1,n),Y("candles",o*5.8,-8.4,o*2,1,n);let a=new xt(10189823,7,7,1.6);a.position.set(o*6.4,2.6,-8.2),n.add(a)}let r=new xt(Ce.amber,6,7,1.6);r.position.set(0,2.4,-7.4),n.add(r),n.visible=!1}var D3=()=>bs(57,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#2a2230",n.fillRect(0,0,e,e);let o=14;for(let l=0;l<e;l++)for(let c=0;c<e;c++){let u=(c-i)/t,h=(l-s)/t;if(Math.abs(u)>11.4||Math.abs(h)>9.6)continue;let d=Math.floor((c+l*1.4)/o),f=Math.floor((c-l*1.4)/o),x=d+f&1,v=(c+l*1.4)%o<1||(c-l*1.4+4e3)%o<1;n.fillStyle=v?"#54485f":x?"#7f748c":"#6c617a",n.fillRect(c,l,1,1)}for(let l=0;l<1400;l++)n.fillStyle=["rgba(255,255,255,0.08)","rgba(20,10,30,0.12)"][l%2],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),2,1);let a=Math.hypot(4.5,3.5)*t;n.strokeStyle="#c9a046",n.lineWidth=2;for(let l of[a,2*t])n.beginPath(),n.ellipse(i,s,l,l,0,0,Math.PI*2),n.stroke();n.lineWidth=1;for(let[l,c]of[[4.5,3.5],[-4.5,3.5],[4.5,-3.5],[-4.5,-3.5]])n.beginPath(),n.moveTo(i+l*.35*t,s+c*.35*t),n.lineTo(i+l*t,s+c*t),n.stroke(),n.fillStyle="#c9a046",n.save(),n.translate(i+l*t,s+c*t),n.rotate(Math.PI/4),n.fillRect(-9,-9,18,18),n.restore(),n.fillStyle="#4a3f55",n.save(),n.translate(i+l*t,s+c*t),n.rotate(Math.PI/4),n.fillRect(-7,-7,14,14),n.restore();for(let l=0;l<4;l++){let c=l*Math.PI/2+Math.PI/4;n.beginPath(),n.moveTo(i+Math.cos(c)*.6*t,s+Math.sin(c)*.6*t),n.lineTo(i+Math.cos(c)*1.8*t,s+Math.sin(c)*1.8*t),n.stroke()}for(let l=0;l<220;l++){let c=(r()-.5)*22.4,u=(r()<.5?-1:1)*(7.6+r()*1.8);n.fillStyle=["#c45a7a","#d98ac4","#f7dbb0"][Math.floor(r()*3)],n.fillRect(Math.round(i+c*t),Math.round(s+u*t),2,1)}});function O3(){let n=ln.last_ward;for(let e of Ef){let t=At(e.crystal,0,.35,0,{color:Vo,size:1.3,kind:"magic"});e.glow=t;let[i,s]=cr[e.i];ji(e.crystal,i,1.75,s,{rate:3,color:Fb,color2:16769690,r:.45,rise:.5,w:3,life:1.3}),At(e.states.intact,0,.95,0,{color:Hn,size:1.6,kind:"candle",opacity:.45})}for(let e of[-1,1]){for(let t of[-4.6,1.6,6.4])At(n,e*10.45,1.75,t,{color:Hn,size:1.2,kind:"candle"});At(n,e*2.4,1.75,-7.75,{color:Hn,size:1.2,kind:"candle"});for(let t of[3.2,9.6])At(n,e*t,2.2,-9,{color:e*t>5?12868218:8219647,size:2.6,kind:"window",opacity:.35})}Mf(n,{rate:4,color:14274528,area:[20,16],y:[.6,3.5],life:8})}var k3={hemi:12562672,hemiI:1.3,moon:13680895,moonI:.9};var Hg={};wi(Hg,{build:()=>U3,fx:()=>B3,light:()=>z3,shrineParts:()=>Tf});var jb=[],Zb=[];vs(n=>{for(let e of jb)e.parent?.visible&&(e.scale.set(1+Math.sin(n*7)*.06,1+Math.sin(n*5.3)*.12,1+Math.cos(n*6.1)*.06),e.rotation.y=n*.8);for(let e of Zb)e.node.parent?.visible&&(e.node.position.y=e.y+Math.sin(n*.7+e.p)*.2)});var Tf=[];function U3(){let n=pi("hollow_grounds");n.add(Ms(F3()));let e=Y("soul_shrine",0,0,Math.PI/8,1,n),t=Y("spirit_vessel",0,0,0,1,n);t.position.y=.22;let i=Y("soul_flame",0,0,0,1.1,n);i.position.y=.95,jb.push(i);let s=new xt(6287576,16,8,1.5);s.position.set(0,1.6,0),n.add(s),Tf.push(e,t,i,s);for(let[r,o,a]of[[-9.4,-9.5,0],[-3.5,-9.9,.05],[3.8,-9.7,-.05],[-11.9,-4,Math.PI/2],[-11.9,4.4,Math.PI/2+.1],[11.9,-1.5,Math.PI/2],[11.9,5.6,Math.PI/2-.1],[-7,9.6,.05],[7.4,9.5,-.04]])Y("wall_ruin",r,o,a,1,n);for(let[r,o,a]of[[-5.6,9.7,0],[4.6,9.8,.1],[11.8,2.2,Math.PI/2],[-11.8,.4,Math.PI/2]])Y("fence",r,o,a,.95,n);Y("ruined_gate",0,9.7,0,1,n),Y("dead_tree_big",-8.2,-11.2,.6,1,n),Y("collapsed_tomb",9.4,-10.1,-.3,1,n);for(let r of[-1,1])Y("obelisk",r*1+r*.6,-10.2,r*.2,1,n);for(let[r,o,a]of[[-13.6,7.6,1.2],[13.8,-7.6,2.7],[13.5,8.6,.4],[-14,-2.2,2]])Y("dead_tree_small",r,o,a,1,n);for(let[r,o,a]of[[-9.6,8.5,.2],[9.3,8.4,-.3],[-10.2,-7.9,Math.PI/2]])Y("open_grave",r,o,a,.9,n);for(let[r,o,a]of[[-6.2,-8.9,.2],[6.6,-8.8,-.3],[-10.6,2.6,1.4],[10.6,-4.8,-1.3],[10.8,3.6,-1.6],[-4.2,8.9,.1],[3,9,-.2],[-10.7,-1.6,1.7]])Y("gravestone_cracked",r,o,a,1,n);for(let[r,o]of[[-7.8,-8.3],[8,7.9],[-10.9,6],[10.7,-7],[5.6,-9.4]])Y("spirit_bramble",r,o,r,1,n);for(let[r,o,a]of[[-12.6,-6.8,.4],[12.7,.6,1.9],[-2,10.4,2.6],[2.6,-9,.9]])Y("rubble",r,o,a,.9,n);for(let[r,o,a,l]of[[-13.2,-9.4,3.2,.9],[14.2,-4.6,2.6,.7],[13.8,5,3.6,.6],[-14.4,3.2,2.2,.55]]){let c=Y("floating_rock",r,o,r*.3,l,n);c.position.y=a,Zb.push({node:c,y:a,p:r})}for(let r of[-1,1])for(let o of[-7.6,7.8]){Y("lamp",r*9.8,o,0,1,n);let a=new xt(Ce.amber,10,6.5,1.6);a.position.set(r*9.8,2.1,o),n.add(a)}for(let[r,o]of[[-9,-8.5],[9,8]]){let a=new xt(10189823,5,5,1.6);a.position.set(r,1,o),n.add(a)}n.visible=!1}var F3=()=>bs(71,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#4e4044",n.fillRect(0,0,e,e);for(let a=0;a<6e3;a++)n.fillStyle=["#544548","#483b40","#5a4a44","#443840","#57494d"][Math.floor(r()*5)],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),2+Math.floor(r()*3),2);n.fillStyle="#2e252b";for(let a=0;a<160;a++){let l=r()*e,c=r()*e,u=r()*6.28;for(let h=0;h<10;h++)n.fillRect(Math.round(l),Math.round(c),1,1),u+=(r()-.5)*1.2,l+=Math.cos(u)*2,c+=Math.sin(u)*2}let o=["#6e6270","#665a69","#746878","#5f5462"];for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=(l-i)/t,u=(a-s)/t,h=Math.hypot(c,u);if(h<2.1||h>5.6)continue;let d=Math.floor((h-2.1)/.9),f=(h-2.1)/.9%1,x=Math.round(2*Math.PI*(2.55+d*.9)/1),v=((Math.atan2(u,c)/(2*Math.PI)+1)*x+d*.5)%x,m=Math.floor(v),p=cu(d,m);if(p<d*.2-.05)continue;let y=f<.08||v%1<.07*(2.55+d*.9)/2.5;n.fillStyle=y?"#2f262c":o[Math.floor(p*4)],n.fillRect(l,a,1,1)}for(let a=0;a<9;a++){let l=a/9*Math.PI*2+r()*.4,c=5.2+r(),u=i+Math.cos(l)*c*t,h=s+Math.sin(l)*c*t;for(let d=0;d<30;d++)if(n.fillStyle="#5a3f86",n.fillRect(Math.round(u)-1,Math.round(h),3,1),n.fillStyle="#9b7bff",n.fillRect(Math.round(u),Math.round(h),1,1),l+=(r()-.5)*.6,u+=Math.cos(l)*2.2,h+=Math.sin(l)*2.2,r()<.08){let f=u,x=h,v=l+(r()<.5?.9:-.9);for(let m=0;m<6;m++)n.fillStyle="#7d6bff",n.fillRect(Math.round(f),Math.round(x),1,1),f+=Math.cos(v)*2,x+=Math.sin(v)*2}}for(let a=0;a<700;a++){let l=Math.floor(r()*e),c=Math.floor(r()*e);Math.hypot(l-i,c-s)<6.5*t||(n.fillStyle=["#7a6a4a","#6a5c44","#5c6a45"][Math.floor(r()*3)],n.fillRect(l,c,1,2),n.fillRect(l+1,c-1,1,2),n.fillRect(l-1,c,1,1))}for(let a=0;a<70;a++){let l=r()*e,c=r()*e;if(!(Math.hypot(l-i,c-s)<5*t))for(let u=0;u<22;u++)n.fillStyle=["#a8344a","#c4503a","#8e3a3e"][Math.floor(r()*3)],n.fillRect(Math.round(l+(r()-.5)*22),Math.round(c+(r()-.5)*16),2,1)}});function B3(){let n=ln.hollow_grounds;ml(n,"lamp",e=>e.color.getHex()===Ce.amber);for(let[e,t]of[[-9.8,-7.6],[9.8,-7.6],[-9.8,7.8],[9.8,7.8]])At(n,e,2.12,t,{color:Hn,size:2,kind:"lamp"}),ys(n,e,2.3,t,{rate:.6});At(n,0,1.3,0,{color:hu,size:3.2,kind:"magic",opacity:.5}),ji(n,0,.3,0,{rate:10,color:hu,color2:15720703,r:1.7,rise:1.1,w:2,life:2,inward:!0});for(let e=0;e<9;e++){let t=e/9*Math.PI*2;ys(n,Math.cos(t)*6,.05,Math.sin(t)*6,{rate:.5,color:Vo,spread:1.6,up:.35,life:2.4})}for(let[e,t]of[[-7.8,-8.3],[8,7.9],[-10.9,6],[10.7,-7],[5.6,-9.4]])At(n,e,.7,t,{color:Vo,size:1.4,kind:"magic",opacity:.4})}var z3={hemi:13149886,hemiI:1.25,moon:14196928,moonI:.95};var Vg={};wi(Vg,{bellKick:()=>mu,bellTowerDecoys:()=>_l,bellTowerWarden:()=>Xr,build:()=>H3,fx:()=>V3,light:()=>W3});var qo=null,Ji=null,pu=0,Gg=[];function mu(){pu=1}var Xr=()=>Ji,_l=()=>Gg;vs(n=>{qo&&qo.parent?.parent?.visible&&(pu=Math.max(0,pu-.012),qo.rotation.x=Math.sin(n*(.9+pu*4))*(.05+pu*.3)),Ji&&Ji.root.visible&&Ji.root.parent?.visible&&Ji.tick(n);for(let e of Gg)e.root.visible&&e.root.parent?.visible&&e.tick(n+1.7)});function H3(){let n=pi("bell_tower");n.add(Ms(G3()));let e=[[-9,-9.6],[9,-9.6],[11.6,-7.2],[11.6,7.2],[9,9.6],[-9,9.6],[-11.6,7.2],[-11.6,-7.2]];for(let[l,c]of[[-7.4,"tower_window"],[-4.4,"broken_clock"],[4.4,"tower_window"],[7.4,"tower_window"]])Y(c,l,-9.9,0,.94,n);for(let l of[-1,1])Y("tower_window",l*2.95,-11.3,-l*Math.PI/2,.85,n);Y("tower_window",0,-12.7,0,1,n);let t=Y("bell_frame",0,-10.5,0,.92,n),i=new Pe;i.position.set(0,4.45,-10.5),n.add(i),qo=new Pe,i.add(qo);let s=Y("great_bell",0,0,0,.92,qo);s.position.y=-3.1;let r=Y("bell_clapper",0,0,0,.92,qo);r.position.y=-3;for(let l=1;l<e.length;l++){let[c,u]=e[l],[h,d]=e[(l+1)%e.length],f=Math.hypot(h-c,d-u),x=Math.max(1,Math.round(f/3.2)),v=Math.atan2(-(d-u),h-c);for(let m=0;m<x;m++){let p=(m+.5)/x,y=c+(h-c)*p,w=u+(d-u)*p;Math.abs(w-9.6)<.1&&Math.abs(y)<1.8||Y((l+m)%4===2?"parapet_broken":"parapet",y,w,v,f/x/3.2,n)}}for(let[l,c,u]of[[-11.6,7.2,.6],[11.6,7.2,-.6],[-1.9,9.7,0],[1.9,9.7,0],[-11.6,-7.2,2.4],[11.6,-7.2,-2.4]])Y("gargoyle",l,c,u,.9,n);for(let l of[-1,1])Y("weeping_angel",l*3.7,-9.2,l*-.3,1,n),Y("ritual_banner",l*5.9,-9.25,0,1.1,n),Y("candles",l*2.4,-8.6,l,1,n),Y("candles",l*9.4,-8.3,l*2,1,n),Y("bell_gear",l*10.2,3,l,1,n),Y("rubble",l*7.2,9,l*.8,.9,n);for(let[l,c]of[[-10.4,-7.8],[10.4,-7.8],[-10.4,7.8],[10.4,7.8]]){Y("signal_brazier",l,c,0,1,n);let u=new xt(16751164,12,7.5,1.6);u.position.set(l,2.2,c),n.add(u)}let o=new xt(Ce.amber,10,8,1.6);o.position.set(0,2.6,-7.9),n.add(o),Ji=Eg(l=>wt[l].clone(!0)),n.add(Ji.root);for(let l=0;l<2;l++){let c=Eg(u=>wt[u].clone(!0),{decoy:!0});n.add(c.root),Gg.push(c)}let a=new xt(10189823,8,7,1.6);a.position.set(0,3,.5),Ji.root.add(a),n.visible=!1}var G3=()=>bs(89,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#1b1628",n.fillRect(0,0,e,e);for(let c=0;c<260;c++)n.fillStyle=["#2a2238","#231d33"][c%2],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),2,3);let o=(c,u)=>Math.abs(c)<=11.7&&Math.abs(u)<=9.7&&Math.abs(c)+Math.abs(u)<=18.9,a=["#5f5868","#58516a","#666070","#524b5c"],l=["#6a6276","#635b70","#70687c"];for(let c=0;c<e;c++)for(let u=0;u<e;u++){let h=(u-i)/t,d=(c-s)/t;if(!o(h,d))continue;let f=Math.hypot(h,d),x;if(f<7.4){let v=Math.floor(f/.95),m=Math.max(6,Math.round(2*Math.PI*(v+.5)*.95/1)),p=((Math.atan2(d,h)/(2*Math.PI)+1)*m+v*.5)%m;x=f/.95%1<.08||p%1<.06?"#3a3346":l[Math.floor(cu(v,Math.floor(p))*3)]}else{let v=Math.floor((u+3)/16),m=Math.floor(c/22);x=(u+3)%16<1||c%22<1?"#3a3346":a[Math.floor(cu(v,m)*4)]}n.fillStyle=x,n.fillRect(u,c,1,1)}n.strokeStyle="rgba(201,160,70,0.55)",n.lineWidth=2;for(let c of[7.3,6.4,2.2])n.beginPath(),n.arc(i,s,c*t,0,Math.PI*2),n.stroke();n.fillStyle="rgba(201,160,70,0.35)";for(let c=0;c<8;c++){let u=c*Math.PI/4,h=(c%2?4:6.2)*t;n.beginPath(),n.moveTo(i+Math.cos(u)*h,s+Math.sin(u)*h),n.lineTo(i+Math.cos(u+.22)*1.2*t,s+Math.sin(u+.22)*1.2*t),n.lineTo(i+Math.cos(u-.22)*1.2*t,s+Math.sin(u-.22)*1.2*t),n.fill()}n.fillStyle="rgba(201,160,70,0.6)";for(let c=0;c<24;c++){let u=c/24*Math.PI*2;n.fillRect(Math.round(i+Math.cos(u)*6.85*t)-1,Math.round(s+Math.sin(u)*6.85*t)-1,3,3)}for(let c=0;c<120;c++){let u=Math.floor(r()*e),h=Math.floor(r()*e),d=(u-i)/t,f=(h-s)/t;!o(d,f)||Math.hypot(d,f)<7.6||(n.fillStyle=r()<.5?"#a8344a":"#2c2536",n.fillRect(u,h,2,1))}});function V3(){let n=ln.bell_tower;ml(n,"brazier",e=>e.color.getHex()===16751164);for(let[e,t]of[[-10.4,-7.8],[10.4,-7.8],[-10.4,7.8],[10.4,7.8]])At(n,e,1.7,t,{color:uu,size:2.6,kind:"brazier"}),ys(n,e,1.8,t,{rate:9,color:16765562,spread:.4,up:1.4,life:2.4});if(Db(n,{rate:14,wind:1.3}),Ji){ji(Ji.rig,0,.6,0,{rate:8,color:9071320,color2:8250367,r:1.9,rise:1.6,w:1.6,life:2.4});for(let e of Ji.sides)At(e.pivot,0,-.7,0,{color:16758875,size:1.6,kind:"candle",opacity:.6})}}var W3={hemi:11056368,hemiI:1.3,moon:14213375,moonI:1.6};var Wg={old_churchyard:Ng,forgotten_gardens:Fg,catacombs:Bg,last_ward:zg,hollow_grounds:Hg,bell_tower:Vg};function Jb(n,e=0){Ob(n,e);for(let t of Qb)t.tick(n);for(let t of Lg)t(n,e)}var Qb=[];function eM(n,e,t,i=0){let s=ou[n].build(r=>wt[r].clone(!0),i);return s.root.position.set(e,0,t),Le.add(s.root),Qb.push(s),s}function X3(){At(Zt.body,.42,.3,.14,{color:Hn,size:1.4,kind:"lamp",opacity:.6});let n=new L;Go(Zt.player,8,()=>{g.state!=="playing"&&g.state!=="tutorial"||(Zt.lantern.getWorldPosition(n),g.realm?Pg()<.6&&Ig(n.x,n.y+.1,n.z,{color:14272767,color2:8219647,up:.6,life:1.1}):(g.moving>.3||Pg()<.15)&&Ig(n.x,n.y+.15,n.z,{up:.4}))})}function tM(){for(let n of Object.values(Wg))n.build();for(let n of Object.values(Wg))n.fx();X3()}var Xg=Object.fromEntries(Object.entries(Wg).map(([n,e])=>[n,e.light])),yl={...Xg.old_churchyard},Af=0;function ur(n){Af++;for(let e in ln)ln[e].visible=e===n;Object.assign(yl,Xg[n]||Xg.old_churchyard)}var N={on:!1,index:0,relics:[],phase:"play",entry:null,level:null,t:0,pending:null,armed:!1,holding:!1,wards:[],wave:0,waveN:0,queued:0,wait:0,spawned:0,souls:{carried:0,banked:0,orbs:[],lock:0},boss:null,attacks:[],props:null,gears:[],gearCd:0},ri=()=>Gn[N.index],vl=n=>(n==null||g.realm===n)&&g.invuln<=0&&g.dashRemaining<=0;var q3=new he(16758875),$3=new he(8250367),Rf=n=>n?$3:q3,qg=new Lt(1,1);function $g(){return new jt({uniforms:{color:{value:new he},alpha:{value:1},r:{value:1},w:{value:.8},fill:{value:0},size:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 color; uniform float alpha, r, w, fill, size; varying vec2 vUv;
      void main(){ float d = length(vUv - 0.5) * size;                           // world-space distance from the centre
        float band = step(r - w * 0.5, d) * step(d, r + w * 0.5);             // the hit band
        float disc = step(d, r * fill) * 0.35;                                // charging fill
        float edge = step(r - 0.08, d) * step(d, r + 0.08) * 0.6;             // thin outline
        float a = max(band, max(disc, edge)) * alpha; if (a < 0.01) discard;
        gl_FragColor = vec4(color * (1.0 + band * 0.6), a); }`,transparent:!0,depthWrite:!1,blending:hs})}function Cf(n){let e=[];return{list:e,get(t){for(;e.length<=t;){let i=new Ne(qg,$g());i.rotation.x=-Math.PI/2,i.position.y=n,i.renderOrder=3,Le.add(i),e.push(i)}return e[t]},hideFrom(t){for(let i=t;i<e.length;i++)e[i].visible=!1}}}var nM=new he(10474751),Yg=Cf(.07);function iM(n){let e=R.spirits.bell,t=(e.waveMax+1)*2,i=0;for(let s of we.enemies){if(s.kind!=="bell"||s.spawn>0)continue;let r=s.realm===g.realm;if(s.pulse){let o=Yg.get(i++),a=o.material.uniforms;o.visible=!0,o.scale.set(t,t,1),o.position.set(s.pulse.x,.07,s.pulse.z),a.size.value=t,a.color.value.copy(nM),a.r.value=s.pulse.r,a.w.value=e.band*2,a.fill.value=0,a.alpha.value=(r?.85:.2)*(1-Math.pow(s.pulse.r/e.waveMax,3))}if(s.charge>0){let o=Yg.get(i++),a=o.material.uniforms;o.visible=!0,o.scale.set(t,t,1),o.position.set(s.pos.x,.07,s.pos.y),a.size.value=t,a.color.value.copy(nM),a.r.value=e.waveMax,a.w.value=.06,a.fill.value=s.charge*.25,a.alpha.value=(r?.7:.15)*(.5+.5*Math.abs(Math.sin(n*14)))}}Yg.hideFrom(i)}var sM=.35,en=null,$o=n=>{en=n},rM=()=>en,bl=()=>R.arena.x,Ml=()=>R.arena.z,Kg=()=>R.arena.playerPad;function K3(n){return Math.abs(n)<=R.campaign.portalAperture}function oM(n,e=Kg()){return n.x=Je.clamp(n.x,-bl()+e,bl()-e),n.y=Je.clamp(n.y,-Ml()+e,Ml()-e),n}function j3(n){return en?.walls?xl.filter(e=>e.realm===n):[]}var Z3=()=>en?.solids||[];function Jt(n,e,t=sM){for(let i of j3(e)){let s=i.w/2+t,r=i.h/2+t;if(Math.abs(n.x-i.x)<s&&Math.abs(n.y-i.z)<r)return i}for(let i of Z3())if(Math.hypot(n.x-i.x,n.y-i.z)<i.r+t)return i;return null}function aM(n,e,t=sM){let i=Jt(n,e,t);if(!i)return n;if(i.r!==void 0){let u=n.x-i.x,h=n.y-i.z,d=Math.hypot(u,h)||1,f=(i.r+t+1e-4)/d;return n.x=i.x+(d>1e-6?u:1)*f,n.y=i.z+(d>1e-6?h:0)*f,n}let s=i.w/2+t,r=i.h/2+t,o=n.x-i.x,a=n.y-i.z,l=s-Math.abs(o),c=r-Math.abs(a);return l<c?n.x+=Math.sign(o||1)*l:n.y+=Math.sign(a||1)*c,n}function J3(n,e,t){if(!en?.walls&&!en?.solids||!Jt(e,t))return e;let i=new ne(e.x,n.y),s=new ne(n.x,e.y);return Jt(i,t)?Jt(s,t)?n.clone():s:i}function Q3(){let n=[];if(en?.portals)for(let e of[-bl(),bl()])n.push({axis:"x",v:e,open:t=>K3(t)});if(en?.portalsNS)for(let e of[-Ml(),Ml()])n.push({axis:"y",v:e,open:t=>en.portalsNS.some(i=>Math.abs(t-i)<=R.campaign.portalAperture)});return n}function eI(n,e){let t=null;for(let i of Q3()){let s=i.axis==="x"?"y":"x",r=n[i.axis],o=e[i.axis],a=o-r;if(Math.abs(a)<1e-8||!(r>i.v&&o<=i.v||r<i.v&&o>=i.v||r===i.v&&Math.sign(a)===Math.sign(i.v)))continue;let l=(i.v-r)/a;if(l<0||l>1||t&&l>=t.t)continue;let c=n[s]+(e[s]-n[s])*l;if(!i.open(c))continue;let u=new ne,h=new ne,d=new ne;u[i.axis]=i.v,u[s]=c,h[i.axis]=-i.v,h[s]=c,d[i.axis]=-i.v+(o-i.v),d[s]=c+(e[s]-c),t={t:l,at:u,out:h,rest:d}}return t}var jg=!1;function tI(n,e,t){if(!en?.walls&&!en?.solids||!Jt(e,t))return e;jg=!0;let i=aM(e.clone(),t);if(!Jt(i,t))return i;for(let s=.95;s>0;s-=.05){let r=n.clone().lerp(e,s);if(!Jt(r,t))return r}return n.clone()}function Yo(n,e,t,i=!1){let s=[],r=n.clone(),o=e.clone();for(let a=0;a<3;a++){let l=eI(r,o);if(!l)break;s.push([r.clone(),l.at.clone()]),r=l.out.clone(),o=l.rest.clone()}if(o=i?tI(r,o,t):J3(r,o,t),!en?.portals&&!en?.portalsNS)oM(o);else{let a=en.portals?0:Kg(),l=en.portalsNS?0:Kg();o.x=Je.clamp(o.x,-bl()+a,bl()-a),o.y=Je.clamp(o.y,-Ml()+l,Ml()-l)}return(en?.walls||en?.solids)&&aM(o,t),s.push([r.clone(),o.clone()]),{pos:o,segs:s}}function If(n,e,t,i){let s=n.clone().addScaledVector(e,t);jg=!1;let r=Yo(n,s,i,!0);return r.adjusted=jg,r}function lM(n,e){let t=n.map(([r,o])=>r.distanceTo(o)),i=t.reduce((r,o)=>r+o,0)||1,s=Je.clamp(e,0,1)*i;for(let r=0;r<n.length;r++){if(s<=t[r]||r===n.length-1){let[o,a]=n[r],l=t[r]<1e-6?1:s/t[r];return o.clone().lerp(a,Je.clamp(l,0,1))}s-=t[r]}return n[n.length-1][1].clone()}function cM(n,e){if(!en?.walls&&!en?.solids||!Jt(n,e))return n.clone();let t=R.campaign.unstick;for(let i=.25;i<=t+1e-6;i+=.25)for(let s=0;s<16;s++){let r=s/16*Math.PI*2,o=new ne(n.x+Math.cos(r)*i,n.y+Math.sin(r)*i);if(oM(o),!Jt(o,e))return o}return null}function uM(n,e){return!!Jt(n,e,.15)}function gu(n,e,t,i=.15){if(!en?.walls&&!en?.solids)return null;let s=n.distanceTo(e),r=Math.max(1,Math.ceil(s/.08)),o=new ne;for(let a=1;a<=r;a++)if(o.copy(n).lerp(e,a/r),Jt(o,t,i))return o.clone();return null}var Zg=[{id:1,name:"Dusk",hp:5,invuln:1.6,speed:.76,fire:1.5,proj:.85,count:.6,wardHp:1.8,wardDps:.6,souls:16,bossHp:7,bossCd:1.5,loot:1.6,bossAdds:.5,ring:.6,gears:2.2,swift:0},{id:2,name:"Nightfall",hp:4,invuln:1.3,speed:.9,fire:1.18,proj:.95,count:.85,wardHp:1.25,wardDps:.85,souls:21,bossHp:10,bossCd:1.18,loot:1.3,bossAdds:.75,ring:.8,gears:1.5,swift:0},{id:3,name:"Midnight",hp:3,invuln:1,speed:1,fire:1,proj:1,count:1,wardHp:1,wardDps:1,souls:25,bossHp:12,bossCd:1,loot:1,bossAdds:1,ring:1,gears:1,swift:0},{id:4,name:"Witching Hour",hp:3,invuln:.9,speed:1.08,fire:.88,proj:1.06,count:1.18,wardHp:.82,wardDps:1.12,souls:27,bossHp:13,bossCd:.9,loot:1.8,bossAdds:1,ring:1,gears:1,swift:2},{id:5,name:"Dead of Night",hp:2,invuln:1,speed:1.12,fire:.8,proj:1.1,count:1.25,wardHp:.75,wardDps:1.2,souls:29,bossHp:13,bossCd:.88,loot:2.4,bossAdds:1,ring:1,gears:1,swift:3}],Pf=3,hM=Pf,xu=()=>hM;function Ss(n){let e=Zg[Math.min(5,Math.max(1,Math.round(+n||Pf)))-1];hM=e.id,ib();let t=R,i=nb;return t.player.maxHp=e.hp,t.player.hitInvuln=i.player.hitInvuln*e.invuln,t.enemy.wandererSpeed=i.enemy.wandererSpeed*e.speed,t.enemy.wandererSpeedPerSec=i.enemy.wandererSpeedPerSec*e.speed,t.enemy.wispShootInterval=i.enemy.wispShootInterval*e.fire,t.projectile.speed=i.projectile.speed*e.proj,t.spirits.moth.speed=i.spirits.moth.speed*e.speed,t.spirits.choir.speed=i.spirits.choir.speed*e.speed,t.spirits.bell.interval=i.spirits.bell.interval*e.fire,t.spirits.bell.waveSpeed=i.spirits.bell.waveSpeed*e.proj,t.spirits.bloom.interval=i.spirits.bloom.interval*e.fire,t.campaign.wardHp=i.campaign.wardHp*e.wardHp,t.campaign.soulGoal=e.souls,t.campaign.bossHp=e.bossHp,Object.assign(t.difficulty,{tier:e.id,count:e.count,wardDps:e.wardDps,wardSpeed:e.speed,bossCd:e.bossCd,loot:e.loot,bossAdds:e.bossAdds,ring:e.ring,gears:e.gears}),t.items.drop.weights.swift=e.swift,e}function dM(n,e){let t=R.difficulty.count;if(e===0||t===1)return n;let i=[];return t<1?(n.forEach((s,r)=>{Math.floor((r+1)*t)>Math.floor(r*t)&&i.push(s)}),i.length?i:n.slice(0,1)):(n.forEach((s,r)=>{i.push(s),(s.kind==="wanderer"||s.kind==="wisp")&&Math.floor((r+1)*(t-1))>Math.floor(r*(t-1))&&i.push({...s,pos:[-s.pos[0],s.pos[1]+.9]})}),i)}function fM(n){return()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function qr(n=1){let e=fM(n),t=()=>e();return t.seed=i=>(t.current=i>>>0,e=fM(t.current),t.current),t.current=n>>>0,t.range=(i,s)=>i+(s-i)*e(),t.int=i=>Math.floor(e()*i),t.chance=i=>e()<i,t.sign=()=>e()<.5?-1:1,t}var Nt=qr(1),Et=qr(2);function nI(){try{return crypto.getRandomValues(new Uint32Array(1))[0]}catch{return(Date.now()^Math.random()*4294967296)>>>0}}function Lf(n=nI()){return Nt.seed(n),Et.seed(n^2654435769),n>>>0}var Of=900,hr=new Gt,Nf=new Float32Array(Of*3),Df=new Float32Array(Of*3),mM=new Float32Array(Of);hr.setAttribute("position",new Ut(Nf,3));hr.setAttribute("color",new Ut(Df,3));hr.setAttribute("size",new Ut(mM,1));hr.setDrawRange(0,0);var iI=new jt({vertexShader:"attribute float size; attribute vec3 color; varying vec3 vC; void main(){ vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_PointSize = size; }",fragmentShader:"varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.); }",depthWrite:!1}),Jg=new qs(hr,iI);Jg.frustumCulled=!1;Jg.renderOrder=5;Le.add(Jg);var Ko=[],pM=0;function Yt(n,e,t,{n:i=8,color:s=Ce.amber,speed:r=3,up:o=2,life:a=.6,size:l=2,spread:c=1,grav:u=-4,vx:h=0,vz:d=0}={}){let f=new he(s).convertSRGBToLinear();for(let x=0;x<i&&Ko.length<Of;x++){let v=Et()*Math.PI*2,m=r*(.3+Et()*.7);Ko.push({x:n+(Et()-.5)*c*.3,y:e,z:t+(Et()-.5)*c*.3,vx:Math.cos(v)*m+h,vy:o*(.5+Et()),vz:Math.sin(v)*m+d,life:a,max:a,c:f,size:l+(Et()<.3?1:0),grav:u})}}function gM(n){let e=0;for(let t=0;t<Ko.length;t++){let i=Ko[t];i.life-=n,!(i.life<=0)&&(i.vy+=i.grav*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n,i.vx*=1-2.5*n,i.vz*=1-2.5*n,i.y<.02&&(i.y=.02,i.vy*=-.3),Ko[e++]=i)}if(Ko.length=e,!(e===0&&pM===0)){for(let t=0;t<e;t++){let i=Ko[t];Nf[t*3]=i.x,Nf[t*3+1]=i.y,Nf[t*3+2]=i.z;let s=Math.min(1,i.life/i.max*2);Df[t*3]=i.c.r*s+.02,Df[t*3+1]=i.c.g*s+.02,Df[t*3+2]=i.c.b*s+.03,mM[t]=i.size}hr.setDrawRange(0,e),pM=e,e!==0&&(hr.attributes.position.needsUpdate=hr.attributes.color.needsUpdate=hr.attributes.size.needsUpdate=!0)}}var bM="gs_settings",Be,wl,Kr,fr,Es,Zo,Jo,Qo,jn=!1,ea=!1,bu=!1,Gf=null,Yr=!1,jo=!1,El=.7,ta=.55;function sI(){try{let n=JSON.parse(localStorage.getItem(bM)||"{}");typeof n.sfx=="number"&&(El=Vf(n.sfx)),typeof n.music=="number"&&(ta=Vf(n.music)),typeof n.muted=="boolean"&&(jn=n.muted)}catch{}}function Qg(){try{localStorage.setItem(bM,JSON.stringify({sfx:El,music:ta,muted:jn}))}catch{}}var Vf=n=>Math.max(0,Math.min(1,n));sI();function Ts(){if(Be)return!0;let n=window.AudioContext||window.webkitAudioContext;return n?(Be=new n,wl=Be.createGain(),wl.gain.value=jn?0:1,wl.connect(Be.destination),Kr=Be.createGain(),Kr.gain.value=El,Kr.connect(wl),fr=Be.createGain(),fr.gain.value=jn?0:ta,fr.connect(wl),Es=Be.createGain(),Es.gain.value=0,Es.connect(fr),Zo=Be.createGain(),Zo.gain.value=0,Zo.connect(fr),Jo=Be.createGain(),Jo.gain.value=0,Jo.connect(fr),Qo=Be.createGain(),Qo.gain.value=0,Qo.connect(fr),!0):!1}var Bf=1.5,rI=.7;function _u(n,e,t){if(n._to===e)return;n._to=e;let i=Be.currentTime,s=n.gain.value;if(n.gain.cancelAndHoldAtTime?n.gain.cancelAndHoldAtTime(i):(n.gain.cancelScheduledValues(i),n.gain.setValueAtTime(s,i)),t<=.2||s===e){n.gain.linearRampToValueAtTime(e,i+t);return}let r=48,o=new Float32Array(r);for(let a=0;a<r;a++){let l=a/(r-1)*Math.PI/2;o[a]=e>s?s+(e-s)*Math.sin(l):e+(s-e)*Math.cos(l)}n.gain.setValueCurveAtTime(o,i+.01,t)}function dr(){if(!Ts())return;wl.gain.value=jn?0:1,Kr.gain.value=El,_u(fr,jn?0:ta,.15);let n=ea&&!$r;_u(Es,n&&!Yr&&!jo?1:0,Bf),_u(Qo,n&&jo&&!Yr?1:0,Bf),_u(Jo,n&&Yr?.5:0,Bf),_u(Zo,bu||$r?1:0,rI)}function Qt(n,e,{type:t="square",vol:i=.15,slide:s=0,delay:r=0,attack:o=.005,dest:a}={}){if(!Ts()||jn)return;let l=Be.currentTime+r,c=Be.createOscillator(),u=Be.createGain();c.type=t,c.frequency.setValueAtTime(n,l),s&&c.frequency.exponentialRampToValueAtTime(Math.max(20,n*s),l+e),u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(i,l+o),u.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(u),u.connect(a||Kr),c.start(l),c.stop(l+e+.05)}function mi(n,{vol:e=.2,f0:t=800,f1:i=3e3,q:s=1.5,delay:r=0,dest:o}={}){if(!Ts()||jn)return;let a=Be.currentTime+r,l=Math.floor(Be.sampleRate*n),c=Be.createBuffer(1,l,Be.sampleRate),u=c.getChannelData(0);for(let x=0;x<l;x++)u[x]=Et()*2-1;let h=Be.createBufferSource();h.buffer=c;let d=Be.createBiquadFilter();d.type="bandpass",d.Q.value=s,d.frequency.setValueAtTime(t,a),d.frequency.exponentialRampToValueAtTime(i,a+n);let f=Be.createGain();f.gain.setValueAtTime(e,a),f.gain.exponentialRampToValueAtTime(1e-4,a+n),h.connect(d),d.connect(f),f.connect(o||Kr),h.start(a)}var MM={clean:"audio/melodic_clean_loop.ogg",spirit:"audio/melodic_spirit_reverb_loop.ogg",swap:"audio/sfx_world_switch.ogg"},SM="audio/title_minimal_melody_loop.ogg",Dt=null,ex=null,$r=!1;function qf(n){let e=new Audio;return e.loop=!0,e.preload="auto",e.src=n,e.load(),e}try{Dt=qf(SM)}catch{Dt=null}function wM(){if(!Ts())return!1;if(!Dt)try{Dt=qf(SM)}catch{Dt=null}if(!Dt||Dt._wired)return!!Dt;try{Be.createMediaElementSource(Dt).connect(Zo),Dt._wired=!0}catch{Dt=null}return!!Dt}function kf(){if(!(!Be||!wM())){if(clearTimeout(ex),ex=null,bu||$r){let n=()=>{Dt.play().catch(()=>{})};n(),Dt.readyState<2&&Dt.addEventListener("canplay",n,{once:!0})}else ex=setTimeout(()=>{!bu&&Dt&&Dt.pause()},450);dr()}}var EM={boss:"audio/boss_theme_loop.ogg",scene:"audio/story_chiptune.ogg"},pr={};function TM(n){if(!pr[n])try{pr[n]={el:qf(EM[n]),wired:!1}}catch{return null}return pr[n]}function xM(n,e){let t=TM(n);if(!t||!Ts())return;if(!t.wired)try{Be.createMediaElementSource(t.el).connect(n==="boss"?Qo:Jo),t.wired=!0}catch{return}clearTimeout(t.timer);let i=n==="boss"?Qo:Jo;if(e&&(t.el.paused||i.gain.value<.05))try{t.el.currentTime=0}catch{}let s=()=>t.el.play().catch(()=>{});s(),t.el.readyState<2&&t.el.addEventListener("canplay",s,{once:!0})}function Uf(n){let e=pr[n];e&&(clearTimeout(e.timer),e.timer=setTimeout(()=>{(n==="boss"?jo:Yr)||e.el.pause()},Bf*1e3+300))}var oI=.27,aI=.25,lI=.03,Bt=null,na=!1,Wf=0,zf=null,Xf=null,ws=null,Tl=()=>!!Bt&&!na;function AM(){if(!ws)try{ws={};for(let n of["clean","spirit"]){let e=qf(MM[n]);e.addEventListener("error",()=>{na=!0,ea&&!Gf&&(Gf=setInterval(RM,230))}),ws[n]=e}}catch{ws=null,na=!0}}function cI(n,e=2e4){return!n||n.readyState>=4?Promise.resolve():new Promise(t=>{let i=()=>{clearTimeout(s),t()};n.addEventListener("canplaythrough",i,{once:!0}),n.addEventListener("error",i,{once:!0});let s=setTimeout(i,e)})}function Hf(){if(Bt||na||!Ts())return Tl();if(AM(),!ws)return!1;try{Bt={};for(let n of["clean","spirit"]){let e=ws[n],t=Be.createGain();t.gain.value=n==="clean"?1:0,Be.createMediaElementSource(e).connect(t),t.connect(Es),Bt[n]={el:e,g:t}}fetch(MM.swap).then(n=>n.arrayBuffer()).then(n=>Be.decodeAudioData(n)).then(n=>{zf=n}).catch(()=>{})}catch{Bt=null,na=!0}return Tl()}function uI(){if(!Hf())return;clearTimeout(Xf),Xf=null;let n=!Bt.clean.el.paused;Wf=0;for(let e of["clean","spirit"]){let{el:t,g:i}=Bt[e];if(i.gain.cancelScheduledValues(Be.currentTime),i.gain.value=e==="clean"?1:0,!n)try{t.currentTime=0}catch{}t.play().catch(()=>{})}}function hI(){Bt&&(clearTimeout(Xf),Xf=setTimeout(()=>{if(!ea)for(let n in Bt)Bt[n].el.pause()},300))}var dI=Float32Array.from({length:16},(n,e)=>Math.cos(e/15*Math.PI/2)),fI=Float32Array.from({length:16},(n,e)=>Math.sin(e/15*Math.PI/2));function _M(n,e=0){if(!Tl()||n===Wf)return;Wf=n;let t=n?Bt.clean:Bt.spirit,i=n?Bt.spirit:Bt.clean;try{Math.abs(i.el.currentTime-t.el.currentTime)>lI&&(i.el.currentTime=t.el.currentTime)}catch{}let s=Be.currentTime+e;for(let[r,o]of[[t,dI],[i,fI]]){let a=r.g.gain;a.cancelAndHoldAtTime?a.cancelAndHoldAtTime(Be.currentTime):a.cancelScheduledValues(Be.currentTime),a.setValueCurveAtTime(o,s,aI)}}var tx=[0,3,5,7,10,12,15,17,19,22],vu=(n,e)=>n*Math.pow(2,tx[e%tx.length]/12+Math.floor(e/tx.length)),Sl=0;function RM(){if(!ea||jn||ta<=.001||Tl())return;let n=[110,110,98,103.8][Math.floor(Sl/8)%4];Sl%8===0&&Qt(n/2,1.6,{type:"triangle",vol:.22,dest:Es,attack:.05}),Sl%2===0&&Et()<.6&&Qt(vu(n*2,[0,2,4,3,5,4,2,1][Sl%8]),.5,{type:"triangle",vol:.07,dest:Es,attack:.01}),Sl%4===2&&mi(.05,{vol:.03,f0:6e3,f1:7e3,q:3,dest:Es}),Sl++}var yu=null,CM=()=>{if(yu)return yu;let n=Be.sampleRate*3;yu=Be.createBuffer(1,n,Be.sampleRate);let e=yu.getChannelData(0),t=0;for(let i=0;i<n;i++){let s=Math.random()*2-1;t=(t+.02*s)/1.02,e[i]=(s*.6+t*6)*.5}return yu},pI={rain:{layers:[{type:"bandpass",f:5200,q:.35,vol:.075},{type:"bandpass",f:1900,q:.5,vol:.05},{type:"lowpass",f:240,q:.7,vol:.05,lfo:.08,depth:.5}],events:[[n=>mi(.05,{vol:.05,f0:3400,f1:1800,q:4,dest:n}),180,900]],loopMs:6e3,onLoop:n=>{mi(.1,{vol:.07,f0:1800,f1:400,q:1,delay:2,dest:n}),yM(n,2.8,3.4,.2),mi(.08,{vol:.03,f0:1600,f1:500,q:1,delay:4.35,dest:n}),yM(n,5.2,1.7,.08)}},hall:{layers:[{type:"bandpass",f:520,q:.9,vol:.055,lfo:.11,depth:.8},{type:"bandpass",f:1500,q:7,vol:.012,lfo:.07,depth:.9},{type:"lowpass",f:140,q:.7,vol:.05,lfo:.05,depth:.4}],drones:[[55,.028],[82.4,.012]],events:[[n=>{Qt(1100+Math.random()*500,.9,{type:"sine",vol:.012,slide:.7,dest:n})},2500,7e3]]},hall_calm:{layers:[{type:"bandpass",f:460,q:.9,vol:.03,lfo:.09,depth:.8},{type:"lowpass",f:130,q:.7,vol:.035,lfo:.05,depth:.4}],drones:[[55,.02],[110,.006]],events:[]},draft:{layers:[{type:"lowpass",f:260,q:.8,vol:.075,lfo:.2,depth:.6},{type:"bandpass",f:700,q:2,vol:.02,lfo:.13,depth:.9}],events:[[n=>mi(.025+Math.random()*.03,{vol:.03,f0:4e3+Math.random()*2e3,f1:2500,q:1.5,dest:n}),60,420],[n=>{let e=1200+Math.random()*500;for(let t=0;t<3;t++)Qt(e,.12,{type:"sine",vol:.045/(1+t*1.6),slide:.6,delay:t*.28,dest:n})},2600,6200]]},candles:{layers:[{type:"bandpass",f:420,q:.8,vol:.035,lfo:.09,depth:.7},{type:"lowpass",f:200,q:.7,vol:.02,lfo:.06,depth:.5}],events:[[n=>mi(.02+Math.random()*.02,{vol:.016,f0:3800,f1:2200,q:2,dest:n}),150,800],[n=>Qt(2400+Math.random()*900,.5,{type:"sine",vol:.006,slide:.98,dest:n}),3500,9e3]]}};function yM(n,e,t,i){if(!Be)return;let s=Be.currentTime+e,r=Be.createBufferSource();r.buffer=CM();let o=Be.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(260,s),o.frequency.exponentialRampToValueAtTime(70,s+t),o.Q.value=.8;let a=Be.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(i,s+t*.18),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(n),r.start(s,Math.random()*2),r.stop(s+t+.1)}var Ff=null,vM={start(n){let e=pI[n];if(!e||!Ts())return;this.stop(!0);let t=Be.createGain();t.gain.setValueAtTime(0,Be.currentTime),t.gain.linearRampToValueAtTime(.45,Be.currentTime+1.4),t.connect(Kr);let i=[],s=[];for(let o of e.layers){let a=Be.createBufferSource();a.buffer=CM(),a.loop=!0,a.playbackRate.value=.9+Math.random()*.2;let l=Be.createBiquadFilter();l.type=o.type,l.frequency.value=o.f,l.Q.value=o.q;let c=Be.createGain();if(c.gain.value=o.vol,o.lfo){let u=Be.createOscillator(),h=Be.createGain();u.frequency.value=o.lfo,h.gain.value=o.vol*o.depth,u.connect(h),h.connect(c.gain),u.start(),i.push(u)}a.connect(l),l.connect(c),c.connect(t),a.start(0,Math.random()*2),i.push(a)}for(let[o,a]of e.drones||[]){let l=Be.createOscillator(),c=Be.createGain(),u=Be.createOscillator(),h=Be.createGain();l.type="sine",l.frequency.value=o,c.gain.value=a,u.frequency.value=.06+Math.random()*.05,h.gain.value=a*.5,u.connect(h),h.connect(c.gain),l.connect(c),c.connect(t),l.start(),u.start(),i.push(l,u)}let r=([o,a,l])=>{let c=()=>{jn||o(t),s.push(setTimeout(c,a+Math.random()*(l-a)))};s.push(setTimeout(c,a*Math.random()))};if((e.events||[]).forEach(r),e.onLoop){let o=()=>{jn||e.onLoop(t),s.push(setTimeout(o,e.loopMs))};o()}Ff={out:t,nodes:i,timers:s}},stop(n=!1){if(!Ff||!Be)return;let{out:e,nodes:t,timers:i}=Ff;Ff=null,i.forEach(clearTimeout);let s=Be.currentTime,r=n?.05:.7;e.gain.cancelScheduledValues(s),e.gain.setValueAtTime(e.gain.value,s),e.gain.linearRampToValueAtTime(0,s+r),setTimeout(()=>{t.forEach(o=>{try{o.stop()}catch{}});try{e.disconnect()}catch{}},r*1e3+100)}},me={preloadMusic(){AM();let n=[Dt,ws&&ws.clean,ws&&ws.spirit].filter(Boolean);return Promise.all(n.map(e=>cI(e)))},unlock(){Ts()&&(Be.state==="suspended"&&Be.resume(),wM(),Dt&&Dt.readyState<3&&Dt.addEventListener("canplay",Hf,{once:!0}),setTimeout(Hf,2500),Dt&&Dt.readyState>=3&&Hf(),bu&&Dt&&Dt.paused&&kf())},theme(n){if(bu=!!n,!n&&ea&&Bt&&!na){let e=()=>Bt.clean.el.readyState>=3;if(!e()){$r=!0;let t=()=>{!$r||!e()||($r=!1,kf())};Bt.clean.el.addEventListener("canplay",t),setTimeout(()=>{$r=!1,kf()},3e3)}}n&&($r=!1),Be&&(kf(),dr())},start(){this.unlock(),dr()},getVolumes(){return{sfx:El,music:ta,muted:jn}},setSfxVolume(n){El=Vf(n),dr(),Qg()},setMusicVolume(n){ta=Vf(n),dr(),Qg()},toggleMute(){jn=!jn,dr(),Qg()},music(n){Ts()&&(ea=n,jo=!1,Yr=!1,Uf("boss"),Uf("scene"),dr(),n?(uI(),!Tl()&&!Gf&&(Gf=setInterval(RM,230))):hI())},musicState(){return{run:ea,scene:Yr,boss:jo}},warm(n){!pr[n]&&EM[n]&&TM(n)},bossMusic(n,e=!1){n===jo&&!e||(jo=n,n?xM("boss",!0):Uf("boss"),Be&&dr())},sceneMusic(n,e=!1){n===Yr&&!e||(Yr=n,n?xM("scene",e):Uf("scene"),Be&&dr())},cross(n){if(zf&&Ts()&&!jn){let e=Be.createBufferSource();e.buffer=zf,e.connect(Kr),e.start(),_M(n,oI);return}mi(.22,{vol:.28,f0:n?600:2200,f1:n?3200:500,q:2}),Qt(n?330:440,.18,{type:"sine",vol:.12,slide:n?1.5:.66}),_M(n)},audioState(){return{g:Be?[fr.gain.value,Es.gain.value,Zo.gain.value]:null,buses:Be?{game:Es.gain.value,title:Zo.gain.value,scene:Jo.gain.value,boss:Qo.gain.value}:null,els:{scene:pr.scene?!pr.scene.el.paused:!1,boss:pr.boss?!pr.boss.el.paused:!1},title:Dt?!Dt.paused:!1,loops:Tl(),failed:na,realm:Wf,swapReady:!!zf,playing:!!Bt&&!Bt.clean.el.paused,t:Bt?[Bt.clean.el.currentTime,Bt.spirit.el.currentTime]:null,gain:Bt?[Bt.clean.g.gain.value,Bt.spirit.g.gain.value]:null}},banish(n){Qt(vu(523.25,n-1),.25,{type:"square",vol:.09}),Qt(vu(523.25,n+1),.3,{type:"triangle",vol:.1,delay:.05}),mi(.12,{vol:.12,f0:4e3,f1:9e3,q:1})},ambience(n){this.unlock(),vM.start(n)},ambienceStop(){vM.stop()},hit(){Qt(140,.3,{type:"sawtooth",vol:.2,slide:.4}),mi(.25,{vol:.25,f0:300,f1:100,q:.8})},blip(n=!0){this.unlock(),Qt(n?784:659,.06,{type:"square",vol:.045})},deny(){this.unlock(),Qt(180,.12,{type:"square",vol:.06,slide:.8})},pickup(){Qt(660,.09,{type:"triangle",vol:.08}),Qt(990,.14,{type:"triangle",vol:.07,delay:.06})},drop(){Qt(300,.12,{type:"sine",vol:.09,slide:.6}),mi(.08,{vol:.06,f0:1200,f1:400})},pop(){mi(.14,{vol:.16,f0:3200,f1:1400,q:2}),Qt(880,.1,{type:"sine",vol:.08,slide:.5})},pulse(){Qt(140,.35,{type:"sine",vol:.12,slide:.5}),mi(.2,{vol:.1,f0:600,f1:200,q:.8})},toll(){Qt(196,.9,{type:"sine",vol:.11}),Qt(392*1.19,.6,{type:"triangle",vol:.05})},crack(){mi(.18,{vol:.2,f0:2600,f1:700,q:1.2}),Qt(330,.12,{type:"square",vol:.05,slide:.6})},zap(){Qt(900,.18,{type:"square",vol:.04,slide:.35})},win(){[0,2,4,5,7].forEach((n,e)=>Qt(vu(392,n),.5,{type:"triangle",vol:.12,delay:e*.12}))},lose(){[4,3,1,0].forEach((n,e)=>Qt(vu(196,n),.6,{type:"triangle",vol:.12,delay:e*.18}))}};var mI=.016666666666666666,jr={tick:0};function $f(n=mI,e=3){let t=0;return{feed(i,s){t+=i;let r=0;for(;t>=n-1e-6&&r<e;)s(n),t-=n,r++;return t>=n&&(t=0),r},reset(){t=0}}}var Mu=new Map,Al=[],gI=512,xI=0;function Vt(n,e){return Mu.has(n)||Mu.set(n,new Set),Mu.get(n).add(e),()=>Mu.get(n).delete(e)}function Re(n,e={}){let t={seq:++xI,type:n,tick:jr.tick,t:g.elapsed,...e};Al.push(t),Al.length>gI&&Al.shift();for(let i of[n,"*"])for(let s of Mu.get(i)??[])try{s(t)}catch(r){console.error(r)}return t}function IM(){Al.length=0}var nx={moth:"moth",bell:"bell",bloom:"bloom",choir:"choir"},LM=1,NM=()=>{LM=1},sx=[new he(16769720),new he(13218559)],_I=new ti(.62,.78,16);function yI(n){let e=_I,t=new je({color:n?Ce.lavender:Ce.amber,transparent:!0,depthWrite:!1}),i=new Ne(e,t);return i.rotation.x=-Math.PI/2,i.position.y=.045,i}function tn(n={}){let e=n.wisp??(g.elapsed>R.pacing.wispAfter&&Nt.chance(R.pacing.wispChance)),t=n.realm??(Nt.chance(.5)?0:1),i=n.pos;if(!i)for(let d=0;d<20;d++){let f=Nt.int(4);if(i=new ne(Nt.range(-1,1)*(nr-1),Nt.range(-1,1)*(ir-.5)),f===0?i.x=-nr+.8:f===1?i.x=nr-.8:f===2?i.y=-ir+.6:i.y=ir-.6,i.distanceTo(g.pos)>R.enemy.spawnMinDist&&!Jt(i,t,.5))break}let s=n.kind&&nx[n.kind]?n.kind:e?"wisp":"wanderer",r=new Pe,o=null,a;nx[s]?(o=ou[nx[s]].build(d=>wt[d].clone(!0),Et()*20),a=Sg(o.root)):a=Sg(wt[e?"wisp":"wanderer"].clone(!0)),a.traverse(d=>{d.isMesh&&(d.castShadow=!1,d.material.transparent=!0)}),e||a.scale.setScalar(1),r.add(a);let l=iu(a),c=yI(t);if(r.add(c),!o){let d=su(1.4);r.add(d)}Le.add(r);let u=[];a.traverse(d=>{d.isMesh&&!d.userData.outline&&d.material.emissive&&u.push({m:d.material,base:d.material.color.clone(),em:d.material.emissive.clone()})});let h={id:LM++,node:r,body:a,outline:l,ring:c,mats:u,pos:i,realm:t,wisp:e,shoot:1.2+Nt()*1.1,bob:Et()*6.28,spawn:R.enemy.spawnWindup,dead:!1,targeted:!1,vis:-1,charge:0,kind:s,rig:o,shield:s==="choir"?R.spirits.choir.shield:0,pulse:null,zig:s==="moth"?Nt()*6.28:0};return s==="bell"&&(h.shoot=1.5+Nt()*1.2),s==="bloom"&&(h.shoot=1+Nt()*1.2),r.position.set(i.x,0,i.y),we.enemies.push(h),Re("enemy_spawned",{id:h.id,wisp:e,realm:t,kind:s}),Yt(i.x,.2,i.y,{n:14,color:t?Ce.lavender:Ce.parchment,speed:1.2,up:2.5,life:.9,grav:.5}),h}function Zn(n){n.dead=!0,Le.remove(n.node),xb(n.body),n.ring.material.dispose(),we.enemies=we.enemies.filter(e=>e!==n)}var vI=new Ys(.2,0),bI=new Ys(.11,0),ix=new Map,PM=n=>(ix.has(n)||ix.set(n,new je({color:n})),ix.get(n));function ia(n,e,t,i=Ce.violet,s={}){let r=new Pe,o=new Ne(vI,PM(i)),a=new Ne(bI,PM(15984383));o.position.y=a.position.y=.7,r.add(o,a);let l=su(.5);r.add(l),Le.add(r),we.projectiles.push({node:r,pos:n.clone(),dir:e.clone(),realm:t,life:s.life??R.projectile.life,speed:s.speed,ot:!!s.ot}),me.zap()}var Zr=n=>Math.sin(n)*.6+Math.sin(n*2.3+1.7)*.3+Math.sin(n*5.1+.4)*.1,DM=(n,e,t,i)=>(n.position.set(e,t,i),n),Oi=(n,e,t,i)=>{let s=new Pe;return s.position.set(e,t,i),n.add(s),s};function Cl(n){let e=[];return n.traverse(t=>{t.isMesh&&t.material.emissive?.getHex()&&(t.material=t.material.clone(),e.push(t.material))}),e}function Il(n,e){let t=new Ne(new Wi(e,16),new je({color:919574,transparent:!0,opacity:.4,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.02,n.add(t)}var sa=(n,e)=>{for(let t of n)t.emissiveIntensity=e};function rx(n,e){let t=-1e9,i=0,s=-1;return{fire(){t=i},at(r){if(i=r,n){let a=Math.floor(r/2.5);a!==s&&(s=a,t=r)}let o=r-t;return{age:o,d:o>=0&&o<e?1-o/e:0}}}}var Yf={lure_paper:{name:"Paper Lantern",tier:1,build(n,e=0){let t=new Pe,i=Oi(t,0,.8,0),s=DM(n("lure_paper"),0,-.8,0);i.add(s);let r=Cl(s);return Il(t,.2),{root:t,tick(o){o+=e,i.rotation.z=Math.sin(o*1.3)*.06+Zr(o*.7)*.03,i.rotation.x=Math.sin(o*.9+1)*.04,s.scale.setScalar(1+Math.sin(o*3.1)*.012),sa(r,.85+.3*(.5+.5*Zr(o*4)))},fire(){}}}},lure_brass:{name:"Brass Lantern",tier:2,build(n,e=0){let t=new Pe,i=n("lure_brass");t.add(i);let s=Oi(t,0,.28,0);s.add(n("lure_brass_flame"));let r=Cl(i);return Il(t,.22),{root:t,tick(o){o+=e,s.scale.set(1+Zr(o*9)*.1,1+Zr(o*7+2)*.25,1+Zr(o*8+4)*.1),s.position.x=Zr(o*5)*.012,s.rotation.z=Zr(o*6+1)*.15,sa(r,.9+.2*Zr(o*7+2))},fire(){}}}},lure_spirit:{name:"Spirit Lantern",tier:3,build(n,e=0){let t=new Pe,i=Oi(t,0,0,0),s=n("lure_spirit");i.add(s);let r=Oi(i,0,.38,0);r.add(n("lure_spirit_core"));let o=Oi(i,0,.9,0);o.add(n("lure_spirit_halo"));let a=Cl(i);return Il(t,.24),{root:t,tick(l){l+=e,i.position.y=.06+Math.sin(l*1.4)*.04,r.scale.setScalar(1+Math.sin(l*3)*.12),o.rotation.set(Math.sin(l*.8)*.12,l*1.2,Math.cos(l*.6)*.1),o.position.y=.9+Math.sin(l*1.7)*.02,sa(a,.9+.3*(.5+.5*Math.sin(l*3)))},fire(){}}}},spellbook:{name:"Spellbook Turret",tier:0,build(n,e=0,{demo:t=!1}={}){let i=new Pe,s=rx(t,.6),r=Oi(i,0,.08,0);r.add(n("spellbook_sigil"));let o=Oi(i,0,.6,0);o.add(n("spellbook_book"));let a=Oi(i,0,.6,0);a.add(n("spellbook_runes"));let l=Cl(i);return Il(i,.36),{root:i,fire:s.fire,tick(c){c+=e;let{d:u}=s.at(c),h=u*u,d=.6+Math.sin(c*1.3)*.04;o.position.set(0,d,-.1*h),o.rotation.set(Math.sin(c*.7)*.03+.25*h,Math.sin(c*.5)*.08,Math.sin(c*.9)*.04),a.position.y=d+Math.sin(c*2)*.02,a.rotation.y=c*.9+5*(1-(1-u)*(1-u))*(u>0?1:0),a.scale.setScalar(1+.35*h),r.rotation.y=-c*.6,r.scale.setScalar(1+.5*h),sa(l,.9+.2*Math.sin(c*2.4)+1.6*h)}}}},bellstone:{name:"Bellstone",tier:0,build(n,e=0,{demo:t=!1}={}){let i=new Pe,s=rx(t,1.4);i.add(n("bellstone_feet"));let r=Oi(i,0,.07,0);r.add(DM(n("bellstone"),0,-.07,0));let o=Oi(i,0,.34,0);o.add(n("bellstone_bands"));let a=Cl(i);return Il(i,.38),{root:i,fire:s.fire,tick(l){l+=e;let{age:c,d:u}=s.at(l);r.rotation.z=Math.sin(l*1.6)*.012+.16*u*u*Math.sin(Math.max(c,0)*22),r.rotation.x=.1*u*u*Math.sin(Math.max(c,0)*17+1),o.position.y=.34+Math.sin(l*1.5)*.015+.03*u,o.rotation.y=l*.8+3*(1-u)*(u>0?1:0);let h=u>0?1+.45*Math.sin((1-u)*Math.PI):1;o.scale.set(h,1,h),sa(a,.9+.15*Math.sin(l*2.2)+1.3*u)}}}}},PF=Object.keys(Yf);function Rl(n,e,{y:t=.32,spin:i=1.2,shadowR:s=.16,extra:r,tint:o}={}){return{name:n,build(a,l=0,{demo:c=!1}={}){let u=new Pe,h=rx(c,.3),d=Oi(u,0,t,0),f=Oi(d,0,0,0);f.add(a(e)),o&&f.traverse(m=>{m.isMesh&&(m.material=m.material.clone(),m.material.color?.set(o.color),m.material.emissive?.set(o.glow))});let x=Cl(f);Il(u,s);let v=r?.(f,d,a);return{root:u,fire:h.fire,tick(m){m+=l;let{age:p,d:y}=h.at(m);d.position.y=t+Math.sin(m*2)*.05,f.rotation.y=m*i,v?.tick(m,f,d),sa(x,.9+.3*Math.sin(m*3.2));let w=y>0?(1+.8*(1-y))*y:1;u.scale.setScalar(w),y>0&&sa(x,2.2)}}}}}var Kf={heart:Rl("Heart","pickup_heart",{extra:()=>({tick(n,e){let t=Math.pow(Math.max(0,Math.sin(n*6)),3);e.scale.setScalar(1+.14*t)}})}),shield:Rl("Ward Bubble","pickup_shield",{spin:0,extra:()=>({tick(n,e){e.rotation.set(n*.7,n*1.1,n*.5)}})}),magnet:Rl("Soul Draw","pickup_magnet",{extra:()=>({tick(n,e){e.rotation.z=Math.sin(n*1.6)*.25}})}),hourglass:Rl("Stillwater","pickup_hourglass",{spin:.6,extra:()=>({tick(n,e){let t=n/4%1,i=Math.floor(n/4),s=t>.8?(t-.8)/.2:0;e.rotation.z=Math.PI*(i+s*s*(3-2*s))}})}),swift:Rl("Fleet Foot","pickup_magnet",{spin:2.4,tint:{color:9109441,glow:3135114},extra:()=>({tick(n,e){e.rotation.z=Math.sin(n*3)*.2}})}),parcel:Rl("Parcel","pickup_parcel",{y:.26,extra:()=>({tick(n,e){let t=n/3%1,i=t<.25?Math.sin(t/.25*Math.PI*3)*(1-t/.25):0;e.rotation.z=i*.18,e.scale.set(1+i*.04,1-i*.04,1+i*.04)}})})},LF=Object.keys(Kf);var Tt=["lure_paper","lure_brass","lure_spirit","spellbook","bellstone"],jf=n=>n.startsWith("lure_"),cx=()=>Object.fromEntries(Tt.map(n=>[n,0])),se={inv:cx(),bubble:0,freeze:0,magnet:0,swift:0,pickups:[],lures:[],turrets:[],pity:0,preview:null},xn={walk:(n,e)=>e,popup:()=>{},toast:()=>{},canUse:()=>!0,used:()=>{}},ux=qr(7),Jr=new Pe;Jr.name="loot";Le.add(Jr);var HM=1,MI=n=>wt[n].clone(!0),ax={pickup:2.2,lure:1.7,turret:1.8},Pl=new Ne(new Ys(.7,2),new je({color:10475775,transparent:!0,opacity:.24,depthWrite:!1})),Ll=new Ne(new Ys(.7,1),new je({color:15720703,wireframe:!0,transparent:!0,opacity:.35,depthWrite:!1}));Pl.visible=Ll.visible=!1;Le.add(Pl,Ll);function hx(){return se.bubble?!1:(se.bubble=1,Re("bubble_gained",{}),!0)}function GM(){return se.bubble?(se.bubble=0,g.invuln=Math.max(g.invuln,R.player.bubbleInvuln),g.shake=Math.max(g.shake,.2),g.flash=.25,Yt(g.pos.x,.8,g.pos.y,{n:30,color:10475775,speed:4.5,up:1.5,life:.6,spread:1}),Yt(g.pos.x,.8,g.pos.y,{n:10,color:16777215,speed:2,up:3,life:.5,size:2}),xn.popup(g.pos,ce.bag.popped,!1),me.pop(),Re("bubble_popped",{}),!0):!1}function mr(n){for(let e of n)Jr.remove(e.node);n.length=0}function VM(n=1){mr(se.pickups),mr(se.lures),mr(se.turrets),se.inv=cx(),se.bubble=0,se.freeze=0,se.magnet=0,se.swift=0,se.pity=0,HM=1,ux.seed((n>>>0^1374490631)>>>0)}function Dl(){mr(se.pickups),mr(se.lures),mr(se.turrets),se.freeze=0,se.magnet=0,se.swift=0}var WM=()=>({inv:{...se.inv},bubble:se.bubble});function XM(n){mr(se.pickups),mr(se.lures),mr(se.turrets),se.freeze=0,se.magnet=0,se.swift=0,se.inv=n?{...n.inv}:cx(),se.bubble=n?n.bubble:0}var gr=()=>Tt.reduce((n,e)=>n+se.inv[e],0),SI=()=>gr()>=R.items.cap,dx=n=>jf(n)?R.items.lure[n].range:R.items[n].radius;function lx(n,e,t,i,s={}){let r=HM++,o=n.build(MI,r*1.7,s.opts),a=new Pe;a.add(o.root);let l=new Ne(new ti(.3,.4,20),new je({color:i?Ce.lavender:Ce.amber,transparent:!0,opacity:.45,depthWrite:!1}));return l.rotation.x=-Math.PI/2,l.position.y=.04,a.add(l),a.position.set(t.x,0,t.y),a.scale.setScalar(s.scale||1),Jr.add(a),{id:r,model:e,pos:t.clone(),realm:i,rig:o,node:a,ring:l,...s}}var wI=new ti(.975,1,96),OM=new Lt(2,2),EI=40,Su=1.05,kM=.62,ox=new Map;function TI(n){let e=[];for(let t=0;t<16;t++){let i=[],s=3+Math.floor(n()*3);for(let r=0;r<s;r++)i.push([Math.floor(n()*3)-1,Math.floor(n()*3)-1]);e.push({pts:i,dot:n()<.4,ring:n()<.25,bar:n()<.3})}return e}function qM(n){let e=Math.round(n*2)/2;if(ox.has(e))return ox.get(e);let t=7,i=()=>{t=t+1831565813|0;let f=Math.imul(t^t>>>15,1|t);return f=f+Math.imul(f^f>>>7,61|f)^f,((f^f>>>14)>>>0)/4294967296},s=TI(i),r=Math.min(2048,Math.max(512,Math.round(2*n*EI))),o=document.createElement("canvas");o.width=o.height=r;let a=o.getContext("2d"),l=r/(2*n),c=r/2;a.lineCap="round",a.lineJoin="round",a.strokeStyle=a.fillStyle="#fff";let u=f=>Math.max(0,1-Math.pow(f/n,1.35)),h=(f,x)=>{a.globalAlpha=Math.min(1,u(f)+.05),a.lineWidth=x,a.beginPath(),a.arc(c,c,f*l,0,Math.PI*2),a.stroke()};h(n*.985,1.5);for(let f=n-Su*.55,x=0;f>Su*.9;f-=Su,x++){h(f+Su*.5,1.5),h(f-Su*.5,1.5);let v=kM*1.25,m=Math.max(6,Math.floor(2*Math.PI*f/v)),p=i()*6.28;for(let y=0;y<m;y++){let w=s[Math.floor(i()*s.length)],b=p+y/m*Math.PI*2,A=kM*l/2;a.save(),a.translate(c+Math.cos(b)*f*l,c+Math.sin(b)*f*l),a.rotate(b+Math.PI/2),a.globalAlpha=Math.min(1,u(f)*1.1+.04),a.lineWidth=2.6,a.beginPath(),w.pts.forEach(([T,_],E)=>E?a.lineTo(T*A,_*A):a.moveTo(T*A,_*A)),a.stroke(),w.dot&&(a.beginPath(),a.arc(0,-A*1.05,2.6,0,7),a.fill()),w.ring&&(a.beginPath(),a.arc(0,0,A*1.15,0,7),a.stroke()),w.bar&&(a.beginPath(),a.moveTo(-A,A*1.1),a.lineTo(A,A*1.1),a.stroke()),a.restore()}}let d=new Yn(o);return d.anisotropy=4,ox.set(e,d),d}function $M(n,e=6){let t=new Pe,i=new Ne(OM,new je({color:n,map:qM(e),transparent:!0,opacity:.5,depthWrite:!1})),s=new Ne(OM,new je({color:n,transparent:!0,opacity:0,depthWrite:!1}));s.visible=!1;let r=new Ne(wI,new je({color:16777215,transparent:!0,opacity:0,depthWrite:!1}));for(let o of[i,s,r])o.rotation.x=-Math.PI/2,o.renderOrder=2,t.add(o);return i.position.y=.05,s.position.y=.045,r.position.y=.055,t.userData={edge:i,fill:s,wave:r},t}function UM(n,e){let t=$M(n.realm?Ce.lavender:Ce.amber,e);t.scale.setScalar(e/n.node.scale.x),n.node.add(t),n.area=t,n.wave=-1}var Nl=$M(16777215);Nl.visible=!1;Le.add(Nl);function fx(n,e,t,i=g.realm,s=null){let r=lx(Kf[n],n,new ne(e,t),i,{kind:n,item:s,life:R.items.pickupLife,scale:ax.pickup});return se.pickups.push(r),Re("pickup_spawned",{id:r.id,kind:n,item:s,realm:i}),r}function Zf(n){return n?n.kind==="parcel"&&n.item&&ce.items[n.item]?ce.items[n.item].name:ce.items[n.kind]?.name||Kf[n.kind]?.name||n.kind:""}function Jf(n=R.items.pickupLabel){let e=null,t=n;for(let i of se.pickups){if(i.taken||i.realm!==g.realm)continue;let s=i.pos.distanceTo(g.pos);s<t&&(t=s,e=i)}return e}function FM(n){let e=Object.keys(n),t=0;for(let s of e)t+=n[s];let i=ux()*t;for(let s of e)if(i-=n[s],i<=0)return s;return e[e.length-1]}function Qf(n,e={}){if(g.mode!=="night")return null;let t=R.items.drop,i=(t.base+se.pity)*(R.difficulty.loot??1);if(ux()>=i)return se.pity+=t.pity,null;se.pity=0;let s={...t.weights};g.hp>=R.player.maxHp&&(s.heart*=.2),se.bubble&&(s.shield*=.2),e.souls||(s.magnet=0);let r=FM(s);return fx(r,n.pos.x,n.pos.y,g.realm,r==="parcel"?FM(t.parcel):null)}function AI(n){let e=ce.bag;switch(n.kind){case"heart":if(g.hp>=R.player.maxHp)return!1;g.hp+=1,xn.popup(n.pos,e.heart,!1);break;case"shield":if(!hx())return!1;xn.popup(n.pos,e.shield,!1);break;case"magnet":se.magnet=R.items.magnet.time,xn.popup(n.pos,e.magnet,!1);break;case"swift":se.swift=R.items.swift.time,g.flash=.25,xn.popup(n.pos,e.swift,!0);break;case"hourglass":se.freeze=Math.max(se.freeze,R.items.hourglass.time),g.flash=.3,xn.popup(n.pos,e.hourglass,!0);break;case"parcel":if(SI())return n.fullShown||(n.fullShown=!0,xn.popup(n.pos,e.full,!1)),!1;se.inv[n.item]+=1,xn.popup(n.pos,Rt(e.got,{item:ce.items[n.item].name}),!0);break}return Yt(n.pos.x,.5,n.pos.y,{n:16,color:Ce.amber,speed:2.5,up:2.5,life:.6}),me.pickup(),Re("pickup_collected",{id:n.id,kind:n.kind,item:n.item}),!0}function ki(n){if(g.state!=="playing"||!(se.inv[n]>0)||!xn.canUse())return!1;let e=R.items;if(jf(n)){if(se.lures.length>=e.lure.maxActive)return xn.toast(ce.bag.tooMany,1.5),!1;let t=g.pos.clone().addScaledVector(g.facing,e.lure.offset),i=xn.walk(g.pos.clone(),t,g.realm),s=lx(Yf[n],n,i,g.realm,{hp:e.lure[n].hp,max:e.lure[n].hp,range:e.lure[n].range,scale:ax.lure});UM(s,e.lure[n].range),se.lures.push(s),Yt(i.x,.5,i.y,{n:12,color:Ce.amber,speed:1.5,up:2,life:.5})}else{let t=n==="spellbook"?e.spellbook:e.bellstone,i=lx(Yf[n],n,g.pos,g.realm,{opts:{demo:!1},scale:ax.turret,life:t.life,next:n==="spellbook"?.5:.2});UM(i,t.radius),se.turrets.push(i)}return se.inv[n]-=1,me.drop(),Re("item_used",{id:n,realm:g.realm}),xn.used(n),!0}function ep(n,e=1){se.inv[n]=(se.inv[n]||0)+Math.max(0,Math.min(e,R.items.cap-gr()))}function px(n){if(!se.lures.length||n.kind==="choir"&&n.shield>0)return null;let e=null,t=1/0;for(let i of se.lures){if(i.realm!==n.realm)continue;let s=i.pos.distanceTo(n.pos);s<i.range&&s<t&&(t=s,e=i)}return e}function wu(n,e){n.hp<=0||(n.hp-=e,n.hit=.15,n.hp<=0&&(Yt(n.pos.x,.5,n.pos.y,{n:22,color:16758875,speed:3,up:3,life:.7}),Yt(n.pos.x,.5,n.pos.y,{n:8,color:16777215,speed:2,up:4,life:.4,size:2}),Re("lure_broken",{id:n.id,model:n.model})))}function BM(n,e,t,i){for(let s of we.enemies){if(s.ward||s.spawn>0||s.dead)continue;let r=s.pos.x-n.pos.x,o=s.pos.y-n.pos.y,a=Math.hypot(r,o);if(a>e)continue;let l=t*(.45+.55*(1-a/e)),c=a>.01?r/a:1,u=a>.01?o/a:0;s.kb=(s.kb||new ne).add(new ne(c*l,u*l)),s.stun=Math.max(s.stun||0,i),s.pulse&&(s.pulse=null)}for(let s of we.projectiles)s.pos.distanceTo(n.pos)<e&&(s.life=0);for(let s=0;s<28;s++){let r=s/28*Math.PI*2;Yt(n.pos.x+Math.cos(r)*.5,.3,n.pos.y+Math.sin(r)*.5,{n:1,color:6287576,speed:5,up:.4,life:.5,grav:0,vx:Math.cos(r)*4,vz:Math.sin(r)*4})}n.rig.fire(),n.wave=0}var RI=12,zM=new ne;function CI(n){let e=1-Math.exp(-RI*n);for(let t of we.enemies){if(!t.kb)continue;let i=t.kb.lengthSq()<4e-4;zM.copy(t.kb).multiplyScalar(i?1:e),t.pos.copy(xn.walk(t.pos.clone(),zM.add(t.pos),t.realm)),i?t.kb=null:t.kb.multiplyScalar(1-e)}}function YM(n){for(let e of se.turrets)if(e.life>0&&e.pos.distanceTo(n)<R.items[e.model].radius)return!0;return!1}var XF=new ne;function KM(n){let e=R.items;CI(n),se.freeze=Math.max(0,se.freeze-n),se.magnet=Math.max(0,se.magnet-n),se.swift=Math.max(0,se.swift-n);for(let t of[...se.pickups]){if(t.life-=n,t.life<=0){Jr.remove(t.node),se.pickups.splice(se.pickups.indexOf(t),1);continue}!t.taken&&t.realm===g.realm&&t.pos.distanceTo(g.pos)<e.pickupRadius&&AI(t)&&(t.rig.fire(),t.life=Math.min(t.life,.3),t.taken=!0)}for(let t of[...se.lures])t.hit>0&&(t.hit-=n),t.hp<=0&&(Jr.remove(t.node),se.lures.splice(se.lures.indexOf(t),1));for(let t of[...se.turrets])t.life-=n,t.model==="spellbook"?(t.next-=n,t.next<=0&&t.life>.3&&(t.next=e.spellbook.interval,BM(t,e.spellbook.radius,e.spellbook.push,e.spellbook.stun),me.pulse(),Re("turret_pulse",{id:t.id}))):t.next!==null&&(t.next-=n,t.next<=0&&(t.next=null,BM(t,e.bellstone.radius,e.bellstone.push,e.bellstone.stun),me.toll(),g.shake=Math.max(g.shake,.25),Re("bellstone_tolled",{id:t.id}))),t.life<=0&&(Jr.remove(t.node),se.turrets.splice(se.turrets.indexOf(t),1))}var II=new Set(["playing","paused","tutorial","story","relic","bag","won","lost"]);function jM(n,e){Jr.visible=II.has(g.state);let t=s=>{let r=s.realm===g.realm;return s.rig.root.visible=r,s.ring.visible=!r,r};for(let s of se.pickups)t(s),s.rig.tick(e),s.taken||(s.node.visible=s.life>PI()||Math.sin(e*18)>-.2);for(let s of se.lures)t(s),s.rig.tick(e),s.rig.root.scale.setScalar(.55+.45*Math.max(.15,s.hp/s.max)+(s.hit>0?.06:0));for(let s of se.turrets)t(s),s.rig.tick(e);for(let s of[...se.lures,...se.turrets])LI(s,n,e);NI(e);let i=se.bubble>0;if(Pl.visible=Ll.visible=i,i){let s=1+Math.sin(e*3)*.03;Pl.position.set(g.pos.x,.85,g.pos.y),Ll.position.copy(Pl.position),Pl.scale.setScalar(s),Ll.scale.setScalar(s),Ll.rotation.y=e*.6}}var PI=()=>R.items.pickupFade;function LI(n,e,t){if(!n.area)return;let i=n.realm===g.realm,{edge:s,fill:r,wave:o}=n.area.userData,a=n.life!==void 0?Math.min(1,n.life/.6):1;n.born===void 0&&(n.born=t);let l=(t*.22+n.id*.37)%1,c=l<.3?Math.sin(l/.3*Math.PI):0,u=Math.max(c,1-(t-n.born)/2.2,n.wave>=0?1-n.wave:0,.08);if(s.material.opacity=(i||!jf(n.model)?.5:.18)*Math.min(1,u)*a,s.rotation.z=t*.12*(n.id%2?1:-1),n.wave>=0){n.wave+=e/.35;let h=Math.min(1,n.wave);o.scale.setScalar(Math.max(.05,h)),o.material.opacity=(i?.8:.25)*(1-h),n.wave>=1&&(n.wave=-1)}else o.material.opacity=0}function NI(n){let e=se.preview&&(g.state==="bag"||g.state==="paused")?se.preview:null;if(Nl.visible=!!e,!e)return;let t=dx(e),i=jf(e)?g.pos.clone().addScaledVector(g.facing,R.items.lure.offset):g.pos,{edge:s}=Nl.userData,r=g.realm?Ce.lavender:Ce.amber;s.material.color.set(r),s.material.opacity=.55;let o=qM(t);s.material.map!==o&&(s.material.map=o,s.material.needsUpdate=!0),s.rotation.z=n*.12,Nl.position.set(i.x,0,i.y),Nl.scale.setScalar(t)}var vx={};wi(vx,{BREAK_TICKS:()=>OI,BUDGET:()=>ra,CHALLENGE_IDS:()=>Jn,DELIVERY_EVERY_PRACTICE:()=>JM,DELIVERY_SPOTS:()=>As,HUNT:()=>In,LAUNCH_DATE:()=>xx,OT_VERSION:()=>gx,PRACTICE_ROUND_TICKS:()=>kI,ROUNDS:()=>xr,ROUND_TICKS:()=>DI,SCORE_POLICIES:()=>tp,SOUL:()=>Pn,STD:()=>Qr,TICKS_PER_SEC:()=>Ol,WARD:()=>_x,buildDefinition:()=>oa,challengeEntry:()=>zI,dailyFor:()=>to,dailySeed:()=>Eu,dayIndex:()=>ZM,dayNumber:()=>mx,fnv:()=>eo,utcDate:()=>Rs,validate:()=>QM});var gx=1,xx="2026-12-07",Ol=60,DI=3600,OI=180,xr=3,kI=900,Qr=Object.freeze({speedMul:[.95,1.05,1.15],waveEvery:[8,7,6],cap:65,capOvercharged:110,windup:.45,minDist:3,hearts:3}),Pn=Object.freeze({pursuitPer:.015,pursuitCap:30,pickup:.9,bank:1.3,scatterLock:1.2,deliveryEvery:15,tiers:Object.freeze([[15,8],[10,6],[5,5],[1,4]])}),As=Object.freeze([[-6.5,-4.5],[6.5,4.5],[6.5,-4.5],[-6.5,4.5]]),_x=Object.freeze({dps:4}),In=Object.freeze({rangedCap:[3,4,5],meleeCap:[0,2,3],rangedAsk:[4,5,6],meleeAsk:[2,3,3],retreat:[.7,.75,.8],interval:[2.5,2.2,1.9],windup:.35,shotSpeed:[.78,.91,1.04],retreatBelow:4.9,holdBelow:7.1,fireRange:8.5,approach:3,shotLife:4,lingerAfterBlock:.5}),ra=Object.freeze({dashes:8,formationAt:[0,20,40],size:6,cols:3,gap:1.3}),UI={hearts:1},yx=[{id:"chain_reaction",day:1,stage:"old_churchyard",objective:{kind:"survive"},score:"chain",wave:[3,5,6]},{id:"outrun_the_dead",day:2,stage:"forgotten_gardens",objective:{kind:"survive"},score:"outrun",wave:[3,4,5],pursuit:"walk"},{id:"ghost_hunt",day:3,stage:"catacombs",objective:{kind:"survive"},score:"hunt",hunt:!0},{id:"tools_of_the_trade",day:4,stage:"last_ward",objective:{kind:"wards"},score:"wards",wave:[4,5,7],loadout:{lure_brass:2,spellbook:1,bellstone:1}},{id:"high_stakes",day:5,stage:"hollow_grounds",objective:{kind:"souls",shrine:"center"},score:"stakes",wave:[3,5,6]},{id:"running_on_empty",day:6,stage:"old_churchyard",objective:{kind:"budget"},score:"budget",budget:!0},{id:"night_watch",day:7,stage:"last_ward",objective:{kind:"wards"},score:"wards",wave:[4,5,7]},{id:"overcharged",day:8,stage:"old_churchyard",objective:{kind:"survive"},score:"chain",wave:[6,8,10],cap:Qr.capOvercharged,dash:{cooldownMul:.35/.8,distMul:1.45}},{id:"special_delivery",day:9,stage:"hollow_grounds",objective:{kind:"souls",shrine:"rotate"},score:"delivery",wave:[3,5,6]},{id:"one_foot_in_the_grave",day:10,stage:"old_churchyard",objective:{kind:"survive"},score:"foot",wave:[2,3,4],...UI,melee:!0}],Jn=yx.map(n=>n.id),tp=Object.freeze({chain:["score","bestChain","kills"],foot:["score","kills","hp"],hunt:["kills","score","hp"],budget:["kills","unusedDashes","score"],wards:["wardMilli","score"],stakes:["weighted","banked","hp"],delivery:["banked","hp","score"],outrun:["score","kills","hp"]});function eo(n,e=2166136261){for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}var mx=n=>Math.floor(Date.UTC(+n.slice(0,4),+n.slice(5,7)-1,+n.slice(8,10))/864e5),Rs=(n=Date.now())=>new Date(n).toISOString().slice(0,10),ZM=(n,e=xx)=>((mx(n)-mx(e))%Jn.length+Jn.length)%Jn.length,Eu=(n,e=1)=>(eo(`gs-overtime:${e}:${n}`)^1831565813)>>>0;function oa(n,{seed:e,date:t=null,practice:i=!1}={}){let s=yx.find(a=>a.id===n);if(!s)throw new Error(`unknown challenge ${n}`);let r=[0,1,2].map(a=>{let l={speedMul:Qr.speedMul[a],waveEverySec:Qr.waveEvery[a]};return s.wave&&(l.wave=s.wave[a]),s.hunt&&Object.assign(l,{rangedCap:In.rangedCap[a],meleeCap:In.meleeCap[a],rangedAsk:In.rangedAsk[a],meleeAsk:In.meleeAsk[a],retreat:In.retreat[a],shotInterval:In.interval[a],shotSpeed:In.shotSpeed[a]}),s.pursuit==="walk"&&(l.pursuitSpeed="walk"),l}),o={id:n,version:1,date:t,stageId:s.stage,seed:(e??Eu(t||xx))>>>0,roundTicks:i?900:3600,breakTicks:180,practice:i,hearts:s.hearts??Qr.hearts,loadout:{...s.loadout||{}},roundOverrides:r,spawnPolicy:{cap:s.cap??Qr.cap,windup:Qr.windup,minDist:Qr.minDist,melee:!!s.melee,formations:!!s.budget,hunt:!!s.hunt},objective:{...s.objective,...s.budget?{dashes:ra.dashes}:{},...s.objective.shrine==="rotate"?{every:i?JM:Pn.deliveryEvery}:{}},scorePolicy:s.score,dash:s.dash?{...s.dash}:null};return QM(o),o.hash=eo(JSON.stringify(o)).toString(16).padStart(8,"0"),Object.freeze(o)}var JM=3.75,FI=["old_churchyard","forgotten_gardens","catacombs","last_ward","hollow_grounds"],BI={wards:["last_ward"],souls:["hollow_grounds"]};function QM(n){let e=i=>{throw new Error(`invalid overtime definition ${n.id}: ${i}`)};FI.includes(n.stageId)||e(`stage ${n.stageId}`);let t=BI[n.objective.kind];t&&!t.includes(n.stageId)&&e(`objective ${n.objective.kind} on ${n.stageId}`),(!(n.roundTicks>0)||!(n.breakTicks>0))&&e("timings"),(!(n.spawnPolicy.cap>0)||!(n.spawnPolicy.windup>0))&&e("caps"),n.roundOverrides.length!==3&&e("rounds"),tp[n.scorePolicy]||e(`score policy ${n.scorePolicy}`);for(let i of Object.keys(n.loadout))["lure_paper","lure_brass","lure_spirit","spellbook","bellstone"].includes(i)||e(`loadout ${i}`);for(let i of n.roundOverrides)(!(i.speedMul>0)||!(i.waveEverySec>0))&&e("round override");return n}function to(n){let e=Jn[ZM(n)];return oa(e,{seed:Eu(n),date:n})}var zI=n=>yx.find(e=>e.id===n);var wx={};wi(wx,{better:()=>Sx,compare:()=>Tu,depositQuarters:()=>bx,makeResult:()=>Mx,primaryText:()=>ip,rankRows:()=>Au,tupleFor:()=>np});var bx=n=>{for(let[e,t]of Pn.tiers)if(n>=e)return n*t;return 0};function np(n,e){return tp[n].map(t=>Math.round(e[t]??0))}var Mx=(n,e,t,i)=>({done:!!e,ticks:t,tuple:np(n,i),policy:n});function Tu(n,e){if(n.done!==e.done)return n.done?-1:1;if(!n.done&&n.ticks!==e.ticks)return n.ticks>e.ticks?-1:1;let t=Math.max(n.tuple.length,e.tuple.length);for(let i=0;i<t;i++){let s=n.tuple[i]??0,r=e.tuple[i]??0;if(s!==r)return s>r?-1:1}return 0}var Sx=(n,e)=>Tu(n,e)<0;function Au(n){let e=[...n].sort((i,s)=>Tu(i.result,s.result)||(i.id<s.id?-1:i.id>s.id?1:0)),t=0;return e.map((i,s)=>((s===0||Tu(e[s-1].result,i.result)!==0)&&(t=s+1),{...i,rank:t}))}function ip(n,e){let t=e.tuple[0];return n==="stakes"?(t/4).toFixed(2).replace(/\.?0+$/,""):String(n==="wards"?Math.round(t/1e3):t)}var Tx=60,Ax=1/Tx,F={on:!1,phase:"idle",def:null,round:0,t:0,active:0,n:0,wave:0,nextWave:0,pursuit:1,dashesLeft:0,unused:0,banked:0,weighted:0,shrine:0,shrineT:0,rounds:[],result:null,hash:0,log:[],lastIn:[NaN,NaN],rng:null,replay:!1,runId:null,ranked:!1,gen:0},gi={finish:()=>{},toast:()=>{},popup:()=>{},results:()=>{},restart:null},Qi=()=>F.def?.objective.kind,HI=()=>Gn.find(n=>n.id===F.def.stageId),rp=()=>F.def.roundOverrides[Math.min(2,F.round)];var op=()=>F.on&&F.def?.dash?F.def.dash.cooldownMul:1,ap=()=>F.on&&F.def?.dash?F.def.dash.distMul:1,iS=()=>!(F.on&&F.phase==="round"&&Qi()==="budget"&&F.dashesLeft<=0),sS=()=>!F.on||F.phase==="round";function rS(){F.on&&(XI(),F.phase==="round"&&Qi()==="budget"&&(F.dashesLeft=Math.max(0,F.dashesLeft-1)))}var oS=()=>rp(),GI=["enemy_spawned","enemy_banished","player_damaged","dash_started","item_used","ward_destroyed","ot_banked","ot_scatter","ot_round_started","ot_round_ended","ot_shot"],Ru=[],VI=()=>F.n;function WI(){Ru.forEach(n=>n()),Ru=[];for(let n of GI)Ru.push(Vt(n,e=>{F.hash=eo(`${n}|${VI()}|${e.id??""}|${e.realm??""}|${e.combo??""}|${e.n??""}`,F.hash)}))}function Rx(n,e,t){F.on&&!F.replay&&F.phase!=="idle"&&F.log.push([F.n,n,e,t])}function aS(n,e){(F.lastIn[0]!==n||F.lastIn[1]!==e)&&(F.lastIn=[n,e],Rx("m",n,e))}function XI(){Rx("d",g.facing.x,g.facing.y)}function lS(n){Rx("i",n,0)}function cS(n){F.gen++,Ss(3),R.player.maxHp=n.hearts;let e=Object.values(n.loadout).reduce((i,s)=>i+s,0)*3;R.items.cap=Math.max(R.items.cap,e),Object.assign(F,{on:!0,def:n,phase:"loading",round:0,t:0,n:0,active:0,wave:0,nextWave:0,pursuit:1,unused:0,banked:0,weighted:0,shrine:0,shrineT:0,rounds:[],result:null,hash:2166136261,log:[],lastIn:[NaN,NaN],rng:qr((n.seed^946669)>>>0),dashesLeft:0}),F.runId=F.runId??null,WI();let t=HI();$o(t),ur(t.id),N.on=!1,N.level=null,N.phase="play",N.wards=Qi()==="wards"?cr.map(([i,s],r)=>({id:r,x:i,z:s,hp:R.campaign.wardHp,alive:!0})):[];for(let i of N.souls.orbs)Le.remove(i.node);N.souls={carried:0,banked:0,orbs:[],lock:0},g.hp=n.hearts,g.score=0,g.banished=0,g.maxCombo=0,g.pos.set(t.start[0],t.start[1]),g.facing.set(t.facing[0],t.facing[1]),Re("ot_stage_started",{id:t.id}),Re("ot_run_started",{id:n.id,version:n.version,seed:n.seed,hash:n.hash,practice:n.practice}),uS(0)}function no(n=3){if(!(!F.on&&F.phase==="idle")){F.on=!1,F.phase="idle",F.gen++,Ru.forEach(e=>e()),Ru=[],[...we.enemies].forEach(Zn);for(let e of we.projectiles)Le.remove(e.node);we.projectiles=[],Dl();for(let e of N.souls.orbs)Le.remove(e.node);N.souls={carried:0,banked:0,orbs:[],lock:0},N.wards=[],Re("ot_stage_started",{id:null}),Ss(n)}}function uS(n){F.round=n,F.phase="round",F.t=0,F.wave=0,F.nextWave=0,[...we.enemies].forEach(Zn);for(let e of we.projectiles)Le.remove(e.node);we.projectiles=[],Dl(),g.combo=0,g.comboTimer=0,g.dashCd=0,g.dashRemaining=0,g.invuln=0,g.dashHit.clear(),g.hitStop=0,F.dashesLeft=F.def.objective.dashes??0;for(let[e,t]of Object.entries(F.def.loadout))ep(e,t);F.shrine=n%As.length,F.shrineT=0,Re("ot_round_started",{round:n+1,n:n+1}),gi.toast?.("round",n)}var eS=.9;function Ex(n,e,t=F.def.spawnPolicy.minDist){let i=R.arena,s=F.rng,r=null;for(let o=0;o<36;o++){let a=s.int(4),l=s.range(-1,1),c=new ne(a<2?(a?1:-1)*(i.x-eS):l*(i.x-1.2),a<2?l*(i.z-1.2):(a===2?-1:1)*(i.z-eS));if(r=c,!(Jt(c,n,.5)||c.distanceTo(g.pos)<t)&&!(o<24&&e.some(u=>u.distanceTo(c)<1)))return c}for(let o=-i.x+1.2;o<=i.x-1.2;o+=1.1)for(let a=-i.z+1.2;a<=i.z-1.2;a+=1.1){let l=new ne(o,a);if(!Jt(l,n,.5)&&l.distanceTo(g.pos)>=t)return l}return r}var qI=()=>R.enemy.wandererSpeed;function sp(n,e,t={}){let i=F.def.spawnPolicy,s=rp(),r=tn({wisp:!!t.hunter,realm:n,pos:e});r.spawn=i.windup;let o=s.pursuitSpeed==="walk",a=o?R.player.speed:qI()*s.speedMul;return Qi()==="wards"?(r.ward=!0,r.wardSpeed=a,r.dps=_x.dps,r.atk=R.campaign.wardWindup):t.hunter||(r.spd=a,o&&(r.pursue=!0)),F.hash=eo(`sp|${F.n}|${r.id}|${Math.round(e.x*1e3)}|${Math.round(e.y*1e3)}`,F.hash),t.hunter&&(r.hunter={wind:0,cool:1+r.id%5*.3,commit:0,heading:null,side:r.id%2?1:-1,stuck:0,lateral:0}),r}var tS=n=>we.enemies.reduce((e,t)=>e+(n(t)?1:0),0);function nS(){let n=F.def.spawnPolicy,e=rp(),t=n.cap,i=[],s=(F.wave+F.round)%2;if(n.hunt){let r=Math.min(e.rangedAsk,e.rangedCap-tS(a=>a.hunter)),o=Math.min(e.meleeAsk,e.meleeCap-tS(a=>!a.hunter));for(let a=0;a<r&&we.enemies.length<t;a++){let l=(a+s)%2,c=Ex(l,i,6);i.push(c),sp(l,c,{hunter:!0})}for(let a=0;a<o&&we.enemies.length<t;a++){let l=(a+s)%2,c=Ex(l,i);i.push(c),sp(l,c)}return}if(n.formations)return YI();for(let r=0;r<e.wave&&!(we.enemies.length>=t);r++){let o=(r+s)%2,a=Ex(o,i);i.push(a),sp(o,a)}}var $I=[[-6.5,-3.5],[6.5,-3.5],[-6.5,3.5],[6.5,3.5],[0,-5],[0,5],[-7.5,0],[7.5,0]];function YI(){let n=ra,e=(F.wave+F.round+1)%2,t=$I.map(([a,l])=>new ne(a,l)).filter(a=>!Jt(a,e,1)).sort((a,l)=>l.distanceTo(g.pos)-a.distanceTo(g.pos)),i=t[F.rng.int(Math.min(3,t.length))]||t[0]||new ne(0,-4),s=g.pos.clone().sub(i),r=s.length()||1;s.multiplyScalar(1/r);let o=new ne(-s.y,s.x);for(let a=0;a<2;a++)for(let l=0;l<n.cols;l++){let c=i.clone().addScaledVector(o,(l-(n.cols-1)/2)*n.gap).addScaledVector(s,(a-.5)*n.gap);c.x=Je.clamp(c.x,-R.arena.x+1,R.arena.x-1),c.y=Je.clamp(c.y,-R.arena.z+1,R.arena.z-1),sp(e,c)}}function hS(n,e){let t=wt.soul_orb?wt.soul_orb.clone(!0):new Ne(new Co(.18,8,6),new je({color:12165608}));return t.position.set(n,.1,e),t.userData.soul=!0,Le.add(t),t}function Cu(){return Qi()!=="souls"?null:F.def.objective.shrine==="rotate"?As[F.shrine%As.length]:[0,0]}var dS=()=>F.def?.objective.shrine==="rotate"?Math.max(0,F.def.objective.every-F.shrineT*Ax):null;function fS(n){!F.on||Qi()!=="souls"||g.hp<=0||N.souls.orbs.push({x:n.pos.x,z:n.pos.y,node:hS(n.pos.x,n.pos.y),id:n.id})}function pS(){let n=N.souls;if(!F.on||Qi()!=="souls"||n.carried<=0)return;let e=n.carried;n.carried=0,n.lock=Pn.scatterLock;for(let t=0;t<e;t++){let i=t/e*Math.PI*2,s=Je.clamp(g.pos.x+Math.cos(i)*1.4,-R.arena.x+1,R.arena.x-1),r=Je.clamp(g.pos.y+Math.sin(i)*1.4,-R.arena.z+1,R.arena.z-1);n.orbs.push({x:s,z:r,node:hS(s,r),id:`s${t}`})}Re("ot_scatter",{n:e})}function KI(){let n=N.souls;if(n.lock=Math.max(0,n.lock-Ax),n.lock<=0)for(let t of[...n.orbs])Math.hypot(t.x-g.pos.x,t.z-g.pos.y)<=Pn.pickup&&(n.carried++,Le.remove(t.node),n.orbs=n.orbs.filter(i=>i!==t));let e=Cu();if(n.carried>0&&Math.hypot(g.pos.x-e[0],g.pos.y-e[1])<=Pn.bank){let t=n.carried;n.carried=0,n.banked+=t,F.banked+=t,F.def.objective.shrine==="center"&&(F.weighted+=bx(t)),Re("ot_banked",{n:t,x:e[0],z:e[1]})}F.pursuit=1+Pn.pursuitPer*Math.min(n.carried,Pn.pursuitCap)}function mS(){if(!F.on||F.phase!=="round")return;let n=rp(),e=F.def.spawnPolicy,t=F.def.roundTicks,i=t/3600;if(Qi()==="souls"&&F.def.objective.shrine==="rotate"&&(F.shrineT++,F.shrineT*Ax>=F.def.objective.every-1e-9&&(F.shrineT=0,F.shrine=(F.shrine+1)%As.length)),e.formations){ra.formationAt.some(s=>Math.round(s*Tx*i)===F.t)&&(nS(),F.wave++);return}F.t===F.nextWave&&(nS(),F.wave++,F.nextWave=F.t+Math.max(1,Math.round(n.waveEverySec*Tx*(t===3600?1:i))))}function gS(){if(!(!F.on||g.state!=="playing")){if(F.n++,F.phase==="break"){++F.t>=F.def.breakTicks&&uS(F.round+1);return}if(F.phase==="round"){if(Qi()==="souls"&&KI(),Qi()==="wards"&&!N.wards.some(n=>n.alive)){cp(!1,"wards");return}F.t++,F.active++,F.t>=F.def.roundTicks&&jI()}}}function jI(){Qi()==="budget"&&(F.unused+=F.dashesLeft),F.rounds.push({round:F.round+1,...lp(),dashesLeft:F.dashesLeft}),Re("ot_round_ended",{round:F.round+1,n:F.round+1}),[...we.enemies].forEach(Zn);for(let n of we.projectiles)Le.remove(n.node);if(we.projectiles=[],Dl(),g.combo=0,g.comboTimer=0,F.round+1>=3){cp(!0,"complete");return}F.phase="break",F.t=0,gi.toast?.("break",F.round+1)}function lp(){return{score:g.score,bestChain:g.maxCombo,kills:g.banished,hp:g.hp,unusedDashes:F.unused,banked:F.banked,weighted:F.weighted,wardMilli:N.wards.reduce((n,e)=>n+Math.max(0,Math.round(e.hp*1e3)),0)}}function cp(n,e){if(F.phase==="done")return;F.phase="done";let t=lp();!n&&F.rounds.length<F.round+1&&F.rounds.push({round:F.round+1,...t,dashesLeft:F.dashesLeft,partial:!0}),F.result={...Mx(F.def.scorePolicy,n,F.active,t),reason:e,stats:t,rounds:F.rounds.map(i=>({...i})),hash:F.hash>>>0,id:F.def.id,version:F.def.version,defHash:F.def.hash,seed:F.def.seed,practice:F.def.practice},Re("ot_run_ended",{won:n,reason:e,n:F.active}),gi.finish(n,e)}var Cx=()=>F.round+1,Ix=()=>F.phase==="round"?F.def.roundTicks-F.t:F.phase==="break"?F.def.breakTicks-F.t:0,xS=()=>to(Rs());var Px=(n,e,t)=>{let i=new Ne(new ti(n,e,40),new je({color:t,transparent:!0,opacity:.8,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.06,i.visible=!1,Le.add(i),i},ZI=As.map(([n,e])=>{let t=wt.soul_shrine?wt.soul_shrine.clone(!0):new Pe;t.position.set(n,0,e),t.visible=!1,Le.add(t);let i=new xt(6287576,14,7,1.5);i.position.set(n,1.6,e),i.visible=!1,Le.add(i);let s=Px(Pn.bank-.12,Pn.bank,6287576),r=Px(Pn.bank-.06,Pn.bank,9141133);return s.position.set(n,.06,e),r.position.set(n,.055,e),{model:t,light:i,r:s,faint:r}}),up=Px(Pn.bank-.12,Pn.bank,6287576);up.position.set(0,.06,0);Vt("ot_banked",n=>Sn(null,n.x,1.2,n.z,{n:30,color:6287576}));function _S(n){let e=F.on&&F.def?.objective.kind==="souls",t=e&&F.def.objective.shrine==="rotate";for(let s of Tf)s.visible=!t;up.visible=e&&!t,up.visible&&(up.material.opacity=.55+Math.sin(n*3)*.2);let i=t?Cu():null;ZI.forEach((s,r)=>{let o=t&&i[0]===As[r][0]&&i[1]===As[r][1];s.model.visible=s.light.visible=s.r.visible=o,s.faint.visible=t&&!o,o&&(s.r.material.opacity=.55+Math.sin(n*5)*.3)})}var Iu={};function QI(n,e){let t=n+","+e;if(Iu[t])return Iu[t];let i=new Pe;i.visible=!1,i.position.set(n,0,e),Le.add(i);let s=new Ne(new ti(.95,1.25,24),new je({color:16758875,transparent:!0,opacity:.85,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.05,i.add(s);let r=new Ne(new Wi(.95,24),new je({color:16758875,transparent:!0,opacity:.18,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.04,i.add(r),At(i,0,.6,0,{color:16758875,size:3.2,kind:"magic",opacity:.5}),ji(i,n,.1,e,{rate:14,color:16769690,color2:16751164,r:1.1,rise:1.4,w:2.4,life:1.6}),Iu[t]={g:i,ring:s}}var yS=()=>{for(let n in Iu)Iu[n].g.visible=!1};Vt("level_started",yS);function vS(n,e){if(yS(),!e||N.phase!=="exit")return;let t=QI(e.exit[0],e.exit[1]);t.g.visible=!0,t.ring.scale.setScalar(1+Math.sin(n*3)*.06),t.ring.material.opacity=.7+Math.sin(n*3)*.15}var Pu=[];Vt("level_started",()=>{Pu.length=0});Vt("ot_stage_started",()=>{Pu.length=0});Vt("ward_destroyed",n=>{let e=N.wards[n.id];e&&Sn(null,e.x,1.4,e.z,{n:40,color:16751164})});var hp=[];function tP(n){if(hp[n])return hp[n];let e=new Pe;e.visible=!1,e.renderOrder=50,Le.add(e);let t=(o,a,l)=>{let c=new Ne(new Lt(o,.16),new je({color:a,transparent:!0,depthTest:!1,depthWrite:!1}));return c.position.z=l,c.renderOrder=50+l*100,e.add(c),c},i=t(1.5,1183258,0),s=t(1.38,3811908,.001),r=t(1.38,7331978,.002);return hp[n]={g:e,edge:i,back:s,fill:r,flash:0}}var nP=new he(7331978),iP=new he(15905626),sP=new he(14698575),rP=new he(16777215);function oP(n){let e=R.campaign.wardHp;N.wards.forEach((t,i)=>{let s=tP(i),r=Pu[i];if(r&&t.hp<r.hp&&(s.flash=1),s.flash=Math.max(0,s.flash-n*4),!t.alive||t.hp>=e-.01)return;let o=Math.max(0,Math.min(1,t.hp/e));s.g.visible=!0,s.g.position.set(t.x,2.6,t.z),s.g.quaternion.copy(Mn.quaternion),s.fill.scale.x=Math.max(.001,o),s.fill.position.x=-.69*(1-o),s.fill.material.color.copy(o>.5?nP:o>.25?iP:sP).lerp(rP,s.flash*.7),s.g.scale.setScalar(1.35*(1+s.flash*.15))})}function bS(n,e,t){for(let i of hp)i&&(i.g.visible=!1);t?.kind==="wards"&&(oP(e),N.wards.forEach((i,s)=>{let r=i.alive?i.hp>50?"intact":"damaged":"broken",o=Pu[s];(!o||o.state!==r)&&Xo(s,r),o&&i.hp<o.hp&&n-(o.spark||0)>.3&&(Sn(null,i.x,1,i.z,{n:5,color:16758875}),o.spark=n),Pu[s]={state:r,hp:i.hp,spark:o?.spark||0}}))}Vt("souls_banked",()=>Sn(null,0,1.2,0,{n:30,color:6287576}));var dp=[];function lP(n){for(;dp.length<=n;){let e=wt.soul_orb.clone(!0);e.scale.setScalar(.7),Le.add(e),dp.push(e)}return dp[n]}function MS(n,e){let t=N.souls;for(let s of t?.orbs||[])s.node&&(s.node.position.y=.1+Math.sin(n*3+s.x)*.08,s.node.rotation.y=n*2+s.z);let i=e?.kind==="souls"?Math.min(12,t.carried):0;dp.forEach((s,r)=>{s.visible=r<i});for(let s=0;s<i;s++){let r=lP(s),o=n*2.2+s/i*Math.PI*2,a=.75+s%2*.15;r.visible=!0,r.position.set(g.pos.x+Math.cos(o)*a,.7+Math.sin(n*3+s)*.12,g.pos.y+Math.sin(o)*a)}}var r_={};wi(r_,{bossHit:()=>Fp,bossIntangible:()=>Vl,bossPhase:()=>Gl,clear:()=>XP,hudLine:()=>eL,init:()=>qP,popDecoy:()=>Bp,snapshot:()=>s_,sweepAngle:()=>$u,tick:()=>JP});var ht={level:null,round:0,phase:"idle",waited:0},aa=()=>ht.level?.rounds.length??0;function fp(){Object.assign(ht,{level:null,round:0,phase:"idle",waited:0})}function SS(n){Object.assign(ht,{level:n,round:0,phase:"idle",waited:0}),wS(0)}function uP([n,e]){let t=R.arena.enemyPad+.4,i=R.night.spawnMinDist,s=a=>(a.x=Je.clamp(a.x,-R.arena.x+t,R.arena.x-t),a.y=Je.clamp(a.y,-R.arena.z+t,R.arena.z-t),a),r=s(new ne(n,e));if(r.distanceTo(g.pos)>=i)return r;let o=r.clone().sub(g.pos);return o.lengthSq()<1e-6&&o.set(-g.pos.x||1,-g.pos.y||0),s(r.copy(g.pos).addScaledVector(o.normalize(),i+.01)),r.distanceTo(g.pos)<i&&s(r.set(-r.x,-r.y)),r}function wS(n){ht.round=n,ht.phase="active",ht.waited=0;let e=dM(ht.level.rounds[n].spawns,n).map(t=>tn({wisp:t.kind==="wisp",kind:t.kind,realm:t.realm,pos:uP(t.pos)}).id);Re("round_started",{round:n+1,total:aa(),ids:e})}function ES(n){if(ht.phase==="active"){if(we.enemies.length>0)return null;if(Re("round_cleared",{round:ht.round+1,total:aa()}),ht.round+1>=aa())return ht.phase="complete",Re("level_cleared",{level:ht.level.id}),"complete";ht.phase="intermission",ht.waited=0,Re("intermission_started",{next:ht.round+2,seconds:R.night.intermission})}else ht.phase==="intermission"&&(ht.waited+=n,ht.waited>=R.night.intermission-1e-9&&wS(ht.round+1));return null}var TS=()=>ht.phase==="intermission";var hP=n=>{let e=Math.ceil(Math.max(0,n)/60);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`},AS=()=>F.phase==="round"||F.phase==="break"?hP(Ix()):"0:00";function RS(){let n=ce.ot.hud;if(F.phase==="break")return Rt(n.next,{n:Cx()+1,s:Math.max(1,Math.ceil(Ix()/60))});let e=Rt(n.round,{n:Cx(),total:3}),t=F.def.objective.kind,i="";if(t==="wards")i=Rt(n.pillars,{n:Math.round(N.wards.reduce((s,r)=>s+Math.max(0,r.hp),0))});else if(t==="souls"){let s=dS();i=s==null?Rt(n.souls,{c:N.souls.carried,b:F.banked}):Rt(n.shrine,{s:Math.ceil(s)})+" "+N.souls.carried+"/"+F.banked}else t==="budget"?i=Rt(n.dashes,{n:F.dashesLeft,max:F.def.objective.dashes??ra.dashes}):F.def.scorePolicy==="hunt"&&(i=Rt(n.kills,{n:g.banished}));return i?`${e} ${i}`:e}var dP=["neutral","happy","joyful","excited","cheerful","proud","confident","curious","thinking","puzzled","surprised","startled","shocked","amazed","concerned","worried","anxious","nervous","scared","panicked","overwhelmed","sad","disappointed","hurt","crying","heartbroken","lonely","melancholic","angry","frustrated","irritated","determined","serious","relieved","sleepy"];function fP(n){let e=dP.indexOf(n);return e<0?0:e}function pp(n){let e=fP(n),t=e%7,i=Math.floor(e/7);return`${t/6*100}% ${i/4*100}%`}var DS=()=>null,OS=n=>{DS=n},cn=n=>document.getElementById(n),Ie={hearts:cn("hearts"),clock:cn("clock"),phase:cn("phase"),bar:cn("barfill"),lantern:cn("lanternbox"),realm:cn("realm"),score:cn("score"),combo:cn("combo"),overlay:cn("overlay"),note:cn("note"),story:cn("story"),cutscene:cn("cutscene"),sceneloop:cn("sceneloop"),sceneload:cn("sceneload"),pops:cn("pops"),ground:cn("groundtag"),pause:cn("pausebtn"),cross:cn("crossbtn"),bag:cn("bagbtn"),items:cn("itembar")},kS=0,Lu="",xp=()=>(performance.now()-kS)/1e3;function Kt(n,{interactive:e=!1,cls:t=""}={}){kS=performance.now(),Lu&&Ie.overlay.classList.remove(Lu),Lu=n?t:"",Lu&&Ie.overlay.classList.add(Lu),Ie.overlay.innerHTML=n||"",Ie.overlay.classList.toggle("show",!!n),Ie.overlay.classList.toggle("interactive",!!n&&e),document.body.classList.toggle("menu",!!n)}var Nu=0,gp=0;function io(n,e=4){clearTimeout(gp),Ie.note.innerHTML=`<span class="kit-banner note-toast">${n}</span>`,Ie.note.classList.remove("tip"),Ie.note.classList.add("show"),Nu=e}function US(n,e="neutral"){let t=ce.hud;clearTimeout(gp),Ie.note.innerHTML=`<div class="kit-panel note-tip"><span class="avatar note-face" data-mood="${e}" style="background-position:${pp(e)}"></span>
    <div class="note-body"><div class="note-text">${n}</div>
    <div class="tip-prompt" hidden>${gl(t.continueKey,t.continueTap,t.continueSuffix)}</div></div></div>`,Ie.note.classList.add("show","tip"),Nu=0,gp=setTimeout(()=>{let i=Ie.note.querySelector(".tip-prompt");i&&(i.hidden=!1)},cf)}function la(){clearTimeout(gp),Ie.note.classList.remove("show"),Nu=0}function FS(n){Nu>0&&(Nu-=n)<=0&&Ie.note.classList.remove("show")}function kx(){let n=(eu-g.timeLeft)/eu*180,e=9+Math.floor(n/60),t=Math.floor(n%60),i=e>=12?"AM":"PM";return e>12&&(e-=12),`${e}:${String(t).padStart(2,"0")} ${i}`}var Lx=ce.phases.map(n=>[n.until,n.label]);function pP(){let n=DS();return n||(g.mode==="night"&&ht.level?ht.phase==="intermission"?Rt(ce.rounds.next,{s:Math.max(1,Math.ceil(R.night.intermission-ht.waited))}):Rt(ce.rounds.label,{n:ht.round+1,total:aa()}):g.mode==="overtime"&&F.on?RS():(Lx.find(e=>g.elapsed<e[0])||Lx[Lx.length-1])[1])}var Nx=new L;function _p(n,e,t){Nx.set(n,e,t).project(Mn);let i=Bo.getBoundingClientRect();return[i.left+(Nx.x*.5+.5)*i.width,i.top+(-Nx.y*.5+.5)*i.height]}function yp(n,e,t){let i=document.createElement("div");i.className="pop"+(t?" big":""),i.innerHTML=e;let[s,r]=_p(n.x,1.8,n.y);i.style.left=s+"px",i.style.top=r+"px",Ie.pops.appendChild(i),setTimeout(()=>i.remove(),900)}var mp="";function mP(){let n=Ie.ground;if(!n)return;let t=g.state==="playing"||g.state==="tutorial"?Jf():null;if(!t){mp&&(n.classList.remove("on"),n.textContent="",mp="");return}let i=Zf(t);i!==mp&&(n.textContent=i,mp=i);let[s,r]=_p(t.pos.x,1.35,t.pos.y);n.style.left=`${s}px`,n.style.top=`${r}px`,n.classList.add("on")}var CS="",Dx=-1,IS=-1,PS=-1,LS=-1,NS="",Ox=n=>`<span class="spr-${n}"></span>`;function Cs(){mP(),(Dx!==g.hp||LS!==se.bubble)&&(Ie.hearts.innerHTML=Array.from({length:R.player.maxHp},(r,o)=>Ox(o<g.hp?"heart":"heart_empty")).join("")+(se.bubble?'<span class="bubpip"></span>':""),LS=se.bubble,Dx>g.hp&&(Ie.hearts.classList.remove("shake"),Ie.hearts.offsetWidth,Ie.hearts.classList.add("shake")),Dx=g.hp);let n=g.mode==="overtime"?`${ce.bag.button} ${gr()}`:`${ce.bag.button} ${gr()}/${R.items.cap}`;n!==NS&&(NS=n,Ie.bag.textContent=n,Ie.bag.classList.toggle("on",!!n));let e=Tt.map((r,o)=>se.inv[r]>0?`<button type="button" class="it" data-use="${r}"><i>${o+1}</i>${ce.items[r].name} <b>x${se.inv[r]}</b></button>`:"").join("");e!==CS&&(CS=e,Ie.items.innerHTML=e),Ie.clock.textContent=g.mode==="overtime"&&F.on?AS():kx(),Ie.phase.textContent=pP();let t=g.dashCd<=0&&g.dashRemaining<=0,i=Math.min(1,1-g.dashCd/(sb*op())),s=Math.round(6*i);s!==IS&&(IS=s,Ie.bar.innerHTML=Array.from({length:6},(r,o)=>Ox(o<s?"seg_on":"seg_off")).join("")),Ie.lantern.classList.toggle("ready",t),Ie.cross.classList.toggle("ready",t),Ie.cross.style.setProperty("--cd",i*360+"deg"),Ie.cross.classList.toggle("spirit",g.realm===1),PS!==g.realm&&(PS=g.realm,Ie.realm.innerHTML=Ox(g.realm?"tag_spirit":"tag_living")),Ie.score.textContent=String(g.score).padStart(6,"0"),Ie.combo.textContent=Rt(ce.hud.chain,{n:g.combo}),Ie.combo.classList.toggle("show",g.combo>1)}Ie.items?.addEventListener("click",n=>{let e=n.target.closest("[data-use]");e&&g.state==="playing"&&ki(e.dataset.use)});var ca={speakers:{caretaker:{name:"Caretaker",avatar:!0},narrator:{name:"",avatar:!1},warden:{name:"Hollow Warden",avatar:!0,sheet:"warden"}},scenes:{intro:{clip:"intro",fadeIn:1,fadeOut:1,lines:[{at:1.4,to:4.8,mood:"neutral",text:"This must be the place."},{at:5,to:8.4,mood:"curious",text:"Night caretaker. No experience necessary."},{at:9,to:12.8,mood:"thinking",text:"Immediate start. Accommodation included."},{at:13.2,to:17.2,mood:"nervous",text:"Should've asked why."}]},overtime:[{mood:"sleepy",text:"That's the end of my shift."},{mood:"frustrated",text:"Apparently nobody told the dead."}],"after:old_churchyard":{loop:"desk-loop",ambience:"candles",lines:[{mood:"neutral",text:"Hello? I'm the new hire."},{mood:"curious",text:"Anyone?"},{mood:"thinking",text:"There's a duty log here."},{who:"narrator",text:"Bell unrung. Keeper wanted."},{mood:"thinking",text:"Same entry. Every single page."},{mood:"curious",text:"Wait. This is the handwriting from my letter."},{mood:"concerned",text:"So where is everyone?"}]},"after:forgotten_gardens":{loop:"spiral-down-loop",ambience:"draft",lines:[{mood:"thinking",text:"Those gardens made absolutely no sense."},{mood:"puzzled",text:"I walked through one gate and came out the other."},{mood:"curious",text:"Wonder if the lantern has something to do with it."},{mood:"anxious",text:"Hello?"},{mood:"nervous",text:"...Never mind."}]},"after:catacombs":{loop:"hall-loop",ambience:"hall",lines:[{who:"narrator",text:"The four pillars were built to contain the dead."},{who:"narrator",text:"An inscription runs along their foundations."},{who:"narrator",text:"Should the last light fail, nothing shall remain buried."},{mood:"concerned",text:"That's reassuring."},{mood:"determined",text:"Better make sure at least one stays lit."}]},"after:last_ward":{loop:"lantern-loop",ambience:"draft",lines:[{mood:"curious",text:"Another lantern?"},{mood:"puzzled",text:"Same flame as mine."},{mood:"thinking",text:"The ghosts aren't afraid of this one."},{mood:"curious",text:"They're drawn to it."},{mood:"thinking",text:"Come to think of it, I've not seen a single ghost come back out of mine."},{mood:"nervous",text:"That's probably a good thing."}]},"after:hollow_grounds":{loop:"stairs-loop",ambience:"candles",lines:[{mood:"thinking",text:"Someone's been lighting these candles."},{mood:"thinking",text:"Maintaining the wards. Keeping the shrine lit."},{mood:"curious",text:"All this time, I thought I was working alone."},{mood:"nervous",text:"Please be the person who signs my timesheet."},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"You came.",music:"boss"},{who:"caretaker",loop:"keeper-idle-loop",mood:"curious",text:"You sent the letter?"},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"A long time ago. I had given up waiting."},{who:"caretaker",loop:"keeper-idle-loop",mood:"neutral",text:"Well, the grounds are clear. All that's left is the bell."},{who:"warden",loop:"warden-idle-loop",mood:"puzzled",text:"Clear?"},{who:"caretaker",loop:"keeper-idle-loop",mood:"neutral",text:"Every last ghost."},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"And where did you send them?"},{who:"caretaker",loop:"keeper-idle-loop",mood:"thinking",text:"Back to the other side, I suppose."},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"Is that what you were told?"},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"Let me see that lantern."},{who:"caretaker",loop:"keeper-idle-loop",mood:"curious",text:"Why?"},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"Because I used to carry one just like it."},{who:"caretaker",loop:"keeper-idle-loop",mood:"curious",text:"You were the caretaker?"},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"I still am."},{who:"caretaker",loop:"keeper-idle-loop",mood:"puzzled",text:"Then what am I doing here?"},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"Making the same mistake I did."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"serious",text:"Give me the lantern."},{who:"caretaker",loop:"keeper-idle-loop",mood:"nervous",text:"I'm starting to think this wasn't a job interview."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"serious",text:"Please. Before it's too late."},{who:"caretaker",loop:"keeper-idle-loop",mood:"scared",text:"I can't seem to let go."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"melancholic",text:"...Neither could I."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"serious",text:"Forgive me."}]},ending:{loop:"grave-loop",ambience:"rain",lines:[{who:"narrator",text:"The bell rang shortly before dawn."},{who:"narrator",text:"Not a single ghost remained in the cemetery."},{who:"narrator",text:"Neither caretaker was ever seen again."},{who:"narrator",loop:"lantern-dark-loop",text:"Beside an unmarked grave, a lantern continued to burn."},{who:"narrator",loop:"lantern-dark-loop",text:"For a while, there was only the sound of rain."},{who:"narrator",loop:"lantern-dark-loop",text:"Then, from somewhere inside the lantern, a bell began to ring."}]},"boss:phase2":{bark:!0,lines:[{who:"warden",fx:"rumble",mood:"angry",text:"Can't you feel it getting heavier?"}]},"boss:phase3":{bark:!0,lines:[{who:"warden",mood:"serious",text:"Whatever happens, don't let it go out!"}]}}};var xP=n=>n.replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-").replace(/…/g,"...").replace(/;/g,",").replace(/&/g,"and"),Ux=n=>n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Du=n=>ca.speakers[n.who??"caretaker"]??ca.speakers.caretaker,_P=["shake","tremble","wave","pulse","flicker","ghost","hot"],yP=/\{([a-z]+):([^}]*)\}/g,BS=new Map;function zS(n){let e=BS.get(n);if(e)return e;let t="",i=[],s=0,r=(o,a)=>{o=xP(o),t+=o;for(let l=0;l<o.length;l++)i.push(a)};for(let o of n.matchAll(yP))r(n.slice(s,o.index),""),r(o[2],_P.includes(o[1])?o[1]:""),s=o.index+o[0].length;return r(n.slice(s),""),BS.set(n,e={full:t,fx:i}),e}var Ou=n=>zS(n.text).full,ua=n=>n.speed>0?n.speed:1,vP=["shake","pop","flash","rumble"],vp=n=>[].concat(n.fx??[]).filter(e=>vP.includes(e));function bp(n){let e=vp(n);(e.includes("rumble")||e.includes("shake"))&&me.pulse()}function Mp(n,{cine:e=!1}={}){let t=Du(n),i=n.mood??"neutral",s=vp(n).map(r=>" fx-"+r).join("");return`<div class="kit-panel story-box${t.avatar?"":" no-face"}${e?" cine":""}${s}" role="dialog" aria-live="polite" aria-label="${Ux(t.name||"Narration")}">
    ${t.avatar?`<span class="avatar st-face${t.sheet?" av-"+t.sheet:""}" data-mood="${i}" style="background-position:${pp(i)}"></span>`:""}
    <div class="st-body">
      ${t.name?`<div class="st-name">${Ux(t.name)}</div>`:""}
      <div class="st-text"><span class="st-vis"></span><span class="st-hid">${Ux(Ou(n))}</span></div>
      ${e?"":`<div class="st-prompt" hidden>${gl(ce.hud.continueKey,ce.hud.continueTap,ce.hud.continueSuffix)}</div>`}
    </div>
    ${e?"":`<button type="button" class="link-btn st-skip">${ce.story.skip}</button>`}
  </div>`}function Sp(n,e,t){let i=n.querySelector(".st-vis"),s=n.querySelector(".st-hid"),r=n.querySelector(".st-prompt");if(!i)return;let{full:o,fx:a}=zS(e.text);i._n>t&&(i.textContent="",i._n=0);for(let l=i._n??0;l<t;l++){let c=o[l],u=a[l],h=i.lastChild;if(!u||c===" ")h?.nodeType===3?h.data+=c:i.append(document.createTextNode(c));else{let d=h;d?.nodeType===1&&d.dataset.fx===u&&!d.dataset.done||(d=document.createElement("span"),d.className="fxw",d.dataset.fx=u,i.append(d));let f=document.createElement("i");f.textContent=c,f.style.setProperty("--i",l),d.append(f)}}i._n=t,s.textContent=o.slice(t),r&&(r.hidden=t<o.length)}async function bP(n,e){let t=await fetch(n);if(!t.ok)throw new Error(n+" "+t.status);let i=+t.headers.get("content-length")||0;if(!t.body||!i){let c=await t.arrayBuffer();return e?.(1),c}let s=t.body.getReader(),r=[],o=0;for(;;){let{done:c,value:u}=await s.read();if(c)break;r.push(u),o+=u.length,e?.(Math.min(.99,o/i))}let a=new Uint8Array(o),l=0;for(let c of r)a.set(c,l),l+=c.length;return e?.(1),a.buffer}var Fx=new Map;function Ep(n,e,t=i=>i){let i=Fx.get(n);return i||(i={p:0,listeners:new Set},i.promise=bP(e,s=>{i.p=s,i.listeners.forEach(r=>r(s))}).then(t),i.promise.catch(()=>Fx.delete(n)),Fx.set(n,i)),i}function Tp(n,e){return n.listeners.add(e),e(n.p),()=>n.listeners.delete(e)}var ku=Ie.sceneload,HS=20,MP=220,Bx=0,wp=0;function Ap(){let n=++wp;return clearTimeout(Bx),Uu(0),Bx=setTimeout(()=>{wp===n&&ku&&ku.classList.add("show")},MP),n}function Uu(n){ku&&ku.style.setProperty("--p",String(Math.round(Math.max(0,Math.min(1,n))*HS)/HS))}function _r(n=wp){n===wp&&(clearTimeout(Bx),ku?.classList.remove("show"))}var SP="cutscenes/",wP=".gsv",WS=350,EP=15e3,TP=30,GS=6,XS="gs.cutscene",Ip=!1;try{Ip=localStorage.getItem(XS)==="0"}catch{}var qS=n=>{Ip=!n;try{localStorage.setItem(XS,n?"1":"0")}catch{}},AP=n=>SP+n+wP,zx=new Set;function $S(n){if(!n||Ip||zx.has(n)||typeof fetch!="function")return;zx.add(n);let e=()=>YS(n).promise.catch(()=>zx.delete(n));(window.requestIdleCallback||(t=>setTimeout(t,800)))(e)}async function RP(n){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())}async function CP(n){let e=new Uint8Array(n),t=new DataView(n);if(String.fromCharCode(...e.subarray(0,4))!=="GSV1")throw new Error("not a gsv clip");let i=t.getUint16(4,!0),s=t.getUint16(6,!0),r=t.getUint8(8),o=t.getUint16(9,!0),a=t.getUint8(11),l=new Uint32Array(a);for(let d=0;d<a;d++)l[d]=255<<24|e[14+d*3]<<16|e[13+d*3]<<8|e[12+d*3];let c=[],u=12+a*3,h=new Uint8Array(i*s);for(let d=0;d<o;d++){let f=t.getUint32(u,!0),x=await RP(e.subarray(u+4,u+4+f));u+=4+f;for(let v=0;v<x.length;v++)x[v]^=h[v];c.push(x),h=x}return{w:i,h:s,fps:r,n:o,pal:l,frames:c}}var YS=n=>Ep("clip:"+n,AP(n),CP),Ui="",Is=null,Hx=null,Rp=0,Gx=0,Fu=!1,Xx=0,kl=null,Bu=0,_i=null,oi=0,zu=0,Cp=-1,Vx=null,Wx=null,xi=Ie.cutscene?.querySelector("canvas"),Hu=()=>_i?_i.n/_i.fps:0,qx=()=>!!Ui;function Gu(n){if(!Ui)return;let e=Hx,t=Ui;Ui="",Is=null,Hx=null,Fu=!1,kl=null,clearTimeout(Gx),cancelAnimationFrame(Xx),_r(),_i=null,xi.classList.remove("rumble"),Ie.cutscene.classList.remove("show"),document.body.classList.remove("cutscening"),Ie.story.classList.remove("show"),Ie.story.innerHTML="",xi.style.opacity="",g.state==="cutscene"&&(g.state="playing"),Re("cutscene_ended",{id:t,played:n}),e?.(n)}var VS=0;function IP(n){vp(n).includes("rumble")&&(xi.classList.remove("rumble"),xi.offsetWidth,xi.classList.add("rumble"),clearTimeout(VS),VS=setTimeout(()=>xi.classList.remove("rumble"),700))}function PP(n){let e=new Uint32Array(Vx.data.buffer),t=_i.frames[n],i=_i.pal;for(let s=0;s<t.length;s++)e[s]=i[t[s]];Wx.putImageData(Vx,0,0)}function KS(){if(!Ui)return;Xx=requestAnimationFrame(KS);let n=performance.now(),e=Is.lines;if(_i){oi+=Math.min(.1,(n-zu)/1e3);let s=Math.min(_i.n-1,Math.floor(oi*_i.fps));if(s!==Cp&&(Cp=s,PP(s)),oi>=Hu())return Gu(!0)}zu=n;let t=1;Is.fadeIn&&oi<Is.fadeIn&&(t=oi/Is.fadeIn),Is.fadeOut&&_i&&oi>Hu()-Is.fadeOut&&(t=Math.min(t,(Hu()-oi)/Is.fadeOut)),xi.style.opacity=String(Math.round(Math.max(0,Math.min(1,t))*GS)/GS);let i=e.find(s=>oi>=s.at&&oi<(s.to??1/0))??null;if(i!==kl&&(kl=i,Bu=0,i?(Ie.story.innerHTML=Mp(i,{cine:!0}),Ie.story.classList.add("show"),bp(i),IP(i)):(Ie.story.classList.remove("show"),Ie.story.innerHTML="")),i){let s=Ou(i),r=Math.min(s.length,Math.floor((oi-i.at)*TP*ua(i)));r!==Bu&&(Bu=r,Sp(Ie.story,i,r),r%3===0&&Du(i).avatar&&me.blip(r%6===0))}}function jS(n,e,t){if(!xi||!e?.clip||Ip||g.botInput||g.botAim||Ui)return!1;Ui=n,Is=e,Hx=t??null,Rp=performance.now(),Fu=!1,kl=null,Bu=0,_i=null,oi=0,Cp=-1,zu=performance.now(),xi.style.opacity="0",g.state="cutscene",Ie.cutscene.classList.add("show"),document.body.classList.add("cutscening"),Gx=setTimeout(()=>{Fu||Gu(!1)},EP);let i=n,s=YS(e.clip),r=Ap(),o=Tp(s,Uu);return s.promise.then(a=>{o(),_r(r),Ui===i&&(xi.width=a.w,xi.height=a.h,Wx=xi.getContext("2d"),Vx=Wx.createImageData(a.w,a.h),_i=a,oi=0,Cp=-1,zu=performance.now(),Rp=zu,Fu=!0,clearTimeout(Gx))}).catch(()=>{o(),_r(r),Ui===i&&Gu(!1)}),Xx=requestAnimationFrame(KS),Re("cutscene_started",{id:n,clip:e.clip}),!0}function Pp(){Ui&&performance.now()-Rp>=WS&&Gu(!0)}var ZS=()=>Ui?{id:Ui,t:oi,duration:Hu(),playing:Fu,age:performance.now()-Rp,grace:WS,line:kl?Is.lines.indexOf(kl):-1,shown:Bu}:null;xi&&Ie.cutscene.addEventListener("click",Pp);function JS(){Pp()}var QS=n=>{_i&&(oi=Math.max(0,Math.min(Hu(),n)))},e1=()=>Gu(!0);var LP="cutscenes/",NP=".webp",DP=15e3,yr=Ie.sceneloop?.querySelector("img"),$x=new Set,OP=n=>LP+n+NP,t1=n=>Ep("loop:"+n,OP(n),e=>URL.createObjectURL(new Blob([e],{type:"image/webp"})));function Yx(n){!n||$x.has(n)||typeof fetch!="function"||($x.add(n),(window.requestIdleCallback||(e=>setTimeout(e,800)))(()=>t1(n).promise.catch(()=>$x.delete(n))))}var Ul="",Kx=()=>Ul;function n1(n,e,t){if(!yr||!n)return!1;Ul=n,Ie.sceneloop.classList.remove("ready"),yr.removeAttribute("src"),Ie.sceneloop.classList.add("show"),document.body.classList.add("looping");let i=t1(n),s=Ap(),r=Tp(i,Uu),o=!1,a=()=>{o||(o=!0,r(),_r(s),Ul===n&&(jx(),t?.()))},l=setTimeout(a,DP);return i.promise.then(c=>{if(o||Ul!==n){r(),_r(s);return}yr.onload=()=>{o||Ul!==n||(o=!0,clearTimeout(l),r(),_r(s),Ie.sceneloop.classList.add("ready"),e?.())},yr.onerror=a,yr.src=c},a),!0}function jx(){Ul="",yr&&(yr.onload=yr.onerror=null,Ie.sceneloop.classList.remove("show","ready"),document.body.classList.remove("looping"),yr.removeAttribute("src"),_r())}var Lp=42,kP=1.3,UP=.18,i1="gs.story",yi=null,Bl=null,ha="",Fl="",Np=!1,Vu=!1,so=!1,ro=0,es=0,vr=0,Zx=null,Qx=!1,Dp=!1;try{Qx=localStorage.getItem(i1)==="0"}catch{}Ie.story.addEventListener("click",()=>zl());function s1(n){Qx=!n;try{localStorage.setItem(i1,n?"1":"0")}catch{}}var r1=()=>yi?{id:ha,loop:Kx(),ambience:Fl,line:ro,of:yi.length,shown:es,full:es>=e_().length,mood:yi[ro].mood??null}:null,ts=()=>yi[ro],FP=()=>Du(ts()),e_=()=>Ou(ts());function o1(n,e){return n1(n,()=>{ha===e&&(so=!1,Bl?.ambience&&!Fl&&(Fl=Bl.ambience,me.ambience(Fl)))},()=>{ha===e&&(so=!1)})}function BP(){let n=ts();Bl?.loop&&n.loop&&n.loop!==Kx()&&(so=o1(n.loop,ha)),n.music==="boss"&&!Vu&&(me.sceneMusic(!1),Np=!1,me.bossMusic(!0,!0),Vu=!0)}function t_(){es=0,vr=0,Bl&&BP(),Ie.story.innerHTML=Mp(ts(),{cine:Dp}),bp(ts()),Ie.story.querySelector(".st-skip")?.addEventListener("click",n=>{n.stopPropagation(),Hl()})}var Wu=()=>Sp(Ie.story,ts(),es);function n_(){let n=Zx,e=ha,t=!Vu&&me.musicState().boss&&e.startsWith("after:");yi=null,Bl=null,Zx=null,ha="",Dp=!1,so=!1,jx(),Fl&&(me.ambienceStop(),Fl=""),Np&&(me.sceneMusic(!1),Np=!1),t&&me.bossMusic(!0,!0),Vu=!1,Ie.story.classList.remove("show"),Ie.story.innerHTML="",document.body.classList.remove("storying"),g.state==="story"&&(g.state="playing"),Re("story_ended",{id:e}),n?.()}var Op=n=>{let e=ca.scenes[n];if(e&&!Array.isArray(e)){$S(e.clip),Yx(e.loop),(e.clip||e.loop)&&me.warm("scene");for(let t of e.lines??[])Yx(t.loop)}},zP=n=>Array.isArray(n)?{lines:n}:n;function Jx(n,e,t,i=!1,s=null){yi=n,Dp=i,ha=e,ro=0,Zx=t??null,g.state="story",Ie.story.classList.add("show"),document.body.classList.add("storying"),(s?.loop||s?.clip)&&(me.sceneMusic(!0),Np=!0),so=!1,Bl=s,Vu=!1,s?.loop&&(so=o1(s.loop,e)),t_(),Wu(),Re("story_started",{id:e,lines:n.length})}function a1(n,e){!yi&&!qx()&&Jx(n,"adhoc",e,!1,null)}function br(n,e){let t=ca.scenes[n]&&zP(ca.scenes[n]),i=t?.lines;return!i?.length||Qx||g.botInput||g.botAim||yi||qx()?(e?.(),!1):t.clip&&jS(n,t,s=>{s?(me.sceneMusic(!1),e?.()):Jx(i,n,e,!!t.bark,t)})?(me.sceneMusic(!0,!0),!0):(Jx(i,n,e,!!t.bark,t),!0)}function l1(n){if(!yi||so)return;vr+=n;let e=e_().length;if(es<e){let t=Math.min(e,Math.floor(vr*Lp*ua(ts())));t!==es&&(es=t,Wu(),es%3===0&&FP().avatar&&me.blip(es%6===0))}else Dp&&vr>=e/(Lp*ua(ts()))+(ts().hold??kP)&&(ro>=yi.length-1?n_():(ro++,t_(),vr=0,Wu()))}function zl(){if(!yi)return!1;if(so)return!0;let n=e_().length;return es<n?(es=n,vr=Math.max(vr,n/(Lp*ua(ts()))),Wu(),!0):vr-n/(Lp*ua(ts()))<UP?!0:ro>=yi.length-1?(n_(),!0):(ro++,t_(),vr=0,Wu(),!0)}function Hl(){yi&&n_()}function c1(n){n==="Escape"?Hl():zl()}var Xu={kill:null},u1=(n,e)=>Math.max(-e,Math.min(e,n));function h1(){N.gears=[],N.gearCd=0}function d1(){N.gears=[],N.gearCd=R.campaign.gear.every[0]*R.difficulty.gears}function HP(){let n=R.campaign.gear,e,t;if(Nt.chance(n.near)){let i=Nt.range(0,Math.PI*2),s=Nt.range(.8,2.6);e=g.pos.x+Math.cos(i)*s,t=g.pos.y+Math.sin(i)*s}else e=Nt.range(-8,8),t=Nt.range(-6,6);N.gears.push({x:u1(e,9),z:u1(t,7),age:0,landed:!1}),Re("gear_drop",{x:e,z:t})}function GP(n){let e=R.campaign.gear;n.landed=!0;let t=0;for(let s of[...we.enemies])!s.dead&&Math.hypot(s.pos.x-n.x,s.pos.y-n.z)<=e.radius&&(t++,Xu.kill?Xu.kill(s):Zn(s));let i=N.boss;if(i)for(let s of i.decoys)!s.hit&&Math.hypot(s.pos.x-n.x,s.pos.y-n.z)<=e.radius&&(s.hit=!0);return Re("gear_land",{x:n.x,z:n.z,kills:t}),Math.hypot(g.pos.x-n.x,g.pos.y-n.z)<=e.radius&&vl()}function f1(n,e,t){let i=R.campaign.gear,s=!1;e.mode!=="rage"&&(N.gearCd-=n),N.gearCd<=0&&(HP(),N.gearCd=(e.mode==="away"?i.awayEvery:i.every[t]*R.difficulty.bossCd)*R.difficulty.gears);for(let r of N.gears)r.age+=n,!r.landed&&r.age>=i.fall&&GP(r)&&(s=!0);return N.gears=N.gears.filter(r=>r.age<i.fall+i.linger),s}var WP=["rage","flyout","away","portal","emerge"],Vl=n=>WP.includes(n.mode);function Gl(){let n=(N.boss?.hp??0)/R.campaign.bossHp;return n>=.75?0:n>=5/12?1:2}function XP(){N.boss=null,N.attacks=[],h1(),me.bossMusic(!1)}function qP(){me.bossMusic(!0),N.boss={hp:R.campaign.bossHp,realm:1,cd:R.campaign.bossFirstAttack,hitThisDash:!1,pos:new ne(0,0),vel:new ne,mode:"patrol",modeT:0,wp:0,n:0,corner:0,target:null,ringed:!1,swept:!1,decoys:[],flipT:R.campaign.bossFlip,flipTold:!1},N.attacks=[],d1();for(let n=0;n<R.campaign.bossStartAdds;n++)tn({wisp:!1,realm:n%2,pos:new ne(Math.cos(n)*4,Math.sin(n)*3)})}var kp=new ne;function i_(n,e,t,i,s,r=6){kp.set(e-n.pos.x,t-n.pos.y);let o=kp.length();o>1e-4&&kp.multiplyScalar(i/o),n.vel.lerp(kp,Math.min(1,r*s));let a=n.vel.length()*s;return a>=o?(n.pos.set(e,t),n.vel.multiplyScalar(.5),0):(n.pos.addScaledVector(n.vel,s),o-a)}function p1(n){let e=0,t=1/0;return R.campaign.bossRoute.forEach(([i,s],r)=>{let o=Math.hypot(i-n.pos.x,s-n.pos.y);o<t&&(t=o,e=r)}),e}var qu=(n,e,t)=>{n.mode=e,Re("boss_move",{mode:e,...t})};function $P(n,e,t){let i=R.campaign;switch(n.mode){case"patrol":{let[s,r]=i.bossRoute[n.wp];i_(n,s,r,i.bossSpeed[t],e)<.35&&(n.wp=(n.wp+1)%i.bossRoute.length);break}case"charge":n.vel.multiplyScalar(Math.max(0,1-8*e)),n.modeT-=e,n.modeT<=0&&qu(n,"run");break;case"run":if(i_(n,n.target[0],n.target[1],i.bossRunSpeed,e,14)===0){if(n.mode="perch",n.modeT=i.bossPerch[t],n.ringed=!1,n.swept=!1,n.vel.set(0,0),t>=2){let s=(n.corner-1)%i.bossCorners.length,r=i.bossCorners.length;n.decoys=[(s+1)%r,(s+r-1)%r].map(o=>({pos:new ne(i.bossCorners[o][0],i.bossCorners[o][1]),hit:!1}))}Re("boss_move",{mode:"perch"})}break;case"perch":if(n.modeT-=e,!n.ringed&&n.modeT<=i.bossPerch[t]-i.bossPerchRing){n.ringed=!0,Up("ring",n.pos.x,n.pos.y);for(let s of n.decoys)s.hit||Up("ring",s.pos.x,s.pos.y)}!n.swept&&t>=1&&n.modeT<=i.bossPerch[t]-i.bossPerchRing-i.sweepAfter&&(n.swept=!0,YP(n,t)),n.modeT<=0&&(n.wp=p1(n),n.target=null,n.decoys=[],qu(n,"return"));break;case"rage":n.modeT-=e,n.modeT<=0&&(n.modeT=i.bossFlyout,qu(n,"flyout"));break;case"flyout":if(n.modeT-=e,n.modeT<=0){n.mode="away",n.modeT=i.bossAway[t]||5,N.attacks=[],N.gearCd=Math.min(N.gearCd,.6);let s=Math.max(0,Math.round(i.bossAddCap*R.difficulty.count)-we.enemies.length);for(let r=0;r<Math.min(Math.round(i.awayGhosts*R.difficulty.bossAdds*R.difficulty.count),s);r++)tn({wisp:!1,realm:r%2,pos:new ne(Math.cos(r*2.1+1)*5,Math.sin(r*2.1+1)*3.5)});Re("boss_move",{mode:"away"})}break;case"away":if(n.modeT-=e,n.modeT<=0){let s=i.bossPortals[0],r=-1;for(let o of i.bossPortals){let a=Math.hypot(o[0]-g.pos.x,o[1]-g.pos.y);a>r&&(r=a,s=o)}n.pos.set(s[0],s[1]),n.modeT=i.bossPortal,qu(n,"portal",{x:s[0],z:s[1]})}break;case"portal":n.modeT-=e,n.modeT<=0&&(n.mode="emerge",n.modeT=i.bossEmerge,Up("ring",n.pos.x,n.pos.y),Re("boss_move",{mode:"emerge"}));break;case"emerge":n.modeT-=e,n.modeT<=0&&(n.wp=p1(n),n.cd=i.bossEmergeCd,g.invuln=Math.max(g.invuln,i.bossEmergeGrace),qu(n,"return"));break;case"return":{let[s,r]=i.bossRoute[n.wp];i_(n,s,r,i.bossReturnSpeed,e)<.35&&(n.mode="patrol");break}}}var m1=()=>R.campaign.ring.speed*R.difficulty.ring;function YP(n,e){let t=Math.atan2(g.pos.y-n.pos.y,g.pos.x-n.pos.x);N.attacks.push({kind:"sweep",realm:g.realm,age:0,hit:!1,ox:n.pos.x,oz:n.pos.y,ang0:t,dir:n.n%2?1:-1,w:R.campaign.sweepSpeed[e],r:0})}var $u=n=>n.ang0+n.dir*n.w*Math.max(0,n.age-R.campaign.sweepDelay);function Up(n,e,t){N.attacks.push({kind:n,realm:g.realm,age:0,hit:!1,x:g.pos.x,z:g.pos.y,ox:e,oz:t,r:0})}function KP(n,e){let t=R.campaign;n.age+=e;let i=t.ring.tell;if(n.kind==="ring"&&n.age>i&&(n.r+=m1()*e),n.hit)return!1;if(n.kind==="ring"){if(n.age<=i)return!1;let s=n.r-m1()*e,r=Math.hypot(g.pos.x-n.ox,g.pos.y-n.oz);return r<=n.r+.4&&r>=s-.4&&vl(n.realm)}if(n.kind==="sweep"){if(n.age<=t.sweepDelay)return!1;let s=$u(n),r=g.pos.x-n.ox,o=g.pos.y-n.oz,a=r*Math.cos(s)+o*Math.sin(s),l=-r*Math.sin(s)+o*Math.cos(s);return Math.abs(l)<t.sweepHalf&&Math.abs(a)<t.sweepLen&&vl(n.realm)}return n.age>=i&&n.age<=t.strike.end&&Math.hypot(g.pos.x-n.x,g.pos.y-n.z)<=t.strike.r&&vl(n.realm)}var jP=n=>n.kind==="ring"?R.campaign.ring.life:n.kind==="sweep"?R.campaign.sweepDelay+R.campaign.sweepLife:R.campaign.strike.life;function ZP(n,e){let t=R.campaign,i=e===0||Nt.chance(.5)?"ring":"strike";Up(i,n.pos.x,n.pos.y),n.cd=t.bossAttackCd[e]*R.difficulty.bossCd,n.n++,n.n%t.bossCornerEvery[e]===0&&(n.mode="charge",n.modeT=t.bossCharge,n.target=t.bossCorners[n.corner++%t.bossCorners.length],Re("boss_move",{mode:"charge",x:n.target[0],z:n.target[1]}));let s=Math.max(1,Math.round(t.bossAddCap*R.difficulty.count*R.difficulty.bossAdds));if(we.enemies.length<s){let r=Math.min(s,s+3-we.enemies.length),o=e>=1&&!we.enemies.some(a=>a.kind==="bell");for(let a=0;a<r;a++)tn({wisp:!1,kind:o&&a===0?"bell":void 0,realm:a%2,pos:new ne(Math.cos(a)*4,Math.sin(a)*3)})}}function JP(n){let e=N.boss;if(!e||e.hp<=0)return null;let t=Gl(),i=R.campaign;$P(e,n,t);let s=f1(n,e,t);t===2&&!Vl(e)&&(e.flipT-=n,e.flipT<=i.bossFlipTell&&!e.flipTold&&(e.flipTold=!0,Re("boss_flip",{tell:!0})),e.flipT<=0&&(e.realm=1-e.realm,e.flipT=i.bossFlip,e.flipTold=!1,Re("boss_flip",{tell:!1,realm:e.realm}))),e.mode==="patrol"&&(e.cd-=n,e.cd<=0&&ZP(e,t));for(let r of N.attacks)if(KP(r,n))return r.hit=!0,"hurt";return N.attacks=N.attacks.filter(r=>r.age<jP(r)),s?"hurt":null}function Fp(){let n=N.boss;if(!n||n.hp<=0||g.realm!==n.realm||Vl(n)||n.hitThisDash)return!1;let e=Gl();return n.hitThisDash=!0,n.hp-=1,n.realm=1-n.realm,n.flipT=R.campaign.bossFlip,n.flipTold=!1,g.score+=R.campaign.bossScore,Re("boss_hit",{hp:n.hp,realm:n.realm}),n.hp<=0?([...we.enemies].forEach(Zn),N.attacks=[],N.gears=[],n.decoys=[],Re("boss_defeated",{}),me.bossMusic(!1),N.pending="clear","dead"):(Gl()>e&&QP(n,Gl()),!0)}function QP(n,e){n.mode="rage",n.vel.set(0,0),n.decoys=[],n.target=null,N.attacks=[],Re("boss_phase",{phase:e+1}),n.modeT=R.campaign.bossRage;let t=!1;t=br("boss:phase"+(e+1),()=>{t&&(n.modeT=0)}),t&&(n.modeT=99)}function Bp(n){return n.hit?!1:(n.hit=!0,g.dashCd=Math.max(g.dashCd,R.campaign.decoyPenalty),Re("decoy_popped",{x:n.pos.x,z:n.pos.y}),!0)}var eL=(n,e)=>N.boss?`${n.name}  ${e.boss.replace("{hp}",N.boss.hp)}`:n.name;function s_(){let n=N.boss;return{boss:n?{hp:n.hp,realm:n.realm,mode:n.mode,x:n.pos.x,z:n.pos.y,phase:Gl()+1,decoys:n.decoys.filter(e=>!e.hit).length,gears:N.gears.length}:null}}var tL=new he(14852682),Yu=[];function nL(n){for(;Yu.length<=n;){let e=new Pe,t=new Ne(qg,$g());t.rotation.x=-Math.PI/2,t.position.y=.06,t.renderOrder=3,e.add(t);let i=new Pe,s=wt.bell_gear?wt.bell_gear.clone(!0):new Ne(new Lc(1,1,.3,10),new je({color:12159562}));s.scale.setScalar(2.4),i.add(s),e.add(i),e.userData={ring:t,spin:i},Le.add(e),Yu.push(e)}return Yu[n]}Vt("gear_land",n=>{Sn(null,n.x,.5,n.z,{n:30,color:14852682}),n.kills&&Sn(null,n.x,.9,n.z,{n:14*n.kills,color:16777215}),me.crack(),g.shake=Math.max(g.shake,.22)});function g1(n){let e=R.campaign.gear;n.forEach((t,i)=>{let s=nL(i),{ring:r,spin:o}=s.userData,a=r.material.uniforms;s.visible=!0,s.position.set(t.x,0,t.z);let l=Math.min(1,t.age/e.fall),c=Math.max(0,(t.age-e.fall-e.linger+.3)/.3);o.position.y=t.landed?.15:.15+10*(1-l*l),o.rotation.set(t.landed?0:Math.sin(t.age*5)*.25,t.age*(t.landed?0:7),0),o.scale.setScalar(1-c);let u=4;r.scale.set(u,u,1),a.size.value=u,a.color.value.copy(tL),a.r.value=e.radius,a.w.value=.14,a.fill.value=t.landed?1:l,a.alpha.value=t.landed?Math.max(0,.9-(t.age-e.fall)*3):.55+.4*Math.abs(Math.sin(t.age*12))*l}),o_(n.length)}function o_(n){for(let e=n;e<Yu.length;e++)Yu[e].visible=!1}var da=(()=>{let n=new Ne(new Lt(1,1),new jt({uniforms:{t:{value:0},open:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform float t, open; varying vec2 vUv;
      void main(){ vec2 p = (vUv - .5) * 2.; float r = length(p), a = atan(p.y, p.x);
        float sw = sin(a * 5. + t * 4. - r * 10.) * .5 + .5;
        float edge = smoothstep(1., .9, r), rim = smoothstep(.1, 0., abs(r - .88));
        vec3 col = mix(vec3(.55, .35, .95), vec3(.5, .9, 1.), sw) * (.55 + rim * 1.4);
        col *= mix(.08, 1., smoothstep(0., .7, r));                      // a dark well in the middle
        float al = edge * (.55 + .4 * sw + rim) * open; if (al < .01) discard;
        gl_FragColor = vec4(col, min(1., al)); }`}));return n.rotation.x=-Math.PI/2,n.position.y=.05,n.renderOrder=3,n.visible=!1,Le.add(n),n})(),Xl=0,y1=1,v1=1,x1=(n,e)=>{Xl=n,y1=n,v1=e};function sL(n){Xl=Math.max(0,Xl-n),$i.uniforms.glitch.value=Xl>0?v1*Math.min(1,Xl/y1*1.6):0}var rL=new Lt(1,1),Ku=[];function oL(n,e){for(;Ku.length<=n;){let l=new Pe,c=new Ne(rL,new je({transparent:!0,depthWrite:!1,blending:hs}));c.rotation.x=-Math.PI/2,c.renderOrder=3,l.add(c),l.userData.m=c,l.position.y=.07,Le.add(l),Ku.push(l)}let t=Ku[n],i=t.userData.m,s=R.campaign,r=e.realm===g.realm,o=e.age>s.sweepDelay;t.visible=!0,t.position.set(e.ox,.07,e.oz),t.rotation.y=-$u(e),i.scale.set(s.sweepLen*2,o?s.sweepHalf*2:.18,1),i.material.color.copy(Rf(e.realm));let a=o?Math.max(0,1-(e.age-s.sweepDelay-s.sweepLife+.5)/.5):.4+.6*Math.abs(Math.sin(e.age*14));i.material.opacity=(o?.85:.7)*(r?1:.25)*Math.min(1,a)}var b1=(n=0)=>{for(let e=n;e<Ku.length;e++)Ku[e].visible=!1},Wl=Cf(.06);function aL(n,e){let t=R.campaign.ring.tell,i=R.campaign.strike.end,s=R.campaign.strike.r,r=n.material.uniforms,o=e.realm===g.realm;if(n.visible=!0,r.color.value.copy(Rf(e.realm)),e.kind==="ring"){let a=Math.max(4,(e.r+1)*2.2);n.scale.set(a,a,1),n.position.set(e.ox,.06,e.oz),r.size.value=a,e.age<t?(r.r.value=1.2+e.age/t*.6,r.w.value=.15,r.fill.value=0,r.alpha.value=(.4+.6*Math.abs(Math.sin(e.age*12)))*(o?1:.3)):(r.r.value=Math.max(.3,e.r),r.w.value=.8,r.fill.value=0,r.alpha.value=(o?.9:.25)*Math.max(0,1-(e.age-t)/3.2))}else n.scale.set(4.2,4.2,1),n.position.set(e.x,.06,e.z),r.size.value=4.2,r.r.value=s,r.w.value=e.age>=t&&e.age<=i?s*2:.12,r.fill.value=Math.min(1,e.age/t),r.alpha.value=(o?.9:.3)*(e.age>i?Math.max(0,1-(e.age-i)/.15):1)}function lL(n,e,t,i){let s=n.material.uniforms,r=e.mode==="charge"?1-Math.max(0,e.modeT)/R.campaign.bossCharge:1;n.visible=!0,n.scale.set(4.2,4.2,1),n.position.set(t[0],.06,t[1]),s.size.value=4.2,s.color.value.copy(Rf(e.realm)),s.r.value=1.7,s.w.value=.14,s.fill.value=r,s.alpha.value=.55+.45*Math.abs(Math.sin(i*14))}var nn={flash:0,dying:0,realm:-1,mode:"",tell:0},a_=0;Vt("level_started",()=>{nn={flash:0,dying:0,realm:-1,mode:"",tell:0},a_=0;for(let e of _l())e.root.visible=!1;Xl=0,da.visible=!1;let n=Xr();n&&(n.root.visible=!0,n.root.scale.setScalar(1),n.root.position.set(0,0,0),n.root.rotation.y=0,n.vel.set(0,0),n.setAnim(null))});Vt("boss_hit",()=>{nn.flash=1;let n=Xr();n&&N.boss?.mode!=="rage"&&N.boss?.hp>0&&n.setAnim("stagger"),Sn(null,0,3,0,{n:24,color:15720703})});Vt("boss_move",n=>{let e=N.boss;e&&(n.mode==="flyout"?me.toll():n.mode==="away"?(x1(.8,.8),me.crack(),me.pulse()):n.mode==="portal"?me.zap():n.mode==="emerge"&&(x1(.35,.5),me.toll()),n.mode==="perch"?(Sn(null,e.pos.x,.6,e.pos.y,{n:28,color:e.realm?8250367:16758875}),mu()):n.mode==="run"&&Sn(null,e.pos.x,.8,e.pos.y,{n:18,color:9071320}))});Vt("boss_phase",()=>{me.toll();let n=N.boss;n&&Sn(null,n.pos.x,1.6,n.pos.y,{n:50,color:15720703})});Vt("boss_flip",n=>{if(n.tell)nn.tell=.8,me.zap();else{let e=N.boss;e&&Sn(null,e.pos.x,2.2,e.pos.y,{n:30,color:e.realm?8250367:16758875})}});Vt("decoy_popped",n=>{Sn(null,n.x,1.2,n.z,{n:26,color:9071320}),me.crack()});Vt("boss_defeated",()=>{nn.dying=1e-4,Sn(null,0,2.5,0,{n:60,color:8250367})});var _1=new L;function cL(n,e){let t=R.campaign;if(n.root.position.set(e.pos.x,0,e.pos.y),n.root.scale.setScalar(1),n.root.rotation.y=0,n.root.visible=!0,n.vel.copy(e.vel),e.mode==="flyout"){let i=1-Math.max(0,e.modeT)/t.bossFlyout,s=i*i,r=Mn.position.distanceTo(n.root.position);_1.copy(Mn.position).sub(n.root.position).normalize(),n.root.position.addScaledVector(_1,r*1.2*s),n.root.position.y+=1.5*i,n.root.scale.setScalar(1+2.6*s),n.root.rotation.y=i*6}else if(e.mode==="away"||e.mode==="portal")n.root.visible=!1;else if(e.mode==="emerge"){let i=1-Math.max(0,e.modeT)/t.bossEmerge,s=i*i*(3-2*i);n.root.position.y=-3.4*(1-s),n.root.scale.setScalar(.7+.3*s),n.root.rotation.y=(1-s)*6}}function uL(n,e){if(!n||n.mode!=="portal"&&n.mode!=="emerge"){da.visible=!1;return}let t=R.campaign,i=n.mode==="portal"?1-Math.max(0,n.modeT)/t.bossPortal:Math.min(1,Math.max(0,n.modeT)/.3);da.visible=!0,da.position.set(n.pos.x,.05,n.pos.y);let s=4.6*(.2+.8*i);da.scale.set(s,s,1),da.material.uniforms.t.value=e,da.material.uniforms.open.value=i}function hL(n,e){if(!e||e.mode===nn.mode)return;let t=nn.mode;nn.mode=e.mode,e.mode==="charge"?n.setAnim("coil"):e.mode==="run"?n.setAnim("sprint"):e.mode==="perch"||e.mode==="return"&&t==="emerge"?n.setAnim("toll"):e.mode==="rage"?n.setAnim("rage"):(n.animName==="sprint"||n.animName==="coil")&&n.setAnim(null)}function dL(){Wl.hideFrom(0),b1(),o_(0);for(let n of _l())n.root.visible=!1}function M1(n,e,t){sL(e);let i=Xr(),s=N.boss;if(!i||t?.kind!=="boss"){dL();return}if(s&&s.realm!==nn.realm&&(i.setRealm(s.realm),nn.realm=s.realm),nn.flash>0){nn.flash=Math.max(0,nn.flash-e*3),i.rig.scale.setScalar(1.1*(1+nn.flash*.12));for(let l of i.glows)l.emissiveIntensity=1+nn.flash*3}else i.rig.scale.setScalar(1.1);if(s&&!(nn.dying>0)&&cL(i,s),uL(s,n),hL(i,s),i.stepAnim(e),nn.tell>0){nn.tell-=e;for(let l of i.glows)l.emissiveIntensity=1.2+2.5*Math.abs(Math.sin(n*24))}if(_l().forEach((l,c)=>{let u=s&&nn.dying<=0?s.decoys.filter(h=>!h.hit)[c]:null;l.root.visible=!!u,u&&(l.root.position.set(u.pos.x,0,u.pos.y),l.realm!==s.realm&&l.setRealm(s.realm))}),nn.dying>0){nn.dying+=e/1.4;let l=Math.min(1,nn.dying);i.root.scale.setScalar(1-l*.6),i.root.position.y=-l*1.5,i.root.rotation.y=l*4,l>=1&&(i.root.visible=!1)}g1(N.gears);let r=N.attacks;r.length>a_&&r.some(l=>l.kind==="ring"&&l.age<.1)&&mu(),a_=r.length;let o=0;r.forEach((l,c)=>{if(l.kind==="sweep"){Wl.list[c]&&(Wl.list[c].visible=!1),oL(o++,l);return}aL(Wl.get(c),l)});let a=s&&(s.mode==="charge"||s.mode==="run")?s.target:null;a&&lL(Wl.get(r.length),s,a,n),Wl.hideFrom(r.length+(a?1:0)),b1(o)}var pL=()=>Gn.find(n=>n.id===F.def.stageId),S1=0;function w1(n){iM(n);let e=Math.min(.1,Math.max(0,n-S1));S1=n;let t=N.on?N.level:null;vS(n,t);let i=N.on?N.level:F.on?pL():null;bS(n,e,i),MS(n,i),_S(n),M1(n,e,t)}var l_={};wi(l_,{clear:()=>gL,hudLine:()=>_L,init:()=>mL,snapshot:()=>yL,tick:()=>xL});function mL(n){SS({id:n.id,name:n.name,rounds:n.rounds})}function gL(){}function xL(){return null}var _L=n=>ht.level?null:n.name,yL=()=>({});var d_={};wi(d_,{clear:()=>vL,driveWard:()=>zp,hudLine:()=>SL,init:()=>bL,snapshot:()=>h_,tick:()=>ML});var c_=R.campaign.wardWaves,u_=R.campaign.wardWindup;function vL(){N.wards=[]}function bL(){N.wards=cr.map(([n,e],t)=>({id:t,x:n,z:e,hp:R.campaign.wardHp,alive:!0})),N.wave=0,N.spawned=0,N.queued=0,N.wait=0,N.bonusPaid=!1,E1(0)}function E1(n){let e=c_[n];N.wave=n,N.waveN=Math.max(e.size,Math.round(e.n*R.difficulty.count)),N.spawned=0,N.queued=N.waveN,N.queueAt=R.campaign.wardFirst,N.groupLeft=e.size,N.holding=!1}function ML(n){if(!N.wards.some(t=>t.alive))return"lose";if(N.wait>0)return N.wait-=n,N.wait<=0&&E1(N.wave+1),null;if(N.queued>0&&(N.queueAt-=n,N.queueAt<=0)){let t=c_[N.wave],i=new ne(Nt.range(-6,6),Nt.range(-2,5)),s=tn({wisp:!1,realm:N.spawned%2,pos:i});s.ward=!0,s.wardSpeed=t.speed*R.difficulty.wardSpeed,s.dps=t.dps*R.difficulty.wardDps,s.atk=u_,N.spawned+=1,N.queued-=1,N.groupLeft-=1,N.queueAt=N.groupLeft>0?t.intra:t.gap,N.groupLeft<=0&&(N.groupLeft=t.size)}if(N.spawned>=N.waveN&&N.queued<=0&&we.enemies.length===0){if(N.wave>=c_.length-1){if(!N.bonusPaid){let t=N.wards.filter(i=>i.alive).length;g.score+=t*R.campaign.wardBonus,N.bonusPaid=!0,Re("ward_bonus",{alive:t,score:g.score})}return"clear"}N.holding||(N.wait=R.night.intermission,N.holding=!0)}return null}function zp(n,e){let t=N.wards.filter(o=>o.alive);if(!t.length)return;t.sort((o,a)=>(o.x-n.pos.x)**2+(o.z-n.pos.y)**2-((a.x-n.pos.x)**2+(a.z-n.pos.y)**2)||o.id-a.id);let i=t[0],s=new ne(i.x-n.pos.x,i.z-n.pos.y),r=s.length()||1;if(n.pos.addScaledVector(s.multiplyScalar(1/r),n.wardSpeed*e),r>=R.campaign.wardAttack){n.atk=u_;return}n.atk=Math.max(0,(n.atk??u_)-e),!(n.atk>0)&&(i.hp=Math.max(0,i.hp-n.dps*e),i.hp<=0&&i.alive&&(i.alive=!1,Re("ward_destroyed",{id:i.id})))}var SL=(n,e)=>`${n.name}  ${e.wards.replace("{n}",N.wards.filter(t=>t.alive).length)}`,h_=()=>({wards:N.wards.map(n=>n.hp)});var p_={};wi(p_,{clear:()=>wL,hudLine:()=>AL,init:()=>EL,onBanish:()=>Gp,onDamaged:()=>Vp,snapshot:()=>f_,speedBonus:()=>Hp,tick:()=>TL});var T1=()=>({carried:0,banked:0,orbs:[],lock:0});function A1(n,e){let t=wt.soul_orb?wt.soul_orb.clone(!0):new Ne(new Co(.18,8,6),new je({color:12165608}));return t.position.set(n,.1,e),t.userData.soul=!0,Le.add(t),t}function wL(){for(let n of N.souls.orbs)Le.remove(n.node);N.souls=T1()}function EL(){N.souls={...T1(),next:R.campaign.soulSpawn.first};for(let[n,e]of[[-3.6,2.4],[3.6,2.4],[0,-4.2]])tn({wisp:!1,realm:1,pos:new ne(n,e)});for(let n=0;n<6;n++){let e=n/6*Math.PI*2+.5;tn({wisp:!1,realm:n%2,pos:new ne(Math.cos(e)*8.2,Math.sin(e)*6.2)})}}var Hp=()=>N.level?.kind==="souls"?R.campaign.soulSpeed*Math.min(N.souls.carried,R.campaign.soulSpeedCap):0;function Gp(n){ri()?.kind!=="souls"||g.hp<=0||N.souls.orbs.push({x:n.pos.x,z:n.pos.y,node:A1(n.pos.x,n.pos.y),id:n.id})}function Vp(){let n=N.souls;if(ri()?.kind!=="souls"||n.carried<=0)return;let e=n.carried;n.carried=0,n.lock=R.campaign.soulScatterLock;for(let t=0;t<e;t++){let i=t/e*Math.PI*2,s=Je.clamp(g.pos.x+Math.cos(i)*1.4,-R.arena.x+1,R.arena.x-1),r=Je.clamp(g.pos.y+Math.sin(i)*1.4,-R.arena.z+1,R.arena.z-1);n.orbs.push({x:s,z:r,node:A1(s,r),id:`s${t}`})}}function TL(n){let e=N.souls;if(e.lock=Math.max(0,e.lock-n),se.magnet>0&&e.lock<=0)for(let t of e.orbs){let i=g.pos.x-t.x,s=g.pos.y-t.z,r=Math.hypot(i,s);if(r>.01){let o=Math.min(r,R.items.magnet.speed*n)/r;t.x+=i*o,t.z+=s*o,t.node.position.set(t.x,.1,t.z)}}if(e.lock<=0)for(let t of[...e.orbs])Math.hypot(t.x-g.pos.x,t.z-g.pos.y)<=R.campaign.soulPickup&&(e.carried+=1,Le.remove(t.node),e.orbs=e.orbs.filter(i=>i!==t));if(e.carried>0&&Math.hypot(g.pos.x,g.pos.y)<=R.campaign.shrineRadius&&(g.score+=e.carried*R.campaign.soulScore,e.banked+=e.carried,e.carried=0,Re("souls_banked",{banked:e.banked})),e.banked>=R.campaign.soulGoal)return"clear";if(e.next-=n,e.next<=0&&we.enemies.length<R.campaign.soulCap){let t=Nt.int(4),i=new ne(Nt.range(-1,1)*8,Nt.range(-1,1)*6);t===0?i.x=-8:t===1?i.x=8:t===2?i.y=-6:i.y=6;let s=R.campaign.soulSpawn,r=N.t>s.pairsAfter?2:1;for(let o=0;o<r&&we.enemies.length<R.campaign.soulCap;o++)tn({wisp:!1,kind:N.t>s.mothsAfter&&Nt.chance(s.mothChance)?"moth":void 0,pos:i.clone()});e.next=Math.max(s.gapMin,s.gap-N.t*s.gapDrop)/R.difficulty.count}return null}var AL=(n,e)=>`${n.name}  ${e.souls.replace("{have}",N.souls.banked).replace("{need}",R.campaign.soulGoal)}`,f_=()=>({souls:{carried:N.souls.carried,banked:N.souls.banked,orbs:N.souls.orbs.length}});var C1={rounds:l_,wards:d_,souls:p_,boss:r_},m_=n=>C1[n.kind],I1=[{id:"watch",name:()=>ce.campaign.watch,desc:()=>ce.campaign.watchDesc},{id:"key",name:()=>ce.campaign.key,desc:()=>ce.campaign.keyDesc},{id:"flowers",name:()=>ce.campaign.flowers,desc:()=>ce.campaign.flowersDesc}],P1=()=>(N.relics.includes("watch")?R.campaign.relicWatch:1)*(se.swift>0?R.items.swift.cd:1)*op(),g_=()=>(N.relics.includes("key")?R.campaign.relicKey:1)*(se.swift>0?R.items.swift.dist:1)*ap(),L1=()=>{let n=ri()?.exit;return!n||N.phase!=="exit"?!1:Math.hypot(g.pos.x-n[0],g.pos.y-n[1])<=R.campaign.exitRadius};function N1(){[...we.enemies].forEach(Zn);for(let n of we.projectiles)Le.remove(n.node);we.projectiles=[];for(let n of Object.values(C1))n.clear()}function Wp(n=!0){let e=ri();N.level=e,N.phase="play",N.armed=!1,N.t=0,N.pending=null,N.holding=!1,$o(e),N1(),Dl(),g.realm=0,g.combo=0,g.comboTimer=0,g.dashCd=0,g.dashRemaining=0,g.invuln=0,g.dashHit.clear(),g.pos.set(e.start[0],e.start[1]),g.facing.set(e.facing[0],e.facing[1]),g.state!=="tutorial"&&(g.state="playing"),fp(),m_(e).init(e),n&&(N.entry={index:N.index,hp:g.hp,score:g.score,relics:[...N.relics],banished:g.banished,elapsed:g.elapsed,loot:WM()}),ur(e.id),e.id==="hollow_grounds"&&me.warm("boss"),Op("after:"+e.id),Re("level_started",{id:e.id,index:N.index+1})}function D1(n=0){N.on=!0,N.index=n,N.relics=[],g.hp=R.player.maxHp,g.score=0,g.banished=0,Wp(!0),n||br("intro")}function Zu(){if(!N.on||!N.entry)return!1;let n=N.entry;return N.index=n.index,N.relics=[...n.relics],g.hp=n.hp,g.score=n.score,g.banished=n.banished,g.elapsed=n.elapsed??0,Wp(!1),XM(n.loot),N.entry=n,!0}function O1(){N.on=!1,N.level=null,N.phase="play",N.pending=null,N.relics=[],$o(null),N1(),ur("old_churchyard")}var k1=n=>{let e=+n;return Number.isInteger(e)&&e>=1&&e<=Gn.length?e-1:Gn.findIndex(t=>t.id===n)};function U1(n){let e=Gn.findIndex(t=>t.id===n);return e<0?!1:(N.on=!0,N.index=e,g.mode="night",Wp(!0),!0)}function F1(){if(Re("level_completed",{id:ri().id}),N.index>=Gn.length-1)return"win";let n=ri().id;return N.index+=1,Wp(!0),br("after:"+n),null}var R1=()=>ri()?.relic?(B1(),null):F1();function B1(){N.phase="relic",g.state="relic";let n=I1.filter(t=>t.id==="flowers"||!N.relics.includes(t.id)),e=ce.campaign;Kt(`
    <div class="kit-panel res-panel" role="dialog" aria-label="${e.relicTitle}">
      <div class="kit-head"><span class="kit-divider"></span><h2>${e.relicTitle}</h2><span class="kit-divider"></span></div>
      <div class="res-actions">
        ${n.map(t=>`<button type="button" class="kit-btn" data-relic="${t.id}">${t.name()}<br><span class="tiny">${t.desc()}</span></button>`).join("")}
      </div>
    </div>`,{interactive:!0,cls:"results"}),document.querySelectorAll("[data-relic]").forEach(t=>t.addEventListener("click",()=>ju(t.dataset.relic))),Re("relic_offered",{options:n.map(t=>t.id)}),Cs()}function ju(n){return N.phase!=="relic"||n!=="flowers"&&N.relics.includes(n)||!I1.some(e=>e.id===n)?!1:(n==="flowers"?hx()||(g.hp=Math.min(R.player.maxHp,g.hp+1)):N.relics.push(n),Re("relic_selected",{id:n,hp:g.hp}),N.phase="exit",g.state="playing",Kt(null),N.armed=!L1(),Re("exit_unlocked",{level:ri().id}),Cs(),!0)}function z1(n){if(g.state!=="relic")return!1;let e=[...document.querySelectorAll("[data-relic]")],t=n==="Digit1"?0:n==="Digit2"?1:n==="Digit3"?2:-1;if(t>=0&&e[t])return ju(e[t].dataset.relic);if(n==="Enter"||n==="Space"){let i=e[0];if(i)return ju(i.dataset.relic)}return!1}var H1=()=>N.on?N.level:rM();function ql(){let n=H1();return!!(n&&(n.portals||n.portalsNS||n.walls||n.solids))}var G1=()=>{let n=H1();return!!(n&&(n.walls||n.solids))};function V1(n){if(!N.on||g.mode!=="night"||N.phase==="relic")return null;if(N.t+=n,N.pending==="clear")return N.pending=null,R1();if(N.phase==="exit"){if(!L1())N.armed=!0;else if(N.armed)return F1();return null}let e=ri();if(!e)return null;let t=m_(e).tick(n);return t==="clear"?R1():t==="hurt"||t==="lose"?t:null}function W1(){let n=ri();return!N.on||!n?.relic?"win":(B1(),null)}OS(RL);function RL(){if(!N.on||g.mode!=="night")return null;let n=ri();return n?N.phase==="exit"?ce.campaign.exitHint:m_(n).hudLine(n,ce.campaign):null}function X1(){return{on:N.on,index:N.index,phase:N.phase,relics:[...N.relics],level:ri()?.id||null,hp:g.hp,score:g.score,...f_(),...s_(),...h_()}}var $1=n=>n==="night"?xu()===Pf?"gs_best_night":`gs_best_night_t${xu()}`:"gs_best";function Ju(n){try{return+localStorage.getItem($1(n))||0}catch{return 0}}function Xp(n,e){try{localStorage.setItem($1(n),String(e))}catch{}}function Y1(){try{let n=localStorage.getItem("gs_mode");return n==="endless"?"overtime":n}catch{return null}}function K1(n){try{localStorage.setItem("gs_mode",n)}catch{}}var q1=1;function qp(){try{let n=+localStorage.getItem("gs_tier");return n>=1&&n<=5?n:q1}catch{return q1}}function $p(n){try{localStorage.setItem("gs_tier",String(n))}catch{}}var fa=0,oo={again:()=>{},modes:()=>{}},Yp=(n,e,t)=>`
  <div class="kit-tile res-stat">
    <span class="${n}"></span>
    <span class="res-label">${e}</span>
    <b class="res-value${String(t).length>=6?" long":""}">${t}</b>
  </div>`;function CL(){let n=ce.modeSelect.modes[g.mode==="night"?"night":"overtime"].name,e=g.mode==="night"&&ht.level?` - ${Rt(ce.rounds.label,{n:ht.round+1,total:aa()})}`:"";return`<span class="kit-tab res-mode">${n}${e}</span>`}function j1({won:n,flavor:e,newBest:t,again:i,modes:s}){oo={again:i,modes:s},fa=0;let r=n?ce.win:ce.lose,o=ce.results,a=ce.modeSelect,l=t?`<span class="kit-tab on res-flag">${ce.results.newBest}</span>`:"";Kt(`
    <div class="kit-panel res-panel${n?" hl":""}" role="dialog" aria-label="${r.title}">
      <div class="kit-head"><span class="kit-divider"></span><h2 class="res-title${n?"":" bad"}">${r.title}</h2><span class="kit-divider"></span></div>
      <div class="res-chips">${CL()}${l}</div>
      <p class="res-flavor">${e}</p>
      <div class="res-stats">
        ${Yp("ui-icon_chart",o.score,g.score)}
        ${Yp("spr-icon_ghost",o.souls,g.banished)}
        ${Yp("ui-icon_lightning",o.chain,`x${g.maxCombo}`)}
        ${Yp("ui-icon_trophy",o.best,g.best)}
      </div>
      <div class="res-actions">
        <button type="button" class="kit-btn" data-res="again"><span class="kb"><span class="spr-key_enter"></span></span>${r.againSuffix}</button>
        <button type="button" class="kit-btn" data-res="modes"><span class="kb"><span class="spr-key_esc"></span></span>${a.change}</button>
      </div>
    </div>`,{interactive:!0,cls:"results"}),Z1()}function Z1(){document.querySelectorAll("[data-res]").forEach((n,e)=>{n.addEventListener("pointerenter",t=>{t.pointerType==="mouse"&&(fa=e,x_())}),n.addEventListener("click",()=>n.dataset.res==="again"?oo.again():oo.modes())}),x_(),Q1()}function J1(n,e){oo=e,fa=0,Kt(n,{interactive:!0,cls:"results"}),Z1()}function Q1(){let n=document.querySelector(".res-panel");n&&(n.classList.remove("compact"),n.getBoundingClientRect().height>window.innerHeight-8&&n.classList.add("compact"))}window.addEventListener("resize",Q1);function x_(){document.querySelectorAll("[data-res]").forEach((n,e)=>n.classList.toggle("on",e===fa))}function ew(n){return n==="ArrowLeft"||n==="ArrowRight"||n==="KeyA"||n==="KeyD"||n==="Tab"?(fa=1-fa,x_(),!0):n==="Enter"||n==="Space"?((fa===0?oo.again:oo.modes)(),!0):n==="KeyR"?(oo.again(),!0):n==="Escape"?(oo.modes(),!0):!1}var IL=900*1e3,PL=600*1e3,tw=25,Kp=()=>Date.now(),ao=(n,e)=>{try{let t=localStorage.getItem(n);return t?JSON.parse(t):e}catch{return e}},$l=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},jp=(n,e,t=!1)=>Object.assign(new Error(e),{code:n,retryable:t}),Yl=n=>`${n.id}:${n.version}:${n.date}`,LL=n=>Date.parse(`${n}T00:00:00Z`)+864e5,Kl={kind:"local",async getDaily(n=Rs()){let e=to(n);return{definition:e,date:n,version:e.version,hash:e.hash,seed:e.seed,open:!0,serverTime:Kp(),local:!0}},async startRun(n,e){if(!n||n.version!==1)throw jp("VERSION_MISMATCH","This challenge version is no longer playable");let t=`gs_ot:req:${e}`,i=e?ao(t,null):null;if(i)return i;let s=Kp(),r=Math.min(s+IL,LL(n.date||Rs())+PL),o=`r${s.toString(36)}${eo(`${n.hash}:${e}:${s}`).toString(36)}`,a={runId:o,definition:n,startedAt:s,expiresAt:r,status:"started"};return $l(`gs_ot:run:${o}`,a),e&&$l(t,a),a},async submitRun(n,e,t){let i=ao(`gs_ot:run:${n}`,null);if(!i)throw jp("INVALID_INPUT","Unknown run");if(i.submitted)return i.submitted;if(Kp()>i.expiresAt)throw i.status="expired",$l(`gs_ot:run:${n}`,i),jp("RUN_EXPIRED","This run expired before it was submitted");if(!t||!Array.isArray(t.tuple)||!Number.isFinite(t.ticks))throw jp("INVALID_INPUT","Malformed result");let s=i.definition,r=Yl(s),o={id:n,result:{done:!!t.done,ticks:t.ticks,tuple:t.tuple.map(Math.round)},at:Kp(),verification:"local",logLen:e?.length??0},a=ao(`gs_ot:board:${r}`,[]);a.push(o);let l=Au(a).slice(0,50).map(({rank:f,...x})=>x);$l(`gs_ot:board:${r}`,l);let c=ao(`gs_ot:best:${r}`,null),u=!c||Sx(o.result,c.result);u&&$l(`gs_ot:best:${r}`,o);let h=Au(l).find(f=>f.id===n),d={status:"local",verified:!1,runId:n,tuple:o.result.tuple,personalBest:(u?o:c).result,newBest:u,rank:h?.rank??null,of:l.length};return i.status="submitted",i.submitted=d,$l(`gs_ot:run:${n}`,i),d},async getLeaderboard(n,e=0,t=tw){let i=Au(ao(`gs_ot:board:${Yl(n)}`,[])),s=i.slice(e,e+Math.min(t,tw)),r=ao(`gs_ot:best:${Yl(n)}`,null);return{rows:s,next:e+s.length<i.length?e+s.length:null,viewerBest:r,total:i.length}},async getPersonalBest(n){return ao(`gs_ot:best:${Yl(n)}`,null)},async getRunStatus(n){let e=ao(`gs_ot:run:${n}`,null);return e?{status:e.status}:{status:"unknown"}}};var sn=()=>ce.ot,y_=n=>sn().challenges[n],Ps=0,Zp=Rs(),Jp=null,eh="brief";var NL=n=>ce.levels[n.stageId],lo=()=>document.getElementById("overlay"),nw=(n,e,t)=>e==="wardMilli"?String(Math.round(t/1e3)):e==="weighted"?(t/4).toFixed(2).replace(/\.?0+$/,""):String(t);function Qu(n,e){return oa(Jn[n],{seed:Eu(Zp),date:Zp,practice:e})}function v_(n=null){no(),Zp=Rs(),Jp=to(Zp).id,Ps=n??Jn.indexOf(Jp),eh="brief",g.state="brief",me.theme(!0),Qp()}function Qp(){let n=Jn[Ps],e=y_(n),t=n===Jp,i=Qu(Ps,!1),s=sw(i);ur(i.stageId),Kt(`
    <div class="kit-panel res-panel ot-brief${t?" hl":""}" role="dialog" aria-label="${e.name}">
      <div class="kit-head"><span class="kit-divider"></span><h2 class="res-title">${e.name}</h2><span class="kit-divider"></span></div>
      <div class="res-chips"><span class="kit-tab ${t?"on":""} res-mode">${t?sn().today:sn().archiveTag}</span><span class="kit-tab res-mode">${NL(i)}</span><span class="kit-tab res-mode">${Rt(sn().rounds,{s:Math.round(i.roundTicks/60)})}</span></div>
      <p class="res-flavor ot-obj">${e.objective}</p>
      <p class="res-flavor ot-rule">${e.rule}</p>
      <div class="res-stats"><div class="kit-tile res-stat ot-best"><span class="ui-icon_trophy"></span><span class="res-label">${sn().best}</span><b class="res-value${s.length>=6?" long":""}">${s}</b></div>
        <div class="kit-tile res-stat"><span class="ui-icon_hourglass"></span><span class="res-label">${Jn.indexOf(n)+1}/${Jn.length}</span><b class="res-value">${t?"":"-"}</b></div></div>
      ${t?"":`<p class="tiny ot-note">${sn().notToday}</p>`}
      <div class="res-actions">
        ${t?`<button type="button" class="kit-btn" data-ot="play"><span class="kb"><span class="spr-key_enter"></span></span>${sn().play}</button>`:""}
        <button type="button" class="kit-btn${t?" ghost":""}" data-ot="${t?"practice":"play"}">${sn().practice}</button>
        <button type="button" class="kit-btn ghost" data-ot="board">${sn().board}</button>
        <button type="button" class="kit-btn ghost" data-ot="prev" aria-label="Previous"><span class="ui-arrow_l"></span></button>
        <button type="button" class="kit-btn ghost" data-ot="next" aria-label="Next"><span class="ui-arrow_r"></span></button>
        <button type="button" class="kit-btn ghost" data-ot="back"><span class="kb"><span class="spr-key_esc"></span></span>${sn().back}</button>
      </div>
    </div>`,{interactive:!0,cls:"results"}),lo().querySelectorAll("[data-ot]").forEach(r=>r.addEventListener("click",()=>pa(r.dataset.ot))),rw()}function iw(){try{return sw(to(Rs()))}catch{return"-"}}function sw(n){try{let e=JSON.parse(localStorage.getItem(`gs_ot:best:${Yl(n)}`)||"null");return e?ip(n.scorePolicy,e.result):sn().noBest}catch{return"-"}}function rw(){let n=lo()?.querySelector(".res-panel");n&&(n.classList.remove("compact"),n.getBoundingClientRect().height>window.innerHeight-8&&n.classList.add("compact"))}window.addEventListener("resize",rw);function pa(n){if(n==="play")return Ps!==Jn.indexOf(Jp)?__(Qu(Ps,!0),!1):aw(Qu(Ps,!1));if(n==="practice")return __(Qu(Ps,!0),!1);if(n==="board")return DL();if(n==="prev"||n==="next")return Ps=(Ps+(n==="next"?1:Jn.length-1))%Jn.length,me.blip(n==="next"),Qp();if(n==="back")return Ls()}function ow(n){if(eh==="board"){(n==="Escape"||n==="Enter"||n==="Space"||n==="KeyB")&&(Qp(),eh="brief");return}if(n==="Enter"||n==="Space")return pa("play");if(n==="KeyP")return pa("practice");if(n==="KeyB"||n==="KeyL")return pa("board");if(n==="ArrowLeft"||n==="KeyA")return pa("prev");if(n==="ArrowRight"||n==="KeyD")return pa("next");if(n==="Escape"||n==="Backspace")return pa("back")}function __(n,e){F.ranked=e,F.runId=null,F.pendingRun=null,Ln({mode:"overtime",def:n})}async function aw(n){try{let e=await Kl.startRun(n,`${n.hash}:${Date.now()}:${Math.random().toString(36).slice(2)}`);F.ranked=!0,F.runId=e.runId,Ln({mode:"overtime",def:e.definition})}catch(e){io(`${e.message}`,3)}}gi.restart=()=>F.ranked&&F.def?aw(F.def):__(F.def,!1);gi.toast=(n,e)=>{n==="round"?io(e===0?sn().round.first:sn().round.more[e-1],2.2):n==="break"&&io(Rt("{t}",{t:sn().round.more[e-1]||""}),2.5)};async function DL(){eh="board";let n=Qu(Ps,!1),e=sn().board,i=(await Kl.getLeaderboard(n,0,8)).rows.map(s=>`<div class="kit-tile ot-row"><b>${s.rank}</b><span class="res-label">${e.you}</span><span class="res-value">${ip(n.scorePolicy,s.result)}</span><span class="tiny">${s.result.done?e.completed:e.failed}</span></div>`).join("");Kt(`
    <div class="kit-panel res-panel compact ot-board" role="dialog" aria-label="${e.title}">
      <div class="kit-head"><span class="kit-divider"></span><h2>${e.title}</h2><span class="kit-divider"></span></div>
      <p class="tiny ot-note">${y_(n.id).name} | ${sn().results.unverified}</p>
      <div class="ot-rows">${i||`<p class="res-flavor">${e.empty}</p>`}</div>
      <div class="res-actions"><button type="button" class="kit-btn" data-ot="close"><span class="kb"><span class="spr-key_esc"></span></span>${sn().back}</button></div>
    </div>`,{interactive:!0,cls:"results"}),lo().querySelector('[data-ot="close"]').addEventListener("click",()=>{eh="brief",Qp()})}var OL=(n,e,t)=>`<div class="kit-tile res-stat"><span class="${n}"></span><span class="res-label">${e}</span><b class="res-value${String(t).length>=6?" long":""}">${t}</b></div>`;gi.results=n=>{let e=sn().results,t=sn().metric,i=F.def,s=i.scorePolicy,r=Object.keys(t),o=["score","bestChain","kills","hp","unusedDashes","wardMilli","weighted","banked"],a=kL(s),l=a.slice(0,3).map((h,d)=>OL(["ui-icon_chart","ui-icon_lightning","spr-icon_ghost"][d],t[h],nw(s,h,n.tuple[d]))).join(""),c=n.rounds.map(h=>`<span class="tiny">${Rt(ce.ot.hud.round,{n:h.round,total:3})}  ${nw(s,a[0],np(s,h)[0])}  ${t.hp} ${h.hp}${h.partial?"  X":""}</span>`).join(""),u=F.ranked&&!i.practice;J1(`
    <div class="kit-panel res-panel ot-results${n.done?" hl":""}" role="dialog" aria-label="${n.done?e.complete:e.failed}">
      <div class="kit-head"><span class="kit-divider"></span><h2 class="res-title${n.done?"":" bad"}">${n.done?e.complete:e.failed}</h2><span class="kit-divider"></span></div>
      <div class="res-chips"><span class="kit-tab res-mode">${y_(i.id).name}</span><span class="kit-tab res-mode ot-status">${u?e.saving:e.practiceNote}</span></div>
      ${n.done?"":`<p class="res-flavor">${n.reason==="wards"?e.wards:e.death}</p>`}
      <div class="res-stats">${l}<div class="kit-tile res-stat ot-rank"><span class="ui-icon_trophy"></span><span class="res-label">${e.best}</span><b class="res-value">-</b></div></div>
      <div class="ot-rounds">${c}</div>
      <div class="res-actions">
        <button type="button" class="kit-btn" data-res="again"><span class="kb"><span class="spr-key_enter"></span></span>${sn().retry}</button>
        <button type="button" class="kit-btn" data-res="modes"><span class="kb"><span class="spr-key_esc"></span></span>${sn().brief}</button>
      </div>
    </div>`,{again:()=>gi.restart(),modes:()=>v_(Jn.indexOf(i.id))}),u&&F.runId&&Kl.submitRun(F.runId,F.log,n).then(h=>{let d=lo()?.querySelector(".ot-status"),f=lo()?.querySelector(".ot-rank .res-value");d&&(d.textContent=e.unverified),f&&(f.textContent=h.rank?`#${h.rank}`:"-"),h.newBest&&lo()?.querySelector(".res-panel")&&(lo().querySelector(".ot-rank .res-label").textContent=e.newBest.slice(0,12)),F.submit=h}).catch(h=>{let d=lo()?.querySelector(".ot-status");d&&(d.textContent=h.code==="RUN_EXPIRED"?"EXPIRED":"RETRY LATER")})};var kL=n=>({chain:["score","bestChain","kills"],outrun:["score","kills","hp"],foot:["score","kills","hp"],hunt:["kills","score","hp"],budget:["kills","unusedDashes","score"],wards:["wardMilli","score"],stakes:["weighted","banked","hp"],delivery:["banked","hp","score"]})[n];var ns=[{id:"night",mode:"night",art:"mode_night"},{id:"quick",mode:null,art:"mode_quick",locked:!0},{id:"overtime",mode:"overtime",art:"mode_overtime"}],wn=0,th=-1,co=1,UL=()=>{let n=ce.titleScreen,e=0;return`
    <span class="ui-corner_l ms-corner l"></span><span class="ui-corner_r ms-corner r"></span>
    <span class="spr-logo title-logo" role="img" aria-label="${n.ariaLabel}"></span>
    <div class="kit-head title-rule"><span class="kit-divider"></span><span class="ui-pip"></span><span class="kit-divider"></span></div>
    <p class="flavor">${n.flavor}</p>
    <div class="howto title-chips">
      <span class="kit-tile kb">${n.moveKb}</span><span class="kit-tile kb">${n.crossKb}</span>
      <span class="kit-tile tc">${n.moveTc}</span><span class="kit-tile tc">${n.crossTc}</span>
      <div class="sub">${n.howto}<span class="tc"><br>${n.howtoTouch}</span>${n.howtoEnd?`<br>${n.howtoEnd}`:""}</div>
    </div>
    <button type="button" class="kit-btn on title-start" data-start><span class="title-start-text">${gl(n.startKb,n.startTc,n.startSuffix)}</span></button>
    <p class="tiny"><span class="kb">${n.hints}</span>${e?` | ${Rt(n.best,{n:e})}`:""}</p>`};function sh(){g.state="title",me.theme(!0),Kt(UL(),{interactive:!0,cls:"title"}),rh().querySelector("[data-start]")?.addEventListener("click",()=>{me.unlock(),Ls()})}function FL(n,e){let t=ce.modeSelect.modes[n.id],i={rounds:Wo.rounds.length,best:n.id==="overtime"?iw():"-"},s=t.lines.map(([o,a])=>`<span class="ms-line"><span class="ui-icon_${o}"></span>${Rt(a,i)}</span>`).join(""),r=n.locked?`${n.art}_locked`:n.art;return`<button type="button" class="ms-card${n.locked?" locked":""}" data-i="${e}" role="option" aria-label="${t.name}${n.locked?` (${ce.modeSelect.locked})`:""}">
      <span class="ms-pip t"></span><span class="ms-pip b"></span><span class="ms-pip l"></span><span class="ms-pip r"></span>
      <span class="ui-spark ms-spark a"></span><span class="ui-spark_s ms-spark b"></span>
      <span class="ms-art"><span class="ui-${r}"></span></span>
      <span class="ms-name">${t.name}</span>
      <span class="ms-rule"><span class="ui-${n.locked?"pip_lock":"pip"}"></span></span>
      ${n.locked?`<span class="ms-line ms-locked"><span class="ui-icon_lock"></span>${ce.modeSelect.locked}</span>`:s}
    </button>`}function BL(){let n=ce.modeSelect;return`
    <span class="ui-corner_l ms-corner l"></span><span class="ui-corner_r ms-corner r"></span>
    <div class="ms-head"><span class="ms-divider"></span><h2 class="ms-title">${n.title}</h2><span class="ms-divider"></span></div>
    <div class="ms-cards" role="listbox" aria-label="${n.title}">${ns.map(FL).join("")}</div>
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
      <span class="ms-dots">${ns.map(()=>'<span class="ui-dot_off"></span>').join("")}</span>
      <span class="ms-hint kb"><span class="spr-key_enter"></span> ${n.clockIn}</span>
      <span class="ms-hint tc ms-taphint"></span>
    </div>`}var rh=()=>document.getElementById("overlay");function nh(){let n=rh();if(!n)return;n.querySelectorAll(".ms-card").forEach((o,a)=>{o.classList.toggle("sel",a===wn),o.setAttribute("aria-selected",a===wn?"true":"false")}),n.querySelectorAll(".ms-dots > span").forEach((o,a)=>{o.className=a===wn?"ui-dot_on":"ui-dot_off"});let e=ns[wn],t=ce.modeSelect,i=th===wn&&!e.locked;n.querySelector(".ms-desc").textContent=i&&document.body.classList.contains("touch")?t.tapAgain:t.modes[e.id].desc,n.querySelector(".ms-taphint").textContent=i?t.tapAgain:t.tapCard;let s=n.querySelector(".ms-diff"),r=e.mode==="night";s.classList.toggle("off",!r),s.querySelector(".ms-diff-name").textContent=t.difficulty.tiers[co-1],s.querySelectorAll(".ms-diff-pips > span").forEach((o,a)=>{o.className=a<co?"ui-dot_on":"ui-dot_off"}),lw()}function lw(){let n=rh();if(!n||!n.classList.contains("modesel"))return;let e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hs"))||2,t=window.innerWidth/e,i=window.innerHeight/e;n.classList.toggle("ms-narrow",t<336),n.classList.toggle("ms-short",i<212),n.classList.toggle("ms-tiny",i<206),n.style.setProperty("--bgk",String(Math.max(1,Math.ceil(Math.max(t/480,i/270)))))}window.addEventListener("resize",lw);function Ls(){no(),g.state="select",me.theme(!0);let n=Y1(),e=ns.findIndex(i=>i.mode&&i.mode===(n||"night"));wn=e>=0?e:0,th=-1,co=qp(),Kt(BL(),{interactive:!0,cls:"modesel"});let t=rh();t.querySelectorAll(".ms-card").forEach(i=>{let s=+i.dataset.i;i.addEventListener("pointerenter",r=>{r.pointerType==="mouse"&&wn!==s&&(wn=s,me.blip(),nh())}),i.addEventListener("click",r=>zL(s,r.pointerType||"mouse"))}),t.querySelectorAll(".ms-arrow").forEach(i=>i.addEventListener("click",()=>ih(+i.dataset.step))),t.querySelectorAll(".ms-darrow").forEach(i=>i.addEventListener("click",()=>b_(+i.dataset.tier))),nh()}function ih(n){wn=(wn+n+ns.length)%ns.length,th=-1,me.blip(n>0),nh()}function b_(n){if(ns[wn].mode!=="night")return;let e=Math.min(5,Math.max(1,co+n));if(e===co){me.deny();return}co=e,$p(co),me.blip(n>0),nh()}function zL(n,e){if(e==="touch"&&(wn!==n||th!==n)){wn!==n&&me.blip(),wn=n,th=n,nh();return}wn=n,em()}function em(){let n=ns[wn];if(n.locked){me.deny();let e=rh()?.querySelector(`.ms-card[data-i="${wn}"]`);return e&&(e.classList.remove("nope"),e.offsetWidth,e.classList.add("nope")),!1}return K1(n.mode),n.mode==="overtime"?(v_(),!0):(Ss(co),Ln({mode:n.mode}),!0)}var cw=()=>ns[wn];function uw(n){n==="ArrowLeft"||n==="KeyA"?ih(-1):n==="ArrowRight"||n==="KeyD"?ih(1):n==="ArrowUp"||n==="KeyW"?b_(1):n==="ArrowDown"||n==="KeyS"?b_(-1):n==="Enter"||n==="Space"?em():(n==="Escape"||n==="Backspace")&&sh()}var jl=new ne,hw=new ne,M_=new ne,HL=.35;function GL(n,e,t){let i=Math.atan2(e.y,e.x),s=n.hunter;for(let o=0;o<=8;o++){let a=o===0?0:Math.ceil(o/2)*(Math.PI/8)*((o%2?1:-1)*s.side),l=i+a;M_.set(Math.cos(l),Math.sin(l));let c=n.pos.clone().addScaledVector(M_,.9);if(!(Math.abs(c.x)>R.arena.x-.7||Math.abs(c.y)>R.arena.z-.7)&&!Jt(c,n.realm,HL))return M_.clone()}let r=i+Math.PI/2*s.side;return new ne(Math.cos(r),Math.sin(r))}function dw(n,e,t){let i=n.hunter,s=g.pos;jl.copy(s).sub(n.pos);let r=jl.length()||.001;if(i.cool-=e,i.wind>0){if(gu(n.pos,s,n.realm,.15)){i.wind=0,n.charge=0,i.cool=Math.max(i.cool,In.lingerAfterBlock);return}if(i.wind-=e,n.charge=1-Math.max(0,i.wind)/In.windup,i.wind<=0){n.charge=0,i.cool=t.shotInterval;let l=s.clone().sub(n.pos).normalize();ia(n.pos,l,n.realm,n.realm?Ce.lavender:Ce.amber,{speed:t.shotSpeed*R.player.speed,life:In.shotLife,ot:!0}),Re("ot_shot",{id:n.id,realm:n.realm})}return}n.charge=0;let o=0,a=null;if(i.commit=Math.max(0,i.commit-e),r<In.retreatBelow?((i.commit<=0||!i.heading)&&(i.heading=GL(n,jl.clone().multiplyScalar(-1/r),r),i.commit=.35),a=i.heading,o=t.retreat*R.player.speed):r>In.holdBelow?(i.heading=null,a=jl.clone().multiplyScalar(1/r),o=In.approach):i.heading=null,a&&o>0){let l=n.pos.clone();hw.copy(l).addScaledVector(a,o*e),n.pos.copy(Yo(l,hw,n.realm).pos);let c=n.pos.distanceTo(l),u=o*e;i.stuck=c<u*.25?i.stuck+e:Math.max(0,i.stuck-e*2),i.stuck>.3&&(i.stuck=0,i.side=-i.side,i.heading=new ne(-jl.y/r*i.side,jl.x/r*i.side),i.commit=.7)}i.cool<=0&&r<=In.fireRange&&!gu(n.pos,s,n.realm,.15)&&(i.wind=In.windup)}var fw=[{id:"intro",at:0,modes:["night"],mood:"happy",html:()=>ce.tips.intro},{id:"cross",at:2,modes:["night"],when:()=>!g.crossed,html:()=>sr()?ce.tips.crossTc:ce.tips.crossKb},{id:"wisp",at:0,modes:["night"],mood:"curious",when:()=>we.enemies.some(n=>n.wisp&&n.spawn<=0),html:()=>ce.tips.wisp},...["moth","bloom","choir","bell"].map(n=>({id:n,at:0,modes:["night"],mood:"concerned",when:()=>we.enemies.some(e=>e.kind===n&&e.spawn<=0),html:()=>ce.tips[n]}))],pw=fw.map(n=>n.id),tm=null,mw=0;function gw(){for(let n of fw)if(!(g.notes.has(n.id)||n.modes&&!n.modes.includes(g.mode)||g.elapsed<n.at||n.when&&!n.when())){if(g.notes.add(n.id),g.botInput||g.botAim){n.then?.();continue}return tm=n,mw=performance.now(),g.state="tutorial",US(n.html(),n.mood),!0}return!1}function ma(){if(g.state!=="tutorial"||performance.now()-mw<cf)return!1;g.state="playing",la();let n=tm;return tm=null,n?.then?.(),!0}function xw(){tm=null}var Fi="pause",uo=0,_w=!1,nm=!1,w_=()=>{},vw=()=>{},oh=new Map,yw=!1,VL=["pause","bag","howto","controls","settings","credits"];function ho(n){return Math.round(bw(n)*100)}function bw(n){return Math.max(0,Math.min(1,Number(n)||0))}function E_(){return ce.menu.howto?.clips||[]}function T_(){if(!yw){yw=!0;for(let n of E_()){if(!n?.src||oh.has(n.src))continue;oh.set(n.src,"loading");let e=new Image;e.decoding="async",e.onload=()=>{oh.set(n.src,"ready"),nm&&Fi==="howto"&&Zl()},e.onerror=()=>{oh.set(n.src,"error"),nm&&Fi==="howto"&&Zl()},e.src=n.src}}}function WL(n){return oh.get(n)||"loading"}function XL(){let n=ce.menu,e=n.pause?.lead||"";return`
    <div class="menu-actions">
      ${e?`<p class="menu-lead">${e}</p>`:""}
      <button type="button" class="menu-btn kit-btn on" data-action="resume">${n.resume}</button>
      <button type="button" class="menu-btn ghost kit-btn" data-action="restart">${n.restart}</button>
      <p class="tiny menu-hint">${sr()?n.hintTc:n.hintKb}</p>
    </div>`}var Mr=-1,Mw=n=>`${gr()}/${R.items.cap} \xB7 ${ce.items[n].desc||""}`,A_=(n,e)=>`<span class="bag-n">${e+1}</span><span class="bag-txt">${ce.items[n].name}</span><span class="bag-r">${Rt(ce.bag.reach,{m:+dx(n).toFixed(1)})}</span><b class="bag-c">x${se.inv[n]}</b>`;function qL(){let n=ce.bag;se.inv[Tt[Mr]]>0||(Mr=Tt.findIndex(i=>se.inv[i]>0));let e=Tt.map((i,s)=>{let r=se.inv[i],o=ce.items[i];return`<button type="button" class="kit-btn bag-row${s===Mr?" on":""}" data-use="${i}"${r?"":" disabled"} data-desc="${o.desc||""}">
      ${A_(i,s)}</button>`}).join(""),t=Tt[Mr]||Tt[0];return se.preview=Mr>=0?Tt[Mr]:null,`<p class="bag-desc" id="pbagdesc">${Mw(t)}</p><div class="res-actions bag-list">${e}</div><p class="tiny menu-hint">${sr()?n.hintTc:n.hintPause}</p>`}function S_(n){return se.inv[n]>0?(se.preview=null,w_(),ki(n),!0):!1}function Sw(n){let e=/^Digit([1-5])$/.exec(n);if(e)return S_(Tt[+e[1]-1]);if(Fi!=="bag")return!1;let t=Tt.map((i,s)=>se.inv[i]>0?s:-1).filter(i=>i>=0);if(!t.length)return!1;if(n==="ArrowUp"||n==="KeyW"||n==="ArrowDown"||n==="KeyS"){let i=t.indexOf(Mr);return Mr=t[(i+(n==="ArrowUp"||n==="KeyW"?-1:1)+t.length)%t.length],Zl(),!0}return n==="Enter"||n==="Space"?S_(Tt[Mr]):!1}function $L(){let n=ce.menu.howto,e=E_();if(!e.length)return`<p class="menu-lead">${n.lead}</p>`;uo=Math.max(0,Math.min(uo,e.length-1));let t=e[uo],i=sr()&&t.captionTc||t.caption,r=WL(t.src)!=="ready",o=ce.menu.slides||{prev:"Prev",next:"Next",loading:"Loading"};return`
    <div class="menu-slides" aria-label="${n.lead}">
      <figure class="menu-clip kit-tile">
        <div class="menu-clip-media">
          <div class="menu-clip-loading"${r?"":" hidden"}>${o.loading}</div>
          <img src="${t.src}" alt="" width="480" height="270" decoding="async" class="${r?"is-loading":""}" />
        </div>
        <figcaption>${i}</figcaption>
      </figure>
      <div class="menu-slide-nav">
        <button type="button" class="menu-slide-btn kit-tab" data-slide="-1"${uo<=0?" disabled":""}>${o.prev}</button>
        <span class="menu-slide-meta">${uo+1} / ${e.length}</span>
        <button type="button" class="menu-slide-btn kit-tab" data-slide="1"${uo>=e.length-1?" disabled":""}>${o.next}</button>
      </div>
    </div>`}function YL(){return`<ul class="menu-controls">${(sr()?ce.menu.controls.touch:ce.menu.controls.keyboard).map(e=>`
    <li><span class="menu-key">${e.keys}</span><span class="menu-act">${e.action}</span></li>`).join("")}</ul>`}function KL(){let n=me.getVolumes(),e=ce.menu.settings;return`
    <div class="menu-setting">
      <label for="vol-sfx">${e.sfx}</label>
      <div class="menu-slider">
        <input id="vol-sfx" type="range" min="0" max="100" step="5" value="${ho(n.sfx)}" data-vol="sfx" style="--pct:${ho(n.sfx)}%" />
        <span class="menu-vol" data-vol-label="sfx">${ho(n.sfx)}</span>
      </div>
    </div>
    <div class="menu-setting">
      <label for="vol-music">${e.music}</label>
      <div class="menu-slider">
        <input id="vol-music" type="range" min="0" max="100" step="5" value="${ho(n.music)}" data-vol="music" style="--pct:${ho(n.music)}%" />
        <span class="menu-vol" data-vol-label="music">${ho(n.music)}</span>
      </div>
    </div>
    <p class="tiny menu-mute">${e.muteHint}</p>`}function jL(){let n=ce.menu.credits||{lead:"Credits",items:[]},e=(n.items||[]).map(t=>`
    <div class="menu-credit">
      <h3>${t.title}</h3>
      <p>${t.body}</p>
    </div>`).join("");return`
    <p class="menu-lead">${n.lead}</p>
    ${e||'<p class="menu-credit">Thanks for playing.</p>'}`}function ZL(){return Fi==="bag"?qL():Fi==="howto"?$L():Fi==="controls"?YL():Fi==="settings"?KL():Fi==="credits"?jL():XL()}function JL(){let n=ce.menu;return`
    <div class="menu-panel kit-panel" role="dialog" aria-modal="true" aria-label="${n.title}">
      <div class="menu-head kit-head"><span class="kit-divider"></span><h2>${n.title}</h2><span class="kit-divider"></span></div>
      <div class="menu-tabs" role="tablist">
        ${VL.map(e=>`<button type="button" class="menu-tab kit-tab${Fi===e?" on":""}" data-tab="${e}" role="tab" aria-selected="${Fi===e}">${n.tabs[e]}</button>`).join("")}
      </div>
      <div class="menu-pane" role="tabpanel">${ZL()}</div>
    </div>`}function Zl(){Kt(JL(),{interactive:!0})}function ww({resume:n,restart:e}){w_=n,vw=e,Fi="pause",nm=!0,T_(),Zl(),QL()}function Ew(){nm=!1,se.preview=null,Kt(null)}function QL(){if(_w)return;_w=!0;let n=document.getElementById("overlay");n.addEventListener("click",e=>{let t=e.target.closest("[data-tab]");if(t){Fi=t.getAttribute("data-tab"),Zl();return}let i=e.target.closest("[data-slide]");if(i){let a=Number(i.getAttribute("data-slide"))||0,l=Math.max(0,E_().length-1);uo=Math.max(0,Math.min(l,uo+a)),Zl();return}let s=e.target.closest("[data-use]");if(s){S_(s.getAttribute("data-use"));return}let r=e.target.closest("[data-action]");if(!r)return;let o=r.getAttribute("data-action");o==="resume"&&w_(),o==="restart"&&vw()}),n.addEventListener("mouseover",e=>{let t=e.target.closest("[data-use]"),i=document.getElementById("pbagdesc"),s=t?.getAttribute("data-use");s&&i&&(i.textContent=Mw(s)),s&&se.inv[s]>0&&(se.preview=s)}),n.addEventListener("input",e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||!t.dataset.vol)return;let i=bw(Number(t.value)/100);t.dataset.vol==="sfx"&&me.setSfxVolume(i),t.dataset.vol==="music"&&me.setMusicVolume(i),t.style.setProperty("--pct",`${ho(i)}%`);let s=n.querySelector(`[data-vol-label="${t.dataset.vol}"]`);s&&(s.textContent=String(ho(i)))}),n.addEventListener("touchstart",e=>{e.target.closest(".menu-panel")&&e.stopPropagation()},{capture:!0})}var Vn=new ne,Wt=new ne,eN=new ne;xn.walk=(n,e,t)=>ql()?Yo(n,e,t).pos:(e.x=Je.clamp(e.x,-R.arena.x+R.arena.enemyPad,R.arena.x-R.arena.enemyPad),e.y=Je.clamp(e.y,-R.arena.z+R.arena.enemyPad,R.arena.z-R.arena.enemyPad),e);xn.popup=yp;xn.toast=io;xn.canUse=()=>g.mode!=="overtime"||sS();xn.used=n=>{g.mode==="overtime"&&lS(n)};gi.finish=(n,e)=>Ql(n,e);function Aw(n,e){for(let t of[...we.enemies])t.realm===g.realm&&!g.dashHit.has(t)&&im(t.pos,n,e)<R.dash.hitRadius&&(g.dashHit.add(t),t.shield>0?iN(t):Iw(t));if(N.boss&&N.boss.hp>0&&im(N.boss.pos,n,e)<R.campaign.bossRadius&&Fp(),N.boss)for(let t of N.boss.decoys)!t.hit&&im(t.pos,n,e)<R.campaign.bossRadius&&Bp(t)}function tN(n,e,t){let i=n.map(([l,c])=>l.distanceTo(c)),s=i.reduce((l,c)=>l+c,0)||1,r=0,o=e*s,a=t*s;for(let l=0;l<n.length;l++){let c=i[l],u=Math.max(o,r),h=Math.min(a,r+c);if(h>u+1e-6){let[d,f]=n[l],x=c<1e-6?1:c;Aw(d.clone().lerp(f,(u-r)/x),d.clone().lerp(f,(h-r)/x))}r+=c}}var sm=null,Rw=n=>{sm=n};function nN(n){return n?.def?n.def:n?.challenge?oa(n.challenge,{seed:sm??void 0,practice:!!n.practice}):F.def||xS()}function Ln(n){(n?.mode==="night"||n?.mode==="overtime")&&(g.mode=n.mode);let e=g.mode==="overtime"?nN(n):null;g.mode==="night"&&no(),we.enemies.forEach(t=>Le.remove(t.node)),we.projectiles.forEach(t=>Le.remove(t.node)),we.enemies=[],we.projectiles=[],NM(),IM(),jr.tick=0,fp(),g.best=Ju(g.mode),g.seed=Lf(e?e.seed:sm??void 0),sm=null,g.dashId=0,VM(g.seed),Object.assign(g,{state:"playing",realm:0,hp:R.player.maxHp,score:0,combo:0,comboTimer:0,timeLeft:R.run.totalTime,elapsed:0,dashCd:0,dashRemaining:0,invuln:0,spawnClock:R.run.startSpawnClock,hitStop:0,banished:0,maxCombo:0,crossed:!1}),g.pos.set(...R.player.startPos),g.facing.set(0,-1),g.dashHit.clear(),g.notes=new Set,xw(),Re("run_started",{seed:g.seed,mode:g.mode}),me.start(),me.music(!0),me.theme(!1),g.mode==="night"?D1(n?.level>0?n.level:0):(O1(),cS(e)),Kt(null),la(),Cs()}function fo(){return g.mode==="overtime"?(la(),gi.restart?gi.restart():Ln(),!1):(g.mode==="night"&&N.on&&me.music(!0),g.mode==="night"&&N.on&&Zu()?(la(),Kt(null),!0):(Ln(),!1))}var Tw=()=>{br("ending",()=>Ql(!0))};function Ql(n,e){if(g.state=n?"won":"lost",la(),g.mode==="overtime"){if(F.phase!=="done"){cp(n,e??(n?"complete":"death"));return}Re("run_finished",{won:n,score:g.score,banished:g.banished,maxCombo:g.maxCombo,ranked:!F.def.practice}),me.music(!1),n?me.win():me.lose(),gi.results?.(F.result);return}let t=Ju(g.mode);g.best=Math.max(t,g.score),Re("run_finished",{won:n,score:g.score,banished:g.banished,maxCombo:g.maxCombo}),Xp(g.mode,g.best),me.music(!1),n?me.win():me.lose(),j1({won:n,newBest:g.score>t&&g.score>0,flavor:n?ce.win.flavor:Rt(ce.lose.flavor,{time:kx()}),again:()=>{n?Ln():fo()},modes:()=>Ls()})}function ah(){g.state==="playing"&&(g.state="paused",Re("paused"),ww({resume:rm,restart:fo}))}function rm(){g.state==="paused"&&(g.state="playing",Re("resumed"),Ew())}function Cw(){g.state==="paused"?rm():ah()}function ga(){if(g.dashCd>0||g.dashRemaining>0||!iS())return;(g.touchCross||g.botAim)&&sN();let n=g.realm,e=1-n;if(G1()){let s=cM(g.pos,e);if(!s)return;g.pos.copy(s)}g.realm=e,g.crossed=!0,g.dashCd=R.dash.cooldown*P1(),g.dashRemaining=R.dash.duration,g.dashStart.copy(g.pos);let t=R.dash.distance*g_(),i=0;if(ql()){let s=If(g.pos,g.facing,t,g.realm);g.dashEnd.copy(s.pos),g.dashSegs=s.segs,i=s.adjusted?R.dash.landGrace:0}else g.dashEnd.copy(g.pos).addScaledVector(g.facing,t),g.dashEnd.x=Je.clamp(g.dashEnd.x,-R.arena.x+R.arena.playerPad,R.arena.x-R.arena.playerPad),g.dashEnd.y=Je.clamp(g.dashEnd.y,-R.arena.z+R.arena.playerPad,R.arena.z-R.arena.playerPad),g.dashSegs=null;N.boss&&(N.boss.hitThisDash=!1),g.dashHit.clear(),g.dashU=0,g.dashId++,g.invuln=Math.max(g.invuln,R.dash.duration+R.dash.invulnPad+i),Re("realm_changed",{from:n,to:g.realm}),Re("dash_started",{dashId:g.dashId,from:[g.dashStart.x,g.dashStart.y],to:[g.dashEnd.x,g.dashEnd.y],realm:g.realm}),rS(),g.flash=.35,g.ripple=0,me.cross(g.realm),Yt(g.pos.x,.6,g.pos.y,{n:16,color:g.realm?Ce.lavender:Ce.amber,speed:3,up:1.5,life:.5})}function iN(n){n.shield-=1,g.score+=R.spirits.choir.shieldPoints,g.hitStop=R.hitStop.duration*.6,g.shake=Math.max(g.shake,.14),Yt(n.pos.x,.9,n.pos.y,{n:22,color:15260864,speed:4.5,up:3,life:.7,size:2,grav:4}),yp(n.pos,`+${R.spirits.choir.shieldPoints}`,!1),n.rig?.shatter?.(),Re("enemy_shield_broken",{id:n.id,realm:n.realm,dashId:g.dashId}),me.crack()}function Iw(n){if(n.dead)return;g.combo+=1,g.comboTimer=R.combo.window,g.maxCombo=Math.max(g.maxCombo,g.combo);let e=R.combo.baseScore*g.combo;g.score+=e,g.banished++,g.dashCd=Math.max(R.dash.cooldownFloor,g.dashCd-R.dash.refundPerKill),g.hitStop=R.hitStop.duration,g.shake=Math.max(g.shake,.18);let t=n.realm?Ce.lavender:Ce.parchment;Yt(n.pos.x,.8,n.pos.y,{n:26,color:t,speed:4,up:3,life:.8,size:3}),Yt(n.pos.x,.8,n.pos.y,{n:10,color:16777215,speed:2,up:4,life:.5,size:2,grav:2}),yp(n.pos,`+${e}${g.combo>1?` <i>x${g.combo}</i>`:""}`,g.combo>1),Re("enemy_banished",{id:n.id,wisp:n.wisp,realm:n.realm,combo:g.combo,points:e,dashId:g.dashId}),Gp(n),fS(n),Qf(n,{souls:N.level?.kind==="souls"}),me.banish(g.combo);try{navigator.vibrate&&navigator.vibrate(15)}catch{}Zn(n)}Xu.kill=n=>{n.shield=0,Iw(n)};function Jl(n){if(!(n.kind!=="boss"&&YM(g.pos))&&!GM()){g.hp-=1,g.combo=0,g.invuln=R.player.hitInvuln,g.hurt=1,g.shake=.45,Yt(g.pos.x,.8,g.pos.y,{n:18,color:Ce.pink,speed:3.5,up:2.5,life:.6}),Re("player_damaged",{hp:g.hp,source:n}),Vp(),pS(),me.hit();try{navigator.vibrate&&navigator.vibrate(80)}catch{}g.hp<=0&&Ql(!1)}}var im=(n,e,t)=>{let i=t.clone().sub(e),s=i.lengthSq();if(s<.001)return n.distanceTo(e);let r=Je.clamp(n.clone().sub(e).dot(i)/s,0,1);return n.distanceTo(e.clone().addScaledVector(i,r))};function sN(){let n=null,e=1/0;for(let t of we.enemies){if(t.realm===g.realm||t.spawn>0)continue;let i=t.pos.clone().sub(g.pos),s=i.length();if(s<.5||s>R.dash.distance+R.dash.aimRangePad)continue;let r=Math.acos(Je.clamp(i.dot(g.facing)/s,-1,1));if(r>R.dash.aimCone)continue;let o=r*3+s*.2;o<e&&(e=o,n=i.divideScalar(s))}n&&g.facing.copy(n)}function Pw(n){if(g.elapsed+=n,g.timeLeft=Math.max(0,g.timeLeft-n),g.spawnClock-=n,g.dashCd=Math.max(0,g.dashCd-n),g.invuln=Math.max(0,g.invuln-n),g.mode==="night"&&TS()||(g.comboTimer-=n,g.comboTimer<=0&&(g.combo=0)),g.mode==="night"){let i=ht.phase;if(ES(n)==="complete"&&W1()==="win"){Tw();return}i==="active"&&ht.phase==="intermission"?io(ce.rounds.clear,2):i==="intermission"&&ht.phase==="active"&&io(Rt(ce.rounds.start,{n:ht.round+1}),2)}else mS();if(gw())return;if(g.dashRemaining>0){g.dashRemaining=Math.max(0,g.dashRemaining-n);let i=1-g.dashRemaining/R.dash.duration,s=1-Math.pow(1-i,2);g.dashSegs?(tN(g.dashSegs,g.dashU||0,s),g.dashU=s,g.pos.copy(lM(g.dashSegs,s))):(g.pos.copy(g.dashStart).lerp(g.dashEnd,s),Aw(g.dashStart,g.pos)),Yt(g.pos.x,.5+Et()*.6,g.pos.y,{n:4,color:g.realm?Ce.lavender:Ce.amber,speed:.6,up:.3,life:.35,grav:0}),g.moving=1}else{let i=0,s=0;(fi.has("KeyD")||fi.has("ArrowRight"))&&(i+=1),(fi.has("KeyA")||fi.has("ArrowLeft"))&&(i-=1),(fi.has("KeyS")||fi.has("ArrowDown"))&&(s+=1),(fi.has("KeyW")||fi.has("ArrowUp"))&&(s-=1),si.active&&(i=si.x*si.mag,s=si.y*si.mag),g.botInput&&(i=g.botInput.x,s=g.botInput.y),g.mode==="overtime"&&aS(i,s);let r=Math.hypot(i,s);if(r>.01){g.facing.set(i/r,s/r);let o=(R.player.speed+Hp())*Math.min(1,Math.max(r,R.player.minStickMag))*n;ql()?g.pos.copy(Yo(g.pos,Vn.copy(g.pos).addScaledVector(g.facing,o),g.realm).pos):g.pos.addScaledVector(g.facing,o),g.moving=Math.min(1,g.moving+n*8),g.step+=n*12,Et()<n*10&&Yt(g.pos.x,.05,g.pos.y,{n:1,color:6969966,speed:.4,up:.6,life:.4,grav:-3})}else g.moving=Math.max(0,g.moving-n*8)}ql()||(g.pos.x=Je.clamp(g.pos.x,-R.arena.x+R.arena.playerPad,R.arena.x-R.arena.playerPad),g.pos.y=Je.clamp(g.pos.y,-R.arena.z+R.arena.playerPad,R.arena.z-R.arena.playerPad));let e=g.dashCd<=0&&g.dashRemaining<=0;Vn.copy(g.pos).addScaledVector(g.facing,R.dash.distance*g_()),Vn.x=Je.clamp(Vn.x,-R.arena.x+R.arena.playerPad,R.arena.x-R.arena.playerPad),Vn.y=Je.clamp(Vn.y,-R.arena.z+R.arena.playerPad,R.arena.z-R.arena.playerPad);for(let i of we.enemies)i.targeted=e&&i.realm!==g.realm&&i.spawn<=0&&im(i.pos,g.pos,Vn)<R.dash.hitRadius;for(let i of[...we.enemies]){if(i.bob+=n*2.5,i.spawn>0){i.spawn-=n;continue}if(se.freeze>0)continue;if(i.pulse){let c=i.pulse,u=R.spirits.bell;c.r+=u.waveSpeed*n;let h=Math.hypot(g.pos.x-c.x,g.pos.y-c.z);if(!c.hit&&i.realm===g.realm&&Math.abs(h-c.r)<u.band&&g.invuln<=0&&g.dashRemaining<=0&&(c.hit=!0,Jl({kind:"bell",id:i.id}),g.state!=="playing"))return;c.r>=u.waveMax&&(i.pulse=null)}if(i.ward){let c=px(i);if(c){Vn.copy(c.pos).sub(i.pos);let u=Vn.length();u>R.items.lure.contact?i.pos.addScaledVector(Vn.multiplyScalar(1/(u||1)),i.wardSpeed*n):wu(c,R.items.lure.dps*n),i.atk=R.campaign.wardWindup}else zp(i,n);if(i.realm===g.realm&&i.pos.distanceTo(g.pos)<R.enemy.contactRadius&&g.invuln<=0&&g.dashRemaining<=0&&(Jl({kind:"contact",id:i.id}),g.state!=="playing"))return;continue}if(i.stun>0){i.stun-=n;continue}if(i.hunter){dw(i,n,oS());continue}let s=eN.copy(i.pos),r=px(i);Vn.copy(r?r.pos:g.pos).sub(i.pos);let o=Vn.length();o>.01?Wt.copy(Vn).multiplyScalar(1/o):Wt.set(0,0);let a=r?i.pos.distanceTo(g.pos):o;if(i.realm!==g.realm&&!i.pursue){i.pos.addScaledVector(Wt,R.enemy.inactiveDrift*n),r&&o<R.items.lure.contact&&wu(r,R.items.lure.dps*n);continue}let l=R.spirits;if(i.wisp)o<R.enemy.wispKeepMin?i.pos.addScaledVector(Wt,-R.enemy.wispSpeed*n):o>R.enemy.wispKeepMax&&i.pos.addScaledVector(Wt,R.enemy.wispSpeed*n),i.shoot-=n,i.charge=i.shoot<R.enemy.wispChargeWindow?1-i.shoot/R.enemy.wispChargeWindow:0,i.shoot<=0&&(ia(i.pos,Wt,i.realm),i.shoot=R.enemy.wispShootInterval);else if(i.kind==="moth")i.zig+=n*l.moth.zigFreq,i.pos.addScaledVector(Wt,l.moth.speed*n),i.pos.x+=-Wt.y*Math.cos(i.zig)*l.moth.zig*n*2,i.pos.y+=Wt.x*Math.cos(i.zig)*l.moth.zig*n*2;else if(i.kind==="bell")o<l.bell.keepMin?i.pos.addScaledVector(Wt,-l.bell.speed*n):o>l.bell.keepMax&&i.pos.addScaledVector(Wt,l.bell.speed*n),i.pulse||(i.shoot-=n,i.charge=i.shoot<l.bell.windup?1-i.shoot/l.bell.windup:0,i.shoot<=0&&(i.pulse={x:i.pos.x,z:i.pos.y,r:.3,hit:!1},i.shoot=l.bell.interval,i.charge=0,Re("bell_toll",{id:i.id,realm:i.realm}),me.toll()));else if(i.kind==="bloom"){if(i.pos.addScaledVector(Wt,l.bloom.creep*n),i.shoot-=n,i.charge=i.shoot<l.bloom.windup?1-i.shoot/l.bloom.windup:0,i.shoot<=0){let c=Math.atan2(Wt.y,Wt.x);for(let u=0;u<l.bloom.shots;u++){let h=c+(u-(l.bloom.shots-1)/2)*l.bloom.spread;ia(i.pos,new ne(Math.cos(h),Math.sin(h)),i.realm,Ce.pink)}i.shoot=l.bloom.interval}}else i.kind==="choir"?i.pos.addScaledVector(Wt,l.choir.speed*n):i.pos.addScaledVector(Wt,(i.spd??R.enemy.wandererSpeed+g.elapsed*R.enemy.wandererSpeedPerSec)*(F.on?F.pursuit:1)*n);if(ql()){let c=R.enemy.detour,u=i.pos.distanceTo(s);if(i.detourT>0){i.detourT-=n;let h=c.angle*i.detourSide;i.pos.set(s.x+(Wt.x*Math.cos(h)-Wt.y*Math.sin(h))*u,s.y+(Wt.x*Math.sin(h)+Wt.y*Math.cos(h))*u)}if(i.pos.copy(Yo(s,i.pos,i.realm).pos),u>1e-4&&o>R.enemy.contactRadius+1)if(i.pos.distanceTo(s)<u*c.pinned){i.stuck=(i.stuck||0)+n;let h=(Math.sin(i.id*12.9898)*43758.5453%1+1)%1;!(i.detourT>0)&&i.stuck>c.minDelay+Math.pow(h,1.5)*c.spread&&(i.detourT=c.time*(.7+h*.6),i.detourSide=h<.5?1:-1,i.stuck=0)}else i.stuck=Math.max(0,(i.stuck||0)-n*2)}else i.pos.x=Je.clamp(i.pos.x,-R.arena.x+R.arena.enemyPad,R.arena.x-R.arena.enemyPad),i.pos.y=Je.clamp(i.pos.y,-R.arena.z+R.arena.enemyPad,R.arena.z-R.arena.enemyPad);if(r&&o<R.items.lure.contact&&wu(r,R.items.lure.dps*n),i.realm===g.realm&&a<R.enemy.contactRadius&&g.invuln<=0&&g.dashRemaining<=0){if(Jl({kind:"contact",id:i.id}),r){Wt.copy(g.pos).sub(i.pos);let c=Wt.length();c>.01&&Wt.multiplyScalar(1/c)}if(i.pos.addScaledVector(Wt,-R.enemy.contactKnockback),g.state!=="playing")return}}for(let i=0;i<we.enemies.length;i++)for(let s=i+1;s<we.enemies.length;s++){let r=we.enemies[i],o=we.enemies[s],a=r.pos.distanceTo(o.pos);a<R.enemy.separation&&a>.001&&(Vn.copy(o.pos).sub(r.pos).multiplyScalar((R.enemy.separation-a)/a*.5),r.pos.sub(Vn),o.pos.add(Vn))}for(let i of[...we.projectiles]){if(se.freeze>0&&i.realm===g.realm)continue;let s=i.ot?i.pos.clone():null;if(i.pos.addScaledVector(i.dir,(i.speed??R.projectile.speed)*n),i.life-=n,(i.ot?gu(s,i.pos,i.realm,.15):uM(i.pos,i.realm))&&(i.life=0),Et()<n*30&&i.realm===g.realm&&Yt(i.pos.x,.7,i.pos.y,{n:1,color:Ce.violet,speed:.2,up:.2,life:.3,grav:0}),i.life>0){for(let r of se.lures)if(r.realm===i.realm&&r.hp>0&&i.pos.distanceTo(r.pos)<.55){wu(r,1),i.life=0;break}}if(i.life>0&&i.realm===g.realm&&i.pos.distanceTo(g.pos)<R.projectile.hitRadius&&g.invuln<=0&&(Jl({kind:"projectile"}),i.life=0,g.state!=="playing"))return;(Math.abs(i.pos.x)>R.arena.x+1||Math.abs(i.pos.y)>R.arena.z+1)&&(i.life=0),i.life<=0&&(Le.remove(i.node),we.projectiles=we.projectiles.filter(r=>r!==i))}if(N.boss&&N.boss.hp>0&&g.realm===N.boss.realm&&N.boss.mode!=="run"&&!Vl(N.boss)&&g.pos.distanceTo(N.boss.pos)<R.campaign.bossRadius&&g.invuln<=0&&g.dashRemaining<=0&&(Jl({kind:"boss"}),g.state!=="playing"))return;if(KM(n),g.mode==="overtime"){gS();return}let t=V1(n);if(t==="hurt"){if(Jl({kind:"boss"}),g.state!=="playing")return}else if(t==="win"){Tw();return}else if(t==="lose"){Ql(!1);return}}var rN={moth:1.3,bell:1.15,bloom:1.35,choir:1.2},oN={moth:Ce.amber,bell:Ce.blue,bloom:Ce.pink,choir:Ce.parchment},om=new L,Lw=new he;function Nw(n,e){g.realmVis+=(g.realm-g.realmVis)*Math.min(1,n*7);let t=g.realmVis;$i.uniforms.realm.value=t,$i.uniforms.time.value=e,g.flash=Math.max(0,g.flash-n*2.2),$i.uniforms.flash.value=g.flash,g.hurt=Math.max(0,g.hurt-n*2.5),$i.uniforms.hurt.value=g.hurt,g.ripple>=0?(g.ripple+=n*1.8,g.ripple>1&&(g.ripple=-1),om.set(g.pos.x,.8,g.pos.y).project(Mn),$i.uniforms.ripple.value.set(om.x*.5+.5,om.y*.5+.5,g.ripple)):$i.uniforms.ripple.value.z=-1,uf.color.setHex(yl.hemi).lerp(Lw.setHex(9410047),t),uf.intensity=yl.hemiI+t*.25,qi.color.setHex(yl.moon),qi.intensity=yl.moonI+t*.6;let i=.92+Math.sin(e*13)*.04+Math.sin(e*7.3)*.04;for(let h of Gr.lamps)h.intensity=(h.distance>6?14:8)*(1-t*.6)*i;Gr.chapel.intensity=18*(1-t*.5)*i,Zt.lanternLight.color.setHex(Ce.amber).lerp(Lw.setHex(Ce.lavender),t),Zt.lanternLight.intensity=10*i*(g.dashRemaining>0?2:1),Zt.player.position.set(g.pos.x,0,g.pos.y);let r=Math.atan2(g.facing.x,g.facing.y)-Zt.body.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r)),Zt.body.rotation.y+=r*Math.min(1,n*18);let o=g.dashRemaining>0,a=Math.abs(Math.sin(g.step))*.12*g.moving;Zt.body.position.y=a+Math.sin(e*2)*.02;let l=o?1.25:1+Math.sin(g.step*2)*.04*g.moving;Zt.body.scale.set(cl/Math.sqrt(l),cl*(o?.85:1),cl*l),Zt.body.rotation.x=o?.35:.12*g.moving,Zt.lantern.rotation.x=-Math.sin(g.step)*.4*g.moving-(o?.6:0),Zt.player.visible=g.invuln<=0||o||Math.floor(e*12)%2===0,Zt.outline.uniforms.color.value.setHex(t>.5?14207231:1183258),Zt.shadow.position.set(g.pos.x,.03,g.pos.y);let c=g.dashCd<=0&&!o&&g.state==="playing";if(Zt.dashGuide.visible=c,c){let h=g.pos.clone().addScaledVector(g.facing,ll);h.x=Je.clamp(h.x,-nr+.6,nr-.6),h.y=Je.clamp(h.y,-ir+.6,ir-.6);let d=Zt.dashGuide.children;for(let x=0;x<d.length-1;x++){let v=(x+1+e*3%1)/d.length;d[x].position.set(g.pos.x+(h.x-g.pos.x)*v,.05,g.pos.y+(h.y-g.pos.y)*v)}let f=d[d.length-1];f.position.set(h.x,.05,h.y),f.rotation.z=e*2,Zt.dashGuideMat.color.setHex(g.realm?Ce.amber:Ce.lavender),Zt.dashGuideMat.opacity=.55+Math.sin(e*8)*.2}jM(n,e);for(let h of we.enemies){let d=h.realm===g.realm,f=h.spawn>0?1-h.spawn/.8:1;if(h.node.position.set(h.pos.x,0,h.pos.y),h.rig){h.rig.tick(e),h.body.position.y=.05;let p=z0*f*(rN[h.kind]||1)*(1+h.charge*.18+(h.charge>.6?Math.sin(e*40)*.03:0));h.body.scale.setScalar(p)}else{h.body.position.y=.15+Math.sin(h.bob)*.12;let p=z0*f*(h.wisp?1+Math.sin(e*9+h.bob)*.06+h.charge*.25:1);h.body.scale.set(p,p*(h.wisp?1:1+Math.sin(h.bob*2)*.04),p)}let v=Math.atan2(g.pos.x-h.pos.x,g.pos.y-h.pos.y)-h.body.rotation.y;v=Math.atan2(Math.sin(v),Math.cos(v)),h.body.rotation.y+=v*Math.min(1,n*5),h.body.rotation.z=Math.sin(h.bob*.7)*.08;let m=d?1:h.targeted?.8:.5;for(let{m:p,base:y,em:w}of h.mats)h.wisp||h.rig?(p.color.copy(y),d||p.color.lerp(sx[h.realm],.3).multiplyScalar(.7),p.emissive.copy(w).multiplyScalar(d?1+h.charge:.45)):(p.color.copy(y).multiply(sx[h.realm]),d||p.color.multiplyScalar(.7)),p.opacity=m*f,p.depthWrite=d;h.outline.uniforms.color.value.setHex(h.targeted?Math.floor(e*10)%2?16777215:Ce.amber:d?1183258:2760768),h.outline.uniforms.opacity.value=(d||h.targeted?1:.55)*f,h.outline.uniforms.thick.value=h.targeted?.08:.045,h.ring.material.opacity=(d?.9:.35)*f,h.ring.scale.setScalar(h.targeted?1.15+Math.sin(e*12)*.1:1),h.rig&&d&&Et()<n*6&&Yt(h.pos.x,.9+Et()*.5,h.pos.y,{n:1,color:oN[h.kind],speed:.3,up:1,life:.5,grav:1}),h.wisp&&d&&Et()<n*14&&Yt(h.pos.x,1.2+Et()*.4,h.pos.y,{n:1,color:Et()<.5?Ce.blue:Ce.violet,speed:.3,up:1.2,life:.5,grav:1})}for(let h of we.projectiles)h.node.position.set(h.pos.x,0,h.pos.y),h.node.visible=h.realm===g.realm,h.node.children[0].rotation.y+=n*8;if(Et()<n*6){let h=(Et()-.5)*24,d=(Et()-.5)*18;Yt(h,.3,d,{n:1,color:t>.5?Ce.lavender:Ce.amber,speed:.15,up:.25,life:2.5,grav:.05,size:1})}gM(n),g.shake=Math.max(0,g.shake-n*1.8);let u=g.shake*g.shake*.6;Mn.position.copy(V0).add(om.set((Et()-.5)*u,(Et()-.5)*u,0))}var Ns=0,Dw=n=>ce.items[n].desc;function R_(){let n=ce.bag,e=Tt.map((t,i)=>{let s=se.inv[t],r=ce.items[t];return`<button type="button" class="kit-btn bag-row${i===Ns?" on":""}" data-item="${t}"${s?"":" disabled"}>
      ${A_(t,i)}</button>`}).join("");Kt(`
    <div class="kit-panel res-panel compact bag-panel" role="dialog" aria-label="${n.title}">
      <div class="kit-head"><span class="kit-divider"></span><h2>${n.title} ${gr()}/${R.items.cap}</h2><span class="kit-divider"></span></div>
      <p class="bag-desc" id="bagdesc">${Dw(Tt[Ns])}</p>
      <div class="res-actions bag-list">${e}<button type="button" class="kit-btn ghost bag-close" data-bag-close>${n.close}</button></div>
      <p class="tiny menu-hint">${sr()?n.hintTc:n.hint}</p>
    </div>`,{interactive:!0,cls:"results"}),se.preview=se.inv[Tt[Ns]]>0?Tt[Ns]:null,document.querySelectorAll("[data-item]").forEach(t=>{t.addEventListener("click",()=>C_(t.dataset.item)),t.addEventListener("mouseenter",()=>{let i=document.getElementById("bagdesc");i&&(i.textContent=Dw(t.dataset.item)),se.inv[t.dataset.item]>0&&(se.preview=t.dataset.item)})}),document.querySelector("[data-bag-close]")?.addEventListener("click",lh)}function ec(){return g.state!=="playing"?!1:(g.state="bag",Ns=Math.max(0,Tt.findIndex(n=>se.inv[n]>0)),R_(),Re("bag_opened",{}),!0)}function lh(){return g.state!=="bag"?!1:(g.state="playing",Kt(null),se.preview=null,!0)}function C_(n){se.inv[n]>0&&(lh(),ki(n))}function Ow(n){if(n==="Escape"||n==="KeyI"||n==="Tab"||n==="KeyP")return lh();if(n==="ArrowUp"||n==="KeyW"){Ns=(Ns+Tt.length-1)%Tt.length,R_();return}if(n==="ArrowDown"||n==="KeyS"){Ns=(Ns+1)%Tt.length,R_();return}if(n==="Enter"||n==="Space")return C_(Tt[Ns]);let e=/^Digit([1-5])$/.exec(n);e&&C_(Tt[+e[1]-1])}window.addEventListener("keydown",n=>{if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="Tab"&&(g.state==="playing"||g.state==="bag")&&n.preventDefault(),!n.repeat){if(me.unlock(),n.code==="KeyM"){me.toggleMute();return}if(!/^(Shift|Control|Alt|Meta)/.test(n.code)){if(g.state==="tutorial"){ma();return}if(g.state==="cutscene"){JS();return}if(g.state==="story"){c1(n.code);return}if(fi.add(n.code),g.state==="relic"){z1(n.code);return}if(g.state==="playing"){n.code==="Space"&&ga(),n.code==="KeyR"&&fo(),(n.code==="KeyP"||n.code==="Escape")&&ah(),(n.code==="KeyI"||n.code==="Tab")&&ec();let e=/^Digit([1-5])$/.exec(n.code);e&&ki(Tt[+e[1]-1])}else if(g.state==="bag")Ow(n.code);else if(g.state==="paused"){if(Sw(n.code))return;(n.code==="KeyP"||n.code==="Escape"||n.code==="Enter")&&rm(),n.code==="KeyR"&&fo()}else g.state==="select"?uw(n.code):g.state==="brief"?ow(n.code):g.state==="title"?(n.code==="Enter"||n.code==="Space")&&Ls():(g.state==="won"||g.state==="lost")&&xp()>.6&&ew(n.code)}}});window.addEventListener("keyup",n=>fi.delete(n.code));window.addEventListener("blur",()=>{fi.clear(),g.botInput||ah()});document.addEventListener("visibilitychange",()=>{document.hidden&&!g.botInput&&ah()});var Ds=document.getElementById("stick"),tc=document.getElementById("tapfx"),ch=null,xa=null,aN=230,lN=16,cN=320,uN=80,uh=new Map,nc=null,kw=new zc,Uw=new ne,hN=new ci(new L(0,1,0),-.7),I_=new L;function dN(n,e){let t=Bo.getBoundingClientRect();return Uw.set((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),kw.setFromCamera(Uw,Mn),kw.ray.intersectPlane(hN,I_)?new ne(I_.x,I_.z):null}function fN(n,e){let t=dN(n,e),i=!1;if(t){let s=null,r=2.2;for(let o of we.enemies){if(o.realm===g.realm||o.spawn>0)continue;let a=o.pos.distanceTo(t);a<r&&o.pos.distanceTo(g.pos)<ll+2.5&&(r=a,s=o)}if(s){let o=s.pos.clone().sub(g.pos);o.lengthSq()>.01&&(g.facing.copy(o.normalize()),i=!0)}}g.touchCross=!i,ga(),g.touchCross=!1,Ie.cross.classList.remove("press"),Ie.cross.offsetWidth,Ie.cross.classList.add("press"),tc.style.left=n+"px",tc.style.top=e+"px",tc.classList.remove("go"),tc.offsetWidth,tc.classList.add("go"),tc.classList.toggle("spirit",g.realm===1)}function pN(n){if(me.unlock(),document.body.classList.contains("touch")||document.body.classList.add("touch"),n.target.closest&&n.target.closest("#pausebtn")||g.state==="select"||g.state==="brief"||g.state==="relic"||g.state==="bag"||(g.state==="won"||g.state==="lost")&&n.target.closest&&n.target.closest("[data-res]"))return;if(n.preventDefault(),g.state==="tutorial"){ma();return}if(g.state==="cutscene"){Pp();return}if(g.state==="story"){(n.target.closest&&n.target.closest(".st-skip")?Hl:zl)();return}if(g.state==="paused")return n.target.closest&&n.target.closest("#overlay.interactive, .menu-panel, #pausebtn"),void 0;if(g.state==="title"){xp()>.3&&Ls();return}if(g.state!=="playing"){xp()>.6&&(g.state==="lost"?fo:Ln)();return}let e=performance.now();for(let t of n.changedTouches){if(nc&&e-nc.t<cN&&Math.hypot(t.clientX-nc.x,t.clientY-nc.y)<uN){nc=null,uh.set(t.identifier,{t:e,x:t.clientX,y:t.clientY,moved:!0,consumed:!0}),fN(t.clientX,t.clientY);continue}uh.set(t.identifier,{t:e,x:t.clientX,y:t.clientY,moved:!1}),ch===null&&(ch=t.identifier,xa=[t.clientX,t.clientY],Ds.style.left=t.clientX+"px",Ds.style.top=t.clientY+"px",Ds.style.setProperty("--dx","0px"),Ds.style.setProperty("--dy","0px"))}}function mN(n){n.preventDefault();for(let e of n.changedTouches){let t=uh.get(e.identifier);if(t&&!t.moved&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>lN&&(t.moved=!0),e.identifier!==ch)continue;let i=e.clientX-xa[0],s=e.clientY-xa[1],r=Math.hypot(i,s),o=44;r>8&&Ds.classList.add("on"),r>o*1.6&&(xa[0]=e.clientX-i/r*o*1.6,xa[1]=e.clientY-s/r*o*1.6,Ds.style.left=xa[0]+"px",Ds.style.top=xa[1]+"px"),si.active=r>8,si.x=i/Math.max(r,1),si.y=s/Math.max(r,1),si.mag=Math.min(1,r/o),Ds.style.setProperty("--dx",Math.min(r,o)*si.x+"px"),Ds.style.setProperty("--dy",Math.min(r,o)*si.y+"px")}}function Fw(n){let e=performance.now();for(let t of n.changedTouches){let i=uh.get(t.identifier);uh.delete(t.identifier),i&&!i.moved&&!i.consumed&&e-i.t<aN&&(nc={t:e,x:t.clientX,y:t.clientY}),t.identifier===ch&&(ch=null,si.active=!1,Ds.classList.remove("on"))}}window.addEventListener("touchstart",pN,{passive:!1});window.addEventListener("touchmove",mN,{passive:!1});window.addEventListener("touchend",Fw);window.addEventListener("touchcancel",Fw);function Bw(n){n.preventDefault(),n.stopPropagation(),me.unlock(),document.body.classList.contains("touch")||document.body.classList.add("touch"),g.state==="tutorial"?ma():Cw()}Ie.pause.addEventListener("click",Bw);Ie.pause.addEventListener("touchend",Bw,{passive:!1});function zw(n,e,{stepSim:t,maxTicks:i=12e3}={}){F.replay=!0;try{Ln({mode:"overtime",def:n});let s=0;for(let r=0;r<i&&g.state==="playing"&&F.phase!=="done";r++){for(;s<e.length&&e[s][0]<=F.n;){let[,o,a,l]=e[s++];o==="m"?g.botInput={x:a,y:l}:o==="d"?(g.facing.set(a,l),ga()):o==="i"&&ki(a)}t(1/60,1)}return F.result?{...F.result}:null}finally{g.botInput=null,F.replay=!1}}function Hw({stepManual:n,stepSim:e,frameStats:t}){window.__GS={S:g,scene:Le,director:ht,ot:F,campaign:N,loot:se,TUNING:R,get enemies(){return we.enemies},get projectiles(){return we.projectiles},campaignSnap:X1,vfxStats:kb,frameStats:t,stepSim:e,stepManual:n,setNextSeed:Rw,sim:{createStepper:$f,createRng:qr,seedRun:Lf,tick:()=>jr.tick},events:{history:Al,on:Vt},startGame:Ln,restartRun:fo,finish:Ql,cross:ga,dismissTip:ma,skipTips:(i=["intro","cross","wisp"])=>(i==="all"?pw:i).forEach(s=>g.notes.add(s)),setTier:Ss,currentTier:xu,TIERS:Zg,chooseRelic:ju,loadLevel:U1,retryLevel:Zu,progress:{loadBest:Ju,saveBest:Xp},ITEM_ORDER:Tt,useItem:ki,grant:ep,addPickup:fx,dropFrom:Qf,nearestPickup:Jf,pickupName:Zf,openBag:ec,closeBag:lh,LEVELS:Gn,LEVEL1:Wo,setStage:$o,blocked:Jt,showSet:ur,setWardState:Xo,bellTowerWarden:Xr,previewSpirit:eM,DASH_DISTANCE:ll,ARENA_X:nr,ARENA_Z:ir,toScreen:(i,s)=>_p(i,.9,s),cutscene:{info:ZS,end:e1,seek:QS,setOn:qS},story:{play:br,playLines:a1,advance:zl,skip:Hl,info:r1,setOn:s1},modeSelect:{open:Ls,move:ih,confirm:em,selected:()=>cw().id,MODES:ns,showTitle:sh},sfx:me,spawnEnemy:tn,addEnemy:(i,s,r,o=!1,a)=>{let l=tn({wisp:o,kind:a,realm:r,pos:new ne(i,s)});return l.spawn=0,l},addProjectile:(i,s,r,o,a)=>ia(new ne(i,s),new ne(r,o),a),clearEnemies:()=>[...we.enemies].forEach(Zn),removeEnemies:i=>[...we.enemies].filter(i).forEach(Zn),overtime:{stage:()=>Gn.find(i=>i.id===F.def?.stageId)||null,distMul:()=>ap(),state:F,config:vx,score:wx,service:Kl,activeShrine:Cu,stats:lp,leave:no,replay:(i,s,r)=>zw(i,s,{stepSim:e,...r})},bot:{LEVELS:Gn,CATACOMB_WALLS:xl,WARD_SPOTS:cr,blocked:Jt,planDash:If,retry:()=>(Kt(null),Zu())}}}var Gw=performance.now(),L_=!1,Vw=0,gN=$f();function N_(n){return jr.tick++,g.state==="playing"?(g.hitStop>0&&(g.hitStop-=n,g.mode!=="overtime"&&(n*=R.hitStop.timeScale)),Pw(n),g.state==="playing"?(Cs(),FS(n)):g.state==="tutorial"&&Cs()):g.state==="story"&&(l1(n),Cs()),n}var P_={calls:0,triangles:0},xN=0,Ww=null;function Xw(n,e){Nw(Ub()?0:n,e),Jb(e,g.realm),w1(e),(xN++%3===0||Af!==Ww)&&(Bn.shadowMap.needsUpdate=!0,Ww=Af),Bn.setRenderTarget(tu),Bn.render(Le,Mn),P_={calls:Bn.info.render.calls,triangles:Bn.info.render.triangles},Bn.setRenderTarget(null),Bn.render(H0,ab)}function qw(n){if(requestAnimationFrame(qw),L_)return;let e=Math.min(.05,(n-Gw)/1e3);Gw=n;let t=g.state==="playing"&&g.hitStop>0;gN.feed(e,N_),Xw(t?e*R.hitStop.timeScale:e,n/1e3)}function _N(n,e=1){L_=!0;for(let t=0;t<e;t++)N_(n)}function yN(n,e=4){L_=!0;for(let t=0;t<e;t++)Vw+=n/e,Xw(N_(n/e),Vw)}function vN(){let n=Bn.getContext(),e=n.getExtension("WEBGL_debug_renderer_info"),t=Bn.info;return{calls:P_.calls,triangles:P_.triangles,geometries:t.memory.geometries,textures:t.memory.textures,renderer:e?String(n.getParameter(e.UNMASKED_RENDERER_WEBGL)):""}}(async()=>{$b(),await Promise.all([mb(),me.preloadMusic()]),Ss(qp());try{let n=new URLSearchParams(location.search).get("tier");n&&(Ss(n),$p(+n))}catch{}_b(),yb(),tM(),tn({wisp:!1,realm:0,pos:new ne(-3.5,-2)}),tn({wisp:!1,realm:1,pos:new ne(3.8,-3.2)}),tn({wisp:!0,realm:1,pos:new ne(6,1.5)}),we.enemies.forEach(n=>n.spawn=0),sh();try{let n=new URLSearchParams(location.search).get("ot");n&&Ln({mode:"overtime",challenge:n})}catch(n){console.error(n)}try{let n=new URLSearchParams(location.search).get("level")??new URLSearchParams(location.search).get("area"),e=n?k1(n):-1;e>=0&&Ln({mode:"night",level:e})}catch{}document.body.classList.add("ready"),Op("intro"),T_(),Cs(),requestAnimationFrame(qw),Ie.bag?.addEventListener("click",ec),Hw({stepManual:yN,stepSim:_N,frameStats:vN})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
