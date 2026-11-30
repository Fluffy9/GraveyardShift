(()=>{var c1=Object.defineProperty;var Ji=(n,e)=>{for(var t in e)c1(n,t,{get:e[t],enumerable:!0})};var v_=0,Qp=1,b_=2;var em=0,fc=1,M_=2,Ca=3,ss=0,Tn=1,Mi=2,ho=0,Ia=1,rs=2,tm=3,nm=4,S_=5;var fo=100,w_=101,T_=102,E_=103,A_=104,R_=200,C_=201,I_=202,P_=203,im=204,sm=205,L_=206,N_=207,D_=208,O_=209,U_=210,F_=211,k_=212,B_=213,z_=214,ch=0,uh=1,hh=2,da=3,dh=4,fh=5,ph=6,mh=7,rm=0,H_=1,G_=2,os=0,om=1,am=2,lm=3,cm=4,um=5,hm=6,dm=7,zp="attached",V_="detached",fm=300,po=301,Pa=302,Oh=303,Uh=304,gr=1e3,_i=1001,fa=1002,ft=1003,Fh=1004;var mo=1005;var on=1006,La=1007;var Si=1008;var Zn=1009,pm=1010,mm=1011,Na=1012,kh=1013,Fi=1014,si=1015,ri=1016,Bh=1017,zh=1018,go=1020,gm=35902,xm=35899,_m=1021,ym=1022,wi=1023,Us=1026,qs=1027,Hh=1028,Gh=1029,Mr=1030,Vh=1031;var Wh=1033,pc=33776,mc=33777,gc=33778,xc=33779,Xh=35840,qh=35841,Yh=35842,$h=35843,Kh=36196,Zh=37492,Jh=37496,jh=37488,Qh=37489,_c=37490,ed=37491,td=37808,nd=37809,id=37810,sd=37811,rd=37812,od=37813,ad=37814,ld=37815,cd=37816,ud=37817,hd=37818,dd=37819,fd=37820,pd=37821,md=36492,gd=36494,xd=36495,_d=36283,yd=36284,yc=36285,vd=36286;var to=2300,no=2301,ah=2302,Hp=2303,Gp=2400,Vp=2401,Wp=2402,W_=2500;var vm=0,vc=1,Da=2,X_=3200;var bc=0,q_=1,Ys="",Dt="srgb",wn="srgb-linear",Vl="linear",_t="srgb";var lh=7680;var Y_=519,$_=512,K_=513,Z_=514,bm=515,J_=516,j_=517,Mm=518,Sm=519,wm=35044;var Tm="300 es",yi=2e3,pa=2001;function u1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function h1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Q_(){let n=ma("canvas");return n.style.display="block",n}var Ix={},ga=null;function Wl(...n){let e="THREE."+n.shift();ga?ga("log",e,...n):console.log(e,...n)}function ey(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=ey(n);let e="THREE."+n.shift();if(ga)ga("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=ey(n);let e="THREE."+n.shift();if(ga)ga("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function eo(...n){let e=n.join(" ");e in Ix||(Ix[e]=!0,ze(...n))}function ty(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ny={[ch]:ch,[hh]:ph,[dh]:dh,[da]:fh,[uh]:uh,[ph]:hh,[mh]:mh,[fh]:da},es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Px=1234567,Hl=Math.PI/180,io=180/Math.PI;function as(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function Em(n,e){return(n%e+e)%e}function d1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function f1(n,e,t){return n!==e?(t-n)/(e-n):0}function Gl(n,e,t){return(1-t)*n+t*e}function p1(n,e,t,i){return Gl(n,e,1-Math.exp(-t*i))}function m1(n,e=1){return e-Math.abs(Em(n,e*2)-e)}function g1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function x1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function y1(n,e){return n+Math.random()*(e-n)}function v1(n){return n*(.5-Math.random())}function b1(n){n!==void 0&&(Px=n);let e=Px+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function M1(n){return n*Hl}function S1(n){return n*io}function w1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function T1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Am(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function E1(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*x,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*x,a*c);break;case"ZYZ":n.set(l*x,l*f,a*u,a*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rm(n,e){if(e.constructor===Float32Array)return n;let t=bd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Cm(n,e){if(e.constructor===Float32Array)return n;let t=bd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var tt={DEG2RAD:Hl,RAD2DEG:io,generateUUID:as,clamp:at,euclideanModulo:Em,mapLinear:d1,inverseLerp:f1,lerp:Gl,damp:p1,pingpong:m1,smoothstep:g1,smootherstep:x1,randInt:_1,randFloat:y1,randFloatSpread:v1,seededRandom:b1,degToRad:M1,radToDeg:S1,isPowerOfTwo:w1,ceilPowerOfTwo:T1,floorPowerOfTwo:Am,setQuaternionFromProperEuler:E1,normalize:Cm,denormalize:Rm},ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],v=r[o+3];if(h!==v||l!==d||c!==f||u!==x){let m=l*d+c*f+u*x+h*v;m<0&&(d=-d,f=-f,x=-x,v=-v,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);p=Math.sin(p*y)/w,a=Math.sin(a*y)/w,l=l*p+d*a,c=c*p+f*a,u=u*p+x*a,h=h*p+v*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+x*a,h=h*p+v*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+u*h+l*f-c*d,e[t+1]=l*x+u*d+c*h-a*f,e[t+2]=c*x+u*f+a*d-l*h,e[t+3]=u*x-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lx.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pp.copy(this).projectOnVector(e),this.sub(pp)}reflect(e){return this.sub(pp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pp=new L,Lx=new zn,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],x=i[8],v=s[0],m=s[3],p=s[6],y=s[1],w=s[4],b=s[7],A=s[2],E=s[5],_=s[8];return r[0]=o*v+a*y+l*A,r[3]=o*m+a*w+l*E,r[6]=o*p+a*b+l*_,r[1]=c*v+u*y+h*A,r[4]=c*m+u*w+h*E,r[7]=c*p+u*b+h*_,r[2]=d*v+f*y+x*A,r[5]=d*m+f*w+x*E,r[8]=d*p+f*b+x*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,x=t*h+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mp.makeScale(e,t)),this}rotate(e){return eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mp.makeRotation(-e)),this}translate(e,t){return eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mp=new Ke,Nx=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dx=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A1(){let n={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=ha(s.r),s.g=ha(s.g),s.b=ha(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ys?Vl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wn]:{primaries:e,whitePoint:i,transfer:Vl,toXYZ:Nx,fromXYZ:Dx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Nx,fromXYZ:Dx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),n}var ot=A1();function Os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ha(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yo,gh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yo===void 0&&(Yo=ma("canvas")),Yo.width=e.width,Yo.height=e.height;let s=Yo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Os(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Os(t[i]/255)*255):t[i]=Os(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R1=0,xa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gp(s[o].image)):r.push(gp(s[o]))}else r=gp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var C1=0,xp=new L,an=class n extends es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_i,s=_i,r=on,o=Si,a=wi,l=Zn,c=n.DEFAULT_ANISOTROPY,u=Ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=as(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xp).x}get height(){return this.source.getSize(xp).y}get depth(){return this.source.getSize(xp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=fm;an.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],x=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(f+1)/2,A=(p+1)/2,E=(u+d)/4,_=(h+v)/4,T=(x+m)/4;return w>b&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=E/i,r=_/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=E/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=T/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-x)*(m-x)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xh=class extends es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends xh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xl=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _h=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $e=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,x,v,m)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,x,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/$o.setFromMatrixColumn(e,0).length(),r=1/$o.setFromMatrixColumn(e,1).length(),o=1/$o.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,x=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+x*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=x+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,x=c*u,v=c*h;t[0]=d+v*a,t[4]=x*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-x,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,x=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,x=a*u,v=a*h;t[0]=l*u,t[4]=x*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,x=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=x*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+x,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,f=o*c,x=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-x,t[2]=x*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I1,e,P1)}lookAt(e,t,i){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),ur.crossVectors(i,ei),ur.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),ur.crossVectors(i,ei)),ur.normalize(),Nu.crossVectors(ei,ur),s[0]=ur.x,s[4]=Nu.x,s[8]=ei.x,s[1]=ur.y,s[5]=Nu.y,s[9]=ei.y,s[2]=ur.z,s[6]=Nu.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],x=i[2],v=i[6],m=i[10],p=i[14],y=i[3],w=i[7],b=i[11],A=i[15],E=s[0],_=s[4],T=s[8],O=s[12],I=s[1],U=s[5],B=s[9],W=s[13],N=s[2],X=s[6],Z=s[10],q=s[14],ae=s[3],K=s[7],se=s[11],re=s[15];return r[0]=o*E+a*I+l*N+c*ae,r[4]=o*_+a*U+l*X+c*K,r[8]=o*T+a*B+l*Z+c*se,r[12]=o*O+a*W+l*q+c*re,r[1]=u*E+h*I+d*N+f*ae,r[5]=u*_+h*U+d*X+f*K,r[9]=u*T+h*B+d*Z+f*se,r[13]=u*O+h*W+d*q+f*re,r[2]=x*E+v*I+m*N+p*ae,r[6]=x*_+v*U+m*X+p*K,r[10]=x*T+v*B+m*Z+p*se,r[14]=x*O+v*W+m*q+p*re,r[3]=y*E+w*I+b*N+A*ae,r[7]=y*_+w*U+b*X+A*K,r[11]=y*T+w*B+b*Z+A*se,r[15]=y*O+w*W+b*q+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],x=e[3],v=e[7],m=e[11],p=e[15],y=l*f-c*d,w=a*f-c*h,b=a*d-l*h,A=o*f-c*u,E=o*d-l*u,_=o*h-a*u;return t*(v*y-m*w+p*b)-i*(x*y-m*A+p*E)+s*(x*w-v*A+p*_)-r*(x*b-v*E+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],x=e[12],v=e[13],m=e[14],p=e[15],y=t*a-i*o,w=t*l-s*o,b=t*c-r*o,A=i*l-s*a,E=i*c-r*a,_=s*c-r*l,T=u*v-h*x,O=u*m-d*x,I=u*p-f*x,U=h*m-d*v,B=h*p-f*v,W=d*p-f*m,N=y*W-w*B+b*U+A*I-E*O+_*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return e[0]=(a*W-l*B+c*U)*X,e[1]=(s*B-i*W-r*U)*X,e[2]=(v*_-m*E+p*A)*X,e[3]=(d*E-h*_-f*A)*X,e[4]=(l*I-o*W-c*O)*X,e[5]=(t*W-s*I+r*O)*X,e[6]=(m*b-x*_-p*w)*X,e[7]=(u*_-d*b+f*w)*X,e[8]=(o*B-a*I+c*T)*X,e[9]=(i*I-t*B-r*T)*X,e[10]=(x*E-v*b+p*y)*X,e[11]=(h*b-u*E-f*y)*X,e[12]=(a*O-o*U-l*T)*X,e[13]=(t*U-i*O+s*T)*X,e[14]=(v*w-x*A-m*y)*X,e[15]=(u*A-h*w+d*y)*X,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,x=r*h,v=o*u,m=o*h,p=a*h,y=l*c,w=l*u,b=l*h,A=i.x,E=i.y,_=i.z;return s[0]=(1-(v+p))*A,s[1]=(f+b)*A,s[2]=(x-w)*A,s[3]=0,s[4]=(f-b)*E,s[5]=(1-(d+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(x+w)*_,s[9]=(m-y)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=$o.set(s[0],s[1],s[2]).length(),a=$o.set(s[4],s[5],s[6]).length(),l=$o.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let c=1/o,u=1/a,h=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=h,Li.elements[9]*=h,Li.elements[10]*=h,t.setFromRotationMatrix(Li),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=yi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===yi)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===pa)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=yi,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===yi)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===pa)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},$o=new L,Li=new $e,I1=new L(0,0,0),P1=new L(1,1,1),ur=new L,Nu=new L,ei=new L,Ox=new $e,Ux=new zn,Oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ox.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ox,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ux.setFromEuler(this),this.setFromQuaternion(Ux,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},L1=0,Fx=new L,Ko=new zn,Rs=new $e,Du=new L,Cl=new L,N1=new L,D1=new zn,kx=new L(1,0,0),Bx=new L(0,1,0),zx=new L(0,0,1),Hx={type:"added"},O1={type:"removed"},Zo={type:"childadded",child:null},_p={type:"childremoved",child:null},Ut=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Oi,i=new zn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ke}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ko.setFromAxisAngle(e,t),this.quaternion.multiply(Ko),this}rotateOnWorldAxis(e,t){return Ko.setFromAxisAngle(e,t),this.quaternion.premultiply(Ko),this}rotateX(e){return this.rotateOnAxis(kx,e)}rotateY(e){return this.rotateOnAxis(Bx,e)}rotateZ(e){return this.rotateOnAxis(zx,e)}translateOnAxis(e,t){return Fx.copy(e).applyQuaternion(this.quaternion),this.position.add(Fx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kx,e)}translateY(e){return this.translateOnAxis(Bx,e)}translateZ(e){return this.translateOnAxis(zx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Du.copy(e):Du.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rs.lookAt(Cl,Du,this.up):Rs.lookAt(Du,Cl,this.up),this.quaternion.setFromRotationMatrix(Rs),s&&(Rs.extractRotation(s.matrixWorld),Ko.setFromRotationMatrix(Rs),this.quaternion.premultiply(Ko.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hx),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O1),_p.child=e,this.dispatchEvent(_p),_p.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hx),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cl,e,N1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cl,D1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new L(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},U1={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},iy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},Ou={h:0,s:0,l:0};function yp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=Em(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=yp(o,r,e+1/3),this.g=yp(o,r,e),this.b=yp(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let i=iy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return ot.workingToColorSpace(Cn.copy(this),e),Math.round(at(Cn.r*255,0,255))*65536+Math.round(at(Cn.g*255,0,255))*256+Math.round(at(Cn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Cn.copy(this),t);let i=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Dt){ot.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,i=Cn.g,s=Cn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+t,hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hr),e.getHSL(Ou);let i=Gl(hr.h,Ou.h,t),s=Gl(hr.s,Ou.s,t),r=Gl(hr.l,Ou.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new ue;ue.NAMES=iy;var ql=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ue(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},va=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new L,Cs=new L,vp=new L,Is=new L,Jo=new L,jo=new L,Gx=new L,bp=new L,Mp=new L,Sp=new L,wp=new St,Tp=new St,Ep=new St,Ds=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ni.subVectors(s,t),Cs.subVectors(i,t),vp.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(Cs),l=Ni.dot(vp),c=Cs.dot(Cs),u=Cs.dot(vp),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,x=(o*u-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Is)===null?!1:Is.x>=0&&Is.y>=0&&Is.x+Is.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Is.x),l.addScaledVector(o,Is.y),l.addScaledVector(a,Is.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return wp.setScalar(0),Tp.setScalar(0),Ep.setScalar(0),wp.fromBufferAttribute(e,t),Tp.fromBufferAttribute(e,i),Ep.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(wp,r.x),o.addScaledVector(Tp,r.y),o.addScaledVector(Ep,r.z),o}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),Cs.subVectors(e,t),Ni.cross(Cs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),Ni.cross(Cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Jo.subVectors(s,i),jo.subVectors(r,i),bp.subVectors(e,i);let l=Jo.dot(bp),c=jo.dot(bp);if(l<=0&&c<=0)return t.copy(i);Mp.subVectors(e,s);let u=Jo.dot(Mp),h=jo.dot(Mp);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Jo,o);Sp.subVectors(e,r);let f=Jo.dot(Sp),x=jo.dot(Sp);if(x>=0&&f<=x)return t.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(jo,a);let m=u*x-f*h;if(m<=0&&h-u>=0&&f-x>=0)return Gx.subVectors(r,s),a=(h-u)/(h-u+(f-x)),t.copy(s).addScaledVector(Gx,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(i).addScaledVector(Jo,o).addScaledVector(jo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uu.copy(i.boundingBox)),Uu.applyMatrix4(e.matrixWorld),this.union(Uu)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Il),Fu.subVectors(this.max,Il),Qo.subVectors(e.a,Il),ea.subVectors(e.b,Il),ta.subVectors(e.c,Il),dr.subVectors(ea,Qo),fr.subVectors(ta,ea),Zr.subVectors(Qo,ta);let t=[0,-dr.z,dr.y,0,-fr.z,fr.y,0,-Zr.z,Zr.y,dr.z,0,-dr.x,fr.z,0,-fr.x,Zr.z,0,-Zr.x,-dr.y,dr.x,0,-fr.y,fr.x,0,-Zr.y,Zr.x,0];return!Ap(t,Qo,ea,ta,Fu)||(t=[1,0,0,0,1,0,0,0,1],!Ap(t,Qo,ea,ta,Fu))?!1:(ku.crossVectors(dr,fr),t=[ku.x,ku.y,ku.z],Ap(t,Qo,ea,ta,Fu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ps=[new L,new L,new L,new L,new L,new L,new L,new L],Di=new L,Uu=new ii,Qo=new L,ea=new L,ta=new L,dr=new L,fr=new L,Zr=new L,Il=new L,Fu=new L,ku=new L,Jr=new L;function Ap(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Jr.fromArray(n,r);let a=s.x*Math.abs(Jr.x)+s.y*Math.abs(Jr.y)+s.z*Math.abs(Jr.z),l=e.dot(Jr),c=t.dot(Jr),u=i.dot(Jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var en=new L,Bu=new ie,F1=0,Ot=class extends es{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wm,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?bd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bu.fromBufferAttribute(this,t),Bu.applyMatrix3(e),this.setXY(t,Bu.x,Bu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cm(e,this.array)}};var Yl=class extends Ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $l=class extends Ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends Ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},k1=new ii,Pl=new L,Rp=new L,$n=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):k1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pl.subVectors(e,this.center);let t=Pl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Pl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pl.copy(e.center).add(Rp)),this.expandByPoint(Pl.copy(e.center).sub(Rp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},B1=0,xi=new $e,Cp=new Ut,na=new L,ti=new ii,Ll=new ii,_n=new L,zt=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(u1(e)?$l:Yl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return Cp.lookAt(e),Cp.updateMatrix(),this.applyMatrix4(Cp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ll.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(ti.min,Ll.min),ti.expandByPoint(_n),_n.addVectors(ti.max,Ll.max),ti.expandByPoint(_n)):(ti.expandByPoint(Ll.min),ti.expandByPoint(Ll.max))}ti.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(_n));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_n.fromBufferAttribute(a,c),l&&(na.fromBufferAttribute(e,c),_n.add(na)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)a[O]=new L,l[O]=new L;let u=new L,h=new L,d=new L,f=new ie,x=new ie,v=new ie,m=new L,p=new L;function y(O,I,U){c[O]=c[I]=c[U]=1,u.fromBufferAttribute(i,O),h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,U),f.fromBufferAttribute(r,O),x.fromBufferAttribute(r,I),v.fromBufferAttribute(r,U),h.sub(u),d.sub(u),x.sub(f),v.sub(f);let B=1/(x.x*v.y-v.x*x.y);isFinite(B)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(B),p.copy(d).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(B),a[O].add(m),a[I].add(m),a[U].add(m),l[O].add(p),l[I].add(p),l[U].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let O=0,I=w.length;O<I;++O){let U=w[O],B=U.start,W=U.count;for(let N=B,X=B+W;N<X;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new L,A=new L,E=new L,_=new L;function T(O){E.fromBufferAttribute(s,O),_.copy(E);let I=a[O];b.copy(I),b.sub(E.multiplyScalar(E.dot(I))).normalize(),A.crossVectors(_,I);let B=A.dot(l[O])<0?-1:1;o.setXYZW(O,b.x,b.y,b.z,B)}for(let O=0,I=i.count;O<I;++O)c[O]&&T(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)d[x++]=c[f++]}return new Ot(d,u,h)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},so=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wm,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vx(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vx(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Vx(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=as()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Bn=new L,xr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?bd(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cm(e,this.data.array)}},Ip=new L,z1=new L,H1=new Ke,ni=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ip.subVectors(i,t).cross(z1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ip),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||H1.getNormalMatrix(e),s=this.coplanarPoint(Ip).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},G1=0,In=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Ia,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=im,this.blendDst=sm,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Y_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lh,this.stencilZFail=lh,this.stencilZPass=lh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ba=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ia,Nl=new L,sa=new L,ra=new L,oa=new ie,Dl=new ie,sy=new $e,zu=new L,Ol=new L,Hu=new L,Wx=new ie,Pp=new ie,Xx=new ie,Kl=class extends Ut{constructor(e=new ba){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new so(t,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new xr(i,3,0,!1)),ia.setAttribute("uv",new xr(i,2,3,!1))}this.geometry=ia,this.material=e,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),sy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-ra.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Gu(zu.set(-.5,-.5,0),ra,o,sa,s,r),Gu(Ol.set(.5,-.5,0),ra,o,sa,s,r),Gu(Hu.set(.5,.5,0),ra,o,sa,s,r),Wx.set(0,0),Pp.set(1,0),Xx.set(1,1);let a=e.ray.intersectTriangle(zu,Ol,Hu,!1,Nl);if(a===null&&(Gu(Ol.set(-.5,.5,0),ra,o,sa,s,r),Pp.set(0,1),a=e.ray.intersectTriangle(zu,Hu,Ol,!1,Nl),a===null))return;let l=e.ray.origin.distanceTo(Nl);l<e.near||l>e.far||t.push({distance:l,point:Nl.clone(),uv:Ds.getInterpolation(Nl,zu,Ol,Hu,Wx,Pp,Xx,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Gu(n,e,t,i,s,r){oa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Dl.x=r*oa.x-s*oa.y,Dl.y=s*oa.x+r*oa.y):Dl.copy(oa),n.copy(e),n.x+=Dl.x,n.y+=Dl.y,n.applyMatrix4(sy)}var Ls=new L,Lp=new L,Vu=new L,Wu=new L,_r=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ls.copy(this.origin).addScaledVector(this.direction,t),Ls.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Lp.copy(e).add(t).multiplyScalar(.5),Vu.copy(t).sub(e).normalize(),Wu.copy(this.origin).sub(Lp);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vu),a=Wu.dot(this.direction),l=-Wu.dot(Vu),c=Wu.lengthSq(),u=Math.abs(1-o*o),h,d,f,x;if(u>0)if(h=o*l-a,d=o*a-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Lp).addScaledVector(Vu,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ls.subVectors(e.center,this.origin);let i=Ls.dot(this.direction),s=Ls.dot(Ls)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ls)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,x=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=i.x-o.x,y=i.y-o.y,w=i.z-o.z,b=Math.abs(l),A=Math.abs(c),E=Math.abs(u),_,T,O,I,U,B,W,N,X,Z,q,ae;if(b>=A&&b>=E?(O=l,B=h,X=x,ae=p,l>=0?(_=c,T=u,I=d,U=f,W=v,N=m,Z=y,q=w):(_=u,T=c,I=f,U=d,W=m,N=v,Z=w,q=y)):A>=E?(O=c,B=d,X=v,ae=y,c>=0?(_=u,T=l,I=f,U=h,W=m,N=x,Z=w,q=p):(_=l,T=u,I=h,U=f,W=x,N=m,Z=p,q=w)):(O=u,B=f,X=m,ae=w,u>=0?(_=l,T=c,I=h,U=d,W=x,N=v,Z=p,q=y):(_=c,T=l,I=d,U=h,W=v,N=x,Z=y,q=p)),O===0)return null;let K=_/O,se=T/O,re=1/O,ke=I-K*B,Je=U-se*B,Q=W-K*X,Se=N-se*X,Le=Z-K*ae,We=q-se*ae,we=Le*Se-We*Q,et=ke*We-Je*Le,jt=Q*Je-Se*ke;if(s){if(we<0||et<0||jt<0)return null}else if((we<0||et<0||jt<0)&&(we>0||et>0||jt>0))return null;let qe=we+et+jt;if(qe===0)return null;let bt=re*(we*B+et*X+jt*ae);return(qe>0?bt<0:bt>0)?null:this.at(bt/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=rm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qx=new $e,jr=new _r,Xu=new $n,Yx=new L,qu=new L,Yu=new L,$u=new L,Np=new L,Ku=new L,$x=new L,Zu=new L,Oe=class extends Ut{constructor(e=new zt,t=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ku.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Np.fromBufferAttribute(h,e),o?Ku.addScaledVector(Np,u):Ku.addScaledVector(Np.sub(t),u))}t.add(Ku)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xu.copy(i.boundingSphere),Xu.applyMatrix4(r),jr.copy(e.ray).recast(e.near),!(Xu.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Xu,Yx)===null||jr.origin.distanceToSquared(Yx)>(e.far-e.near)**2))&&(qx.copy(r).invert(),jr.copy(e.ray).applyMatrix4(qx),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,A=w;b<A;b+=3){let E=a.getX(b),_=a.getX(b+1),T=a.getX(b+2);s=Ju(this,p,e,i,c,u,h,E,_,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let y=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=Ju(this,o,e,i,c,u,h,y,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,A=w;b<A;b+=3){let E=b,_=b+1,T=b+2;s=Ju(this,p,e,i,c,u,h,E,_,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let y=m,w=m+1,b=m+2;s=Ju(this,o,e,i,c,u,h,y,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function V1(n,e,t,i,s,r,o,a){let l;if(e.side===Tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ss,a),l===null)return null;Zu.copy(a),Zu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Zu);return c<t.near||c>t.far?null:{distance:c,point:Zu.clone(),object:n}}function Ju(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,qu),n.getVertexPosition(l,Yu),n.getVertexPosition(c,$u);let u=V1(n,e,t,i,qu,Yu,$u,$x);if(u){let h=new L;Ds.getBarycoord($x,qu,Yu,$u,h),s&&(u.uv=Ds.getInterpolatedAttribute(s,a,l,c,h,new ie)),r&&(u.uv1=Ds.getInterpolatedAttribute(r,a,l,c,h,new ie)),o&&(u.normal=Ds.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Ds.getNormal(qu,Yu,$u,d.normal),u.face=d,u.barycoord=h}return u}var Ul=new St,Kx=new St,Zx=new St,W1=new St,Jx=new $e,ju=new L,Dp=new $n,jx=new $e,Op=new _r,Zl=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zp,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ju),this.boundingBox.expandByPoint(ju)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ju),this.boundingSphere.expandByPoint(ju)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dp.copy(this.boundingSphere),Dp.applyMatrix4(s),e.ray.intersectsSphere(Dp)!==!1&&(jx.copy(s).invert(),Op.copy(e.ray).applyMatrix4(jx),!(this.boundingBox!==null&&Op.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Op)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===V_?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Kx.fromBufferAttribute(s.attributes.skinIndex,e),Zx.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ul.copy(t),t.set(0,0,0,0)):(Ul.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ul.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Zx.getComponent(r);if(o!==0){let a=Kx.getComponent(r);Jx.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(W1.copy(Ul).applyMatrix4(Jx),o)}}return t.isVector4&&(t.w=Ul.w),t.applyMatrix4(this.bindMatrixInverse)}},Ma=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},yr=class extends an{constructor(e=null,t=1,i=1,s,r,o,a,l,c=ft,u=ft,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qx=new $e,X1=new $e,Jl=class n{constructor(e=[],t=[]){this.uuid=as(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new $e;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:X1;Qx.multiplyMatrices(a,t[r]),Qx.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new yr(t,e,e,wi,si);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(ze("Skeleton: No bone found with UUID:",r),o=new Ma),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Fs=class extends Ot{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},aa=new $e,e_=new $e,Qu=[],t_=new ii,q1=new $e,Fl=new Oe,kl=new $n,ro=class extends Oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,q1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),t_.copy(e.boundingBox).applyMatrix4(aa),this.boundingBox.union(t_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),kl.copy(e.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(kl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Fl.geometry=this.geometry,Fl.material=this.material,Fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(i),e.ray.intersectsSphere(kl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,aa),e_.multiplyMatrices(i,aa),Fl.matrixWorld=e_,Fl.raycast(e,Qu);for(let o=0,a=Qu.length;o<a;o++){let l=Qu[o];l.instanceId=r,l.object=this,t.push(l)}Qu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(s*this.count),s,this.count,Hh,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qr=new $n,Y1=new ie(.5,.5),eh=new L,vr=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],v=r[9],m=r[10],p=r[11],y=r[12],w=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,p-x,A-y).normalize(),s[1].setComponents(c+o,f+u,p+x,A+y).normalize(),s[2].setComponents(c+a,f+h,p+v,A+w).normalize(),s[3].setComponents(c-a,f-h,p-v,A-w).normalize(),i)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,p-m,A-b).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-b).normalize(),t===yi)s[5].setComponents(c+l,f+d,p+m,A+b).normalize();else if(t===pa)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);let t=Y1.distanceTo(e.center);return Qr.radius=.7071067811865476+t,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(eh.x=s.normal.x>0?e.max.x:e.min.x,eh.y=s.normal.y>0?e.max.y:e.min.y,eh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(eh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},n_=new $e,yh=class n{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];n_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new vr),i[s].setFromProjectionMatrix(n_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Sa=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vh=new L,bh=new L,i_=new $e,Bl=new _r,th=new $n,Up=new L,s_=new L,oo=class extends Ut{constructor(e=new zt,t=new Sa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)vh.fromBufferAttribute(t,s-1),bh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=vh.distanceTo(bh);e.setAttribute("lineDistance",new yt(i,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),th.copy(i.boundingSphere),th.applyMatrix4(s),th.radius+=r,e.ray.intersectsSphere(th)===!1)return;i_.copy(s).invert(),Bl.copy(e.ray).applyMatrix4(i_);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let v=f,m=x-1;v<m;v+=c){let p=u.getX(v),y=u.getX(v+1),w=nh(this,e,Bl,l,p,y,v);w&&t.push(w)}if(this.isLineLoop){let v=u.getX(x-1),m=u.getX(f),p=nh(this,e,Bl,l,v,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let v=f,m=x-1;v<m;v+=c){let p=nh(this,e,Bl,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=nh(this,e,Bl,l,x-1,f,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nh(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(vh.fromBufferAttribute(a,s),bh.fromBufferAttribute(a,r),t.distanceSqToSegment(vh,bh,Up,s_)>i)return;Up.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Up);if(!(c<e.near||c>e.far))return{distance:c,point:s_.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var r_=new L,o_=new L,jl=class extends oo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)r_.fromBufferAttribute(t,s),o_.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+r_.distanceTo(o_);e.setAttribute("lineDistance",new yt(i,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ql=class extends oo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},wa=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},a_=new $e,Xp=new _r,ih=new $n,sh=new L,ks=class extends Ut{constructor(e=new zt,t=new wa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ih.copy(i.boundingSphere),ih.applyMatrix4(s),ih.radius+=r,e.ray.intersectsSphere(ih)===!1)return;a_.copy(s).invert(),Xp.copy(e.ray).applyMatrix4(a_);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,v=f;x<v;x++){let m=c.getX(x);sh.fromBufferAttribute(h,m),l_(sh,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let x=d,v=f;x<v;x++)sh.fromBufferAttribute(h,x),l_(sh,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function l_(n,e,t,i,s,r,o){let a=Xp.distanceSqToPoint(n);if(a<t){let l=new L;Xp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ec=class extends an{constructor(e=[],t=po,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gn=class extends an{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bs=class extends an{constructor(e,t,i=Fi,s,r,o,a=ft,l=ft,c,u=Us,h=1){if(u!==Us&&u!==qs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tc=class extends Bs{constructor(e,t=Fi,i=po,s,r,o=ft,a=ft,l,c=Us){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nc=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ta=class n extends zt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(h,2));function x(v,m,p,y,w,b,A,E,_,T,O){let I=b/_,U=A/T,B=b/2,W=A/2,N=E/2,X=_+1,Z=T+1,q=0,ae=0,K=new L;for(let se=0;se<Z;se++){let re=se*U-W;for(let ke=0;ke<X;ke++){let Je=ke*I-B;K[v]=Je*y,K[m]=re*w,K[p]=N,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=E>0?1:-1,u.push(K.x,K.y,K.z),h.push(ke/_),h.push(1-se/T),q+=1}}for(let se=0;se<T;se++)for(let re=0;re<_;re++){let ke=d+re+X*se,Je=d+re+X*(se+1),Q=d+(re+1)+X*(se+1),Se=d+(re+1)+X*se;l.push(ke,Je,Se),l.push(Je,Q,Se),ae+=6}a.addGroup(f,ae,O),f+=ae,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ui=class n extends zt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,u=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ic=class n extends zt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],x=0,v=[],m=i/2,p=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(f,2));function y(){let b=new L,A=new L,E=0,_=(t-e)/i;for(let T=0;T<=r;T++){let O=[],I=T/r,U=I*(t-e)+e;for(let B=0;B<=s;B++){let W=B/s,N=W*l+a,X=Math.sin(N),Z=Math.cos(N);A.x=U*X,A.y=-I*i+m,A.z=U*Z,h.push(A.x,A.y,A.z),b.set(X,_,Z).normalize(),d.push(b.x,b.y,b.z),f.push(W,1-I),O.push(x++)}v.push(O)}for(let T=0;T<s;T++)for(let O=0;O<r;O++){let I=v[O][T],U=v[O+1][T],B=v[O+1][T+1],W=v[O][T+1];(e>0||O!==0)&&(u.push(I,U,W),E+=3),(t>0||O!==r-1)&&(u.push(U,B,W),E+=3)}c.addGroup(p,E,0),p+=E}function w(b){let A=x,E=new ie,_=new L,T=0,O=b===!0?e:t,I=b===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,m*I,0),d.push(0,I,0),f.push(.5,.5),x++;let U=x;for(let B=0;B<=s;B++){let N=B/s*l+a,X=Math.cos(N),Z=Math.sin(N);_.x=O*Z,_.y=m*I,_.z=O*X,h.push(_.x,_.y,_.z),d.push(0,I,0),E.x=X*.5+.5,E.y=Z*.5*I+.5,f.push(E.x,E.y),x++}for(let B=0;B<s;B++){let W=A+B,N=U+B;b===!0?u.push(N,N+1,W):u.push(N+1,N,W),T+=3}c.addGroup(p,T,b===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mh=class n extends zt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new L,b=new L,A=new L;for(let E=0;E<t.length;E+=3)f(t[E+0],w),f(t[E+1],b),f(t[E+2],A),l(w,b,A,y)}function l(y,w,b,A){let E=A+1,_=[];for(let T=0;T<=E;T++){_[T]=[];let O=y.clone().lerp(b,T/E),I=w.clone().lerp(b,T/E),U=E-T;for(let B=0;B<=U;B++)B===0&&T===E?_[T][B]=O:_[T][B]=O.clone().lerp(I,B/U)}for(let T=0;T<E;T++)for(let O=0;O<2*(E-T)-1;O++){let I=Math.floor(O/2);O%2===0?(d(_[T][I+1]),d(_[T+1][I]),d(_[T][I])):(d(_[T][I+1]),d(_[T+1][I+1]),d(_[T+1][I]))}}function c(y){let w=new L;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(y),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function u(){let y=new L;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let b=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;o.push(b,1-A)}x(),h()}function h(){for(let y=0;y<o.length;y+=6){let w=o[y+0],b=o[y+2],A=o[y+4],E=Math.max(w,b,A),_=Math.min(w,b,A);E>.9&&_<.1&&(w<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let b=y*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function x(){let y=new L,w=new L,b=new L,A=new L,E=new ie,_=new ie,T=new ie;for(let O=0,I=0;O<r.length;O+=9,I+=6){y.set(r[O+0],r[O+1],r[O+2]),w.set(r[O+3],r[O+4],r[O+5]),b.set(r[O+6],r[O+7],r[O+8]),E.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),T.set(o[I+4],o[I+5]),A.copy(y).add(w).add(b).divideScalar(3);let U=m(A);v(E,I+0,y,U),v(_,I+2,w,U),v(T,I+4,b,U)}}function v(y,w,b,A){A<0&&y.x===1&&(o[w]=y.x-1),b.x===0&&b.z===0&&(o[w]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Sh=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ie:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],o=[],a=new L,l=new $e;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(at(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(at(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function $1(n,e){let t=1-n;return t*t*e}function K1(n,e){return 2*(1-n)*n*e}function Z1(n,e){return n*n*e}function Fp(n,e,t,i){return $1(n,e)+K1(n,t)+Z1(n,i)}var ao=class extends Sh{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Fp(e,s.x,r.x,o.x),Fp(e,s.y,r.y,o.y),Fp(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var zs=class n extends Mh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var It=class n extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],x=[],v=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let w=0;w<c;w++){let b=w*h-r;x.push(b,-y,0),v.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let w=y+c*p,b=y+c*(p+1),A=y+1+c*(p+1),E=y+1+c*p;f.push(w,b,E),f.push(b,A,E)}this.setIndex(f),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},vi=class n extends zt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new L,x=new ie;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}h+=d}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let y=p+m,w=y,b=y+i+1,A=y+i+2,E=y+1;a.push(w,b,E),a.push(b,A,E)}}this.setIndex(a),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var sc=class n extends zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,f=[],x=[],v=[],m=[];for(let p=0;p<=i;p++){let y=[],w=p/i,b=o+w*a,A=e*Math.cos(b),E=Math.sqrt(e*e-A*A),_=0;p===0&&o===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let O=T/t,I=s+O*r;h.x=-E*Math.cos(I),h.y=A,h.z=E*Math.sin(I),x.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(O+_,1-w),y.push(c++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let w=u[p][y+1],b=u[p][y],A=u[p+1][y],E=u[p+1][y+1];(p!==0||o>0)&&f.push(w,b,E),(p!==i-1||l<Math.PI)&&f.push(b,A,E)}this.setIndex(f),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function xo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(c_(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(c_(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Pn(n){let e={};for(let t=0;t<n.length;t++){let i=xo(n[t]);for(let s in i)e[s]=i[s]}return e}function c_(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function J1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Im(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var ry={clone:xo,merge:Pn},j1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j1,this.fragmentShader=Q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=J1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new St().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $e().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wh=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},lo=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vn=class extends lo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return eo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){eo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var bi=class extends In{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ue(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Th=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=X_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eh=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function ew(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function u_(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function tw(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var ts=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ah=class extends ts{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gp,endingEnd:Gp}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vp:r=e,a=2*t-i;break;case Wp:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vp:o=e,l=2*i-t;break;case Wp:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),v=x*x,m=v*x,p=-d*m+2*d*v-d*x,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,w=(-1-f)*m+(1.5+f)*v+.5*x,b=f*m-f*v;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+y*o[c+A]+w*o[l+A]+b*o[h+A];return r}},Rh=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ch=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ih=class extends ts{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(i-t)/(s-t),v=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*x;return r}let d=a*2,f=e-1;for(let x=0;x!==a;++x){let v=o[c+x],m=o[l+x],p=f*d+x*2,y=h[p],w=h[p+1],b=e*d+x*2,A=u[b],E=u[b+1],_=iw(i,t,y,A,s);r[x]=oy(_,v,w,E,m)}return r}};function oy(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function nw(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function iw(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=oy(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=nw(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),zl(e.settings)&&(i.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ih(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case ah:t=this.InterpolantFactoryMethodSmooth;break;case Hp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return ah;case this.InterpolantFactoryMethodBezier:return Hp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;zl(this.settings)&&(h_(this.settings.inTangents,e),h_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;zl(this.settings)&&(d_(this.settings.inTangents,e),d_(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ye("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&h1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ah,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let x=0;x!==i;++x){let v=t[h+x];if(v!==t[d+x]||v!==t[f+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,zl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function h_(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function d_(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=no;var Hs=class extends Kn{constructor(e,t,i){super(e,t,i)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=to;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};rc.prototype.ValueTypeName="color";var Gs=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};Gs.prototype.ValueTypeName="number";var Ph=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)zn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vs=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ph(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends Kn{constructor(e,t,i){super(e,t,i)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=to;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};br.prototype.ValueTypeName="vector";var oc=class{constructor(e="",t=-1,i=[],s=W_){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=as(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(rw(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Kn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=ew(l);l=u_(l,1,u),c=u_(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Gs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sw(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gs;case"vector":case"vector2":case"vector3":case"vector4":return br;case"color":return rc;case"quaternion":return Vs;case"bool":case"boolean":return Hs;case"string":return Ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function rw(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sw(n.type);if(n.times===void 0){let i=[],s=[];tw(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),zl(n.settings)&&(t.settings={inTangents:mr(n.settings.inTangents,Float32Array),outTangents:mr(n.settings.outTangents,Float32Array)}),t}var Qi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(f_(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!f_(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function f_(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Lh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ay=new Lh,ns=class{constructor(e){this.manager=e!==void 0?e:ay,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns={},qp=class extends Error{constructor(e,t){super(e),this.response=t}},Ea=class extends ns{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ns[e]!==void 0){Ns[e].push({onLoad:t,onProgress:i,onError:s});return}Ns[e]=[],Ns[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ns[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,v=0,m=new ReadableStream({start(p){y();function y(){h.read().then(({done:w,value:b})=>{if(w)p.close();else{v+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:f});for(let E=0,_=u.length;E<_;E++){let T=u[E];T.onProgress&&T.onProgress(A)}p.enqueue(b),y()}},w=>{p.error(w)})}}});return new Response(m)}else throw new qp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(x=>f.decode(x))}}}).then(c=>{Qi.add(`file:${e}`,c);let u=Ns[e];delete Ns[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ns[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ns[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var la=new WeakMap,Nh=class extends ns{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=la.get(o);h===void 0&&(h=[],la.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=ma("img");function l(){u(),t&&t(this);let h=la.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}la.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Qi.remove(`image:${e}`);let d=la.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(h)}la.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ac=class extends ns{constructor(e){super(e)}load(e,t,i,s){let r=new an,o=new Nh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},co=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lc=class extends co{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kp=new $e,p_=new L,m_=new L,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;p_.setFromMatrixPosition(e.matrixWorld),t.position.copy(p_),m_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(m_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){kp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(kp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(kp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rh=new L,oh=new zn,ji=new L,cc=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rh,oh,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rh,oh,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(rh,oh,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rh,oh,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pr=new L,g_=new ie,x_=new ie,Sn=class extends cc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pr.x,pr.y).multiplyScalar(-e/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pr.x,pr.y).multiplyScalar(-e/pr.z)}getViewSize(e,t){return this.getViewBounds(e,g_,x_),t.subVectors(x_,g_)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yp=class extends Aa{constructor(){super(new Sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=io*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},uc=class extends co{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Yp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},$p=class extends Aa{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}},vt=class extends co{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new $p}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},is=class extends cc{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kp=class extends Aa{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uo=class extends co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Kp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Bp=new WeakMap,hc=class extends ns{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Bp.has(o)===!0?(s&&s(Bp.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Bp.set(l,c),Qi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Qi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ca=-90,ua=1,Ra=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(ca,ua,e,t);s.layers=this.layers,this.add(s);let r=new Sn(ca,ua,e,t);r.layers=this.layers,this.add(r);let o=new Sn(ca,ua,e,t);o.layers=this.layers,this.add(o);let a=new Sn(ca,ua,e,t);a.layers=this.layers,this.add(a);let l=new Sn(ca,ua,e,t);l.layers=this.layers,this.add(l);let c=new Sn(ca,ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Dh=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pm="\\[\\]\\.:\\/",ow=new RegExp("["+Pm+"]","g"),Lm="[^"+Pm+"]",aw="[^"+Pm.replace("\\.","")+"]",lw=/((?:WC+[\/:])*)/.source.replace("WC",Lm),cw=/(WCOD+)?/.source.replace("WCOD",aw),uw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lm),hw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lm),dw=new RegExp("^"+lw+cw+uw+hw+"$"),fw=["material","materials","bones","map"],Zp=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ow,"")}static parseTrackName(e){let t=dw.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fw.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Zp;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nP=new Float32Array(1);var __=new $e,dc=class{constructor(e,t,i=0,s=1/0){this.ray=new _r(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new _a,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return __.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(__),this}intersectObject(e,t=!0,i=[]){return Jp(e,this,i,t),i.sort(y_),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Jp(e[s],this,i,t);return i.sort(y_),i}};function y_(n,e){return n.distance-e.distance}function Jp(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Jp(r[o],e,t,!0)}}var jp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Nm(n,e,t,i){let s=pw(i);switch(t){case _m:return n*e;case Hh:return n*e/s.components*s.byteLength;case Gh:return n*e/s.components*s.byteLength;case Mr:return n*e*2/s.components*s.byteLength;case Vh:return n*e*2/s.components*s.byteLength;case ym:return n*e*3/s.components*s.byteLength;case wi:return n*e*4/s.components*s.byteLength;case Wh:return n*e*4/s.components*s.byteLength;case pc:case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gc:case xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qh:case $h:return Math.max(n,16)*Math.max(e,8)/4;case Xh:case Yh:return Math.max(n,8)*Math.max(e,8)/2;case Kh:case Zh:case jh:case Qh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jh:case _c:case ed:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case td:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case id:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case od:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ad:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ld:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ud:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case md:case gd:case xd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _d:case yd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yc:case vd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pw(n){switch(n){case Zn:case pm:return{byteLength:1,components:1};case Na:case mm:case ri:return{byteLength:2,components:1};case Bh:case zh:return{byteLength:2,components:4};case Fi:case kh:case si:return{byteLength:4,components:1};case gm:case xm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cy(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function gw(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<h.length;f++){let x=h[d],v=h[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,x=h.length;f<x;f++){let v=h[f];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var xw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_w=`#ifdef USE_ALPHAHASH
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
#endif`,yw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sw=`#ifdef USE_AOMAP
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
#endif`,ww=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tw=`#ifdef USE_BATCHING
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
#endif`,Ew=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Aw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iw=`#ifdef USE_IRIDESCENCE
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
#endif`,Pw=`#ifdef USE_BUMPMAP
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
#endif`,Lw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ow=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zw=`#define PI 3.141592653589793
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
} // validated`,Hw=`vec3 transformedNormal = objectNormal;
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
#endif`,Gw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ww=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$w=`#ifdef USE_ENVMAP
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
#endif`,Kw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zw=`#ifdef USE_ENVMAP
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
#endif`,Jw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jw=`#ifdef USE_ENVMAP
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
#endif`,Qw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iT=`#ifdef USE_GRADIENTMAP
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
}`,sT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lT=`#ifdef USE_ENVMAP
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
#endif`,cT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fT=`PhysicalMaterial material;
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
#endif`,pT=`uniform sampler2D dfgLUT;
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
}`,mT=`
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
#endif`,gT=`#if defined( RE_IndirectDiffuse )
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
#endif`,xT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_T=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ST=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ET=`#if defined( USE_POINTS_UV )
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
#endif`,AT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IT=`#if defined( USE_MORPHCOLORS )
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
#endif`,PT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LT=`#ifdef USE_MORPHTARGETS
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
#endif`,NT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,OT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,UT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,BT=`#ifdef USE_NORMALMAP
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
#endif`,zT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,WT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$T=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ZT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tE=`float getShadowMask() {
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
}`,nE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iE=`#ifdef USE_SKINNING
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
#endif`,sE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rE=`#ifdef USE_SKINNING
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
#endif`,oE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uE=`#ifdef USE_TRANSMISSION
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
#endif`,hE=`#ifdef USE_TRANSMISSION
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
#endif`,dE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xE=`uniform sampler2D t2D;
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
}`,_E=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yE=`uniform float backgroundBlurriness;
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
}`,vE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ME=`#include <common>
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
}`,SE=`#if DEPTH_PACKING == 3200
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
}`,wE=`#define DISTANCE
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
}`,TE=`#define DISTANCE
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
}`,EE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RE=`uniform float scale;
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
}`,CE=`uniform vec3 diffuse;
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
}`,IE=`#include <common>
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
}`,PE=`uniform vec3 diffuse;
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
}`,LE=`#define LAMBERT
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
}`,NE=`#define LAMBERT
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
}`,DE=`#define MATCAP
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
}`,OE=`#define MATCAP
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
}`,UE=`#define NORMAL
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
}`,FE=`#define NORMAL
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
}`,kE=`#define PHONG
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
}`,BE=`#define PHONG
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
}`,zE=`#define STANDARD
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
}`,HE=`#define STANDARD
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
}`,GE=`#define TOON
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
}`,VE=`#define TOON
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
}`,WE=`uniform float size;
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
}`,XE=`uniform vec3 diffuse;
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
}`,qE=`#include <common>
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
}`,YE=`uniform vec3 color;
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
}`,$E=`uniform float rotation;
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
}`,KE=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:xw,alphahash_pars_fragment:_w,alphamap_fragment:yw,alphamap_pars_fragment:vw,alphatest_fragment:bw,alphatest_pars_fragment:Mw,aomap_fragment:Sw,aomap_pars_fragment:ww,batching_pars_vertex:Tw,batching_vertex:Ew,begin_vertex:Aw,beginnormal_vertex:Rw,bsdfs:Cw,iridescence_fragment:Iw,bumpmap_pars_fragment:Pw,clipping_planes_fragment:Lw,clipping_planes_pars_fragment:Nw,clipping_planes_pars_vertex:Dw,clipping_planes_vertex:Ow,color_fragment:Uw,color_pars_fragment:Fw,color_pars_vertex:kw,color_vertex:Bw,common:zw,defaultnormal_vertex:Hw,displacementmap_pars_vertex:Gw,displacementmap_vertex:Vw,emissivemap_fragment:Ww,emissivemap_pars_fragment:Xw,colorspace_fragment:qw,colorspace_pars_fragment:Yw,envmap_fragment:$w,envmap_common_pars_fragment:Kw,envmap_pars_fragment:Zw,envmap_pars_vertex:Jw,envmap_physical_pars_fragment:lT,envmap_vertex:jw,fog_vertex:Qw,fog_pars_vertex:eT,fog_fragment:tT,fog_pars_fragment:nT,gradientmap_pars_fragment:iT,lightmap_pars_fragment:sT,lights_lambert_fragment:rT,lights_lambert_pars_fragment:oT,lights_pars_begin:aT,lights_toon_fragment:cT,lights_toon_pars_fragment:uT,lights_phong_fragment:hT,lights_phong_pars_fragment:dT,lights_physical_fragment:fT,lights_physical_pars_fragment:pT,lights_fragment_begin:mT,lights_fragment_maps:gT,lights_fragment_end:xT,lightprobes_pars_fragment:_T,logdepthbuf_fragment:yT,logdepthbuf_pars_fragment:vT,logdepthbuf_pars_vertex:bT,logdepthbuf_vertex:MT,map_fragment:ST,map_pars_fragment:wT,map_particle_fragment:TT,map_particle_pars_fragment:ET,metalnessmap_fragment:AT,metalnessmap_pars_fragment:RT,morphinstance_vertex:CT,morphcolor_vertex:IT,morphnormal_vertex:PT,morphtarget_pars_vertex:LT,morphtarget_vertex:NT,normal_fragment_begin:DT,normal_fragment_maps:OT,normal_pars_fragment:UT,normal_pars_vertex:FT,normal_vertex:kT,normalmap_pars_fragment:BT,clearcoat_normal_fragment_begin:zT,clearcoat_normal_fragment_maps:HT,clearcoat_pars_fragment:GT,iridescence_pars_fragment:VT,opaque_fragment:WT,packing:XT,premultiplied_alpha_fragment:qT,project_vertex:YT,dithering_fragment:$T,dithering_pars_fragment:KT,roughnessmap_fragment:ZT,roughnessmap_pars_fragment:JT,shadowmap_pars_fragment:jT,shadowmap_pars_vertex:QT,shadowmap_vertex:eE,shadowmask_pars_fragment:tE,skinbase_vertex:nE,skinning_pars_vertex:iE,skinning_vertex:sE,skinnormal_vertex:rE,specularmap_fragment:oE,specularmap_pars_fragment:aE,tonemapping_fragment:lE,tonemapping_pars_fragment:cE,transmission_fragment:uE,transmission_pars_fragment:hE,uv_pars_fragment:dE,uv_pars_vertex:fE,uv_vertex:pE,worldpos_vertex:mE,background_vert:gE,background_frag:xE,backgroundCube_vert:_E,backgroundCube_frag:yE,cube_vert:vE,cube_frag:bE,depth_vert:ME,depth_frag:SE,distance_vert:wE,distance_frag:TE,equirect_vert:EE,equirect_frag:AE,linedashed_vert:RE,linedashed_frag:CE,meshbasic_vert:IE,meshbasic_frag:PE,meshlambert_vert:LE,meshlambert_frag:NE,meshmatcap_vert:DE,meshmatcap_frag:OE,meshnormal_vert:UE,meshnormal_frag:FE,meshphong_vert:kE,meshphong_frag:BE,meshphysical_vert:zE,meshphysical_frag:HE,meshtoon_vert:GE,meshtoon_frag:VE,points_vert:WE,points_frag:XE,shadow_vert:qE,shadow_frag:YE,sprite_vert:$E,sprite_frag:KE},Me={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},cs={basic:{uniforms:Pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Pn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Pn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ue(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Pn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Pn([Me.points,Me.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Pn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Pn([Me.common,Me.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Pn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Pn([Me.sprite,Me.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Pn([Me.common,Me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Pn([Me.lights,Me.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};cs.physical={uniforms:Pn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Md={r:0,b:0,g:0},ZE=new $e,Iy=new Ke;Iy.set(-1,0,0,0,1,0,0,0,1);function JE(n,e,t,i,s,r){let o=new ue(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let b=y.backgroundBlurriness>0;w=e.get(w,b)}return w}function x(y){let w=!1,b=f(y);b===null?m(o,a):b&&b.isColor&&(m(b,1),w=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,w){let b=f(w);b&&b.isCubeTexture?(c===void 0&&(c=new Oe(new Ta(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:xo(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ZE.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Iy),c.material.toneMapped=ot.getTransfer(b.colorSpace)!==_t,(u!==b||h!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Oe(new It(2,2),new $t({name:"BackgroundMaterial",uniforms:xo(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ot.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(Md,Im(n)),t.buffers.color.setClear(Md.r,Md.g,Md.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:x,addToRenderList:v,dispose:p}}function jE(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(U,B,W,N,X){let Z=!1,q=h(U,N,W,B);r!==q&&(r=q,c(r.object)),Z=f(U,N,W,X),Z&&x(U,N,W,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,b(U,B,W,N),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function h(U,B,W,N){let X=N.wireframe===!0,Z=i[B.id];Z===void 0&&(Z={},i[B.id]=Z);let q=U.isInstancedMesh===!0?U.id:0,ae=Z[q];ae===void 0&&(ae={},Z[q]=ae);let K=ae[W.id];K===void 0&&(K={},ae[W.id]=K);let se=K[X];return se===void 0&&(se=d(l()),K[X]=se),se}function d(U){let B=[],W=[],N=[];for(let X=0;X<t;X++)B[X]=0,W[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:N,object:U,attributes:{},index:null}}function f(U,B,W,N){let X=r.attributes,Z=B.attributes,q=0,ae=W.getAttributes();for(let K in ae)if(ae[K].location>=0){let re=X[K],ke=Z[K];if(ke===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(ke=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(ke=U.instanceColor)),re===void 0||re.attribute!==ke||ke&&re.data!==ke.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function x(U,B,W,N){let X={},Z=B.attributes,q=0,ae=W.getAttributes();for(let K in ae)if(ae[K].location>=0){let re=Z[K];re===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(re=U.instanceColor));let ke={};ke.attribute=re,re&&re.data&&(ke.data=re.data),X[K]=ke,q++}r.attributes=X,r.attributesNum=q,r.index=N}function v(){let U=r.newAttributes;for(let B=0,W=U.length;B<W;B++)U[B]=0}function m(U){p(U,0)}function p(U,B){let W=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;W[U]=1,N[U]===0&&(n.enableVertexAttribArray(U),N[U]=1),X[U]!==B&&(n.vertexAttribDivisor(U,B),X[U]=B)}function y(){let U=r.newAttributes,B=r.enabledAttributes;for(let W=0,N=B.length;W<N;W++)B[W]!==U[W]&&(n.disableVertexAttribArray(W),B[W]=0)}function w(U,B,W,N,X,Z,q){q===!0?n.vertexAttribIPointer(U,B,W,X,Z):n.vertexAttribPointer(U,B,W,N,X,Z)}function b(U,B,W,N){v();let X=N.attributes,Z=W.getAttributes(),q=B.defaultAttributeValues;for(let ae in Z){let K=Z[ae];if(K.location>=0){let se=X[ae];if(se===void 0&&(ae==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),ae==="instanceColor"&&U.instanceColor&&(se=U.instanceColor)),se!==void 0){let re=se.normalized,ke=se.itemSize,Je=e.get(se);if(Je===void 0)continue;let Q=Je.buffer,Se=Je.type,Le=Je.bytesPerElement,We=Se===n.INT||Se===n.UNSIGNED_INT||se.gpuType===kh;if(se.isInterleavedBufferAttribute){let we=se.data,et=we.isInterleavedBuffer===!0?we.stride:we.itemSize,jt=se.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let qe=0;qe<K.locationSize;qe++)p(K.location+qe,we.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let qe=0;qe<K.locationSize;qe++)m(K.location+qe);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let qe=0;qe<K.locationSize;qe++)w(K.location+qe,ke/K.locationSize,Se,re,et*Le,(jt+ke/K.locationSize*qe)*Le,We)}else{if(se.isInstancedBufferAttribute){for(let we=0;we<K.locationSize;we++)p(K.location+we,se.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let we=0;we<K.locationSize;we++)m(K.location+we);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let we=0;we<K.locationSize;we++)w(K.location+we,ke/K.locationSize,Se,re,ke*Le,ke/K.locationSize*we*Le,We)}}else if(q!==void 0){let re=q[ae];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(K.location,re);break;case 3:n.vertexAttrib3fv(K.location,re);break;case 4:n.vertexAttrib4fv(K.location,re);break;default:n.vertexAttrib1fv(K.location,re)}}}}y()}function A(){O();for(let U in i){let B=i[U];for(let W in B){let N=B[W];for(let X in N){let Z=N[X];for(let q in Z)u(Z[q].object),delete Z[q];delete N[X]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;let B=i[U.id];for(let W in B){let N=B[W];for(let X in N){let Z=N[X];for(let q in Z)u(Z[q].object),delete Z[q];delete N[X]}}delete i[U.id]}function _(U){for(let B in i){let W=i[B];for(let N in W){let X=W[N];if(X[U.id]===void 0)continue;let Z=X[U.id];for(let q in Z)u(Z[q].object),delete Z[q];delete X[U.id]}}}function T(U){for(let B in i){let W=i[B],N=U.isInstancedMesh===!0?U.id:0,X=W[N];if(X!==void 0){for(let Z in X){let q=X[Z];for(let ae in q)u(q[ae].object),delete q[ae];delete X[Z]}delete W[N],Object.keys(W).length===0&&delete i[B]}}}function O(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function QE(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function eA(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==wi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==si&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:E}}function tA(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ni,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,w=y*4,b=p.clippingState||null;l.value=b,b=u(x,d,w,f);for(let A=0;A!==w;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,x){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=f;w!==v;++w,b+=4)o.copy(h[w]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var wc=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ec(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ta(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:ho});r.uniforms.tEquirect.value=t;let o=new Oe(s,r),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=on),new Ra(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ly=256,nA=3,iA=20,Py=256,Ly=16,sA=3,rA=new L,oA=new ue,wd=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ra(1,10,null),this._boxMesh=new Oe(new Ta(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=rA}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(oA));let m=new Ra(i,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ly,Am(e))}_fromTexture(e,t){e.mapping===po||e.mapping===Pa?this._setSize(e.image.length===0?ly:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=cy(e,!1,!1),i=Math.log2(e)-nA;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cy(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===po||e.mapping===Pa?(this._cubemapMaterial===null&&(this._cubemapMaterial=hy()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uy()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=aA(),this._integrationMaterial=lA());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ly);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-sA)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Py*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cA());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function cy(n,e,t){return new wc(n,{minFilter:Si,generateMipmaps:e,type:ri,colorSpace:wn,depthBuffer:t})}function Tc(n,e,t){return new $t({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Tn,blending:ho,depthTest:!1,depthWrite:!1})}function aA(){return Tc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Py}u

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
	`)}function lA(){return Tc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ly}},`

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
	`)}function cA(){return Tc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iA}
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
	`)}function uy(){return Tc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hy(){return Tc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uA(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Oh||f===Uh)if(e.has(d)){let x=e.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new wc(x.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===Oh||f===Uh,v=f===po||f===Pa;if(x||v){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new wd(n)),m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return x&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new wd(n)),m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Oh?d.mapping=po:f===Uh&&(d.mapping=Pa),d}function l(d){let f=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function hA(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&eo("WebGLRenderer: "+i+" extension not supported."),s}}}function dA(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(x){let v=x.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function h(x){let v=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?$l:Yl,b=new w(Math.ceil(y/3)*6,1),A=b.array;if(v!==null){let _=v.array;p=v.version;for(let T=0,O=0;T<y;T+=3){let I=_[T+0],U=_[T+1],B=_[T+2];A[O++]=I,A[O++]=U,A[O++]=U,A[O++]=B,A[O++]=B,A[O++]=I}}else{p=m.version;for(let _=0,T=0;_<y;_+=3){let O=_+0,I=_+1,U=_+2;A[T++]=O,A[T++]=I,A[T++]=I,A[T++]=U,A[T++]=U,A[T++]=O}}b.version=p;let E=r.get(x);E&&e.remove(E),r.set(x,b)}function d(x){let v=r.get(x);if(v){let m=x.index;m!==null&&v.version<m.version&&h(x)}else h(x);return r.get(x)}function f(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function fA(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function pA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function mA(n,e,t){let i=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let O=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),x===!0&&(w=2),v===!0&&(w=3);let b=a.attributes.position.count*w,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*A*4*h),_=new Xl(E,b,A,h);_.type=si,_.needsUpdate=!0;let T=w*4;for(let I=0;I<h;I++){let U=m[I],B=p[I],W=y[I],N=b*A*4*I;for(let X=0;X<U.count;X++){let Z=X*T;f===!0&&(s.fromBufferAttribute(U,X),E[N+Z+0]=s.x,E[N+Z+1]=s.y,E[N+Z+2]=s.z,E[N+Z+3]=0),x===!0&&(s.fromBufferAttribute(B,X),E[N+Z+4]=s.x,E[N+Z+5]=s.y,E[N+Z+6]=s.z,E[N+Z+7]=0),v===!0&&(s.fromBufferAttribute(W,X),E[N+Z+8]=s.x,E[N+Z+9]=s.y,E[N+Z+10]=s.z,E[N+Z+11]=W.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new ie(b,A)},i.set(a,d),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function gA(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var xA={[om]:"LINEAR_TONE_MAPPING",[am]:"REINHARD_TONE_MAPPING",[lm]:"CINEON_TONE_MAPPING",[cm]:"ACES_FILMIC_TONE_MAPPING",[hm]:"AGX_TONE_MAPPING",[dm]:"NEUTRAL_TONE_MAPPING",[um]:"CUSTOM_TONE_MAPPING"};function _A(n,e,t,i,s,r){let o=new Hn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new zt;u.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new yt([0,2,0,0,2,0],2));let h=new wh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Oe(u,h),f=new is(-1,1,1,-1,0,1),x=null,v=null,m=!1,p,y=null,w=[],b=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),l!==null&&l.setSize(A,E);for(let _=0;_<w.length;_++){let T=w[_];T.setSize&&T.setSize(A,E)}},this.setEffects=function(A){w=A,b=w.length>0&&w[0].isRenderPass===!0;let E=o.width,_=o.height;w.length>0&&a===null&&(a=new Hn(E,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(E,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&w.some(O=>O.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Bs(E,_),r===!0&&(c.format=qs,c.type=go)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let O=0;O<w.length;O++){let I=w[O];I.setSize&&I.setSize(E,_),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(A,E){if(m||A.toneMapping===os&&w.length===0)return!1;if(y=E,E!==null){let _=E.width,T=E.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return b===!1&&A.setRenderTarget(o),p=A.toneMapping,A.toneMapping=os,!0},this.hasRenderPass=function(){return b},this.end=function(A,E){A.toneMapping=p,m=!0;let _=o,T=a;for(let O=0;O<w.length;O++){let I=w[O];I.enabled!==!1&&(I.render(A,T,_,E),I.needsSwap!==!1&&(_=T,T=T===a?l:a))}if(x!==A.outputColorSpace||v!==A.toneMapping){x=A.outputColorSpace,v=A.toneMapping,h.defines={},ot.getTransfer(x)===_t&&(h.defines.SRGB_TRANSFER="");let O=xA[v];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Ny=new an,Dy=new Bs(1,1),Oy=new tc(1),Uy=new Xl,Fy=new _h,ky=new ec,dy=[],fy=[],py=new Float32Array(16),my=new Float32Array(9),gy=new Float32Array(4);function Ua(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=dy[s];if(r===void 0&&(r=new Float32Array(s),dy[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ed(n,e){let t=fy[e];t===void 0&&(t=new Int32Array(e),fy[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function bA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function MA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function SA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;gy.set(i),n.uniformMatrix2fv(this.addr,!1,gy),cn(t,i)}}function wA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;my.set(i),n.uniformMatrix3fv(this.addr,!1,my),cn(t,i)}}function TA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;py.set(i),n.uniformMatrix4fv(this.addr,!1,py),cn(t,i)}}function EA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function AA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function RA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function CA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function IA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function PA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function LA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function NA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function Ad(n){return n.version===0&&(n.compareFunction=Sm,n.needsUpdate=!0),n}function DA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ad(Dy):r=Ny,t.setTexture2D(e||r,s)}function OA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Fy,s)}function UA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ad(Oy):r=ky,t.setTextureCube(e||r,s)}function FA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Uy,s)}function kA(n){switch(n){case 5126:return yA;case 35664:return vA;case 35665:return bA;case 35666:return MA;case 35674:return SA;case 35675:return wA;case 35676:return TA;case 5124:case 35670:return EA;case 35667:case 35671:return AA;case 35668:case 35672:return RA;case 35669:case 35673:return CA;case 5125:return IA;case 36294:return PA;case 36295:return LA;case 36296:return NA;case 35678:case 36198:case 36298:case 36306:case 35682:return DA;case 35679:case 36299:case 36307:return OA;case 35680:case 36300:case 36308:case 36293:return UA;case 36289:case 36303:case 36311:case 36292:return FA}}function BA(n,e){n.uniform1fv(this.addr,e)}function zA(n,e){let t=Ua(e,this.size,2);n.uniform2fv(this.addr,t)}function HA(n,e){let t=Ua(e,this.size,3);n.uniform3fv(this.addr,t)}function GA(n,e){let t=Ua(e,this.size,4);n.uniform4fv(this.addr,t)}function VA(n,e){let t=Ua(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function WA(n,e){let t=Ua(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function XA(n,e){let t=Ua(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qA(n,e){n.uniform1iv(this.addr,e)}function YA(n,e){n.uniform2iv(this.addr,e)}function $A(n,e){n.uniform3iv(this.addr,e)}function KA(n,e){n.uniform4iv(this.addr,e)}function ZA(n,e){n.uniform1uiv(this.addr,e)}function JA(n,e){n.uniform2uiv(this.addr,e)}function jA(n,e){n.uniform3uiv(this.addr,e)}function QA(n,e){n.uniform4uiv(this.addr,e)}function eR(n,e,t){let i=this.cache,s=e.length,r=Ed(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ad(Dy):o=Ny;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function tR(n,e,t){let i=this.cache,s=e.length,r=Ed(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Fy,r[o])}function nR(n,e,t){let i=this.cache,s=e.length,r=Ed(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ad(Oy):o=ky;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function iR(n,e,t){let i=this.cache,s=e.length,r=Ed(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Uy,r[o])}function sR(n){switch(n){case 5126:return BA;case 35664:return zA;case 35665:return HA;case 35666:return GA;case 35674:return VA;case 35675:return WA;case 35676:return XA;case 5124:case 35670:return qA;case 35667:case 35671:return YA;case 35668:case 35672:return $A;case 35669:case 35673:return KA;case 5125:return ZA;case 36294:return JA;case 36295:return jA;case 36296:return QA;case 35678:case 36198:case 36298:case 36306:case 35682:return eR;case 35679:case 36299:case 36307:return tR;case 35680:case 36300:case 36308:case 36293:return nR;case 36289:case 36303:case 36311:case 36292:return iR}}var Um=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kA(t.type)}},Fm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sR(t.type)}},km=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Dm=/(\w+)(\])?(\[|\.)?/g;function xy(n,e){n.seq.push(e),n.map[e.id]=e}function rR(n,e,t){let i=n.name,s=i.length;for(Dm.lastIndex=0;;){let r=Dm.exec(i),o=Dm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xy(t,c===void 0?new Um(a,n,e):new Fm(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new km(a),xy(t,h)),t=h}}}var Oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);rR(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function _y(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var oR=37297,aR=0;function lR(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var yy=new Ke;function cR(n){ot._getMatrix(yy,ot.workingColorSpace,n);let e=`mat3( ${yy.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Vl:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+lR(n.getShaderSource(e),a)}else return r}function uR(n,e){let t=cR(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hR={[om]:"Linear",[am]:"Reinhard",[lm]:"Cineon",[cm]:"ACESFilmic",[hm]:"AgX",[dm]:"Neutral",[um]:"Custom"};function dR(n,e){let t=hR[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sd=new L;function fR(){ot.getLuminanceCoefficients(Sd);let n=Sd.x.toFixed(4),e=Sd.y.toFixed(4),t=Sd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sc).join(`
`)}function mR(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gR(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Sc(n){return n!==""}function by(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function My(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bm(n){return n.replace(xR,_R)}function _R(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bm(t)}var yR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sy(n){return n.replace(yR,vR)}function vR(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wy(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var bR={[fc]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};function MR(n){return bR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SR={[Pa]:"ENVMAP_MODE_REFRACTION"};function wR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":SR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var TR={[rm]:"ENVMAP_BLENDING_MULTIPLY",[H_]:"ENVMAP_BLENDING_MIX",[G_]:"ENVMAP_BLENDING_ADD"};function ER(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":TR[n.combine]||"ENVMAP_BLENDING_NONE"}function AR(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=MR(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=wR(t),h=ER(t),d=pR(t),f=mR(r),x=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sc).join(`
`),m.length>0&&(m+=`
`)):(v=[wy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sc).join(`
`),m=[wy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?rt.tonemapping_pars_fragment:"",t.toneMapping!==os?dR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,uR("linearToOutputTexel",t.outputColorSpace),fR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sc).join(`
`)),o=Bm(o),o=by(o,t),o=My(o,t),a=Bm(a),a=by(a,t),a=My(a,t),o=Sy(o),a=Sy(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+v+o,w=p+m+a,b=_y(s,s.VERTEX_SHADER,y),A=_y(s,s.FRAGMENT_SHADER,w);s.attachShader(x,b),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(b)||"",W=s.getShaderInfoLog(A)||"",N=U.trim(),X=B.trim(),Z=W.trim(),q=!0,ae=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,A);else{let K=vy(s,b,"vertex"),se=vy(s,A,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+K+`
`+se)}else N!==""?ze("WebGLProgram: Program Info Log:",N):(X===""||Z==="")&&(ae=!1);ae&&(I.diagnostics={runnable:q,programLog:N,vertexShader:{log:X,prefix:v},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(b),s.deleteShader(A),_=new Oa(s,x),T=gR(s,x)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,oR)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aR++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=A,this}var RR=0,zm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hm(e),t.set(e,i)),i}},Hm=class{constructor(e){this.id=RR++,this.code=e,this.usedTimes=0}};function CR(n){return n===Mr||n===_c||n===yc}function IR(n,e,t,i,s,r){let o=new _a,a=new zm,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,T,O,I,U,B){let W=I.fog,N=U.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=e.get(_.envMap||X,Z),ae=d[_.type],K=i.precision;_.precision!==null&&(K=i.getMaxPrecision(_.precision),K!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));let se=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,re=se!==void 0?se.length:0,ke=0;N.morphAttributes.position!==void 0&&(ke=1),N.morphAttributes.normal!==void 0&&(ke=2),N.morphAttributes.color!==void 0&&(ke=3);let Je,Q,Se,Le;if(ae){let be=cs[ae];Je=be.vertexShader,Q=be.fragmentShader}else{Je=_.vertexShader,Q=_.fragmentShader;let be=a.getVertexShaderStage(_),Mt=a.getFragmentShaderStage(_);a.update(_,be,Mt),Se=be.id,Le=Mt.id}let We=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),et=U.isInstancedMesh===!0,jt=U.isBatchedMesh===!0,qe=!!_.map,bt=!!_.matcap,At=!!q,ut=At&&q.isPMREMTexture===!0,bn=!!_.aoMap,sn=!!_.lightMap,Yn=!!_.bumpMap&&_.wireframe===!1,Gt=!!_.normalMap,Zi=!!_.displacementMap,mn=!!_.emissiveMap,fi=!!_.metalnessMap,pi=!!_.roughnessMap,mi=_.anisotropy>0,k=_.clearcoat>0,gi=_.diffuseRoughness>0,kt=_.dispersion>0,Bt=_.retroreflectivity>0,ye=_.iridescence>0,rn=_.sheen>0,Xe=_.transmission>0,Ze=mi&&!!_.anisotropyMap,R=k&&!!_.clearcoatMap,M=k&&!!_.clearcoatNormalMap,H=k&&!!_.clearcoatRoughnessMap,oe=gi&&!!_.diffuseRoughnessMap,te=ye&&!!_.iridescenceMap,de=ye&&!!_.iridescenceThicknessMap,xe=rn&&!!_.sheenColorMap,J=rn&&!!_.sheenRoughnessMap,j=!!_.specularMap,pe=!!_.specularColorMap,P=!!_.specularIntensityMap,ee=Xe&&!!_.transmissionMap,$=Xe&&!!_.thicknessMap,me=!!_.gradientMap,he=!!_.alphaMap,fe=_.alphaTest>0,He=!!_.alphaHash,st=!!_.extensions,le=os;_.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(le=n.toneMapping);let Ve=ut?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,it={shaderID:ae,shaderType:_.type,shaderName:_.name,vertexShader:Je,fragmentShader:Q,defines:_.defines,customVertexShaderID:Se,customFragmentShaderID:Le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:jt,batchingColor:jt&&U._colorsTexture!==null,instancing:et,instancingColor:et&&U.instanceColor!==null,instancingMorph:et&&U.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qe,matcap:bt,envMap:At,envMapMode:At&&q.mapping,envMapPMREM:ut,envMapMaxLod:ut?Ve.length-1:null,envMapSize:ut?Ve[0].width:null,aoMap:bn,lightMap:sn,bumpMap:Yn,normalMap:Gt,displacementMap:Zi,emissiveMap:mn,normalMapObjectSpace:Gt&&_.normalMapType===q_,normalMapTangentSpace:Gt&&_.normalMapType===bc,packedNormalMap:Gt&&_.normalMapType===bc&&CR(_.normalMap.format),metalnessMap:fi,roughnessMap:pi,anisotropy:mi,anisotropyMap:Ze,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:gi,diffuseRoughnessMap:oe,dispersion:kt,retroreflection:Bt,iridescence:ye,iridescenceMap:te,iridescenceThicknessMap:de,sheen:rn,sheenColorMap:xe,sheenRoughnessMap:J,specularMap:j,specularColorMap:pe,specularIntensityMap:P,transmission:Xe,transmissionMap:ee,thicknessMap:$,gradientMap:me,opaque:_.transparent===!1&&_.blending===Ia&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:fe,alphaHash:He,combine:_.combine,mapUv:qe&&f(_.map.channel),aoMapUv:bn&&f(_.aoMap.channel),lightMapUv:sn&&f(_.lightMap.channel),bumpMapUv:Yn&&f(_.bumpMap.channel),normalMapUv:Gt&&f(_.normalMap.channel),displacementMapUv:Zi&&f(_.displacementMap.channel),emissiveMapUv:mn&&f(_.emissiveMap.channel),metalnessMapUv:fi&&f(_.metalnessMap.channel),roughnessMapUv:pi&&f(_.roughnessMap.channel),anisotropyMapUv:Ze&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:j&&f(_.specularMap.channel),specularColorMapUv:pe&&f(_.specularColorMap.channel),specularIntensityMapUv:P&&f(_.specularIntensityMap.channel),transmissionMapUv:ee&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:he&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Gt||mi),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(qe||he),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ke,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:B.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:qe&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:mn&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Mi,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||jt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function v(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)T.push(O),T.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(m(T,_),p(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function p(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let T=d[_.type],O;if(T){let I=cs[T];O=ry.clone(I.uniforms)}else O=_.uniforms;return O}function w(_,T){let O=u.get(T);return O!==void 0?++O.usedTimes:(O=new AR(n,T,_,s),c.push(O),u.set(T,O)),O}function b(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function E(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:E}}function PR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function LR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ty(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ey(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,x,v,m,p){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=x,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=p),e++,y}function l(d,f,x,v,m,p,y){y.reversedDepth===!0&&(m=-m);let w=a(d,f,x,v,m,p);x.transmission>0?i.push(w):x.transparent===!0?s.push(w):t.push(w)}function c(d,f,x,v,m,p){let y=a(d,f,x,v,m,p);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||LR),i.length>1&&i.sort(f||Ty),s.length>1&&s.sort(f||Ty)}function h(){for(let d=e,f=n.length;d<f;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function NR(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Ey,n.set(i,[o])):s>=r.length?(o=new Ey,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function DR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new ue};break;case"SpotLight":t={position:new L,direction:new L,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function OR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var UR=0;function FR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kR(n){let e=new DR,t=OR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new $e,o=new $e;function a(c){let u=0,h=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,x=0,v=0,m=0,p=0,y=0,w=0,b=0,A=0,E=0,_=0,T=0,O=0,I=0;c.sort(FR);for(let B=0,W=c.length;B<W;B++){let N=c[B],X=N.color,Z=N.intensity,q=N.distance,ae=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Mr?ae=N.shadow.map.texture:ae=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=X.r*Z,h+=X.g*Z,d+=X.b*Z;else if(N.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(N.sh.coefficients[K],Z);I++}else if(N.isSunLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let se=N.shadow,re=t.get(N);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),i.sunShadow[x]=re,i.sunShadowMap[x]=ae;let ke=se.getViewportCount();for(let Je=0;Je<ke;Je++)i.sunShadowMatrix[v+Je]=se.getMatrix(Je),i.sunShadowCascade[v+Je]=se._cascadeData[Je];v+=ke,x++}i.sun[f]=K,f++}else if(N.isDirectionalLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let se=N.shadow,re=t.get(N);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize=se.mapSize,i.directionalShadow[m]=re,i.directionalShadowMap[m]=ae,i.directionalShadowMatrix[m]=N.shadow.matrix,A++}i.directional[m]=K,m++}else if(N.isSpotLight){let K=e.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(X).multiplyScalar(Z),K.distance=q,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,i.spot[y]=K;let se=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,se.updateMatrices(N),N.castShadow&&O++),i.spotLightMatrix[y]=se.matrix,N.castShadow){let re=t.get(N);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize=se.mapSize,i.spotShadow[y]=re,i.spotShadowMap[y]=ae,_++}y++}else if(N.isRectAreaLight){let K=e.get(N);K.color.copy(X).multiplyScalar(Z),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),i.rectArea[w]=K,w++}else if(N.isPointLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let se=N.shadow,re=t.get(N);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize=se.mapSize,re.shadowCameraNear=se.camera.near,re.shadowCameraFar=se.camera.far,i.pointShadow[p]=re,i.pointShadowMap[p]=ae,i.pointShadowMatrix[p]=N.shadow.matrix,E++}i.point[p]=K,p++}else if(N.isHemisphereLight){let K=e.get(N);K.skyColor.copy(N.color).multiplyScalar(Z),K.groundColor.copy(N.groundColor).multiplyScalar(Z),i.hemi[b]=K,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let U=i.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==y||U.rectAreaLength!==w||U.hemiLength!==b||U.numSunShadows!==x||U.numDirectionalShadows!==A||U.numPointShadows!==E||U.numSpotShadows!==_||U.numSpotMaps!==T||U.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=p,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-O,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=I,U.sunLength=f,U.directionalLength=m,U.pointLength=p,U.spotLength=y,U.rectAreaLength=w,U.hemiLength=b,U.numSunShadows=x,U.numDirectionalShadows=A,U.numPointShadows=E,U.numSpotShadows=_,U.numSpotMaps=T,U.numLightProbes=I,i.version=UR++)}function l(c,u){let h=0,d=0,f=0,x=0,v=0,m=0,p=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let b=c[y];if(b.isSunLight){let A=i.sun[h];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),h++}else if(b.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(b.isSpotLight){let A=i.spot[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),x++}else if(b.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function Ay(n){let e=new kR(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function BR(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ay(n),e.set(s,[a])):r>=o.length?(a=new Ay(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var zR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HR=`uniform sampler2D shadow_pass;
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
}`,GR=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],VR=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Ry=new $e,Mc=new L,Om=new L;function WR(n,e,t){let i=new vr,s=new ie,r=new ie,o=new St,a=new Th,l=new Eh,c={},u=t.maxTextureSize,h={[ss]:Tn,[Tn]:ss,[Mi]:Mi},d=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:zR,fragmentShader:HR}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new zt;x.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Oe(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let p=this.type;this.render=function(E,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===M_&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fc);let O=n.getRenderTarget(),I=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ho),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let W=p!==this.type;W&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=E.length;N<X;N++){let Z=E[N],q=Z.shadow;if(q===void 0){ze("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ae=q.getFrameExtents();s.multiply(ae),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,q.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=K,q.map===null||W===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ca){if(Z.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Hn(s.x,s.y,{format:Mr,type:ri,minFilter:on,magFilter:on,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new Bs(s.x,s.y,si),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=Us,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ft,q.map.depthTexture.magFilter=ft}else Z.isPointLight?(q.map=new wc(s.x),q.map.depthTexture=new tc(s.x,Fi)):(q.map=new Hn(s.x,s.y),q.map.depthTexture=new Bs(s.x,s.y,Fi)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=Us,this.type===fc?(q.map.depthTexture.compareFunction=K?Mm:bm,q.map.depthTexture.minFilter=on,q.map.depthTexture.magFilter=on):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ft,q.map.depthTexture.magFilter=ft);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let se=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,T);let re=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:T.layers;for(let ke=0;ke<se;ke++){let Je=q.getCamera(ke);if(Z.isPointLight){let Q=q.camera,Se=q.matrix,Le=Z.distance||Q.far;Le!==Q.far&&(Q.far=Le,Q.updateProjectionMatrix()),Mc.setFromMatrixPosition(Z.matrixWorld),Q.position.copy(Mc),Om.copy(Q.position),Om.add(GR[ke]),Q.up.copy(VR[ke]),Q.lookAt(Om),Q.updateMatrixWorld(),Se.makeTranslation(-Mc.x,-Mc.y,-Mc.z),Ry.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Ry,Q.coordinateSystem,Q.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,ke),n.clear();else{ke===0&&(n.setRenderTarget(q.map),n.clear());let Q=q.getViewport(ke);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),B.viewport(o)}i=q.getFrustum(ke),b(_,T,Je,Z,re,this.type)}q.isPointLightShadow!==!0&&this.type===Ca&&y(q,T),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(O,I,U)};function y(E,_){let T=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Hn(s.x,s.y,{format:Mr,type:ri}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,T,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,T,f,v,null)}function w(E,_,T,O){let I=null,U=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)I=U;else if(I=T.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=I.uuid,W=_.uuid,N=c[B];N===void 0&&(N={},c[B]=N);let X=N[W];X===void 0&&(X=I.clone(),N[W]=X,_.addEventListener("dispose",A)),I=X}if(I.visible=_.visible,I.wireframe=_.wireframe,O===Ca?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:h[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=n.properties.get(I);B.light=T}return I}function b(E,_,T,O,I,U){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===Ca)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let N=e.update(E),X=E.material;if(Array.isArray(X)){let Z=N.groups;for(let q=0,ae=Z.length;q<ae;q++){let K=Z[q],se=X[K.materialIndex];if(se&&se.visible){let re=w(E,se,O,U);E.onBeforeShadow(n,E,_,T,N,re,K),n.renderBufferDirect(T,null,N,re,E,K),E.onAfterShadow(n,E,_,T,N,re,K)}}}else if(X.visible){let Z=w(E,X,O,U);E.onBeforeShadow(n,E,_,T,N,Z,null),n.renderBufferDirect(T,null,N,Z,E,null),E.onAfterShadow(n,E,_,T,N,Z,null)}}let W=E.children;for(let N=0,X=W.length;N<X;N++)b(W[N],_,T,O,I,U)}function A(E){E.target.removeEventListener("dispose",A);for(let T in c){let O=c[T],I=E.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function XR(n,e){function t(){let P=!1,ee=new St,$=null,me=new St(0,0,0,0);return{setMask:function(he){$!==he&&!P&&(n.colorMask(he,he,he,he),$=he)},setLocked:function(he){P=he},setClear:function(he,fe,He,st,le){le===!0&&(he*=st,fe*=st,He*=st),ee.set(he,fe,He,st),me.equals(ee)===!1&&(n.clearColor(he,fe,He,st),me.copy(ee))},reset:function(){P=!1,$=null,me.set(-1,0,0,0)}}}function i(){let P=!1,ee=!1,$=null,me=null,he=null;return{setReversed:function(fe){if(ee!==fe){let He=e.get("EXT_clip_control");fe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ee=fe;let st=he;he=null,this.setClear(st)}},getReversed:function(){return ee},setTest:function(fe){fe?we(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(fe){$!==fe&&!P&&(n.depthMask(fe),$=fe)},setFunc:function(fe){if(ee&&(fe=ny[fe]),me!==fe){switch(fe){case ch:n.depthFunc(n.NEVER);break;case uh:n.depthFunc(n.ALWAYS);break;case hh:n.depthFunc(n.LESS);break;case da:n.depthFunc(n.LEQUAL);break;case dh:n.depthFunc(n.EQUAL);break;case fh:n.depthFunc(n.GEQUAL);break;case ph:n.depthFunc(n.GREATER);break;case mh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=fe}},setLocked:function(fe){P=fe},setClear:function(fe){he!==fe&&(he=fe,ee&&(fe=1-fe),n.clearDepth(fe))},reset:function(){P=!1,$=null,me=null,he=null,ee=!1}}}function s(){let P=!1,ee=null,$=null,me=null,he=null,fe=null,He=null,st=null,le=null;return{setTest:function(Ve){P||(Ve?we(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(Ve){ee!==Ve&&!P&&(n.stencilMask(Ve),ee=Ve)},setFunc:function(Ve,it,be){($!==Ve||me!==it||he!==be)&&(n.stencilFunc(Ve,it,be),$=Ve,me=it,he=be)},setOp:function(Ve,it,be){(fe!==Ve||He!==it||st!==be)&&(n.stencilOp(Ve,it,be),fe=Ve,He=it,st=be)},setLocked:function(Ve){P=Ve},setClear:function(Ve){le!==Ve&&(n.clearStencil(Ve),le=Ve)},reset:function(){P=!1,ee=null,$=null,me=null,he=null,fe=null,He=null,st=null,le=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],v=null,m=!1,p=null,y=null,w=null,b=null,A=null,E=null,_=null,T=new ue(0,0,0),O=0,I=!1,U=null,B=null,W=null,N=null,X=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ae=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=ae>=1):K.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=ae>=2);let se=null,re={},ke=n.getParameter(n.SCISSOR_BOX),Je=n.getParameter(n.VIEWPORT),Q=new St().fromArray(ke),Se=new St().fromArray(Je);function Le(P,ee,$,me){let he=new Uint8Array(4),fe=n.createTexture();n.bindTexture(P,fe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<$;He++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ee+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return fe}let We={};We[n.TEXTURE_2D]=Le(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=Le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=Le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=Le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(n.DEPTH_TEST),o.setFunc(da),Yn(!1),Gt(Qp),we(n.CULL_FACE),bn(ho);function we(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function et(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function jt(P,ee){return d[P]!==ee?(n.bindFramebuffer(P,ee),d[P]=ee,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ee),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function qe(P,ee){let $=x,me=!1;if(P){$=f.get(ee),$===void 0&&($=[],f.set(ee,$));let he=P.textures;if($.length!==he.length||$[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,He=he.length;fe<He;fe++)$[fe]=n.COLOR_ATTACHMENT0+fe;$.length=he.length,me=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,me=!0);me&&n.drawBuffers($)}function bt(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let At={[fo]:n.FUNC_ADD,[w_]:n.FUNC_SUBTRACT,[T_]:n.FUNC_REVERSE_SUBTRACT};At[E_]=n.MIN,At[A_]=n.MAX;let ut={[R_]:n.ZERO,[C_]:n.ONE,[I_]:n.SRC_COLOR,[im]:n.SRC_ALPHA,[U_]:n.SRC_ALPHA_SATURATE,[D_]:n.DST_COLOR,[L_]:n.DST_ALPHA,[P_]:n.ONE_MINUS_SRC_COLOR,[sm]:n.ONE_MINUS_SRC_ALPHA,[O_]:n.ONE_MINUS_DST_COLOR,[N_]:n.ONE_MINUS_DST_ALPHA,[F_]:n.CONSTANT_COLOR,[k_]:n.ONE_MINUS_CONSTANT_COLOR,[B_]:n.CONSTANT_ALPHA,[z_]:n.ONE_MINUS_CONSTANT_ALPHA};function bn(P,ee,$,me,he,fe,He,st,le,Ve){if(P===ho){m===!0&&(et(n.BLEND),m=!1);return}if(m===!1&&(we(n.BLEND),m=!0),P!==S_){if(P!==p||Ve!==I){if((y!==fo||A!==fo)&&(n.blendEquation(n.FUNC_ADD),y=fo,A=fo),Ve)switch(P){case Ia:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rs:n.blendFunc(n.ONE,n.ONE);break;case tm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",P);break}else switch(P){case Ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tm:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nm:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",P);break}w=null,b=null,E=null,_=null,T.set(0,0,0),O=0,p=P,I=Ve}return}he=he||ee,fe=fe||$,He=He||me,(ee!==y||he!==A)&&(n.blendEquationSeparate(At[ee],At[he]),y=ee,A=he),($!==w||me!==b||fe!==E||He!==_)&&(n.blendFuncSeparate(ut[$],ut[me],ut[fe],ut[He]),w=$,b=me,E=fe,_=He),(st.equals(T)===!1||le!==O)&&(n.blendColor(st.r,st.g,st.b,le),T.copy(st),O=le),p=P,I=!1}function sn(P,ee){P.side===Mi?et(n.CULL_FACE):we(n.CULL_FACE);let $=P.side===Tn;ee&&($=!$),Yn($),P.blending===Ia&&P.transparent===!1?bn(ho):bn(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let me=P.stencilWrite;a.setTest(me),me&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),mn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yn(P){U!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),U=P)}function Gt(P){P!==v_?(we(n.CULL_FACE),P!==B&&(P===Qp?n.cullFace(n.BACK):P===b_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),B=P}function Zi(P){P!==W&&(q&&n.lineWidth(P),W=P)}function mn(P,ee,$){P?(we(n.POLYGON_OFFSET_FILL),(N!==ee||X!==$)&&(N=ee,X=$,o.getReversed()&&(ee=-ee,$=-$),n.polygonOffset(ee,$))):et(n.POLYGON_OFFSET_FILL)}function fi(P){P?we(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function pi(P){P===void 0&&(P=n.TEXTURE0+Z-1),se!==P&&(n.activeTexture(P),se=P)}function mi(P,ee,$){$===void 0&&(se===null?$=n.TEXTURE0+Z-1:$=se);let me=re[$];me===void 0&&(me={type:void 0,texture:void 0},re[$]=me),(me.type!==P||me.texture!==ee)&&(se!==$&&(n.activeTexture($),se=$),n.bindTexture(P,ee||We[P]),me.type=P,me.texture=ee)}function k(){let P=re[se];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function gi(){try{n.compressedTexImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function kt(){try{n.compressedTexImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Bt(){try{n.texSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function ye(){try{n.texSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function rn(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Ze(){try{n.texStorage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function R(){try{n.texStorage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function M(){try{n.texImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function H(){try{n.texImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function oe(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function te(P,ee){h[P]!==ee&&(n.pixelStorei(P,ee),h[P]=ee)}function de(P){Q.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function xe(P){Se.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Se.copy(P))}function J(P,ee){let $=c.get(ee);$===void 0&&($=new WeakMap,c.set(ee,$));let me=$.get(P);me===void 0&&(me=n.getUniformBlockIndex(ee,P.name),n.uniformBlockBinding(ee,me,me),$.set(P,me))}function j(P,ee,$){let he=c.get(ee).get(P);l[he]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,$),l[he]=$)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},se=null,re={},d={},l={},f=new WeakMap,x=[],v=null,m=!1,p=null,y=null,w=null,b=null,A=null,E=null,_=null,T=new ue(0,0,0),O=0,I=!1,U=null,B=null,W=null,N=null,X=null,Q.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:we,disable:et,bindFramebuffer:jt,drawBuffers:qe,useProgram:bt,setBlending:bn,setMaterial:sn,setFlipSided:Yn,setCullFace:Gt,setLineWidth:Zi,setPolygonOffset:mn,setScissorTest:fi,activeTexture:pi,bindTexture:mi,unbindTexture:k,compressedTexImage2D:gi,compressedTexImage3D:kt,texImage2D:M,texImage3D:H,pixelStorei:te,getParameter:oe,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Ze,texStorage3D:R,texSubImage2D:Bt,texSubImage3D:ye,compressedTexSubImage2D:rn,compressedTexSubImage3D:Xe,scissor:de,viewport:xe,reset:pe}}function qR(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,v=new FinalizationRegistry(R=>x.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,M){return m?new OffscreenCanvas(R,M):ma("canvas")}function y(R,M,H){let oe=1,te=Ze(R);if((te.width>H||te.height>H)&&(oe=H/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let de=Math.floor(oe*te.width),xe=Math.floor(oe*te.height);d===void 0&&(d=p(de,xe));let J=M?p(de,xe):d;return J.width=de,J.height=xe,J.getContext("2d").drawImage(R,0,0,de,xe),ze("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+xe+")."),J}else return"data"in R&&ze("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function w(R){return R.generateMipmaps}function b(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,M,H,oe,te,de=!1){if(R!==null){if(n[R]!==void 0)return n[R];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;oe&&(xe=e.get("EXT_texture_norm16"),xe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8),H===n.UNSIGNED_SHORT&&xe&&(J=xe.R16_EXT),H===n.SHORT&&xe&&(J=xe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),M===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8),H===n.UNSIGNED_SHORT&&xe&&(J=xe.RG16_EXT),H===n.SHORT&&xe&&(J=xe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_SHORT&&xe&&(J=xe.RGB16_EXT),H===n.SHORT&&xe&&(J=xe.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let j=de?Vl:ot.getTransfer(te);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=j===_t?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&xe&&(J=xe.RGBA16_EXT),H===n.SHORT&&xe&&(J=xe.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(R,M){let H;return R?M===null||M===Fi||M===go?H=n.DEPTH24_STENCIL8:M===si?H=n.DEPTH32F_STENCIL8:M===Na&&(H=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fi||M===go?H=n.DEPTH_COMPONENT24:M===si?H=n.DEPTH_COMPONENT32F:M===Na&&(H=n.DEPTH_COMPONENT16),H}function T(R,M){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==ft&&R.minFilter!==on?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function O(R){let M=new WeakRef(R);i.get(R).__ref=M,x.add(M),v.register(R,M,M)}function I(R){let M=i.get(R).__ref;M!==void 0&&(x.delete(M),v.unregister(M))}function U(R){W(R.target)}function B(R){N(R.target)}function W(R){R.removeEventListener("dispose",U),I(R),Z(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function N(R){R.removeEventListener("dispose",B),I(R),ae(R)}function X(){for(let R of x){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):W(M))}x.clear(),h.clear()}function Z(R){let M=i.get(R);if(M.__webglInit===void 0)return;let H=R.source,oe=f.get(H);if(oe){let te=oe[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&q(R),Object.keys(oe).length===0&&f.delete(H)}i.remove(R)}function q(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let H=R.source,oe=f.get(H);delete oe[M.__cacheKey],o.memory.textures--}function ae(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&W(H),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let de=0;de<M.__webglFramebuffer[te].length;de++)n.deleteFramebuffer(M.__webglFramebuffer[te][de]);else n.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)n.deleteFramebuffer(M.__webglFramebuffer[te]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let oe=R.textures;for(let te=0,de=oe.length;te<de;te++){let xe=i.get(oe[te]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(oe[te])}i.remove(R)}let K=0;function se(){K=0}function re(){return K}function ke(R){K=R}function Je(){let R=K;return R>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,R}function Q(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Se(R,M){let H=i.get(R);if(R.isVideoTexture&&rn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let oe=R.image;if(oe===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{sn(H,R,M);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function Le(R,M){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){sn(H,R,M);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function We(R,M){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){sn(H,R,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function we(R,M){let H=i.get(R);if(R.version>0&&H.__version!==R.version){Yn(H,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}let et={[gr]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[fa]:n.MIRRORED_REPEAT},jt={[ft]:n.NEAREST,[Fh]:n.NEAREST_MIPMAP_NEAREST,[mo]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[La]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},qe={[$_]:n.NEVER,[Sm]:n.ALWAYS,[K_]:n.LESS,[bm]:n.LEQUAL,[Z_]:n.EQUAL,[Mm]:n.GEQUAL,[J_]:n.GREATER,[j_]:n.NOTEQUAL};function bt(R,M){if(M.type===si&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===on||M.magFilter===La||M.magFilter===mo||M.magFilter===Si||M.minFilter===on||M.minFilter===La||M.minFilter===mo||M.minFilter===Si)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,et[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,et[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,et[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,jt[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,jt[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,qe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ft||M.minFilter!==mo&&M.minFilter!==Si||M.type===si&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function At(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",U),O(M));let oe=M.source,te=f.get(oe);te===void 0&&(te={},f.set(oe,te));let de=Q(M);if(de!==R.__cacheKey){te[de]===void 0&&(te[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),te[de].usedTimes++;let xe=te[R.__cacheKey];xe!==void 0&&(te[R.__cacheKey].usedTimes--,xe.usedTimes===0&&q(M)),R.__cacheKey=de,R.__webglTexture=te[de].texture}return H}function ut(R,M,H){return Math.floor(Math.floor(R/H)/M)}function bn(R,M,H,oe){let de=R.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,oe,M.data);else{de.sort((P,ee)=>P.start-ee.start);let xe=0;for(let P=1;P<de.length;P++){let ee=de[xe],$=de[P],me=ee.start+ee.count,he=ut($.start,M.width,4),fe=ut(ee.start,M.width,4);$.start<=me+1&&he===fe&&ut($.start+$.count-1,M.width,4)===he?ee.count=Math.max(ee.count,$.start+$.count-ee.start):(++xe,de[xe]=$)}de.length=xe+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let P=0,ee=de.length;P<ee;P++){let $=de[P],me=Math.floor($.start/4),he=Math.ceil($.count/4),fe=me%M.width,He=Math.floor(me/M.width),st=he,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,He),t.texSubImage2D(n.TEXTURE_2D,0,fe,He,st,le,H,oe,M.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function sn(R,M,H){let oe=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=n.TEXTURE_3D);let te=At(R,M),de=M.source;t.bindTexture(oe,R.__webglTexture,n.TEXTURE0+H);let xe=i.get(de);if(de.version!==xe.__version||te===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let le=ot.getPrimaries(ot.workingColorSpace),Ve=M.colorSpace===Ys?null:ot.getPrimaries(M.colorSpace),it=M.colorSpace===Ys||le===Ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let j=y(M.image,!1,s.maxTextureSize);j=Xe(M,j);let pe=r.convert(M.format,M.colorSpace),P=r.convert(M.type),ee=E(M.internalFormat,pe,P,M.normalized,M.colorSpace,M.isVideoTexture);bt(oe,M);let $,me=M.mipmaps,he=M.isVideoTexture!==!0,fe=xe.__version===void 0||te===!0,He=de.dataReady,st=T(M,j);if(M.isDepthTexture)ee=_(M.format===qs,M.type),fe&&(he?t.texStorage2D(n.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,pe,P,null));else if(M.isDataTexture)if(me.length>0){he&&fe&&t.texStorage2D(n.TEXTURE_2D,st,ee,me[0].width,me[0].height);for(let le=0,Ve=me.length;le<Ve;le++)$=me[le],he?He&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,$.width,$.height,pe,P,$.data):t.texImage2D(n.TEXTURE_2D,le,ee,$.width,$.height,0,pe,P,$.data);M.generateMipmaps=!1}else he?(fe&&t.texStorage2D(n.TEXTURE_2D,st,ee,j.width,j.height),He&&bn(M,j,pe,P)):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,pe,P,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){he&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,ee,me[0].width,me[0].height,j.depth);for(let le=0,Ve=me.length;le<Ve;le++)if($=me[le],M.format!==wi)if(pe!==null)if(he){if(He)if(M.layerUpdates.size>0){let it=Nm($.width,$.height,M.format,M.type);for(let be of M.layerUpdates){let Mt=$.data.subarray(be*it/$.data.BYTES_PER_ELEMENT,(be+1)*it/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,be,$.width,$.height,1,pe,Mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,$.width,$.height,j.depth,pe,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ee,$.width,$.height,j.depth,0,$.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?He&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,$.width,$.height,j.depth,pe,P,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ee,$.width,$.height,j.depth,0,pe,P,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{he&&fe&&t.texStorage2D(n.TEXTURE_2D,st,ee,me[0].width,me[0].height);for(let le=0,Ve=me.length;le<Ve;le++)$=me[le],M.format!==wi?pe!==null?he?He&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,$.width,$.height,pe,$.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ee,$.width,$.height,0,$.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?He&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,$.width,$.height,pe,P,$.data):t.texImage2D(n.TEXTURE_2D,le,ee,$.width,$.height,0,pe,P,$.data)}else if(M.isDataArrayTexture)if(he){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,ee,j.width,j.height,j.depth),He)if(M.layerUpdates.size>0){let le=Nm(j.width,j.height,M.format,M.type);for(let Ve of M.layerUpdates){let it=j.data.subarray(Ve*le/j.data.BYTES_PER_ELEMENT,(Ve+1)*le/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ve,j.width,j.height,1,pe,P,it)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pe,P,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,pe,P,j.data);else if(M.isData3DTexture)he?(fe&&t.texStorage3D(n.TEXTURE_3D,st,ee,j.width,j.height,j.depth),He&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pe,P,j.data)):t.texImage3D(n.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,pe,P,j.data);else if(M.isFramebufferTexture){if(fe)if(he)t.texStorage2D(n.TEXTURE_2D,st,ee,j.width,j.height);else{let le=j.width,Ve=j.height;for(let it=0;it<st;it++)t.texImage2D(n.TEXTURE_2D,it,ee,le,Ve,0,pe,P,null),le>>=1,Ve>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),j.parentNode!==le){le.appendChild(j),h.add(M),le.onpaint=Ve=>{let it=Ve.changedElements;for(let be of h)it.includes(be.image)&&(be.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let it=n.RGBA,be=n.RGBA,Mt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,it,be,Mt,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(he&&fe){let le=Ze(me[0]);t.texStorage2D(n.TEXTURE_2D,st,ee,le.width,le.height)}for(let le=0,Ve=me.length;le<Ve;le++)$=me[le],he?He&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,pe,P,$):t.texImage2D(n.TEXTURE_2D,le,ee,pe,P,$);M.generateMipmaps=!1}else if(he){if(fe){let le=Ze(j);t.texStorage2D(n.TEXTURE_2D,st,ee,le.width,le.height)}He&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,P,j)}else t.texImage2D(n.TEXTURE_2D,0,ee,pe,P,j);w(M)&&M.mipmapsAutoUpdate===!0&&b(oe),xe.__version=de.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Yn(R,M,H){if(M.image.length!==6)return;let oe=At(R,M),te=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let de=i.get(te);if(te.version!==de.__version||oe===!0){t.activeTexture(n.TEXTURE0+H);let xe=ot.getPrimaries(ot.workingColorSpace),J=M.colorSpace===Ys?null:ot.getPrimaries(M.colorSpace),j=M.colorSpace===Ys||xe===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pe=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,ee=[];for(let be=0;be<6;be++)!pe&&!P?ee[be]=y(M.image[be],!0,s.maxCubemapSize):ee[be]=P?M.image[be].image:M.image[be],ee[be]=Xe(M,ee[be]);let $=ee[0],me=r.convert(M.format,M.colorSpace),he=r.convert(M.type),fe=E(M.internalFormat,me,he,M.normalized,M.colorSpace),He=M.isVideoTexture!==!0,st=de.__version===void 0||oe===!0,le=te.dataReady,Ve=T(M,$);bt(n.TEXTURE_CUBE_MAP,M);let it;if(M.isDepthTexture){if(fe=_(M.format===qs,M.type),st)if(He)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,$.width,$.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,$.width,$.height,0,me,he,null)}else if(pe){He&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ve,fe,$.width,$.height);for(let be=0;be<6;be++){it=ee[be].mipmaps;for(let Mt=0;Mt<it.length;Mt++){let gn=it[Mt];M.format!==wi?me!==null?He?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,0,0,gn.width,gn.height,me,gn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,fe,gn.width,gn.height,0,gn.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,0,0,gn.width,gn.height,me,he,gn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,fe,gn.width,gn.height,0,me,he,gn.data)}}}else{if(it=M.mipmaps,He&&st){it.length>0&&Ve++;let be=Ze(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ve,fe,be.width,be.height)}for(let be=0;be<6;be++)if(P){He?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ee[be].width,ee[be].height,me,he,ee[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,ee[be].width,ee[be].height,0,me,he,ee[be].data);for(let Mt=0;Mt<it.length;Mt++){let lr=it[Mt].image[be].image;He?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,0,0,lr.width,lr.height,me,he,lr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,fe,lr.width,lr.height,0,me,he,lr.data)}}else{He?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,me,he,ee[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,me,he,ee[be]);for(let Mt=0;Mt<it.length;Mt++){let gn=it[Mt];He?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,0,0,me,he,gn.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,fe,me,he,gn.image[be])}}}w(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),de.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Gt(R,M,H,oe,te,de){let xe=r.convert(H.format,H.colorSpace),J=r.convert(H.type),j=E(H.internalFormat,xe,J,H.normalized,H.colorSpace),pe=i.get(M),P=i.get(H);if(P.__renderTarget=M,!pe.__hasExternalTextures){let ee=Math.max(1,M.width>>de),$=Math.max(1,M.height>>de);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,de,j,ee,$,M.depth,0,xe,J,null):t.texImage2D(te,de,j,ee,$,0,xe,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ye(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,te,P.__webglTexture,0,Bt(M)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,te,P.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Zi(R,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let oe=M.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,de=_(M.stencilBuffer,te),xe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt(M),de,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt(M),de,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,de,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,R)}else{let oe=M.textures;for(let te=0;te<oe.length;te++){let de=oe[te],xe=r.convert(de.format,de.colorSpace),J=r.convert(de.type),j=E(de.internalFormat,xe,J,de.normalized,de.colorSpace);ye(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt(M),j,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt(M),j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mn(R,M,H){let oe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(M.depthTexture);te.__renderTarget=M;let de=oe?M.depthTexture.image[0]:M.depthTexture.image;(!te.__webglTexture||de.width!==M.width||de.height!==M.height)&&(de.width=M.width,de.height=M.height,M.depthTexture.needsUpdate=!0),oe?we(M.depthTexture,0):Se(M.depthTexture,0);let xe=te.__webglTexture,J=Bt(M),j=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,pe=M.depthTexture.format===qs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Us)ye(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,xe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,xe,0);else if(M.depthTexture.format===qs)ye(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,xe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fi(R){let M=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),oe){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=oe}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)mn(M.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?mn(M.__webglFramebuffer[0],R,0):mn(M.__webglFramebuffer,R,0);else if(H){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]===void 0)M.__webglDepthbuffer[oe]=n.createRenderbuffer(),Zi(M.__webglDepthbuffer[oe],R,!1);else{let te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,de)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Zi(M.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pi(R,M,H){let oe=i.get(R);M!==void 0&&Gt(oe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&fi(R)}function mi(R){let M=R.texture,H=i.get(R),oe=i.get(M);R.addEventListener("dispose",B),O(R);let te=R.textures,de=R.isWebGLCubeRenderTarget===!0,xe=te.length>1;if(xe||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=M.version,o.memory.textures++),de){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let j=0;j<M.mipmaps.length;j++)H.__webglFramebuffer[J][j]=n.createFramebuffer()}else H.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)H.__webglFramebuffer[J]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(xe)for(let J=0,j=te.length;J<j;J++){let pe=i.get(te[J]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ye(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let j=te[J];H.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let pe=r.convert(j.format,j.colorSpace),P=r.convert(j.type),ee=E(j.internalFormat,pe,P,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),$=Bt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,ee,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,H.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Zi(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),bt(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Gt(H.__webglFramebuffer[J][j],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else Gt(H.__webglFramebuffer[J],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let J=0,j=te.length;J<j;J++){let pe=te[J],P=i.get(pe),ee=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,P.__webglTexture),bt(ee,pe),Gt(H.__webglFramebuffer,R,pe,n.COLOR_ATTACHMENT0+J,ee,0),w(pe)&&b(ee)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,oe.__webglTexture),bt(J,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Gt(H.__webglFramebuffer[j],R,M,n.COLOR_ATTACHMENT0,J,j);else Gt(H.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,J,0);w(M)?b(J):M.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&fi(R)}function k(R){let M=R.textures;for(let H=0,oe=M.length;H<oe;H++){let te=M[H];if(w(te)&&te.mipmapsAutoUpdate===!0){let de=A(R),xe=i.get(te).__webglTexture;t.bindTexture(de,xe),b(de),t.unbindTexture()}}}let gi=[];function kt(R){if(R.samples>0){if(ye(R)===!1){let M=R.textures,H=R.width,oe=R.height,te=n.COLOR_BUFFER_BIT,de=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(R),J=M.length>1;if(J)for(let pe=0;pe<M.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<M.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let P=i.get(M[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,H,oe,0,0,H,oe,te,n.NEAREST),l===!0&&(gi.length=0,gi.push(n.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&gi.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let pe=0;pe<M.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let P=i.get(M[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Bt(R){return Math.min(s.maxSamples,R.samples)}function ye(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function rn(R){let M=o.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function Xe(R,M){let H=R.colorSpace,oe=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==wn&&H!==Ys&&(ot.getTransfer(H)===_t?(oe!==wi||te!==Zn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",H)),M}function Ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=se,this.getTextureUnits=re,this.setTextureUnits=ke,this.setTexture2D=Se,this.setTexture2DArray=Le,this.setTexture3D=We,this.setTextureCube=we,this.rebindTextures=pi,this.setupRenderTarget=mi,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=fi,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=ye,this.dispose=X}function YR(n,e){function t(i,s=Ys){let r,o=ot.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===Bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pm)return n.BYTE;if(i===mm)return n.SHORT;if(i===Na)return n.UNSIGNED_SHORT;if(i===kh)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===ri)return n.HALF_FLOAT;if(i===_m)return n.ALPHA;if(i===ym)return n.RGB;if(i===wi)return n.RGBA;if(i===Us)return n.DEPTH_COMPONENT;if(i===qs)return n.DEPTH_STENCIL;if(i===Hh)return n.RED;if(i===Gh)return n.RED_INTEGER;if(i===Mr)return n.RG;if(i===Vh)return n.RG_INTEGER;if(i===Wh)return n.RGBA_INTEGER;if(i===pc||i===mc||i===gc||i===xc)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xh||i===qh||i===Yh||i===$h)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kh||i===Zh||i===Jh||i===jh||i===Qh||i===_c||i===ed)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kh||i===Zh)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jh)return r.COMPRESSED_R11_EAC;if(i===Qh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_c)return r.COMPRESSED_RG11_EAC;if(i===ed)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===td||i===nd||i===id||i===sd||i===rd||i===od||i===ad||i===ld||i===cd||i===ud||i===hd||i===dd||i===fd||i===pd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===td)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nd)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===id)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sd)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rd)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===od)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ad)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ld)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cd)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ud)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hd)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dd)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fd)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pd)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===md||i===gd||i===xd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===md)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_d||i===yd||i===yc||i===vd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_d)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $R=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KR=`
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

}`,Gm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new nc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $t({vertexShader:$R,fragmentShader:KR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new It(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vm=class extends es{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,x=null,v=typeof XRWebGLBinding<"u",m=new Gm,p={},y=t.getContextAttributes(),w=null,b=null,A=[],E=[],_=new ie,T=null,O=null,I=new Sn;I.viewport=new St;let U=new Sn;U.viewport=new St;let B=[I,U],W=new Dh,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Se=A[Q];return Se===void 0&&(Se=new ya,A[Q]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(Q){let Se=A[Q];return Se===void 0&&(Se=new ya,A[Q]=Se),Se.getGripSpace()},this.getHand=function(Q){let Se=A[Q];return Se===void 0&&(Se=new ya,A[Q]=Se),Se.getHandSpace()};function Z(Q){let Se=E.indexOf(Q.inputSource);if(Se===-1)return;let Le=A[Se];Le!==void 0&&(Le.update(Q.inputSource,Q.frame,c||o),Le.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ae);for(let Q=0;Q<A.length;Q++){let Se=E[Q];Se!==null&&(E[Q]=null,A[Q].disconnect(Se))}N=null,X=null,m.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(w),f=null,d=null,h=null,s=null,b=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),O!==null){let Q=O.camera;Q.fov=O.fov,Q.zoom=O.zoom,Q.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,We=null,we=null;y.depth&&(we=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=y.stencil?qs:Us,We=y.stencil?go:Fi);let et={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(et),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Hn(d.textureWidth,d.textureHeight,{format:wi,type:Zn,depthTexture:new Bs(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Hn(f.framebufferWidth,f.framebufferHeight,{format:wi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(Q){for(let Se=0;Se<Q.removed.length;Se++){let Le=Q.removed[Se],We=E.indexOf(Le);We>=0&&(E[We]=null,A[We].disconnect(Le))}for(let Se=0;Se<Q.added.length;Se++){let Le=Q.added[Se],We=E.indexOf(Le);if(We===-1){for(let et=0;et<A.length;et++)if(et>=E.length){E.push(Le),We=et;break}else if(E[et]===null){E[et]=Le,We=et;break}if(We===-1)break}let we=A[We];we&&we.connect(Le)}}function K(Q,Se){Se===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Se.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Se=Q.near,Le=Q.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),W.near=U.near=I.near=Se,W.far=U.far=I.far=Le,(N!==W.near||X!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),N=W.near,X=W.far),W.layers.mask=Q.layers.mask|6,I.layers.mask=W.layers.mask&-5,U.layers.mask=W.layers.mask&-3;let We=Q.parent,we=W.cameras;K(W,We);for(let et=0;et<we.length;et++)K(we[et],We);W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&Q.isPerspectiveCamera&&(O={camera:Q,fov:Q.fov,zoom:Q.zoom}),se(Q,W,We)};function se(Q,Se,Le){Le===null?Q.matrix.copy(Se.matrixWorld):(Q.matrix.copy(Le.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Se.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Se.projectionMatrix),Q.projectionMatrixInverse.copy(Se.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=io*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(Q){return p[Q]};let re=null;function ke(Q,Se){if(u=Se.getViewerPose(c||o),x=Se,u!==null){let Le=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let We=!1;Le.length!==W.cameras.length&&(W.cameras.length=0,We=!0);for(let qe=0;qe<Le.length;qe++){let bt=Le[qe],At=null;if(f!==null)At=f.getViewport(bt);else{let bn=h.getViewSubImage(d,bt);At=bn.viewport,qe===0&&(e.setRenderTargetTextures(b,bn.colorTexture,bn.depthStencilTexture),e.setRenderTarget(b))}let ut=B[qe];ut===void 0&&(ut=new Sn,ut.layers.enable(qe),ut.viewport=new St,B[qe]=ut),ut.matrix.fromArray(bt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(bt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(At.x,At.y,At.width,At.height),qe===0&&(W.matrix.copy(ut.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),We===!0&&W.cameras.push(ut)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let qe=h.getDepthInformation(Le[0]);qe&&qe.isValid&&qe.texture&&m.init(qe,s.renderState)}if(we&&we.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let qe=0;qe<Le.length;qe++){let bt=Le[qe].camera;if(bt){let At=p[bt];At||(At=new nc,p[bt]=At);let ut=h.getCameraImage(bt);At.sourceTexture=ut}}}}for(let Le=0;Le<A.length;Le++){let We=E[Le],we=A[Le];We!==null&&we!==void 0&&we.update(We,Se,c||o)}re&&re(Q,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),x=null}let Je=new Cy;Je.setAnimationLoop(ke),this.setAnimationLoop=function(Q){re=Q},this.dispose=function(){}}},ZR=new $e,By=new Ke;By.set(-1,0,0,0,1,0,0,0,1);function JR(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Im(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,w,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),w=y.envMap,b=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(ZR.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(By),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jR(n,e,t,i){let s={},r={};function o(y,w){let b=w.program;i.uniformBlockBinding(y,b,s[y.id])}function a(y,w){let b=s[y.id];b===void 0&&(x(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let A=w.program;i.updateUBOMapping(y,A);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let w=n.createBuffer(),b=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],b=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,_=b.length;E<_;E++){let T=b[E];if(Array.isArray(T))for(let O=0,I=T.length;O<I;O++)u(T[O],E,O,A);else u(T,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,w,b,A){if(d(y,w,b,A)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let T=0;for(let O=0;O<_.length;O++){let I=_[O],U=v(I,!0);h(I,y.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function h(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function d(y,w,b,A){let E=y.value,_=w+"_"+b;if(Array.isArray(E)){A[_]===void 0&&(A[_]=[]);let T=A[_],O=!1;for(let I=0;I<E.length;I++)f(E[I],T,I)===!0&&(O=!0);return O}return f(E,A,_)}function f(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let A=w[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function x(y){let w=y.uniforms,b=0,A=16;for(let _=0,T=w.length;_<T;_++){let O=Array.isArray(w[_])?w[_]:[w[_]];for(let I=0,U=O.length;I<U;I++){let B=O[I],W=Array.isArray(B.value)?B.value:[B.value],N=Array.isArray(w[_])||Array.isArray(B.value),X=b;for(let q=0,ae=W.length;q<ae;q++){let K=W[q],se=v(K,N),re=b%A,ke=re%se.boundary,Je=re+ke;b+=ke,Je!==0&&A-Je<se.storage&&(b+=A-Je),q===0&&(X=b),b+=se.storage}let Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((b-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let E=b%A;return E>0&&(b+=A-E),y.__size=b,y.__cache={},this}function v(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let w=y.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var QR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function e2(){return ls===null&&(ls=new yr(QR,16,16,Mr,ri),ls.name="DFG_LUT",ls.minFilter=on,ls.magFilter=on,ls.wrapS=_i,ls.wrapT=_i,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var Td=class{constructor(e={}){let{canvas:t=Q_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Zn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let v=f,m=new Set([Wh,Vh,Gh]),p=new Set([Zn,Fi,Na,go,Bh,zh]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,E=null,_=[],T=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,B=null,W=null,N=null,X=null;this._outputColorSpace=Dt;let Z=0,q=0,ae=null,K=-1,se=null,re=new St,ke=new St,Je=null,Q=new ue(0),Se=0,Le=t.width,We=t.height,we=1,et=null,jt=null,qe=new St(0,0,Le,We),bt=new St(0,0,Le,We),At=!1,ut=new vr,bn=new yh,sn=!1,Yn=!1,Gt=new $e,Zi=new L,mn=new St,fi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pi=!1;function mi(){return ae===null?we:1}let k=i;function gi(S,D){return t.getContext(S,D)}let kt,Bt,ye,rn,Xe,Ze,R,M,H,oe,te,de,xe,J,j,pe,P,ee,$,me,he,fe,He;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",be,!1),k===null){let D="webgl2";if(k=gi(D,S),k===null)throw gi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(S){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ye("WebGLRenderer: "+S.message),S}function st(){kt=new hA(k),kt.init(),he=new YR(k,kt),Bt=new eA(k,kt,e,he),ye=new XR(k,kt),Bt.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),W=k.createFramebuffer(),N=k.createFramebuffer(),X=k.createFramebuffer(),rn=new pA(k),Xe=new PR,Ze=new qR(k,kt,ye,Xe,Bt,he,rn),R=new uA(I),M=new gw(k),fe=new jE(k,M),H=new dA(k,M,rn,fe),oe=new gA(k,H,M,fe,rn),ee=new mA(k,Bt,Ze),j=new tA(Xe),te=new IR(I,R,kt,Bt,fe,j),de=new JR(I,Xe),xe=new NR,J=new BR(kt),P=new JE(I,R,ye,oe,x,l),pe=new WR(I,oe,Bt),He=new jR(k,rn,Bt,ye),$=new QE(k,kt,rn),me=new fA(k,kt,rn),rn.programs=te.programs,I.capabilities=Bt,I.extensions=kt,I.properties=Xe,I.renderLists=xe,I.shadowMap=pe,I.state=ye,I.info=rn}v!==Zn&&(O=new _A(v,t.width,t.height,a,s,r));let le=new Vm(I,k);this.xr=le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=kt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=kt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(S){S!==void 0&&(we=S,this.setSize(Le,We,!1))},this.getSize=function(S){return S.set(Le,We)},this.setSize=function(S,D,V=!0){if(le.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=S,We=D,t.width=Math.floor(S*we),t.height=Math.floor(D*we),V===!0&&(t.style.width=S+"px",t.style.height=D+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Le*we,We*we).floor()},this.setDrawingBufferSize=function(S,D,V){Le=S,We=D,we=V,t.width=Math.floor(S*V),t.height=Math.floor(D*V),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(v===Zn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(re)},this.getViewport=function(S){return S.copy(qe)},this.setViewport=function(S,D,V,z){S.isVector4?qe.set(S.x,S.y,S.z,S.w):qe.set(S,D,V,z),ye.viewport(re.copy(qe).multiplyScalar(mi()).round())},this.getScissor=function(S){return S.copy(bt)},this.setScissor=function(S,D,V,z){S.isVector4?bt.set(S.x,S.y,S.z,S.w):bt.set(S,D,V,z),ye.scissor(ke.copy(bt).multiplyScalar(mi()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(S){ye.setScissorTest(At=S)},this.setOpaqueSort=function(S){et=S},this.setTransparentSort=function(S){jt=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,V=!0){let z=0;if(S){let G=!1;if(ae!==null){let _e=ae.texture.format;G=m.has(_e)}if(G){let _e=ae.texture.type,Pe=p.has(_e),ge=P.getClearColor(),Te=P.getClearAlpha(),Be=ge.r,je=ge.g,ht=ge.b;Pe?(y[0]=Be,y[1]=je,y[2]=ht,y[3]=Te,k.clearBufferuiv(k.COLOR,0,y)):(w[0]=Be,w[1]=je,w[2]=ht,w[3]=Te,k.clearBufferiv(k.COLOR,0,w))}else z|=k.COLOR_BUFFER_BIT}D&&(z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&k.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P.dispose(),xe.dispose(),J.dispose(),Ze.dispose(),Xe.dispose(),R.dispose(),oe.dispose(),H.dispose(),fe.dispose(),He.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",vx),le.removeEventListener("sessionend",bx),Yr.stop()};function Ve(S){S.preventDefault(),Wl("WebGLRenderer: Context Lost."),U=!0}function it(){Wl("WebGLRenderer: Context Restored."),U=!1;let S=rn.autoReset,D=pe.enabled,V=pe.autoUpdate,z=pe.needsUpdate,G=pe.type;st(),rn.autoReset=S,pe.enabled=D,pe.autoUpdate=V,pe.needsUpdate=z,pe.type=G}function be(S){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Mt(S){let D=S.target;D.removeEventListener("dispose",Mt),gn(D)}function gn(S){lr(S),Xe.remove(S)}function lr(S){let D=Xe.get(S).programs;D!==void 0&&(D.forEach(function(V){te.releaseProgram(V)}),S.isShaderMaterial&&te.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,V,z,G,_e){D===null&&(D=fi);let Pe=G.isMesh&&G.matrixWorld.determinantAffine()<0,ge=o1(S,D,V,z,G);ye.setMaterial(z,Pe);let Te=V.index,Be=1;if(z.wireframe===!0){if(Te=H.getWireframeAttribute(V),Te===void 0)return;Be=2}let je=V.drawRange,ht=V.attributes.position,Ne=je.start*Be,dt=(je.start+je.count)*Be;_e!==null&&(Ne=Math.max(Ne,_e.start*Be),dt=Math.min(dt,(_e.start+_e.count)*Be)),Te!==null?(Ne=Math.max(Ne,0),dt=Math.min(dt,Te.count)):ht!=null&&(Ne=Math.max(Ne,0),dt=Math.min(dt,ht.count));let Qt=dt-Ne;if(Qt<0||Qt===1/0)return;fe.setup(G,z,ge,V,Te);let Lt,Rt=$;if(Te!==null&&(Lt=M.get(Te),Rt=me,Rt.setIndex(Lt)),G.isMesh)z.wireframe===!0?(ye.setLineWidth(z.wireframeLinewidth*mi()),Rt.setMode(k.LINES)):Rt.setMode(k.TRIANGLES);else if(G.isLine){let En=z.linewidth;En===void 0&&(En=1),ye.setLineWidth(En*mi()),G.isLineSegments?Rt.setMode(k.LINES):G.isLineLoop?Rt.setMode(k.LINE_LOOP):Rt.setMode(k.LINE_STRIP)}else G.isPoints?Rt.setMode(k.POINTS):G.isSprite&&Rt.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let En=G._multiDrawStarts,De=G._multiDrawCounts,kn=G._multiDrawCount,xt=Te?M.get(Te).bytesPerElement:1,$r=Xe.get(z).currentProgram.getUniforms();for(let An=0;An<kn;An++)$r.setValue(k,"_gl_DrawID",An),Rt.render(En[An]/xt,De[An])}else if(G.isInstancedMesh)Rt.renderInstances(Ne,Qt,G.count);else if(V.isInstancedBufferGeometry){let En=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,De=Math.min(V.instanceCount,En);Rt.renderInstances(Ne,Qt,De)}else Rt.render(Ne,Qt)};function yx(S,D,V,z){B!==null&&S.isNodeMaterial&&B.setObject(z,S),sn===!0&&j.setState(S,V,!1),S.transparent===!0&&S.side===Mi&&S.forceSinglePass===!1?(S.side=Tn,S.needsUpdate=!0,Rl(S,D,z),S.side=ss,S.needsUpdate=!0,Rl(S,D,z),S.side=Mi):Rl(S,D,z)}this.compile=function(S,D,V=null){V===null&&(V=S),B!==null&&B.renderStart(S,D,V),E=J.get(V),E.init(D),T.push(E),V.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),S!==V&&S.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),Yn=this.localClippingEnabled,sn=j.init(this.clippingPlanes,Yn),sn===!0&&j.setGlobalState(this.clippingPlanes,D),B!==null&&pe.render(E.state.shadowsArray,V,D);let z=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _e=G.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let ge=_e[Pe];yx(ge,V,D,G),z.add(ge)}else yx(_e,V,D,G),z.add(_e)}),E=T.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(S,D,V=null){let z=this.compile(S,D,V);return new Promise(G=>{function _e(){if(z.forEach(function(Pe){let Te=Xe.get(Pe).currentProgram;(Te===void 0||Te.isReady())&&z.delete(Pe)}),z.size===0){G(S);return}setTimeout(_e,10)}kt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let dp=null;function s1(S){dp&&dp(S)}function vx(){Yr.stop()}function bx(){Yr.start()}let Yr=new Cy;Yr.setAnimationLoop(s1),typeof self<"u"&&Yr.setContext(self),this.setAnimationLoop=function(S){dp=S,le.setAnimationLoop(S),S===null?Yr.stop():Yr.start()},le.addEventListener("sessionstart",vx),le.addEventListener("sessionend",bx),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(S,D);let V=le.enabled===!0&&le.isPresenting===!0,z=O!==null&&(ae===null||V)&&O.begin(I,ae);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(D),D=le.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,D,ae),E=J.get(S,T.length),E.init(D),E.state.textureUnits=Ze.getTextureUnits(),T.push(E),Gt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?bn.setFromArrayCamera(D):ut.setFromProjectionMatrix(Gt,yi,D.reversedDepth),Yn=this.localClippingEnabled,sn=j.init(this.clippingPlanes,Yn),A=xe.get(S,_.length),A.init(),_.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Pe=I.xr.getDepthSensingMesh();Pe!==null&&fp(Pe,D,-1/0,I.sortObjects)}fp(S,D,0,I.sortObjects),A.finish(),B!==null&&B.updateLights(E.state.lightsArray),I.sortObjects===!0&&A.sort(et,jt),pi=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,pi&&P.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),sn===!0&&j.beginShadows();let G=E.state.shadowsArray;if(pe.render(G,S,D),sn===!0&&j.endShadows(),(z&&O.hasRenderPass())===!1){let Pe=A.opaque,ge=A.transmissive;if(E.setupLights(),D.isArrayCamera){let Te=D.cameras;if(ge.length>0)for(let Be=0,je=Te.length;Be<je;Be++){let ht=Te[Be];Sx(Pe,ge,S,ht)}pi&&P.render(S);for(let Be=0,je=Te.length;Be<je;Be++){let ht=Te[Be];Mx(A,S,ht,ht.viewport)}}else ge.length>0&&Sx(Pe,ge,S,D),pi&&P.render(S),Mx(A,S,D)}ae!==null&&q===0&&(Ze.updateMultisampleRenderTarget(ae),Ze.updateRenderTargetMipmap(ae)),z&&O.end(I),S.isScene===!0&&S.onAfterRender(I,S,D),fe.resetDefaultState(),K=-1,se=null,T.pop(),T.length>0?(E=T[T.length-1],Ze.setTextureUnits(E.state.textureUnits),sn===!0&&j.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,B!==null&&B.renderEnd()};function fp(S,D,V,z){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Pe=D.isArrayCamera?bn:ut;if(!S.frustumCulled||S.intersectsFrustum(Pe)){z&&mn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Gt);let ge=oe.update(S),Te=S.material;Te.visible&&A.push(S,ge,Te,V,mn.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Pe=D.isArrayCamera?bn:ut;if(!S.frustumCulled||S.intersectsFrustum(Pe)){let ge=oe.update(S),Te=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),mn.copy(S.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),mn.copy(ge.boundingSphere.center)),mn.applyMatrix4(S.matrixWorld).applyMatrix4(Gt)),Array.isArray(Te)){let Be=ge.groups;for(let je=0,ht=Be.length;je<ht;je++){let Ne=Be[je],dt=Te[Ne.materialIndex];dt&&dt.visible&&A.push(S,ge,dt,V,mn.z,Ne,D)}}else Te.visible&&A.push(S,ge,Te,V,mn.z,null,D)}}}let _e=S.children;for(let Pe=0,ge=_e.length;Pe<ge;Pe++)fp(_e[Pe],D,V,z)}function Mx(S,D,V,z){let{opaque:G,transmissive:_e,transparent:Pe}=S;E.setupLightsView(V),sn===!0&&j.setGlobalState(I.clippingPlanes,V),z&&ye.viewport(re.copy(z)),G.length>0&&Pu(G,D,V),_e.length>0&&Pu(_e,D,V),Pe.length>0&&Pu(Pe,D,V),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Sx(S,D,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Ne=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Hn(1,1,{generateMipmaps:!0,type:Ne?ri:Zn,minFilter:Si,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let _e=E.state.transmissionRenderTarget[z.id],Pe=z.viewport||re;_e.setSize(Pe.z*I.transmissionResolutionScale,Pe.w*I.transmissionResolutionScale);let ge=I.getRenderTarget(),Te=I.getActiveCubeFace(),Be=I.getActiveMipmapLevel();I.setRenderTarget(_e),I.getClearColor(Q),Se=I.getClearAlpha(),Se<1&&I.setClearColor(16777215,.5),I.clear(),pi&&P.render(V);let je=I.toneMapping;I.toneMapping=os;let ht=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),sn===!0&&j.setGlobalState(I.clippingPlanes,z),Pu(S,V,z),Ze.updateMultisampleRenderTarget(_e),Ze.updateRenderTargetMipmap(_e),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let dt=0,Qt=D.length;dt<Qt;dt++){let Lt=D[dt],{object:Rt,geometry:En,material:De,group:kn}=Lt;if(De.side===Mi&&Rt.layers.test(z.layers)){let xt=De.side;De.side=Tn,De.needsUpdate=!0,wx(Rt,V,z,En,De,kn),De.side=xt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ze.updateMultisampleRenderTarget(_e),Ze.updateRenderTargetMipmap(_e))}I.setRenderTarget(ge,Te,Be),I.setClearColor(Q,Se),ht!==void 0&&(z.viewport=ht),I.toneMapping=je}function Pu(S,D,V){let z=D.isScene===!0?D.overrideMaterial:null;for(let G=0,_e=S.length;G<_e;G++){let Pe=S[G],{object:ge,geometry:Te,group:Be}=Pe,je=Pe.material;je.allowOverride===!0&&z!==null&&(je=z),ge.layers.test(V.layers)&&wx(ge,D,V,Te,je,Be)}}function wx(S,D,V,z,G,_e){B!==null&&G.isNodeMaterial&&B.setObject(S,G),S.onBeforeRender(I,D,V,z,G,_e),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(I,D,V,z,S,_e),G.transparent===!0&&G.side===Mi&&G.forceSinglePass===!1?(G.side=Tn,G.needsUpdate=!0,I.renderBufferDirect(V,D,z,G,S,_e),G.side=ss,G.needsUpdate=!0,I.renderBufferDirect(V,D,z,G,S,_e),G.side=Mi):I.renderBufferDirect(V,D,z,G,S,_e),S.onAfterRender(I,D,V,z,G,_e)}function Tx(S){let D=0;for(let V of S)V.texture!==null&&D++;return D}function Rl(S,D,V){D.isScene!==!0&&(D=fi);let z=Xe.get(S),G=E.state.lights,_e=E.state.shadowsArray,Pe=G.state.version,ge=te.getParameters(S,G.state,_e,D,V,E.state.lightProbeGridArray),Te=te.getProgramCacheKey(ge),Be=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let je=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=R.get(S.envMap||z.environment,je),z.envMapRotation=z.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Be===void 0&&(S.addEventListener("dispose",Mt),Be=new Map,z.programs=Be,z.programVariants=new Map);let ht=Be.get(Te);if(ht!==void 0){if(z.currentProgram===ht&&z.lightsStateVersion===Pe)return Ax(S,ge),ht}else ge.uniforms=te.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,V,ge),S.onBeforeCompile(ge,I),ht=te.acquireProgram(ge,Te),Be.set(Te,ht),z.uniforms=ge.uniforms;let Ne=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ne.clippingPlanes=j.uniform),Ax(S,ge),z.needsLights=l1(S),z.lightsStateVersion=Pe,z.needsLights&&(Ne.ambientLightColor.value=G.state.ambient,Ne.lightProbe.value=G.state.probe,Ne.sunLights.value=G.state.sun,Ne.sunLightShadows.value=G.state.sunShadow,Ne.directionalLights.value=G.state.directional,Ne.directionalLightShadows.value=G.state.directionalShadow,Ne.spotLights.value=G.state.spot,Ne.spotLightShadows.value=G.state.spotShadow,Ne.rectAreaLights.value=G.state.rectArea,Ne.ltc_1.value=G.state.rectAreaLTC1,Ne.ltc_2.value=G.state.rectAreaLTC2,Ne.pointLights.value=G.state.point,Ne.pointLightShadows.value=G.state.pointShadow,Ne.hemisphereLights.value=G.state.hemi,Ne.sunShadowMatrix.value=G.state.sunShadowMatrix,Ne.sunShadowCascade.value=G.state.sunShadowCascade,Ne.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ne.spotLightMatrix.value=G.state.spotLightMatrix,Ne.spotLightMap.value=G.state.spotLightMap,Ne.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Tx(E.state.lightProbeGridArray),z.currentProgram=ht,z.uniformsList=null,ht}function r1(S,D,V,z,G){let _e=Xe.get(S),Pe=_e.currentProgram.id+","+z+","+G,ge=_e.programVariants.get(Pe);return ge===void 0?(ge=Rl(S,D,V),_e.programVariants.set(Pe,ge)):(_e.currentProgram=ge,_e.uniformsList=null,_e.outputColorSpace=z,_e.toneMapping=G),ge}function Ex(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Oa.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Ax(S,D){let V=Xe.get(S);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function o1(S,D,V,z,G){D.isScene!==!0&&(D=fi),Ze.resetTextureUnits();let _e=D.fog,Pe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,ge=ae===null?I.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ot.workingColorSpace,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Be=R.get(z.envMap||Pe,Te),je=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ht=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ne=!!V.morphAttributes.position,dt=!!V.morphAttributes.normal,Qt=!!V.morphAttributes.color,Lt=os;z.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Lt=I.toneMapping);let Rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,En=Rt!==void 0?Rt.length:0,De=Xe.get(z),kn=E.state.lights;if(sn===!0&&(Yn===!0||S!==se)){let Vt=S===se&&z.id===K;j.setState(z,S,Vt)}let xt=!1,$r=!1;z.version===De.__version?De.needsLights&&De.lightsStateVersion!==kn.state.version||G.isBatchedMesh&&De.batching===!1||!G.isBatchedMesh&&De.batching===!0||G.isBatchedMesh&&De.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&De.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&De.instancing===!1||!G.isInstancedMesh&&De.instancing===!0||G.isSkinnedMesh&&De.skinning===!1||!G.isSkinnedMesh&&De.skinning===!0||G.isInstancedMesh&&De.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&De.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&De.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&De.instancingMorph===!1&&G.morphTexture!==null||De.envMap!==Be||z.fog===!0&&De.fog!==_e||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==j.numPlanes||De.numIntersection!==j.numIntersection)||De.vertexAlphas!==je||De.vertexTangents!==ht||De.morphTargets!==Ne||De.morphNormals!==dt||De.morphColors!==Qt||De.morphTargetsCount!==En||De.numLightProbeGrids!==Tx(E.state.lightProbeGridArray)?xt=!0:(De.outputColorSpace!==ge||De.toneMapping!==Lt)&&($r=!0):(xt=!0,De.__version=z.version);let An=De.currentProgram;(xt===!0||$r===!0)&&(An=$r===!0?r1(z,D,G,ge,Lt):Rl(z,D,G),B&&z.isNodeMaterial&&B.onUpdateProgram(z,An,De));let Lu=!1,cr=!1,Kr=!1,gt=An.getUniforms(),Mn=De.uniforms;if(ye.useProgram(An.program)&&(Lu=!0,cr=!0,Kr=!0),z.id!==K&&(K=z.id,cr=!0),Lu||se!==S){ye.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),gt.setValue(k,"projectionMatrix",S.projectionMatrix),gt.setValue(k,"viewMatrix",S.matrixWorldInverse);let xn=gt.map.cameraPosition;xn!==void 0&&xn.setValue(k,Zi.setFromMatrixPosition(S.matrixWorld)),Bt.logarithmicDepthBuffer&&gt.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&gt.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),se!==S&&(se=S,cr=!0,Kr=!0)}if(De.needsLights&&(kn.state.sunShadowMap.length>0&&gt.setValue(k,"sunShadowMap",kn.state.sunShadowMap,Ze),kn.state.directionalShadowMap.length>0&&gt.setValue(k,"directionalShadowMap",kn.state.directionalShadowMap,Ze),kn.state.spotShadowMap.length>0&&gt.setValue(k,"spotShadowMap",kn.state.spotShadowMap,Ze),kn.state.pointShadowMap.length>0&&gt.setValue(k,"pointShadowMap",kn.state.pointShadowMap,Ze)),G.isSkinnedMesh){gt.setOptional(k,G,"bindMatrix"),gt.setOptional(k,G,"bindMatrixInverse");let Vt=G.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),gt.setValue(k,"boneTexture",Vt.boneTexture,Ze))}G.isBatchedMesh&&(gt.setOptional(k,G,"batchingTexture"),gt.setValue(k,"batchingTexture",G._matricesTexture,Ze),gt.setOptional(k,G,"batchingIdTexture"),gt.setValue(k,"batchingIdTexture",G._indirectTexture,Ze),gt.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&gt.setValue(k,"batchingColorTexture",G._colorsTexture,Ze));let Pi=V.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&ee.update(G,V,An),(cr||De.receiveShadow!==G.receiveShadow)&&(De.receiveShadow=G.receiveShadow,gt.setValue(k,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(Mn.envMapIntensity.value=D.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=e2()),cr){if(gt.setValue(k,"toneMappingExposure",I.toneMappingExposure),De.needsLights&&a1(Mn,Kr),_e&&z.fog===!0&&de.refreshFogUniforms(Mn,_e),de.refreshMaterialUniforms(Mn,z,we,We,E.state.transmissionRenderTarget[S.id]),De.needsLights&&De.numLightProbeGrids>0){let Vt=b,xn=0;for(let As of E.state.lightProbeGridArray)As.texture!==null&&(Vt.textures[xn]=As.texture,Vt.min[xn]=As.boundingBox.min,Vt.max[xn]=As.boundingBox.max,Vt.resolution[xn]=As.resolution,xn++);for(let As in Vt)Vt[As].length=xn;Mn.probesSH.value=Vt.textures,Mn.probesMin.value=Vt.min,Mn.probesMax.value=Vt.max,Mn.probesResolution.value=Vt.resolution}Oa.upload(k,Ex(De),Mn,Ze)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Oa.upload(k,Ex(De),Mn,Ze),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&gt.setValue(k,"center",G.center),gt.setValue(k,"modelViewMatrix",G.modelViewMatrix),gt.setValue(k,"normalMatrix",G.normalMatrix),gt.setValue(k,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Vt=z.uniformsGroups;for(let xn=0,As=Vt.length;xn<As;xn++){let Cx=Vt[xn];He.update(Cx,An),He.bind(Cx,An)}}return An}function a1(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function l1(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(S,D,V){let z=Xe.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Xe.get(S.texture).__webglTexture=D,Xe.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let V=Xe.get(S);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,V=0){ae=S,Z=D,q=V;let z=null,G=!1,_e=!1;if(S){let ge=Xe.get(S);if(ge.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(k.FRAMEBUFFER,ge.__webglFramebuffer),re.copy(S.viewport),ke.copy(S.scissor),Je=S.scissorTest,ye.viewport(re),ye.scissor(ke),ye.setScissorTest(Je),K=-1;return}else if(ge.__webglFramebuffer===void 0)Ze.setupRenderTarget(S);else if(ge.__hasExternalTextures)Ze.rebindTextures(S,Xe.get(S.texture).__webglTexture,Xe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let je=S.depthTexture;if(ge.__boundDepthTexture!==je){if(je!==null&&Xe.has(je)&&(S.width!==je.image.width||S.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(S)}}let Te=S.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(_e=!0);let Be=Xe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Be[D])?z=Be[D][V]:z=Be[D],G=!0):S.samples>0&&Ze.useMultisampledRTT(S)===!1?z=Xe.get(S).__webglMultisampledFramebuffer:Array.isArray(Be)?z=Be[V]:z=Be,re.copy(S.viewport),ke.copy(S.scissor),Je=S.scissorTest}else re.copy(qe).multiplyScalar(we).floor(),ke.copy(bt).multiplyScalar(we).floor(),Je=At;if(V!==0&&(z=W),ye.bindFramebuffer(k.FRAMEBUFFER,z)&&ye.drawBuffers(S,z),ye.viewport(re),ye.scissor(ke),ye.setScissorTest(Je),G){let ge=Xe.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+D,ge.__webglTexture,V)}else if(_e){let ge=D;for(let Te=0;Te<S.textures.length;Te++){let Be=Xe.get(S.textures[Te]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Te,Be.__webglTexture,V,ge)}}else if(S!==null&&V!==0){let ge=Xe.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ge.__webglTexture,V)}K=-1};function Rx(S){let D=Xe.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=Bt.textureFormatReadable(S.format),D.__typeReadable=Bt.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,V,z,G,_e,Pe,ge=0){if(!(S&&S.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe],Array.isArray(Te)&&(Te=Te[0])),Te){ye.bindFramebuffer(k.FRAMEBUFFER,Te);try{let Be=S.textures[ge],je=Be.format,ht=Be.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ge);let Ne=Rx(Be);if(Ne.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-z&&V>=0&&V<=S.height-G&&k.readPixels(D,V,z,G,he.convert(je),he.convert(ht),_e)}finally{let Be=ae!==null?Xe.get(ae).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(S,D,V,z,G,_e,Pe,ge=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe],Array.isArray(Te)&&(Te=Te[0])),Te)if(D>=0&&D<=S.width-z&&V>=0&&V<=S.height-G){ye.bindFramebuffer(k.FRAMEBUFFER,Te);let Be=S.textures[ge],je=Be.format,ht=Be.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ge);let Ne=Rx(Be);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,dt),k.bufferData(k.PIXEL_PACK_BUFFER,_e.byteLength,k.STREAM_READ),k.readPixels(D,V,z,G,he.convert(je),he.convert(ht),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Qt=ae!==null?Xe.get(ae).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Qt);let Lt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ty(k,Lt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,dt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_e),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(dt),k.deleteSync(Lt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,V=0){let z=Math.pow(2,-V),G=Math.floor(S.image.width*z),_e=Math.floor(S.image.height*z),Pe=D!==null?D.x:0,ge=D!==null?D.y:0;Ze.setTexture2D(S,0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,Pe,ge,G,_e),ye.unbindTexture()},this.copyTextureToTexture=function(S,D,V=null,z=null,G=0,_e=0){let Pe,ge,Te,Be,je,ht,Ne,dt,Qt,Lt=S.isCompressedTexture?S.mipmaps[_e]:S.image;if(V!==null)Pe=V.max.x-V.min.x,ge=V.max.y-V.min.y,Te=V.isBox3?V.max.z-V.min.z:1,Be=V.min.x,je=V.min.y,ht=V.isBox3?V.min.z:0;else{let gt=Math.pow(2,-G);Pe=Math.floor(Lt.width*gt),ge=Math.floor(Lt.height*gt),S.isDataArrayTexture?Te=Lt.depth:S.isData3DTexture?Te=Math.floor(Lt.depth*gt):Te=1,Be=0,je=0,ht=0}z!==null?(Ne=z.x,dt=z.y,Qt=z.z):(Ne=0,dt=0,Qt=0);let Rt=he.convert(D.format),En=he.convert(D.type),De;D.isData3DTexture?(Ze.setTexture3D(D,0),De=k.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ze.setTexture2DArray(D,0),De=k.TEXTURE_2D_ARRAY):(Ze.setTexture2D(D,0),De=k.TEXTURE_2D),ye.activeTexture(k.TEXTURE0),ye.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,D.flipY),ye.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ye.pixelStorei(k.UNPACK_ALIGNMENT,D.unpackAlignment);let kn=ye.getParameter(k.UNPACK_ROW_LENGTH),xt=ye.getParameter(k.UNPACK_IMAGE_HEIGHT),$r=ye.getParameter(k.UNPACK_SKIP_PIXELS),An=ye.getParameter(k.UNPACK_SKIP_ROWS),Lu=ye.getParameter(k.UNPACK_SKIP_IMAGES);ye.pixelStorei(k.UNPACK_ROW_LENGTH,Lt.width),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt.height),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,Be),ye.pixelStorei(k.UNPACK_SKIP_ROWS,je),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,ht);let cr=S.isDataArrayTexture||S.isData3DTexture,Kr=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let gt=Xe.get(S),Mn=Xe.get(D),Pi=Xe.get(gt.__renderTarget),Vt=Xe.get(Mn.__renderTarget);ye.bindFramebuffer(k.READ_FRAMEBUFFER,Pi.__webglFramebuffer),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let xn=0;xn<Te;xn++)cr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xe.get(S).__webglTexture,G,ht+xn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xe.get(D).__webglTexture,_e,Qt+xn)),k.blitFramebuffer(Be,je,Be+Pe,je+ge,Ne,dt,Ne+Pe,dt+ge,k.DEPTH_BUFFER_BIT,k.NEAREST);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Xe.has(S)){let gt=Xe.get(S),Mn=Xe.get(D);ye.bindFramebuffer(k.READ_FRAMEBUFFER,N),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,X);for(let Pi=0;Pi<Te;Pi++)cr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gt.__webglTexture,G,ht+Pi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gt.__webglTexture,G),Kr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mn.__webglTexture,_e,Qt+Pi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mn.__webglTexture,_e),G!==0?k.blitFramebuffer(Be,je,Be+Pe,je+ge,Ne,dt,Ne+Pe,dt+ge,k.COLOR_BUFFER_BIT,k.NEAREST):Kr?k.copyTexSubImage3D(De,_e,Ne,dt,Qt+Pi,Be,je,Pe,ge):k.copyTexSubImage2D(De,_e,Ne,dt,Be,je,Pe,ge);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Kr?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(De,_e,Ne,dt,Qt,Pe,ge,Te,Rt,En,Lt.data):D.isCompressedArrayTexture?k.compressedTexSubImage3D(De,_e,Ne,dt,Qt,Pe,ge,Te,Rt,Lt.data):k.texSubImage3D(De,_e,Ne,dt,Qt,Pe,ge,Te,Rt,En,Lt):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_e,Ne,dt,Pe,ge,Rt,En,Lt.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_e,Ne,dt,Lt.width,Lt.height,Rt,Lt.data):k.texSubImage2D(k.TEXTURE_2D,_e,Ne,dt,Pe,ge,Rt,En,Lt);ye.pixelStorei(k.UNPACK_ROW_LENGTH,kn),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xt),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,$r),ye.pixelStorei(k.UNPACK_SKIP_ROWS,An),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,Lu),_e===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&k.generateMipmap(De),ye.unbindTexture()},this.initRenderTarget=function(S){Xe.get(S).__webglFramebuffer===void 0&&Ze.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ze.setTextureCube(S,0):S.isData3DTexture?Ze.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ze.setTexture2DArray(S,0):Ze.setTexture2D(S,0),ye.unbindTexture()},this.resetState=function(){Z=0,q=0,ae=null,ye.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Wm=Object.freeze({arena:Object.freeze({x:10.2,z:8,playerPad:.6,enemyPad:.4}),run:Object.freeze({totalTime:180,startSpawnClock:2.5,startGhosts:3}),player:Object.freeze({speed:6.5,maxHp:3,startPos:Object.freeze([0,6.5]),hitInvuln:1.1,minStickMag:.35,bubbleInvuln:.8}),dash:Object.freeze({distance:5.2,duration:.18,cooldown:.8,hitRadius:.85,refundPerKill:.18,cooldownFloor:.12,invulnPad:.12,landGrace:.9,aimRangePad:.6,aimCone:.6}),combo:Object.freeze({window:3,baseScore:100}),enemy:Object.freeze({spawnWindup:.8,spawnMinDist:5.5,contactRadius:.8,contactKnockback:1.2,inactiveDrift:.25,wandererSpeed:1.6,wandererSpeedPerSec:.01,wispSpeed:1.1,wispKeepMin:5,wispKeepMax:7,wispShootInterval:2.5,wispChargeWindow:.5,separation:.9,detour:Object.freeze({minDelay:.3,spread:5,time:1.3,angle:1.35,pinned:.25})}),projectile:Object.freeze({speed:4.5,life:5,hitRadius:.55}),night:Object.freeze({intermission:5,spawnMinDist:3}),spirits:Object.freeze({moth:Object.freeze({speed:2.5,zig:1.4,zigFreq:4.5}),bell:Object.freeze({speed:.9,keepMin:3.2,keepMax:5,interval:3.6,windup:.8,waveSpeed:4.5,waveMax:4.2,band:.4}),bloom:Object.freeze({interval:3.2,windup:.6,shots:3,spread:.32,creep:.15}),choir:Object.freeze({speed:.85,shield:1,shieldPoints:50})}),campaign:Object.freeze({portalAperture:2.5,exitRadius:1.3,relicWatch:.8,relicKey:1.25,soulPickup:.9,soulSpeed:.15,soulSpeedCap:15,soulScatterLock:1.2,shrineRadius:1.3,soulGoal:25,soulScore:150,soulCap:32,wardHp:100,wardBonus:500,wardAttack:.65,bossHp:12,bossRadius:1.35,bossScore:250,bossRoute:Object.freeze([[-4,-2],[0,-3.2],[4,-2],[4,1.5],[0,2.8],[-4,1.5]]),bossCorners:Object.freeze([[8.2,-5],[8.2,5.8],[-8.2,5.8],[-8.2,-5]]),bossSpeed:Object.freeze([1.5,1.8,2.2]),bossCornerEvery:Object.freeze([4,3,2]),bossCharge:.9,bossRunSpeed:15,bossReturnSpeed:6,bossPerch:Object.freeze([2.8,2.5,2.2]),bossPerchRing:.5,sweepSpeed:Object.freeze([0,1,1.4]),sweepLen:14,sweepHalf:.6,sweepDelay:.85,sweepLife:3.4,sweepAfter:.4,gear:Object.freeze({radius:1.35,fall:1,linger:.8,every:Object.freeze([5,3.4,2.4]),awayEvery:1.1,near:.65}),bossFlyout:.8,bossAway:Object.freeze([0,5,6]),bossPortal:1.3,bossEmerge:.9,bossPortals:Object.freeze([[-5,-2],[5,-2],[0,-3.4],[0,1.5],[-6,2.5],[6,2.5]]),awayGhosts:3,bossFlip:5,bossFlipTell:.8,decoyPenalty:1.6,bossAttackCd:Object.freeze([3.4,2.8,2.2]),bossFirstAttack:2,ring:Object.freeze({tell:.85,speed:6,life:4.6}),strike:Object.freeze({end:1.05,r:1.8,life:1.2}),bossStartAdds:4,bossAddCap:4,bossRage:1.2,bossEmergeCd:1.5,bossEmergeGrace:.6,soulSpawn:Object.freeze({first:2,gap:2.2,gapDrop:.012,gapMin:.7,pairsAfter:25,mothsAfter:20,mothChance:.3}),wardWaves:Object.freeze([Object.freeze({n:12,size:4,gap:2.5,intra:.18,speed:1.3,dps:5}),Object.freeze({n:20,size:5,gap:1.8,intra:.18,speed:1.5,dps:6}),Object.freeze({n:30,size:6,gap:1.8,intra:.18,speed:1.7,dps:7}),Object.freeze({n:38,size:6,gap:1.6,intra:.18,speed:1.85,dps:8}),Object.freeze({n:46,size:7,gap:1.5,intra:.16,speed:2,dps:9})]),wardWindup:.45,wardFirst:.4,unstick:1.5}),difficulty:Object.freeze({tier:3,count:1,wardDps:1,wardSpeed:1,bossCd:1,loot:1,bossAdds:1,ring:1,gears:1}),items:Object.freeze({cap:3,pickupLife:14,pickupFade:3,pickupRadius:.85,pickupLabel:2.6,drop:Object.freeze({base:.03,pity:.006,weights:Object.freeze({heart:3,shield:2,hourglass:2,magnet:2,parcel:6,swift:0}),parcel:Object.freeze({lure_paper:5,lure_brass:3,lure_spirit:1,spellbook:2,bellstone:1.5})}),hourglass:Object.freeze({time:3}),swift:Object.freeze({time:12,dist:1.35,cd:.6}),magnet:Object.freeze({time:4,speed:9}),lure:Object.freeze({maxActive:2,contact:.7,dps:1,offset:.9,lure_paper:Object.freeze({hp:3,range:8}),lure_brass:Object.freeze({hp:8,range:11}),lure_spirit:Object.freeze({hp:16,range:14})}),spellbook:Object.freeze({life:9,interval:1.7,radius:5.6,push:3.2,stun:.9}),bellstone:Object.freeze({radius:8.5,push:4.5,stun:.9,life:1.6})}),hitStop:Object.freeze({duration:.05,timeScale:.08}),pacing:Object.freeze({cap:n=>n<30?5:n<60?8:n<105?11:n<180?14:Math.min(18,14+Math.floor((n-180)/90)),interval:n=>Math.max(.8,n<30?3.2:n<105?2.6-n/130:n<150?1.4:n<300?.95:.85),groupAfter:25,groupChance:.33,wispAfter:60,wispChance:.27,bigGroupAfter:70})}),zy=n=>Array.isArray(n)?[...n]:n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,typeof t=="function"?t:zy(t)])):n,Hy=Wm,C=zy(Wm);function Gy(){let n=(e,t)=>{for(let i of Object.keys(t))Array.isArray(t[i])?e[i]=[...t[i]]:t[i]&&typeof t[i]=="object"?n(e[i],t[i]):e[i]=t[i]};n(C,Wm)}var ki=C.arena.x,Bi=C.arena.z,jN=C.player.speed,Fa=C.dash.distance,QN=C.dash.duration,Vy=C.dash.cooldown,Ec=C.run.totalTime,Rd=1e3,ka=1.4,Xm=1.3,Ae={charcoal:2169389,plum:5127004,stone:9141133,parchment:16243632,amber:16758875,orange:12152136,lavender:12165608,blue:7453429,pink:15761301,moss:6449733,violet:11106559},Wy=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;Wy&&document.body.classList.add("touch");var $s=()=>Wy||document.body.classList.contains("touch"),Xy=(()=>{try{return new URLSearchParams(location.search).get("mode")==="night"?"night":"endless"}catch{return"endless"}})();var Sr=480,wr=270,_o=document.getElementById("game"),Ln=new Td({canvas:_o,antialias:!1,powerPreference:"high-performance"});Ln.setPixelRatio(1);Ln.setSize(Sr,wr,!1);Ln.shadowMap.enabled=!0;Ln.shadowMap.autoUpdate=!1;Ln.shadowMap.type=em;var Ac=new Hn(Sr,wr,{type:ri,magFilter:ft,minFilter:ft});Ac.texture.colorSpace=wn;var Hi=new $t({uniforms:{tScene:{value:Ac.texture},realm:{value:0},flash:{value:0},hurt:{value:0},ripple:{value:new L(.5,.5,-1)},time:{value:0},aspect:{value:16/9},glitch:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),qm=new va,qy=new is(-1,1,1,-1,0,1);qm.add(new Oe(new It(2,2),Hi));var Ge=new va;Ge.background=new ue(Ae.charcoal);Ge.fog=new ql(Ae.charcoal,34,60);var yn=new is(-14,14,8,-8,.1,200);function Ym(){let n=window.innerWidth,e=window.innerHeight,t=n/e,i=t<1.15;i?(Sr=288,wr=Math.round(288/t)):(wr=270,Sr=Math.round(270*Math.min(t,2.4))),Ln.setSize(Sr,wr,!1),Ac.setSize(Sr,wr);let o=Math.max(8,(i?12:14.2)/t),a=o*t;Object.assign(yn,{left:-a,right:a,top:o,bottom:-o}),yn.updateProjectionMatrix(),Hi.uniforms.aspect.value=t;let l=Math.min(n/Sr,e/wr);_o.style.width=Math.round(Sr*l)+"px",_o.style.height=Math.round(wr*l)+"px";let c=Math.max(2,Math.min(4,Math.floor(Math.min(n/400,e/225))));document.documentElement.style.setProperty("--hs",c),document.body.classList.toggle("vert",i)}window.addEventListener("resize",Ym);window.addEventListener("orientationchange",()=>setTimeout(Ym,200));var $m=new L(0,23,20.8),t2=new L(0,0,-1.9);yn.position.copy($m);yn.lookAt(t2);Ym();var Cd=new lc(13219558,3812933,1.45);Ge.add(Cd);var zi=new uo(13220095,1.1);zi.position.set(-9,18,-8);zi.target.position.set(0,0,0);zi.castShadow=!0;zi.shadow.mapSize.set(1024,1024);Object.assign(zi.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:60});zi.shadow.bias=-.002;Ge.add(zi,zi.target);var Tr=(()=>{let n=new Uint8Array([70,70,70,255,150,150,150,255,255,255,255,255]),e=new yr(n,3,1);return e.magFilter=e.minFilter=ft,e.needsUpdate=!0,e})();function Km(n,e){if(e===vm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Da||e===vc){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Da)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Yy(n){let e=new Map,t=new Map,i=n.clone();return $y(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function $y(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)$y(n.children[i],e.children[i],t)}var Id=class extends ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new n0(t)}),this.register(function(t){return new i0(t)}),this.register(function(t){return new s0(t)}),this.register(function(t){return new f0(t)}),this.register(function(t){return new p0(t)}),this.register(function(t){return new m0(t)}),this.register(function(t){return new o0(t)}),this.register(function(t){return new a0(t)}),this.register(function(t){return new l0(t)}),this.register(function(t){return new c0(t)}),this.register(function(t){return new t0(t)}),this.register(function(t){return new u0(t)}),this.register(function(t){return new r0(t)}),this.register(function(t){return new d0(t)}),this.register(function(t){return new h0(t)}),this.register(function(t){return new Qm(t)}),this.register(function(t){return new Pd(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pd(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new g0(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Xs.extractUrlBase(e);o=Xs.resolveURL(c,this.path)}else o=Xs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ea(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Qy){try{o[lt.KHR_BINARY_GLTF]=new x0(e)}catch(h){s&&s(h);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new w0(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case lt.KHR_MATERIALS_UNLIT:o[h]=new e0;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[h]=new _0(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[h]=new y0;break;case lt.KHR_MESH_QUANTIZATION:o[h]=new v0;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function n2(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Wt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Qm=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],wn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new uo(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vt(u),c.distance=h;break;case"spot":c=new uc(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),us(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},e0=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qe}extendParams(e,t,i){let s=[];e.color=new ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],wn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}},t0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},n0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(r,r)}return Promise.all(s)}},i0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},s0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},r0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},o0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],wn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Dt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},a0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},l0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(r[0],r[1],r[2],wn),Promise.all(s)}},c0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},u0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(r[0],r[1],r[2],wn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Dt)),Promise.all(s)}},h0=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},d0=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},f0=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},p0=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},m0=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Pd=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},g0=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Ti.TRIANGLES&&c.mode!==Ti.TRIANGLE_STRIP&&c.mode!==Ti.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let x of h){let v=new $e,m=new L,p=new zn,y=new L(1,1,1),w=new ro(x.geometry,x.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,A),l.SCALE&&y.fromBufferAttribute(l.SCALE,A),w.setMatrixAt(A,v.compose(m,p,y));let b=null;for(let A in l)if(A==="_COLOR_0"){let E=l[A];w.instanceColor=new Fs(E.array,E.itemSize,E.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(b===null){let _=w.geometry;b=new zt,b.name=_.name;for(let T in _.attributes)b.setAttribute(T,_.attributes[T]);for(let T in _.morphAttributes)b.morphAttributes[T]=_.morphAttributes[T];_.index!==null&&b.setIndex(_.index),b.morphTargetsRelative=_.morphTargetsRelative;for(let T of _.groups)b.addGroup(T.start,T.count,T.materialIndex);_.boundingBox!==null&&(b.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(b.boundingSphere=_.boundingSphere.clone()),b.drawRange.start=_.drawRange.start,b.drawRange.count=_.drawRange.count,b.userData=Object.assign({},_.userData),w.geometry=b}let E=l[A];b.setAttribute(A,new Fs(E.array,E.itemSize,E.normalized))}Ut.prototype.copy.call(w,x),this.parser.assignFinalMaterial(w),f.push(w)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Qy="glTF",Rc=12,Ky={JSON:1313821514,BIN:5130562},x0=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qy)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Rc,r=new DataView(e,Rc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ky.JSON){let c=new Uint8Array(e,Rc+o,a);this.content=i.decode(c)}else if(l===Ky.BIN){let c=Rc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_0=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=M0[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=M0[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=Ba[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let x in f.attributes){let v=f.attributes[x],m=l[x];m!==void 0&&(v.normalized=m)}h(f)},a,c,wn,d)})})}},y0=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},v0=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},Ld=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,x=e*c,v=x-c,m=-2*f+3*d,p=f-d,y=1-m,w=p-d+h;for(let b=0;b!==a;b++){let A=o[v+b+a],E=o[v+b+l]*u,_=o[x+b+a],T=o[x+b]*u;r[b]=y*A+w*E+m*_+p*T}return r}},i2=new zn,b0=class extends Ld{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return i2.fromArray(r).normalize().toArray(r),r}},Ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ba={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zy={9728:ft,9729:on,9984:Fh,9985:La,9986:mo,9987:Si},Jy={33071:_i,33648:fa,10497:gr},Zm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},M0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Er={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},s2={CUBICSPLINE:void 0,LINEAR:no,STEP:to},Jm={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function r2(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new lo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ss})),n.DefaultMaterial}function yo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function us(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o2(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function a2(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function l2(n){let e,t=n.extensions&&n.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+jm(t.attributes):e=n.indices+":"+jm(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+jm(n.targets[i]);return e}function jm(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function S0(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function c2(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var u2=new $e,w0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new n2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new ac(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new hc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ea(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return yo(r,a,s),us(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Xs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Zm[s.type],a=Ba[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ot(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Zm[s.type],c=Ba[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,v,m;if(f&&f!==h){let p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,w=t.cache.get(y);w||(v=new c(a,p*f,s.count*f/u),w=new so(v,f/u),t.cache.add(y,w)),m=new xr(w,l,d%f/u,x)}else a===null?v=new c(s.count*l):v=new c(a,d,s.count*l),m=new Ot(v,l,x);if(s.sparse!==void 0){let p=Zm.SCALAR,y=Ba[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new y(o[1],w,s.sparse.count*p),E=new c(o[2],b,s.sparse.count*l);a!==null&&(m=new Ot(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,T=A.length;_<T;_++){let O=A[_];if(m.setX(O,E[_*l]),l>=2&&m.setY(O,E[_*l+1]),l>=3&&m.setZ(O,E[_*l+2]),l>=4&&m.setW(O,E[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Zy[d.magFilter]||on,u.minFilter=Zy[d.minFilter]||Si,u.wrapS=Jy[d.wrapS]||gr,u.wrapT=Jy[d.wrapT]||gr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ft&&u.minFilter!==on,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,x){t.parse(d,f,x)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,x){let v=f;t.isImageBitmapLoader===!0&&(v=function(m){let p=new an(m);p.needsUpdate=!0,f(p)}),t.load(Xs.resolveURL(d,r.path),v,void 0,x)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),us(d,o),d.userData.mimeType=o.mimeType||c2(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new wa,In.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Sa,In.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return lo}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[lt.KHR_MATERIALS_UNLIT]){let h=s[lt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ue(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],wn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Dt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Mi);let u=r.alphaMode||Jm.OPAQUE;if(u===Jm.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Jm.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qe&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Qe&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qe){let h=r.emissiveFactor;a.emissive=new ue().setRGB(h[0],h[1],h[2],wn)}return r.emissiveTexture!==void 0&&o!==Qe&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),us(h,r),t.associations.set(h,{materials:e}),r.extensions&&yo(s,h,r),h})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return jy(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=l2(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=jy(new zt,c,t),c.mode===Ti.TRIANGLE_STRIP?d=d.then(f=>Km(f,vc)):c.mode===Ti.TRIANGLE_FAN&&(d=d.then(f=>Km(f,Da))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?r2(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,x=u.length;f<x;f++){let v=u[f],m=o[f],p,y=c[f];if(m.mode===Ti.TRIANGLES||m.mode===Ti.TRIANGLE_STRIP||m.mode===Ti.TRIANGLE_FAN||m.mode===void 0){let w=r.isSkinnedMesh===!0,b=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");w&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=w&&b?new Zl(v,y):new Oe(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Ti.LINES)p=new jl(v,y);else if(m.mode===Ti.LINE_STRIP)p=new oo(v,y);else if(m.mode===Ti.LINE_LOOP)p=new Ql(v,y);else if(m.mode===Ti.POINTS)p=new ks(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&a2(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),us(p,r),m.extensions&&yo(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,x=h.length;f<x;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&yo(s,h[0],r),h[0];let d=new Re;r.extensions&&yo(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=h.length;f<x;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Sn(tt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new is(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),us(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new $e;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Jl(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],x=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[x.input]:x.input,y=s.parameters!==void 0?s.parameters[x.output]:x.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(x),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],x=h[2],v=h[3],m=h[4],p=[];for(let w=0,b=d.length;w<b;w++){let A=d[w],E=f[w],_=x[w],T=v[w],O=m[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let I=i._createAnimationTracks(A,E,_,T,O);if(I)for(let U=0;U<I.length;U++)p.push(I[U])}let y=new oc(r,void 0,p);return us(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,u2)});for(let f=0,x=h.length;f<x;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,x=h[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ma:c.length>1?u=new Re:c.length===1?u=c[0]:u=new Ut,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),us(u,r),r.extensions&&yo(i,u,r),r.matrix!==void 0){let h=new $e;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Re;i.name&&(r.name=s.createUniqueName(i.name)),us(r,i),i.extensions&&yo(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Yy(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof In||d instanceof an)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Er[r.path]===Er.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Er[r.path]){case Er.weights:u=Gs;break;case Er.rotation:u=Vs;break;case Er.translation:case Er.scale:u=br;break;default:i.itemSize===1?u=Gs:u=br;break}let h=s.interpolation!==void 0?s2[s.interpolation]:no,d=this._getArrayFromAccessor(i);for(let f=0,x=l.length;f<x;f++){let v=new u(l[f]+"."+Er[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=S0(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Vs?b0:Ld;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function h2(n,e,t){let i=e.attributes,s=new ii;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=S0(Ba[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let v=S0(Ba[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new $n;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function jy(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=M0[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return ot.workingColorSpace!==wn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),us(n,e),h2(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?o2(n,e.targets,t):n})}var T0={file:"assets.bin?v=89a0d01d43",index:{balustrade:[0,15536],barrier_living:[15536,20116],barrier_post_living:[35652,11460],barrier_post_spirit:[47112,11492],barrier_spirit:[58604,20116],bell_clapper:[78720,2792],bell_frame:[81512,16504],bell_gear:[98016,5308],bellstone:[103324,29840],bellstone_bands:[133164,10908],bellstone_feet:[144072,4628],bench:[148700,13864],bone_pile:[162564,9704],broken_clock:[172268,29656],candelabrum:[201924,9932],candles:[211856,7348],caretaker:[219204,16664],chapel:[235868,41936],coffin_broken:[277804,9680],collapsed_tomb:[287484,16892],conservatory:[304376,69708],crypt_column:[374084,5660],crypt_door:[379744,36100],dead_tree_big:[415844,19052],dead_tree_small:[434896,8260],entrance_stairs:[443156,13976],fence:[457132,7564],floating_rock:[464696,9280],flowerbed:[473976,24284],fountain:[498260,40560],gargoyle:[538820,18512],gate:[557332,24188],glowbloom:[581520,28284],grand_sarcophagus:[609804,25072],grave_a:[634876,5116],grave_b:[639992,5216],grave_c:[645208,4440],gravestone_cracked:[649648,7356],great_bell:[657004,19032],half_wall:[676036,8244],hedge:[684280,9216],lamp:[693496,6276],lantern:[699772,5536],lure_brass:[705308,28208],lure_brass_flame:[733516,3980],lure_paper:[737496,28268],lure_spirit:[765764,29304],lure_spirit_core:[795068,5932],lure_spirit_halo:[801e3,7604],marble_post:[808604,6376],marble_rail:[814980,11316],marble_stairs:[826296,12284],marble_wall:[838580,7860],memorial_relief:[846440,7948],obelisk:[854388,6460],open_grave:[860848,13040],ossuary_wall:[873888,44092],parapet:[917980,9536],parapet_broken:[927516,11104],pickup_heart:[938620,11676],pickup_hourglass:[950296,18352],pickup_magnet:[968648,16440],pickup_parcel:[985088,27720],pickup_shield:[1012808,21256],pillar:[1034064,2392],portal_arch:[1036456,48868],ritual_banner:[1085324,7688],rosebush:[1093012,8144],rubble:[1101156,5152],ruined_gate:[1106308,22864],sarcophagus:[1129172,12548],signal_brazier:[1141720,15732],soul_flame:[1157452,4316],soul_orb:[1161768,3768],soul_shrine:[1165536,25924],spawn_alcove:[1191460,23032],spellbook_book:[1214492,27024],spellbook_runes:[1241516,7428],spellbook_sigil:[1248944,11292],spirit_bell:[1260236,15908],spirit_bell_tongue:[1276144,6684],spirit_bloom:[1282828,14076],spirit_bloom_petal:[1296904,4272],spirit_bramble:[1301176,12360],spirit_choir_core:[1313536,10472],spirit_choir_skull:[1324008,10804],spirit_digger:[1334812,19996],spirit_digger_shovel:[1354808,4256],spirit_mask:[1359064,13132],spirit_mask_ribbon:[1372196,3596],spirit_moth:[1375792,22244],spirit_moth_wing:[1398036,8052],spirit_mourner:[1406088,16800],spirit_mourner_veil:[1422888,9412],spirit_raven:[1432300,11660],spirit_raven_wing:[1443960,4560],spirit_shackle_ball:[1448520,10460],spirit_shackle_link:[1458980,4668],spirit_shackled:[1463648,13484],spirit_vessel:[1477132,14564],spirit_wick:[1491696,13772],spirit_wick_flame:[1505468,5912],stained_glass:[1511380,45184],statue_mourner:[1556564,19032],topiary:[1575596,9928],tower_window:[1585524,18400],tree:[1603924,13996],urn:[1617920,7176],wall_ruin:[1625096,15784],wanderer:[1640880,7676],ward_crystal:[1648556,3356],ward_pillar:[1651912,14268],ward_pillar_broken:[1666180,13280],ward_pillar_damaged:[1679460,16720],warden_body:[1696180,16572],warden_halo:[1712752,6888],warden_lantern:[1719640,6624],warden_link:[1726264,2356],weeping_angel:[1728620,30292],willow:[1758912,22252],wisp:[1781164,7320]}};var d2=new Id,Xt={};function f2(n,{cast:e=!0,receive:t=!0}={}){return n.traverse(i=>{if(!i.isMesh)return;let s=i.material,r=s.emissive&&s.emissive.r+s.emissive.g+s.emissive.b>.01,o=new bi({color:s.color.clone(),gradientMap:Tr,emissive:r?s.color.clone():new ue(0)});r&&(o.emissiveIntensity=1.15),i.material=o,i.castShadow=e,i.receiveShadow=t,i.geometry.computeVertexNormals()}),n}async function ev(){let n=await(await fetch(T0.file)).arrayBuffer();await Promise.all(Object.entries(T0.index).map(([e,[t,i]])=>new Promise((s,r)=>d2.parse(n.slice(t,t+i),"",o=>{Xt[e]=f2(o.scene),s()},r))))}var tv=null,A0=n=>{tv=n};function Y(n,e,t,i=0,s=1,r=tv||Ge){let o=Xt[n].clone(!0);return o.position.set(e,0,t),o.rotation.y=i,o.scale.setScalar(s),r.add(o),o}function nv(n){n.traverse(e=>{if(e.isMesh&&e.material)for(let t of[].concat(e.material))t.dispose()})}function R0(n){return n.traverse(e=>{e.isMesh&&(e.material=e.material.clone())}),n}var p2=n=>new $t({uniforms:{color:{value:new ue(n)},thick:{value:.045},opacity:{value:1}},vertexShader:"uniform float thick; void main(){ vec3 p = position + normal * thick; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",fragmentShader:"uniform vec3 color; uniform float opacity; void main(){ gl_FragColor = vec4(pow(color, vec3(2.2)), opacity); }",side:Tn,transparent:!0});function Cc(n,e=1183258){let t=p2(e),i=[];n.traverse(s=>{s.isMesh&&!s.userData.outline&&i.push(s)});for(let s of i){let r=new Oe(s.geometry,t);r.userData.outline=!0,r.castShadow=!1,s.add(r)}return t}var m2=(()=>{let n=document.createElement("canvas");n.width=n.height=16;let e=n.getContext("2d");for(let i=0;i<16;i++)for(let s=0;s<16;s++){let r=Math.hypot(s-7.5,i-7.5)/8;r<1&&(e.fillStyle=`rgba(14,8,22,${r<.7?.6:.35})`,e.fillRect(s,i,1,1))}let t=new Gn(n);return t.magFilter=t.minFilter=ft,t})(),E0=new Map,g2=new Qe({map:m2,transparent:!0,depthWrite:!1});function Ic(n){E0.has(n)||E0.set(n,new It(n,n));let e=new Oe(E0.get(n),g2);return e.rotation.x=-Math.PI/2,e.position.y=.03,e.renderOrder=1,e}var hs=new Re;hs.name="set:old_churchyard";Ge.add(hs);function x2(){let e=document.createElement("canvas");e.width=e.height=384;let t=e.getContext("2d"),i=7,s=()=>(i=i*16807%2147483647)/2147483647;t.fillStyle="#463a52",t.fillRect(0,0,384,384);let r=384/32;for(let c=0;c<2600;c++)t.fillStyle=["#463a4c","#41384a","#4a4148","#52493f","#3f4636"][Math.floor(s()*5)],t.fillRect(Math.floor(s()*384),Math.floor(s()*384),2+Math.floor(s()*3),2);let o=384/2,a=384/2+1*r;for(let c=0;c<384;c+=6)for(let u=c/6%2?0:4;u<384;u+=9){let h=(u-o)/(8.2*r),d=(c-a)/(7.2*r);if(h*h+d*d>1+s()*.25)continue;let x=Math.floor(s()*3);t.fillStyle=["#6a5a6e","#62536a","#715f75"][x],t.fillRect(u,c,8,5),t.fillStyle="#7c6a80",t.fillRect(u,c,8,1)}for(let c=a+7*r;c<384;c+=6)for(let u=o-2*r+(c/6%2?0:4);u<o+2*r;u+=9)t.fillStyle="#56485b",t.fillRect(u,c,8,5),t.fillStyle="#665669",t.fillRect(u,c,8,1);for(let c=0;c<260;c++){let u=Math.floor(s()*384),h=Math.floor(s()*384);t.fillStyle=["#b96d48","#c4503a","#e08a3c","#626a45","#6f7a4a"][Math.floor(s()*5)],t.fillRect(u,h,2,2),s()<.5&&t.fillRect(u+1,h-1,1,1)}let l=new Gn(e);return l.magFilter=ft,l.minFilter=ft,l.colorSpace=Dt,l}var Nd=new Oe(new It(32,32),new bi({map:x2(),gradientMap:Tr}));Nd.rotation.x=-Math.PI/2;Nd.position.z=-1;Nd.receiveShadow=!0;hs.add(Nd);var Dd=new Oe(new It(120,120),new bi({color:2892854,gradientMap:Tr}));Dd.rotation.x=-Math.PI/2;Dd.position.y=-.02;Dd.receiveShadow=!0;Ge.add(Dd);var Ar={lamps:[],chapel:null};function iv(){A0(hs);let n=11.6,e=-9.6,t=9.6,i=(m,p,y,w,b)=>{let A=Math.hypot(y-m,w-p),E=Math.round(A/3.2),_=Math.atan2(-(w-p),y-m);for(let T=0;T<=E;T++){let O=T/E,I=m+(y-m)*O,U=p+(w-p)*O;if(Y("pillar",I,U),T<E){let B=I+(y-m)/E/2,W=U+(w-p)/E/2;(!b||!b(B,W))&&Y("fence",B,W,_,.95)}}};i(-n,e,n,e,m=>Math.abs(m)<2.5),i(-n,t,n,t,m=>Math.abs(m)<1.7),i(-n,e,-n,t),i(n,e,n,t),Y("lamp",-2.2,t+.1),Y("lamp",2.2,t+.1),Y("chapel",0,-12.2,0,.82),Ar.chapel=new vt(Ae.amber,18,9,1.6),Ar.chapel.position.set(0,2.4,-9.6),hs.add(Ar.chapel),Y("tree",-13.2,-10.8,.4,1.05),Y("tree",13.4,-10.4,2,1.15),Y("tree",-14.5,4.5,1.2,.9),Y("tree",14.6,6.5,3,.85);for(let[m,p]of[[-9.6,-7.4],[9.6,-7.4],[-9.6,7.6],[9.6,7.6]]){Y("lamp",m,p);let y=new vt(Ae.amber,14,7.5,1.6);y.position.set(m,2.1,p),hs.add(y),Ar.lamps.push(y)}for(let[m,p]of[[-2.2,t+.1],[2.2,t+.1]]){let y=new vt(Ae.amber,8,5,1.6);y.position.set(m,2.1,p),hs.add(y),Ar.lamps.push(y)}let s=11,r=()=>(s=s*16807%2147483647)/2147483647,o=(m,p)=>{let y=m/8.2,w=(p+1)/7.2;return y*y+w*w<1.12||Math.abs(m)<2.4&&p>3.6},a=(m,p)=>{let y=m,w=p;for(let b=0;b<12&&o(y,w);b++){let A=Math.hypot(y,w+1)||1;y+=y/A*.55,w+=(w+1)/A*.55}return[y,w]},l=[[-8.8,-5.6],[-7.4,-7.4],[-9.6,-2.8],[-8.6,.4],[-9.8,3.2],[-8.2,5.4],[-7.2,7.2],[9,-5.8],[7.6,-7.6],[9.8,-2.2],[8.6,1],[9.6,3.8],[8,6],[6.8,7.4],[-5.4,-8.4],[5.2,-8.6]];for(let[m,p]of l){let[y,w]=a(m+(r()-.5)*.35,p+(r()-.5)*.3),b=["grave_a","grave_a","grave_b","grave_c"][Math.floor(r()*4)];Y(b,y,w,(r()-.5)*.5,.85+r()*.3)}let c=new It(.22,.16),u=new bi({gradientMap:Tr}),h=new ro(c,u,140),d=new $e,f=new zn,x=new Oi,v=[12152136,12865594,14715452,9321022].map(m=>new ue(m));for(let m=0;m<140;m++){let p=(r()-.5)*24,y=(r()-.5)*20-.5;x.set(-Math.PI/2,0,r()*6.28),f.setFromEuler(x),d.compose(new L(p,.02,y),f,new L(1,1,1)),h.setMatrixAt(m,d),h.setColorAt(m,v[Math.floor(r()*4)])}h.receiveShadow=!0,hs.add(h),A0(null)}var Kt={};function sv(){let n=new Re;Ge.add(n);let e=Xt.caretaker.clone(!0);e.scale.setScalar(ka),e.traverse(c=>{c.isMesh&&(c.castShadow=!1)}),n.add(e);let t=Cc(e),i=Xt.lantern.clone(!0);i.position.set(.42,.18,.12),i.scale.setScalar(1.15),i.traverse(c=>{c.isMesh&&(c.castShadow=!1)}),e.add(i),Cc(i);let s=new vt(Ae.amber,10,6,1.5);s.position.set(.42,.6,.2),e.add(s);let r=Ic(1.7);Ge.add(r);let o=new Qe({color:Ae.parchment,transparent:!0,opacity:.7,depthWrite:!1}),a=new Re;for(let c=0;c<9;c++){let u=new Oe(new It(.22,.22),o);u.rotation.x=-Math.PI/2,u.position.y=.05,a.add(u)}let l=new Oe(new vi(.28,.42,4),o);l.rotation.x=-Math.PI/2,l.position.y=.05,a.add(l),Ge.add(a),Object.assign(Kt,{player:n,body:e,outline:t,lantern:i,lanternLight:s,shadow:r,dashGuide:a,dashGuideMat:o})}var za=.7,rv=1.1,ov=new ue(16758875),av=new ue(8250367),lv=new ue(9071320),_2=new ue(6277360),y2=[.22,.44,.66],v2=new ue(15134200);function cv(n){return n.traverse(e=>{if(!e.isMesh)return;e.material=e.material.clone();let t=e.material;t.userData.keep=!0,t.color.copy(v2),t.map&&(t.map=null),"vertexColors"in t&&(t.vertexColors=!1),t.emissive&&(t.emissive.set(3820138),t.emissiveIntensity=1),"metalness"in t&&(t.metalness=.6,t.roughness=.35)}),n}var uv=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)};function b2(n){let t=Math.floor(n/4.6),i=t*4.6+1.2+uv(t)*2.4,s=n-i;return s<0||s>.6?{e:0,dir:1}:{e:s<.04?s/.04:Math.pow(1-(s-.04)/.56,2),dir:uv(t+.5)<.5?-1:1}}function hv(n){let e=b2(n),t=Math.sin(n*.45)*.55,i=Math.sin(n*.9)*.25,s=Math.cos(n*.45)*.45*.55;return{x:t,z:i,y:Math.sin(n*1.6)*.12+Math.sin(n*.53)*.05,lean:-s*.35,pitch:.04+Math.sin(n*.7)*.03,turn:Math.sin(n*.31)*.12+e.dir*e.e*.38,tilt:Math.sin(n*.37)*.07+e.dir*e.e*.12,breath:1+Math.sin(n*1.1)*.035,tw:e.e}}var M2="clamp((1.9 - position.y) / 1.9, 0.0, 1.0)";function Od(n,e,t,{weight:i=M2,amp:s=.13,speed:r=1}={}){let o=`
  #include <begin_vertex>
  {
    float w = ${i}; w = w * w;
    float a = atan(position.z, position.x);
    float tt = uTime * ${r.toFixed(3)};
    transformed.x += sin(tt * 2.1 + position.y * 3.1 + a * 3.0) * ${s.toFixed(3)} * w;
    transformed.z += cos(tt * 1.7 + position.y * 2.6 + a * 2.0) * ${s.toFixed(3)} * w;
    transformed.y += sin(tt * 2.9 + a * 4.0) * ${(s*.4).toFixed(3)} * w;
  }`;return n.onBeforeCompile=a=>{a.uniforms.uTime=e,a.vertexShader=`uniform float uTime;
`+a.vertexShader.replace("#include <begin_vertex>",o)},n.customProgramCacheKey=()=>t+i+s+r,n}var vo=n=>Math.max(0,Math.min(1,n)),Ha=n=>n*n*(3-2*n),C0=()=>({sx:1,sy:1,y:0,lean:0,pitch:0,halo:0,haloScale:1,flat:0,lift:0,pull:0,back:0,lash:1,glow:0,shake:0}),S2={coil:{dur:.9,fn(n,e){let t=Ha(n);e.sy=1-.2*t,e.sx=1+.1*t,e.pitch=.3*t,e.back=t,e.pull=.25*t,e.halo=-n*2,e.glow=1.4*t,e.lash=1-.5*t,e.shake=.04*t}},sprint:{dur:1/0,fn(n,e){let t=Ha(vo(n/.15));e.sy=1-.15*t,e.sx=1+.08*t,e.flat=1.1*t,e.lash=1+1.5*t,e.glow=.8*t,e.halo=n*10}},toll:{dur:.95,fn(n,e){let t=vo(n/.22),i=Ha(vo((n-.22)/.36)),s=Ha(vo((n-.6)/.4)),r=i*(1-s);e.y=-.5*t*(1-i),e.sy=1-.25*t*(1-i)+.08*r,e.sx=1+.12*t*(1-i),e.lift=r,e.pull=r,e.haloScale=1+.3*r,e.glow=3*Math.exp(-(((n-.6)/.08)**2))+r}},stagger:{dur:.6,fn(n,e){let t=1-n;e.pitch=-.45*t*t,e.lean=Math.sin(n*30)*.18*t,e.sy=1-.12*Math.sin(Math.PI*Math.min(1,n*2)),e.lash=1+3*t,e.halo=Math.sin(n*40)*.6*t,e.glow=2*t,e.shake=.08*t}},rage:{dur:3,fn(n,e){let t=Ha(vo(n/.15)),i=Ha(vo((n-.85)/.15)),s=t*(1-i);e.y=.7*s,e.sy=1+.18*s,e.sx=1-.08*s,e.pitch=-.2*s,e.lift=s,e.pull=-.6*s,e.halo=n*14,e.haloScale=1+.45*s,e.glow=3*s+Math.sin(n*60)*.4*s,e.shake=.05*s,e.lash=1+s}}};function I0(n,{decoy:e=!1}={}){let t=new Re;t.name="warden";let i=new Re;i.scale.setScalar(rv),t.add(i);let s=new Re;i.add(s);let r=n("warden_body");r.position.y=za,s.add(r);let o={value:0};r.traverse(p=>{p.isMesh&&(p.material=Od(p.material.clone(),o,"warden-flow"))});let a=n("warden_halo");a.position.set(0,za+3.15,-.38),s.add(a);let l=y2.map((p,y)=>{let w=new Re;w.scale.setScalar(rv),t.add(w);let b=new Re;w.add(b);let A={value:0},E=Od(new Qe({color:lv,transparent:!0,opacity:.24-y*.065,depthWrite:!1}),A,"warden-ghost");return r.traverse(_=>{if(_.isMesh){let T=new Oe(_.geometry,E);T.position.y=za,T.renderOrder=-1,b.add(T)}}),{g:w,inner:b,u:A,mat:E,lag:p}}),c=[];for(let p of[-1,1]){let y=new Re;s.add(y);let w=[];for(let _=0;_<4;_++){let T=cv(n("warden_link"));T.scale.setScalar(.85),y.add(T),w.push(T)}let b=new Re;y.add(b);let A=n("warden_lantern");A.scale.setScalar(1.25),b.add(A);let E=cv(n("warden_link"));E.scale.setScalar(.55),E.position.set(0,-1.45,0),E.rotateY(Math.PI/2),b.add(E),c.push({s:p,links:w,pivot:b,lantern:A})}let u=[];t.traverse(p=>{!p.isMesh||!p.material.emissive||!p.material.emissive.getHex()||p.material.userData.keep||(p.material=p.material.clone(),u.push(p.material))});let h=new Oe(new Ui(1.4,20),new Qe({color:919574,transparent:!0,opacity:.45,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.03,t.add(h);let d=new L(0,1,0),f=new L,x=new ao(new L,new L,new L),v=(p,y,w,b=null)=>{p.position.set(w.x,w.y,w.z),y.rotation.set(w.pitch,w.turn,w.lean+w.tilt);let A=b?b.sx:1,E=b?b.sy:1;y.scale.set(A/Math.sqrt(w.breath),w.breath*E,A/Math.sqrt(w.breath))},m={root:t,rig:i,body:r,halo:a,sides:c,glows:u,realm:0,vel:new ie,mods:C0(),anim:null,animT:0,setRealm(p){m.realm=p;for(let y of u)y.color.copy(p?av:ov),y.emissive.copy(p?av:ov);for(let y of l)y.mat.color.copy(p?_2:lv)},setAnim(p){m.anim=p?S2[p]??null:null,m.animT=0,m.animName=m.anim?p:"",m.anim||(m.mods=C0())},stepAnim(p){if(!m.anim)return;m.animT+=p;let y=m.anim.dur,w=Number.isFinite(y)?vo(m.animT/y):m.animT;m.mods=C0(),m.anim.fn(w,m.mods),Number.isFinite(y)&&m.animT>=y&&m.setAnim(null)},tick(p){let y=hv(p),w=m.vel,b=m.mods;y.x+=Math.sin(p*90)*b.shake,y.z+=Math.cos(p*77)*b.shake,y.y+=b.y,y.lean+=b.lean,y.pitch+=b.pitch,y.lean-=tt.clamp(w.x*.045,-.5,.5),y.pitch+=tt.clamp(w.y*.04,-.4,.4),o.value=p,v(i,s,y,b),a.rotation.z=p*.45+y.tw*1.4+b.halo,a.rotation.x=Math.sin(p*.8)*.14+b.flat,a.scale.setScalar((1+Math.sin(p*2)*.04+y.tw*.08)*b.haloScale);for(let E of l)v(E.g,E.inner,hv(p-E.lag)),E.u.value=p-E.lag,E.g.position.x-=tt.clamp(w.x*E.lag*.5,-3,3),E.g.position.z-=tt.clamp(w.y*E.lag*.5,-3,3);for(let{s:E,links:_,pivot:T,lantern:O}of c){let I=Math.sin(p*1.3+E*.9-.4)*.22*b.lash;x.v0.set(E*.7,za+2.75,-.1);let U=tt.clamp(w.x*.12,-1.5,1.5),B=tt.clamp(w.y*.12,-1.5,1.5);x.v1.set(E*(1.7+I*.4)*(1-b.pull*.5)-U*.5,za+1.7+Math.sin(p*1.9+E)*.12+b.lift*1,.05+I-b.back*.4-B*.5),x.v2.set(E*(2.35+Math.sin(p*.8+E)*.08-b.pull*1.9)-U,za+2+Math.sin(p*1.3+E*2)*.1+b.lift*1.8,.15+I*.6-b.back*.8-B),_.forEach((W,N)=>{let X=(N+.5)/_.length;W.position.copy(x.getPoint(X)),W.quaternion.setFromUnitVectors(d,x.getTangent(X,f).normalize()),N%2&&W.rotateY(Math.PI/2)}),T.position.copy(x.v2),T.rotation.set(Math.sin(p*1.5+E)*.18*b.lash,0,Math.sin(p*1.2+E*.7-.6)*.22*E*b.lash),O.rotation.y=Math.sin(p*.9+E)*.5}let A=.85+.15*Math.sin(p*13)*Math.sin(p*7.3)+y.tw*.6;for(let E of u)E.emissiveIntensity=A+b.glow}};if(e){for(let p of l)p.g.visible=!1;h.visible=!1,t.traverse(p=>{p.isMesh&&p.material&&p!==h&&(p.material=p.material.clone(),p.material.transparent=!0,p.material.opacity=.4,p.material.depthWrite=!1)}),u.length=0,t.traverse(p=>{p.isMesh&&p.material.emissive&&p.material.emissive.getHex()&&!p.material.userData.keep&&u.push(p.material)}),t.visible=!1}return m.setRealm(0),m.tick(0),m}var dv=Math.PI*2,Gi=n=>Math.sin(n)*.6+Math.sin(n*2.3+1.7)*.3+Math.sin(n*5.1+.4)*.1;function ds(n,e=.5){let t=new Oe(new Ui(e,16),new Qe({color:919574,transparent:!0,opacity:.4,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.02,n.add(t),t}function Ga(n,e,t,i){return n.traverse(s=>{s.isMesh&&(s.material=Od(s.material.clone(),e,t,i))}),n}function Pc(n){let e=[];return n.traverse(t=>{t.isMesh&&t.material.emissive?.getHex()&&(t.material=t.material.clone(),e.push(t.material))}),e}var fv=(n,e,t,i)=>(n.position.set(e,t,i),n),un=(n,e,t,i)=>{let s=new Re;return s.position.set(e,t,i),n.add(s),s},Lc={mourner:{name:"Veiled Mourner",level:"last_ward",role:"slow, tanky chaser",build(n,e=0){let t=new Re,i=un(t,0,0,0),s={value:0},r=Ga(n("spirit_mourner"),s,"sp-mourner",{weight:"clamp((1.0 - position.y) / 1.0, 0.0, 1.0)",amp:.08});i.add(r);let o=un(i,0,1.6,.04);return o.add(Ga(n("spirit_mourner_veil"),s,"sp-veil",{weight:"clamp(-position.y / 1.5, 0.0, 1.0)",amp:.12,speed:.8})),ds(t,.45),{root:t,tick(a){a+=e,s.value=a,i.position.y=.12+Math.sin(a*1.1)*.06,i.rotation.z=Math.sin(a*.6)*.05,i.rotation.x=.06+Math.sin(a*.4)*.04,o.rotation.x=-.15-Math.sin(a*1.4)*.1,o.rotation.z=Gi(a*.7)*.06}}}},moth:{name:"Lantern Moth",level:"old_churchyard",role:"fast, erratic flier",build(n,e=0){let t=new Re,i=un(t,0,0,0);i.add(n("spirit_moth"));let s=[-1,1].map(o=>{let a=un(i,o*.1,.76,.08),l=n("spirit_moth_wing");return l.scale.x=o,a.add(l),{p:a,s:o}}),r=Pc(i);return ds(t,.35),{root:t,tick(o){o+=e;let a=Math.sin(o*16+Math.sin(o*3)*.8);for(let{p:l,s:c}of s)l.rotation.z=c*(.15+a*.65),l.rotation.y=c*Math.sin(o*16)*.12;i.position.set(Gi(o*1.3)*.2,.35+Math.abs(Math.sin(o*4))*.12+Gi(o*2.1)*.06,Gi(o*1.1+4)*.15),i.rotation.set(.15+a*.05,Gi(o*.9)*.6,Gi(o*1.7)*.15);for(let l of r)l.emissiveIntensity=.8+.4*(.5+.5*Math.sin(o*5))}}}},bell:{name:"Bell Imp",level:"bell_tower",role:"rings out shockwave pulses",build(n,e=0){let t=new Re,i=un(t,0,1.7,0),s=fv(n("spirit_bell"),0,-1.28,0);i.add(s);let r=un(i,0,-.35,0);return r.add(n("spirit_bell_tongue")),ds(t,.45),{root:t,tick(o){o+=e;let a=Math.sin(o*2.4)*.35*(.6+.4*Math.sin(o*.5));i.rotation.z=a,i.rotation.x=Math.sin(o*1.3)*.08,r.rotation.z=-Math.sin(o*2.4-.9)*.45,i.position.y=1.7+Math.sin(o*1.2)*.08}}}},digger:{name:"Gravedigger Shade",level:"hollow_grounds",role:"leaves lingering pits",build(n,e=0){let t=new Re,i={value:0},s=un(t,0,.05,0);s.add(Ga(n("spirit_digger"),i,"sp-digger",{weight:"clamp((0.6 - position.y) / 0.6, 0.0, 1.0)",amp:.07}));let r=un(s,0,.82,.5);return r.add(n("spirit_digger_shovel")),ds(t,.5),{root:t,tick(o){o+=e,i.value=o;let a=o/2.4%1,l=a<.45?a/.45:0,c=a>=.45&&a<.6?(a-.45)/.15:a>=.6?1:0,u=a>=.7?Math.sin((a-.7)/.3*Math.PI):0;r.rotation.x=-.9*l*(1-c)+.55*c-1*u,s.rotation.x=.1+.25*c-.2*u,s.position.y=.05+Math.sin(o*1.5)*.03-.06*c}}}},wick:{name:"Wickling",level:"old_churchyard",role:"leaves a short burning trail",build(n,e=0){let t=new Re,i=un(t,0,0,0);i.add(n("spirit_wick"));let s=un(i,0,.92,0);s.add(n("spirit_wick_flame"));let r=Pc(s);return ds(t,.4),{root:t,tick(o){o+=e,i.rotation.z=Math.sin(o*1.1)*.08,i.scale.set(1+Math.sin(o*1.6)*.03,1-Math.sin(o*1.6)*.03,1),s.rotation.z=-i.rotation.z*1.6+Gi(o*6)*.12,s.rotation.x=Gi(o*5+2)*.1,s.scale.set(1+Gi(o*9)*.08,1+Gi(o*7+1)*.2,1);for(let a of r)a.emissiveIntensity=.85+Gi(o*11)*.2}}}},choir:{name:"Ossuary Choir",level:"catacombs",role:"skulls orbit as a moving shield",build(n,e=0){let t=new Re,i=un(t,0,0,0);i.add(n("spirit_choir_core"));let s=[0,1,2].map(a=>{let l=n("spirit_choir_skull");return t.add(l),l}),r=Pc(t);ds(t,.5);let o=!1;return{root:t,shatter(){o=!0;for(let a of s)a.visible=!1},tick(a){a+=e,i.position.y=Math.sin(a*1.4)*.06,i.scale.setScalar((1+Math.sin(a*3)*.06)*(o?1.15:1)),s.forEach((l,c)=>{let u=a*1.3+c*dv/3;l.position.set(Math.cos(u)*.48,.78+Math.sin(a*2.2+c*2)*.12,Math.sin(u)*.48),l.rotation.set(Math.sin(a*6+c)*.15,-u+Math.PI/2,Math.sin(a*3+c)*.1)});for(let l of r)l.emissiveIntensity=.8+.3*Math.sin(a*3)}}}},raven:{name:"Raven Wraith",level:"bell_tower",role:"swoops in straight lines",build(n,e=0){let t=new Re,i={value:0},s=un(t,0,0,0);s.add(Ga(n("spirit_raven"),i,"sp-raven",{weight:"clamp((0.55 - position.y) / 0.55, 0.0, 1.0)",amp:.08}));let r=[-1,1].map(o=>{let a=un(s,o*.15,.78,.02),l=n("spirit_raven_wing");return l.scale.x=o,a.add(l),{p:a,s:o}});return ds(t,.45),{root:t,tick(o){o+=e,i.value=o;let a=Math.sin(o*.9)>-.2?1:.15,l=Math.sin(o*9)*a;for(let{p:h,s:d}of r)h.rotation.z=d*(-.1+l*.7+(1-a)*-.25);s.position.y=.3+l*.06+Math.sin(o*.9)*.08;let c=Math.floor(o/1.7),u=Math.sin(c*12.9898)*.6;s.rotation.y+=(u-s.rotation.y)*.25,s.rotation.x=.1-l*.05}}}},bloom:{name:"Bloom Wraith",level:"forgotten_gardens",role:"roots in place, sprays pollen shots",build(n,e=0){let t=new Re,i=un(t,0,0,0);i.add(n("spirit_bloom"));let s=un(i,0,1.05,.08),r=[0,1,2,3,4].map(a=>{let l=un(s,0,0,0);l.rotation.y=a*dv/5;let c=un(l,0,-.04,.1);return c.add(n("spirit_bloom_petal")),c}),o=Pc(i);return ds(t,.5),{root:t,tick(a){a+=e;let l=.5+.5*Math.sin(a*1.2);for(let c of r)c.rotation.x=.35+l*.95;i.rotation.z=Math.sin(a*.8)*.07,i.rotation.x=Math.sin(a*.6+1)*.05,s.rotation.y=a*.3;for(let c of o)c.emissiveIntensity=.7+l*.5}}}},shackled:{name:"Shackled",level:"hollow_grounds",role:"slow, but its ball sweeps an arc",build(n,e=0){let t=new Re,i={value:0},s=un(t,0,0,0);s.add(Ga(n("spirit_shackled"),i,"sp-shackled",{weight:"clamp((0.7 - position.y) / 0.7, 0.0, 1.0)",amp:.09}));let r=n("spirit_shackle_ball");t.add(r);let o=Array.from({length:9},()=>{let h=n("spirit_shackle_link");return h.scale.setScalar(1.6),t.add(h),h});ds(t,.5);let a=new ao(new L,new L,new L),l=new L(0,1,0),c=new L,u=new L;return{root:t,tick(h){h+=e,i.value=h;let d=h/2.6%1,f=Math.sin(Math.min(1,d/.6)*Math.PI),x=d>.55&&d<.75?(d-.55)/.2:d>=.75?1:0;s.rotation.x=.05+f*.3,s.position.z=f*.18,s.position.y=.1+Math.sin(h*1.3)*.04,r.position.set(1.15,0,-1.05+x*.3),r.rotation.x=x*1.2,u.set(.55,.64,.2).applyEuler(s.rotation).add(s.position);let v=new L(1.15,.42,-1.05+x*.3);a.v0.copy(u),a.v2.copy(v),a.v1.copy(u).lerp(v,.5).setY(.15+f*.3),o.forEach((m,p)=>{let y=(p+.5)/o.length;m.position.copy(a.getPoint(y)),m.quaternion.setFromUnitVectors(l,a.getTangent(y,c).normalize()),p%2&&m.rotateY(Math.PI/2)})}}}},mask:{name:"Hollow Mask",level:"last_ward",role:"blinks between realms",build(n,e=0){let t=new Re,i={value:0},s=un(t,0,1.1,0);s.add(n("spirit_mask"));for(let[o,a,l,c,u]of[[-.22,.12,-.5,-.5,.95],[.22,.12,.5,.5,.95],[-.12,-.15,-.2,-.22,1.1],[.12,-.15,.2,.22,1.05],[0,.25,0,0,.8]]){let h=Ga(n("spirit_mask_ribbon"),i,"sp-ribbon",{weight:"clamp(-position.y, 0.0, 1.0)",amp:.16,speed:.9});h.scale.setScalar(u),h.rotation.set(-.9,l,c),s.add(fv(h,o,a,-.1))}let r=Pc(s);return ds(t,.35),{root:t,tick(o){o+=e,i.value=o,s.position.y=1.1+Math.sin(o*1)*.1;let a=Math.floor(o/2.3),l=Math.sin(a*78.233)*.4,c=o/2.3%1;s.rotation.z=c<.12?l*c/.12:l*Math.max(0,1-(c-.12)/.6),s.rotation.y=Math.sin(o*.5)*.35,s.rotation.x=Math.sin(o*.7)*.08;for(let u of r)u.emissiveIntensity=.7+.5*Math.max(0,Math.sin(o*2))}}}}},bD=Object.keys(Lc);var pv=1234567,nt=()=>(pv=pv*16807%2147483647)/2147483647,Vi=n=>Math.sin(n)*.6+Math.sin(n*2.3+1.7)*.3+Math.sin(n*5.1+.4)*.1,Nc=n=>{for(let e=n;e;e=e.parent)if(!e.visible)return!1;return!0},w2=(()=>{let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createImageData(64,64);for(let r=0;r<64;r++)for(let o=0;o<64;o++){let a=Math.hypot(o+.5-32,r+.5-32)/32,l=a>=1?0:Math.round(Math.pow(1-a,1.8)*5)/5;i.data.set([255,255,255,l*255],(r*64+o)*4)}t.putImageData(i,0,0);let s=new Gn(e);return s.magFilter=s.minFilter=ft,s})(),mv={candle:n=>.86+Vi(n*11)*.12+Vi(n*23)*.04,lamp:n=>.93+Vi(n*6)*.05-(Math.sin(n*.37)>.97?.25:0),brazier:n=>.82+Vi(n*5)*.16+Vi(n*13)*.08,magic:n=>.85+Math.sin(n*1.3)*.15,window:n=>.97+(Math.sin(n*.21)>.985?-.3*Math.abs(Math.sin(n*40)):0),steady:()=>1},gv=new Set(["candle","lamp","brazier","window"]),P0=[],L0=[];function Et(n,e,t,i,{color:s=16758875,size:r=1.2,kind:o="candle",opacity:a=.55}={}){let l=new ba({map:w2,color:s,transparent:!0,opacity:a,blending:rs,depthWrite:!1}),c=new Kl(l);return c.position.set(e,t,i),c.scale.setScalar(r),c.renderOrder=6,n.add(c),P0.push({s:c,kind:o,size:r,opacity:a,phase:nt()*100}),c}function Fd(n,e="lamp"){return L0.push({L:n,kind:e,base:n.intensity,phase:nt()*100}),n}var kd=1400,Zs=new zt,Ud=new Float32Array(kd*3),Dc=new Float32Array(kd*4),_v=new Float32Array(kd);Zs.setAttribute("position",new Ot(Ud,3));Zs.setAttribute("color",new Ot(Dc,4));Zs.setAttribute("size",new Ot(_v,1));Zs.setDrawRange(0,0);var T2=new $t({vertexShader:"attribute float size; attribute vec4 color; varying vec4 vC; void main(){ vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_PointSize = size; }",fragmentShader:"varying vec4 vC; void main(){ gl_FragColor = vec4(vC.rgb * vC.a * 1.6, vC.a); }",transparent:!0,depthWrite:!1,blending:rs}),N0=new ks(Zs,T2);N0.frustumCulled=!1;N0.renderOrder=7;Ge.add(N0);var Ks=[],Nn=n=>new ue(n).convertSRGBToLinear(),E2={ember(n,e,t){n.vx+=Vi(t*3+n.k)*e*.8,n.vz+=Vi(t*2.7+n.k*2)*e*.8,n.vy-=e*.15},firefly(n,e,t){n.x=n.ox+Math.sin(t*.6+n.k)*n.r,n.z=n.oz+Math.sin(t*.47+n.k*1.7)*n.r*.8,n.y=n.oy+Math.sin(t*1.1+n.k)*.25,n.blink=.5+.5*Math.sin(t*2.5+n.k*3)},petal(n,e,t){n.vx=Math.sin(t*1.7+n.k)*.35+n.wind,n.vz=Math.cos(t*1.3+n.k)*.2},mote(n,e,t){n.vx=Vi(t*.4+n.k)*.08,n.vz=Vi(t*.35+n.k*1.3)*.08},ash(n,e,t){n.vx=n.wind+Vi(t*1.5+n.k)*.4,n.vz=Vi(t*1.2+n.k)*.3},swirl(n,e,t){n.a+=e*n.w,n.h+=e*n.rise;let i=n.life/n.max,s=n.r*(n.inward?i:1);n.x=n.ox+Math.cos(n.a)*s*n.sx,n.z=n.oz+Math.sin(n.a)*s*n.sz,n.y=n.oy+n.h,n.vx=n.vy=n.vz=0},spark(n,e){n.vy-=e*3}};function Rr(n,e){Ks.length>=kd||Ks.push({type:n,vx:0,vy:0,vz:0,k:nt()*100,blink:1,sz:1,...e,max:e.life})}var D0=[];function bo(n,e,t){let i={parent:n,rate:e,fn:t,acc:nt()};return D0.push(i),i}var fs=(n,e,t,i,{rate:s=3,color:r=16758875,spread:o=.15,up:a=.6,life:l=1.6}={})=>bo(n,s,()=>Rr("ember",{x:e+(nt()-.5)*o,y:t,z:i+(nt()-.5)*o,vy:a*(.6+nt()*.6),life:l*(.6+nt()*.6),c0:Nn(r),c1:Nn(9321022),sz:nt()<.3?2:1})),Bd=(n,e,t,{n:i=10,area:s=[10,8],color:r=16769690,y:o=.9}={})=>{for(let a=0;a<i;a++)Rr("firefly",{parent:n,ox:e+(nt()-.5)*s[0],oz:t+(nt()-.5)*s[1],oy:o+nt()*1.2,r:.6+nt()*1.2,life:1e9,c0:Nn(r),c1:Nn(r),sz:2})},zd=(n,{rate:e=3,colors:t=[14256836,12868218,16175525],area:i=[24,18],wind:s=.25}={})=>bo(n,e,()=>{let r=t[Math.floor(nt()*t.length)];Rr("petal",{x:(nt()-.5)*i[0],y:4+nt()*2,z:(nt()-.5)*i[1]-1,vy:-.45-nt()*.2,wind:s*(.5+nt()),life:10,c0:Nn(r),c1:Nn(r),sz:nt()<.4?2:1})}),Hd=(n,{rate:e=4,color:t=16243632,area:i=[22,18],y:s=[.3,3],life:r=6}={})=>bo(n,e,()=>Rr("mote",{x:(nt()-.5)*i[0],y:s[0]+nt()*(s[1]-s[0]),z:(nt()-.5)*i[1]-1,vy:.03,life:r,c0:Nn(t),c1:Nn(t),sz:1,fade:!0})),yv=(n,{rate:e=8,wind:t=1.4,colors:i=[10261416,16751164]}={})=>bo(n,e,()=>{let s=i[nt()<.8?0:1];Rr("ash",{x:-14+nt()*4,y:.5+nt()*4,z:(nt()-.5)*20-1,vy:-.05,wind:t*(.7+nt()*.6),life:14,c0:Nn(s),c1:Nn(s),sz:nt()<.3?2:1,fade:!0})}),Wi=(n,e,t,i,{rate:s=6,color:r=12165608,r:o=.8,rise:a=.5,w:l=2.5,life:c=2.2,sx:u=1,sz:h=1,inward:d=!1,color2:f}={})=>bo(n,s,()=>Rr("swirl",{ox:e,oy:t,oz:i,a:nt()*Math.PI*2,h:0,r:o*(.7+nt()*.5),rise:a*(.6+nt()*.8),w:l*(nt()<.5?1:1.15),sx:u,sz:h,inward:d,life:c,c0:Nn(r),c1:Nn(f??r),sz:nt()<.35?2:1,x:e,y:t,z:i})),Dn=(n,e,t,i,{n:s=6,color:r=16769690}={})=>{for(let o=0;o<s;o++){let a=nt()*6.28;Rr("spark",{x:e,y:t,z:i,vx:Math.cos(a)*1.2,vy:1+nt(),vz:Math.sin(a)*1.2,life:.5+nt()*.4,c0:Nn(r),c1:Nn(14245934),sz:1})}},O0=(n,e,t,{color:i=16758875,color2:s=9321022,up:r=.5,life:o=.9}={})=>Rr("ember",{x:n+(nt()-.5)*.12,y:e,z:t+(nt()-.5)*.12,vy:r*(.5+nt()),life:o*(.6+nt()*.6),c0:Nn(i),c1:Nn(s),sz:1}),U0=nt,xv=0,Va=0;function vv(n,e=0){let t=Math.min(.1,Math.max(0,n-xv));xv=n,Va+=(e-Va)*Math.min(1,t*7);for(let r of P0){if(!Nc(r.s))continue;let o=mv[r.kind](n+r.phase),a=gv.has(r.kind);r.s.material.opacity=r.opacity*o*(a?1-Va*.55:1+Va*.3),r.s.scale.setScalar(r.size*(.94+(o-.9)*.6))}for(let r of L0)Nc(r.L)&&(r.L.intensity=r.base*mv[r.kind](n+r.phase)*(gv.has(r.kind)?1-Va*.55:1+Va*.25));for(let r of D0)if(Nc(r.parent))for(r.acc+=r.rate*t;r.acc>=1;)r.acc-=1,r.fn();let i=0;for(let r=0;r<Ks.length;r++){let o=Ks[r];if(o.parent&&!Nc(o.parent)){Ks[i++]=o;continue}o.life-=t,!(o.life<=0)&&(E2[o.type](o,t,n),o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.y<.03&&(o.y=.03,o.vy=0),Ks[i++]=o)}Ks.length=i;let s=0;for(let r of Ks){if(r.parent&&!Nc(r.parent))continue;let o=r.life/r.max,a=r.fade?Math.min(1,Math.min(o,1-o)*4):Math.min(1,o*2.5);a*=r.blink,Ud[s*3]=r.x,Ud[s*3+1]=r.y,Ud[s*3+2]=r.z;let l=r.c0,c=r.c1,u=1-o;Dc[s*4]=l.r+(c.r-l.r)*u,Dc[s*4+1]=l.g+(c.g-l.g)*u,Dc[s*4+2]=l.b+(c.b-l.b)*u,Dc[s*4+3]=a,_v[s]=r.sz+1,s++}Zs.setDrawRange(0,s),Zs.attributes.position.needsUpdate=Zs.attributes.color.needsUpdate=Zs.attributes.size.needsUpdate=!0}var bv=()=>({particles:Ks.length,glows:P0.length,lights:L0.length,emitters:D0.length});var g={mode:Xy,state:"title",realm:0,realmVis:0,hp:C.player.maxHp,score:0,combo:0,comboTimer:0,best:0,pos:new ie(0,6.5),facing:new ie(0,-1),timeLeft:Ec,elapsed:0,dashCd:0,dashRemaining:0,dashStart:new ie,dashEnd:new ie,dashHit:new Set,invuln:0,spawnClock:0,hitStop:0,shake:0,flash:0,hurt:0,ripple:-1,moving:0,step:0,banished:0,maxCombo:0,seed:0,dashId:0,notes:new Set,crossed:!1,touchCross:!1},Ce={enemies:[],projectiles:[]},oi=new Set,Jn={x:0,y:0,active:!1,mag:1},Mv=()=>g.state==="paused"||g.state==="tutorial"||g.state==="story"||g.state==="cutscene"||g.state==="relic"||g.state==="bag";var tn={old_churchyard:hs},ai=n=>(tn[n]||(tn[n]=new Re,tn[n].name="set:"+n,Ge.add(tn[n])),tn[n]),F0=[],ps=n=>{F0.push(n)};function ms(n,e){let s=document.createElement("canvas");s.width=s.height=384;let r=s.getContext("2d"),o=n,a=()=>(o=o*16807%2147483647)/2147483647;e({g:r,N:384,px:12,cx:384/2,cy:384/2+12,rnd:a});let l=new Gn(s);return l.magFilter=l.minFilter=ft,l.colorSpace=Dt,l}var Oc=(n,e)=>{let t=n*374761393+e*668265263|0;return t=(t^t>>13)*1274126177,((t^t>>16)>>>0)/4294967295},On=16758875,Uc=16751164,Fc=6287576,Mo=10189823,Sv=12165608,Wa=(n,e,t=()=>!0)=>n.traverse(i=>{i.isPointLight&&t(i)&&Fd(i,e)});function gs(n,e=32,t=-1){let i=new Oe(new It(e,e),new bi({map:n,gradientMap:Tr}));return i.rotation.x=-Math.PI/2,i.position.z=t,i.receiveShadow=!0,i}function kc(n,e,t,i,s,r,{skip:o,skipPost:a,scale:l=1}={}){let c=Math.hypot(s-t,r-i),u=Math.round(c/3.2),h=Math.atan2(-(r-i),s-t);for(let d=0;d<=u;d++){let f=d/u,x=t+(s-t)*f,v=i+(r-i)*f;if((!a||!a(x,v))&&Y("pillar",x,v,0,1,n),d<u){let m=x+(s-t)/u/2,p=v+(r-i)/u/2;(!o||!o(m,p))&&Y(e,m,p,h,c/u/3.2*l,n)}}}var k0={};Ji(k0,{build:()=>A2,fx:()=>R2,light:()=>C2});function A2(){let n=ai("old_churchyard");Y("gate",0,9.6,0,1,n);for(let e of[-1,1])Y("statue_mourner",e*3.5,-10.5,e*-.25,1,n),Y("candles",e*2.75,-10.05,e*.6,1,n),Y("urn",e*3.7,10.7,0,1,n),Y("urn",e*10.7,-8.7,e*.4,.9,n);Y("wall_ruin",-12.75,-3.6,Math.PI/2,1,n),Y("wall_ruin",12.75,1.4,-Math.PI/2+.08,1,n),Y("wall_ruin",-8.1,-11.4,.05,1,n),Y("wall_ruin",8.4,-11.3,Math.PI-.1,1,n),Y("rubble",-12.8,-.6,.4,1,n),Y("rubble",12.8,4.3,2.2,1,n),Y("rubble",-6,-11.7,1.1,.9,n),Y("rubble",6.2,11.1,-.7,.9,n);for(let[e,t,i]of[[-8.7,-4.7,.3],[9.3,2.7,1.2],[-9.1,6.5,2],[7.7,-7.9,.8]])Y("candles",e,t,i,1,n)}function R2(){let n=tn.old_churchyard,e=ai("old_churchyard");for(let[t,i]of[[-9.6,-7.4],[9.6,-7.4],[-9.6,7.6],[9.6,7.6],[-2.2,9.7],[2.2,9.7]])Et(n,t,2.12,i,{color:On,size:2.2,kind:"lamp"}),fs(n,t,2.3,i,{rate:.6,up:.4});Et(n,0,2.9,-10.1,{color:On,size:4.5,kind:"window",opacity:.45});for(let[t,i]of[[-2.75,-10.05],[2.75,-10.05],[-8.7,-4.7],[9.3,2.7],[-9.1,6.5],[7.7,-7.9]])Et(e,t,.6,i,{color:On,size:1.1,kind:"candle"}),fs(e,t,.65,i,{rate:.5,up:.3,life:1});Bd(n,0,-1,{n:14,area:[22,17],color:16765562,y:.6}),zd(n,{rate:1.2,colors:[14715452,12865594,12152136],wind:.35})}var C2={hemi:13219558,hemiI:1.45,moon:13220095,moonI:1.1};var V0={};Ji(V0,{build:()=>U2,fx:()=>k2,light:()=>B2});var Ei=(n,e,t)=>({kind:"wanderer",realm:n,pos:[e,t]}),wv=(n,e,t)=>({kind:"wisp",realm:n,pos:[e,t]}),So=Object.freeze({id:"old_churchyard",name:"The Old Churchyard",rounds:[{spawns:[Ei(1,-.4,3.4),Ei(1,.4,2.1),Ei(1,-.4,.8)]},{spawns:[Ei(0,-6,-4),Ei(0,-6,-2.5),Ei(0,-6,-1),Ei(1,6,-3),Ei(1,6,-1.5)]},{spawns:[Ei(0,-5,-5),Ei(0,5,-5),Ei(1,-4,2),Ei(1,4,2),wv(0,-7,-6),wv(1,7,-6)]}]});var Tv={levels:{old_churchyard:"The Old Churchyard",forgotten_gardens:"Forgotten Gardens",catacombs:"Catacombs",last_ward:"The Last Ward",hollow_grounds:"Hollow Grounds",bell_tower:"The Bell Tower"},title:"Graveyard Shift",loading:"LOADING",overtime:{warn:"NEXT STOP: {place}",arrive:"{place}"},phases:[{until:30,label:"OPENING HOURS"},{until:60,label:"VISITING HOURS"},{until:105,label:"AFTER HOURS"},{until:150,label:"LATE SHIFT"},{until:181,label:"WITCHING HOUR"}],results:{newBest:"NEW HIGH SCORE",score:"SCORE",souls:"SOULS",chain:"BEST CHAIN",best:"HIGH SCORE"},modeSelect:{title:"SELECT YOUR SHIFT",locked:"COMING SOON",choose:"SELECT",clockIn:"CLOCK IN",back:"BACK",tapCard:"SELECT A SHIFT",tapAgain:"TAP AGAIN TO CLOCK IN",change:"CHANGE SHIFT",difficulty:{label:"DIFFICULTY",tiers:["VERY EASY","EASY","MEDIUM","HARD","VERY HARD"],keys:"W/S"},modes:{night:{name:"NIGHT SHIFT",desc:"One night. Six haunted grounds.",lines:[["book","STORY"],["layers","6 LEVELS"]]},quick:{name:"QUICK SHIFT",desc:"A shorter shift featuring campaign highlights.",lines:[["hourglass","5-10 MIN"],["lightning","HIGHLIGHTS"]]},endless:{name:"OVERTIME",desc:"Survive until the dead overwhelm you.",lines:[["infinity","ENDLESS"],["trophy","BEST {best}"]]}}},rounds:{label:"ROUND {n}/{total}",next:"NEXT ROUND IN {s}",start:"ROUND {n}",clear:"ROUND CLEAR"},story:{skip:"SKIP"},campaign:{relicTitle:"CHOOSE A RELIC",exit:"EXIT OPEN",exitHint:"ENTER TO CONTINUE",watch:"POCKET WATCH",watchDesc:"20% SHORTER DASH COOLDOWN",key:"CARETAKER'S KEY",keyDesc:"25% LONGER DASH",flowers:"WARD BUBBLE",flowersDesc:"BLOCKS THE NEXT HIT",owned:"ALREADY OWNED",level:"LEVEL {n}/6",souls:"SOULS {have}/{need}",wards:"WARDS {n}",boss:"WARDEN {hp}"},items:{lure_paper:{name:"PAPER LANTERN",desc:"Distracts nearby ghosts until destroyed."},lure_brass:{name:"BRASS LANTERN",desc:"A tougher decoy with a wider attraction range."},lure_spirit:{name:"SPIRIT LANTERN",desc:"A long-lasting decoy that attracts crowds of ghosts."},spellbook:{name:"SPELLBOOK",desc:"Repels nearby ghosts in both realms."},bellstone:{name:"BELLSTONE",desc:"Releases a shockwave that knocks back ghosts in both realms."},heart:{name:"HEART"},shield:{name:"WARD BUBBLE"},magnet:{name:"SOUL DRAW"},hourglass:{name:"STILLWATER"},parcel:{name:"PARCEL"},swift:{name:"FLEET FOOT"}},bag:{title:"BAG",empty:"EMPTY",use:"USE",close:"CLOSE",hint:"1-5 use | I close",hintPause:"1-5 or Enter: place item and resume",hintTc:"Tap an item to use it",reach:"{m} M",full:"BAG FULL",tooMany:"LANTERN LIMIT REACHED",button:"BAG",got:"{item} +1",heart:"+1 HEART",shield:"WARD ACTIVE",magnet:"SOUL DRAW ACTIVE",hourglass:"TIME SLOWED",swift:"DASH BOOSTED",popped:"WARD BROKEN"},hud:{crossKey:"<kbd>SPACE</kbd> CROSS",tapCross:"<kbd>DOUBLE TAP</kbd>",chain:"CHAIN x{n}",pauseAria:"Pause",pauseLabel:"PAUSE",continueKey:"PRESS ANY KEY",continueTap:"<kbd>TAP</kbd>",continueSuffix:"TO CONTINUE"},stats:{score:"SCORE",souls:"SOULS BANISHED",bestChain:"BEST CHAIN",highScore:"HIGH SCORE"},titleScreen:{moveKb:"<kbd>WASD</kbd> / <kbd>ARROWS</kbd> move",crossKb:"<kbd>SPACE</kbd> dash into the other realm",moveTc:"<kbd>DRAG</kbd> anywhere to move",crossTc:"<kbd>DOUBLE TAP</kbd> to dash into the other realm",startKb:"PRESS <kbd>ENTER</kbd>",startTc:"<kbd>TAP</kbd>",startSuffix:"TO CLOCK IN",hints:"<kbd>P</kbd> pause | <kbd>R</kbd> restart | <kbd>M</kbd> mute",best:"BEST {n}"},pause:{title:"PAUSED",resumeKb:"<kbd>P</kbd> to resume",resumeTc:"<kbd>TAP</kbd> TO RESUME"},menu:{title:"PAUSED",tabs:{pause:"PAUSE",bag:"BAG",howto:"HOW TO PLAY",controls:"CONTROLS",settings:"SETTINGS",credits:"CREDITS"},slides:{prev:"Previous",next:"Next",loading:"Loading"},pause:{lead:"The dead can wait."},settings:{sfx:"Sound effects",music:"Music",muteHint:"<kbd>M</kbd> toggles mute."},credits:{lead:"Credits",items:[{title:"Keyboard & touch icons",body:'Pixel keyboard and touch-gesture UI by <a href="https://szatanik-studio.itch.io/" target="_blank" rel="noopener noreferrer">Szatanik Studio</a>.'},{title:"Chiptune music",body:"Chiptune score by Justin Bright."},{title:"Cutscenes & story scenes",body:'Pre-rendered with <a href="https://github.com/siliconjungle/shapeshift-labs-ink-studio" target="_blank" rel="noopener noreferrer">Ink Studio</a> by siliconjungle.'}]},resume:"RESUME",restart:"RESTART",hintKb:"<kbd>P</kbd> or <kbd>ESC</kbd> to resume",hintTc:"<kbd>TAP</kbd> Resume to continue"},win:{title:"SHIFT COMPLETE",againKb:"<kbd>ENTER</kbd>",againTc:"<kbd>TAP</kbd>",againSuffix:"to clock in again"},lose:{title:"SHIFT INCOMPLETE",againKb:"<kbd>ENTER</kbd>",againTc:"<kbd>TAP</kbd>",againSuffix:"to try again"}};var Ev={titleScreen:{ariaLabel:"Graveyard Shift",flavor:"The dead don't stay dead.<br>Unfortunately, you're on the clock.",howto:"Ghosts in the other world are dim. Cross through them to banish.",howtoTouch:"<kbd>DOUBLE TAP</kbd> a dim ghost to dash at it.",howtoEnd:""},tips:{intro:"Your shift begins at nine.<br>Please return the deceased to their graves.",crossKb:"Dim ghosts are in the <b>other</b> world.<br>Face them and press <kbd>SPACE</kbd> to cross through.",crossTc:"Dim ghosts are in the <b>other</b> world.<br>Face them (or aim at one) and <kbd>DOUBLE TAP</kbd> to cross through.",wisp:'"Not all the deceased are the same but, a gentle reminder<br>of their condition is usually sufficient."',moth:"Lantern Moths weave as they come.<br>Lead them with your dash.",bloom:"Bloom Wraiths stay rooted and spray <b>pollen</b> in a fan.<br>Slip between the shots.",choir:"The Ossuary Choir hides behind its skulls.<br>The <b>first</b> dash breaks the ring. The <b>second</b> sends it home.",bell:"Bell Imps toll a <b>shockwave</b>.<br>Watch the ring flicker, then step aside, cross over or dash through it."},menu:{howto:{lead:"Night shift orientation",clips:[{id:"cross",src:"clips/cross.gif",caption:"Face the ghosts and press <kbd>SPACE</kbd> to cross through.",captionTc:"Face the ghosts and <kbd>DOUBLE TAP</kbd> to cross through."},{id:"shift",src:"clips/shift.gif",caption:"Dim ghosts can't hurt you. Ghosts in your world can.",captionTc:"Dim ghosts can't hurt you. Ghosts in your world can."},{id:"chain",src:"clips/chain.gif",caption:"Chain banishes to boost your score.",captionTc:"Chain banishes to boost your score."}]},controls:{keyboard:[{keys:"<kbd>WASD</kbd> / <kbd>ARROWS</kbd>",action:"Move"},{keys:"<kbd>SPACE</kbd>",action:"Cross worlds + dash"},{keys:"<kbd>I</kbd> / <kbd>TAB</kbd>",action:"Open the bag (Night Shift)"},{keys:"<kbd>1</kbd>-<kbd>5</kbd>",action:"Use a bag item"},{keys:"<kbd>P</kbd> / <kbd>ESC</kbd>",action:"Pause / resume"},{keys:"<kbd>R</kbd>",action:"Restart shift"},{keys:"<kbd>M</kbd>",action:"Mute / unmute"}],touch:[{keys:"<kbd>DRAG</kbd>",action:"Move (floating stick)"},{keys:"<kbd>DOUBLE TAP</kbd>",action:"Cross worlds + dash"},{keys:"<kbd>TAP</kbd> Ghost",action:"Aim dash at a dim ghost"},{keys:"Bag",action:"Open the bag, tap an item to use it"},{keys:"Pause",action:"Open this menu"},{keys:"<kbd>TAP</kbd>",action:"Clock back in"}]}},win:{flavor:'"Congratulations on completing your first shift.<br>Please report for duty tomorrow."'},lose:{flavor:"The lantern gutters out at {time}."},toasts:{midnight:"Almost midnight. Hold on."}};var Gd={w:{spr:"key_w",label:"W"},a:{spr:"key_a",label:"A"},s:{spr:"key_s",label:"S"},d:{spr:"key_d",label:"D"},p:{spr:"key_p",label:"P"},r:{spr:"key_r",label:"R"},m:{spr:"key_m",label:"M"},space:{spr:"key_space",label:"Space"},esc:{spr:"key_esc",label:"Escape"},enter:{spr:"key_enter",label:"Enter"},up:{spr:"key_up",label:"Up arrow"},down:{spr:"key_down",label:"Down arrow"},left:{spr:"key_left",label:"Left arrow"},right:{spr:"key_right",label:"Right arrow"}},z0={tap:{spr:"gesture_tap",label:"Tap"},double_tap:{spr:"gesture_double_tap",label:"Double-tap"},move:{spr:"gesture_move",label:"Drag"},swipe:{spr:"gesture_swipe",label:"Swipe"}},Av={spacebar:"space"," ":"space",escape:"esc",arrows:"arrows",wasd:"wasd","double tap":"double_tap","double-tap":"double_tap",doubletap:"double_tap","tap x2":"double_tap","tap\xD72":"double_tap",drag:"move","drag anywhere":"move"};function L2(n){let e=String(n).trim(),t=e.toLowerCase();return Gd[t]||z0[t]?t:Av[t]?Av[t]:e.length===1&&Gd[t]?t:null}function Cv(n,e){return`<kbd class="keyicon" title="${e}"><span class="spr-${n}" aria-hidden="true"></span><span class="vh">${e}</span></kbd>`}function Iv(n){let e=Gd[n];return e?Cv(e.spr,e.label):""}function N2(n){let e=z0[n];return e?Cv(e.spr,e.label):""}function Rv(n,e=""){return n.map(Iv).filter(Boolean).join(e)}function D2(n){return String(n).replace(/<kbd>([^<]*)<\/kbd>/gi,(e,t)=>{let i=L2(t);return i==="wasd"?Rv(["w","a","s","d"]):i==="arrows"?Rv(["up","left","down","right"]):i&&Gd[i]?Iv(i):i&&z0[i]?N2(i):`<kbd>${t}</kbd>`})}function B0(n){if(typeof n=="string")return D2(n);if(Array.isArray(n))return n.map(B0);if(n&&typeof n=="object"){let e={};for(let[t,i]of Object.entries(n))e[t]=B0(i);return e}return n}function Pv(n){return B0(n)}function H0(n,e){if(Array.isArray(e))return e.slice();if(!e||typeof e!="object")return e;let t={...n&&typeof n=="object"&&!Array.isArray(n)?n:{}};for(let[i,s]of Object.entries(e))t[i]=s&&typeof s=="object"&&!Array.isArray(s)&&t[i]&&typeof t[i]=="object"&&!Array.isArray(t[i])?H0(t[i],s):H0(void 0,s);return t}var ce=Pv(H0(Tv,Ev));function hn(n,e={}){return String(n).replace(/\{(\w+)\}/g,(t,i)=>e[i]===void 0||e[i]===null?"":String(e[i]))}function Xa(n,e,t=""){let i=t?` ${t}`:"";return`<span class="kb">${n}</span><span class="tc">${e}</span>${i}`}function Lv(){let n=document.getElementById("loading");n&&(n.textContent=ce.loading);let e=document.getElementById("phase");e&&(e.textContent=ce.phases[0].label);let t=document.querySelector("#lanternbox .key");t&&(t.innerHTML=ce.hud.crossKey);let i=document.getElementById("crossbtn");if(i){let r=i.querySelector(".ring");i.innerHTML="",r&&i.appendChild(r);let o=document.createElement("span");o.innerHTML=ce.hud.tapCross,i.appendChild(o)}let s=document.getElementById("pausebtn");if(s){s.setAttribute("aria-label",ce.hud.pauseAria);let r=s.querySelector(".pause-label");r&&(r.textContent=ce.hud.pauseLabel||ce.hud.pauseAria)}document.title=`${ce.title} - Demo`}var Ie=(n,e,t)=>({kind:"wanderer",realm:n,pos:[e,t]}),Ai=(n,e,t)=>({kind:"wisp",realm:n,pos:[e,t]}),Xi=(n,e,t)=>({kind:"moth",realm:n,pos:[e,t]}),Js=(n,e,t)=>({kind:"bloom",realm:n,pos:[e,t]}),js=(n,e,t)=>({kind:"choir",realm:n,pos:[e,t]}),O2=[Ie(1,8,-1.2),Ie(1,8.4,0),Ie(1,8,1.2),Ie(0,-4.6,5),Ie(0,-4.6,-5),Ie(0,5.5,3.2),Ie(1,5.5,-3.2)],Bc=[-6.6,6.6],Cr=(n,e,t,i)=>Array.from({length:n},(s,r)=>Ie(e,t,i+(r-(n-1)/2)*1.3)),Un=[{id:"old_churchyard",kind:"rounds",relic:!0,start:[0,6.5],facing:[0,-1],exit:[0,-6.6],rounds:[...So.rounds.slice(0,2),{spawns:[...So.rounds[2].spawns,Xi(0,0,-6),Xi(1,0,-4.4)]},{spawns:[Ie(0,-6,-4),Ie(0,-6,-1.5),Ie(0,-6,1),Ie(1,6,-4),Ie(1,6,-1.5),Ie(1,6,1),Ai(0,-7,-6),Ai(1,7,-6),Xi(0,0,-6.5),Xi(1,-3,-6.5)]},{spawns:[Ie(0,-7,-5),Ie(0,7,-5),Ie(0,-7,3),Ie(0,7,3),Ie(1,-3.5,-6),Ie(1,3.5,-6),Ie(1,-3.5,4),Ie(1,3.5,4),Ai(0,0,-6.5),Ai(1,0,-4.5),Ai(0,-8,0),Ai(1,8,0),Xi(0,-5,-6),Xi(1,5,-6),Xi(0,5,5)]}]},{id:"forgotten_gardens",kind:"rounds",relic:!0,portals:!0,portalsNS:Bc,solids:[{x:0,z:0,r:1.25}],start:[-8.2,0],facing:[-1,0],exit:[0,-6.6],rounds:[{spawns:O2},{spawns:[...Cr(5,0,-5,0),...Cr(5,1,5,0),Js(1,0,-4.6)]},{spawns:[...Cr(5,0,-4,-1),...Cr(5,1,4,1),Ai(0,-2,5),Ai(1,2,-5),Js(0,-3.4,-4.8),Js(1,3.4,4.8)]},{spawns:[...Cr(4,0,-5,-1),...Cr(4,1,5,1),Js(0,3.4,-4.8),Js(1,-3.4,4.8),Xi(0,-2,5),Xi(1,2,-5),Ai(0,-2,-5),Ai(1,2,5)]},{spawns:[...Cr(5,0,-4,0),...Cr(5,1,4,0),Js(0,0,-4.6),Js(1,0,4.6),Js(0,-3.4,4.8),Js(1,3.4,-4.8),Xi(0,-6,3),Xi(1,6,-3),Ai(0,-2,5),Ai(1,2,-5)]}]},{id:"catacombs",kind:"rounds",relic:!0,walls:!0,start:[0,6.2],facing:[0,-1],exit:[0,-6.6],rounds:[{spawns:[Ie(1,0,-5.5),Ie(1,-1.2,-4.2),Ie(1,1.2,-4.2),Ie(0,-7,2),Ie(0,7,2)]},{spawns:[Ie(1,-7,-5),Ie(1,-7,0),Ie(1,7,-5),Ie(1,7,0),Ie(0,-7,4),Ie(0,7,4),Ie(0,0,5.5),Ie(0,0,-5.5),js(1,0,-3)]},{spawns:[Ie(0,-7,5),Ie(0,-7,1),Ie(0,7,5),Ie(0,7,1),Ie(1,-7,-5),Ie(1,-7,-1),Ie(1,7,-5),Ie(1,7,-1),Ie(0,0,0),Ie(1,1.5,0),js(1,0,-4.2),js(0,0,3.4)]},{spawns:[Ie(1,-7,-5),Ie(1,-7,0),Ie(1,7,-5),Ie(1,7,0),Ie(0,-7,4),Ie(0,7,4),Ie(0,0,5.5),Ie(1,0,-5.5),js(1,0,-3),js(0,0,3.4)]},{spawns:[Ie(0,-7,5),Ie(0,-7,1),Ie(0,7,5),Ie(0,7,1),Ie(1,-7,-5),Ie(1,-7,-1),Ie(1,7,-5),Ie(1,7,-1),Ie(0,0,0),Ie(1,1.5,0),js(1,0,-4.2),js(0,0,3.4),js(0,-7,-1),js(1,7,1),Ie(0,-5,-6),Ie(1,5,6)]}]},{id:"last_ward",kind:"wards",relic:!0,start:[0,6.2],facing:[0,-1],exit:[0,-6.6]},{id:"hollow_grounds",kind:"souls",relic:!0,start:[0,5.5],facing:[0,-1],exit:[0,0]},{id:"bell_tower",kind:"boss",relic:!1,start:[0,5.8],facing:[0,-1],exit:[0,0]}];for(let n of Un)Object.defineProperty(n,"name",{get:()=>ce.levels[n.id],enumerable:!0});var qa=[{x:-4,z:-3.5,w:.6,h:4.8,realm:0},{x:-4,z:3.5,w:.6,h:4.8,realm:1},{x:4,z:-3.5,w:.6,h:4.8,realm:1},{x:4,z:3.5,w:.6,h:4.8,realm:0},{x:0,z:-2,w:3.6,h:.6,realm:1},{x:0,z:2,w:3.6,h:.6,realm:0}],wo=[[-4.5,-3.5],[4.5,-3.5],[-4.5,3.5],[4.5,3.5]];function U2(){let n=ai("forgotten_gardens");n.add(gs(F2()));let e=11.6,t=9.6,i=8,s=Bc,r=c=>s.some(u=>Math.abs(c-u)<3.4),o={skip:(c,u)=>Math.abs(u)<3.3,skipPost:(c,u)=>Math.abs(u)<3.3};kc(n,"balustrade",-e,-t,e,-t,{skip:c=>Math.abs(c)<2.6||r(c),skipPost:c=>r(c)}),kc(n,"balustrade",-e,t,e,t,{skip:c=>Math.abs(c)<1.7||r(c),skipPost:c=>r(c)}),kc(n,"balustrade",-e,-t,-e,t,o),kc(n,"balustrade",e,-t,e,t,o),Y("portal_arch",-10.85,0,Math.PI/2,1,n),Y("portal_arch",10.85,0,-Math.PI/2,1,n);for(let c of[-1,1]){let u=new vt(10189823,9,6,1.6);u.position.set(c*10.2,1.6,0),n.add(u),n.add(G0(c*10.25,0,!1))}for(let c of s){Y("portal_arch",c,-i-.65,0,1,n),Y("portal_arch",c,i+.65,Math.PI,1,n).traverse(d=>{if(!d.isMesh)return;d.material=d.material.clone();let f=d.material.emissive&&d.material.emissive.getHex();d.material.transparent=!0,d.material.opacity=f?.35:.55,d.material.depthWrite=!1}),n.add(G0(c,-i,!0)),n.add(G0(c,i,!0));let h=new vt(10189823,8,6,1.6);h.position.set(c,1.6,-i+.3),n.add(h)}Y("conservatory",0,-13.1,0,.9,n);let a=new vt(Ae.amber,14,9,1.6);a.position.set(0,2.2,-10.4),n.add(a),Y("fountain",0,0,.4,1,n);let l=new vt(5234888,6,5,1.6);l.position.set(0,2.4,.6),n.add(l),Y("gate",0,t,0,1,n);for(let c of[-1,1]){for(let[u,h,d,f]of[[c*2.4,t+.2,5234888,1.1],[c*11,-8.6,9403647,1.3],[c*11,8.7,5234888,1.3],[c*12.7,-1*c,9403647,1.1]]){Y("glowbloom",u,h,u*.7,f,n);let x=new vt(d,11,7,1.5);x.position.set(u,1.5,h),n.add(x)}Y("weeping_angel",c*3.3,10.5,c*-.25,1,n),Y("bench",c*2.6,-10.9,c*-.5,.9,n),Y("urn",c*2.75,-9.95,0,.9,n),Y("flowerbed",c*1.6,-8.8,0,.7,n),Y("topiary",c*10.05,-4,0,.9,n),Y("topiary",c*10.05,4,0,.9,n),Y("hedge",c*12.9,-6.3,Math.PI/2,1,n),Y("hedge",c*12.9,6.3,Math.PI/2,1,n),Y("rosebush",c*12.8,-10.4,c,1,n),Y("rosebush",c*10.4,10.6,c*2,.9,n),Y("rosebush",c*13,8.8,c*.5,1,n)}Y("willow",-13.7,-9.4,.3,1,n),Y("willow",13.9,-8.9,2.1,.95,n),Y("rubble",-12.6,-7.6,.5,.8,n),n.visible=!1}var Nv=[];function G0(n,e,t){let r=document.createElement("canvas");r.width=56,r.height=100;let o=r.getContext("2d"),a=o.createImageData(56,100);for(let u=0;u<100;u++)for(let h=0;h<56;h++){let d=(h+.5)/56*2-1,f=(u+.5)/100*2-1,x=Math.hypot(d,f);if(x>1)continue;let v=Math.atan2(f,d),m=(Math.sin(v*2+x*9)+1)/2,p=x>.86?3:m>.62?2:m>.3?1:0,y=[[60,40,120],[125,107,255],[185,161,232],[239,224,255]][p],w=(u*56+h)*4;a.data.set([...y,x>.86?230:150+p*30],w)}o.putImageData(a,0,0);let l=new Gn(r);l.magFilter=l.minFilter=ft,l.colorSpace=Dt;let c=new Oe(new It(2.6,5.6),new Qe({map:l,transparent:!0,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.set(n,.04,e),c.renderOrder=1,t&&(c.rotation.z=Math.PI/2),Nv.push(c),c}ps(n=>{for(let e of Nv)e.parent?.visible&&(e.material.opacity=.8+.2*Math.sin(n*3))});var F2=()=>ms(23,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{let o=(u,h)=>[i+u*t,s+h*t];n.fillStyle="#3d5639",n.fillRect(0,0,e,e);for(let u=0;u<9e3;u++){n.fillStyle=["#44613f","#385035","#4b6a43","#3a5a3d","#52704a","#33492f"][Math.floor(r()*6)];let h=Math.floor(r()*e),d=Math.floor(r()*e);n.fillRect(h,d,1,2+Math.floor(r()*2))}let a=(u,h)=>Math.abs(h-.35*Math.sin(u*.45))<.75&&Math.abs(u)<15||Math.abs(u-.25*Math.sin(h*.6))<.65&&h>-10.2&&h<16||Bc.some(d=>Math.abs(u-d-.3*Math.sin(h*.5))<.55&&Math.abs(h)<8.6);for(let u=0;u<e;u++)for(let h=0;h<e;h++){let d=(h-i)/t,f=(u-s)/t;a(d,f)&&(n.fillStyle=(h+u)%5?"#4a4336":"#433c31",n.fillRect(h,u,1,1))}for(let u=0;u<26e3;u++){let h=(r()-.5)*32,d=(r()-.5)*32-1;if(!a(h,d))continue;let[f,x]=o(h,d),v=2+Math.floor(r()*3),m=2+Math.floor(r()*2);n.fillStyle="#2f3a2e",n.fillRect(Math.round(f),Math.round(x)+1,v,m),n.fillStyle=["#7a7182","#8a8090","#6c6474","#9a90a0"][Math.floor(r()*4)],n.fillRect(Math.round(f),Math.round(x),v,m)}let l=2.3;for(let u=-l*t;u<=l*t;u++)for(let h=-l*t;h<=l*t;h++){let d=Math.hypot(h,u)/t;if(d>l)continue;let f=Math.atan2(u,h),x=Math.floor(d/.6),v=Math.floor((f/(2*Math.PI)+1)*(6+x*5)+x*.5),m=d/.6%1<.12||((f/(2*Math.PI)+1)*(6+x*5)+x*.5)%1<.08;n.fillStyle=m?"#3a3540":["#7a7182","#857b8c","#6f6778"][(v*7+x)%3],n.fillRect(Math.round(i+h),Math.round(s+u),1,1)}let c=["#c45a7a","#d98ac4","#efe0ff","#ffe29a","#b9a1e8","#f07f95"];for(let u=0;u<70;u++){let h=(r()-.5)*30,d=(r()-.5)*28-1,f=c[Math.floor(r()*c.length)],x=Math.max(Math.abs(h)/10,Math.abs(d+0)/8),v=6+Math.floor((.4+x)*16*r());for(let m=0;m<v;m++){let p=h+(r()-.5)*2.2,y=d+(r()-.5)*1.6;if(a(p,y)||Math.hypot(p,y)<l+.2)continue;let[w,b]=o(p,y);n.fillStyle=f,n.fillRect(Math.round(w),Math.round(b),2,2),n.fillStyle="#2c4029",n.fillRect(Math.round(w)+1,Math.round(b)+2,1,1)}}for(let u=0;u<160;u++)n.fillStyle=["#c45a7a","#d98ac4","#e0a8b8"][Math.floor(r()*3)],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),1,1)});function k2(){let n=tn.forgotten_gardens;n.traverse(e=>{e.isPointLight&&(e.color.getHex()===5234888||e.color.getHex()===9403647)&&(Fd(e,"magic"),Et(n,e.position.x,1.35,e.position.z,{color:e.color.getHex(),size:2.2,kind:"magic"}))});for(let[e,t,i,s]of[[-10.25,0,.35,1],[10.25,0,.35,1],...Bc.flatMap(r=>[[r,-8,1,.35],[r,8,1,.35]])])Wi(n,e,.15,t,{rate:12,color:15720703,color2:8219647,r:1.9,rise:1.3,w:2.2,sx:i,sz:s,life:1.8});Et(n,0,2.2,-10.6,{color:On,size:4.5,kind:"window",opacity:.4}),Wi(n,0,1,0,{rate:4,color:Fc,r:.7,rise:.8,w:1.4,life:1.6}),Bd(n,0,-1,{n:18,area:[22,17],color:10479784,y:.5}),zd(n,{rate:2.5,colors:[14256836,12868218,16175525,15720703],wind:.2})}var B2={hemi:12113616,hemiI:1.35,moon:12116223,moonI:1};var W0={};Ji(W0,{build:()=>z2,fx:()=>G2,light:()=>V2});var Vd=[],Dv=-1;ps((n,e)=>{if(!(e===Dv||!Vd.length)){Dv=e;for(let t of Vd)for(let i of t.mats)i.transparent=!0,i.opacity=t.realm===e?1:.22,i.depthWrite=t.realm===e}});function z2(){let n=ai("catacombs");n.add(gs(H2()));let e=11.2,t=9;for(let i=-3;i<=3;i++){let s=i*3.2;i===0?Y("crypt_door",0,-t-.25,0,1,n):Y("ossuary_wall",s,-t-.1,0,1,n),i<3&&i!==-1&&i!==0&&Y("crypt_column",s+1.6,-t+.05,0,1,n)}Y("crypt_column",-11.2,-t+.05,0,1,n),Y("crypt_column",11.2,-t+.05,0,1,n);for(let i of[-1,1]){for(let s=0;s<6;s++){let r=-t+1.5+s*3;Y("ossuary_wall",i*(e+.15),r,-i*Math.PI/2,.94,n),s<5&&Y("crypt_column",i*e,r+1.5,0,.9,n)}Y("crypt_column",i*e,t,0,.9,n)}for(let i of[-9.6,-6.4,-3.2,3.2,6.4,9.6])Y("half_wall",i,t+.1,0,1,n);Y("entrance_stairs",0,t-.25,0,1,n);for(let i of[-1,1])Y("urn",i*2,t+.3,0,.9,n);for(let i of qa){let s=i.h>i.w,r=s?i.h:i.w,o=s?Math.PI/2:0,a=new Re;n.add(a);let l=i.realm?"spirit":"living";Y("barrier_"+l,i.x,i.z,o,1,a).scale.set((r-.2)/2.4,1,1);for(let h of[-1,1])Y("barrier_post_"+l,i.x+(s?0:h*r/2),i.z+(s?h*r/2:0),0,1,a);let u=[];a.traverse(h=>{h.isMesh&&(h.material=h.material.clone(),u.push(h.material))}),Vd.push({node:a,realm:i.realm,mats:u})}for(let i of[-1,1])Y("statue_mourner",i*3.1,-8.45,0,.95,n),Y("candles",i*2.5,-8,i,1,n),Y("sarcophagus",i*8.4,-8.35,Math.PI/2,1,n),Y("candles",i*6.9,-8.2,i*2,1,n),Y("ritual_banner",i*4.8,-8.75,0,1,n),Y("memorial_relief",i*7.9,-8.85,0,.9,n),Y("coffin_broken",i*9,8.3,i*1.3,1,n),Y("bone_pile",i*10.3,-3.4,i*.8,1,n),Y("bone_pile",i*10.3,4.6,i*2.1,.9,n),Y("candles",i*10.4,1,i*.3,1,n),Y("candles",i*10.2,-6.6,i*1.4,1,n),Y("candles",i*6.2,8.4,i*.7,1,n),Y("rubble",i*4.6,8.5,i,.8,n);for(let[i,s,r,o,a]of[[0,-7.6,Ae.amber,16,8],[-9.6,-7,Ae.amber,12,7],[9.6,-7,Ae.amber,12,7],[-9.6,6.6,Ae.amber,10,7],[9.6,6.6,Ae.amber,10,7],[0,2,10189823,6,8]]){let l=new vt(r,o,a,1.6);l.position.set(i,2,s),n.add(l)}n.visible=!1}var H2=()=>ms(41,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#2a2230",n.fillRect(0,0,e,e);for(let c=0;c<3e3;c++)n.fillStyle=["#2f2634","#261f2b","#33293a"][Math.floor(r()*3)],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),3,2);let o=["#5e4b44","#665046","#57463f","#6b5549","#52423d","#604d4a"],a=18,l=25;for(let c=0;c*l<e;c++){let u=-Math.floor(r()*a);for(;u<e;){let h=a+Math.floor(r()*3-1)*5,d=c*l,f=(u+h/2-i)/t,x=(d+l/2-s)/t;Math.abs(f)<=11.3&&Math.abs(x)<=9.2&&(n.fillStyle="#2c2329",n.fillRect(u,d,h,l),n.fillStyle=o[Math.floor(r()*o.length)],n.fillRect(u+1,d+1,h-2,l-2),n.fillStyle="rgba(255,230,190,0.07)",n.fillRect(u+1,d+1,h-2,1),r()<.35&&(n.fillStyle="rgba(30,20,30,0.35)",n.fillRect(u+2+Math.floor(r()*(h-8)),d+4+Math.floor(r()*12),2+Math.floor(r()*5),1))),u+=h}}n.strokeStyle="rgba(154,107,60,0.75)",n.lineWidth=2,n.beginPath(),n.arc(i,s,3*t,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(i,s,1.4*t,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(154,107,60,0.55)";for(let c=0;c<8;c++){let u=c*Math.PI/4,h=(c%2?2.2:3.6)*t;n.beginPath(),n.moveTo(i+Math.cos(u)*h,s+Math.sin(u)*h),n.lineTo(i+Math.cos(u+.18)*.5*t,s+Math.sin(u+.18)*.5*t),n.lineTo(i+Math.cos(u-.18)*.5*t,s+Math.sin(u-.18)*.5*t),n.fill()}for(let c=0;c<900;c++)n.fillStyle=["rgba(232,220,192,0.18)","rgba(20,14,22,0.25)"][c%2],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),1,1)});function G2(){let n=tn.catacombs;Wa(n,"candle",e=>e.color.getHex()!==10189823);for(let e of Vd)e.node.children.forEach(t=>{if(!t.name&&t.position.y===0&&e.node.children.indexOf(t)>0){let i=Et(e.node,t.position.x,1.82,t.position.z,{color:e.realm?Mo:Uc,size:1.3,kind:e.realm?"magic":"brazier"});e.mats.push(i.material)}});for(let[e,t]of[[-2.5,-8],[2.5,-8],[-6.9,-8.2],[6.9,-8.2],[-10.4,1],[10.4,1],[-10.2,-6.6],[10.2,-6.6],[-6.2,8.4],[6.2,8.4]])Et(n,e,.6,t,{color:On,size:1.1,kind:"candle"}),fs(n,e,.65,t,{rate:.4,up:.3,life:.9});Et(n,0,1.55,-8.6,{color:Uc,size:2.4,kind:"brazier",opacity:.5}),Hd(n,{rate:5,color:16243632,area:[20,16],y:[.4,3.2],life:7})}var V2={hemi:13150368,hemiI:1.05,moon:16763040,moonI:.55};var X0={};Ji(X0,{build:()=>W2,fx:()=>q2,light:()=>Y2,setWardState:()=>To});var Wd=[];function To(n,e){let t=Wd[n];if(t){for(let i in t.states)t.states[i].visible=i===e;t.crystal.visible=e!=="broken",t.light.intensity=e==="intact"?10:e==="damaged"?5:0,t.light.color.set(e==="intact"?Ae.amber:14245934)}}ps(n=>{for(let e of Wd)e.crystal.parent?.parent?.visible&&e.crystal.visible&&(e.crystal.rotation.y=n*1.2+e.i,e.crystal.position.y=e.cy+Math.sin(n*2+e.i)*.08)});function W2(){let n=ai("last_ward");n.add(gs(X2()));let e=11.3,t=9.4,i={[-3]:"stained_glass",[-2]:"spawn_alcove",[-1]:"stained_glass",1:"stained_glass",2:"spawn_alcove",3:"stained_glass"};for(let o=-3;o<=3;o++)if(o===0){Y("marble_wall",0,-t-1.6,0,1,n);for(let a of[-1,1])Y("marble_wall",a*1.6,-t-.3,-a*Math.PI/2,.45,n)}else Y(i[o],o*3.2,-t-.1,0,1,n);for(let o of[-1,1])for(let a=0;a<6;a++)Y("marble_wall",o*(e+.15),-t+1.55+a*3.1,-o*Math.PI/2,.97,n);let s=t+.2;for(let o=0;o<=7;o++){let a=-e+o*(2*e/7);if(Y("marble_post",a,s,0,1,n),o<7){let l=a+e/7;Math.abs(l)>1.7&&Y("marble_rail",l,s,0,2*e/7/3.2,n)}}Y("marble_stairs",0,s-.3,0,1,n),Y("grand_sarcophagus",0,-9.25,0,1,n),wo.forEach(([o,a],l)=>{let c={intact:Y("ward_pillar",o,a,0,1,n),damaged:Y("ward_pillar_damaged",o,a,l,1,n),broken:Y("ward_pillar_broken",o,a,l*2,1,n)},u=Y("ward_crystal",o,a,0,1.25,n),h=2;u.position.y=h;let d=new vt(Ae.amber,10,6,1.6);d.position.set(o,1.6,a),n.add(d),Wd.push({i:l,states:c,crystal:u,light:d,cy:h}),To(l,"intact")});for(let o of[-1,1]){Y("statue_mourner",o*2.75,-9.9,0,.95,n),Y("candelabrum",o*2.4,-7.75,0,1,n),Y("statue_mourner",o*10.2,-8.5,-o*.5,.95,n);for(let l of[-4.6,1.6,6.4])Y("candelabrum",o*10.45,l,o*Math.PI/2,1,n);for(let l of[-1.5,4])Y("ritual_banner",o*10.75,l,-o*Math.PI/2,1,n);Y("urn",o*2.3,s+.15,0,.9,n),Y("candles",o*9.5,8.6,o,1,n),Y("candles",o*5.8,-8.4,o*2,1,n);let a=new vt(10189823,7,7,1.6);a.position.set(o*6.4,2.6,-8.2),n.add(a)}let r=new vt(Ae.amber,6,7,1.6);r.position.set(0,2.4,-7.4),n.add(r),n.visible=!1}var X2=()=>ms(57,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#2a2230",n.fillRect(0,0,e,e);let o=14;for(let l=0;l<e;l++)for(let c=0;c<e;c++){let u=(c-i)/t,h=(l-s)/t;if(Math.abs(u)>11.4||Math.abs(h)>9.6)continue;let d=Math.floor((c+l*1.4)/o),f=Math.floor((c-l*1.4)/o),x=d+f&1,v=(c+l*1.4)%o<1||(c-l*1.4+4e3)%o<1;n.fillStyle=v?"#54485f":x?"#7f748c":"#6c617a",n.fillRect(c,l,1,1)}for(let l=0;l<1400;l++)n.fillStyle=["rgba(255,255,255,0.08)","rgba(20,10,30,0.12)"][l%2],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),2,1);let a=Math.hypot(4.5,3.5)*t;n.strokeStyle="#c9a046",n.lineWidth=2;for(let l of[a,2*t])n.beginPath(),n.ellipse(i,s,l,l,0,0,Math.PI*2),n.stroke();n.lineWidth=1;for(let[l,c]of[[4.5,3.5],[-4.5,3.5],[4.5,-3.5],[-4.5,-3.5]])n.beginPath(),n.moveTo(i+l*.35*t,s+c*.35*t),n.lineTo(i+l*t,s+c*t),n.stroke(),n.fillStyle="#c9a046",n.save(),n.translate(i+l*t,s+c*t),n.rotate(Math.PI/4),n.fillRect(-9,-9,18,18),n.restore(),n.fillStyle="#4a3f55",n.save(),n.translate(i+l*t,s+c*t),n.rotate(Math.PI/4),n.fillRect(-7,-7,14,14),n.restore();for(let l=0;l<4;l++){let c=l*Math.PI/2+Math.PI/4;n.beginPath(),n.moveTo(i+Math.cos(c)*.6*t,s+Math.sin(c)*.6*t),n.lineTo(i+Math.cos(c)*1.8*t,s+Math.sin(c)*1.8*t),n.stroke()}for(let l=0;l<220;l++){let c=(r()-.5)*22.4,u=(r()<.5?-1:1)*(7.6+r()*1.8);n.fillStyle=["#c45a7a","#d98ac4","#f7dbb0"][Math.floor(r()*3)],n.fillRect(Math.round(i+c*t),Math.round(s+u*t),2,1)}});function q2(){let n=tn.last_ward;for(let e of Wd){let t=Et(e.crystal,0,.35,0,{color:Mo,size:1.3,kind:"magic"});e.glow=t;let[i,s]=wo[e.i];Wi(e.crystal,i,1.75,s,{rate:3,color:Sv,color2:16769690,r:.45,rise:.5,w:3,life:1.3}),Et(e.states.intact,0,.95,0,{color:On,size:1.6,kind:"candle",opacity:.45})}for(let e of[-1,1]){for(let t of[-4.6,1.6,6.4])Et(n,e*10.45,1.75,t,{color:On,size:1.2,kind:"candle"});Et(n,e*2.4,1.75,-7.75,{color:On,size:1.2,kind:"candle"});for(let t of[3.2,9.6])Et(n,e*t,2.2,-9,{color:e*t>5?12868218:8219647,size:2.6,kind:"window",opacity:.35})}Hd(n,{rate:4,color:14274528,area:[20,16],y:[.6,3.5],life:8})}var Y2={hemi:12562672,hemiI:1.3,moon:13680895,moonI:.9};var q0={};Ji(q0,{build:()=>$2,fx:()=>Z2,light:()=>J2});var Ov=[],Uv=[];ps(n=>{for(let e of Ov)e.parent?.visible&&(e.scale.set(1+Math.sin(n*7)*.06,1+Math.sin(n*5.3)*.12,1+Math.cos(n*6.1)*.06),e.rotation.y=n*.8);for(let e of Uv)e.node.parent?.visible&&(e.node.position.y=e.y+Math.sin(n*.7+e.p)*.2)});function $2(){let n=ai("hollow_grounds");n.add(gs(K2())),Y("soul_shrine",0,0,Math.PI/8,1,n);let e=Y("spirit_vessel",0,0,0,1,n);e.position.y=.22;let t=Y("soul_flame",0,0,0,1.1,n);t.position.y=.95,Ov.push(t);let i=new vt(6287576,16,8,1.5);i.position.set(0,1.6,0),n.add(i);for(let[s,r,o]of[[-9.4,-9.5,0],[-3.5,-9.9,.05],[3.8,-9.7,-.05],[-11.9,-4,Math.PI/2],[-11.9,4.4,Math.PI/2+.1],[11.9,-1.5,Math.PI/2],[11.9,5.6,Math.PI/2-.1],[-7,9.6,.05],[7.4,9.5,-.04]])Y("wall_ruin",s,r,o,1,n);for(let[s,r,o]of[[-5.6,9.7,0],[4.6,9.8,.1],[11.8,2.2,Math.PI/2],[-11.8,.4,Math.PI/2]])Y("fence",s,r,o,.95,n);Y("ruined_gate",0,9.7,0,1,n),Y("dead_tree_big",-8.2,-11.2,.6,1,n),Y("collapsed_tomb",9.4,-10.1,-.3,1,n);for(let s of[-1,1])Y("obelisk",s*1+s*.6,-10.2,s*.2,1,n);for(let[s,r,o]of[[-13.6,7.6,1.2],[13.8,-7.6,2.7],[13.5,8.6,.4],[-14,-2.2,2]])Y("dead_tree_small",s,r,o,1,n);for(let[s,r,o]of[[-9.6,8.5,.2],[9.3,8.4,-.3],[-10.2,-7.9,Math.PI/2]])Y("open_grave",s,r,o,.9,n);for(let[s,r,o]of[[-6.2,-8.9,.2],[6.6,-8.8,-.3],[-10.6,2.6,1.4],[10.6,-4.8,-1.3],[10.8,3.6,-1.6],[-4.2,8.9,.1],[3,9,-.2],[-10.7,-1.6,1.7]])Y("gravestone_cracked",s,r,o,1,n);for(let[s,r]of[[-7.8,-8.3],[8,7.9],[-10.9,6],[10.7,-7],[5.6,-9.4]])Y("spirit_bramble",s,r,s,1,n);for(let[s,r,o]of[[-12.6,-6.8,.4],[12.7,.6,1.9],[-2,10.4,2.6],[2.6,-9,.9]])Y("rubble",s,r,o,.9,n);for(let[s,r,o,a]of[[-13.2,-9.4,3.2,.9],[14.2,-4.6,2.6,.7],[13.8,5,3.6,.6],[-14.4,3.2,2.2,.55]]){let l=Y("floating_rock",s,r,s*.3,a,n);l.position.y=o,Uv.push({node:l,y:o,p:s})}for(let s of[-1,1])for(let r of[-7.6,7.8]){Y("lamp",s*9.8,r,0,1,n);let o=new vt(Ae.amber,10,6.5,1.6);o.position.set(s*9.8,2.1,r),n.add(o)}for(let[s,r]of[[-9,-8.5],[9,8]]){let o=new vt(10189823,5,5,1.6);o.position.set(s,1,r),n.add(o)}n.visible=!1}var K2=()=>ms(71,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#4e4044",n.fillRect(0,0,e,e);for(let a=0;a<6e3;a++)n.fillStyle=["#544548","#483b40","#5a4a44","#443840","#57494d"][Math.floor(r()*5)],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),2+Math.floor(r()*3),2);n.fillStyle="#2e252b";for(let a=0;a<160;a++){let l=r()*e,c=r()*e,u=r()*6.28;for(let h=0;h<10;h++)n.fillRect(Math.round(l),Math.round(c),1,1),u+=(r()-.5)*1.2,l+=Math.cos(u)*2,c+=Math.sin(u)*2}let o=["#6e6270","#665a69","#746878","#5f5462"];for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=(l-i)/t,u=(a-s)/t,h=Math.hypot(c,u);if(h<2.1||h>5.6)continue;let d=Math.floor((h-2.1)/.9),f=(h-2.1)/.9%1,x=Math.round(2*Math.PI*(2.55+d*.9)/1),v=((Math.atan2(u,c)/(2*Math.PI)+1)*x+d*.5)%x,m=Math.floor(v),p=Oc(d,m);if(p<d*.2-.05)continue;let y=f<.08||v%1<.07*(2.55+d*.9)/2.5;n.fillStyle=y?"#2f262c":o[Math.floor(p*4)],n.fillRect(l,a,1,1)}for(let a=0;a<9;a++){let l=a/9*Math.PI*2+r()*.4,c=5.2+r(),u=i+Math.cos(l)*c*t,h=s+Math.sin(l)*c*t;for(let d=0;d<30;d++)if(n.fillStyle="#5a3f86",n.fillRect(Math.round(u)-1,Math.round(h),3,1),n.fillStyle="#9b7bff",n.fillRect(Math.round(u),Math.round(h),1,1),l+=(r()-.5)*.6,u+=Math.cos(l)*2.2,h+=Math.sin(l)*2.2,r()<.08){let f=u,x=h,v=l+(r()<.5?.9:-.9);for(let m=0;m<6;m++)n.fillStyle="#7d6bff",n.fillRect(Math.round(f),Math.round(x),1,1),f+=Math.cos(v)*2,x+=Math.sin(v)*2}}for(let a=0;a<700;a++){let l=Math.floor(r()*e),c=Math.floor(r()*e);Math.hypot(l-i,c-s)<6.5*t||(n.fillStyle=["#7a6a4a","#6a5c44","#5c6a45"][Math.floor(r()*3)],n.fillRect(l,c,1,2),n.fillRect(l+1,c-1,1,2),n.fillRect(l-1,c,1,1))}for(let a=0;a<70;a++){let l=r()*e,c=r()*e;if(!(Math.hypot(l-i,c-s)<5*t))for(let u=0;u<22;u++)n.fillStyle=["#a8344a","#c4503a","#8e3a3e"][Math.floor(r()*3)],n.fillRect(Math.round(l+(r()-.5)*22),Math.round(c+(r()-.5)*16),2,1)}});function Z2(){let n=tn.hollow_grounds;Wa(n,"lamp",e=>e.color.getHex()===Ae.amber);for(let[e,t]of[[-9.8,-7.6],[9.8,-7.6],[-9.8,7.8],[9.8,7.8]])Et(n,e,2.12,t,{color:On,size:2,kind:"lamp"}),fs(n,e,2.3,t,{rate:.6});Et(n,0,1.3,0,{color:Fc,size:3.2,kind:"magic",opacity:.5}),Wi(n,0,.3,0,{rate:10,color:Fc,color2:15720703,r:1.7,rise:1.1,w:2,life:2,inward:!0});for(let e=0;e<9;e++){let t=e/9*Math.PI*2;fs(n,Math.cos(t)*6,.05,Math.sin(t)*6,{rate:.5,color:Mo,spread:1.6,up:.35,life:2.4})}for(let[e,t]of[[-7.8,-8.3],[8,7.9],[-10.9,6],[10.7,-7],[5.6,-9.4]])Et(n,e,.7,t,{color:Mo,size:1.4,kind:"magic",opacity:.4})}var J2={hemi:13149886,hemiI:1.25,moon:14196928,moonI:.95};var $0={};Ji($0,{bellKick:()=>Hc,bellTowerDecoys:()=>Ya,bellTowerWarden:()=>Ir,build:()=>j2,fx:()=>eC,light:()=>tC});var Eo=null,qi=null,zc=0,Y0=[];function Hc(){zc=1}var Ir=()=>qi,Ya=()=>Y0;ps(n=>{Eo&&Eo.parent?.parent?.visible&&(zc=Math.max(0,zc-.012),Eo.rotation.x=Math.sin(n*(.9+zc*4))*(.05+zc*.3)),qi&&qi.root.visible&&qi.root.parent?.visible&&qi.tick(n);for(let e of Y0)e.root.visible&&e.root.parent?.visible&&e.tick(n+1.7)});function j2(){let n=ai("bell_tower");n.add(gs(Q2()));let e=[[-9,-9.6],[9,-9.6],[11.6,-7.2],[11.6,7.2],[9,9.6],[-9,9.6],[-11.6,7.2],[-11.6,-7.2]];for(let[l,c]of[[-7.4,"tower_window"],[-4.4,"broken_clock"],[4.4,"tower_window"],[7.4,"tower_window"]])Y(c,l,-9.9,0,.94,n);for(let l of[-1,1])Y("tower_window",l*2.95,-11.3,-l*Math.PI/2,.85,n);Y("tower_window",0,-12.7,0,1,n);let t=Y("bell_frame",0,-10.5,0,.92,n),i=new Re;i.position.set(0,4.45,-10.5),n.add(i),Eo=new Re,i.add(Eo);let s=Y("great_bell",0,0,0,.92,Eo);s.position.y=-3.1;let r=Y("bell_clapper",0,0,0,.92,Eo);r.position.y=-3;for(let l=1;l<e.length;l++){let[c,u]=e[l],[h,d]=e[(l+1)%e.length],f=Math.hypot(h-c,d-u),x=Math.max(1,Math.round(f/3.2)),v=Math.atan2(-(d-u),h-c);for(let m=0;m<x;m++){let p=(m+.5)/x,y=c+(h-c)*p,w=u+(d-u)*p;Math.abs(w-9.6)<.1&&Math.abs(y)<1.8||Y((l+m)%4===2?"parapet_broken":"parapet",y,w,v,f/x/3.2,n)}}for(let[l,c,u]of[[-11.6,7.2,.6],[11.6,7.2,-.6],[-1.9,9.7,0],[1.9,9.7,0],[-11.6,-7.2,2.4],[11.6,-7.2,-2.4]])Y("gargoyle",l,c,u,.9,n);for(let l of[-1,1])Y("weeping_angel",l*3.7,-9.2,l*-.3,1,n),Y("ritual_banner",l*5.9,-9.25,0,1.1,n),Y("candles",l*2.4,-8.6,l,1,n),Y("candles",l*9.4,-8.3,l*2,1,n),Y("bell_gear",l*10.2,3,l,1,n),Y("rubble",l*7.2,9,l*.8,.9,n);for(let[l,c]of[[-10.4,-7.8],[10.4,-7.8],[-10.4,7.8],[10.4,7.8]]){Y("signal_brazier",l,c,0,1,n);let u=new vt(16751164,12,7.5,1.6);u.position.set(l,2.2,c),n.add(u)}let o=new vt(Ae.amber,10,8,1.6);o.position.set(0,2.6,-7.9),n.add(o),qi=I0(l=>Xt[l].clone(!0)),n.add(qi.root);for(let l=0;l<2;l++){let c=I0(u=>Xt[u].clone(!0),{decoy:!0});n.add(c.root),Y0.push(c)}let a=new vt(10189823,8,7,1.6);a.position.set(0,3,.5),qi.root.add(a),n.visible=!1}var Q2=()=>ms(89,({g:n,N:e,px:t,cx:i,cy:s,rnd:r})=>{n.fillStyle="#1b1628",n.fillRect(0,0,e,e);for(let c=0;c<260;c++)n.fillStyle=["#2a2238","#231d33"][c%2],n.fillRect(Math.floor(r()*e),Math.floor(r()*e),2,3);let o=(c,u)=>Math.abs(c)<=11.7&&Math.abs(u)<=9.7&&Math.abs(c)+Math.abs(u)<=18.9,a=["#5f5868","#58516a","#666070","#524b5c"],l=["#6a6276","#635b70","#70687c"];for(let c=0;c<e;c++)for(let u=0;u<e;u++){let h=(u-i)/t,d=(c-s)/t;if(!o(h,d))continue;let f=Math.hypot(h,d),x;if(f<7.4){let v=Math.floor(f/.95),m=Math.max(6,Math.round(2*Math.PI*(v+.5)*.95/1)),p=((Math.atan2(d,h)/(2*Math.PI)+1)*m+v*.5)%m;x=f/.95%1<.08||p%1<.06?"#3a3346":l[Math.floor(Oc(v,Math.floor(p))*3)]}else{let v=Math.floor((u+3)/16),m=Math.floor(c/22);x=(u+3)%16<1||c%22<1?"#3a3346":a[Math.floor(Oc(v,m)*4)]}n.fillStyle=x,n.fillRect(u,c,1,1)}n.strokeStyle="rgba(201,160,70,0.55)",n.lineWidth=2;for(let c of[7.3,6.4,2.2])n.beginPath(),n.arc(i,s,c*t,0,Math.PI*2),n.stroke();n.fillStyle="rgba(201,160,70,0.35)";for(let c=0;c<8;c++){let u=c*Math.PI/4,h=(c%2?4:6.2)*t;n.beginPath(),n.moveTo(i+Math.cos(u)*h,s+Math.sin(u)*h),n.lineTo(i+Math.cos(u+.22)*1.2*t,s+Math.sin(u+.22)*1.2*t),n.lineTo(i+Math.cos(u-.22)*1.2*t,s+Math.sin(u-.22)*1.2*t),n.fill()}n.fillStyle="rgba(201,160,70,0.6)";for(let c=0;c<24;c++){let u=c/24*Math.PI*2;n.fillRect(Math.round(i+Math.cos(u)*6.85*t)-1,Math.round(s+Math.sin(u)*6.85*t)-1,3,3)}for(let c=0;c<120;c++){let u=Math.floor(r()*e),h=Math.floor(r()*e),d=(u-i)/t,f=(h-s)/t;!o(d,f)||Math.hypot(d,f)<7.6||(n.fillStyle=r()<.5?"#a8344a":"#2c2536",n.fillRect(u,h,2,1))}});function eC(){let n=tn.bell_tower;Wa(n,"brazier",e=>e.color.getHex()===16751164);for(let[e,t]of[[-10.4,-7.8],[10.4,-7.8],[-10.4,7.8],[10.4,7.8]])Et(n,e,1.7,t,{color:Uc,size:2.6,kind:"brazier"}),fs(n,e,1.8,t,{rate:9,color:16765562,spread:.4,up:1.4,life:2.4});if(yv(n,{rate:14,wind:1.3}),qi){Wi(qi.rig,0,.6,0,{rate:8,color:9071320,color2:8250367,r:1.9,rise:1.6,w:1.6,life:2.4});for(let e of qi.sides)Et(e.pivot,0,-.7,0,{color:16758875,size:1.6,kind:"candle",opacity:.6})}}var tC={hemi:11056368,hemiI:1.3,moon:14213375,moonI:1.6};var K0={old_churchyard:k0,forgotten_gardens:V0,catacombs:W0,last_ward:X0,hollow_grounds:q0,bell_tower:$0};function Fv(n,e=0){vv(n,e);for(let t of kv)t.tick(n);for(let t of F0)t(n,e)}var kv=[];function Bv(n,e,t,i=0){let s=Lc[n].build(r=>Xt[r].clone(!0),i);return s.root.position.set(e,0,t),Ge.add(s.root),kv.push(s),s}function nC(){Et(Kt.body,.42,.3,.14,{color:On,size:1.4,kind:"lamp",opacity:.6});let n=new L;bo(Kt.player,8,()=>{g.state!=="playing"&&g.state!=="tutorial"||(Kt.lantern.getWorldPosition(n),g.realm?U0()<.6&&O0(n.x,n.y+.1,n.z,{color:14272767,color2:8219647,up:.6,life:1.1}):(g.moving>.3||U0()<.15)&&O0(n.x,n.y+.15,n.z,{up:.4}))})}function zv(){for(let n of Object.values(K0))n.build();for(let n of Object.values(K0))n.fx();nC()}var Z0=Object.fromEntries(Object.entries(K0).map(([n,e])=>[n,e.light])),$a={...Z0.old_churchyard},Xd=0;function Ao(n){Xd++;for(let e in tn)tn[e].visible=e===n;Object.assign($a,Z0[n]||Z0.old_churchyard)}var F={on:!1,index:0,relics:[],phase:"play",entry:null,level:null,t:0,pending:null,armed:!1,holding:!1,wards:[],wave:0,waveN:0,queued:0,wait:0,spawned:0,souls:{carried:0,banked:0,orbs:[],lock:0},boss:null,attacks:[],props:null,gears:[],gearCd:0},jn=()=>Un[F.index],Ka=n=>(n==null||g.realm===n)&&g.invuln<=0&&g.dashRemaining<=0;var iC=new ue(16758875),sC=new ue(8250367),qd=n=>n?sC:iC,J0=new It(1,1);function j0(){return new $t({uniforms:{color:{value:new ue},alpha:{value:1},r:{value:1},w:{value:.8},fill:{value:0},size:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 color; uniform float alpha, r, w, fill, size; varying vec2 vUv;
      void main(){ float d = length(vUv - 0.5) * size;                           // world-space distance from the centre
        float band = step(r - w * 0.5, d) * step(d, r + w * 0.5);             // the hit band
        float disc = step(d, r * fill) * 0.35;                                // charging fill
        float edge = step(r - 0.08, d) * step(d, r + 0.08) * 0.6;             // thin outline
        float a = max(band, max(disc, edge)) * alpha; if (a < 0.01) discard;
        gl_FragColor = vec4(color * (1.0 + band * 0.6), a); }`,transparent:!0,depthWrite:!1,blending:rs})}function Yd(n){let e=[];return{list:e,get(t){for(;e.length<=t;){let i=new Oe(J0,j0());i.rotation.x=-Math.PI/2,i.position.y=n,i.renderOrder=3,Ge.add(i),e.push(i)}return e[t]},hideFrom(t){for(let i=t;i<e.length;i++)e[i].visible=!1}}}var Hv=new ue(10474751),Q0=Yd(.07);function Gv(n){let e=C.spirits.bell,t=(e.waveMax+1)*2,i=0;for(let s of Ce.enemies){if(s.kind!=="bell"||s.spawn>0)continue;let r=s.realm===g.realm;if(s.pulse){let o=Q0.get(i++),a=o.material.uniforms;o.visible=!0,o.scale.set(t,t,1),o.position.set(s.pulse.x,.07,s.pulse.z),a.size.value=t,a.color.value.copy(Hv),a.r.value=s.pulse.r,a.w.value=e.band*2,a.fill.value=0,a.alpha.value=(r?.85:.2)*(1-Math.pow(s.pulse.r/e.waveMax,3))}if(s.charge>0){let o=Q0.get(i++),a=o.material.uniforms;o.visible=!0,o.scale.set(t,t,1),o.position.set(s.pos.x,.07,s.pos.y),a.size.value=t,a.color.value.copy(Hv),a.r.value=e.waveMax,a.w.value=.06,a.fill.value=s.charge*.25,a.alpha.value=(r?.7:.15)*(.5+.5*Math.abs(Math.sin(n*14)))}}Q0.hideFrom(i)}var oC=.016666666666666666,Pr={tick:0};function $d(n=oC,e=3){let t=0;return{feed(i,s){t+=i;let r=0;for(;t>=n-1e-6&&r<e;)s(n),t-=n,r++;return t>=n&&(t=0),r},reset(){t=0}}}var Gc=new Map,Za=[],aC=512,lC=0;function dn(n,e){return Gc.has(n)||Gc.set(n,new Set),Gc.get(n).add(e),()=>Gc.get(n).delete(e)}function Ue(n,e={}){let t={seq:++lC,type:n,tick:Pr.tick,t:g.elapsed,...e};Za.push(t),Za.length>aC&&Za.shift();for(let i of[n,"*"])for(let s of Gc.get(i)??[])try{s(t)}catch(r){console.error(r)}return t}function Vv(){Za.length=0}var Vc={};function cC(n,e){let t=n+","+e;if(Vc[t])return Vc[t];let i=new Re;i.visible=!1,i.position.set(n,0,e),Ge.add(i);let s=new Oe(new vi(.95,1.25,24),new Qe({color:16758875,transparent:!0,opacity:.85,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.05,i.add(s);let r=new Oe(new Ui(.95,24),new Qe({color:16758875,transparent:!0,opacity:.18,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.04,i.add(r),Et(i,0,.6,0,{color:16758875,size:3.2,kind:"magic",opacity:.5}),Wi(i,n,.1,e,{rate:14,color:16769690,color2:16751164,r:1.1,rise:1.4,w:2.4,life:1.6}),Vc[t]={g:i,ring:s}}var Wv=()=>{for(let n in Vc)Vc[n].g.visible=!1};dn("level_started",Wv);function Xv(n,e){if(Wv(),!e||F.phase!=="exit")return;let t=cC(e.exit[0],e.exit[1]);t.g.visible=!0,t.ring.scale.setScalar(1+Math.sin(n*3)*.06),t.ring.material.opacity=.7+Math.sin(n*3)*.15}var Zd=[];dn("level_started",()=>{Zd.length=0});dn("ward_destroyed",n=>{let e=F.wards[n.id];e&&Dn(null,e.x,1.4,e.z,{n:40,color:16751164})});var Kd=[];function hC(n){if(Kd[n])return Kd[n];let e=new Re;e.visible=!1,e.renderOrder=50,Ge.add(e);let t=(o,a,l)=>{let c=new Oe(new It(o,.16),new Qe({color:a,transparent:!0,depthTest:!1,depthWrite:!1}));return c.position.z=l,c.renderOrder=50+l*100,e.add(c),c},i=t(1.5,1183258,0),s=t(1.38,3811908,.001),r=t(1.38,7331978,.002);return Kd[n]={g:e,edge:i,back:s,fill:r,flash:0}}var dC=new ue(7331978),fC=new ue(15905626),pC=new ue(14698575),mC=new ue(16777215);function gC(n){let e=C.campaign.wardHp;F.wards.forEach((t,i)=>{let s=hC(i),r=Zd[i];if(r&&t.hp<r.hp&&(s.flash=1),s.flash=Math.max(0,s.flash-n*4),!t.alive||t.hp>=e-.01)return;let o=Math.max(0,Math.min(1,t.hp/e));s.g.visible=!0,s.g.position.set(t.x,2.6,t.z),s.g.quaternion.copy(yn.quaternion),s.fill.scale.x=Math.max(.001,o),s.fill.position.x=-.69*(1-o),s.fill.material.color.copy(o>.5?dC:o>.25?fC:pC).lerp(mC,s.flash*.7),s.g.scale.setScalar(1.35*(1+s.flash*.15))})}function qv(n,e,t){for(let i of Kd)i&&(i.g.visible=!1);t?.kind==="wards"&&(gC(e),F.wards.forEach((i,s)=>{let r=i.alive?i.hp>50?"intact":"damaged":"broken",o=Zd[s];(!o||o.state!==r)&&To(s,r),o&&i.hp<o.hp&&n-(o.spark||0)>.3&&(Dn(null,i.x,1,i.z,{n:5,color:16758875}),o.spark=n),Zd[s]={state:r,hp:i.hp,spark:o?.spark||0}}))}dn("souls_banked",()=>Dn(null,0,1.2,0,{n:30,color:6287576}));var Jd=[];function _C(n){for(;Jd.length<=n;){let e=Xt.soul_orb.clone(!0);e.scale.setScalar(.7),Ge.add(e),Jd.push(e)}return Jd[n]}function Yv(n,e){let t=F.souls;for(let s of t?.orbs||[])s.node&&(s.node.position.y=.1+Math.sin(n*3+s.x)*.08,s.node.rotation.y=n*2+s.z);let i=e?.kind==="souls"?Math.min(12,t.carried):0;Jd.forEach((s,r)=>{s.visible=r<i});for(let s=0;s<i;s++){let r=_C(s),o=n*2.2+s/i*Math.PI*2,a=.75+s%2*.15;r.visible=!0,r.position.set(g.pos.x+Math.cos(o)*a,.7+Math.sin(n*3+s)*.12,g.pos.y+Math.sin(o)*a)}}function $v(n){return()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Lr(n=1){let e=$v(n),t=()=>e();return t.seed=i=>(t.current=i>>>0,e=$v(t.current),t.current),t.current=n>>>0,t.range=(i,s)=>i+(s-i)*e(),t.int=i=>Math.floor(e()*i),t.chance=i=>e()<i,t.sign=()=>e()<.5?-1:1,t}var mt=Lr(1),wt=Lr(2);function vC(){try{return crypto.getRandomValues(new Uint32Array(1))[0]}catch{return(Date.now()^Math.random()*4294967296)>>>0}}function jd(n=vC()){return mt.seed(n),wt.seed(n^2654435769),n>>>0}var Qv="gs_settings",Fe,ja,Or,er,_s,Co,Io,Po,Wn=!1,Lo=!1,Yc=!1,of=null,Dr=!1,Ro=!1,Qa=.7,No=.55;function bC(){try{let n=JSON.parse(localStorage.getItem(Qv)||"{}");typeof n.sfx=="number"&&(Qa=af(n.sfx)),typeof n.music=="number"&&(No=af(n.music)),typeof n.muted=="boolean"&&(Wn=n.muted)}catch{}}function eg(){try{localStorage.setItem(Qv,JSON.stringify({sfx:Qa,music:No,muted:Wn}))}catch{}}var af=n=>Math.max(0,Math.min(1,n));bC();function ys(){if(Fe)return!0;let n=window.AudioContext||window.webkitAudioContext;return n?(Fe=new n,ja=Fe.createGain(),ja.gain.value=Wn?0:1,ja.connect(Fe.destination),Or=Fe.createGain(),Or.gain.value=Qa,Or.connect(ja),er=Fe.createGain(),er.gain.value=Wn?0:No,er.connect(ja),_s=Fe.createGain(),_s.gain.value=0,_s.connect(er),Co=Fe.createGain(),Co.gain.value=0,Co.connect(er),Io=Fe.createGain(),Io.gain.value=0,Io.connect(er),Po=Fe.createGain(),Po.gain.value=0,Po.connect(er),!0):!1}var nf=1.5,MC=.7;function Wc(n,e,t){if(n._to===e)return;n._to=e;let i=Fe.currentTime,s=n.gain.value;if(n.gain.cancelAndHoldAtTime?n.gain.cancelAndHoldAtTime(i):(n.gain.cancelScheduledValues(i),n.gain.setValueAtTime(s,i)),t<=.2||s===e){n.gain.linearRampToValueAtTime(e,i+t);return}let r=48,o=new Float32Array(r);for(let a=0;a<r;a++){let l=a/(r-1)*Math.PI/2;o[a]=e>s?s+(e-s)*Math.sin(l):e+(s-e)*Math.cos(l)}n.gain.setValueCurveAtTime(o,i+.01,t)}function Qs(){if(!ys())return;ja.gain.value=Wn?0:1,Or.gain.value=Qa,Wc(er,Wn?0:No,.15);let n=Lo&&!Nr;Wc(_s,n&&!Dr&&!Ro?1:0,nf),Wc(Po,n&&Ro&&!Dr?1:0,nf),Wc(Io,n&&Dr?.5:0,nf),Wc(Co,Yc||Nr?1:0,MC)}function Zt(n,e,{type:t="square",vol:i=.15,slide:s=0,delay:r=0,attack:o=.005,dest:a}={}){if(!ys()||Wn)return;let l=Fe.currentTime+r,c=Fe.createOscillator(),u=Fe.createGain();c.type=t,c.frequency.setValueAtTime(n,l),s&&c.frequency.exponentialRampToValueAtTime(Math.max(20,n*s),l+e),u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(i,l+o),u.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(u),u.connect(a||Or),c.start(l),c.stop(l+e+.05)}function li(n,{vol:e=.2,f0:t=800,f1:i=3e3,q:s=1.5,delay:r=0,dest:o}={}){if(!ys()||Wn)return;let a=Fe.currentTime+r,l=Math.floor(Fe.sampleRate*n),c=Fe.createBuffer(1,l,Fe.sampleRate),u=c.getChannelData(0);for(let x=0;x<l;x++)u[x]=wt()*2-1;let h=Fe.createBufferSource();h.buffer=c;let d=Fe.createBiquadFilter();d.type="bandpass",d.Q.value=s,d.frequency.setValueAtTime(t,a),d.frequency.exponentialRampToValueAtTime(i,a+n);let f=Fe.createGain();f.gain.setValueAtTime(e,a),f.gain.exponentialRampToValueAtTime(1e-4,a+n),h.connect(d),d.connect(f),f.connect(o||Or),h.start(a)}var eb={clean:"audio/melodic_clean_loop.ogg",spirit:"audio/melodic_spirit_reverb_loop.ogg",swap:"audio/sfx_world_switch.ogg"},tb="audio/title_minimal_melody_loop.ogg",Pt=null,tg=null,Nr=!1;function uf(n){let e=new Audio;return e.loop=!0,e.preload="auto",e.src=n,e.load(),e}try{Pt=uf(tb)}catch{Pt=null}function nb(){if(!ys())return!1;if(!Pt)try{Pt=uf(tb)}catch{Pt=null}if(!Pt||Pt._wired)return!!Pt;try{Fe.createMediaElementSource(Pt).connect(Co),Pt._wired=!0}catch{Pt=null}return!!Pt}function Qd(){if(!(!Fe||!nb())){if(clearTimeout(tg),tg=null,Yc||Nr){let n=()=>{Pt.play().catch(()=>{})};n(),Pt.readyState<2&&Pt.addEventListener("canplay",n,{once:!0})}else tg=setTimeout(()=>{!Yc&&Pt&&Pt.pause()},450);Qs()}}var ib={boss:"audio/boss_theme_loop.ogg",scene:"audio/story_chiptune.ogg"},tr={};function sb(n){if(!tr[n])try{tr[n]={el:uf(ib[n]),wired:!1}}catch{return null}return tr[n]}function Kv(n,e){let t=sb(n);if(!t||!ys())return;if(!t.wired)try{Fe.createMediaElementSource(t.el).connect(n==="boss"?Po:Io),t.wired=!0}catch{return}clearTimeout(t.timer);let i=n==="boss"?Po:Io;if(e&&(t.el.paused||i.gain.value<.05))try{t.el.currentTime=0}catch{}let s=()=>t.el.play().catch(()=>{});s(),t.el.readyState<2&&t.el.addEventListener("canplay",s,{once:!0})}function ef(n){let e=tr[n];e&&(clearTimeout(e.timer),e.timer=setTimeout(()=>{(n==="boss"?Ro:Dr)||e.el.pause()},nf*1e3+300))}var SC=.27,wC=.25,TC=.03,Ft=null,Do=!1,lf=0,sf=null,cf=null,xs=null,el=()=>!!Ft&&!Do;function rb(){if(!xs)try{xs={};for(let n of["clean","spirit"]){let e=uf(eb[n]);e.addEventListener("error",()=>{Do=!0,Lo&&!of&&(of=setInterval(ob,230))}),xs[n]=e}}catch{xs=null,Do=!0}}function EC(n,e=2e4){return!n||n.readyState>=4?Promise.resolve():new Promise(t=>{let i=()=>{clearTimeout(s),t()};n.addEventListener("canplaythrough",i,{once:!0}),n.addEventListener("error",i,{once:!0});let s=setTimeout(i,e)})}function rf(){if(Ft||Do||!ys())return el();if(rb(),!xs)return!1;try{Ft={};for(let n of["clean","spirit"]){let e=xs[n],t=Fe.createGain();t.gain.value=n==="clean"?1:0,Fe.createMediaElementSource(e).connect(t),t.connect(_s),Ft[n]={el:e,g:t}}fetch(eb.swap).then(n=>n.arrayBuffer()).then(n=>Fe.decodeAudioData(n)).then(n=>{sf=n}).catch(()=>{})}catch{Ft=null,Do=!0}return el()}function AC(){if(!rf())return;clearTimeout(cf),cf=null;let n=!Ft.clean.el.paused;lf=0;for(let e of["clean","spirit"]){let{el:t,g:i}=Ft[e];if(i.gain.cancelScheduledValues(Fe.currentTime),i.gain.value=e==="clean"?1:0,!n)try{t.currentTime=0}catch{}t.play().catch(()=>{})}}function RC(){Ft&&(clearTimeout(cf),cf=setTimeout(()=>{if(!Lo)for(let n in Ft)Ft[n].el.pause()},300))}var CC=Float32Array.from({length:16},(n,e)=>Math.cos(e/15*Math.PI/2)),IC=Float32Array.from({length:16},(n,e)=>Math.sin(e/15*Math.PI/2));function Zv(n,e=0){if(!el()||n===lf)return;lf=n;let t=n?Ft.clean:Ft.spirit,i=n?Ft.spirit:Ft.clean;try{Math.abs(i.el.currentTime-t.el.currentTime)>TC&&(i.el.currentTime=t.el.currentTime)}catch{}let s=Fe.currentTime+e;for(let[r,o]of[[t,CC],[i,IC]]){let a=r.g.gain;a.cancelAndHoldAtTime?a.cancelAndHoldAtTime(Fe.currentTime):a.cancelScheduledValues(Fe.currentTime),a.setValueCurveAtTime(o,s,wC)}}var ng=[0,3,5,7,10,12,15,17,19,22],qc=(n,e)=>n*Math.pow(2,ng[e%ng.length]/12+Math.floor(e/ng.length)),Ja=0;function ob(){if(!Lo||Wn||No<=.001||el())return;let n=[110,110,98,103.8][Math.floor(Ja/8)%4];Ja%8===0&&Zt(n/2,1.6,{type:"triangle",vol:.22,dest:_s,attack:.05}),Ja%2===0&&wt()<.6&&Zt(qc(n*2,[0,2,4,3,5,4,2,1][Ja%8]),.5,{type:"triangle",vol:.07,dest:_s,attack:.01}),Ja%4===2&&li(.05,{vol:.03,f0:6e3,f1:7e3,q:3,dest:_s}),Ja++}var Xc=null,ab=()=>{if(Xc)return Xc;let n=Fe.sampleRate*3;Xc=Fe.createBuffer(1,n,Fe.sampleRate);let e=Xc.getChannelData(0),t=0;for(let i=0;i<n;i++){let s=Math.random()*2-1;t=(t+.02*s)/1.02,e[i]=(s*.6+t*6)*.5}return Xc},PC={rain:{layers:[{type:"bandpass",f:5200,q:.35,vol:.075},{type:"bandpass",f:1900,q:.5,vol:.05},{type:"lowpass",f:240,q:.7,vol:.05,lfo:.08,depth:.5}],events:[[n=>li(.05,{vol:.05,f0:3400,f1:1800,q:4,dest:n}),180,900]],loopMs:6e3,onLoop:n=>{li(.1,{vol:.07,f0:1800,f1:400,q:1,delay:2,dest:n}),Jv(n,2.8,3.4,.2),li(.08,{vol:.03,f0:1600,f1:500,q:1,delay:4.35,dest:n}),Jv(n,5.2,1.7,.08)}},hall:{layers:[{type:"bandpass",f:520,q:.9,vol:.055,lfo:.11,depth:.8},{type:"bandpass",f:1500,q:7,vol:.012,lfo:.07,depth:.9},{type:"lowpass",f:140,q:.7,vol:.05,lfo:.05,depth:.4}],drones:[[55,.028],[82.4,.012]],events:[[n=>{Zt(1100+Math.random()*500,.9,{type:"sine",vol:.012,slide:.7,dest:n})},2500,7e3]]},hall_calm:{layers:[{type:"bandpass",f:460,q:.9,vol:.03,lfo:.09,depth:.8},{type:"lowpass",f:130,q:.7,vol:.035,lfo:.05,depth:.4}],drones:[[55,.02],[110,.006]],events:[]},draft:{layers:[{type:"lowpass",f:260,q:.8,vol:.075,lfo:.2,depth:.6},{type:"bandpass",f:700,q:2,vol:.02,lfo:.13,depth:.9}],events:[[n=>li(.025+Math.random()*.03,{vol:.03,f0:4e3+Math.random()*2e3,f1:2500,q:1.5,dest:n}),60,420],[n=>{let e=1200+Math.random()*500;for(let t=0;t<3;t++)Zt(e,.12,{type:"sine",vol:.045/(1+t*1.6),slide:.6,delay:t*.28,dest:n})},2600,6200]]},candles:{layers:[{type:"bandpass",f:420,q:.8,vol:.035,lfo:.09,depth:.7},{type:"lowpass",f:200,q:.7,vol:.02,lfo:.06,depth:.5}],events:[[n=>li(.02+Math.random()*.02,{vol:.016,f0:3800,f1:2200,q:2,dest:n}),150,800],[n=>Zt(2400+Math.random()*900,.5,{type:"sine",vol:.006,slide:.98,dest:n}),3500,9e3]]}};function Jv(n,e,t,i){if(!Fe)return;let s=Fe.currentTime+e,r=Fe.createBufferSource();r.buffer=ab();let o=Fe.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(260,s),o.frequency.exponentialRampToValueAtTime(70,s+t),o.Q.value=.8;let a=Fe.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(i,s+t*.18),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(n),r.start(s,Math.random()*2),r.stop(s+t+.1)}var tf=null,jv={start(n){let e=PC[n];if(!e||!ys())return;this.stop(!0);let t=Fe.createGain();t.gain.setValueAtTime(0,Fe.currentTime),t.gain.linearRampToValueAtTime(.45,Fe.currentTime+1.4),t.connect(Or);let i=[],s=[];for(let o of e.layers){let a=Fe.createBufferSource();a.buffer=ab(),a.loop=!0,a.playbackRate.value=.9+Math.random()*.2;let l=Fe.createBiquadFilter();l.type=o.type,l.frequency.value=o.f,l.Q.value=o.q;let c=Fe.createGain();if(c.gain.value=o.vol,o.lfo){let u=Fe.createOscillator(),h=Fe.createGain();u.frequency.value=o.lfo,h.gain.value=o.vol*o.depth,u.connect(h),h.connect(c.gain),u.start(),i.push(u)}a.connect(l),l.connect(c),c.connect(t),a.start(0,Math.random()*2),i.push(a)}for(let[o,a]of e.drones||[]){let l=Fe.createOscillator(),c=Fe.createGain(),u=Fe.createOscillator(),h=Fe.createGain();l.type="sine",l.frequency.value=o,c.gain.value=a,u.frequency.value=.06+Math.random()*.05,h.gain.value=a*.5,u.connect(h),h.connect(c.gain),l.connect(c),c.connect(t),l.start(),u.start(),i.push(l,u)}let r=([o,a,l])=>{let c=()=>{Wn||o(t),s.push(setTimeout(c,a+Math.random()*(l-a)))};s.push(setTimeout(c,a*Math.random()))};if((e.events||[]).forEach(r),e.onLoop){let o=()=>{Wn||e.onLoop(t),s.push(setTimeout(o,e.loopMs))};o()}tf={out:t,nodes:i,timers:s}},stop(n=!1){if(!tf||!Fe)return;let{out:e,nodes:t,timers:i}=tf;tf=null,i.forEach(clearTimeout);let s=Fe.currentTime,r=n?.05:.7;e.gain.cancelScheduledValues(s),e.gain.setValueAtTime(e.gain.value,s),e.gain.linearRampToValueAtTime(0,s+r),setTimeout(()=>{t.forEach(o=>{try{o.stop()}catch{}});try{e.disconnect()}catch{}},r*1e3+100)}},ve={preloadMusic(){rb();let n=[Pt,xs&&xs.clean,xs&&xs.spirit].filter(Boolean);return Promise.all(n.map(e=>EC(e)))},unlock(){ys()&&(Fe.state==="suspended"&&Fe.resume(),nb(),Pt&&Pt.readyState<3&&Pt.addEventListener("canplay",rf,{once:!0}),setTimeout(rf,2500),Pt&&Pt.readyState>=3&&rf(),Yc&&Pt&&Pt.paused&&Qd())},theme(n){if(Yc=!!n,!n&&Lo&&Ft&&!Do){let e=()=>Ft.clean.el.readyState>=3;if(!e()){Nr=!0;let t=()=>{!Nr||!e()||(Nr=!1,Qd())};Ft.clean.el.addEventListener("canplay",t),setTimeout(()=>{Nr=!1,Qd()},3e3)}}n&&(Nr=!1),Fe&&(Qd(),Qs())},start(){this.unlock(),Qs()},getVolumes(){return{sfx:Qa,music:No,muted:Wn}},setSfxVolume(n){Qa=af(n),Qs(),eg()},setMusicVolume(n){No=af(n),Qs(),eg()},toggleMute(){Wn=!Wn,Qs(),eg()},music(n){ys()&&(Lo=n,Ro=!1,Dr=!1,ef("boss"),ef("scene"),Qs(),n?(AC(),!el()&&!of&&(of=setInterval(ob,230))):RC())},musicState(){return{run:Lo,scene:Dr,boss:Ro}},warm(n){!tr[n]&&ib[n]&&sb(n)},bossMusic(n,e=!1){n===Ro&&!e||(Ro=n,n?Kv("boss",!0):ef("boss"),Fe&&Qs())},sceneMusic(n,e=!1){n===Dr&&!e||(Dr=n,n?Kv("scene",e):ef("scene"),Fe&&Qs())},cross(n){if(sf&&ys()&&!Wn){let e=Fe.createBufferSource();e.buffer=sf,e.connect(Or),e.start(),Zv(n,SC);return}li(.22,{vol:.28,f0:n?600:2200,f1:n?3200:500,q:2}),Zt(n?330:440,.18,{type:"sine",vol:.12,slide:n?1.5:.66}),Zv(n)},audioState(){return{g:Fe?[er.gain.value,_s.gain.value,Co.gain.value]:null,buses:Fe?{game:_s.gain.value,title:Co.gain.value,scene:Io.gain.value,boss:Po.gain.value}:null,els:{scene:tr.scene?!tr.scene.el.paused:!1,boss:tr.boss?!tr.boss.el.paused:!1},title:Pt?!Pt.paused:!1,loops:el(),failed:Do,realm:lf,swapReady:!!sf,playing:!!Ft&&!Ft.clean.el.paused,t:Ft?[Ft.clean.el.currentTime,Ft.spirit.el.currentTime]:null,gain:Ft?[Ft.clean.g.gain.value,Ft.spirit.g.gain.value]:null}},banish(n){Zt(qc(523.25,n-1),.25,{type:"square",vol:.09}),Zt(qc(523.25,n+1),.3,{type:"triangle",vol:.1,delay:.05}),li(.12,{vol:.12,f0:4e3,f1:9e3,q:1})},ambience(n){this.unlock(),jv.start(n)},ambienceStop(){jv.stop()},hit(){Zt(140,.3,{type:"sawtooth",vol:.2,slide:.4}),li(.25,{vol:.25,f0:300,f1:100,q:.8})},blip(n=!0){this.unlock(),Zt(n?784:659,.06,{type:"square",vol:.045})},deny(){this.unlock(),Zt(180,.12,{type:"square",vol:.06,slide:.8})},pickup(){Zt(660,.09,{type:"triangle",vol:.08}),Zt(990,.14,{type:"triangle",vol:.07,delay:.06})},drop(){Zt(300,.12,{type:"sine",vol:.09,slide:.6}),li(.08,{vol:.06,f0:1200,f1:400})},pop(){li(.14,{vol:.16,f0:3200,f1:1400,q:2}),Zt(880,.1,{type:"sine",vol:.08,slide:.5})},pulse(){Zt(140,.35,{type:"sine",vol:.12,slide:.5}),li(.2,{vol:.1,f0:600,f1:200,q:.8})},toll(){Zt(196,.9,{type:"sine",vol:.11}),Zt(392*1.19,.6,{type:"triangle",vol:.05})},crack(){li(.18,{vol:.2,f0:2600,f1:700,q:1.2}),Zt(330,.12,{type:"square",vol:.05,slide:.6})},zap(){Zt(900,.18,{type:"square",vol:.04,slide:.35})},win(){[0,2,4,5,7].forEach((n,e)=>Zt(qc(392,n),.5,{type:"triangle",vol:.12,delay:e*.12}))},lose(){[4,3,1,0].forEach((n,e)=>Zt(qc(196,n),.6,{type:"triangle",vol:.12,delay:e*.18}))}};var Yg={};Ji(Yg,{bossHit:()=>Kf,bossIntangible:()=>_l,bossPhase:()=>xl,clear:()=>U3,hudLine:()=>X3,init:()=>F3,popDecoy:()=>Zf,snapshot:()=>qg,sweepAngle:()=>pu,tick:()=>V3});var ff=900,nr=new zt,hf=new Float32Array(ff*3),df=new Float32Array(ff*3),cb=new Float32Array(ff);nr.setAttribute("position",new Ot(hf,3));nr.setAttribute("color",new Ot(df,3));nr.setAttribute("size",new Ot(cb,1));nr.setDrawRange(0,0);var LC=new $t({vertexShader:"attribute float size; attribute vec3 color; varying vec3 vC; void main(){ vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_PointSize = size; }",fragmentShader:"varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.); }",depthWrite:!1}),ig=new ks(nr,LC);ig.frustumCulled=!1;ig.renderOrder=5;Ge.add(ig);var Oo=[],lb=0;function qt(n,e,t,{n:i=8,color:s=Ae.amber,speed:r=3,up:o=2,life:a=.6,size:l=2,spread:c=1,grav:u=-4,vx:h=0,vz:d=0}={}){let f=new ue(s).convertSRGBToLinear();for(let x=0;x<i&&Oo.length<ff;x++){let v=wt()*Math.PI*2,m=r*(.3+wt()*.7);Oo.push({x:n+(wt()-.5)*c*.3,y:e,z:t+(wt()-.5)*c*.3,vx:Math.cos(v)*m+h,vy:o*(.5+wt()),vz:Math.sin(v)*m+d,life:a,max:a,c:f,size:l+(wt()<.3?1:0),grav:u})}}function ub(n){let e=0;for(let t=0;t<Oo.length;t++){let i=Oo[t];i.life-=n,!(i.life<=0)&&(i.vy+=i.grav*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n,i.vx*=1-2.5*n,i.vz*=1-2.5*n,i.y<.02&&(i.y=.02,i.vy*=-.3),Oo[e++]=i)}if(Oo.length=e,!(e===0&&lb===0)){for(let t=0;t<e;t++){let i=Oo[t];hf[t*3]=i.x,hf[t*3+1]=i.y,hf[t*3+2]=i.z;let s=Math.min(1,i.life/i.max*2);df[t*3]=i.c.r*s+.02,df[t*3+1]=i.c.g*s+.02,df[t*3+2]=i.c.b*s+.03,cb[t]=i.size}nr.setDrawRange(0,e),lb=e,e!==0&&(nr.attributes.position.needsUpdate=nr.attributes.color.needsUpdate=nr.attributes.size.needsUpdate=!0)}}var hb=.35,fn=null,Uo=n=>{fn=n},db=()=>fn,tl=()=>C.arena.x,nl=()=>C.arena.z,sg=()=>C.arena.playerPad;function NC(n){return Math.abs(n)<=C.campaign.portalAperture}function fb(n,e=sg()){return n.x=tt.clamp(n.x,-tl()+e,tl()-e),n.y=tt.clamp(n.y,-nl()+e,nl()-e),n}function DC(n){return fn?.walls?qa.filter(e=>e.realm===n):[]}var OC=()=>fn?.solids||[];function Xn(n,e,t=hb){for(let i of DC(e)){let s=i.w/2+t,r=i.h/2+t;if(Math.abs(n.x-i.x)<s&&Math.abs(n.y-i.z)<r)return i}for(let i of OC())if(Math.hypot(n.x-i.x,n.y-i.z)<i.r+t)return i;return null}function pb(n,e,t=hb){let i=Xn(n,e,t);if(!i)return n;if(i.r!==void 0){let u=n.x-i.x,h=n.y-i.z,d=Math.hypot(u,h)||1,f=(i.r+t+1e-4)/d;return n.x=i.x+(d>1e-6?u:1)*f,n.y=i.z+(d>1e-6?h:0)*f,n}let s=i.w/2+t,r=i.h/2+t,o=n.x-i.x,a=n.y-i.z,l=s-Math.abs(o),c=r-Math.abs(a);return l<c?n.x+=Math.sign(o||1)*l:n.y+=Math.sign(a||1)*c,n}function UC(n,e,t){if(!fn?.walls&&!fn?.solids||!Xn(e,t))return e;let i=new ie(e.x,n.y),s=new ie(n.x,e.y);return Xn(i,t)?Xn(s,t)?n.clone():s:i}function FC(){let n=[];if(fn?.portals)for(let e of[-tl(),tl()])n.push({axis:"x",v:e,open:t=>NC(t)});if(fn?.portalsNS)for(let e of[-nl(),nl()])n.push({axis:"y",v:e,open:t=>fn.portalsNS.some(i=>Math.abs(t-i)<=C.campaign.portalAperture)});return n}function kC(n,e){let t=null;for(let i of FC()){let s=i.axis==="x"?"y":"x",r=n[i.axis],o=e[i.axis],a=o-r;if(Math.abs(a)<1e-8||!(r>i.v&&o<=i.v||r<i.v&&o>=i.v||r===i.v&&Math.sign(a)===Math.sign(i.v)))continue;let l=(i.v-r)/a;if(l<0||l>1||t&&l>=t.t)continue;let c=n[s]+(e[s]-n[s])*l;if(!i.open(c))continue;let u=new ie,h=new ie,d=new ie;u[i.axis]=i.v,u[s]=c,h[i.axis]=-i.v,h[s]=c,d[i.axis]=-i.v+(o-i.v),d[s]=c+(e[s]-c),t={t:l,at:u,out:h,rest:d}}return t}var rg=!1;function BC(n,e,t){if(!fn?.walls&&!fn?.solids||!Xn(e,t))return e;rg=!0;let i=pb(e.clone(),t);if(!Xn(i,t))return i;for(let s=.95;s>0;s-=.05){let r=n.clone().lerp(e,s);if(!Xn(r,t))return r}return n.clone()}function $c(n,e,t,i=!1){let s=[],r=n.clone(),o=e.clone();for(let a=0;a<3;a++){let l=kC(r,o);if(!l)break;s.push([r.clone(),l.at.clone()]),r=l.out.clone(),o=l.rest.clone()}if(o=i?BC(r,o,t):UC(r,o,t),!fn?.portals&&!fn?.portalsNS)fb(o);else{let a=fn.portals?0:sg(),l=fn.portalsNS?0:sg();o.x=tt.clamp(o.x,-tl()+a,tl()-a),o.y=tt.clamp(o.y,-nl()+l,nl()-l)}return(fn?.walls||fn?.solids)&&pb(o,t),s.push([r.clone(),o.clone()]),{pos:o,segs:s}}function pf(n,e,t,i){let s=n.clone().addScaledVector(e,t);rg=!1;let r=$c(n,s,i,!0);return r.adjusted=rg,r}function mb(n,e){let t=n.map(([r,o])=>r.distanceTo(o)),i=t.reduce((r,o)=>r+o,0)||1,s=tt.clamp(e,0,1)*i;for(let r=0;r<n.length;r++){if(s<=t[r]||r===n.length-1){let[o,a]=n[r],l=t[r]<1e-6?1:s/t[r];return o.clone().lerp(a,tt.clamp(l,0,1))}s-=t[r]}return n[n.length-1][1].clone()}function gb(n,e){if(!fn?.walls&&!fn?.solids||!Xn(n,e))return n.clone();let t=C.campaign.unstick;for(let i=.25;i<=t+1e-6;i+=.25)for(let s=0;s<16;s++){let r=s/16*Math.PI*2,o=new ie(n.x+Math.cos(r)*i,n.y+Math.sin(r)*i);if(fb(o),!Xn(o,e))return o}return null}function xb(n,e){return!!Xn(n,e,.15)}var og={moth:"moth",bell:"bell",bloom:"bloom",choir:"choir"},yb=1,vb=()=>{yb=1},lg=[new ue(16769720),new ue(13218559)],zC=new vi(.62,.78,16);function HC(n){let e=zC,t=new Qe({color:n?Ae.lavender:Ae.amber,transparent:!0,depthWrite:!1}),i=new Oe(e,t);return i.rotation.x=-Math.PI/2,i.position.y=.045,i}function Yt(n={}){let e=n.wisp??(g.elapsed>C.pacing.wispAfter&&mt.chance(C.pacing.wispChance)),t=n.realm??(mt.chance(.5)?0:1),i=n.pos;if(!i)for(let d=0;d<20;d++){let f=mt.int(4);if(i=new ie(mt.range(-1,1)*(ki-1),mt.range(-1,1)*(Bi-.5)),f===0?i.x=-ki+.8:f===1?i.x=ki-.8:f===2?i.y=-Bi+.6:i.y=Bi-.6,i.distanceTo(g.pos)>C.enemy.spawnMinDist&&!Xn(i,t,.5))break}let s=n.kind&&og[n.kind]?n.kind:e?"wisp":"wanderer",r=new Re,o=null,a;og[s]?(o=Lc[og[s]].build(d=>Xt[d].clone(!0),wt()*20),a=R0(o.root)):a=R0(Xt[e?"wisp":"wanderer"].clone(!0)),a.traverse(d=>{d.isMesh&&(d.castShadow=!1,d.material.transparent=!0)}),e||a.scale.setScalar(1),r.add(a);let l=Cc(a),c=HC(t);if(r.add(c),!o){let d=Ic(1.4);r.add(d)}Ge.add(r);let u=[];a.traverse(d=>{d.isMesh&&!d.userData.outline&&d.material.emissive&&u.push({m:d.material,base:d.material.color.clone(),em:d.material.emissive.clone()})});let h={id:yb++,node:r,body:a,outline:l,ring:c,mats:u,pos:i,realm:t,wisp:e,shoot:1.2+mt()*1.1,bob:wt()*6.28,spawn:C.enemy.spawnWindup,dead:!1,targeted:!1,vis:-1,charge:0,kind:s,rig:o,shield:s==="choir"?C.spirits.choir.shield:0,pulse:null,zig:s==="moth"?mt()*6.28:0};return s==="bell"&&(h.shoot=1.5+mt()*1.2),s==="bloom"&&(h.shoot=1+mt()*1.2),r.position.set(i.x,0,i.y),Ce.enemies.push(h),Ue("enemy_spawned",{id:h.id,wisp:e,realm:t,kind:s}),qt(i.x,.2,i.y,{n:14,color:t?Ae.lavender:Ae.parchment,speed:1.2,up:2.5,life:.9,grav:.5}),h}function bb(){let n=mt.chance(.5)?0:1,e=2+(g.elapsed>C.pacing.bigGroupAfter?mt.int(2):0),t=mt.chance(.5),i=new ie(mt.range(-1,1)*5,mt.range(-1,1)*4);i.distanceTo(g.pos)<5&&i.set(-i.x,-i.y),i.distanceTo(g.pos)<4&&(i.y+=i.y>g.pos.y?3:-3);for(let s=0;s<e;s++){let r=(s-(e-1)/2)*1.5,o=new ie(i.x+(t?r:0),i.y+(t?0:r));o.x=tt.clamp(o.x,-ki+1,ki-1),o.y=tt.clamp(o.y,-Bi+1,Bi-1),Yt({realm:n,wisp:!1,pos:o})}}function ci(n){n.dead=!0,Ge.remove(n.node),nv(n.body),n.ring.material.dispose(),Ce.enemies=Ce.enemies.filter(e=>e!==n)}var GC=new zs(.2,0),VC=new zs(.11,0),ag=new Map,_b=n=>(ag.has(n)||ag.set(n,new Qe({color:n})),ag.get(n));function Kc(n,e,t,i=Ae.violet){let s=new Re,r=new Oe(GC,_b(i)),o=new Oe(VC,_b(15984383));r.position.y=o.position.y=.7,s.add(r,o);let a=Ic(.5);s.add(a),Ge.add(s),Ce.projectiles.push({node:s,pos:n.clone(),dir:e.clone(),realm:t,life:C.projectile.life}),ve.zap()}var cg=[{id:1,name:"Dusk",hp:5,invuln:1.6,speed:.76,fire:1.5,proj:.85,count:.6,wardHp:1.8,wardDps:.6,souls:16,bossHp:7,bossCd:1.5,loot:1.6,bossAdds:.5,ring:.6,gears:2.2,swift:0},{id:2,name:"Nightfall",hp:4,invuln:1.3,speed:.9,fire:1.18,proj:.95,count:.85,wardHp:1.25,wardDps:.85,souls:21,bossHp:10,bossCd:1.18,loot:1.3,bossAdds:.75,ring:.8,gears:1.5,swift:0},{id:3,name:"Midnight",hp:3,invuln:1,speed:1,fire:1,proj:1,count:1,wardHp:1,wardDps:1,souls:25,bossHp:12,bossCd:1,loot:1,bossAdds:1,ring:1,gears:1,swift:0},{id:4,name:"Witching Hour",hp:3,invuln:.9,speed:1.08,fire:.88,proj:1.06,count:1.18,wardHp:.82,wardDps:1.12,souls:27,bossHp:13,bossCd:.9,loot:1.8,bossAdds:1,ring:1,gears:1,swift:2},{id:5,name:"Dead of Night",hp:2,invuln:1,speed:1.12,fire:.8,proj:1.1,count:1.25,wardHp:.75,wardDps:1.2,souls:29,bossHp:13,bossCd:.88,loot:2.4,bossAdds:1,ring:1,gears:1,swift:3}],mf=3,Mb=mf,Zc=()=>Mb;function Fo(n){let e=cg[Math.min(5,Math.max(1,Math.round(+n||mf)))-1];Mb=e.id,Gy();let t=C,i=Hy;return t.player.maxHp=e.hp,t.player.hitInvuln=i.player.hitInvuln*e.invuln,t.enemy.wandererSpeed=i.enemy.wandererSpeed*e.speed,t.enemy.wandererSpeedPerSec=i.enemy.wandererSpeedPerSec*e.speed,t.enemy.wispShootInterval=i.enemy.wispShootInterval*e.fire,t.projectile.speed=i.projectile.speed*e.proj,t.spirits.moth.speed=i.spirits.moth.speed*e.speed,t.spirits.choir.speed=i.spirits.choir.speed*e.speed,t.spirits.bell.interval=i.spirits.bell.interval*e.fire,t.spirits.bell.waveSpeed=i.spirits.bell.waveSpeed*e.proj,t.spirits.bloom.interval=i.spirits.bloom.interval*e.fire,t.campaign.wardHp=i.campaign.wardHp*e.wardHp,t.campaign.soulGoal=e.souls,t.campaign.bossHp=e.bossHp,Object.assign(t.difficulty,{tier:e.id,count:e.count,wardDps:e.wardDps,wardSpeed:e.speed,bossCd:e.bossCd,loot:e.loot,bossAdds:e.bossAdds,ring:e.ring,gears:e.gears}),t.items.drop.weights.swift=e.swift,e}function Sb(n,e){let t=C.difficulty.count;if(e===0||t===1)return n;let i=[];return t<1?(n.forEach((s,r)=>{Math.floor((r+1)*t)>Math.floor(r*t)&&i.push(s)}),i.length?i:n.slice(0,1)):(n.forEach((s,r)=>{i.push(s),(s.kind==="wanderer"||s.kind==="wisp")&&Math.floor((r+1)*(t-1))>Math.floor(r*(t-1))&&i.push({...s,pos:[-s.pos[0],s.pos[1]+.9]})}),i)}var ct={level:null,round:0,phase:"idle",waited:0},ko=()=>ct.level?.rounds.length??0;function gf(){Object.assign(ct,{level:null,round:0,phase:"idle",waited:0})}function wb(n){Object.assign(ct,{level:n,round:0,phase:"idle",waited:0}),Tb(0)}function WC([n,e]){let t=C.arena.enemyPad+.4,i=C.night.spawnMinDist,s=a=>(a.x=tt.clamp(a.x,-C.arena.x+t,C.arena.x-t),a.y=tt.clamp(a.y,-C.arena.z+t,C.arena.z-t),a),r=s(new ie(n,e));if(r.distanceTo(g.pos)>=i)return r;let o=r.clone().sub(g.pos);return o.lengthSq()<1e-6&&o.set(-g.pos.x||1,-g.pos.y||0),s(r.copy(g.pos).addScaledVector(o.normalize(),i+.01)),r.distanceTo(g.pos)<i&&s(r.set(-r.x,-r.y)),r}function Tb(n){ct.round=n,ct.phase="active",ct.waited=0;let e=Sb(ct.level.rounds[n].spawns,n).map(t=>Yt({wisp:t.kind==="wisp",kind:t.kind,realm:t.realm,pos:WC(t.pos)}).id);Ue("round_started",{round:n+1,total:ko(),ids:e})}function Eb(n){if(ct.phase==="active"){if(Ce.enemies.length>0)return null;if(Ue("round_cleared",{round:ct.round+1,total:ko()}),ct.round+1>=ko())return ct.phase="complete",Ue("level_cleared",{level:ct.level.id}),"complete";ct.phase="intermission",ct.waited=0,Ue("intermission_started",{next:ct.round+2,seconds:C.night.intermission})}else ct.phase==="intermission"&&(ct.waited+=n,ct.waited>=C.night.intermission-1e-9&&Tb(ct.round+1));return null}var Ab=()=>ct.phase==="intermission";var Ur=n=>Math.sin(n)*.6+Math.sin(n*2.3+1.7)*.3+Math.sin(n*5.1+.4)*.1,Rb=(n,e,t,i)=>(n.position.set(e,t,i),n),Ri=(n,e,t,i)=>{let s=new Re;return s.position.set(e,t,i),n.add(s),s};function sl(n){let e=[];return n.traverse(t=>{t.isMesh&&t.material.emissive?.getHex()&&(t.material=t.material.clone(),e.push(t.material))}),e}function rl(n,e){let t=new Oe(new Ui(e,16),new Qe({color:919574,transparent:!0,opacity:.4,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.02,n.add(t)}var Bo=(n,e)=>{for(let t of n)t.emissiveIntensity=e};function ug(n,e){let t=-1e9,i=0,s=-1;return{fire(){t=i},at(r){if(i=r,n){let a=Math.floor(r/2.5);a!==s&&(s=a,t=r)}let o=r-t;return{age:o,d:o>=0&&o<e?1-o/e:0}}}}var xf={lure_paper:{name:"Paper Lantern",tier:1,build(n,e=0){let t=new Re,i=Ri(t,0,.8,0),s=Rb(n("lure_paper"),0,-.8,0);i.add(s);let r=sl(s);return rl(t,.2),{root:t,tick(o){o+=e,i.rotation.z=Math.sin(o*1.3)*.06+Ur(o*.7)*.03,i.rotation.x=Math.sin(o*.9+1)*.04,s.scale.setScalar(1+Math.sin(o*3.1)*.012),Bo(r,.85+.3*(.5+.5*Ur(o*4)))},fire(){}}}},lure_brass:{name:"Brass Lantern",tier:2,build(n,e=0){let t=new Re,i=n("lure_brass");t.add(i);let s=Ri(t,0,.28,0);s.add(n("lure_brass_flame"));let r=sl(i);return rl(t,.22),{root:t,tick(o){o+=e,s.scale.set(1+Ur(o*9)*.1,1+Ur(o*7+2)*.25,1+Ur(o*8+4)*.1),s.position.x=Ur(o*5)*.012,s.rotation.z=Ur(o*6+1)*.15,Bo(r,.9+.2*Ur(o*7+2))},fire(){}}}},lure_spirit:{name:"Spirit Lantern",tier:3,build(n,e=0){let t=new Re,i=Ri(t,0,0,0),s=n("lure_spirit");i.add(s);let r=Ri(i,0,.38,0);r.add(n("lure_spirit_core"));let o=Ri(i,0,.9,0);o.add(n("lure_spirit_halo"));let a=sl(i);return rl(t,.24),{root:t,tick(l){l+=e,i.position.y=.06+Math.sin(l*1.4)*.04,r.scale.setScalar(1+Math.sin(l*3)*.12),o.rotation.set(Math.sin(l*.8)*.12,l*1.2,Math.cos(l*.6)*.1),o.position.y=.9+Math.sin(l*1.7)*.02,Bo(a,.9+.3*(.5+.5*Math.sin(l*3)))},fire(){}}}},spellbook:{name:"Spellbook Turret",tier:0,build(n,e=0,{demo:t=!1}={}){let i=new Re,s=ug(t,.6),r=Ri(i,0,.08,0);r.add(n("spellbook_sigil"));let o=Ri(i,0,.6,0);o.add(n("spellbook_book"));let a=Ri(i,0,.6,0);a.add(n("spellbook_runes"));let l=sl(i);return rl(i,.36),{root:i,fire:s.fire,tick(c){c+=e;let{d:u}=s.at(c),h=u*u,d=.6+Math.sin(c*1.3)*.04;o.position.set(0,d,-.1*h),o.rotation.set(Math.sin(c*.7)*.03+.25*h,Math.sin(c*.5)*.08,Math.sin(c*.9)*.04),a.position.y=d+Math.sin(c*2)*.02,a.rotation.y=c*.9+5*(1-(1-u)*(1-u))*(u>0?1:0),a.scale.setScalar(1+.35*h),r.rotation.y=-c*.6,r.scale.setScalar(1+.5*h),Bo(l,.9+.2*Math.sin(c*2.4)+1.6*h)}}}},bellstone:{name:"Bellstone",tier:0,build(n,e=0,{demo:t=!1}={}){let i=new Re,s=ug(t,1.4);i.add(n("bellstone_feet"));let r=Ri(i,0,.07,0);r.add(Rb(n("bellstone"),0,-.07,0));let o=Ri(i,0,.34,0);o.add(n("bellstone_bands"));let a=sl(i);return rl(i,.38),{root:i,fire:s.fire,tick(l){l+=e;let{age:c,d:u}=s.at(l);r.rotation.z=Math.sin(l*1.6)*.012+.16*u*u*Math.sin(Math.max(c,0)*22),r.rotation.x=.1*u*u*Math.sin(Math.max(c,0)*17+1),o.position.y=.34+Math.sin(l*1.5)*.015+.03*u,o.rotation.y=l*.8+3*(1-u)*(u>0?1:0);let h=u>0?1+.45*Math.sin((1-u)*Math.PI):1;o.scale.set(h,1,h),Bo(a,.9+.15*Math.sin(l*2.2)+1.3*u)}}}}},NU=Object.keys(xf);function il(n,e,{y:t=.32,spin:i=1.2,shadowR:s=.16,extra:r,tint:o}={}){return{name:n,build(a,l=0,{demo:c=!1}={}){let u=new Re,h=ug(c,.3),d=Ri(u,0,t,0),f=Ri(d,0,0,0);f.add(a(e)),o&&f.traverse(m=>{m.isMesh&&(m.material=m.material.clone(),m.material.color?.set(o.color),m.material.emissive?.set(o.glow))});let x=sl(f);rl(u,s);let v=r?.(f,d,a);return{root:u,fire:h.fire,tick(m){m+=l;let{age:p,d:y}=h.at(m);d.position.y=t+Math.sin(m*2)*.05,f.rotation.y=m*i,v?.tick(m,f,d),Bo(x,.9+.3*Math.sin(m*3.2));let w=y>0?(1+.8*(1-y))*y:1;u.scale.setScalar(w),y>0&&Bo(x,2.2)}}}}}var _f={heart:il("Heart","pickup_heart",{extra:()=>({tick(n,e){let t=Math.pow(Math.max(0,Math.sin(n*6)),3);e.scale.setScalar(1+.14*t)}})}),shield:il("Ward Bubble","pickup_shield",{spin:0,extra:()=>({tick(n,e){e.rotation.set(n*.7,n*1.1,n*.5)}})}),magnet:il("Soul Draw","pickup_magnet",{extra:()=>({tick(n,e){e.rotation.z=Math.sin(n*1.6)*.25}})}),hourglass:il("Stillwater","pickup_hourglass",{spin:.6,extra:()=>({tick(n,e){let t=n/4%1,i=Math.floor(n/4),s=t>.8?(t-.8)/.2:0;e.rotation.z=Math.PI*(i+s*s*(3-2*s))}})}),swift:il("Fleet Foot","pickup_magnet",{spin:2.4,tint:{color:9109441,glow:3135114},extra:()=>({tick(n,e){e.rotation.z=Math.sin(n*3)*.2}})}),parcel:il("Parcel","pickup_parcel",{y:.26,extra:()=>({tick(n,e){let t=n/3%1,i=t<.25?Math.sin(t/.25*Math.PI*3)*(1-t/.25):0;e.rotation.z=i*.18,e.scale.set(1+i*.04,1-i*.04,1+i*.04)}})})},DU=Object.keys(_f);var Tt=["lure_paper","lure_brass","lure_spirit","spellbook","bellstone"],yf=n=>n.startsWith("lure_"),pg=()=>Object.fromEntries(Tt.map(n=>[n,0])),ne={inv:pg(),bubble:0,freeze:0,magnet:0,swift:0,pickups:[],lures:[],turrets:[],pity:0,preview:null},qn={walk:(n,e)=>e,popup:()=>{},toast:()=>{}},mg=Lr(7),Fr=new Re;Fr.name="loot";Ge.add(Fr);var Ob=1,XC=n=>Xt[n].clone(!0),dg={pickup:2.2,lure:1.7,turret:1.8},ol=new Oe(new zs(.7,2),new Qe({color:10475775,transparent:!0,opacity:.24,depthWrite:!1})),al=new Oe(new zs(.7,1),new Qe({color:15720703,wireframe:!0,transparent:!0,opacity:.35,depthWrite:!1}));ol.visible=al.visible=!1;Ge.add(ol,al);function gg(){return ne.bubble?!1:(ne.bubble=1,Ue("bubble_gained",{}),!0)}function Ub(){return ne.bubble?(ne.bubble=0,g.invuln=Math.max(g.invuln,C.player.bubbleInvuln),g.shake=Math.max(g.shake,.2),g.flash=.25,qt(g.pos.x,.8,g.pos.y,{n:30,color:10475775,speed:4.5,up:1.5,life:.6,spread:1}),qt(g.pos.x,.8,g.pos.y,{n:10,color:16777215,speed:2,up:3,life:.5,size:2}),qn.popup(g.pos,ce.bag.popped,!1),ve.pop(),Ue("bubble_popped",{}),!0):!1}function ir(n){for(let e of n)Fr.remove(e.node);n.length=0}function Fb(n=1){ir(ne.pickups),ir(ne.lures),ir(ne.turrets),ne.inv=pg(),ne.bubble=0,ne.freeze=0,ne.magnet=0,ne.swift=0,ne.pity=0,Ob=1,mg.seed((n>>>0^1374490631)>>>0)}function vf(){ir(ne.pickups),ir(ne.lures),ir(ne.turrets),ne.freeze=0,ne.magnet=0,ne.swift=0}var kb=()=>({inv:{...ne.inv},bubble:ne.bubble});function Bb(n){ir(ne.pickups),ir(ne.lures),ir(ne.turrets),ne.freeze=0,ne.magnet=0,ne.swift=0,ne.inv=n?{...n.inv}:pg(),ne.bubble=n?n.bubble:0}var kr=()=>Tt.reduce((n,e)=>n+ne.inv[e],0),qC=()=>kr()>=C.items.cap,xg=n=>yf(n)?C.items.lure[n].range:C.items[n].radius;function fg(n,e,t,i,s={}){let r=Ob++,o=n.build(XC,r*1.7,s.opts),a=new Re;a.add(o.root);let l=new Oe(new vi(.3,.4,20),new Qe({color:i?Ae.lavender:Ae.amber,transparent:!0,opacity:.45,depthWrite:!1}));return l.rotation.x=-Math.PI/2,l.position.y=.04,a.add(l),a.position.set(t.x,0,t.y),a.scale.setScalar(s.scale||1),Fr.add(a),{id:r,model:e,pos:t.clone(),realm:i,rig:o,node:a,ring:l,...s}}var YC=new vi(.975,1,96),Cb=new It(2,2),$C=40,Jc=1.05,Ib=.62,hg=new Map;function KC(n){let e=[];for(let t=0;t<16;t++){let i=[],s=3+Math.floor(n()*3);for(let r=0;r<s;r++)i.push([Math.floor(n()*3)-1,Math.floor(n()*3)-1]);e.push({pts:i,dot:n()<.4,ring:n()<.25,bar:n()<.3})}return e}function zb(n){let e=Math.round(n*2)/2;if(hg.has(e))return hg.get(e);let t=7,i=()=>{t=t+1831565813|0;let f=Math.imul(t^t>>>15,1|t);return f=f+Math.imul(f^f>>>7,61|f)^f,((f^f>>>14)>>>0)/4294967296},s=KC(i),r=Math.min(2048,Math.max(512,Math.round(2*n*$C))),o=document.createElement("canvas");o.width=o.height=r;let a=o.getContext("2d"),l=r/(2*n),c=r/2;a.lineCap="round",a.lineJoin="round",a.strokeStyle=a.fillStyle="#fff";let u=f=>Math.max(0,1-Math.pow(f/n,1.35)),h=(f,x)=>{a.globalAlpha=Math.min(1,u(f)+.05),a.lineWidth=x,a.beginPath(),a.arc(c,c,f*l,0,Math.PI*2),a.stroke()};h(n*.985,1.5);for(let f=n-Jc*.55,x=0;f>Jc*.9;f-=Jc,x++){h(f+Jc*.5,1.5),h(f-Jc*.5,1.5);let v=Ib*1.25,m=Math.max(6,Math.floor(2*Math.PI*f/v)),p=i()*6.28;for(let y=0;y<m;y++){let w=s[Math.floor(i()*s.length)],b=p+y/m*Math.PI*2,A=Ib*l/2;a.save(),a.translate(c+Math.cos(b)*f*l,c+Math.sin(b)*f*l),a.rotate(b+Math.PI/2),a.globalAlpha=Math.min(1,u(f)*1.1+.04),a.lineWidth=2.6,a.beginPath(),w.pts.forEach(([E,_],T)=>T?a.lineTo(E*A,_*A):a.moveTo(E*A,_*A)),a.stroke(),w.dot&&(a.beginPath(),a.arc(0,-A*1.05,2.6,0,7),a.fill()),w.ring&&(a.beginPath(),a.arc(0,0,A*1.15,0,7),a.stroke()),w.bar&&(a.beginPath(),a.moveTo(-A,A*1.1),a.lineTo(A,A*1.1),a.stroke()),a.restore()}}let d=new Gn(o);return d.anisotropy=4,hg.set(e,d),d}function Hb(n,e=6){let t=new Re,i=new Oe(Cb,new Qe({color:n,map:zb(e),transparent:!0,opacity:.5,depthWrite:!1})),s=new Oe(Cb,new Qe({color:n,transparent:!0,opacity:0,depthWrite:!1}));s.visible=!1;let r=new Oe(YC,new Qe({color:16777215,transparent:!0,opacity:0,depthWrite:!1}));for(let o of[i,s,r])o.rotation.x=-Math.PI/2,o.renderOrder=2,t.add(o);return i.position.y=.05,s.position.y=.045,r.position.y=.055,t.userData={edge:i,fill:s,wave:r},t}function Pb(n,e){let t=Hb(n.realm?Ae.lavender:Ae.amber,e);t.scale.setScalar(e/n.node.scale.x),n.node.add(t),n.area=t,n.wave=-1}var ll=Hb(16777215);ll.visible=!1;Ge.add(ll);function _g(n,e,t,i=g.realm,s=null){let r=fg(_f[n],n,new ie(e,t),i,{kind:n,item:s,life:C.items.pickupLife,scale:dg.pickup});return ne.pickups.push(r),Ue("pickup_spawned",{id:r.id,kind:n,item:s,realm:i}),r}function bf(n){return n?n.kind==="parcel"&&n.item&&ce.items[n.item]?ce.items[n.item].name:ce.items[n.kind]?.name||_f[n.kind]?.name||n.kind:""}function Mf(n=C.items.pickupLabel){let e=null,t=n;for(let i of ne.pickups){if(i.taken||i.realm!==g.realm)continue;let s=i.pos.distanceTo(g.pos);s<t&&(t=s,e=i)}return e}function Lb(n){let e=Object.keys(n),t=0;for(let s of e)t+=n[s];let i=mg()*t;for(let s of e)if(i-=n[s],i<=0)return s;return e[e.length-1]}function Sf(n,e={}){if(g.mode!=="night"&&g.mode!=="endless")return null;let t=C.items.drop,i=(t.base+ne.pity)*(C.difficulty.loot??1);if(mg()>=i)return ne.pity+=t.pity,null;ne.pity=0;let s={...t.weights};g.hp>=C.player.maxHp&&(s.heart*=.2),ne.bubble&&(s.shield*=.2),e.souls||(s.magnet=0);let r=Lb(s);return _g(r,n.pos.x,n.pos.y,g.realm,r==="parcel"?Lb(t.parcel):null)}function ZC(n){let e=ce.bag;switch(n.kind){case"heart":if(g.hp>=C.player.maxHp)return!1;g.hp+=1,qn.popup(n.pos,e.heart,!1);break;case"shield":if(!gg())return!1;qn.popup(n.pos,e.shield,!1);break;case"magnet":ne.magnet=C.items.magnet.time,qn.popup(n.pos,e.magnet,!1);break;case"swift":ne.swift=C.items.swift.time,g.flash=.25,qn.popup(n.pos,e.swift,!0);break;case"hourglass":ne.freeze=Math.max(ne.freeze,C.items.hourglass.time),g.flash=.3,qn.popup(n.pos,e.hourglass,!0);break;case"parcel":if(qC())return n.fullShown||(n.fullShown=!0,qn.popup(n.pos,e.full,!1)),!1;ne.inv[n.item]+=1,qn.popup(n.pos,hn(e.got,{item:ce.items[n.item].name}),!0);break}return qt(n.pos.x,.5,n.pos.y,{n:16,color:Ae.amber,speed:2.5,up:2.5,life:.6}),ve.pickup(),Ue("pickup_collected",{id:n.id,kind:n.kind,item:n.item}),!0}function vs(n){if(g.state!=="playing"||!(ne.inv[n]>0))return!1;let e=C.items;if(yf(n)){if(ne.lures.length>=e.lure.maxActive)return qn.toast(ce.bag.tooMany,1.5),!1;let t=g.pos.clone().addScaledVector(g.facing,e.lure.offset),i=qn.walk(g.pos.clone(),t,g.realm),s=fg(xf[n],n,i,g.realm,{hp:e.lure[n].hp,max:e.lure[n].hp,range:e.lure[n].range,scale:dg.lure});Pb(s,e.lure[n].range),ne.lures.push(s),qt(i.x,.5,i.y,{n:12,color:Ae.amber,speed:1.5,up:2,life:.5})}else{let t=n==="spellbook"?e.spellbook:e.bellstone,i=fg(xf[n],n,g.pos,g.realm,{opts:{demo:!1},scale:dg.turret,life:t.life,next:n==="spellbook"?.5:.2});Pb(i,t.radius),ne.turrets.push(i)}return ne.inv[n]-=1,ve.drop(),Ue("item_used",{id:n,realm:g.realm}),!0}function Gb(n,e=1){ne.inv[n]=(ne.inv[n]||0)+Math.max(0,Math.min(e,C.items.cap-kr()))}function yg(n){if(!ne.lures.length||n.kind==="choir"&&n.shield>0)return null;let e=null,t=1/0;for(let i of ne.lures){if(i.realm!==n.realm)continue;let s=i.pos.distanceTo(n.pos);s<i.range&&s<t&&(t=s,e=i)}return e}function jc(n,e){n.hp<=0||(n.hp-=e,n.hit=.15,n.hp<=0&&(qt(n.pos.x,.5,n.pos.y,{n:22,color:16758875,speed:3,up:3,life:.7}),qt(n.pos.x,.5,n.pos.y,{n:8,color:16777215,speed:2,up:4,life:.4,size:2}),Ue("lure_broken",{id:n.id,model:n.model})))}function Nb(n,e,t,i){for(let s of Ce.enemies){if(s.ward||s.spawn>0||s.dead)continue;let r=s.pos.x-n.pos.x,o=s.pos.y-n.pos.y,a=Math.hypot(r,o);if(a>e)continue;let l=t*(.45+.55*(1-a/e)),c=a>.01?r/a:1,u=a>.01?o/a:0;s.kb=(s.kb||new ie).add(new ie(c*l,u*l)),s.stun=Math.max(s.stun||0,i),s.pulse&&(s.pulse=null)}for(let s of Ce.projectiles)s.pos.distanceTo(n.pos)<e&&(s.life=0);for(let s=0;s<28;s++){let r=s/28*Math.PI*2;qt(n.pos.x+Math.cos(r)*.5,.3,n.pos.y+Math.sin(r)*.5,{n:1,color:6287576,speed:5,up:.4,life:.5,grav:0,vx:Math.cos(r)*4,vz:Math.sin(r)*4})}n.rig.fire(),n.wave=0}var JC=12,Db=new ie;function jC(n){let e=1-Math.exp(-JC*n);for(let t of Ce.enemies){if(!t.kb)continue;let i=t.kb.lengthSq()<4e-4;Db.copy(t.kb).multiplyScalar(i?1:e),t.pos.copy(qn.walk(t.pos.clone(),Db.add(t.pos),t.realm)),i?t.kb=null:t.kb.multiplyScalar(1-e)}}function Vb(n){for(let e of ne.turrets)if(e.life>0&&e.pos.distanceTo(n)<C.items[e.model].radius)return!0;return!1}var YU=new ie;function Wb(n){let e=C.items;jC(n),ne.freeze=Math.max(0,ne.freeze-n),ne.magnet=Math.max(0,ne.magnet-n),ne.swift=Math.max(0,ne.swift-n);for(let t of[...ne.pickups]){if(t.life-=n,t.life<=0){Fr.remove(t.node),ne.pickups.splice(ne.pickups.indexOf(t),1);continue}!t.taken&&t.realm===g.realm&&t.pos.distanceTo(g.pos)<e.pickupRadius&&ZC(t)&&(t.rig.fire(),t.life=Math.min(t.life,.3),t.taken=!0)}for(let t of[...ne.lures])t.hit>0&&(t.hit-=n),t.hp<=0&&(Fr.remove(t.node),ne.lures.splice(ne.lures.indexOf(t),1));for(let t of[...ne.turrets])t.life-=n,t.model==="spellbook"?(t.next-=n,t.next<=0&&t.life>.3&&(t.next=e.spellbook.interval,Nb(t,e.spellbook.radius,e.spellbook.push,e.spellbook.stun),ve.pulse(),Ue("turret_pulse",{id:t.id}))):t.next!==null&&(t.next-=n,t.next<=0&&(t.next=null,Nb(t,e.bellstone.radius,e.bellstone.push,e.bellstone.stun),ve.toll(),g.shake=Math.max(g.shake,.25),Ue("bellstone_tolled",{id:t.id}))),t.life<=0&&(Fr.remove(t.node),ne.turrets.splice(ne.turrets.indexOf(t),1))}var QC=new Set(["playing","paused","tutorial","story","relic","bag","won","lost"]);function Xb(n,e){Fr.visible=QC.has(g.state);let t=s=>{let r=s.realm===g.realm;return s.rig.root.visible=r,s.ring.visible=!r,r};for(let s of ne.pickups)t(s),s.rig.tick(e),s.taken||(s.node.visible=s.life>e3()||Math.sin(e*18)>-.2);for(let s of ne.lures)t(s),s.rig.tick(e),s.rig.root.scale.setScalar(.55+.45*Math.max(.15,s.hp/s.max)+(s.hit>0?.06:0));for(let s of ne.turrets)t(s),s.rig.tick(e);for(let s of[...ne.lures,...ne.turrets])t3(s,n,e);n3(e);let i=ne.bubble>0;if(ol.visible=al.visible=i,i){let s=1+Math.sin(e*3)*.03;ol.position.set(g.pos.x,.85,g.pos.y),al.position.copy(ol.position),ol.scale.setScalar(s),al.scale.setScalar(s),al.rotation.y=e*.6}}var e3=()=>C.items.pickupFade;function t3(n,e,t){if(!n.area)return;let i=n.realm===g.realm,{edge:s,fill:r,wave:o}=n.area.userData,a=n.life!==void 0?Math.min(1,n.life/.6):1;n.born===void 0&&(n.born=t);let l=(t*.22+n.id*.37)%1,c=l<.3?Math.sin(l/.3*Math.PI):0,u=Math.max(c,1-(t-n.born)/2.2,n.wave>=0?1-n.wave:0,.08);if(s.material.opacity=(i||!yf(n.model)?.5:.18)*Math.min(1,u)*a,s.rotation.z=t*.12*(n.id%2?1:-1),n.wave>=0){n.wave+=e/.35;let h=Math.min(1,n.wave);o.scale.setScalar(Math.max(.05,h)),o.material.opacity=(i?.8:.25)*(1-h),n.wave>=1&&(n.wave=-1)}else o.material.opacity=0}function n3(n){let e=ne.preview&&(g.state==="bag"||g.state==="paused")?ne.preview:null;if(ll.visible=!!e,!e)return;let t=xg(e),i=yf(e)?g.pos.clone().addScaledVector(g.facing,C.items.lure.offset):g.pos,{edge:s}=ll.userData,r=g.realm?Ae.lavender:Ae.amber;s.material.color.set(r),s.material.opacity=.55;let o=zb(t);s.material.map!==o&&(s.material.map=o,s.material.needsUpdate=!0),s.rotation.z=n*.12,ll.position.set(i.x,0,i.y),ll.scale.setScalar(t)}var Nt={on:!1,loc:null,left:0,warned:!1,bag:[],rng:null,shifts:0},wf={first:[45,60],span:[45,75],warn:4,grace:1.5};function qb(){let n=Un.map(e=>e.id);for(let e=n.length-1;e>0;e--){let t=Nt.rng.int(e+1);[n[e],n[t]]=[n[t],n[e]]}n[0]===Nt.loc?.id&&n.push(n.shift()),Nt.bag=n}var Yb=([n,e])=>n+Nt.rng()*(e-n);function $b(n){Object.assign(Nt,{on:!1,loc:null,left:0,warned:!1,bag:[],shifts:0,rng:Lr((n^8279969)>>>0)})}function Kb(){Nt.on=!0,Zb(Un[0],!0),Nt.left=Yb(wf.first)}function Zb(n,e=!1){if(Nt.loc=n,Nt.warned=!1,Uo(n),Ao(n.id),!e){[...Ce.enemies].forEach(ci);for(let t of Ce.projectiles)Ge.remove(t.node);Ce.projectiles=[],vf(),g.pos.set(n.start[0],n.start[1]),g.facing.set(n.facing[0],n.facing[1]),g.realm=0,g.dashRemaining=0,g.dashCd=0,g.dashHit.clear(),g.invuln=Math.max(g.invuln,wf.grace),g.spawnClock=1.2,g.shake=Math.max(g.shake,.5),Nt.shifts++}}function Jb(n){if(!Nt.on)return null;if(Nt.left-=n,!Nt.warned&&Nt.left<=wf.warn){Nt.warned=!0,g.shake=Math.max(g.shake,.2),Nt.bag.length||qb();let e=Un.find(t=>t.id===Nt.bag[0]);return hn(ce.overtime.warn,{place:e.name})}if(Nt.left<=0){Nt.bag.length||qb();let e=Nt.bag.shift(),t=Un.find(i=>i.id===e);return Zb(t),Nt.left=Yb(wf.span),hn(ce.overtime.arrive,{place:t.name})}return null}var i3=["neutral","happy","joyful","excited","cheerful","proud","confident","curious","thinking","puzzled","surprised","startled","shocked","amazed","concerned","worried","anxious","nervous","scared","panicked","overwhelmed","sad","disappointed","hurt","crying","heartbroken","lonely","melancholic","angry","frustrated","irritated","determined","serious","relieved","sleepy"];function s3(n){let e=i3.indexOf(n);return e<0?0:e}function Tf(n){let e=s3(n),t=e%7,i=Math.floor(e/7);return`${t/6*100}% ${i/4*100}%`}var iM=()=>null,sM=n=>{iM=n},nn=n=>document.getElementById(n),Ee={hearts:nn("hearts"),clock:nn("clock"),phase:nn("phase"),bar:nn("barfill"),lantern:nn("lanternbox"),realm:nn("realm"),score:nn("score"),combo:nn("combo"),overlay:nn("overlay"),note:nn("note"),story:nn("story"),cutscene:nn("cutscene"),sceneloop:nn("sceneloop"),sceneload:nn("sceneload"),pops:nn("pops"),ground:nn("groundtag"),pause:nn("pausebtn"),cross:nn("crossbtn"),bag:nn("bagbtn"),items:nn("itembar")},rM=0,Qc="",Rf=()=>(performance.now()-rM)/1e3;function pn(n,{interactive:e=!1,cls:t=""}={}){rM=performance.now(),Qc&&Ee.overlay.classList.remove(Qc),Qc=n?t:"",Qc&&Ee.overlay.classList.add(Qc),Ee.overlay.innerHTML=n||"",Ee.overlay.classList.toggle("show",!!n),Ee.overlay.classList.toggle("interactive",!!n&&e),document.body.classList.toggle("menu",!!n)}var eu=0,Af=0;function cl(n,e=4){clearTimeout(Af),Ee.note.innerHTML=`<span class="kit-banner note-toast">${n}</span>`,Ee.note.classList.remove("tip"),Ee.note.classList.add("show"),eu=e}function oM(n,e="neutral"){let t=ce.hud;clearTimeout(Af),Ee.note.innerHTML=`<div class="kit-panel note-tip"><span class="avatar note-face" data-mood="${e}" style="background-position:${Tf(e)}"></span>
    <div class="note-body"><div class="note-text">${n}</div>
    <div class="tip-prompt" hidden>${Xa(t.continueKey,t.continueTap,t.continueSuffix)}</div></div></div>`,Ee.note.classList.add("show","tip"),eu=0,Af=setTimeout(()=>{let i=Ee.note.querySelector(".tip-prompt");i&&(i.hidden=!1)},Rd)}function ul(){clearTimeout(Af),Ee.note.classList.remove("show"),eu=0}function aM(n){eu>0&&(eu-=n)<=0&&Ee.note.classList.remove("show")}function wg(){let n=(Ec-g.timeLeft)/Ec*180,e=9+Math.floor(n/60),t=Math.floor(n%60),i=e>=12?"AM":"PM";return e>12&&(e-=12),`${e}:${String(t).padStart(2,"0")} ${i}`}var vg=ce.phases.map(n=>[n.until,n.label]);function r3(){let n=iM();return n||(g.mode==="night"&&ct.level?ct.phase==="intermission"?hn(ce.rounds.next,{s:Math.max(1,Math.ceil(C.night.intermission-ct.waited))}):hn(ce.rounds.label,{n:ct.round+1,total:ko()}):g.mode==="endless"&&Nt.loc?Nt.loc.name.toUpperCase():(vg.find(e=>g.elapsed<e[0])||vg[vg.length-1])[1])}var bg=new L;function Cf(n,e,t){bg.set(n,e,t).project(yn);let i=_o.getBoundingClientRect();return[i.left+(bg.x*.5+.5)*i.width,i.top+(-bg.y*.5+.5)*i.height]}function If(n,e,t){let i=document.createElement("div");i.className="pop"+(t?" big":""),i.innerHTML=e;let[s,r]=Cf(n.x,1.8,n.y);i.style.left=s+"px",i.style.top=r+"px",Ee.pops.appendChild(i),setTimeout(()=>i.remove(),900)}var Ef="";function o3(){let n=Ee.ground;if(!n)return;let t=g.state==="playing"||g.state==="tutorial"?Mf():null;if(!t){Ef&&(n.classList.remove("on"),n.textContent="",Ef="");return}let i=bf(t);i!==Ef&&(n.textContent=i,Ef=i);let[s,r]=Cf(t.pos.x,1.35,t.pos.y);n.style.left=`${s}px`,n.style.top=`${r}px`,n.classList.add("on")}var jb="",Mg=-1,Qb=-1,eM=-1,tM=-1,nM="",Sg=n=>`<span class="spr-${n}"></span>`;function bs(){o3(),(Mg!==g.hp||tM!==ne.bubble)&&(Ee.hearts.innerHTML=Array.from({length:C.player.maxHp},(r,o)=>Sg(o<g.hp?"heart":"heart_empty")).join("")+(ne.bubble?'<span class="bubpip"></span>':""),tM=ne.bubble,Mg>g.hp&&(Ee.hearts.classList.remove("shake"),Ee.hearts.offsetWidth,Ee.hearts.classList.add("shake")),Mg=g.hp);let n=`${ce.bag.button} ${kr()}/${C.items.cap}`;n!==nM&&(nM=n,Ee.bag.textContent=n,Ee.bag.classList.toggle("on",!!n));let e=Tt.map((r,o)=>ne.inv[r]>0?`<button type="button" class="it" data-use="${r}"><i>${o+1}</i>${ce.items[r].name} <b>x${ne.inv[r]}</b></button>`:"").join("");e!==jb&&(jb=e,Ee.items.innerHTML=e),Ee.clock.textContent=wg(),Ee.phase.textContent=r3();let t=g.dashCd<=0&&g.dashRemaining<=0,i=1-g.dashCd/Vy,s=Math.round(6*i);s!==Qb&&(Qb=s,Ee.bar.innerHTML=Array.from({length:6},(r,o)=>Sg(o<s?"seg_on":"seg_off")).join("")),Ee.lantern.classList.toggle("ready",t),Ee.cross.classList.toggle("ready",t),Ee.cross.style.setProperty("--cd",i*360+"deg"),Ee.cross.classList.toggle("spirit",g.realm===1),eM!==g.realm&&(eM=g.realm,Ee.realm.innerHTML=Sg(g.realm?"tag_spirit":"tag_living")),Ee.score.textContent=String(g.score).padStart(6,"0"),Ee.combo.textContent=hn(ce.hud.chain,{n:g.combo}),Ee.combo.classList.toggle("show",g.combo>1)}Ee.items?.addEventListener("click",n=>{let e=n.target.closest("[data-use]");e&&g.state==="playing"&&vs(e.dataset.use)});var zo={speakers:{caretaker:{name:"Caretaker",avatar:!0},narrator:{name:"",avatar:!1},warden:{name:"Hollow Warden",avatar:!0,sheet:"warden"}},scenes:{intro:{clip:"intro",fadeIn:1,fadeOut:1,lines:[{at:1.4,to:4.8,mood:"neutral",text:"This must be the place."},{at:5,to:8.4,mood:"curious",text:"Night caretaker. No experience necessary."},{at:9,to:12.8,mood:"thinking",text:"Immediate start. Accommodation included."},{at:13.2,to:17.2,mood:"nervous",text:"Should've asked why."}]},overtime:[{mood:"sleepy",text:"That's the end of my shift."},{mood:"frustrated",text:"Apparently nobody told the dead."}],"after:old_churchyard":{loop:"desk-loop",ambience:"candles",lines:[{mood:"neutral",text:"Hello? I'm the new hire."},{mood:"curious",text:"Anyone?"},{mood:"thinking",text:"There's a duty log here."},{who:"narrator",text:"Bell unrung. Keeper wanted."},{mood:"thinking",text:"Same entry. Every single page."},{mood:"curious",text:"Wait. This is the handwriting from my letter."},{mood:"concerned",text:"So where is everyone?"}]},"after:forgotten_gardens":{loop:"spiral-down-loop",ambience:"draft",lines:[{mood:"thinking",text:"Those gardens made absolutely no sense."},{mood:"puzzled",text:"I walked through one gate and came out the other."},{mood:"curious",text:"Wonder if the lantern has something to do with it."},{mood:"anxious",text:"Hello?"},{mood:"nervous",text:"...Never mind."}]},"after:catacombs":{loop:"hall-loop",ambience:"hall",lines:[{who:"narrator",text:"The four pillars were built to contain the dead."},{who:"narrator",text:"An inscription runs along their foundations."},{who:"narrator",text:"Should the last light fail, nothing shall remain buried."},{mood:"concerned",text:"That's reassuring."},{mood:"determined",text:"Better make sure at least one stays lit."}]},"after:last_ward":{loop:"lantern-loop",ambience:"draft",lines:[{mood:"curious",text:"Another lantern?"},{mood:"puzzled",text:"Same flame as mine."},{mood:"thinking",text:"The ghosts aren't afraid of this one."},{mood:"curious",text:"They're drawn to it."},{mood:"thinking",text:"Come to think of it, I've not seen a single ghost come back out of mine."},{mood:"nervous",text:"That's probably a good thing."}]},"after:hollow_grounds":{loop:"stairs-loop",ambience:"candles",lines:[{mood:"thinking",text:"Someone's been lighting these candles."},{mood:"thinking",text:"Maintaining the wards. Keeping the shrine lit."},{mood:"curious",text:"All this time, I thought I was working alone."},{mood:"nervous",text:"Please be the person who signs my timesheet."},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"You came.",music:"boss"},{who:"caretaker",loop:"keeper-idle-loop",mood:"curious",text:"You sent the letter?"},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"A long time ago. I had given up waiting."},{who:"caretaker",loop:"keeper-idle-loop",mood:"neutral",text:"Well, the grounds are clear. All that's left is the bell."},{who:"warden",loop:"warden-idle-loop",mood:"puzzled",text:"Clear?"},{who:"caretaker",loop:"keeper-idle-loop",mood:"neutral",text:"Every last ghost."},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"And where did you send them?"},{who:"caretaker",loop:"keeper-idle-loop",mood:"thinking",text:"Back to the other side, I suppose."},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"Is that what you were told?"},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"Let me see that lantern."},{who:"caretaker",loop:"keeper-idle-loop",mood:"curious",text:"Why?"},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"Because I used to carry one just like it."},{who:"caretaker",loop:"keeper-idle-loop",mood:"curious",text:"You were the caretaker?"},{who:"warden",loop:"warden-idle-loop",mood:"serious",text:"I still am."},{who:"caretaker",loop:"keeper-idle-loop",mood:"puzzled",text:"Then what am I doing here?"},{who:"warden",loop:"warden-idle-loop",mood:"melancholic",text:"Making the same mistake I did."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"serious",text:"Give me the lantern."},{who:"caretaker",loop:"keeper-idle-loop",mood:"nervous",text:"I'm starting to think this wasn't a job interview."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"serious",text:"Please. Before it's too late."},{who:"caretaker",loop:"keeper-idle-loop",mood:"scared",text:"I can't seem to let go."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"melancholic",text:"...Neither could I."},{who:"warden",loop:"warden-idle-orbit-loop",mood:"serious",text:"Forgive me."}]},ending:{loop:"grave-loop",ambience:"rain",lines:[{who:"narrator",text:"The bell rang shortly before dawn."},{who:"narrator",text:"Not a single ghost remained in the cemetery."},{who:"narrator",text:"Neither caretaker was ever seen again."},{who:"narrator",loop:"lantern-dark-loop",text:"Beside an unmarked grave, a lantern continued to burn."},{who:"narrator",loop:"lantern-dark-loop",text:"For a while, there was only the sound of rain."},{who:"narrator",loop:"lantern-dark-loop",text:"Then, from somewhere inside the lantern, a bell began to ring."}]},"boss:phase2":{bark:!0,lines:[{who:"warden",fx:"rumble",mood:"angry",text:"Can't you feel it getting heavier?"}]},"boss:phase3":{bark:!0,lines:[{who:"warden",mood:"serious",text:"Whatever happens, don't let it go out!"}]}}};var l3=n=>n.replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-").replace(/…/g,"...").replace(/;/g,",").replace(/&/g,"and"),Tg=n=>n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),tu=n=>zo.speakers[n.who??"caretaker"]??zo.speakers.caretaker,c3=["shake","tremble","wave","pulse","flicker","ghost","hot"],u3=/\{([a-z]+):([^}]*)\}/g,lM=new Map;function cM(n){let e=lM.get(n);if(e)return e;let t="",i=[],s=0,r=(o,a)=>{o=l3(o),t+=o;for(let l=0;l<o.length;l++)i.push(a)};for(let o of n.matchAll(u3))r(n.slice(s,o.index),""),r(o[2],c3.includes(o[1])?o[1]:""),s=o.index+o[0].length;return r(n.slice(s),""),lM.set(n,e={full:t,fx:i}),e}var nu=n=>cM(n.text).full,Ho=n=>n.speed>0?n.speed:1,h3=["shake","pop","flash","rumble"],Pf=n=>[].concat(n.fx??[]).filter(e=>h3.includes(e));function Lf(n){let e=Pf(n);(e.includes("rumble")||e.includes("shake"))&&ve.pulse()}function Nf(n,{cine:e=!1}={}){let t=tu(n),i=n.mood??"neutral",s=Pf(n).map(r=>" fx-"+r).join("");return`<div class="kit-panel story-box${t.avatar?"":" no-face"}${e?" cine":""}${s}" role="dialog" aria-live="polite" aria-label="${Tg(t.name||"Narration")}">
    ${t.avatar?`<span class="avatar st-face${t.sheet?" av-"+t.sheet:""}" data-mood="${i}" style="background-position:${Tf(i)}"></span>`:""}
    <div class="st-body">
      ${t.name?`<div class="st-name">${Tg(t.name)}</div>`:""}
      <div class="st-text"><span class="st-vis"></span><span class="st-hid">${Tg(nu(n))}</span></div>
      ${e?"":`<div class="st-prompt" hidden>${Xa(ce.hud.continueKey,ce.hud.continueTap,ce.hud.continueSuffix)}</div>`}
    </div>
    ${e?"":`<button type="button" class="link-btn st-skip">${ce.story.skip}</button>`}
  </div>`}function Df(n,e,t){let i=n.querySelector(".st-vis"),s=n.querySelector(".st-hid"),r=n.querySelector(".st-prompt");if(!i)return;let{full:o,fx:a}=cM(e.text);i._n>t&&(i.textContent="",i._n=0);for(let l=i._n??0;l<t;l++){let c=o[l],u=a[l],h=i.lastChild;if(!u||c===" ")h?.nodeType===3?h.data+=c:i.append(document.createTextNode(c));else{let d=h;d?.nodeType===1&&d.dataset.fx===u&&!d.dataset.done||(d=document.createElement("span"),d.className="fxw",d.dataset.fx=u,i.append(d));let f=document.createElement("i");f.textContent=c,f.style.setProperty("--i",l),d.append(f)}}i._n=t,s.textContent=o.slice(t),r&&(r.hidden=t<o.length)}async function d3(n,e){let t=await fetch(n);if(!t.ok)throw new Error(n+" "+t.status);let i=+t.headers.get("content-length")||0;if(!t.body||!i){let c=await t.arrayBuffer();return e?.(1),c}let s=t.body.getReader(),r=[],o=0;for(;;){let{done:c,value:u}=await s.read();if(c)break;r.push(u),o+=u.length,e?.(Math.min(.99,o/i))}let a=new Uint8Array(o),l=0;for(let c of r)a.set(c,l),l+=c.length;return e?.(1),a.buffer}var Eg=new Map;function Uf(n,e,t=i=>i){let i=Eg.get(n);return i||(i={p:0,listeners:new Set},i.promise=d3(e,s=>{i.p=s,i.listeners.forEach(r=>r(s))}).then(t),i.promise.catch(()=>Eg.delete(n)),Eg.set(n,i)),i}function Ff(n,e){return n.listeners.add(e),e(n.p),()=>n.listeners.delete(e)}var iu=Ee.sceneload,uM=20,f3=220,Ag=0,Of=0;function kf(){let n=++Of;return clearTimeout(Ag),su(0),Ag=setTimeout(()=>{Of===n&&iu&&iu.classList.add("show")},f3),n}function su(n){iu&&iu.style.setProperty("--p",String(Math.round(Math.max(0,Math.min(1,n))*uM)/uM))}function sr(n=Of){n===Of&&(clearTimeout(Ag),iu?.classList.remove("show"))}var p3="cutscenes/",m3=".gsv",fM=350,g3=15e3,x3=30,hM=6,pM="gs.cutscene",Hf=!1;try{Hf=localStorage.getItem(pM)==="0"}catch{}var mM=n=>{Hf=!n;try{localStorage.setItem(pM,n?"1":"0")}catch{}},_3=n=>p3+n+m3,Rg=new Set;function gM(n){if(!n||Hf||Rg.has(n)||typeof fetch!="function")return;Rg.add(n);let e=()=>xM(n).promise.catch(()=>Rg.delete(n));(window.requestIdleCallback||(t=>setTimeout(t,800)))(e)}async function y3(n){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())}async function v3(n){let e=new Uint8Array(n),t=new DataView(n);if(String.fromCharCode(...e.subarray(0,4))!=="GSV1")throw new Error("not a gsv clip");let i=t.getUint16(4,!0),s=t.getUint16(6,!0),r=t.getUint8(8),o=t.getUint16(9,!0),a=t.getUint8(11),l=new Uint32Array(a);for(let d=0;d<a;d++)l[d]=255<<24|e[14+d*3]<<16|e[13+d*3]<<8|e[12+d*3];let c=[],u=12+a*3,h=new Uint8Array(i*s);for(let d=0;d<o;d++){let f=t.getUint32(u,!0),x=await y3(e.subarray(u+4,u+4+f));u+=4+f;for(let v=0;v<x.length;v++)x[v]^=h[v];c.push(x),h=x}return{w:i,h:s,fps:r,n:o,pal:l,frames:c}}var xM=n=>Uf("clip:"+n,_3(n),v3),Ci="",Ms=null,Cg=null,Bf=0,Ig=0,ru=!1,Ng=0,hl=null,ou=0,hi=null,Qn=0,au=0,zf=-1,Pg=null,Lg=null,ui=Ee.cutscene?.querySelector("canvas"),lu=()=>hi?hi.n/hi.fps:0,Dg=()=>!!Ci;function cu(n){if(!Ci)return;let e=Cg,t=Ci;Ci="",Ms=null,Cg=null,ru=!1,hl=null,clearTimeout(Ig),cancelAnimationFrame(Ng),sr(),hi=null,ui.classList.remove("rumble"),Ee.cutscene.classList.remove("show"),document.body.classList.remove("cutscening"),Ee.story.classList.remove("show"),Ee.story.innerHTML="",ui.style.opacity="",g.state==="cutscene"&&(g.state="playing"),Ue("cutscene_ended",{id:t,played:n}),e?.(n)}var dM=0;function b3(n){Pf(n).includes("rumble")&&(ui.classList.remove("rumble"),ui.offsetWidth,ui.classList.add("rumble"),clearTimeout(dM),dM=setTimeout(()=>ui.classList.remove("rumble"),700))}function M3(n){let e=new Uint32Array(Pg.data.buffer),t=hi.frames[n],i=hi.pal;for(let s=0;s<t.length;s++)e[s]=i[t[s]];Lg.putImageData(Pg,0,0)}function _M(){if(!Ci)return;Ng=requestAnimationFrame(_M);let n=performance.now(),e=Ms.lines;if(hi){Qn+=Math.min(.1,(n-au)/1e3);let s=Math.min(hi.n-1,Math.floor(Qn*hi.fps));if(s!==zf&&(zf=s,M3(s)),Qn>=lu())return cu(!0)}au=n;let t=1;Ms.fadeIn&&Qn<Ms.fadeIn&&(t=Qn/Ms.fadeIn),Ms.fadeOut&&hi&&Qn>lu()-Ms.fadeOut&&(t=Math.min(t,(lu()-Qn)/Ms.fadeOut)),ui.style.opacity=String(Math.round(Math.max(0,Math.min(1,t))*hM)/hM);let i=e.find(s=>Qn>=s.at&&Qn<(s.to??1/0))??null;if(i!==hl&&(hl=i,ou=0,i?(Ee.story.innerHTML=Nf(i,{cine:!0}),Ee.story.classList.add("show"),Lf(i),b3(i)):(Ee.story.classList.remove("show"),Ee.story.innerHTML="")),i){let s=nu(i),r=Math.min(s.length,Math.floor((Qn-i.at)*x3*Ho(i)));r!==ou&&(ou=r,Df(Ee.story,i,r),r%3===0&&tu(i).avatar&&ve.blip(r%6===0))}}function yM(n,e,t){if(!ui||!e?.clip||Hf||g.botInput||g.botAim||Ci)return!1;Ci=n,Ms=e,Cg=t??null,Bf=performance.now(),ru=!1,hl=null,ou=0,hi=null,Qn=0,zf=-1,au=performance.now(),ui.style.opacity="0",g.state="cutscene",Ee.cutscene.classList.add("show"),document.body.classList.add("cutscening"),Ig=setTimeout(()=>{ru||cu(!1)},g3);let i=n,s=xM(e.clip),r=kf(),o=Ff(s,su);return s.promise.then(a=>{o(),sr(r),Ci===i&&(ui.width=a.w,ui.height=a.h,Lg=ui.getContext("2d"),Pg=Lg.createImageData(a.w,a.h),hi=a,Qn=0,zf=-1,au=performance.now(),Bf=au,ru=!0,clearTimeout(Ig))}).catch(()=>{o(),sr(r),Ci===i&&cu(!1)}),Ng=requestAnimationFrame(_M),Ue("cutscene_started",{id:n,clip:e.clip}),!0}function Gf(){Ci&&performance.now()-Bf>=fM&&cu(!0)}var vM=()=>Ci?{id:Ci,t:Qn,duration:lu(),playing:ru,age:performance.now()-Bf,grace:fM,line:hl?Ms.lines.indexOf(hl):-1,shown:ou}:null;ui&&Ee.cutscene.addEventListener("click",Gf);function bM(){Gf()}var MM=n=>{hi&&(Qn=Math.max(0,Math.min(lu(),n)))},SM=()=>cu(!0);var S3="cutscenes/",w3=".webp",T3=15e3,rr=Ee.sceneloop?.querySelector("img"),Og=new Set,E3=n=>S3+n+w3,wM=n=>Uf("loop:"+n,E3(n),e=>URL.createObjectURL(new Blob([e],{type:"image/webp"})));function Ug(n){!n||Og.has(n)||typeof fetch!="function"||(Og.add(n),(window.requestIdleCallback||(e=>setTimeout(e,800)))(()=>wM(n).promise.catch(()=>Og.delete(n))))}var dl="",Fg=()=>dl;function TM(n,e,t){if(!rr||!n)return!1;dl=n,Ee.sceneloop.classList.remove("ready"),rr.removeAttribute("src"),Ee.sceneloop.classList.add("show"),document.body.classList.add("looping");let i=wM(n),s=kf(),r=Ff(i,su),o=!1,a=()=>{o||(o=!0,r(),sr(s),dl===n&&(kg(),t?.()))},l=setTimeout(a,T3);return i.promise.then(c=>{if(o||dl!==n){r(),sr(s);return}rr.onload=()=>{o||dl!==n||(o=!0,clearTimeout(l),r(),sr(s),Ee.sceneloop.classList.add("ready"),e?.())},rr.onerror=a,rr.src=c},a),!0}function kg(){dl="",rr&&(rr.onload=rr.onerror=null,Ee.sceneloop.classList.remove("show","ready"),document.body.classList.remove("looping"),rr.removeAttribute("src"),sr())}var Vf=42,A3=1.3,R3=.18,EM="gs.story",di=null,pl=null,Go="",fl="",Wf=!1,uu=!1,Br=!1,zr=0,Yi=0,or=0,Bg=null,Hg=!1,Xf=!1;try{Hg=localStorage.getItem(EM)==="0"}catch{}Ee.story.addEventListener("click",()=>ml());function AM(n){Hg=!n;try{localStorage.setItem(EM,n?"1":"0")}catch{}}var RM=()=>di?{id:Go,loop:Fg(),ambience:fl,line:zr,of:di.length,shown:Yi,full:Yi>=Gg().length,mood:di[zr].mood??null}:null,$i=()=>di[zr],C3=()=>tu($i()),Gg=()=>nu($i());function CM(n,e){return TM(n,()=>{Go===e&&(Br=!1,pl?.ambience&&!fl&&(fl=pl.ambience,ve.ambience(fl)))},()=>{Go===e&&(Br=!1)})}function I3(){let n=$i();pl?.loop&&n.loop&&n.loop!==Fg()&&(Br=CM(n.loop,Go)),n.music==="boss"&&!uu&&(ve.sceneMusic(!1),Wf=!1,ve.bossMusic(!0,!0),uu=!0)}function Vg(){Yi=0,or=0,pl&&I3(),Ee.story.innerHTML=Nf($i(),{cine:Xf}),Lf($i()),Ee.story.querySelector(".st-skip")?.addEventListener("click",n=>{n.stopPropagation(),gl()})}var hu=()=>Df(Ee.story,$i(),Yi);function Wg(){let n=Bg,e=Go,t=!uu&&ve.musicState().boss&&e.startsWith("after:");di=null,pl=null,Bg=null,Go="",Xf=!1,Br=!1,kg(),fl&&(ve.ambienceStop(),fl=""),Wf&&(ve.sceneMusic(!1),Wf=!1),t&&ve.bossMusic(!0,!0),uu=!1,Ee.story.classList.remove("show"),Ee.story.innerHTML="",document.body.classList.remove("storying"),g.state==="story"&&(g.state="playing"),Ue("story_ended",{id:e}),n?.()}var qf=n=>{let e=zo.scenes[n];if(e&&!Array.isArray(e)){gM(e.clip),Ug(e.loop),(e.clip||e.loop)&&ve.warm("scene");for(let t of e.lines??[])Ug(t.loop)}},P3=n=>Array.isArray(n)?{lines:n}:n;function zg(n,e,t,i=!1,s=null){di=n,Xf=i,Go=e,zr=0,Bg=t??null,g.state="story",Ee.story.classList.add("show"),document.body.classList.add("storying"),(s?.loop||s?.clip)&&(ve.sceneMusic(!0),Wf=!0),Br=!1,pl=s,uu=!1,s?.loop&&(Br=CM(s.loop,e)),Vg(),hu(),Ue("story_started",{id:e,lines:n.length})}function IM(n,e){!di&&!Dg()&&zg(n,"adhoc",e,!1,null)}function Ss(n,e){let t=zo.scenes[n]&&P3(zo.scenes[n]),i=t?.lines;return!i?.length||Hg||g.botInput||g.botAim||di||Dg()?(e?.(),!1):t.clip&&yM(n,t,s=>{s?(ve.sceneMusic(!1),e?.()):zg(i,n,e,!!t.bark,t)})?(ve.sceneMusic(!0,!0),!0):(zg(i,n,e,!!t.bark,t),!0)}function PM(n){if(!di||Br)return;or+=n;let e=Gg().length;if(Yi<e){let t=Math.min(e,Math.floor(or*Vf*Ho($i())));t!==Yi&&(Yi=t,hu(),Yi%3===0&&C3().avatar&&ve.blip(Yi%6===0))}else Xf&&or>=e/(Vf*Ho($i()))+($i().hold??A3)&&(zr>=di.length-1?Wg():(zr++,Vg(),or=0,hu()))}function ml(){if(!di)return!1;if(Br)return!0;let n=Gg().length;return Yi<n?(Yi=n,or=Math.max(or,n/(Vf*Ho($i()))),hu(),!0):or-n/(Vf*Ho($i()))<R3?!0:zr>=di.length-1?(Wg(),!0):(zr++,Vg(),or=0,hu(),!0)}function gl(){di&&Wg()}function LM(n){n==="Escape"?gl():ml()}var du={kill:null},NM=(n,e)=>Math.max(-e,Math.min(e,n));function DM(){F.gears=[],F.gearCd=0}function OM(){F.gears=[],F.gearCd=C.campaign.gear.every[0]*C.difficulty.gears}function L3(){let n=C.campaign.gear,e,t;if(mt.chance(n.near)){let i=mt.range(0,Math.PI*2),s=mt.range(.8,2.6);e=g.pos.x+Math.cos(i)*s,t=g.pos.y+Math.sin(i)*s}else e=mt.range(-8,8),t=mt.range(-6,6);F.gears.push({x:NM(e,9),z:NM(t,7),age:0,landed:!1}),Ue("gear_drop",{x:e,z:t})}function N3(n){let e=C.campaign.gear;n.landed=!0;let t=0;for(let s of[...Ce.enemies])!s.dead&&Math.hypot(s.pos.x-n.x,s.pos.y-n.z)<=e.radius&&(t++,du.kill?du.kill(s):ci(s));let i=F.boss;if(i)for(let s of i.decoys)!s.hit&&Math.hypot(s.pos.x-n.x,s.pos.y-n.z)<=e.radius&&(s.hit=!0);return Ue("gear_land",{x:n.x,z:n.z,kills:t}),Math.hypot(g.pos.x-n.x,g.pos.y-n.z)<=e.radius&&Ka()}function UM(n,e,t){let i=C.campaign.gear,s=!1;e.mode!=="rage"&&(F.gearCd-=n),F.gearCd<=0&&(L3(),F.gearCd=(e.mode==="away"?i.awayEvery:i.every[t]*C.difficulty.bossCd)*C.difficulty.gears);for(let r of F.gears)r.age+=n,!r.landed&&r.age>=i.fall&&N3(r)&&(s=!0);return F.gears=F.gears.filter(r=>r.age<i.fall+i.linger),s}var O3=["rage","flyout","away","portal","emerge"],_l=n=>O3.includes(n.mode);function xl(){let n=(F.boss?.hp??0)/C.campaign.bossHp;return n>=.75?0:n>=5/12?1:2}function U3(){F.boss=null,F.attacks=[],DM(),ve.bossMusic(!1)}function F3(){ve.bossMusic(!0),F.boss={hp:C.campaign.bossHp,realm:1,cd:C.campaign.bossFirstAttack,hitThisDash:!1,pos:new ie(0,0),vel:new ie,mode:"patrol",modeT:0,wp:0,n:0,corner:0,target:null,ringed:!1,swept:!1,decoys:[],flipT:C.campaign.bossFlip,flipTold:!1},F.attacks=[],OM();for(let n=0;n<C.campaign.bossStartAdds;n++)Yt({wisp:!1,realm:n%2,pos:new ie(Math.cos(n)*4,Math.sin(n)*3)})}var Yf=new ie;function Xg(n,e,t,i,s,r=6){Yf.set(e-n.pos.x,t-n.pos.y);let o=Yf.length();o>1e-4&&Yf.multiplyScalar(i/o),n.vel.lerp(Yf,Math.min(1,r*s));let a=n.vel.length()*s;return a>=o?(n.pos.set(e,t),n.vel.multiplyScalar(.5),0):(n.pos.addScaledVector(n.vel,s),o-a)}function FM(n){let e=0,t=1/0;return C.campaign.bossRoute.forEach(([i,s],r)=>{let o=Math.hypot(i-n.pos.x,s-n.pos.y);o<t&&(t=o,e=r)}),e}var fu=(n,e,t)=>{n.mode=e,Ue("boss_move",{mode:e,...t})};function k3(n,e,t){let i=C.campaign;switch(n.mode){case"patrol":{let[s,r]=i.bossRoute[n.wp];Xg(n,s,r,i.bossSpeed[t],e)<.35&&(n.wp=(n.wp+1)%i.bossRoute.length);break}case"charge":n.vel.multiplyScalar(Math.max(0,1-8*e)),n.modeT-=e,n.modeT<=0&&fu(n,"run");break;case"run":if(Xg(n,n.target[0],n.target[1],i.bossRunSpeed,e,14)===0){if(n.mode="perch",n.modeT=i.bossPerch[t],n.ringed=!1,n.swept=!1,n.vel.set(0,0),t>=2){let s=(n.corner-1)%i.bossCorners.length,r=i.bossCorners.length;n.decoys=[(s+1)%r,(s+r-1)%r].map(o=>({pos:new ie(i.bossCorners[o][0],i.bossCorners[o][1]),hit:!1}))}Ue("boss_move",{mode:"perch"})}break;case"perch":if(n.modeT-=e,!n.ringed&&n.modeT<=i.bossPerch[t]-i.bossPerchRing){n.ringed=!0,$f("ring",n.pos.x,n.pos.y);for(let s of n.decoys)s.hit||$f("ring",s.pos.x,s.pos.y)}!n.swept&&t>=1&&n.modeT<=i.bossPerch[t]-i.bossPerchRing-i.sweepAfter&&(n.swept=!0,B3(n,t)),n.modeT<=0&&(n.wp=FM(n),n.target=null,n.decoys=[],fu(n,"return"));break;case"rage":n.modeT-=e,n.modeT<=0&&(n.modeT=i.bossFlyout,fu(n,"flyout"));break;case"flyout":if(n.modeT-=e,n.modeT<=0){n.mode="away",n.modeT=i.bossAway[t]||5,F.attacks=[],F.gearCd=Math.min(F.gearCd,.6);let s=Math.max(0,Math.round(i.bossAddCap*C.difficulty.count)-Ce.enemies.length);for(let r=0;r<Math.min(Math.round(i.awayGhosts*C.difficulty.bossAdds*C.difficulty.count),s);r++)Yt({wisp:!1,realm:r%2,pos:new ie(Math.cos(r*2.1+1)*5,Math.sin(r*2.1+1)*3.5)});Ue("boss_move",{mode:"away"})}break;case"away":if(n.modeT-=e,n.modeT<=0){let s=i.bossPortals[0],r=-1;for(let o of i.bossPortals){let a=Math.hypot(o[0]-g.pos.x,o[1]-g.pos.y);a>r&&(r=a,s=o)}n.pos.set(s[0],s[1]),n.modeT=i.bossPortal,fu(n,"portal",{x:s[0],z:s[1]})}break;case"portal":n.modeT-=e,n.modeT<=0&&(n.mode="emerge",n.modeT=i.bossEmerge,$f("ring",n.pos.x,n.pos.y),Ue("boss_move",{mode:"emerge"}));break;case"emerge":n.modeT-=e,n.modeT<=0&&(n.wp=FM(n),n.cd=i.bossEmergeCd,g.invuln=Math.max(g.invuln,i.bossEmergeGrace),fu(n,"return"));break;case"return":{let[s,r]=i.bossRoute[n.wp];Xg(n,s,r,i.bossReturnSpeed,e)<.35&&(n.mode="patrol");break}}}var kM=()=>C.campaign.ring.speed*C.difficulty.ring;function B3(n,e){let t=Math.atan2(g.pos.y-n.pos.y,g.pos.x-n.pos.x);F.attacks.push({kind:"sweep",realm:g.realm,age:0,hit:!1,ox:n.pos.x,oz:n.pos.y,ang0:t,dir:n.n%2?1:-1,w:C.campaign.sweepSpeed[e],r:0})}var pu=n=>n.ang0+n.dir*n.w*Math.max(0,n.age-C.campaign.sweepDelay);function $f(n,e,t){F.attacks.push({kind:n,realm:g.realm,age:0,hit:!1,x:g.pos.x,z:g.pos.y,ox:e,oz:t,r:0})}function z3(n,e){let t=C.campaign;n.age+=e;let i=t.ring.tell;if(n.kind==="ring"&&n.age>i&&(n.r+=kM()*e),n.hit)return!1;if(n.kind==="ring"){if(n.age<=i)return!1;let s=n.r-kM()*e,r=Math.hypot(g.pos.x-n.ox,g.pos.y-n.oz);return r<=n.r+.4&&r>=s-.4&&Ka(n.realm)}if(n.kind==="sweep"){if(n.age<=t.sweepDelay)return!1;let s=pu(n),r=g.pos.x-n.ox,o=g.pos.y-n.oz,a=r*Math.cos(s)+o*Math.sin(s),l=-r*Math.sin(s)+o*Math.cos(s);return Math.abs(l)<t.sweepHalf&&Math.abs(a)<t.sweepLen&&Ka(n.realm)}return n.age>=i&&n.age<=t.strike.end&&Math.hypot(g.pos.x-n.x,g.pos.y-n.z)<=t.strike.r&&Ka(n.realm)}var H3=n=>n.kind==="ring"?C.campaign.ring.life:n.kind==="sweep"?C.campaign.sweepDelay+C.campaign.sweepLife:C.campaign.strike.life;function G3(n,e){let t=C.campaign,i=e===0||mt.chance(.5)?"ring":"strike";$f(i,n.pos.x,n.pos.y),n.cd=t.bossAttackCd[e]*C.difficulty.bossCd,n.n++,n.n%t.bossCornerEvery[e]===0&&(n.mode="charge",n.modeT=t.bossCharge,n.target=t.bossCorners[n.corner++%t.bossCorners.length],Ue("boss_move",{mode:"charge",x:n.target[0],z:n.target[1]}));let s=Math.max(1,Math.round(t.bossAddCap*C.difficulty.count*C.difficulty.bossAdds));if(Ce.enemies.length<s){let r=Math.min(s,s+3-Ce.enemies.length),o=e>=1&&!Ce.enemies.some(a=>a.kind==="bell");for(let a=0;a<r;a++)Yt({wisp:!1,kind:o&&a===0?"bell":void 0,realm:a%2,pos:new ie(Math.cos(a)*4,Math.sin(a)*3)})}}function V3(n){let e=F.boss;if(!e||e.hp<=0)return null;let t=xl(),i=C.campaign;k3(e,n,t);let s=UM(n,e,t);t===2&&!_l(e)&&(e.flipT-=n,e.flipT<=i.bossFlipTell&&!e.flipTold&&(e.flipTold=!0,Ue("boss_flip",{tell:!0})),e.flipT<=0&&(e.realm=1-e.realm,e.flipT=i.bossFlip,e.flipTold=!1,Ue("boss_flip",{tell:!1,realm:e.realm}))),e.mode==="patrol"&&(e.cd-=n,e.cd<=0&&G3(e,t));for(let r of F.attacks)if(z3(r,n))return r.hit=!0,"hurt";return F.attacks=F.attacks.filter(r=>r.age<H3(r)),s?"hurt":null}function Kf(){let n=F.boss;if(!n||n.hp<=0||g.realm!==n.realm||_l(n)||n.hitThisDash)return!1;let e=xl();return n.hitThisDash=!0,n.hp-=1,n.realm=1-n.realm,n.flipT=C.campaign.bossFlip,n.flipTold=!1,g.score+=C.campaign.bossScore,Ue("boss_hit",{hp:n.hp,realm:n.realm}),n.hp<=0?([...Ce.enemies].forEach(ci),F.attacks=[],F.gears=[],n.decoys=[],Ue("boss_defeated",{}),ve.bossMusic(!1),F.pending="clear","dead"):(xl()>e&&W3(n,xl()),!0)}function W3(n,e){n.mode="rage",n.vel.set(0,0),n.decoys=[],n.target=null,F.attacks=[],Ue("boss_phase",{phase:e+1}),n.modeT=C.campaign.bossRage;let t=!1;t=Ss("boss:phase"+(e+1),()=>{t&&(n.modeT=0)}),t&&(n.modeT=99)}function Zf(n){return n.hit?!1:(n.hit=!0,g.dashCd=Math.max(g.dashCd,C.campaign.decoyPenalty),Ue("decoy_popped",{x:n.pos.x,z:n.pos.y}),!0)}var X3=(n,e)=>F.boss?`${n.name}  ${e.boss.replace("{hp}",F.boss.hp)}`:n.name;function qg(){let n=F.boss;return{boss:n?{hp:n.hp,realm:n.realm,mode:n.mode,x:n.pos.x,z:n.pos.y,phase:xl()+1,decoys:n.decoys.filter(e=>!e.hit).length,gears:F.gears.length}:null}}var q3=new ue(14852682),mu=[];function Y3(n){for(;mu.length<=n;){let e=new Re,t=new Oe(J0,j0());t.rotation.x=-Math.PI/2,t.position.y=.06,t.renderOrder=3,e.add(t);let i=new Re,s=Xt.bell_gear?Xt.bell_gear.clone(!0):new Oe(new ic(1,1,.3,10),new Qe({color:12159562}));s.scale.setScalar(2.4),i.add(s),e.add(i),e.userData={ring:t,spin:i},Ge.add(e),mu.push(e)}return mu[n]}dn("gear_land",n=>{Dn(null,n.x,.5,n.z,{n:30,color:14852682}),n.kills&&Dn(null,n.x,.9,n.z,{n:14*n.kills,color:16777215}),ve.crack(),g.shake=Math.max(g.shake,.22)});function BM(n){let e=C.campaign.gear;n.forEach((t,i)=>{let s=Y3(i),{ring:r,spin:o}=s.userData,a=r.material.uniforms;s.visible=!0,s.position.set(t.x,0,t.z);let l=Math.min(1,t.age/e.fall),c=Math.max(0,(t.age-e.fall-e.linger+.3)/.3);o.position.y=t.landed?.15:.15+10*(1-l*l),o.rotation.set(t.landed?0:Math.sin(t.age*5)*.25,t.age*(t.landed?0:7),0),o.scale.setScalar(1-c);let u=4;r.scale.set(u,u,1),a.size.value=u,a.color.value.copy(q3),a.r.value=e.radius,a.w.value=.14,a.fill.value=t.landed?1:l,a.alpha.value=t.landed?Math.max(0,.9-(t.age-e.fall)*3):.55+.4*Math.abs(Math.sin(t.age*12))*l}),$g(n.length)}function $g(n){for(let e=n;e<mu.length;e++)mu[e].visible=!1}var Vo=(()=>{let n=new Oe(new It(1,1),new $t({uniforms:{t:{value:0},open:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform float t, open; varying vec2 vUv;
      void main(){ vec2 p = (vUv - .5) * 2.; float r = length(p), a = atan(p.y, p.x);
        float sw = sin(a * 5. + t * 4. - r * 10.) * .5 + .5;
        float edge = smoothstep(1., .9, r), rim = smoothstep(.1, 0., abs(r - .88));
        vec3 col = mix(vec3(.55, .35, .95), vec3(.5, .9, 1.), sw) * (.55 + rim * 1.4);
        col *= mix(.08, 1., smoothstep(0., .7, r));                      // a dark well in the middle
        float al = edge * (.55 + .4 * sw + rim) * open; if (al < .01) discard;
        gl_FragColor = vec4(col, min(1., al)); }`}));return n.rotation.x=-Math.PI/2,n.position.y=.05,n.renderOrder=3,n.visible=!1,Ge.add(n),n})(),vl=0,GM=1,VM=1,zM=(n,e)=>{vl=n,GM=n,VM=e};function K3(n){vl=Math.max(0,vl-n),Hi.uniforms.glitch.value=vl>0?VM*Math.min(1,vl/GM*1.6):0}var Z3=new It(1,1),gu=[];function J3(n,e){for(;gu.length<=n;){let l=new Re,c=new Oe(Z3,new Qe({transparent:!0,depthWrite:!1,blending:rs}));c.rotation.x=-Math.PI/2,c.renderOrder=3,l.add(c),l.userData.m=c,l.position.y=.07,Ge.add(l),gu.push(l)}let t=gu[n],i=t.userData.m,s=C.campaign,r=e.realm===g.realm,o=e.age>s.sweepDelay;t.visible=!0,t.position.set(e.ox,.07,e.oz),t.rotation.y=-pu(e),i.scale.set(s.sweepLen*2,o?s.sweepHalf*2:.18,1),i.material.color.copy(qd(e.realm));let a=o?Math.max(0,1-(e.age-s.sweepDelay-s.sweepLife+.5)/.5):.4+.6*Math.abs(Math.sin(e.age*14));i.material.opacity=(o?.85:.7)*(r?1:.25)*Math.min(1,a)}var WM=(n=0)=>{for(let e=n;e<gu.length;e++)gu[e].visible=!1},yl=Yd(.06);function j3(n,e){let t=C.campaign.ring.tell,i=C.campaign.strike.end,s=C.campaign.strike.r,r=n.material.uniforms,o=e.realm===g.realm;if(n.visible=!0,r.color.value.copy(qd(e.realm)),e.kind==="ring"){let a=Math.max(4,(e.r+1)*2.2);n.scale.set(a,a,1),n.position.set(e.ox,.06,e.oz),r.size.value=a,e.age<t?(r.r.value=1.2+e.age/t*.6,r.w.value=.15,r.fill.value=0,r.alpha.value=(.4+.6*Math.abs(Math.sin(e.age*12)))*(o?1:.3)):(r.r.value=Math.max(.3,e.r),r.w.value=.8,r.fill.value=0,r.alpha.value=(o?.9:.25)*Math.max(0,1-(e.age-t)/3.2))}else n.scale.set(4.2,4.2,1),n.position.set(e.x,.06,e.z),r.size.value=4.2,r.r.value=s,r.w.value=e.age>=t&&e.age<=i?s*2:.12,r.fill.value=Math.min(1,e.age/t),r.alpha.value=(o?.9:.3)*(e.age>i?Math.max(0,1-(e.age-i)/.15):1)}function Q3(n,e,t,i){let s=n.material.uniforms,r=e.mode==="charge"?1-Math.max(0,e.modeT)/C.campaign.bossCharge:1;n.visible=!0,n.scale.set(4.2,4.2,1),n.position.set(t[0],.06,t[1]),s.size.value=4.2,s.color.value.copy(qd(e.realm)),s.r.value=1.7,s.w.value=.14,s.fill.value=r,s.alpha.value=.55+.45*Math.abs(Math.sin(i*14))}var Jt={flash:0,dying:0,realm:-1,mode:"",tell:0},Kg=0;dn("level_started",()=>{Jt={flash:0,dying:0,realm:-1,mode:"",tell:0},Kg=0;for(let e of Ya())e.root.visible=!1;vl=0,Vo.visible=!1;let n=Ir();n&&(n.root.visible=!0,n.root.scale.setScalar(1),n.root.position.set(0,0,0),n.root.rotation.y=0,n.vel.set(0,0),n.setAnim(null))});dn("boss_hit",()=>{Jt.flash=1;let n=Ir();n&&F.boss?.mode!=="rage"&&F.boss?.hp>0&&n.setAnim("stagger"),Dn(null,0,3,0,{n:24,color:15720703})});dn("boss_move",n=>{let e=F.boss;e&&(n.mode==="flyout"?ve.toll():n.mode==="away"?(zM(.8,.8),ve.crack(),ve.pulse()):n.mode==="portal"?ve.zap():n.mode==="emerge"&&(zM(.35,.5),ve.toll()),n.mode==="perch"?(Dn(null,e.pos.x,.6,e.pos.y,{n:28,color:e.realm?8250367:16758875}),Hc()):n.mode==="run"&&Dn(null,e.pos.x,.8,e.pos.y,{n:18,color:9071320}))});dn("boss_phase",()=>{ve.toll();let n=F.boss;n&&Dn(null,n.pos.x,1.6,n.pos.y,{n:50,color:15720703})});dn("boss_flip",n=>{if(n.tell)Jt.tell=.8,ve.zap();else{let e=F.boss;e&&Dn(null,e.pos.x,2.2,e.pos.y,{n:30,color:e.realm?8250367:16758875})}});dn("decoy_popped",n=>{Dn(null,n.x,1.2,n.z,{n:26,color:9071320}),ve.crack()});dn("boss_defeated",()=>{Jt.dying=1e-4,Dn(null,0,2.5,0,{n:60,color:8250367})});var HM=new L;function eI(n,e){let t=C.campaign;if(n.root.position.set(e.pos.x,0,e.pos.y),n.root.scale.setScalar(1),n.root.rotation.y=0,n.root.visible=!0,n.vel.copy(e.vel),e.mode==="flyout"){let i=1-Math.max(0,e.modeT)/t.bossFlyout,s=i*i,r=yn.position.distanceTo(n.root.position);HM.copy(yn.position).sub(n.root.position).normalize(),n.root.position.addScaledVector(HM,r*1.2*s),n.root.position.y+=1.5*i,n.root.scale.setScalar(1+2.6*s),n.root.rotation.y=i*6}else if(e.mode==="away"||e.mode==="portal")n.root.visible=!1;else if(e.mode==="emerge"){let i=1-Math.max(0,e.modeT)/t.bossEmerge,s=i*i*(3-2*i);n.root.position.y=-3.4*(1-s),n.root.scale.setScalar(.7+.3*s),n.root.rotation.y=(1-s)*6}}function tI(n,e){if(!n||n.mode!=="portal"&&n.mode!=="emerge"){Vo.visible=!1;return}let t=C.campaign,i=n.mode==="portal"?1-Math.max(0,n.modeT)/t.bossPortal:Math.min(1,Math.max(0,n.modeT)/.3);Vo.visible=!0,Vo.position.set(n.pos.x,.05,n.pos.y);let s=4.6*(.2+.8*i);Vo.scale.set(s,s,1),Vo.material.uniforms.t.value=e,Vo.material.uniforms.open.value=i}function nI(n,e){if(!e||e.mode===Jt.mode)return;let t=Jt.mode;Jt.mode=e.mode,e.mode==="charge"?n.setAnim("coil"):e.mode==="run"?n.setAnim("sprint"):e.mode==="perch"||e.mode==="return"&&t==="emerge"?n.setAnim("toll"):e.mode==="rage"?n.setAnim("rage"):(n.animName==="sprint"||n.animName==="coil")&&n.setAnim(null)}function iI(){yl.hideFrom(0),WM(),$g(0);for(let n of Ya())n.root.visible=!1}function XM(n,e,t){K3(e);let i=Ir(),s=F.boss;if(!i||t?.kind!=="boss"){iI();return}if(s&&s.realm!==Jt.realm&&(i.setRealm(s.realm),Jt.realm=s.realm),Jt.flash>0){Jt.flash=Math.max(0,Jt.flash-e*3),i.rig.scale.setScalar(1.1*(1+Jt.flash*.12));for(let l of i.glows)l.emissiveIntensity=1+Jt.flash*3}else i.rig.scale.setScalar(1.1);if(s&&!(Jt.dying>0)&&eI(i,s),tI(s,n),nI(i,s),i.stepAnim(e),Jt.tell>0){Jt.tell-=e;for(let l of i.glows)l.emissiveIntensity=1.2+2.5*Math.abs(Math.sin(n*24))}if(Ya().forEach((l,c)=>{let u=s&&Jt.dying<=0?s.decoys.filter(h=>!h.hit)[c]:null;l.root.visible=!!u,u&&(l.root.position.set(u.pos.x,0,u.pos.y),l.realm!==s.realm&&l.setRealm(s.realm))}),Jt.dying>0){Jt.dying+=e/1.4;let l=Math.min(1,Jt.dying);i.root.scale.setScalar(1-l*.6),i.root.position.y=-l*1.5,i.root.rotation.y=l*4,l>=1&&(i.root.visible=!1)}BM(F.gears);let r=F.attacks;r.length>Kg&&r.some(l=>l.kind==="ring"&&l.age<.1)&&Hc(),Kg=r.length;let o=0;r.forEach((l,c)=>{if(l.kind==="sweep"){yl.list[c]&&(yl.list[c].visible=!1),J3(o++,l);return}j3(yl.get(c),l)});let a=s&&(s.mode==="charge"||s.mode==="run")?s.target:null;a&&Q3(yl.get(r.length),s,a,n),yl.hideFrom(r.length+(a?1:0)),WM(o)}var qM=0;function YM(n){Gv(n);let e=Math.min(.1,Math.max(0,n-qM));qM=n;let t=F.on?F.level:null;Xv(n,t),qv(n,e,t),Yv(n,t),XM(n,e,t)}var Zg={};Ji(Zg,{clear:()=>oI,hudLine:()=>lI,init:()=>rI,snapshot:()=>cI,tick:()=>aI});function rI(n){wb({id:n.id,name:n.name,rounds:n.rounds})}function oI(){}function aI(){return null}var lI=n=>ct.level?null:n.name,cI=()=>({});var ex={};Ji(ex,{clear:()=>uI,driveWard:()=>Jf,hudLine:()=>fI,init:()=>hI,snapshot:()=>Qg,tick:()=>dI});var Jg=C.campaign.wardWaves,jg=C.campaign.wardWindup;function uI(){F.wards=[]}function hI(){F.wards=wo.map(([n,e],t)=>({id:t,x:n,z:e,hp:C.campaign.wardHp,alive:!0})),F.wave=0,F.spawned=0,F.queued=0,F.wait=0,F.bonusPaid=!1,$M(0)}function $M(n){let e=Jg[n];F.wave=n,F.waveN=Math.max(e.size,Math.round(e.n*C.difficulty.count)),F.spawned=0,F.queued=F.waveN,F.queueAt=C.campaign.wardFirst,F.groupLeft=e.size,F.holding=!1}function dI(n){if(!F.wards.some(t=>t.alive))return"lose";if(F.wait>0)return F.wait-=n,F.wait<=0&&$M(F.wave+1),null;if(F.queued>0&&(F.queueAt-=n,F.queueAt<=0)){let t=Jg[F.wave],i=new ie(mt.range(-6,6),mt.range(-2,5)),s=Yt({wisp:!1,realm:F.spawned%2,pos:i});s.ward=!0,s.wardSpeed=t.speed*C.difficulty.wardSpeed,s.dps=t.dps*C.difficulty.wardDps,s.atk=jg,F.spawned+=1,F.queued-=1,F.groupLeft-=1,F.queueAt=F.groupLeft>0?t.intra:t.gap,F.groupLeft<=0&&(F.groupLeft=t.size)}if(F.spawned>=F.waveN&&F.queued<=0&&Ce.enemies.length===0){if(F.wave>=Jg.length-1){if(!F.bonusPaid){let t=F.wards.filter(i=>i.alive).length;g.score+=t*C.campaign.wardBonus,F.bonusPaid=!0,Ue("ward_bonus",{alive:t,score:g.score})}return"clear"}F.holding||(F.wait=C.night.intermission,F.holding=!0)}return null}function Jf(n,e){let t=F.wards.filter(o=>o.alive);if(!t.length)return;t.sort((o,a)=>(o.x-n.pos.x)**2+(o.z-n.pos.y)**2-((a.x-n.pos.x)**2+(a.z-n.pos.y)**2)||o.id-a.id);let i=t[0],s=new ie(i.x-n.pos.x,i.z-n.pos.y),r=s.length()||1;if(n.pos.addScaledVector(s.multiplyScalar(1/r),n.wardSpeed*e),r>=C.campaign.wardAttack){n.atk=jg;return}n.atk=Math.max(0,(n.atk??jg)-e),!(n.atk>0)&&(i.hp=Math.max(0,i.hp-n.dps*e),i.hp<=0&&i.alive&&(i.alive=!1,Ue("ward_destroyed",{id:i.id})))}var fI=(n,e)=>`${n.name}  ${e.wards.replace("{n}",F.wards.filter(t=>t.alive).length)}`,Qg=()=>({wards:F.wards.map(n=>n.hp)});var nx={};Ji(nx,{clear:()=>pI,hudLine:()=>xI,init:()=>mI,onBanish:()=>Qf,onDamaged:()=>ep,snapshot:()=>tx,speedBonus:()=>jf,tick:()=>gI});var KM=()=>({carried:0,banked:0,orbs:[],lock:0});function ZM(n,e){let t=Xt.soul_orb?Xt.soul_orb.clone(!0):new Oe(new sc(.18,8,6),new Qe({color:12165608}));return t.position.set(n,.1,e),t.userData.soul=!0,Ge.add(t),t}function pI(){for(let n of F.souls.orbs)Ge.remove(n.node);F.souls=KM()}function mI(){F.souls={...KM(),next:C.campaign.soulSpawn.first};for(let[n,e]of[[-3.6,2.4],[3.6,2.4],[0,-4.2]])Yt({wisp:!1,realm:1,pos:new ie(n,e)});for(let n=0;n<6;n++){let e=n/6*Math.PI*2+.5;Yt({wisp:!1,realm:n%2,pos:new ie(Math.cos(e)*8.2,Math.sin(e)*6.2)})}}var jf=()=>F.level?.kind==="souls"?C.campaign.soulSpeed*Math.min(F.souls.carried,C.campaign.soulSpeedCap):0;function Qf(n){jn()?.kind!=="souls"||g.hp<=0||F.souls.orbs.push({x:n.pos.x,z:n.pos.y,node:ZM(n.pos.x,n.pos.y),id:n.id})}function ep(){let n=F.souls;if(jn()?.kind!=="souls"||n.carried<=0)return;let e=n.carried;n.carried=0,n.lock=C.campaign.soulScatterLock;for(let t=0;t<e;t++){let i=t/e*Math.PI*2,s=tt.clamp(g.pos.x+Math.cos(i)*1.4,-C.arena.x+1,C.arena.x-1),r=tt.clamp(g.pos.y+Math.sin(i)*1.4,-C.arena.z+1,C.arena.z-1);n.orbs.push({x:s,z:r,node:ZM(s,r),id:`s${t}`})}}function gI(n){let e=F.souls;if(e.lock=Math.max(0,e.lock-n),ne.magnet>0&&e.lock<=0)for(let t of e.orbs){let i=g.pos.x-t.x,s=g.pos.y-t.z,r=Math.hypot(i,s);if(r>.01){let o=Math.min(r,C.items.magnet.speed*n)/r;t.x+=i*o,t.z+=s*o,t.node.position.set(t.x,.1,t.z)}}if(e.lock<=0)for(let t of[...e.orbs])Math.hypot(t.x-g.pos.x,t.z-g.pos.y)<=C.campaign.soulPickup&&(e.carried+=1,Ge.remove(t.node),e.orbs=e.orbs.filter(i=>i!==t));if(e.carried>0&&Math.hypot(g.pos.x,g.pos.y)<=C.campaign.shrineRadius&&(g.score+=e.carried*C.campaign.soulScore,e.banked+=e.carried,e.carried=0,Ue("souls_banked",{banked:e.banked})),e.banked>=C.campaign.soulGoal)return"clear";if(e.next-=n,e.next<=0&&Ce.enemies.length<C.campaign.soulCap){let t=mt.int(4),i=new ie(mt.range(-1,1)*8,mt.range(-1,1)*6);t===0?i.x=-8:t===1?i.x=8:t===2?i.y=-6:i.y=6;let s=C.campaign.soulSpawn,r=F.t>s.pairsAfter?2:1;for(let o=0;o<r&&Ce.enemies.length<C.campaign.soulCap;o++)Yt({wisp:!1,kind:F.t>s.mothsAfter&&mt.chance(s.mothChance)?"moth":void 0,pos:i.clone()});e.next=Math.max(s.gapMin,s.gap-F.t*s.gapDrop)/C.difficulty.count}return null}var xI=(n,e)=>`${n.name}  ${e.souls.replace("{have}",F.souls.banked).replace("{need}",C.campaign.soulGoal)}`,tx=()=>({souls:{carried:F.souls.carried,banked:F.souls.banked,orbs:F.souls.orbs.length}});var jM={rounds:Zg,wards:ex,souls:nx,boss:Yg},ix=n=>jM[n.kind],QM=[{id:"watch",name:()=>ce.campaign.watch,desc:()=>ce.campaign.watchDesc},{id:"key",name:()=>ce.campaign.key,desc:()=>ce.campaign.keyDesc},{id:"flowers",name:()=>ce.campaign.flowers,desc:()=>ce.campaign.flowersDesc}],eS=()=>(F.relics.includes("watch")?C.campaign.relicWatch:1)*(ne.swift>0?C.items.swift.cd:1),sx=()=>(F.relics.includes("key")?C.campaign.relicKey:1)*(ne.swift>0?C.items.swift.dist:1),tS=()=>{let n=jn()?.exit;return!n||F.phase!=="exit"?!1:Math.hypot(g.pos.x-n[0],g.pos.y-n[1])<=C.campaign.exitRadius};function nS(){[...Ce.enemies].forEach(ci);for(let n of Ce.projectiles)Ge.remove(n.node);Ce.projectiles=[];for(let n of Object.values(jM))n.clear()}function tp(n=!0){let e=jn();F.level=e,F.phase="play",F.armed=!1,F.t=0,F.pending=null,F.holding=!1,Uo(e),nS(),vf(),g.realm=0,g.combo=0,g.comboTimer=0,g.dashCd=0,g.dashRemaining=0,g.invuln=0,g.dashHit.clear(),g.pos.set(e.start[0],e.start[1]),g.facing.set(e.facing[0],e.facing[1]),g.state!=="tutorial"&&(g.state="playing"),gf(),ix(e).init(e),n&&(F.entry={index:F.index,hp:g.hp,score:g.score,relics:[...F.relics],banished:g.banished,elapsed:g.elapsed,loot:kb()}),Ao(e.id),e.id==="hollow_grounds"&&ve.warm("boss"),qf("after:"+e.id),Ue("level_started",{id:e.id,index:F.index+1})}function iS(n=0){F.on=!0,F.index=n,F.relics=[],g.hp=C.player.maxHp,g.score=0,g.banished=0,tp(!0),n||Ss("intro")}function _u(){if(!F.on||!F.entry)return!1;let n=F.entry;return F.index=n.index,F.relics=[...n.relics],g.hp=n.hp,g.score=n.score,g.banished=n.banished,g.elapsed=n.elapsed??0,tp(!1),Bb(n.loot),F.entry=n,!0}function sS(){F.on=!1,F.level=null,F.phase="play",F.pending=null,F.relics=[],Uo(null),nS(),Ao("old_churchyard")}var rS=n=>{let e=+n;return Number.isInteger(e)&&e>=1&&e<=Un.length?e-1:Un.findIndex(t=>t.id===n)};function oS(n){let e=Un.findIndex(t=>t.id===n);return e<0?!1:(F.on=!0,F.index=e,g.mode="night",tp(!0),!0)}function aS(){if(Ue("level_completed",{id:jn().id}),F.index>=Un.length-1)return"win";let n=jn().id;return F.index+=1,tp(!0),Ss("after:"+n),null}var JM=()=>jn()?.relic?(lS(),null):aS();function lS(){F.phase="relic",g.state="relic";let n=QM.filter(t=>t.id==="flowers"||!F.relics.includes(t.id)),e=ce.campaign;pn(`
    <div class="kit-panel res-panel" role="dialog" aria-label="${e.relicTitle}">
      <div class="kit-head"><span class="kit-divider"></span><h2>${e.relicTitle}</h2><span class="kit-divider"></span></div>
      <div class="res-actions">
        ${n.map(t=>`<button type="button" class="kit-btn" data-relic="${t.id}">${t.name()}<br><span class="tiny">${t.desc()}</span></button>`).join("")}
      </div>
    </div>`,{interactive:!0,cls:"results"}),document.querySelectorAll("[data-relic]").forEach(t=>t.addEventListener("click",()=>xu(t.dataset.relic))),Ue("relic_offered",{options:n.map(t=>t.id)}),bs()}function xu(n){return F.phase!=="relic"||n!=="flowers"&&F.relics.includes(n)||!QM.some(e=>e.id===n)?!1:(n==="flowers"?gg()||(g.hp=Math.min(C.player.maxHp,g.hp+1)):F.relics.push(n),Ue("relic_selected",{id:n,hp:g.hp}),F.phase="exit",g.state="playing",pn(null),F.armed=!tS(),Ue("exit_unlocked",{level:jn().id}),bs(),!0)}function cS(n){if(g.state!=="relic")return!1;let e=[...document.querySelectorAll("[data-relic]")],t=n==="Digit1"?0:n==="Digit2"?1:n==="Digit3"?2:-1;if(t>=0&&e[t])return xu(e[t].dataset.relic);if(n==="Enter"||n==="Space"){let i=e[0];if(i)return xu(i.dataset.relic)}return!1}var uS=()=>F.on?F.level:db();function bl(){let n=uS();return!!(n&&(n.portals||n.portalsNS||n.walls||n.solids))}var hS=()=>{let n=uS();return!!(n&&(n.walls||n.solids))};function dS(n){if(!F.on||g.mode!=="night"||F.phase==="relic")return null;if(F.t+=n,F.pending==="clear")return F.pending=null,JM();if(F.phase==="exit"){if(!tS())F.armed=!0;else if(F.armed)return aS();return null}let e=jn();if(!e)return null;let t=ix(e).tick(n);return t==="clear"?JM():t==="hurt"||t==="lose"?t:null}function fS(){let n=jn();return!F.on||!n?.relic?"win":(lS(),null)}sM(_I);function _I(){if(!F.on||g.mode!=="night")return null;let n=jn();return n?F.phase==="exit"?ce.campaign.exitHint:ix(n).hudLine(n,ce.campaign):null}function pS(){return{on:F.on,index:F.index,phase:F.phase,relics:[...F.relics],level:jn()?.id||null,hp:g.hp,score:g.score,...tx(),...qg(),...Qg()}}var gS=n=>n==="night"?Zc()===mf?"gs_best_night":`gs_best_night_t${Zc()}`:"gs_best";function Hr(n){try{return+localStorage.getItem(gS(n))||0}catch{return 0}}function np(n,e){try{localStorage.setItem(gS(n),String(e))}catch{}}function xS(){try{return localStorage.getItem("gs_mode")}catch{return null}}function _S(n){try{localStorage.setItem("gs_mode",n)}catch{}}var mS=1;function ip(){try{let n=+localStorage.getItem("gs_tier");return n>=1&&n<=5?n:mS}catch{return mS}}function sp(n){try{localStorage.setItem("gs_tier",String(n))}catch{}}var Ml=0,Wo={again:()=>{},modes:()=>{}},rp=(n,e,t)=>`
  <div class="kit-tile res-stat">
    <span class="${n}"></span>
    <span class="res-label">${e}</span>
    <b class="res-value${String(t).length>=6?" long":""}">${t}</b>
  </div>`;function yI(){let n=ce.modeSelect.modes[g.mode==="night"?"night":"endless"].name,e=g.mode==="night"&&ct.level?` - ${hn(ce.rounds.label,{n:ct.round+1,total:ko()})}`:"";return`<span class="kit-tab res-mode">${n}${e}</span>`}function yS({won:n,flavor:e,newBest:t,again:i,modes:s}){Wo={again:i,modes:s},Ml=0;let r=n?ce.win:ce.lose,o=ce.results,a=ce.modeSelect,l=t?`<span class="kit-tab on res-flag">${ce.results.newBest}</span>`:"";pn(`
    <div class="kit-panel res-panel${n?" hl":""}" role="dialog" aria-label="${r.title}">
      <div class="kit-head"><span class="kit-divider"></span><h2 class="res-title${n?"":" bad"}">${r.title}</h2><span class="kit-divider"></span></div>
      <div class="res-chips">${yI()}${l}</div>
      <p class="res-flavor">${e}</p>
      <div class="res-stats">
        ${rp("ui-icon_chart",o.score,g.score)}
        ${rp("spr-icon_ghost",o.souls,g.banished)}
        ${rp("ui-icon_lightning",o.chain,`x${g.maxCombo}`)}
        ${rp("ui-icon_trophy",o.best,g.best)}
      </div>
      <div class="res-actions">
        <button type="button" class="kit-btn" data-res="again"><span class="kb"><span class="spr-key_enter"></span></span>${r.againSuffix}</button>
        <button type="button" class="kit-btn" data-res="modes"><span class="kb"><span class="spr-key_esc"></span></span>${a.change}</button>
      </div>
    </div>`,{interactive:!0,cls:"results"}),document.querySelectorAll("[data-res]").forEach((c,u)=>{c.addEventListener("pointerenter",h=>{h.pointerType==="mouse"&&(Ml=u,rx())}),c.addEventListener("click",()=>c.dataset.res==="again"?Wo.again():Wo.modes())}),rx(),vS()}function vS(){let n=document.querySelector(".res-panel");n&&(n.classList.remove("compact"),n.getBoundingClientRect().height>window.innerHeight-8&&n.classList.add("compact"))}window.addEventListener("resize",vS);function rx(){document.querySelectorAll("[data-res]").forEach((n,e)=>n.classList.toggle("on",e===Ml))}function bS(n){return n==="ArrowLeft"||n==="ArrowRight"||n==="KeyA"||n==="KeyD"||n==="Tab"?(Ml=1-Ml,rx(),!0):n==="Enter"||n==="Space"?((Ml===0?Wo.again:Wo.modes)(),!0):n==="KeyR"?(Wo.again(),!0):n==="Escape"?(Wo.modes(),!0):!1}var Ki=[{id:"night",mode:"night",art:"mode_night"},{id:"quick",mode:null,art:"mode_quick",locked:!0},{id:"endless",mode:"endless",art:"mode_overtime"}],vn=0,yu=-1,Gr=1,vI=()=>{let n=ce.titleScreen,e=Hr("endless");return`
    <span class="ui-corner_l ms-corner l"></span><span class="ui-corner_r ms-corner r"></span>
    <span class="spr-logo title-logo" role="img" aria-label="${n.ariaLabel}"></span>
    <div class="kit-head title-rule"><span class="kit-divider"></span><span class="ui-pip"></span><span class="kit-divider"></span></div>
    <p class="flavor">${n.flavor}</p>
    <div class="howto title-chips">
      <span class="kit-tile kb">${n.moveKb}</span><span class="kit-tile kb">${n.crossKb}</span>
      <span class="kit-tile tc">${n.moveTc}</span><span class="kit-tile tc">${n.crossTc}</span>
      <div class="sub">${n.howto}<span class="tc"><br>${n.howtoTouch}</span>${n.howtoEnd?`<br>${n.howtoEnd}`:""}</div>
    </div>
    <button type="button" class="kit-btn on title-start" data-start><span class="title-start-text">${Xa(n.startKb,n.startTc,n.startSuffix)}</span></button>
    <p class="tiny"><span class="kb">${n.hints}</span>${e?` | ${hn(n.best,{n:e})}`:""}</p>`};function Mu(){g.state="title",ve.theme(!0),pn(vI(),{interactive:!0,cls:"title"}),Su().querySelector("[data-start]")?.addEventListener("click",()=>{ve.unlock(),Vr()})}function bI(n,e){let t=ce.modeSelect.modes[n.id],i={rounds:So.rounds.length,best:Hr(n.mode||"endless")||"-"},s=t.lines.map(([o,a])=>`<span class="ms-line"><span class="ui-icon_${o}"></span>${hn(a,i)}</span>`).join(""),r=n.locked?`${n.art}_locked`:n.art;return`<button type="button" class="ms-card${n.locked?" locked":""}" data-i="${e}" role="option" aria-label="${t.name}${n.locked?` (${ce.modeSelect.locked})`:""}">
      <span class="ms-pip t"></span><span class="ms-pip b"></span><span class="ms-pip l"></span><span class="ms-pip r"></span>
      <span class="ui-spark ms-spark a"></span><span class="ui-spark_s ms-spark b"></span>
      <span class="ms-art"><span class="ui-${r}"></span></span>
      <span class="ms-name">${t.name}</span>
      <span class="ms-rule"><span class="ui-${n.locked?"pip_lock":"pip"}"></span></span>
      ${n.locked?`<span class="ms-line ms-locked"><span class="ui-icon_lock"></span>${ce.modeSelect.locked}</span>`:s}
    </button>`}function MI(){let n=ce.modeSelect;return`
    <span class="ui-corner_l ms-corner l"></span><span class="ui-corner_r ms-corner r"></span>
    <div class="ms-head"><span class="ms-divider"></span><h2 class="ms-title">${n.title}</h2><span class="ms-divider"></span></div>
    <div class="ms-cards" role="listbox" aria-label="${n.title}">${Ki.map(bI).join("")}</div>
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
      <span class="ms-dots">${Ki.map(()=>'<span class="ui-dot_off"></span>').join("")}</span>
      <span class="ms-hint kb"><span class="spr-key_enter"></span> ${n.clockIn}</span>
      <span class="ms-hint tc ms-taphint"></span>
    </div>`}var Su=()=>document.getElementById("overlay");function vu(){let n=Su();if(!n)return;n.querySelectorAll(".ms-card").forEach((o,a)=>{o.classList.toggle("sel",a===vn),o.setAttribute("aria-selected",a===vn?"true":"false")}),n.querySelectorAll(".ms-dots > span").forEach((o,a)=>{o.className=a===vn?"ui-dot_on":"ui-dot_off"});let e=Ki[vn],t=ce.modeSelect,i=yu===vn&&!e.locked;n.querySelector(".ms-desc").textContent=i&&document.body.classList.contains("touch")?t.tapAgain:t.modes[e.id].desc,n.querySelector(".ms-taphint").textContent=i?t.tapAgain:t.tapCard;let s=n.querySelector(".ms-diff"),r=e.mode==="night";s.classList.toggle("off",!r),s.querySelector(".ms-diff-name").textContent=t.difficulty.tiers[Gr-1],s.querySelectorAll(".ms-diff-pips > span").forEach((o,a)=>{o.className=a<Gr?"ui-dot_on":"ui-dot_off"}),MS()}function MS(){let n=Su();if(!n||!n.classList.contains("modesel"))return;let e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hs"))||2,t=window.innerWidth/e,i=window.innerHeight/e;n.classList.toggle("ms-narrow",t<336),n.classList.toggle("ms-short",i<212),n.classList.toggle("ms-tiny",i<206),n.style.setProperty("--bgk",String(Math.max(1,Math.ceil(Math.max(t/480,i/270)))))}window.addEventListener("resize",MS);function Vr(){g.state="select",ve.theme(!0);let n=xS(),e=Ki.findIndex(i=>i.mode&&i.mode===(n||"night"));vn=e>=0?e:0,yu=-1,Gr=ip(),pn(MI(),{interactive:!0,cls:"modesel"});let t=Su();t.querySelectorAll(".ms-card").forEach(i=>{let s=+i.dataset.i;i.addEventListener("pointerenter",r=>{r.pointerType==="mouse"&&vn!==s&&(vn=s,ve.blip(),vu())}),i.addEventListener("click",r=>SI(s,r.pointerType||"mouse"))}),t.querySelectorAll(".ms-arrow").forEach(i=>i.addEventListener("click",()=>bu(+i.dataset.step))),t.querySelectorAll(".ms-darrow").forEach(i=>i.addEventListener("click",()=>ox(+i.dataset.tier))),vu()}function bu(n){vn=(vn+n+Ki.length)%Ki.length,yu=-1,ve.blip(n>0),vu()}function ox(n){if(Ki[vn].mode!=="night")return;let e=Math.min(5,Math.max(1,Gr+n));if(e===Gr){ve.deny();return}Gr=e,sp(Gr),ve.blip(n>0),vu()}function SI(n,e){if(e==="touch"&&(vn!==n||yu!==n)){vn!==n&&ve.blip(),vn=n,yu=n,vu();return}vn=n,op()}function op(){let n=Ki[vn];if(n.locked){ve.deny();let e=Su()?.querySelector(`.ms-card[data-i="${vn}"]`);return e&&(e.classList.remove("nope"),e.offsetWidth,e.classList.add("nope")),!1}return _S(n.mode),Fo(n.mode==="night"?Gr:3),ws({mode:n.mode}),!0}var SS=()=>Ki[vn];function wS(n){n==="ArrowLeft"||n==="KeyA"?bu(-1):n==="ArrowRight"||n==="KeyD"?bu(1):n==="ArrowUp"||n==="KeyW"?ox(1):n==="ArrowDown"||n==="KeyS"?ox(-1):n==="Enter"||n==="Space"?op():(n==="Escape"||n==="Backspace")&&Mu()}var TS=[{id:"intro",at:0,modes:["night"],mood:"happy",html:()=>ce.tips.intro},{id:"cross",at:2,modes:["night"],when:()=>!g.crossed,html:()=>$s()?ce.tips.crossTc:ce.tips.crossKb},{id:"wisp",at:0,modes:["night"],mood:"curious",when:()=>Ce.enemies.some(n=>n.wisp&&n.spawn<=0),html:()=>ce.tips.wisp},...["moth","bloom","choir","bell"].map(n=>({id:n,at:0,modes:["night"],mood:"concerned",when:()=>Ce.enemies.some(e=>e.kind===n&&e.spawn<=0),html:()=>ce.tips[n]}))],ES=TS.map(n=>n.id),ap=null,AS=0;function RS(){for(let n of TS)if(!(g.notes.has(n.id)||n.modes&&!n.modes.includes(g.mode)||g.elapsed<n.at||n.when&&!n.when())){if(g.notes.add(n.id),g.botInput||g.botAim){n.then?.();continue}return ap=n,AS=performance.now(),g.state="tutorial",oM(n.html(),n.mood),!0}return!1}function Xo(){if(g.state!=="tutorial"||performance.now()-AS<Rd)return!1;g.state="playing",ul();let n=ap;return ap=null,n?.then?.(),!0}function CS(){ap=null}var Ii="pause",Wr=0,IS=!1,lp=!1,lx=()=>{},LS=()=>{},wu=new Map,PS=!1,wI=["pause","bag","howto","controls","settings","credits"];function Xr(n){return Math.round(NS(n)*100)}function NS(n){return Math.max(0,Math.min(1,Number(n)||0))}function cx(){return ce.menu.howto?.clips||[]}function ux(){if(!PS){PS=!0;for(let n of cx()){if(!n?.src||wu.has(n.src))continue;wu.set(n.src,"loading");let e=new Image;e.decoding="async",e.onload=()=>{wu.set(n.src,"ready"),lp&&Ii==="howto"&&Sl()},e.onerror=()=>{wu.set(n.src,"error"),lp&&Ii==="howto"&&Sl()},e.src=n.src}}}function TI(n){return wu.get(n)||"loading"}function EI(){let n=ce.menu,e=n.pause?.lead||"";return`
    <div class="menu-actions">
      ${e?`<p class="menu-lead">${e}</p>`:""}
      <button type="button" class="menu-btn kit-btn on" data-action="resume">${n.resume}</button>
      <button type="button" class="menu-btn ghost kit-btn" data-action="restart">${n.restart}</button>
      <p class="tiny menu-hint">${$s()?n.hintTc:n.hintKb}</p>
    </div>`}var ar=-1,DS=n=>`${kr()}/${C.items.cap} \xB7 ${ce.items[n].desc||""}`,hx=(n,e)=>`<span class="bag-n">${e+1}</span><span class="bag-txt">${ce.items[n].name}</span><span class="bag-r">${hn(ce.bag.reach,{m:+xg(n).toFixed(1)})}</span><b class="bag-c">x${ne.inv[n]}</b>`;function AI(){let n=ce.bag;ne.inv[Tt[ar]]>0||(ar=Tt.findIndex(i=>ne.inv[i]>0));let e=Tt.map((i,s)=>{let r=ne.inv[i],o=ce.items[i];return`<button type="button" class="kit-btn bag-row${s===ar?" on":""}" data-use="${i}"${r?"":" disabled"} data-desc="${o.desc||""}">
      ${hx(i,s)}</button>`}).join(""),t=Tt[ar]||Tt[0];return ne.preview=ar>=0?Tt[ar]:null,`<p class="bag-desc" id="pbagdesc">${DS(t)}</p><div class="res-actions bag-list">${e}</div><p class="tiny menu-hint">${$s()?n.hintTc:n.hintPause}</p>`}function ax(n){return ne.inv[n]>0?(ne.preview=null,lx(),vs(n),!0):!1}function OS(n){let e=/^Digit([1-5])$/.exec(n);if(e)return ax(Tt[+e[1]-1]);if(Ii!=="bag")return!1;let t=Tt.map((i,s)=>ne.inv[i]>0?s:-1).filter(i=>i>=0);if(!t.length)return!1;if(n==="ArrowUp"||n==="KeyW"||n==="ArrowDown"||n==="KeyS"){let i=t.indexOf(ar);return ar=t[(i+(n==="ArrowUp"||n==="KeyW"?-1:1)+t.length)%t.length],Sl(),!0}return n==="Enter"||n==="Space"?ax(Tt[ar]):!1}function RI(){let n=ce.menu.howto,e=cx();if(!e.length)return`<p class="menu-lead">${n.lead}</p>`;Wr=Math.max(0,Math.min(Wr,e.length-1));let t=e[Wr],i=$s()&&t.captionTc||t.caption,r=TI(t.src)!=="ready",o=ce.menu.slides||{prev:"Prev",next:"Next",loading:"Loading"};return`
    <div class="menu-slides" aria-label="${n.lead}">
      <figure class="menu-clip kit-tile">
        <div class="menu-clip-media">
          <div class="menu-clip-loading"${r?"":" hidden"}>${o.loading}</div>
          <img src="${t.src}" alt="" width="480" height="270" decoding="async" class="${r?"is-loading":""}" />
        </div>
        <figcaption>${i}</figcaption>
      </figure>
      <div class="menu-slide-nav">
        <button type="button" class="menu-slide-btn kit-tab" data-slide="-1"${Wr<=0?" disabled":""}>${o.prev}</button>
        <span class="menu-slide-meta">${Wr+1} / ${e.length}</span>
        <button type="button" class="menu-slide-btn kit-tab" data-slide="1"${Wr>=e.length-1?" disabled":""}>${o.next}</button>
      </div>
    </div>`}function CI(){return`<ul class="menu-controls">${($s()?ce.menu.controls.touch:ce.menu.controls.keyboard).map(e=>`
    <li><span class="menu-key">${e.keys}</span><span class="menu-act">${e.action}</span></li>`).join("")}</ul>`}function II(){let n=ve.getVolumes(),e=ce.menu.settings;return`
    <div class="menu-setting">
      <label for="vol-sfx">${e.sfx}</label>
      <div class="menu-slider">
        <input id="vol-sfx" type="range" min="0" max="100" step="5" value="${Xr(n.sfx)}" data-vol="sfx" style="--pct:${Xr(n.sfx)}%" />
        <span class="menu-vol" data-vol-label="sfx">${Xr(n.sfx)}</span>
      </div>
    </div>
    <div class="menu-setting">
      <label for="vol-music">${e.music}</label>
      <div class="menu-slider">
        <input id="vol-music" type="range" min="0" max="100" step="5" value="${Xr(n.music)}" data-vol="music" style="--pct:${Xr(n.music)}%" />
        <span class="menu-vol" data-vol-label="music">${Xr(n.music)}</span>
      </div>
    </div>
    <p class="tiny menu-mute">${e.muteHint}</p>`}function PI(){let n=ce.menu.credits||{lead:"Credits",items:[]},e=(n.items||[]).map(t=>`
    <div class="menu-credit">
      <h3>${t.title}</h3>
      <p>${t.body}</p>
    </div>`).join("");return`
    <p class="menu-lead">${n.lead}</p>
    ${e||'<p class="menu-credit">Thanks for playing.</p>'}`}function LI(){return Ii==="bag"?AI():Ii==="howto"?RI():Ii==="controls"?CI():Ii==="settings"?II():Ii==="credits"?PI():EI()}function NI(){let n=ce.menu;return`
    <div class="menu-panel kit-panel" role="dialog" aria-modal="true" aria-label="${n.title}">
      <div class="menu-head kit-head"><span class="kit-divider"></span><h2>${n.title}</h2><span class="kit-divider"></span></div>
      <div class="menu-tabs" role="tablist">
        ${wI.map(e=>`<button type="button" class="menu-tab kit-tab${Ii===e?" on":""}" data-tab="${e}" role="tab" aria-selected="${Ii===e}">${n.tabs[e]}</button>`).join("")}
      </div>
      <div class="menu-pane" role="tabpanel">${LI()}</div>
    </div>`}function Sl(){pn(NI(),{interactive:!0})}function US({resume:n,restart:e}){lx=n,LS=e,Ii="pause",lp=!0,ux(),Sl(),DI()}function FS(){lp=!1,ne.preview=null,pn(null)}function DI(){if(IS)return;IS=!0;let n=document.getElementById("overlay");n.addEventListener("click",e=>{let t=e.target.closest("[data-tab]");if(t){Ii=t.getAttribute("data-tab"),Sl();return}let i=e.target.closest("[data-slide]");if(i){let a=Number(i.getAttribute("data-slide"))||0,l=Math.max(0,cx().length-1);Wr=Math.max(0,Math.min(l,Wr+a)),Sl();return}let s=e.target.closest("[data-use]");if(s){ax(s.getAttribute("data-use"));return}let r=e.target.closest("[data-action]");if(!r)return;let o=r.getAttribute("data-action");o==="resume"&&lx(),o==="restart"&&LS()}),n.addEventListener("mouseover",e=>{let t=e.target.closest("[data-use]"),i=document.getElementById("pbagdesc"),s=t?.getAttribute("data-use");s&&i&&(i.textContent=DS(s)),s&&ne.inv[s]>0&&(ne.preview=s)}),n.addEventListener("input",e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||!t.dataset.vol)return;let i=NS(Number(t.value)/100);t.dataset.vol==="sfx"&&ve.setSfxVolume(i),t.dataset.vol==="music"&&ve.setMusicVolume(i),t.style.setProperty("--pct",`${Xr(i)}%`);let s=n.querySelector(`[data-vol-label="${t.dataset.vol}"]`);s&&(s.textContent=String(Xr(i)))}),n.addEventListener("touchstart",e=>{e.target.closest(".menu-panel")&&e.stopPropagation()},{capture:!0})}var Fn=new ie,Ht=new ie,OI=new ie;qn.walk=(n,e,t)=>bl()?$c(n,e,t).pos:(e.x=tt.clamp(e.x,-C.arena.x+C.arena.enemyPad,C.arena.x-C.arena.enemyPad),e.y=tt.clamp(e.y,-C.arena.z+C.arena.enemyPad,C.arena.z-C.arena.enemyPad),e);qn.popup=If;qn.toast=cl;function BS(n,e){for(let t of[...Ce.enemies])t.realm===g.realm&&!g.dashHit.has(t)&&cp(t.pos,n,e)<C.dash.hitRadius&&(g.dashHit.add(t),t.shield>0?FI(t):GS(t));if(F.boss&&F.boss.hp>0&&cp(F.boss.pos,n,e)<C.campaign.bossRadius&&Kf(),F.boss)for(let t of F.boss.decoys)!t.hit&&cp(t.pos,n,e)<C.campaign.bossRadius&&Zf(t)}function UI(n,e,t){let i=n.map(([l,c])=>l.distanceTo(c)),s=i.reduce((l,c)=>l+c,0)||1,r=0,o=e*s,a=t*s;for(let l=0;l<n.length;l++){let c=i[l],u=Math.max(o,r),h=Math.min(a,r+c);if(h>u+1e-6){let[d,f]=n[l],x=c<1e-6?1:c;BS(d.clone().lerp(f,(u-r)/x),d.clone().lerp(f,(h-r)/x))}r+=c}}var dx=null,zS=n=>{dx=n};function ws(n){if((n?.mode==="night"||n?.mode==="endless")&&(g.mode=n.mode),Ce.enemies.forEach(e=>Ge.remove(e.node)),Ce.projectiles.forEach(e=>Ge.remove(e.node)),Ce.enemies=[],Ce.projectiles=[],vb(),Vv(),Pr.tick=0,gf(),g.best=Hr(g.mode),g.seed=jd(dx??void 0),dx=null,g.dashId=0,Fb(g.seed),$b(g.seed),Object.assign(g,{state:"playing",realm:0,hp:C.player.maxHp,score:0,combo:0,comboTimer:0,timeLeft:C.run.totalTime,elapsed:0,dashCd:0,dashRemaining:0,invuln:0,spawnClock:C.run.startSpawnClock,hitStop:0,banished:0,maxCombo:0,crossed:!1}),g.pos.set(...C.player.startPos),g.facing.set(0,-1),g.dashHit.clear(),g.notes=new Set,CS(),Ue("run_started",{seed:g.seed,mode:g.mode}),ve.start(),ve.music(!0),ve.theme(!1),g.mode==="night")iS(n?.level>0?n.level:0);else{sS(),Kb();for(let e=0;e<C.run.startGhosts;e++)Yt({wisp:!1,realm:1});Ss("overtime")}pn(null),ul(),bs()}function qr(){return g.mode==="night"&&F.on&&ve.music(!0),g.mode==="night"&&F.on&&_u()?(ul(),pn(null),!0):(ws(),!1)}var kS=()=>{Ss("ending",()=>Tu(!0))};function Tu(n){g.state=n?"won":"lost",ul();let e=Hr(g.mode);g.best=Math.max(e,g.score),Ue("run_finished",{won:n,score:g.score,banished:g.banished,maxCombo:g.maxCombo}),np(g.mode,g.best),ve.music(!1),n?ve.win():ve.lose(),yS({won:n,newBest:g.score>e&&g.score>0,flavor:n?ce.win.flavor:hn(ce.lose.flavor,{time:wg()}),again:()=>{n?ws():qr()},modes:()=>Vr()})}function Eu(){g.state==="playing"&&(g.state="paused",Ue("paused"),US({resume:up,restart:qr}))}function up(){g.state==="paused"&&(g.state="playing",Ue("resumed"),FS())}function HS(){g.state==="paused"?up():Eu()}function Au(){if(g.dashCd>0||g.dashRemaining>0)return;(g.touchCross||g.botAim)&&kI();let n=g.realm,e=1-n;if(hS()){let s=gb(g.pos,e);if(!s)return;g.pos.copy(s)}g.realm=e,g.crossed=!0,g.dashCd=C.dash.cooldown*eS(),g.dashRemaining=C.dash.duration,g.dashStart.copy(g.pos);let t=C.dash.distance*sx(),i=0;if(bl()){let s=pf(g.pos,g.facing,t,g.realm);g.dashEnd.copy(s.pos),g.dashSegs=s.segs,i=s.adjusted?C.dash.landGrace:0}else g.dashEnd.copy(g.pos).addScaledVector(g.facing,t),g.dashEnd.x=tt.clamp(g.dashEnd.x,-C.arena.x+C.arena.playerPad,C.arena.x-C.arena.playerPad),g.dashEnd.y=tt.clamp(g.dashEnd.y,-C.arena.z+C.arena.playerPad,C.arena.z-C.arena.playerPad),g.dashSegs=null;F.boss&&(F.boss.hitThisDash=!1),g.dashHit.clear(),g.dashU=0,g.dashId++,g.invuln=Math.max(g.invuln,C.dash.duration+C.dash.invulnPad+i),Ue("realm_changed",{from:n,to:g.realm}),Ue("dash_started",{dashId:g.dashId,from:[g.dashStart.x,g.dashStart.y],to:[g.dashEnd.x,g.dashEnd.y],realm:g.realm}),g.flash=.35,g.ripple=0,ve.cross(g.realm),qt(g.pos.x,.6,g.pos.y,{n:16,color:g.realm?Ae.lavender:Ae.amber,speed:3,up:1.5,life:.5})}function FI(n){n.shield-=1,g.score+=C.spirits.choir.shieldPoints,g.hitStop=C.hitStop.duration*.6,g.shake=Math.max(g.shake,.14),qt(n.pos.x,.9,n.pos.y,{n:22,color:15260864,speed:4.5,up:3,life:.7,size:2,grav:4}),If(n.pos,`+${C.spirits.choir.shieldPoints}`,!1),n.rig?.shatter?.(),Ue("enemy_shield_broken",{id:n.id,realm:n.realm,dashId:g.dashId}),ve.crack()}function GS(n){if(n.dead)return;g.combo+=1,g.comboTimer=C.combo.window,g.maxCombo=Math.max(g.maxCombo,g.combo);let e=C.combo.baseScore*g.combo;g.score+=e,g.banished++,g.dashCd=Math.max(C.dash.cooldownFloor,g.dashCd-C.dash.refundPerKill),g.hitStop=C.hitStop.duration,g.shake=Math.max(g.shake,.18);let t=n.realm?Ae.lavender:Ae.parchment;qt(n.pos.x,.8,n.pos.y,{n:26,color:t,speed:4,up:3,life:.8,size:3}),qt(n.pos.x,.8,n.pos.y,{n:10,color:16777215,speed:2,up:4,life:.5,size:2,grav:2}),If(n.pos,`+${e}${g.combo>1?` <i>x${g.combo}</i>`:""}`,g.combo>1),Ue("enemy_banished",{id:n.id,wisp:n.wisp,realm:n.realm,combo:g.combo,points:e,dashId:g.dashId}),Qf(n),Sf(n,{souls:F.level?.kind==="souls"}),ve.banish(g.combo);try{navigator.vibrate&&navigator.vibrate(15)}catch{}ci(n)}du.kill=n=>{n.shield=0,GS(n)};function wl(n){if(!(n.kind!=="boss"&&Vb(g.pos))&&!Ub()){g.hp-=1,g.combo=0,g.invuln=C.player.hitInvuln,g.hurt=1,g.shake=.45,qt(g.pos.x,.8,g.pos.y,{n:18,color:Ae.pink,speed:3.5,up:2.5,life:.6}),Ue("player_damaged",{hp:g.hp,source:n}),ep(),ve.hit();try{navigator.vibrate&&navigator.vibrate(80)}catch{}g.hp<=0&&Tu(!1)}}var cp=(n,e,t)=>{let i=t.clone().sub(e),s=i.lengthSq();if(s<.001)return n.distanceTo(e);let r=tt.clamp(n.clone().sub(e).dot(i)/s,0,1);return n.distanceTo(e.clone().addScaledVector(i,r))};function kI(){let n=null,e=1/0;for(let t of Ce.enemies){if(t.realm===g.realm||t.spawn>0)continue;let i=t.pos.clone().sub(g.pos),s=i.length();if(s<.5||s>C.dash.distance+C.dash.aimRangePad)continue;let r=Math.acos(tt.clamp(i.dot(g.facing)/s,-1,1));if(r>C.dash.aimCone)continue;let o=r*3+s*.2;o<e&&(e=o,n=i.divideScalar(s))}n&&g.facing.copy(n)}function VS(n){if(g.elapsed+=n,g.timeLeft=Math.max(0,g.timeLeft-n),g.spawnClock-=n,g.dashCd=Math.max(0,g.dashCd-n),g.invuln=Math.max(0,g.invuln-n),g.mode==="night"&&Ab()||(g.comboTimer-=n,g.comboTimer<=0&&(g.combo=0)),g.mode==="night"){let i=ct.phase;if(Eb(n)==="complete"&&fS()==="win"){kS();return}i==="active"&&ct.phase==="intermission"?cl(ce.rounds.clear,2):i==="intermission"&&ct.phase==="active"&&cl(hn(ce.rounds.start,{n:ct.round+1}),2)}else{g.spawnClock<=0&&Ce.enemies.length<C.pacing.cap(g.elapsed)&&(g.elapsed>C.pacing.groupAfter&&mt.chance(C.pacing.groupChance)?bb():Yt(),g.spawnClock=C.pacing.interval(g.elapsed)),g.elapsed>150&&!g.notes.has("final")&&(g.notes.add("final"),cl(ce.toasts.midnight,3));let i=Jb(n);i&&cl(i,2.5)}if(RS())return;if(g.dashRemaining>0){g.dashRemaining=Math.max(0,g.dashRemaining-n);let i=1-g.dashRemaining/C.dash.duration,s=1-Math.pow(1-i,2);g.dashSegs?(UI(g.dashSegs,g.dashU||0,s),g.dashU=s,g.pos.copy(mb(g.dashSegs,s))):(g.pos.copy(g.dashStart).lerp(g.dashEnd,s),BS(g.dashStart,g.pos)),qt(g.pos.x,.5+wt()*.6,g.pos.y,{n:4,color:g.realm?Ae.lavender:Ae.amber,speed:.6,up:.3,life:.35,grav:0}),g.moving=1}else{let i=0,s=0;(oi.has("KeyD")||oi.has("ArrowRight"))&&(i+=1),(oi.has("KeyA")||oi.has("ArrowLeft"))&&(i-=1),(oi.has("KeyS")||oi.has("ArrowDown"))&&(s+=1),(oi.has("KeyW")||oi.has("ArrowUp"))&&(s-=1),Jn.active&&(i=Jn.x*Jn.mag,s=Jn.y*Jn.mag),g.botInput&&(i=g.botInput.x,s=g.botInput.y);let r=Math.hypot(i,s);if(r>.01){g.facing.set(i/r,s/r);let o=(C.player.speed+jf())*Math.min(1,Math.max(r,C.player.minStickMag))*n;bl()?g.pos.copy($c(g.pos,Fn.copy(g.pos).addScaledVector(g.facing,o),g.realm).pos):g.pos.addScaledVector(g.facing,o),g.moving=Math.min(1,g.moving+n*8),g.step+=n*12,wt()<n*10&&qt(g.pos.x,.05,g.pos.y,{n:1,color:6969966,speed:.4,up:.6,life:.4,grav:-3})}else g.moving=Math.max(0,g.moving-n*8)}bl()||(g.pos.x=tt.clamp(g.pos.x,-C.arena.x+C.arena.playerPad,C.arena.x-C.arena.playerPad),g.pos.y=tt.clamp(g.pos.y,-C.arena.z+C.arena.playerPad,C.arena.z-C.arena.playerPad));let e=g.dashCd<=0&&g.dashRemaining<=0;Fn.copy(g.pos).addScaledVector(g.facing,C.dash.distance*sx()),Fn.x=tt.clamp(Fn.x,-C.arena.x+C.arena.playerPad,C.arena.x-C.arena.playerPad),Fn.y=tt.clamp(Fn.y,-C.arena.z+C.arena.playerPad,C.arena.z-C.arena.playerPad);for(let i of Ce.enemies)i.targeted=e&&i.realm!==g.realm&&i.spawn<=0&&cp(i.pos,g.pos,Fn)<C.dash.hitRadius;for(let i of[...Ce.enemies]){if(i.bob+=n*2.5,i.spawn>0){i.spawn-=n;continue}if(ne.freeze>0)continue;if(i.pulse){let c=i.pulse,u=C.spirits.bell;c.r+=u.waveSpeed*n;let h=Math.hypot(g.pos.x-c.x,g.pos.y-c.z);if(!c.hit&&i.realm===g.realm&&Math.abs(h-c.r)<u.band&&g.invuln<=0&&g.dashRemaining<=0&&(c.hit=!0,wl({kind:"bell",id:i.id}),g.state!=="playing"))return;c.r>=u.waveMax&&(i.pulse=null)}if(i.ward){let c=yg(i);if(c){Fn.copy(c.pos).sub(i.pos);let u=Fn.length();u>C.items.lure.contact?i.pos.addScaledVector(Fn.multiplyScalar(1/(u||1)),i.wardSpeed*n):jc(c,C.items.lure.dps*n),i.atk=C.campaign.wardWindup}else Jf(i,n);if(i.realm===g.realm&&i.pos.distanceTo(g.pos)<C.enemy.contactRadius&&g.invuln<=0&&g.dashRemaining<=0&&(wl({kind:"contact",id:i.id}),g.state!=="playing"))return;continue}if(i.stun>0){i.stun-=n;continue}let s=OI.copy(i.pos),r=yg(i);Fn.copy(r?r.pos:g.pos).sub(i.pos);let o=Fn.length();o>.01?Ht.copy(Fn).multiplyScalar(1/o):Ht.set(0,0);let a=r?i.pos.distanceTo(g.pos):o;if(i.realm!==g.realm){i.pos.addScaledVector(Ht,C.enemy.inactiveDrift*n),r&&o<C.items.lure.contact&&jc(r,C.items.lure.dps*n);continue}let l=C.spirits;if(i.wisp)o<C.enemy.wispKeepMin?i.pos.addScaledVector(Ht,-C.enemy.wispSpeed*n):o>C.enemy.wispKeepMax&&i.pos.addScaledVector(Ht,C.enemy.wispSpeed*n),i.shoot-=n,i.charge=i.shoot<C.enemy.wispChargeWindow?1-i.shoot/C.enemy.wispChargeWindow:0,i.shoot<=0&&(Kc(i.pos,Ht,i.realm),i.shoot=C.enemy.wispShootInterval);else if(i.kind==="moth")i.zig+=n*l.moth.zigFreq,i.pos.addScaledVector(Ht,l.moth.speed*n),i.pos.x+=-Ht.y*Math.cos(i.zig)*l.moth.zig*n*2,i.pos.y+=Ht.x*Math.cos(i.zig)*l.moth.zig*n*2;else if(i.kind==="bell")o<l.bell.keepMin?i.pos.addScaledVector(Ht,-l.bell.speed*n):o>l.bell.keepMax&&i.pos.addScaledVector(Ht,l.bell.speed*n),i.pulse||(i.shoot-=n,i.charge=i.shoot<l.bell.windup?1-i.shoot/l.bell.windup:0,i.shoot<=0&&(i.pulse={x:i.pos.x,z:i.pos.y,r:.3,hit:!1},i.shoot=l.bell.interval,i.charge=0,Ue("bell_toll",{id:i.id,realm:i.realm}),ve.toll()));else if(i.kind==="bloom"){if(i.pos.addScaledVector(Ht,l.bloom.creep*n),i.shoot-=n,i.charge=i.shoot<l.bloom.windup?1-i.shoot/l.bloom.windup:0,i.shoot<=0){let c=Math.atan2(Ht.y,Ht.x);for(let u=0;u<l.bloom.shots;u++){let h=c+(u-(l.bloom.shots-1)/2)*l.bloom.spread;Kc(i.pos,new ie(Math.cos(h),Math.sin(h)),i.realm,Ae.pink)}i.shoot=l.bloom.interval}}else i.kind==="choir"?i.pos.addScaledVector(Ht,l.choir.speed*n):i.pos.addScaledVector(Ht,(C.enemy.wandererSpeed+g.elapsed*C.enemy.wandererSpeedPerSec)*n);if(bl()){let c=C.enemy.detour,u=i.pos.distanceTo(s);if(i.detourT>0){i.detourT-=n;let h=c.angle*i.detourSide;i.pos.set(s.x+(Ht.x*Math.cos(h)-Ht.y*Math.sin(h))*u,s.y+(Ht.x*Math.sin(h)+Ht.y*Math.cos(h))*u)}if(i.pos.copy($c(s,i.pos,i.realm).pos),u>1e-4&&o>C.enemy.contactRadius+1)if(i.pos.distanceTo(s)<u*c.pinned){i.stuck=(i.stuck||0)+n;let h=(Math.sin(i.id*12.9898)*43758.5453%1+1)%1;!(i.detourT>0)&&i.stuck>c.minDelay+Math.pow(h,1.5)*c.spread&&(i.detourT=c.time*(.7+h*.6),i.detourSide=h<.5?1:-1,i.stuck=0)}else i.stuck=Math.max(0,(i.stuck||0)-n*2)}else i.pos.x=tt.clamp(i.pos.x,-C.arena.x+C.arena.enemyPad,C.arena.x-C.arena.enemyPad),i.pos.y=tt.clamp(i.pos.y,-C.arena.z+C.arena.enemyPad,C.arena.z-C.arena.enemyPad);if(r&&o<C.items.lure.contact&&jc(r,C.items.lure.dps*n),a<C.enemy.contactRadius&&g.invuln<=0&&g.dashRemaining<=0){if(wl({kind:"contact",id:i.id}),r){Ht.copy(g.pos).sub(i.pos);let c=Ht.length();c>.01&&Ht.multiplyScalar(1/c)}if(i.pos.addScaledVector(Ht,-C.enemy.contactKnockback),g.state!=="playing")return}}for(let i=0;i<Ce.enemies.length;i++)for(let s=i+1;s<Ce.enemies.length;s++){let r=Ce.enemies[i],o=Ce.enemies[s],a=r.pos.distanceTo(o.pos);a<C.enemy.separation&&a>.001&&(Fn.copy(o.pos).sub(r.pos).multiplyScalar((C.enemy.separation-a)/a*.5),r.pos.sub(Fn),o.pos.add(Fn))}for(let i of[...Ce.projectiles])if(!(ne.freeze>0&&i.realm===g.realm)){if(i.pos.addScaledVector(i.dir,C.projectile.speed*n),i.life-=n,xb(i.pos,i.realm)&&(i.life=0),wt()<n*30&&i.realm===g.realm&&qt(i.pos.x,.7,i.pos.y,{n:1,color:Ae.violet,speed:.2,up:.2,life:.3,grav:0}),i.life>0){for(let s of ne.lures)if(s.realm===i.realm&&s.hp>0&&i.pos.distanceTo(s.pos)<.55){jc(s,1),i.life=0;break}}if(i.life>0&&i.realm===g.realm&&i.pos.distanceTo(g.pos)<C.projectile.hitRadius&&g.invuln<=0&&(wl({kind:"projectile"}),i.life=0,g.state!=="playing"))return;(Math.abs(i.pos.x)>C.arena.x+1||Math.abs(i.pos.y)>C.arena.z+1)&&(i.life=0),i.life<=0&&(Ge.remove(i.node),Ce.projectiles=Ce.projectiles.filter(s=>s!==i))}if(F.boss&&F.boss.hp>0&&g.realm===F.boss.realm&&F.boss.mode!=="run"&&!_l(F.boss)&&g.pos.distanceTo(F.boss.pos)<C.campaign.bossRadius&&g.invuln<=0&&g.dashRemaining<=0&&(wl({kind:"boss"}),g.state!=="playing"))return;Wb(n);let t=dS(n);if(t==="hurt"){if(wl({kind:"boss"}),g.state!=="playing")return}else if(t==="win"){kS();return}else if(t==="lose"){Tu(!1);return}}var BI={moth:1.3,bell:1.15,bloom:1.35,choir:1.2},zI={moth:Ae.amber,bell:Ae.blue,bloom:Ae.pink,choir:Ae.parchment},hp=new L,WS=new ue;function XS(n,e){g.realmVis+=(g.realm-g.realmVis)*Math.min(1,n*7);let t=g.realmVis;Hi.uniforms.realm.value=t,Hi.uniforms.time.value=e,g.flash=Math.max(0,g.flash-n*2.2),Hi.uniforms.flash.value=g.flash,g.hurt=Math.max(0,g.hurt-n*2.5),Hi.uniforms.hurt.value=g.hurt,g.ripple>=0?(g.ripple+=n*1.8,g.ripple>1&&(g.ripple=-1),hp.set(g.pos.x,.8,g.pos.y).project(yn),Hi.uniforms.ripple.value.set(hp.x*.5+.5,hp.y*.5+.5,g.ripple)):Hi.uniforms.ripple.value.z=-1,Cd.color.setHex($a.hemi).lerp(WS.setHex(9410047),t),Cd.intensity=$a.hemiI+t*.25,zi.color.setHex($a.moon),zi.intensity=$a.moonI+t*.6;let i=.92+Math.sin(e*13)*.04+Math.sin(e*7.3)*.04;for(let h of Ar.lamps)h.intensity=(h.distance>6?14:8)*(1-t*.6)*i;Ar.chapel.intensity=18*(1-t*.5)*i,Kt.lanternLight.color.setHex(Ae.amber).lerp(WS.setHex(Ae.lavender),t),Kt.lanternLight.intensity=10*i*(g.dashRemaining>0?2:1),Kt.player.position.set(g.pos.x,0,g.pos.y);let r=Math.atan2(g.facing.x,g.facing.y)-Kt.body.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r)),Kt.body.rotation.y+=r*Math.min(1,n*18);let o=g.dashRemaining>0,a=Math.abs(Math.sin(g.step))*.12*g.moving;Kt.body.position.y=a+Math.sin(e*2)*.02;let l=o?1.25:1+Math.sin(g.step*2)*.04*g.moving;Kt.body.scale.set(ka/Math.sqrt(l),ka*(o?.85:1),ka*l),Kt.body.rotation.x=o?.35:.12*g.moving,Kt.lantern.rotation.x=-Math.sin(g.step)*.4*g.moving-(o?.6:0),Kt.player.visible=g.invuln<=0||o||Math.floor(e*12)%2===0,Kt.outline.uniforms.color.value.setHex(t>.5?14207231:1183258),Kt.shadow.position.set(g.pos.x,.03,g.pos.y);let c=g.dashCd<=0&&!o&&g.state==="playing";if(Kt.dashGuide.visible=c,c){let h=g.pos.clone().addScaledVector(g.facing,Fa);h.x=tt.clamp(h.x,-ki+.6,ki-.6),h.y=tt.clamp(h.y,-Bi+.6,Bi-.6);let d=Kt.dashGuide.children;for(let x=0;x<d.length-1;x++){let v=(x+1+e*3%1)/d.length;d[x].position.set(g.pos.x+(h.x-g.pos.x)*v,.05,g.pos.y+(h.y-g.pos.y)*v)}let f=d[d.length-1];f.position.set(h.x,.05,h.y),f.rotation.z=e*2,Kt.dashGuideMat.color.setHex(g.realm?Ae.amber:Ae.lavender),Kt.dashGuideMat.opacity=.55+Math.sin(e*8)*.2}Xb(n,e);for(let h of Ce.enemies){let d=h.realm===g.realm,f=h.spawn>0?1-h.spawn/.8:1;if(h.node.position.set(h.pos.x,0,h.pos.y),h.rig){h.rig.tick(e),h.body.position.y=.05;let p=Xm*f*(BI[h.kind]||1)*(1+h.charge*.18+(h.charge>.6?Math.sin(e*40)*.03:0));h.body.scale.setScalar(p)}else{h.body.position.y=.15+Math.sin(h.bob)*.12;let p=Xm*f*(h.wisp?1+Math.sin(e*9+h.bob)*.06+h.charge*.25:1);h.body.scale.set(p,p*(h.wisp?1:1+Math.sin(h.bob*2)*.04),p)}let v=Math.atan2(g.pos.x-h.pos.x,g.pos.y-h.pos.y)-h.body.rotation.y;v=Math.atan2(Math.sin(v),Math.cos(v)),h.body.rotation.y+=v*Math.min(1,n*5),h.body.rotation.z=Math.sin(h.bob*.7)*.08;let m=d?1:h.targeted?.8:.5;for(let{m:p,base:y,em:w}of h.mats)h.wisp||h.rig?(p.color.copy(y),d||p.color.lerp(lg[h.realm],.3).multiplyScalar(.7),p.emissive.copy(w).multiplyScalar(d?1+h.charge:.45)):(p.color.copy(y).multiply(lg[h.realm]),d||p.color.multiplyScalar(.7)),p.opacity=m*f,p.depthWrite=d;h.outline.uniforms.color.value.setHex(h.targeted?Math.floor(e*10)%2?16777215:Ae.amber:d?1183258:2760768),h.outline.uniforms.opacity.value=(d||h.targeted?1:.55)*f,h.outline.uniforms.thick.value=h.targeted?.08:.045,h.ring.material.opacity=(d?.9:.35)*f,h.ring.scale.setScalar(h.targeted?1.15+Math.sin(e*12)*.1:1),h.rig&&d&&wt()<n*6&&qt(h.pos.x,.9+wt()*.5,h.pos.y,{n:1,color:zI[h.kind],speed:.3,up:1,life:.5,grav:1}),h.wisp&&d&&wt()<n*14&&qt(h.pos.x,1.2+wt()*.4,h.pos.y,{n:1,color:wt()<.5?Ae.blue:Ae.violet,speed:.3,up:1.2,life:.5,grav:1})}for(let h of Ce.projectiles)h.node.position.set(h.pos.x,0,h.pos.y),h.node.visible=h.realm===g.realm,h.node.children[0].rotation.y+=n*8;if(wt()<n*6){let h=(wt()-.5)*24,d=(wt()-.5)*18;qt(h,.3,d,{n:1,color:t>.5?Ae.lavender:Ae.amber,speed:.15,up:.25,life:2.5,grav:.05,size:1})}ub(n),g.shake=Math.max(0,g.shake-n*1.8);let u=g.shake*g.shake*.6;yn.position.copy($m).add(hp.set((wt()-.5)*u,(wt()-.5)*u,0))}var Ts=0,qS=n=>ce.items[n].desc;function fx(){let n=ce.bag,e=Tt.map((t,i)=>{let s=ne.inv[t],r=ce.items[t];return`<button type="button" class="kit-btn bag-row${i===Ts?" on":""}" data-item="${t}"${s?"":" disabled"}>
      ${hx(t,i)}</button>`}).join("");pn(`
    <div class="kit-panel res-panel compact bag-panel" role="dialog" aria-label="${n.title}">
      <div class="kit-head"><span class="kit-divider"></span><h2>${n.title} ${kr()}/${C.items.cap}</h2><span class="kit-divider"></span></div>
      <p class="bag-desc" id="bagdesc">${qS(Tt[Ts])}</p>
      <div class="res-actions bag-list">${e}<button type="button" class="kit-btn ghost bag-close" data-bag-close>${n.close}</button></div>
      <p class="tiny menu-hint">${$s()?n.hintTc:n.hint}</p>
    </div>`,{interactive:!0,cls:"results"}),ne.preview=ne.inv[Tt[Ts]]>0?Tt[Ts]:null,document.querySelectorAll("[data-item]").forEach(t=>{t.addEventListener("click",()=>px(t.dataset.item)),t.addEventListener("mouseenter",()=>{let i=document.getElementById("bagdesc");i&&(i.textContent=qS(t.dataset.item)),ne.inv[t.dataset.item]>0&&(ne.preview=t.dataset.item)})}),document.querySelector("[data-bag-close]")?.addEventListener("click",Ru)}function Tl(){return g.state!=="playing"?!1:(g.state="bag",Ts=Math.max(0,Tt.findIndex(n=>ne.inv[n]>0)),fx(),Ue("bag_opened",{}),!0)}function Ru(){return g.state!=="bag"?!1:(g.state="playing",pn(null),ne.preview=null,!0)}function px(n){ne.inv[n]>0&&(Ru(),vs(n))}function YS(n){if(n==="Escape"||n==="KeyI"||n==="Tab"||n==="KeyP")return Ru();if(n==="ArrowUp"||n==="KeyW"){Ts=(Ts+Tt.length-1)%Tt.length,fx();return}if(n==="ArrowDown"||n==="KeyS"){Ts=(Ts+1)%Tt.length,fx();return}if(n==="Enter"||n==="Space")return px(Tt[Ts]);let e=/^Digit([1-5])$/.exec(n);e&&px(Tt[+e[1]-1])}window.addEventListener("keydown",n=>{if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="Tab"&&(g.state==="playing"||g.state==="bag")&&n.preventDefault(),!n.repeat){if(ve.unlock(),n.code==="KeyM"){ve.toggleMute();return}if(!/^(Shift|Control|Alt|Meta)/.test(n.code)){if(g.state==="tutorial"){Xo();return}if(g.state==="cutscene"){bM();return}if(g.state==="story"){LM(n.code);return}if(oi.add(n.code),g.state==="relic"){cS(n.code);return}if(g.state==="playing"){n.code==="Space"&&Au(),n.code==="KeyR"&&qr(),(n.code==="KeyP"||n.code==="Escape")&&Eu(),(n.code==="KeyI"||n.code==="Tab")&&Tl();let e=/^Digit([1-5])$/.exec(n.code);e&&vs(Tt[+e[1]-1])}else if(g.state==="bag")YS(n.code);else if(g.state==="paused"){if(OS(n.code))return;(n.code==="KeyP"||n.code==="Escape"||n.code==="Enter")&&up(),n.code==="KeyR"&&qr()}else g.state==="select"?wS(n.code):g.state==="title"?(n.code==="Enter"||n.code==="Space")&&Vr():(g.state==="won"||g.state==="lost")&&Rf()>.6&&bS(n.code)}}});window.addEventListener("keyup",n=>oi.delete(n.code));window.addEventListener("blur",()=>{oi.clear(),g.botInput||Eu()});document.addEventListener("visibilitychange",()=>{document.hidden&&!g.botInput&&Eu()});var Es=document.getElementById("stick"),El=document.getElementById("tapfx"),Cu=null,qo=null,HI=230,GI=16,VI=320,WI=80,Iu=new Map,Al=null,$S=new dc,KS=new ie,XI=new ni(new L(0,1,0),-.7),mx=new L;function qI(n,e){let t=_o.getBoundingClientRect();return KS.set((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),$S.setFromCamera(KS,yn),$S.ray.intersectPlane(XI,mx)?new ie(mx.x,mx.z):null}function YI(n,e){let t=qI(n,e),i=!1;if(t){let s=null,r=2.2;for(let o of Ce.enemies){if(o.realm===g.realm||o.spawn>0)continue;let a=o.pos.distanceTo(t);a<r&&o.pos.distanceTo(g.pos)<Fa+2.5&&(r=a,s=o)}if(s){let o=s.pos.clone().sub(g.pos);o.lengthSq()>.01&&(g.facing.copy(o.normalize()),i=!0)}}g.touchCross=!i,Au(),g.touchCross=!1,Ee.cross.classList.remove("press"),Ee.cross.offsetWidth,Ee.cross.classList.add("press"),El.style.left=n+"px",El.style.top=e+"px",El.classList.remove("go"),El.offsetWidth,El.classList.add("go"),El.classList.toggle("spirit",g.realm===1)}function $I(n){if(ve.unlock(),document.body.classList.contains("touch")||document.body.classList.add("touch"),n.target.closest&&n.target.closest("#pausebtn")||g.state==="select"||g.state==="relic"||g.state==="bag"||(g.state==="won"||g.state==="lost")&&n.target.closest&&n.target.closest("[data-res]"))return;if(n.preventDefault(),g.state==="tutorial"){Xo();return}if(g.state==="cutscene"){Gf();return}if(g.state==="story"){(n.target.closest&&n.target.closest(".st-skip")?gl:ml)();return}if(g.state==="paused")return n.target.closest&&n.target.closest("#overlay.interactive, .menu-panel, #pausebtn"),void 0;if(g.state==="title"){Rf()>.3&&Vr();return}if(g.state!=="playing"){Rf()>.6&&(g.state==="lost"?qr:ws)();return}let e=performance.now();for(let t of n.changedTouches){if(Al&&e-Al.t<VI&&Math.hypot(t.clientX-Al.x,t.clientY-Al.y)<WI){Al=null,Iu.set(t.identifier,{t:e,x:t.clientX,y:t.clientY,moved:!0,consumed:!0}),YI(t.clientX,t.clientY);continue}Iu.set(t.identifier,{t:e,x:t.clientX,y:t.clientY,moved:!1}),Cu===null&&(Cu=t.identifier,qo=[t.clientX,t.clientY],Es.style.left=t.clientX+"px",Es.style.top=t.clientY+"px",Es.style.setProperty("--dx","0px"),Es.style.setProperty("--dy","0px"))}}function KI(n){n.preventDefault();for(let e of n.changedTouches){let t=Iu.get(e.identifier);if(t&&!t.moved&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>GI&&(t.moved=!0),e.identifier!==Cu)continue;let i=e.clientX-qo[0],s=e.clientY-qo[1],r=Math.hypot(i,s),o=44;r>8&&Es.classList.add("on"),r>o*1.6&&(qo[0]=e.clientX-i/r*o*1.6,qo[1]=e.clientY-s/r*o*1.6,Es.style.left=qo[0]+"px",Es.style.top=qo[1]+"px"),Jn.active=r>8,Jn.x=i/Math.max(r,1),Jn.y=s/Math.max(r,1),Jn.mag=Math.min(1,r/o),Es.style.setProperty("--dx",Math.min(r,o)*Jn.x+"px"),Es.style.setProperty("--dy",Math.min(r,o)*Jn.y+"px")}}function ZS(n){let e=performance.now();for(let t of n.changedTouches){let i=Iu.get(t.identifier);Iu.delete(t.identifier),i&&!i.moved&&!i.consumed&&e-i.t<HI&&(Al={t:e,x:t.clientX,y:t.clientY}),t.identifier===Cu&&(Cu=null,Jn.active=!1,Es.classList.remove("on"))}}window.addEventListener("touchstart",$I,{passive:!1});window.addEventListener("touchmove",KI,{passive:!1});window.addEventListener("touchend",ZS);window.addEventListener("touchcancel",ZS);function JS(n){n.preventDefault(),n.stopPropagation(),ve.unlock(),document.body.classList.contains("touch")||document.body.classList.add("touch"),g.state==="tutorial"?Xo():HS()}Ee.pause.addEventListener("click",JS);Ee.pause.addEventListener("touchend",JS,{passive:!1});function jS({stepManual:n,stepSim:e,frameStats:t}){window.__GS={S:g,scene:Ge,director:ct,overtime:Nt,campaign:F,loot:ne,TUNING:C,get enemies(){return Ce.enemies},get projectiles(){return Ce.projectiles},campaignSnap:pS,vfxStats:bv,frameStats:t,stepSim:e,stepManual:n,setNextSeed:zS,sim:{createStepper:$d,createRng:Lr,seedRun:jd,tick:()=>Pr.tick},events:{history:Za,on:dn},startGame:ws,restartRun:qr,finish:Tu,cross:Au,dismissTip:Xo,skipTips:(i=["intro","cross","wisp"])=>(i==="all"?ES:i).forEach(s=>g.notes.add(s)),setTier:Fo,currentTier:Zc,TIERS:cg,chooseRelic:xu,loadLevel:oS,retryLevel:_u,progress:{loadBest:Hr,saveBest:np},ITEM_ORDER:Tt,useItem:vs,grant:Gb,addPickup:_g,dropFrom:Sf,nearestPickup:Mf,pickupName:bf,openBag:Tl,closeBag:Ru,LEVELS:Un,LEVEL1:So,setStage:Uo,blocked:Xn,showSet:Ao,setWardState:To,bellTowerWarden:Ir,previewSpirit:Bv,DASH_DISTANCE:Fa,ARENA_X:ki,ARENA_Z:Bi,toScreen:(i,s)=>Cf(i,.9,s),cutscene:{info:vM,end:SM,seek:MM,setOn:mM},story:{play:Ss,playLines:IM,advance:ml,skip:gl,info:RM,setOn:AM},modeSelect:{open:Vr,move:bu,confirm:op,selected:()=>SS().id,MODES:Ki,showTitle:Mu},sfx:ve,spawnEnemy:Yt,addEnemy:(i,s,r,o=!1,a)=>{let l=Yt({wisp:o,kind:a,realm:r,pos:new ie(i,s)});return l.spawn=0,l},addProjectile:(i,s,r,o,a)=>Kc(new ie(i,s),new ie(r,o),a),clearEnemies:()=>[...Ce.enemies].forEach(ci),removeEnemies:i=>[...Ce.enemies].filter(i).forEach(ci),bot:{LEVELS:Un,CATACOMB_WALLS:qa,WARD_SPOTS:wo,blocked:Xn,planDash:pf,retry:()=>(pn(null),_u())}}}var QS=performance.now(),xx=!1,e1=0,ZI=$d();function _x(n){return Pr.tick++,g.state==="playing"?(g.hitStop>0&&(g.hitStop-=n,n*=C.hitStop.timeScale),VS(n),g.state==="playing"?(bs(),aM(n)):g.state==="tutorial"&&bs()):g.state==="story"&&(PM(n),bs()),n}var gx={calls:0,triangles:0},JI=0,t1=null;function n1(n,e){XS(Mv()?0:n,e),Fv(e,g.realm),YM(e),(JI++%3===0||Xd!==t1)&&(Ln.shadowMap.needsUpdate=!0,t1=Xd),Ln.setRenderTarget(Ac),Ln.render(Ge,yn),gx={calls:Ln.info.render.calls,triangles:Ln.info.render.triangles},Ln.setRenderTarget(null),Ln.render(qm,qy)}function i1(n){if(requestAnimationFrame(i1),xx)return;let e=Math.min(.05,(n-QS)/1e3);QS=n;let t=g.state==="playing"&&g.hitStop>0;ZI.feed(e,_x),n1(t?e*C.hitStop.timeScale:e,n/1e3)}function jI(n,e=1){xx=!0;for(let t=0;t<e;t++)_x(n)}function QI(n,e=4){xx=!0;for(let t=0;t<e;t++)e1+=n/e,n1(_x(n/e),e1)}function eP(){let n=Ln.getContext(),e=n.getExtension("WEBGL_debug_renderer_info"),t=Ln.info;return{calls:gx.calls,triangles:gx.triangles,geometries:t.memory.geometries,textures:t.memory.textures,renderer:e?String(n.getParameter(e.UNMASKED_RENDERER_WEBGL)):""}}(async()=>{Lv(),await Promise.all([ev(),ve.preloadMusic()]),Fo(ip());try{let n=new URLSearchParams(location.search).get("tier");n&&(Fo(n),sp(+n))}catch{}iv(),sv(),zv(),Yt({wisp:!1,realm:0,pos:new ie(-3.5,-2)}),Yt({wisp:!1,realm:1,pos:new ie(3.8,-3.2)}),Yt({wisp:!0,realm:1,pos:new ie(6,1.5)}),Ce.enemies.forEach(n=>n.spawn=0),Mu();try{let n=new URLSearchParams(location.search).get("level")??new URLSearchParams(location.search).get("area"),e=n?rS(n):-1;e>=0&&ws({mode:"night",level:e})}catch{}document.body.classList.add("ready"),qf("intro"),ux(),bs(),requestAnimationFrame(i1),Ee.bag?.addEventListener("click",Tl),jS({stepManual:QI,stepSim:jI,frameStats:eP})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
