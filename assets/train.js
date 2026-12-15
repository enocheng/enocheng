var ka="187";var Fu=0,Cc=1,Bu=2;var to=1,zu=2,ir=3,ji=0,Je=1,Ke=2,xs=0,ts=1,es=2,Pc=3,Ic=4,Hu=5;var _s=100,Gu=101,ku=102,Vu=103,Wu=104,Xu=200,qu=201,Yu=202,Zu=203,Lc=204,Dc=205,$u=206,Ju=207,Ku=208,Qu=209,ju=210,tf=211,ef=212,nf=213,sf=214,ra=0,oa=1,aa=2,Ws=3,la=4,ca=5,ha=6,ua=7,Nc=0,rf=1,of=2,Yn=0,Oc=1,Uc=2,Fc=3,Bc=4,zc=5,Hc=6,Gc=7;var kc=300,ys=301,sr=302,Va=303,Wa=304,Xs=1e3,hi=1001,fa=1002,un=1003,af=1004;var eo=1005;var En=1006,Xa=1007;var Di=1008;var Bn=1009,Vc=1010,Wc=1011,rr=1012,qa=1013,ni=1014,ii=1015,si=1016,Ya=1017,Za=1018,Ms=1020,Xc=35902,qc=35899,Yc=1021,Zc=1022,ri=1023,Pi=1026,Ni=1027,$c=1028,$a=1029,ns=1030,Ja=1031;var Ka=1033,no=33776,io=33777,so=33778,ro=33779,Qa=35840,ja=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,ol=37489,oo=37490,al=37491,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,_l=37818,yl=37819,Ml=37820,vl=37821,Sl=36492,bl=36494,El=36495,Tl=36283,wl=36284,ao=36285,Al=36286;var Rr=2300,da=2301,ia=2302,_c=2303,yc=2400,Mc=2401,vc=2402;var lf=3200;var Jc=0,cf=1,Oi="",pn="srgb",Cr="srgb-linear",Pr="linear",Oe="srgb";var sa=7680;var hf=519,uf=512,ff=513,df=514,Kc=515,pf=516,mf=517,Qc=518,jc=519,th=35044;var eh="300 es",Xn=2e3,Ir=2001;function e0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function n0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){let i=Lr("canvas");return i.style.display="block",i}var tu={},qs=null;function Dr(...i){let t="THREE."+i.shift();qs?qs("log",t,...i):console.log(t,...i)}function xf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=xf(i);let t="THREE."+i.shift();if(qs)qs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=xf(i);let t="THREE."+i.shift();if(qs)qs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Er(...i){let t=i.join(" ");t in tu||(tu[t]=!0,se(...i))}function _f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yf={[ra]:ra,[aa]:ha,[la]:la,[Ws]:ca,[oa]:oa,[ha]:aa,[ua]:ua,[ca]:Ws},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,ks=Math.PI/180,Ys=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function nh(i,t){return(i%t+t)%t}function i0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function s0(i,t,e){return i!==t?(e-i)/(t-i):0}function Tr(i,t,e){return(1-e)*i+e*t}function r0(i,t,e,n){return Tr(i,t,1-Math.exp(-e*n))}function o0(i,t=1){return t-Math.abs(nh(i,t*2)-t)}function a0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function l0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function c0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function h0(i,t){return i+Math.random()*(t-i)}function u0(i){return i*(.5-Math.random())}function f0(i){i!==void 0&&(eu=i);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function d0(i){return i*ks}function p0(i){return i*Ys}function m0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function g0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ih(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function x0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sh(i,t){if(t.constructor===Float32Array)return i;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rh(i,t){if(t.constructor===Float32Array)return i;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zn={DEG2RAD:ks,RAD2DEG:Ys,generateUUID:Ui,clamp:be,euclideanModulo:nh,mapLinear:i0,inverseLerp:s0,lerp:Tr,damp:r0,pingpong:o0,smoothstep:a0,smootherstep:l0,randInt:c0,randFloat:h0,randFloatSpread:u0,seededRandom:f0,degToRad:d0,radToDeg:p0,isPowerOfTwo:m0,ceilPowerOfTwo:g0,floorPowerOfTwo:ih,setQuaternionFromProperEuler:x0,normalize:rh,denormalize:sh},uh=class uh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uh.prototype.isVector2=!0;var Ct=uh,tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],M=r[o+3];if(f!==M||l!==u||c!==d||h!==p){let x=l*u+c*d+h*p+f*M;x<0&&(u=-u,d=-d,p=-p,M=-M,x=-x);let m=1-a;if(x<.9995){let _=Math.acos(x),y=Math.sin(_);m=Math.sin(m*_)/y,a=Math.sin(a*_)/y,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+M*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+M*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fh=class fh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fh.prototype.isVector3=!0;var Y=fh,Yl=new Y,nu=new tn,dh=class dh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],M=s[0],x=s[3],m=s[6],_=s[1],y=s[4],S=s[7],C=s[2],P=s[5],E=s[8];return r[0]=o*M+a*_+l*C,r[3]=o*x+a*y+l*P,r[6]=o*m+a*S+l*E,r[1]=c*M+h*_+f*C,r[4]=c*x+h*y+f*P,r[7]=c*m+h*S+f*E,r[2]=u*M+d*_+p*C,r[5]=u*x+d*y+p*P,r[8]=u*m+d*S+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};dh.prototype.isMatrix3=!0;var de=dh,Zl=new de,iu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _0(){let i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var we=_0();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=Lr("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},y0=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($l(s[o].image)):r.push($l(s[o]))}else r=$l(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var M0=0,Jl=new Y,Tn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=En,o=Di,a=ri,l=Bn,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Ui(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=kc;Tn.DEFAULT_ANISOTROPY=1;var ph=class ph{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],M=l[2],x=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,S=(d+1)/2,C=(m+1)/2,P=(h+u)/4,E=(f+M)/4,R=(p+x)/4;return y>S&&y>C?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=P/n,r=E/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=P/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=E/r,s=R/r),this.set(n,s,r,e),this}let _=Math.sqrt((x-p)*(x-p)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(f-M)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ph.prototype.isVector4=!0;var Xe=ph,ma=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Nr=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ga=class Ga{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,M,x)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,M,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=M,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ga().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,M=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-M*c,e[9]=-a*l,e[2]=M-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,M=c*f;e[0]=u+M*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=M+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,M=c*f;e[0]=u-M*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,M=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+M,e[1]=l*f,e[5]=M*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,M=a*c;e[0]=l*h,e[4]=M-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-M*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,M=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+M,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v0,t,S0)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Hi.crossVectors(n,Pn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Hi.crossVectors(n,Pn)),Hi.normalize(),To.crossVectors(Pn,Hi),s[0]=Hi.x,s[4]=To.x,s[8]=Pn.x,s[1]=Hi.y,s[5]=To.y,s[9]=Pn.y,s[2]=Hi.z,s[6]=To.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],M=n[6],x=n[10],m=n[14],_=n[3],y=n[7],S=n[11],C=n[15],P=s[0],E=s[4],R=s[8],I=s[12],L=s[1],g=s[5],w=s[9],T=s[13],v=s[2],A=s[6],N=s[10],D=s[14],z=s[3],F=s[7],H=s[11],O=s[15];return r[0]=o*P+a*L+l*v+c*z,r[4]=o*E+a*g+l*A+c*F,r[8]=o*R+a*w+l*N+c*H,r[12]=o*I+a*T+l*D+c*O,r[1]=h*P+f*L+u*v+d*z,r[5]=h*E+f*g+u*A+d*F,r[9]=h*R+f*w+u*N+d*H,r[13]=h*I+f*T+u*D+d*O,r[2]=p*P+M*L+x*v+m*z,r[6]=p*E+M*g+x*A+m*F,r[10]=p*R+M*w+x*N+m*H,r[14]=p*I+M*T+x*D+m*O,r[3]=_*P+y*L+S*v+C*z,r[7]=_*E+y*g+S*A+C*F,r[11]=_*R+y*w+S*N+C*H,r[15]=_*I+y*T+S*D+C*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],M=t[7],x=t[11],m=t[15],_=l*d-c*u,y=a*d-c*f,S=a*u-l*f,C=o*d-c*h,P=o*u-l*h,E=o*f-a*h;return e*(M*_-x*y+m*S)-n*(p*_-x*C+m*P)+s*(p*y-M*C+m*E)-r*(p*S-M*P+x*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],M=t[13],x=t[14],m=t[15],_=e*a-n*o,y=e*l-s*o,S=e*c-r*o,C=n*l-s*a,P=n*c-r*a,E=s*c-r*l,R=h*M-f*p,I=h*x-u*p,L=h*m-d*p,g=f*x-u*M,w=f*m-d*M,T=u*m-d*x,v=_*T-y*w+S*g+C*L-P*I+E*R;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/v;return t[0]=(a*T-l*w+c*g)*A,t[1]=(s*w-n*T-r*g)*A,t[2]=(M*E-x*P+m*C)*A,t[3]=(u*P-f*E-d*C)*A,t[4]=(l*L-o*T-c*I)*A,t[5]=(e*T-s*L+r*I)*A,t[6]=(x*S-p*E-m*y)*A,t[7]=(h*E-u*S+d*y)*A,t[8]=(o*w-a*L+c*R)*A,t[9]=(n*L-e*w-r*R)*A,t[10]=(p*P-M*S+m*_)*A,t[11]=(f*S-h*P-d*_)*A,t[12]=(a*I-o*g-l*R)*A,t[13]=(e*g-n*I+s*R)*A,t[14]=(M*y-p*C-x*_)*A,t[15]=(h*C-f*y+u*_)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,M=o*h,x=o*f,m=a*f,_=l*c,y=l*h,S=l*f,C=n.x,P=n.y,E=n.z;return s[0]=(1-(M+m))*C,s[1]=(d+S)*C,s[2]=(p-y)*C,s[3]=0,s[4]=(d-S)*P,s[5]=(1-(u+m))*P,s[6]=(x+_)*P,s[7]=0,s[8]=(p+y)*E,s[9]=(x-_)*E,s[10]=(1-(u+M))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qn.copy(this);let c=1/o,h=1/a,f=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,M;if(l)p=r/(o-r),M=o*r/(o-r);else if(a===Xn)p=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Ir)p=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,M;if(l)p=1/(o-r),M=o/(o-r);else if(a===Xn)p=-2/(o-r),M=-(o+r)/(o-r);else if(a===Ir)p=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ga.prototype.isMatrix4=!0;var Le=Ga,ws=new Y,Qn=new Le,v0=new Y(0,0,0),S0=new Y(1,1,1),Hi=new Y,To=new Y,Pn=new Y,ru=new Le,ou=new tn,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},b0=0,au=new Y,As=new tn,Ei=new Le,wo=new Y,mr=new Y,E0=new Y,T0=new tn,lu=new Y(1,0,0),cu=new Y(0,1,0),hu=new Y(0,0,1),uu={type:"added"},w0={type:"removed"},Rs={type:"childadded",child:null},Kl={type:"childremoved",child:null},mn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Nn,n=new tn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new de}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wo.copy(t):wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(mr,wo,this.up):Ei.lookAt(wo,mr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),As.setFromRotationMatrix(Ei),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w0),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,E0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,T0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new Y(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},A0={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),m=this._getHandJoint(c,M);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Ql(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=nh(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ql(o,r,t+1/3),this.g=Ql(o,r,t),this.b=Ql(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=Mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return we.workingToColorSpace(Mn.copy(this),t),Math.round(be(Mn.r*255,0,255))*65536+Math.round(be(Mn.g*255,0,255))*256+Math.round(be(Mn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=pn){we.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Ao);let n=Tr(Gi.h,Ao.h,e),s=Tr(Gi.s,Ao.s,e),r=Tr(Gi.l,Ao.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new re;re.NAMES=Mf;var ei=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gn=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new Y,Ti=new Y,jl=new Y,wi=new Y,Cs=new Y,Ps=new Y,fu=new Y,tc=new Y,ec=new Y,nc=new Y,ic=new Xe,sc=new Xe,rc=new Xe,ci=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ti.subVectors(n,e),jl.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Ti),l=jn.dot(jl),c=Ti.dot(Ti),h=Ti.dot(jl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ti.subVectors(t,e),jn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),jn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Cs.subVectors(s,n),Ps.subVectors(r,n),tc.subVectors(t,n);let l=Cs.dot(tc),c=Ps.dot(tc);if(l<=0&&c<=0)return e.copy(n);ec.subVectors(t,s);let h=Cs.dot(ec),f=Ps.dot(ec);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Cs,o);nc.subVectors(t,r);let d=Cs.dot(nc),p=Ps.dot(nc);if(p>=0&&d<=p)return e.copy(r);let M=d*c-l*p;if(M<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ps,a);let x=h*p-d*f;if(x<=0&&f-h>=0&&d-p>=0)return fu.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(fu,a);let m=1/(x+M+u);return o=M*m,a=u*m,e.copy(n).addScaledVector(Cs,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),Co.subVectors(this.max,gr),Is.subVectors(t.a,gr),Ls.subVectors(t.b,gr),Ds.subVectors(t.c,gr),ki.subVectors(Ls,Is),Vi.subVectors(Ds,Ls),hs.subVectors(Is,Ds);let e=[0,-ki.z,ki.y,0,-Vi.z,Vi.y,0,-hs.z,hs.y,ki.z,0,-ki.x,Vi.z,0,-Vi.x,hs.z,0,-hs.x,-ki.y,ki.x,0,-Vi.y,Vi.x,0,-hs.y,hs.x,0];return!oc(e,Is,Ls,Ds,Co)||(e=[1,0,0,0,1,0,0,0,1],!oc(e,Is,Ls,Ds,Co))?!1:(Po.crossVectors(ki,Vi),e=[Po.x,Po.y,Po.z],oc(e,Is,Ls,Ds,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ti=new Y,Ro=new Xi,Is=new Y,Ls=new Y,Ds=new Y,ki=new Y,Vi=new Y,hs=new Y,gr=new Y,Co=new Y,Po=new Y,us=new Y;function oc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var je=new Y,Io=new Ct,R0=0,$e=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=t!==void 0?Rl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rh(t,this.array)}};var Ur=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fr=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},C0=new Xi,xr=new Y,ac=new Y,qi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):C0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(ac)),this.expandByPoint(xr.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},P0=0,Wn=new Le,lc=new mn,Ns=new Y,In=new Xi,_r=new Xi,cn=new Y,he=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e0(t)?Fr:Ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(In.min,_r.min),In.expandByPoint(cn),cn.addVectors(In.max,_r.max),In.expandByPoint(cn)):(In.expandByPoint(_r.min),In.expandByPoint(_r.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(t,c),cn.add(Ns)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new Y,l[I]=new Y;let h=new Y,f=new Y,u=new Y,d=new Ct,p=new Ct,M=new Ct,x=new Y,m=new Y;function _(I,L,g){c[I]=c[L]=c[g]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,L),u.fromBufferAttribute(n,g),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,L),M.fromBufferAttribute(r,g),f.sub(h),u.sub(h),p.sub(d),M.sub(d);let w=1/(p.x*M.y-M.x*p.y);isFinite(w)&&(x.copy(f).multiplyScalar(M.y).addScaledVector(u,-p.y).multiplyScalar(w),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-M.x).multiplyScalar(w),a[I].add(x),a[L].add(x),a[g].add(x),l[I].add(m),l[L].add(m),l[g].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,L=y.length;I<L;++I){let g=y[I],w=g.start,T=g.count;for(let v=w,A=w+T;v<A;v+=3)_(t.getX(v+0),t.getX(v+1),t.getX(v+2))}let S=new Y,C=new Y,P=new Y,E=new Y;function R(I){P.fromBufferAttribute(s,I),E.copy(P);let L=a[I];S.copy(L),S.sub(P.multiplyScalar(P.dot(L))).normalize(),C.crossVectors(E,L);let w=C.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,w)}for(let I=0,L=n.count;I<L;++I)c[I]&&R(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),M=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let M=0,x=l.length;M<x;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new $e(u,h,f)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=th,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=du(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=du(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function du(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new Y,Br=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Rl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rh(t,this.data.array)}},cc=new Y,I0=new Y,L0=new de,Ln=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(I0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||L0.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},D0=0,di=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=ts,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yi=class extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Os,yr=new Y,Us=new Y,Fs=new Y,Bs=new Ct,Mr=new Ct,vf=new Le,Lo=new Y,vr=new Y,Do=new Y,pu=new Ct,hc=new Ct,mu=new Ct,ps=class extends mn{constructor(t=new Yi){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xa(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new Br(n,3,0,!1)),Os.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=Os,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;No(Lo.set(-.5,-.5,0),Fs,o,Us,s,r),No(vr.set(.5,-.5,0),Fs,o,Us,s,r),No(Do.set(.5,.5,0),Fs,o,Us,s,r),pu.set(0,0),hc.set(1,0),mu.set(1,1);let a=t.ray.intersectTriangle(Lo,vr,Do,!1,yr);if(a===null&&(No(vr.set(-.5,.5,0),Fs,o,Us,s,r),hc.set(0,1),a=t.ray.intersectTriangle(Lo,Do,vr,!1,yr),a===null))return;let l=t.ray.origin.distanceTo(yr);l<t.near||l>t.far||e.push({distance:l,point:yr.clone(),uv:ci.getInterpolation(yr,Lo,vr,Do,pu,hc,mu,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function No(i,t,e,n,s,r){Bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Mr.x=r*Bs.x-s*Bs.y,Mr.y=s*Bs.x+r*Bs.y):Mr.copy(Bs),i.copy(t),i.x+=Mr.x,i.y+=Mr.y,i.applyMatrix4(vf)}var Ri=new Y,uc=new Y,Oo=new Y,Uo=new Y,Js=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uc.copy(t).add(e).multiplyScalar(.5),Oo.copy(e).sub(t).normalize(),Uo.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Oo),a=Uo.dot(this.direction),l=-Uo.dot(Oo),c=Uo.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let M=1/h;f*=M,u*=M,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uc).addScaledVector(Oo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,M=e.y-o.y,x=e.z-o.z,m=n.x-o.x,_=n.y-o.y,y=n.z-o.z,S=Math.abs(l),C=Math.abs(c),P=Math.abs(h),E,R,I,L,g,w,T,v,A,N,D,z;if(S>=C&&S>=P?(I=l,w=f,A=p,z=m,l>=0?(E=c,R=h,L=u,g=d,T=M,v=x,N=_,D=y):(E=h,R=c,L=d,g=u,T=x,v=M,N=y,D=_)):C>=P?(I=c,w=u,A=M,z=_,c>=0?(E=h,R=l,L=d,g=f,T=x,v=p,N=y,D=m):(E=l,R=h,L=f,g=d,T=p,v=x,N=m,D=y)):(I=h,w=d,A=x,z=y,h>=0?(E=l,R=c,L=f,g=u,T=p,v=M,N=m,D=_):(E=c,R=l,L=u,g=f,T=M,v=p,N=_,D=m)),I===0)return null;let F=E/I,H=R/I,O=1/I,W=L-F*w,X=g-H*w,k=T-F*A,J=v-H*A,j=N-F*z,dt=D-H*z,V=j*J-dt*k,K=W*dt-X*j,xt=k*X-J*W;if(s){if(V<0||K<0||xt<0)return null}else if((V<0||K<0||xt<0)&&(V>0||K>0||xt>0))return null;let pt=V+K+xt;if(pt===0)return null;let ft=O*(V*w+K*A+xt*z);return(pt>0?ft<0:ft>0)?null:this.at(ft/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gu=new Le,fs=new Js,Fo=new qi,xu=new Y,Bo=new Y,zo=new Y,Ho=new Y,fc=new Y,Go=new Y,_u=new Y,ko=new Y,Vt=class extends mn{constructor(t=new he,e=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(fc.fromBufferAttribute(f,t),o?Go.addScaledVector(fc,h):Go.addScaledVector(fc.sub(e),h))}e.add(Go)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(Fo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Fo,xu)===null||fs.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),fs.copy(t.ray).applyMatrix4(gu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,M=u.length;p<M;p++){let x=u[p],m=o[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let S=_,C=y;S<C;S+=3){let P=a.getX(S),E=a.getX(S+1),R=a.getX(S+2);s=Vo(this,m,t,n,c,h,f,P,E,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let x=p,m=M;x<m;x+=3){let _=a.getX(x),y=a.getX(x+1),S=a.getX(x+2);s=Vo(this,o,t,n,c,h,f,_,y,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,M=u.length;p<M;p++){let x=u[p],m=o[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let S=_,C=y;S<C;S+=3){let P=S,E=S+1,R=S+2;s=Vo(this,m,t,n,c,h,f,P,E,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let x=p,m=M;x<m;x+=3){let _=x,y=x+1,S=x+2;s=Vo(this,o,t,n,c,h,f,_,y,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function N0(i,t,e,n,s,r,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ji,a),l===null)return null;ko.copy(a),ko.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ko);return c<e.near||c>e.far?null:{distance:c,point:ko.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Bo),i.getVertexPosition(l,zo),i.getVertexPosition(c,Ho);let h=N0(i,t,e,n,Bo,zo,Ho,_u);if(h){let f=new Y;ci.getBarycoord(_u,Bo,zo,Ho,f),s&&(h.uv=ci.getInterpolatedAttribute(s,a,l,c,f,new Ct)),r&&(h.uv1=ci.getInterpolatedAttribute(r,a,l,c,f,new Ct)),o&&(h.normal=ci.getInterpolatedAttribute(o,a,l,c,f,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Y,materialIndex:0};ci.getNormal(Bo,zo,Ho,u.normal),h.face=u,h.barycoord=f}return h}var _a=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=un,h=un,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=new qi,O0=new Ct(.5,.5),Wo=new Y,ms=class{constructor(t=new Ln,e=new Ln,n=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],M=r[9],x=r[10],m=r[11],_=r[12],y=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-o,d-h,m-p,C-_).normalize(),s[1].setComponents(c+o,d+h,m+p,C+_).normalize(),s[2].setComponents(c+a,d+f,m+M,C+y).normalize(),s[3].setComponents(c-a,d-f,m-M,C-y).normalize(),n)s[4].setComponents(l,u,x,S).normalize(),s[5].setComponents(c-l,d-u,m-x,C-S).normalize();else if(s[4].setComponents(c-l,d-u,m-x,C-S).normalize(),e===Xn)s[5].setComponents(c+l,d+u,m+x,C+S).normalize();else if(e===Ir)s[5].setComponents(l,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=O0.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new Le,ya=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Rn=class extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ma=new Y,va=new Y,Mu=new Le,Sr=new Js,Xo=new qi,dc=new Y,vu=new Y,Zi=class extends mn{constructor(t=new he,e=new Rn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ma.fromBufferAttribute(e,s-1),va.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ma.distanceTo(va);t.setAttribute("lineDistance",new ae(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;Mu.copy(s).invert(),Sr.copy(t.ray).applyMatrix4(Mu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let M=d,x=p-1;M<x;M+=c){let m=h.getX(M),_=h.getX(M+1),y=qo(this,t,Sr,l,m,_,M);y&&e.push(y)}if(this.isLineLoop){let M=h.getX(p-1),x=h.getX(d),m=qo(this,t,Sr,l,M,x,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let M=d,x=p-1;M<x;M+=c){let m=qo(this,t,Sr,l,M,M+1,M);m&&e.push(m)}if(this.isLineLoop){let M=qo(this,t,Sr,l,p-1,d,p-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ma.fromBufferAttribute(a,s),va.fromBufferAttribute(a,r),e.distanceSqToSegment(Ma,va,dc,vu)>n)return;dc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(dc);if(!(c<t.near||c>t.far))return{distance:c,point:vu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Su=new Y,bu=new Y,Ii=class extends Zi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Su.fromBufferAttribute(e,s),bu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Su.distanceTo(bu);t.setAttribute("lineDistance",new ae(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zr=class extends Zi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ks=class extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Eu=new Le,Sc=new Js,Yo=new qi,Zo=new Y,Hr=class extends mn{constructor(t=new he,e=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;Eu.copy(s).invert(),Sc.copy(t.ray).applyMatrix4(Eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,M=d;p<M;p++){let x=c.getX(p);Zo.fromBufferAttribute(f,x),Tu(Zo,x,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,M=d;p<M;p++)Zo.fromBufferAttribute(f,p),Tu(Zo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tu(i,t,e,n,s,r,o){let a=Sc.distanceSqToPoint(i);if(a<e){let l=new Y;Sc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gr=class extends Tn{constructor(t=[],e=ys,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kr=class extends Tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends Tn{constructor(t,e,n=ni,s,r,o,a=un,l=un,c,h=Pi,f=1){if(h!==Pi&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends Li{constructor(t,e=ni,n=ys,s,r,o=un,a=un,l,c=Pi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2));function p(M,x,m,_,y,S,C,P,E,R,I){let L=S/E,g=C/R,w=S/2,T=C/2,v=P/2,A=E+1,N=R+1,D=0,z=0,F=new Y;for(let H=0;H<N;H++){let O=H*g-T;for(let W=0;W<A;W++){let X=W*L-w;F[M]=X*_,F[x]=O*y,F[m]=v,c.push(F.x,F.y,F.z),F[M]=0,F[x]=0,F[m]=P>0?1:-1,h.push(F.x,F.y,F.z),f.push(W/E),f.push(1-H/R),D+=1}}for(let H=0;H<R;H++)for(let O=0;O<E;O++){let W=u+O+A*H,X=u+O+A*(H+1),k=u+(O+1)+A*(H+1),J=u+(O+1)+A*H;l.push(W,X,J),l.push(X,k,J),z+=6}a.addGroup(d,z,I),d+=z,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pi=class i extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Y,h=new Ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Re=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,M=[],x=n/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function _(){let S=new Y,C=new Y,P=0,E=(e-t)/n;for(let R=0;R<=r;R++){let I=[],L=R/r,g=L*(e-t)+t;for(let w=0;w<=s;w++){let T=w/s,v=T*l+a,A=Math.sin(v),N=Math.cos(v);C.x=g*A,C.y=-L*n+x,C.z=g*N,f.push(C.x,C.y,C.z),S.set(A,E,N).normalize(),u.push(S.x,S.y,S.z),d.push(T,1-L),I.push(p++)}M.push(I)}for(let R=0;R<s;R++)for(let I=0;I<r;I++){let L=M[I][R],g=M[I+1][R],w=M[I+1][R+1],T=M[I][R+1];(t>0||I!==0)&&(h.push(L,g,T),P+=3),(e>0||I!==r-1)&&(h.push(g,w,T),P+=3)}c.addGroup(m,P,0),m+=P}function y(S){let C=p,P=new Ct,E=new Y,R=0,I=S===!0?t:e,L=S===!0?1:-1;for(let w=1;w<=s;w++)f.push(0,x*L,0),u.push(0,L,0),d.push(.5,.5),p++;let g=p;for(let w=0;w<=s;w++){let v=w/s*l+a,A=Math.cos(v),N=Math.sin(v);E.x=I*N,E.y=x*L,E.z=I*A,f.push(E.x,E.y,E.z),u.push(0,L,0),P.x=A*.5+.5,P.y=N*.5*L+.5,d.push(P.x,P.y),p++}for(let w=0;w<s;w++){let T=C+w,v=g+w;S===!0?h.push(v,v+1,T):h.push(v+1,v,T),R+=3}c.addGroup(m,R,S===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mi=class i extends Re{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $o=new Y,Jo=new Y,pc=new Y,Ko=new ci,$i=class extends he{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ks*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:M,b:x,c:m}=Ko;if(M.fromBufferAttribute(a,c[0]),x.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Ko.getNormal(pc),f[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,f[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let y=(_+1)%3,S=f[_],C=f[y],P=Ko[h[_]],E=Ko[h[y]],R=`${S}_${C}`,I=`${C}_${S}`,L=u.get(I);L?(pc.dot(L.normal)<=r&&(d.push(P.x,P.y,P.z),d.push(E.x,E.y,E.z)),u.set(I,null)):u.has(R)||u.set(R,{index0:c[_],index1:c[y],normal:pc.clone()})}}for(let p of u.values())if(p){let{index0:M,index1:x}=p;$o.fromBufferAttribute(a,M),Jo.fromBufferAttribute(a,x),d.push($o.x,$o.y,$o.z),d.push(Jo.x,Jo.y,Jo.z)}this.setAttribute("position",new ae(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ct:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],o=[],a=new Y,l=new Le;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sa=class extends Qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wu=new Y,Au=new Y,mc=new oh,gc=new oh,xc=new oh,js=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Au.subVectors(s[0],s[1]).add(s[0]),c=Au);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);M<1e-4&&(M=1),p<1e-4&&(p=M),x<1e-4&&(x=M),mc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,M,x),gc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,M,x),xc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,M,x)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),gc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),xc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(mc.calc(l),gc.calc(l),xc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function U0(i,t){let e=1-i;return e*e*t}function F0(i,t){return 2*(1-i)*i*t}function B0(i,t){return i*i*t}function wr(i,t,e,n){return U0(i,t)+F0(i,e)+B0(i,n)}function z0(i,t){let e=1-i;return e*e*e*t}function H0(i,t){let e=1-i;return 3*e*e*i*t}function G0(i,t){return 3*(1-i)*i*i*t}function k0(i,t){return i*i*i*t}function Ar(i,t,e,n,s){return z0(i,t)+H0(i,e)+G0(i,n)+k0(i,s)}var Xr=class extends On{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends On{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y),Ar(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends On{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends On{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends On{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends On{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y),wr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ru(a,l.x,c.x,h.x,f.x),Ru(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},bc=Object.freeze({__proto__:null,ArcCurve:Sa,CatmullRomCurve3:js,CubicBezierCurve:Xr,CubicBezierCurve3:ba,EllipseCurve:Qs,LineCurve:qr,LineCurve3:Ea,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Ta,SplineCurve:Zr}),wa=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new bc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},gi=class extends wa{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qr(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yr(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Xr(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Qs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qe=class extends gi{constructor(t){super(t),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gi().fromJSON(s))}return this}};function V0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Z0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return $r(r,o,e,a,l,c,0),o}function Sf(i,t,e,n,s){let r;if(s===rp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Cu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Cu(o/n|0,i[o],i[o+1],r);return r&&tr(r,r.next)&&(Kr(r),r=r.next),r}function gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tr(e,e.next)||We(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $r(i,t,e,n,s,r,o){if(!i)return;!o&&r&&j0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?X0(i,n,s,r):W0(i)){t.push(l.i,i.i,c.i),Kr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=q0(gs(i),t),$r(i,t,e,n,s,r,2)):o===2&&Y0(i,t,e,n,s,r):$r(gs(i),t,e,n,s,r,1);break}}}function W0(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&br(s,a,r,l,o,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function X0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),M=Math.max(a,l,c),x=Math.max(h,f,u),m=Ec(d,p,t,e,n),_=Ec(M,x,t,e,n),y=i.prevZ,S=i.nextZ;for(;y&&y.z>=m&&S&&S.z<=_;){if(y.x>=d&&y.x<=M&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&br(a,h,l,f,c,u,y.x,y.y)&&We(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=d&&S.x<=M&&S.y>=p&&S.y<=x&&S!==s&&S!==o&&br(a,h,l,f,c,u,S.x,S.y)&&We(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=M&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&br(a,h,l,f,c,u,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=M&&S.y>=p&&S.y<=x&&S!==s&&S!==o&&br(a,h,l,f,c,u,S.x,S.y)&&We(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function q0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!tr(n,s)&&Ef(n,e,e.next,s)&&Jr(n,s)&&Jr(s,n)&&(t.push(n.i,e.i,s.i),Kr(e),Kr(e.next),e=i=s),e=e.next}while(e!==i);return gs(e)}function Y0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&np(o,a)){let l=Tf(o,a);o=gs(o,o.next),l=gs(l,l.next),$r(o,t,e,n,s,r,0),$r(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Z0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Sf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ep(c))}s.sort($0);for(let r=0;r<s.length;r++)e=J0(s[r],e);return e}function $0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function J0(i,t){let e=K0(i,t);if(!e)return t;let n=Tf(e,i);return gs(n,n.next),gs(e,e.next)}function K0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(tr(i,e))return e;do{if(tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Jr(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Q0(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Q0(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function j0(i,t,e,n){let s=i;do s.z===0&&(s.z=Ec(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tp(s)}function tp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ec(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ep(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function br(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&bf(i,t,e,n,s,r,o,a)}function np(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ip(i,t)&&(Jr(i,t)&&Jr(t,i)&&sp(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||tr(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tr(i,t){return i.x===t.x&&i.y===t.y}function Ef(i,t,e,n){let s=jo(We(i,t,e)),r=jo(We(i,t,n)),o=jo(We(e,n,i)),a=jo(We(e,n,t));return!!(s!==r&&o!==a||s===0&&Qo(i,e,t)||r===0&&Qo(i,n,t)||o===0&&Qo(e,i,n)||a===0&&Qo(e,t,n))}function Qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jo(i){return i>0?1:i<0?-1:0}function ip(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ef(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jr(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function sp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Tf(i,t){let e=Tc(i.i,i.x,i.y),n=Tc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cu(i,t,e,n){let s=Tc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var wc=class{static triangulate(t,e,n=2){return V0(t,e,n)}},ui=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pu(t),Iu(n,t);let o=t.length;e.forEach(Pu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Iu(n,e[l]);let a=wc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Un=class i extends he{constructor(t=new qe([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:op,y,S=!1,C,P,E,R;if(m){y=m.getSpacedPoints(h),S=!0,u=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(h,tt),P=new Y,E=new Y,R=new Y}u||(x=0,d=0,p=0,M=0);let I=a.extractPoints(c),L=I.shape,g=I.holes;if(!ui.isClockWise(L)){L=L.reverse();for(let tt=0,Mt=g.length;tt<Mt;tt++){let vt=g[tt];ui.isClockWise(vt)&&(g[tt]=vt.reverse())}}function T(tt){let vt=10000000000000001e-36,ut=tt[0];for(let St=1;St<=tt.length;St++){let Ft=St%tt.length,Et=tt[Ft],Yt=Et.x-ut.x,Ht=Et.y-ut.y,Bt=Yt*Yt+Ht*Ht,Z=Math.max(Math.abs(Et.x),Math.abs(Et.y),Math.abs(ut.x),Math.abs(ut.y)),ve=vt*Z*Z;if(Bt<=ve){tt.splice(Ft,1),St--;continue}ut=Et}}T(L),g.forEach(T);let v=g.length,A=L;for(let tt=0;tt<v;tt++){let Mt=g[tt];L=L.concat(Mt)}function N(tt,Mt,vt){return Mt||ce("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(Mt,vt)}let D=L.length;function z(tt,Mt,vt){let ut,St,Ft,Et=tt.x-Mt.x,Yt=tt.y-Mt.y,Ht=vt.x-tt.x,Bt=vt.y-tt.y,Z=Et*Et+Yt*Yt,ve=Et*Bt-Yt*Ht;if(Math.abs(ve)>Number.EPSILON){let ue=Math.sqrt(Z),Kt=Math.sqrt(Ht*Ht+Bt*Bt),It=Mt.x-Yt/ue,Ce=Mt.y+Et/ue,Zt=vt.x-Bt/Kt,ie=vt.y+Ht/Kt,G=((Zt-It)*Bt-(ie-Ce)*Ht)/(Et*Bt-Yt*Ht);ut=It+Et*G-tt.x,St=Ce+Yt*G-tt.y;let U=ut*ut+St*St;if(U<=2)return new Ct(ut,St);Ft=Math.sqrt(U/2)}else{let ue=!1;Et>Number.EPSILON?Ht>Number.EPSILON&&(ue=!0):Et<-Number.EPSILON?Ht<-Number.EPSILON&&(ue=!0):Math.sign(Yt)===Math.sign(Bt)&&(ue=!0),ue?(ut=-Yt,St=Et,Ft=Math.sqrt(Z)):(ut=Et,St=Yt,Ft=Math.sqrt(Z/2))}return new Ct(ut/Ft,St/Ft)}let F=[];for(let tt=0,Mt=A.length,vt=Mt-1,ut=tt+1;tt<Mt;tt++,vt++,ut++)vt===Mt&&(vt=0),ut===Mt&&(ut=0),F[tt]=z(A[tt],A[vt],A[ut]);let H=[],O,W=F.concat();for(let tt=0,Mt=v;tt<Mt;tt++){let vt=g[tt];O=[];for(let ut=0,St=vt.length,Ft=St-1,Et=ut+1;ut<St;ut++,Ft++,Et++)Ft===St&&(Ft=0),Et===St&&(Et=0),O[ut]=z(vt[ut],vt[Ft],vt[Et]);H.push(O),W=W.concat(O)}let X;if(x===0)X=ui.triangulateShape(A,g);else{let tt=[],Mt=[];for(let vt=0;vt<x;vt++){let ut=vt/x,St=d*Math.cos(ut*Math.PI/2),Ft=p*Math.sin(ut*Math.PI/2)+M;for(let Et=0,Yt=A.length;Et<Yt;Et++){let Ht=N(A[Et],F[Et],Ft);K(Ht.x,Ht.y,-St),ut===0&&tt.push(Ht)}for(let Et=0,Yt=v;Et<Yt;Et++){let Ht=g[Et];O=H[Et];let Bt=[];for(let Z=0,ve=Ht.length;Z<ve;Z++){let ue=N(Ht[Z],O[Z],Ft);K(ue.x,ue.y,-St),ut===0&&Bt.push(ue)}ut===0&&Mt.push(Bt)}}X=ui.triangulateShape(tt,Mt)}let k=X.length,J=p+M;for(let tt=0;tt<D;tt++){let Mt=u?N(L[tt],W[tt],J):L[tt];S?(E.copy(C.normals[0]).multiplyScalar(Mt.x),P.copy(C.binormals[0]).multiplyScalar(Mt.y),R.copy(y[0]).add(E).add(P),K(R.x,R.y,R.z)):K(Mt.x,Mt.y,0)}for(let tt=1;tt<=h;tt++)for(let Mt=0;Mt<D;Mt++){let vt=u?N(L[Mt],W[Mt],J):L[Mt];S?(E.copy(C.normals[tt]).multiplyScalar(vt.x),P.copy(C.binormals[tt]).multiplyScalar(vt.y),R.copy(y[tt]).add(E).add(P),K(R.x,R.y,R.z)):K(vt.x,vt.y,f/h*tt)}for(let tt=x-1;tt>=0;tt--){let Mt=tt/x,vt=d*Math.cos(Mt*Math.PI/2),ut=p*Math.sin(Mt*Math.PI/2)+M;for(let St=0,Ft=A.length;St<Ft;St++){let Et=N(A[St],F[St],ut);K(Et.x,Et.y,f+vt)}for(let St=0,Ft=g.length;St<Ft;St++){let Et=g[St];O=H[St];for(let Yt=0,Ht=Et.length;Yt<Ht;Yt++){let Bt=N(Et[Yt],O[Yt],ut);S?K(Bt.x,Bt.y+y[h-1].y,y[h-1].x+vt):K(Bt.x,Bt.y,f+vt)}}}j(),dt();function j(){let tt=s.length/3;if(u){let Mt=0,vt=D*Mt;for(let ut=0;ut<k;ut++){let St=X[ut];xt(St[2]+vt,St[1]+vt,St[0]+vt)}Mt=h+x*2,vt=D*Mt;for(let ut=0;ut<k;ut++){let St=X[ut];xt(St[0]+vt,St[1]+vt,St[2]+vt)}}else{for(let Mt=0;Mt<k;Mt++){let vt=X[Mt];xt(vt[2],vt[1],vt[0])}for(let Mt=0;Mt<k;Mt++){let vt=X[Mt];xt(vt[0]+D*h,vt[1]+D*h,vt[2]+D*h)}}n.addGroup(tt,s.length/3-tt,0)}function dt(){let tt=s.length/3,Mt=0;V(A,Mt),Mt+=A.length;for(let vt=0,ut=g.length;vt<ut;vt++){let St=g[vt];V(St,Mt),Mt+=St.length}n.addGroup(tt,s.length/3-tt,1)}function V(tt,Mt){let vt=tt.length;for(;--vt>=0;){let ut=vt,St=vt-1;St<0&&(St=tt.length-1);for(let Ft=0,Et=h+x*2;Ft<Et;Ft++){let Yt=D*Ft,Ht=D*(Ft+1),Bt=Mt+ut+Yt,Z=Mt+St+Yt,ve=Mt+St+Ht,ue=Mt+ut+Ht;pt(Bt,Z,ve,ue)}}}function K(tt,Mt,vt){l.push(tt),l.push(Mt),l.push(vt)}function xt(tt,Mt,vt){ft(tt),ft(Mt),ft(vt);let ut=s.length/3,St=_.generateTopUV(n,s,ut-3,ut-2,ut-1);bt(St[0]),bt(St[1]),bt(St[2])}function pt(tt,Mt,vt,ut){ft(tt),ft(Mt),ft(ut),ft(Mt),ft(vt),ft(ut);let St=s.length/3,Ft=_.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);bt(Ft[0]),bt(Ft[1]),bt(Ft[3]),bt(Ft[1]),bt(Ft[2]),bt(Ft[3])}function ft(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function bt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ap(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bc[s.type]().fromJSON(s)),new i(n,t.options)}},op={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ct(r,o),new Ct(a,l),new Ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],M=t[r*3],x=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ct(o,1-l),new Ct(c,1-f),new Ct(u,1-p),new Ct(M,1-m)]:[new Ct(a,1-l),new Ct(h,1-f),new Ct(d,1-p),new Ct(x,1-m)]}};function ap(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var te=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],M=[],x=[];for(let m=0;m<h;m++){let _=m*u-o;for(let y=0;y<c;y++){let S=y*f-r;p.push(S,-_,0),M.push(0,0,1),x.push(y/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,S=_+c*(m+1),C=_+1+c*(m+1),P=_+1+c*m;d.push(y,S,P),d.push(S,C,P)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var qn=class i extends he{constructor(t=new qe([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;ui.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,m=p.length;x<m;x++){let _=p[x];ui.isClockWise(_)===!0&&(p[x]=_.reverse())}let M=ui.triangulateShape(d,p);for(let x=0,m=p.length;x<m;x++){let _=p[x];d=d.concat(_)}for(let x=0,m=d.length;x<m;x++){let _=d[x];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let x=0,m=M.length;x<m;x++){let _=M[x],y=_[0]+f,S=_[1]+f,C=_[2]+f;n.push(y,S,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return lp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function lp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var fn=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new Y,u=new Y,d=[],p=[],M=[],x=[];for(let m=0;m<=n;m++){let _=[],y=m/n,S=o+y*a,C=t*Math.cos(S),P=Math.sqrt(t*t-C*C),E=0;m===0&&o===0?E=.5/e:m===n&&l===Math.PI&&(E=-.5/e);for(let R=0;R<=e;R++){let I=R/e,L=s+I*r;f.x=-P*Math.cos(L),f.y=C,f.z=P*Math.sin(L),p.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),x.push(I+E,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],S=h[m][_],C=h[m+1][_],P=h[m+1][_+1];(m!==0||o>0)&&d.push(y,S,P),(m!==n-1||l<Math.PI)&&d.push(S,C,P)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lu(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var wf={clone:vs,merge:vn},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Aa=class extends xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ra=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ca=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mc:r=t,a=2*e-n;break;case vc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:o=t,l=2*n-e;break;case vc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),M=p*p,x=M*p,m=-u*x+2*u*M-u*p,_=(1+u)*x+(-1.5-2*u)*M+(-.5+u)*p+1,y=(-1-d)*x+(1.5+d)*M+.5*p,S=d*x-d*M;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+_*o[c+C]+y*o[l+C]+S*o[f+C];return r}},Ia=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},La=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Da=class extends Ji{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),M=1-p;for(let x=0;x!==a;++x)r[x]=o[c+x]*M+o[l+x]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let M=o[c+p],x=o[l+p],m=d*u+p*2,_=f[m],y=f[m+1],S=t*u+p*2,C=h[S],P=h[S+1],E=dp(n,e,_,C,s);r[p]=Af(E,M,y,P,x)}return r}};function Af(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function dp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Af(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=fp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ta(t.settings)&&(n.settings={inTangents:zs(t.settings.inTangents,Array),outTangents:zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case ia:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return ia;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ta(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ta(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&n0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ia,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let M=e[f+p];if(M!==e[u+p]||M!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=da;var Ki=class extends Fn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Rr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="color";var Oa=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="number";var Ua=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qr=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Rr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="vector";var Ba=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rf=new Ba,za=class{constructor(t){this.manager=t!==void 0?t:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=new Y,na=new tn,li=new Y,jr=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ea,na,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,na,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ea,na,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,na,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new Y,Ou=new Ct,Uu=new Ct,hn=class extends jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,Uu),e.subVectors(Uu,Ou)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ks*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var er=class extends jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Hs=-90,Gs=1,nr=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Hs,Gs,t,e);s.layers=this.layers,this.add(s);let r=new hn(Hs,Gs,t,e);r.layers=this.layers,this.add(r);let o=new hn(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let a=new hn(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let l=new hn(Hs,Gs,t,e);l.layers=this.layers,this.add(l);let c=new hn(Hs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ha=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lh="\\[\\]\\.:\\/",pp=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",mp="[^"+lh.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",ch),xp=/(WCOD+)?/.source.replace("WCOD",mp),_p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),Mp=new RegExp("^"+gp+xp+_p+yp+"$"),vp=["material","materials","bones","map"],Ac=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(t){let e=Mp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Ac;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var mh=class mh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};mh.prototype.isMatrix2=!0;var Rc=mh;function hh(i,t,e,n){let s=Sp(n);switch(e){case Yc:return i*t;case $c:return i*t/s.components*s.byteLength;case $a:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case Zc:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case Ka:return i*t*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:case el:return Math.max(i,16)*Math.max(t,8)/4;case Qa:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:case rl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:case oo:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sl:case bl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ao:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sp(i){switch(i){case Bn:case Vc:return{byteLength:1,components:1};case rr:case Wc:case si:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case ni:case qa:case ii:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ka}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ka);function Jf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ep(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],M=f[d];M.start<=p.start+p.count+1?p.count=Math.max(p.count,M.start+M.count-p.start):(++u,f[u]=M)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let M=f[d];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zp=`#define PI 3.141592653589793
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
} // validated`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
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
#endif`,Sm=`uniform sampler2D dfgLUT;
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
}`,bm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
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
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform float backgroundBlurriness;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,Kg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,n1=`uniform float rotation;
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
}`,i1=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:Tp,alphahash_pars_fragment:wp,alphamap_fragment:Ap,alphamap_pars_fragment:Rp,alphatest_fragment:Cp,alphatest_pars_fragment:Pp,aomap_fragment:Ip,aomap_pars_fragment:Lp,batching_pars_vertex:Dp,batching_vertex:Np,begin_vertex:Op,beginnormal_vertex:Up,bsdfs:Fp,iridescence_fragment:Bp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Vp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:Zp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Jp,displacementmap_vertex:Kp,emissivemap_fragment:Qp,emissivemap_pars_fragment:jp,colorspace_fragment:tm,colorspace_pars_fragment:em,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:sm,envmap_pars_vertex:rm,envmap_physical_pars_fragment:gm,envmap_vertex:om,fog_vertex:am,fog_pars_vertex:lm,fog_fragment:cm,fog_pars_fragment:hm,gradientmap_pars_fragment:um,lightmap_pars_fragment:fm,lights_lambert_fragment:dm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:xm,lights_toon_pars_fragment:_m,lights_phong_fragment:ym,lights_phong_pars_fragment:Mm,lights_physical_fragment:vm,lights_physical_pars_fragment:Sm,lights_fragment_begin:bm,lights_fragment_maps:Em,lights_fragment_end:Tm,lightprobes_pars_fragment:wm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Pm,map_fragment:Im,map_pars_fragment:Lm,map_particle_fragment:Dm,map_particle_pars_fragment:Nm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Um,morphinstance_vertex:Fm,morphcolor_vertex:Bm,morphnormal_vertex:zm,morphtarget_pars_vertex:Hm,morphtarget_vertex:Gm,normal_fragment_begin:km,normal_fragment_maps:Vm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Km,opaque_fragment:Qm,packing:jm,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:_g,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:vg,uv_vertex:Sg,worldpos_vertex:bg,background_vert:Eg,background_frag:Tg,backgroundCube_vert:wg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Ig,distance_vert:Lg,distance_frag:Dg,equirect_vert:Ng,equirect_frag:Og,linedashed_vert:Ug,linedashed_frag:Fg,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:Hg,meshlambert_frag:Gg,meshmatcap_vert:kg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:$g,meshtoon_vert:Jg,meshtoon_frag:Kg,points_vert:Qg,points_frag:jg,shadow_vert:t1,shadow_frag:e1,sprite_vert:n1,sprite_frag:i1},Ot={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},yi={basic:{uniforms:vn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:vn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:vn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:vn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:vn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new re(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:vn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:vn([Ot.points,Ot.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:vn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:vn([Ot.common,Ot.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:vn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:vn([Ot.sprite,Ot.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:vn([Ot.common,Ot.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:vn([Ot.lights,Ot.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};yi.physical={uniforms:vn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var Cl={r:0,b:0,g:0},s1=new Le,Kf=new de;Kf.set(-1,0,0,0,1,0,0,0,1);function r1(i,t,e,n,s,r){let o=new re(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let S=_.backgroundBlurriness>0;y=t.get(y,S)}return y}function p(_){let y=!1,S=d(_);S===null?x(o,a):S&&S.isColor&&(x(S,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(_,y){let S=d(y);S&&S.isCubeTexture?(c===void 0&&(c=new Vt(new He(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:vs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=we.getTransfer(S.colorSpace)!==Oe,(h!==S||f!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Vt(new te(2,2),new xi({name:"BackgroundMaterial",uniforms:vs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=we.getTransfer(S.colorSpace)!==Oe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function x(_,y){_.getRGB(Cl,ah(i)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,x(o,a)},render:p,addToRenderList:M,dispose:m}}function o1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(g,w,T,v,A){let N=!1,D=f(g,v,T,w);r!==D&&(r=D,c(r.object)),N=d(g,v,T,A),N&&p(g,v,T,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,S(g,w,T,v),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function f(g,w,T,v){let A=v.wireframe===!0,N=n[w.id];N===void 0&&(N={},n[w.id]=N);let D=g.isInstancedMesh===!0?g.id:0,z=N[D];z===void 0&&(z={},N[D]=z);let F=z[T.id];F===void 0&&(F={},z[T.id]=F);let H=F[A];return H===void 0&&(H=u(l()),F[A]=H),H}function u(g){let w=[],T=[],v=[];for(let A=0;A<e;A++)w[A]=0,T[A]=0,v[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:T,attributeDivisors:v,object:g,attributes:{},index:null}}function d(g,w,T,v){let A=r.attributes,N=w.attributes,D=0,z=T.getAttributes();for(let F in z)if(z[F].location>=0){let O=A[F],W=N[F];if(W===void 0&&(F==="instanceMatrix"&&g.instanceMatrix&&(W=g.instanceMatrix),F==="instanceColor"&&g.instanceColor&&(W=g.instanceColor)),O===void 0||O.attribute!==W||W&&O.data!==W.data)return!0;D++}return r.attributesNum!==D||r.index!==v}function p(g,w,T,v){let A={},N=w.attributes,D=0,z=T.getAttributes();for(let F in z)if(z[F].location>=0){let O=N[F];O===void 0&&(F==="instanceMatrix"&&g.instanceMatrix&&(O=g.instanceMatrix),F==="instanceColor"&&g.instanceColor&&(O=g.instanceColor));let W={};W.attribute=O,O&&O.data&&(W.data=O.data),A[F]=W,D++}r.attributes=A,r.attributesNum=D,r.index=v}function M(){let g=r.newAttributes;for(let w=0,T=g.length;w<T;w++)g[w]=0}function x(g){m(g,0)}function m(g,w){let T=r.newAttributes,v=r.enabledAttributes,A=r.attributeDivisors;T[g]=1,v[g]===0&&(i.enableVertexAttribArray(g),v[g]=1),A[g]!==w&&(i.vertexAttribDivisor(g,w),A[g]=w)}function _(){let g=r.newAttributes,w=r.enabledAttributes;for(let T=0,v=w.length;T<v;T++)w[T]!==g[T]&&(i.disableVertexAttribArray(T),w[T]=0)}function y(g,w,T,v,A,N,D){D===!0?i.vertexAttribIPointer(g,w,T,A,N):i.vertexAttribPointer(g,w,T,v,A,N)}function S(g,w,T,v){M();let A=v.attributes,N=T.getAttributes(),D=w.defaultAttributeValues;for(let z in N){let F=N[z];if(F.location>=0){let H=A[z];if(H===void 0&&(z==="instanceMatrix"&&g.instanceMatrix&&(H=g.instanceMatrix),z==="instanceColor"&&g.instanceColor&&(H=g.instanceColor)),H!==void 0){let O=H.normalized,W=H.itemSize,X=t.get(H);if(X===void 0)continue;let k=X.buffer,J=X.type,j=X.bytesPerElement,dt=J===i.INT||J===i.UNSIGNED_INT||H.gpuType===qa;if(H.isInterleavedBufferAttribute){let V=H.data,K=V.isInterleavedBuffer===!0?V.stride:V.itemSize,xt=H.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let pt=0;pt<F.locationSize;pt++)m(F.location+pt,V.meshPerAttribute);g.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let pt=0;pt<F.locationSize;pt++)x(F.location+pt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let pt=0;pt<F.locationSize;pt++)y(F.location+pt,W/F.locationSize,J,O,K*j,(xt+W/F.locationSize*pt)*j,dt)}else{if(H.isInstancedBufferAttribute){for(let V=0;V<F.locationSize;V++)m(F.location+V,H.meshPerAttribute);g.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let V=0;V<F.locationSize;V++)x(F.location+V);i.bindBuffer(i.ARRAY_BUFFER,k);for(let V=0;V<F.locationSize;V++)y(F.location+V,W/F.locationSize,J,O,W*j,W/F.locationSize*V*j,dt)}}else if(D!==void 0){let O=D[z];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(F.location,O);break;case 3:i.vertexAttrib3fv(F.location,O);break;case 4:i.vertexAttrib4fv(F.location,O);break;default:i.vertexAttrib1fv(F.location,O)}}}}_()}function C(){I();for(let g in n){let w=n[g];for(let T in w){let v=w[T];for(let A in v){let N=v[A];for(let D in N)h(N[D].object),delete N[D];delete v[A]}}delete n[g]}}function P(g){if(n[g.id]===void 0)return;let w=n[g.id];for(let T in w){let v=w[T];for(let A in v){let N=v[A];for(let D in N)h(N[D].object),delete N[D];delete v[A]}}delete n[g.id]}function E(g){for(let w in n){let T=n[w];for(let v in T){let A=T[v];if(A[g.id]===void 0)continue;let N=A[g.id];for(let D in N)h(N[D].object),delete N[D];delete A[g.id]}}}function R(g){for(let w in n){let T=n[w],v=g.isInstancedMesh===!0?g.id:0,A=T[v];if(A!==void 0){for(let N in A){let D=A[N];for(let z in D)h(D[z].object),delete D[z];delete A[N]}delete T[v],Object.keys(T).length===0&&delete n[w]}}}function I(){L(),o=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:L,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfObject:R,releaseStatesOfProgram:E,initAttributes:M,enableAttribute:x,disableUnusedAttributes:_}}function a1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function l1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ri&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Bn&&E!==ii&&!R&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:S,maxSamples:C,samples:P}}function c1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ln,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,M=f.clipIntersection,x=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let _=r?0:n,y=_*4,S=m.clippingState||null;l.value=S,S=h(p,u,y,d);for(let C=0;C!==y;++C)S[C]=e[C];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let M=f!==null?f.length:0,x=null;if(M!==0){if(x=l.value,p!==!0||x===null){let m=d+M*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let y=0,S=d;y!==M;++y,S+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(x,S),x[S+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}var ho=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:xs});r.uniforms.tEquirect.value=e;let o=new Vt(s,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=En),new nr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Cf=256,h1=3,u1=20,Qf=256,jf=16,f1=3,d1=new Y,p1=new re,Il=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new nr(1,10,null),this._boxMesh=new Vt(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=d1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(p1));let x=new nr(n,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cf,ih(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===sr?this._setSize(t.image.length===0?Cf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pf(t,!1,!1),n=Math.log2(t)-h1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ys||t.mapping===sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=If()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=m1(),this._integrationMaterial=g1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-f1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Qf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=x1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Pf(i,t,e){return new ho(i,{minFilter:Di,generateMipmaps:t,type:si,colorSpace:Cr,depthBuffer:e})}function uo(i,t,e){return new xi({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Je,blending:xs,depthTest:!1,depthWrite:!1})}function m1(){return uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qf}u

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
	`)}function g1(){return uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function x1(){return uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u1}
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
	`)}function If(){return uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lf(){return uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Va||d===Wa)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let M=new ho(p.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Va||d===Wa,M=d===ys||d===sr;if(p||M){let x=e.get(u),m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Il(i)),x=p?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let _=u.image;return p&&_&&_.height>0||M&&_&&l(_)?(n===null&&(n=new Il(i)),x=p?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,d){return d===Va?u.mapping=ys:d===Wa&&(u.mapping=sr),u}function l(u){let d=0,p=6;for(let M=0;M<p;M++)u[M]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function y1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("WebGLRenderer: "+n+" extension not supported."),s}}}function M1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let M=r.get(p);M&&(t.remove(M),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(p){let M=p.attributes;for(let x in M)t.update(M[x],i.ARRAY_BUFFER)}function f(p){let M=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let _=M!==null?M.array.length:x.array.length/3-1,y=x.count>=65535?Fr:Ur,S=new y(Math.ceil(_/3)*6,1),C=S.array;if(M!==null){let E=M.array;m=M.version;for(let R=0,I=0;R<_;R+=3){let L=E[R+0],g=E[R+1],w=E[R+2];C[I++]=L,C[I++]=g,C[I++]=g,C[I++]=w,C[I++]=w,C[I++]=L}}else{m=x.version;for(let E=0,R=0;E<_;E+=3){let I=E+0,L=E+1,g=E+2;C[R++]=I,C[R++]=L,C[R++]=L,C[R++]=g,C[R++]=g,C[R++]=I}}S.version=m;let P=r.get(p);P&&t.remove(P),r.set(p,S)}function u(p){let M=r.get(p);if(M){let x=p.index;x!==null&&M.version<x.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let M=s[p].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function v1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let M=0;for(let x=0;x<d;x++)M+=u[x];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function b1(i,t,e){let n=new WeakMap,s=new Xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let I=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),M===!0&&(y=3);let S=a.attributes.position.count*y,C=1;S>t.maxTextureSize&&(C=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let P=new Float32Array(S*C*4*f),E=new Nr(P,S,C,f);E.type=ii,E.needsUpdate=!0;let R=y*4;for(let L=0;L<f;L++){let g=x[L],w=m[L],T=_[L],v=S*C*4*L;for(let A=0;A<g.count;A++){let N=A*R;d===!0&&(s.fromBufferAttribute(g,A),P[v+N+0]=s.x,P[v+N+1]=s.y,P[v+N+2]=s.z,P[v+N+3]=0),p===!0&&(s.fromBufferAttribute(w,A),P[v+N+4]=s.x,P[v+N+5]=s.y,P[v+N+6]=s.z,P[v+N+7]=0),M===!0&&(s.fromBufferAttribute(T,A),P[v+N+8]=s.x,P[v+N+9]=s.y,P[v+N+10]=s.z,P[v+N+11]=T.itemSize===4?s.w:1)}}u={count:f,texture:E,size:new Ct(S,C)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function E1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var T1={[Oc]:"LINEAR_TONE_MAPPING",[Uc]:"REINHARD_TONE_MAPPING",[Fc]:"CINEON_TONE_MAPPING",[Bc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Gc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function w1(i,t,e,n,s,r){let o=new Dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new he;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let f=new Aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Vt(h,f),d=new er(-1,1,1,-1,0,1),p=null,M=null,x=!1,m,_=null,y=[],S=!1;this.setSize=function(C,P){o.setSize(C,P),a!==null&&a.setSize(C,P),l!==null&&l.setSize(C,P);for(let E=0;E<y.length;E++){let R=y[E];R.setSize&&R.setSize(C,P)}},this.setEffects=function(C){y=C,S=y.length>0&&y[0].isRenderPass===!0;let P=o.width,E=o.height;y.length>0&&a===null&&(a=new Dn(P,E,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(P,E,{type:si,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(I=>I.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Li(P,E),r===!0&&(c.format=Ni,c.type=Ms)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let I=0;I<y.length;I++){let L=y[I];L.setSize&&L.setSize(P,E),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(C,P){if(x||C.toneMapping===Yn&&y.length===0)return!1;if(_=P,P!==null){let E=P.width,R=P.height;(o.width!==E||o.height!==R)&&this.setSize(E,R)}return S===!1&&C.setRenderTarget(o),m=C.toneMapping,C.toneMapping=Yn,!0},this.hasRenderPass=function(){return S},this.end=function(C,P){C.toneMapping=m,x=!0;let E=o,R=a;for(let I=0;I<y.length;I++){let L=y[I];L.enabled!==!1&&(L.render(C,R,E,P),L.needsSwap!==!1&&(E=R,R=R===a?l:a))}if(p!==C.outputColorSpace||M!==C.toneMapping){p=C.outputColorSpace,M=C.toneMapping,f.defines={},we.getTransfer(p)===Oe&&(f.defines.SRGB_TRANSFER="");let I=T1[M];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,C.setRenderTarget(_),C.render(u,d),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var td=new Tn,ed=new Li(1,1),nd=new Vr(1),id=new Nr,sd=new ga,rd=new Gr,Df=[],Nf=[],Of=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dl(i,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function A1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function I1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),sn(e,n)}}function L1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),sn(e,n)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Of.set(n),i.uniformMatrix4fv(this.addr,!1,Of),sn(e,n)}}function N1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function B1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Nl(i){return i.version===0&&(i.compareFunction=jc,i.needsUpdate=!0),i}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nl(ed):r=td,e.setTexture2D(t||r,s)}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sd,s)}function W1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nl(nd):r=rd,e.setTextureCube(t||r,s)}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||id,s)}function q1(i){switch(i){case 5126:return A1;case 35664:return R1;case 35665:return C1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return N1;case 35667:case 35671:return O1;case 35668:case 35672:return U1;case 35669:case 35673:return F1;case 5125:return B1;case 36294:return z1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}function Y1(i,t){i.uniform1fv(this.addr,t)}function Z1(i,t){let e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function $1(i,t){let e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function J1(i,t){let e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function K1(i,t){let e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q1(i,t){let e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function j1(i,t){let e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tx(i,t){i.uniform1iv(this.addr,t)}function ex(i,t){i.uniform2iv(this.addr,t)}function nx(i,t){i.uniform3iv(this.addr,t)}function ix(i,t){i.uniform4iv(this.addr,t)}function sx(i,t){i.uniform1uiv(this.addr,t)}function rx(i,t){i.uniform2uiv(this.addr,t)}function ox(i,t){i.uniform3uiv(this.addr,t)}function ax(i,t){i.uniform4uiv(this.addr,t)}function lx(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nl(ed):o=td;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function cx(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sd,r[o])}function hx(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nl(nd):o=rd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ux(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||id,r[o])}function fx(i){switch(i){case 5126:return Y1;case 35664:return Z1;case 35665:return $1;case 35666:return J1;case 35674:return K1;case 35675:return Q1;case 35676:return j1;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}var _h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=q1(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fx(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Bf(i,t){i.seq.push(t),i.map[t.id]=t}function dx(i,t,e){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),o=gh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bf(e,c===void 0?new _h(a,i,t):new yh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Mh(a),Bf(e,f)),e=f}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);dx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var px=37297,mx=0;function gx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Hf=new de;function xx(i){we._getMatrix(Hf,we.workingColorSpace,i);let t=`mat3( ${Hf.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gx(i.getShaderSource(t),a)}else return r}function _x(i,t){let e=xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[Oc]:"Linear",[Uc]:"Reinhard",[Fc]:"Cineon",[Bc]:"ACESFilmic",[Hc]:"AgX",[Gc]:"Neutral",[zc]:"Custom"};function Mx(i,t){let e=yx[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new Y;function vx(){we.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function bx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function co(i){return i!==""}function kf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(Tx,wx)}function wx(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(Ax,Rx)}function Rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Cx={[to]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function Px(i){return Cx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ix={[sr]:"ENVMAP_MODE_REFRACTION"};function Lx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ix[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dx={[Nc]:"ENVMAP_BLENDING_MULTIPLY",[rf]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function Nx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ox(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Px(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lx(e),f=Nx(e),u=Sx(e),d=bx(r),p=s.createProgram(),M,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(co).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(co).join(`
`),x.length>0&&(x+=`
`)):(M=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),x=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Me.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,_x("linearToOutputTexel",e.outputColorSpace),vx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),o=vh(o),o=kf(o,e),o=Vf(o,e),a=vh(a),a=kf(a,e),a=Vf(a,e),o=Wf(o),a=Wf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=m+M+o,y=m+x+a,S=zf(s,s.VERTEX_SHADER,_),C=zf(s,s.FRAGMENT_SHADER,y);s.attachShader(p,S),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function P(L){if(i.debug.checkShaderErrors){let g=s.getProgramInfoLog(p)||"",w=s.getShaderInfoLog(S)||"",T=s.getShaderInfoLog(C)||"",v=g.trim(),A=w.trim(),N=T.trim(),D=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,C);else{let F=Gf(s,S,"vertex"),H=Gf(s,C,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+v+`
`+F+`
`+H)}else v!==""?se("WebGLProgram: Program Info Log:",v):(A===""||N==="")&&(z=!1);z&&(L.diagnostics={runnable:D,programLog:v,vertexShader:{log:A,prefix:M},fragmentShader:{log:N,prefix:x}})}s.deleteShader(S),s.deleteShader(C),E=new or(s,p),R=Ex(s,p)}let E;this.getUniforms=function(){return E===void 0&&P(this),E};let R;this.getAttributes=function(){return R===void 0&&P(this),R};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,px)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}var Ux=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bh(t),e.set(t,n)),n}},bh=class{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}};function Fx(i){return i===ns||i===oo||i===ao}function Bx(i,t,e,n,s,r){let o=new Or,a=new Sh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(E){return l.add(E),E===0?"uv":`uv${E}`}function p(E,R,I,L,g,w){let T=L.fog,v=g.geometry,A=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,N=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,D=t.get(E.envMap||A,N),z=u[E.type],F=n.precision;E.precision!==null&&(F=n.getMaxPrecision(E.precision),F!==E.precision&&se("WebGLProgram.getParameters:",E.precision,"not supported, using",F,"instead."));let H=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,O=H!==void 0?H.length:0,W=0;v.morphAttributes.position!==void 0&&(W=1),v.morphAttributes.normal!==void 0&&(W=2),v.morphAttributes.color!==void 0&&(W=3);let X,k,J,j;if(z){let Nt=yi[z];X=Nt.vertexShader,k=Nt.fragmentShader}else{X=E.vertexShader,k=E.fragmentShader;let Nt=a.getVertexShaderStage(E),Ue=a.getFragmentShaderStage(E);a.update(E,Nt,Ue),J=Nt.id,j=Ue.id}let dt=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),K=g.isInstancedMesh===!0,xt=g.isBatchedMesh===!0,pt=!!E.map,ft=!!E.matcap,bt=!!D,tt=bt&&D.isPMREMTexture===!0,Mt=!!E.aoMap,vt=!!E.lightMap,ut=!!E.bumpMap&&E.wireframe===!1,St=!!E.normalMap,Ft=!!E.displacementMap,Et=!!E.emissiveMap,Yt=!!E.metalnessMap,Ht=!!E.roughnessMap,Bt=E.anisotropy>0,Z=E.clearcoat>0,ve=E.diffuseRoughness>0,ue=E.dispersion>0,Kt=E.retroreflectivity>0,It=E.iridescence>0,Ce=E.sheen>0,Zt=E.transmission>0,ie=Bt&&!!E.anisotropyMap,G=Z&&!!E.clearcoatMap,U=Z&&!!E.clearcoatNormalMap,it=Z&&!!E.clearcoatRoughnessMap,Q=ve&&!!E.diffuseRoughnessMap,et=It&&!!E.iridescenceMap,mt=It&&!!E.iridescenceThicknessMap,yt=Ce&&!!E.sheenColorMap,ot=Ce&&!!E.sheenRoughnessMap,at=!!E.specularMap,_t=!!E.specularColorMap,q=!!E.specularIntensityMap,gt=Zt&&!!E.transmissionMap,ht=Zt&&!!E.thicknessMap,Pt=!!E.gradientMap,wt=!!E.alphaMap,Rt=E.alphaTest>0,Gt=!!E.alphaHash,me=!!E.extensions,At=Yn;E.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(At=i.toneMapping);let ee=tt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,ye={shaderID:z,shaderType:E.type,shaderName:E.name,vertexShader:X,fragmentShader:k,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:j,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:F,batching:xt,batchingColor:xt&&g._colorsTexture!==null,instancing:K,instancingColor:K&&g.instanceColor!==null,instancingMorph:K&&g.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:pt,matcap:ft,envMap:bt,envMapMode:bt&&D.mapping,envMapPMREM:tt,envMapMaxLod:tt?ee.length-1:null,envMapSize:tt?ee[0].width:null,aoMap:Mt,lightMap:vt,bumpMap:ut,normalMap:St,displacementMap:Ft,emissiveMap:Et,normalMapObjectSpace:St&&E.normalMapType===cf,normalMapTangentSpace:St&&E.normalMapType===Jc,packedNormalMap:St&&E.normalMapType===Jc&&Fx(E.normalMap.format),metalnessMap:Yt,roughnessMap:Ht,anisotropy:Bt,anisotropyMap:ie,clearcoat:Z,clearcoatMap:G,clearcoatNormalMap:U,clearcoatRoughnessMap:it,diffuseRoughness:ve,diffuseRoughnessMap:Q,dispersion:ue,retroreflection:Kt,iridescence:It,iridescenceMap:et,iridescenceThicknessMap:mt,sheen:Ce,sheenColorMap:yt,sheenRoughnessMap:ot,specularMap:at,specularColorMap:_t,specularIntensityMap:q,transmission:Zt,transmissionMap:gt,thicknessMap:ht,gradientMap:Pt,opaque:E.transparent===!1&&E.blending===ts&&E.alphaToCoverage===!1,alphaMap:wt,alphaTest:Rt,alphaHash:Gt,combine:E.combine,mapUv:pt&&d(E.map.channel),aoMapUv:Mt&&d(E.aoMap.channel),lightMapUv:vt&&d(E.lightMap.channel),bumpMapUv:ut&&d(E.bumpMap.channel),normalMapUv:St&&d(E.normalMap.channel),displacementMapUv:Ft&&d(E.displacementMap.channel),emissiveMapUv:Et&&d(E.emissiveMap.channel),metalnessMapUv:Yt&&d(E.metalnessMap.channel),roughnessMapUv:Ht&&d(E.roughnessMap.channel),anisotropyMapUv:ie&&d(E.anisotropyMap.channel),clearcoatMapUv:G&&d(E.clearcoatMap.channel),clearcoatNormalMapUv:U&&d(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&d(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&d(E.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(E.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(E.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(E.sheenColorMap.channel),sheenRoughnessMapUv:ot&&d(E.sheenRoughnessMap.channel),specularMapUv:at&&d(E.specularMap.channel),specularColorMapUv:_t&&d(E.specularColorMap.channel),specularIntensityMapUv:q&&d(E.specularIntensityMap.channel),transmissionMapUv:gt&&d(E.transmissionMap.channel),thicknessMapUv:ht&&d(E.thicknessMap.channel),alphaMapUv:wt&&d(E.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(St||Bt),vertexNormals:!!v.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!v.attributes.uv&&(pt||wt),fog:!!T,useFog:E.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||v.attributes.normal===void 0&&St===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:V,skinning:g.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:W,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:w.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:pt&&E.map.isVideoTexture===!0&&we.getTransfer(E.map.colorSpace)===Oe,decodeVideoTextureEmissive:Et&&E.emissiveMap.isVideoTexture===!0&&we.getTransfer(E.emissiveMap.colorSpace)===Oe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ke,flipSided:E.side===Je,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:me&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&E.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function M(E){let R=[];if(E.shaderID?R.push(E.shaderID):(R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)R.push(I),R.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(x(R,E),m(R,E),R.push(i.outputColorSpace)),R.push(E.customProgramCacheKey),R.join()}function x(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapPMREM),E.push(R.envMapMaxLod),E.push(R.envMapSize),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.diffuseRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.numSunLights),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numSunLightShadows),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbes),E.push(R.numLightProbeGrids),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function m(E,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),E.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),E.push(o.mask)}function _(E){let R=u[E.type],I;if(R){let L=yi[R];I=wf.clone(L.uniforms)}else I=E.uniforms;return I}function y(E,R){let I=h.get(R);return I!==void 0?++I.usedTimes:(I=new Ox(i,R,E,s),c.push(I),h.set(R,I)),I}function S(E){if(--E.usedTimes===0){let R=c.indexOf(E);c[R]=c[c.length-1],c.pop(),h.delete(E.cacheKey),E.destroy()}}function C(E){a.remove(E)}function P(){a.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:_,acquireProgram:y,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:P}}function zx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,M,x,m){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:x,group:m},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=o(u),_.groupOrder=M,_.renderOrder=u.renderOrder,_.z=x,_.group=m),t++,_}function l(u,d,p,M,x,m,_){_.reversedDepth===!0&&(x=-x);let y=a(u,d,p,M,x,m);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(u,d,p,M,x,m){let _=a(u,d,p,M,x,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||Hx),n.length>1&&n.sort(d||qf),s.length>1&&s.sort(d||qf)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Gx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Yf,i.set(n,[o])):s>=r.length?(o=new Yf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new re};break;case"SpotLight":e={position:new Y,direction:new Y,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function Vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Wx=0;function Xx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qx(i){let t=new kx,e=Vx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let s=new Y,r=new Le,o=new Le;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,M=0,x=0,m=0,_=0,y=0,S=0,C=0,P=0,E=0,R=0,I=0,L=0;c.sort(Xx);for(let w=0,T=c.length;w<T;w++){let v=c[w],A=v.color,N=v.intensity,D=v.distance,z=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===ns?z=v.shadow.map.texture:z=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)h+=A.r*N,f+=A.g*N,u+=A.b*N;else if(v.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(v.sh.coefficients[F],N);L++}else if(v.isSunLight){let F=t.get(v);if(F.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let H=v.shadow,O=e.get(v);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=O,n.sunShadowMap[p]=z;let W=H.getViewportCount();for(let X=0;X<W;X++)n.sunShadowMatrix[M+X]=H.getMatrix(X),n.sunShadowCascade[M+X]=H._cascadeData[X];M+=W,p++}n.sun[d]=F,d++}else if(v.isDirectionalLight){let F=t.get(v);if(F.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let H=v.shadow,O=e.get(v);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.directionalShadow[x]=O,n.directionalShadowMap[x]=z,n.directionalShadowMatrix[x]=v.shadow.matrix,C++}n.directional[x]=F,x++}else if(v.isSpotLight){let F=t.get(v);F.position.setFromMatrixPosition(v.matrixWorld),F.color.copy(A).multiplyScalar(N),F.distance=D,F.coneCos=Math.cos(v.angle),F.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),F.decay=v.decay,n.spot[_]=F;let H=v.shadow;if(v.map&&(n.spotLightMap[R]=v.map,R++,H.updateMatrices(v),v.castShadow&&I++),n.spotLightMatrix[_]=H.matrix,v.castShadow){let O=e.get(v);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=z,E++}_++}else if(v.isRectAreaLight){let F=t.get(v);F.color.copy(A).multiplyScalar(N),F.halfWidth.set(v.width*.5,0,0),F.halfHeight.set(0,v.height*.5,0),n.rectArea[y]=F,y++}else if(v.isPointLight){let F=t.get(v);if(F.color.copy(v.color).multiplyScalar(v.intensity),F.distance=v.distance,F.decay=v.decay,v.castShadow){let H=v.shadow,O=e.get(v);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=v.shadow.matrix,P++}n.point[m]=F,m++}else if(v.isHemisphereLight){let F=t.get(v);F.skyColor.copy(v.color).multiplyScalar(N),F.groundColor.copy(v.groundColor).multiplyScalar(N),n.hemi[S]=F,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let g=n.hash;(g.sunLength!==d||g.directionalLength!==x||g.pointLength!==m||g.spotLength!==_||g.rectAreaLength!==y||g.hemiLength!==S||g.numSunShadows!==p||g.numDirectionalShadows!==C||g.numPointShadows!==P||g.numSpotShadows!==E||g.numSpotMaps!==R||g.numLightProbes!==L)&&(n.sun.length=d,n.directional.length=x,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+R-I,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=L,g.sunLength=d,g.directionalLength=x,g.pointLength=m,g.spotLength=_,g.rectAreaLength=y,g.hemiLength=S,g.numSunShadows=p,g.numDirectionalShadows=C,g.numPointShadows=P,g.numSpotShadows=E,g.numSpotMaps=R,g.numLightProbes=L,n.version=Wx++)}function l(c,h){let f=0,u=0,d=0,p=0,M=0,x=0,m=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let S=c[_];if(S.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),u++}else if(S.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let C=n.rectArea[M];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),M++}else if(S.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Zf(i){let t=new qx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zf(i),t.set(s,[a])):r>=o.length?(a=new Zf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`,Jx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Kx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],$f=new Le,lo=new Y,xh=new Y;function Qx(i,t,e){let n=new ms,s=new Ct,r=new Ct,o=new Xe,a=new Ra,l=new Ca,c={},h=e.maxTextureSize,f={[ji]:Je,[Je]:ji,[Ke]:Ke},u=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Zx,fragmentShader:$x}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new he;p.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Vt(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let m=this.type;this.render=function(P,E,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;this.type===zu&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let I=i.getRenderTarget(),L=i.getActiveCubeFace(),g=i.getActiveMipmapLevel(),w=i.state;w.setBlending(xs),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let T=m!==this.type;T&&E.traverse(function(v){v.material&&(Array.isArray(v.material)?v.material.forEach(A=>A.needsUpdate=!0):v.material.needsUpdate=!0)});for(let v=0,A=P.length;v<A;v++){let N=P[v],D=N.shadow;if(D===void 0){se("WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let z=D.getFrameExtents();s.multiply(z),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,D.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||T===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ir){if(N.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Dn(s.x,s.y,{format:ns,type:si,minFilter:En,magFilter:En,generateMipmaps:!1}),D.map.texture.name=N.name+".shadowMap",D.map.depthTexture=new Li(s.x,s.y,ii),D.map.depthTexture.name=N.name+".shadowMapDepth",D.map.depthTexture.format=Pi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=un,D.map.depthTexture.magFilter=un}else N.isPointLight?(D.map=new ho(s.x),D.map.depthTexture=new Vr(s.x,ni)):(D.map=new Dn(s.x,s.y),D.map.depthTexture=new Li(s.x,s.y,ni)),D.map.depthTexture.name=N.name+".shadowMap",D.map.depthTexture.format=Pi,this.type===to?(D.map.depthTexture.compareFunction=F?Qc:Kc,D.map.depthTexture.minFilter=En,D.map.depthTexture.magFilter=En):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=un,D.map.depthTexture.magFilter=un);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let H=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();N.isPointLight!==!0&&D.updateMatrices(N,R);let O=D.camera.layers.mask&4294967294?D.camera.layers:R.layers;for(let W=0;W<H;W++){let X=D.getCamera(W);if(N.isPointLight){let k=D.camera,J=D.matrix,j=N.distance||k.far;j!==k.far&&(k.far=j,k.updateProjectionMatrix()),lo.setFromMatrixPosition(N.matrixWorld),k.position.copy(lo),xh.copy(k.position),xh.add(Jx[W]),k.up.copy(Kx[W]),k.lookAt(xh),k.updateMatrixWorld(),J.makeTranslation(-lo.x,-lo.y,-lo.z),$f.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),D._frustum.setFromProjectionMatrix($f,k.coordinateSystem,k.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,W),i.clear();else{W===0&&(i.setRenderTarget(D.map),i.clear());let k=D.getViewport(W);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),w.viewport(o)}n=D.getFrustum(W),S(E,R,X,N,O,this.type)}D.isPointLightShadow!==!0&&this.type===ir&&_(D,R),D.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(I,L,g)};function _(P,E){let R=t.update(M);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null?P.mapPass=new Dn(s.x,s.y,{format:ns,type:si}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),u.uniforms.shadow_pass.value=P.map.depthTexture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(E,null,R,u,M,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(E,null,R,d,M,null)}function y(P,E,R,I){let L=null,g=R.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(g!==void 0)L=g;else if(L=R.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let w=L.uuid,T=E.uuid,v=c[w];v===void 0&&(v={},c[w]=v);let A=v[T];A===void 0&&(A=L.clone(),v[T]=A,E.addEventListener("dispose",C)),L=A}if(L.visible=E.visible,L.wireframe=E.wireframe,I===ir?L.side=E.shadowSide!==null?E.shadowSide:E.side:L.side=E.shadowSide!==null?E.shadowSide:f[E.side],L.alphaMap=E.alphaMap,L.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,L.map=E.map,L.clipShadows=E.clipShadows,L.clippingPlanes=E.clippingPlanes,L.clipIntersection=E.clipIntersection,L.displacementMap=E.displacementMap,L.displacementScale=E.displacementScale,L.displacementBias=E.displacementBias,L.wireframeLinewidth=E.wireframeLinewidth,L.linewidth=E.linewidth,R.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let w=i.properties.get(L);w.light=R}return L}function S(P,E,R,I,L,g){if(P.visible===!1)return;if(P.layers.test(L)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&g===ir)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,P.matrixWorld);let v=t.update(P),A=P.material;if(Array.isArray(A)){let N=v.groups;for(let D=0,z=N.length;D<z;D++){let F=N[D],H=A[F.materialIndex];if(H&&H.visible){let O=y(P,H,I,g);P.onBeforeShadow(i,P,E,R,v,O,F),i.renderBufferDirect(R,null,v,O,P,F),P.onAfterShadow(i,P,E,R,v,O,F)}}}else if(A.visible){let N=y(P,A,I,g);P.onBeforeShadow(i,P,E,R,v,N,null),i.renderBufferDirect(R,null,v,N,P,null),P.onAfterShadow(i,P,E,R,v,N,null)}}let T=P.children;for(let v=0,A=T.length;v<A;v++)S(T[v],E,R,I,L,g)}function C(P){P.target.removeEventListener("dispose",C);for(let R in c){let I=c[R],L=P.target.uuid;L in I&&(I[L].dispose(),delete I[L])}}}function jx(i,t){function e(){let q=!1,gt=new Xe,ht=null,Pt=new Xe(0,0,0,0);return{setMask:function(wt){ht!==wt&&!q&&(i.colorMask(wt,wt,wt,wt),ht=wt)},setLocked:function(wt){q=wt},setClear:function(wt,Rt,Gt,me,At){At===!0&&(wt*=me,Rt*=me,Gt*=me),gt.set(wt,Rt,Gt,me),Pt.equals(gt)===!1&&(i.clearColor(wt,Rt,Gt,me),Pt.copy(gt))},reset:function(){q=!1,ht=null,Pt.set(-1,0,0,0)}}}function n(){let q=!1,gt=!1,ht=null,Pt=null,wt=null;return{setReversed:function(Rt){if(gt!==Rt){let Gt=t.get("EXT_clip_control");Rt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),gt=Rt;let me=wt;wt=null,this.setClear(me)}},getReversed:function(){return gt},setTest:function(Rt){Rt?V(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Rt){ht!==Rt&&!q&&(i.depthMask(Rt),ht=Rt)},setFunc:function(Rt){if(gt&&(Rt=yf[Rt]),Pt!==Rt){switch(Rt){case ra:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=Rt}},setLocked:function(Rt){q=Rt},setClear:function(Rt){wt!==Rt&&(wt=Rt,gt&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){q=!1,ht=null,Pt=null,wt=null,gt=!1}}}function s(){let q=!1,gt=null,ht=null,Pt=null,wt=null,Rt=null,Gt=null,me=null,At=null;return{setTest:function(ee){q||(ee?V(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(ee){gt!==ee&&!q&&(i.stencilMask(ee),gt=ee)},setFunc:function(ee,ye,Nt){(ht!==ee||Pt!==ye||wt!==Nt)&&(i.stencilFunc(ee,ye,Nt),ht=ee,Pt=ye,wt=Nt)},setOp:function(ee,ye,Nt){(Rt!==ee||Gt!==ye||me!==Nt)&&(i.stencilOp(ee,ye,Nt),Rt=ee,Gt=ye,me=Nt)},setLocked:function(ee){q=ee},setClear:function(ee){At!==ee&&(i.clearStencil(ee),At=ee)},reset:function(){q=!1,gt=null,ht=null,Pt=null,wt=null,Rt=null,Gt=null,me=null,At=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],M=null,x=!1,m=null,_=null,y=null,S=null,C=null,P=null,E=null,R=new re(0,0,0),I=0,L=!1,g=null,w=null,T=null,v=null,A=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,z=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=z>=2);let H=null,O={},W=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),k=new Xe().fromArray(W),J=new Xe().fromArray(X);function j(q,gt,ht,Pt){let wt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(q,Rt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<ht;Gt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(gt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Rt}let dt={};dt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Ws),ut(!1),St(Cc),V(i.CULL_FACE),Mt(xs);function V(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function K(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function xt(q,gt){return u[q]!==gt?(i.bindFramebuffer(q,gt),u[q]=gt,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function pt(q,gt){let ht=p,Pt=!1;if(q){ht=d.get(gt),ht===void 0&&(ht=[],d.set(gt,ht));let wt=q.textures;if(ht.length!==wt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Gt=wt.length;Rt<Gt;Rt++)ht[Rt]=i.COLOR_ATTACHMENT0+Rt;ht.length=wt.length,Pt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(ht)}function ft(q){return M!==q?(i.useProgram(q),M=q,!0):!1}let bt={[_s]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};bt[Vu]=i.MIN,bt[Wu]=i.MAX;let tt={[Xu]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ju]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[ef]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(q,gt,ht,Pt,wt,Rt,Gt,me,At,ee){if(q===xs){x===!0&&(K(i.BLEND),x=!1);return}if(x===!1&&(V(i.BLEND),x=!0),q!==Hu){if(q!==m||ee!==L){if((_!==_s||C!==_s)&&(i.blendEquation(i.FUNC_ADD),_=_s,C=_s),ee)switch(q){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",q);break}else switch(q){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pc:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",q);break}y=null,S=null,P=null,E=null,R.set(0,0,0),I=0,m=q,L=ee}return}wt=wt||gt,Rt=Rt||ht,Gt=Gt||Pt,(gt!==_||wt!==C)&&(i.blendEquationSeparate(bt[gt],bt[wt]),_=gt,C=wt),(ht!==y||Pt!==S||Rt!==P||Gt!==E)&&(i.blendFuncSeparate(tt[ht],tt[Pt],tt[Rt],tt[Gt]),y=ht,S=Pt,P=Rt,E=Gt),(me.equals(R)===!1||At!==I)&&(i.blendColor(me.r,me.g,me.b,At),R.copy(me),I=At),m=q,L=!1}function vt(q,gt){q.side===Ke?K(i.CULL_FACE):V(i.CULL_FACE);let ht=q.side===Je;gt&&(ht=!ht),ut(ht),q.blending===ts&&q.transparent===!1?Mt(xs):Mt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Pt=q.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Et(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(q){g!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),g=q)}function St(q){q!==Fu?(V(i.CULL_FACE),q!==w&&(q===Cc?i.cullFace(i.BACK):q===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),w=q}function Ft(q){q!==T&&(D&&i.lineWidth(q),T=q)}function Et(q,gt,ht){q?(V(i.POLYGON_OFFSET_FILL),(v!==gt||A!==ht)&&(v=gt,A=ht,o.getReversed()&&(gt=-gt,ht=-ht),i.polygonOffset(gt,ht))):K(i.POLYGON_OFFSET_FILL)}function Yt(q){q?V(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Ht(q){q===void 0&&(q=i.TEXTURE0+N-1),H!==q&&(i.activeTexture(q),H=q)}function Bt(q,gt,ht){ht===void 0&&(H===null?ht=i.TEXTURE0+N-1:ht=H);let Pt=O[ht];Pt===void 0&&(Pt={type:void 0,texture:void 0},O[ht]=Pt),(Pt.type!==q||Pt.texture!==gt)&&(H!==ht&&(i.activeTexture(ht),H=ht),i.bindTexture(q,gt||dt[q]),Pt.type=q,Pt.texture=gt)}function Z(){let q=O[H];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(q){ce("WebGLState:",q)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(q){ce("WebGLState:",q)}}function Kt(){try{i.texSubImage2D(...arguments)}catch(q){ce("WebGLState:",q)}}function It(){try{i.texSubImage3D(...arguments)}catch(q){ce("WebGLState:",q)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(q){ce("WebGLState:",q)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(q){ce("WebGLState:",q)}}function ie(){try{i.texStorage2D(...arguments)}catch(q){ce("WebGLState:",q)}}function G(){try{i.texStorage3D(...arguments)}catch(q){ce("WebGLState:",q)}}function U(){try{i.texImage2D(...arguments)}catch(q){ce("WebGLState:",q)}}function it(){try{i.texImage3D(...arguments)}catch(q){ce("WebGLState:",q)}}function Q(q){return f[q]!==void 0?f[q]:i.getParameter(q)}function et(q,gt){f[q]!==gt&&(i.pixelStorei(q,gt),f[q]=gt)}function mt(q){k.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),k.copy(q))}function yt(q){J.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),J.copy(q))}function ot(q,gt){let ht=c.get(gt);ht===void 0&&(ht=new WeakMap,c.set(gt,ht));let Pt=ht.get(q);Pt===void 0&&(Pt=i.getUniformBlockIndex(gt,q.name),i.uniformBlockBinding(gt,Pt,Pt),ht.set(q,Pt))}function at(q,gt,ht){let wt=c.get(gt).get(q);l[wt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ht),l[wt]=ht)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},H=null,O={},u={},l={},d=new WeakMap,p=[],M=null,x=!1,m=null,_=null,y=null,S=null,C=null,P=null,E=null,R=new re(0,0,0),I=0,L=!1,g=null,w=null,T=null,v=null,A=null,k.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:K,bindFramebuffer:xt,drawBuffers:pt,useProgram:ft,setBlending:Mt,setMaterial:vt,setFlipSided:ut,setCullFace:St,setLineWidth:Ft,setPolygonOffset:Et,setScissorTest:Yt,activeTexture:Ht,bindTexture:Bt,unbindTexture:Z,compressedTexImage2D:ve,compressedTexImage3D:ue,texImage2D:U,texImage3D:it,pixelStorei:et,getParameter:Q,updateUBOMapping:ot,uniformBlockBinding:at,texStorage2D:ie,texStorage3D:G,texSubImage2D:Kt,texSubImage3D:It,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Zt,scissor:mt,viewport:yt,reset:_t}}function t_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,M=new FinalizationRegistry(G=>p.delete(G)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,U){return x?new OffscreenCanvas(G,U):Lr("canvas")}function _(G,U,it){let Q=1,et=ie(G);if((et.width>it||et.height>it)&&(Q=it/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let mt=Math.floor(Q*et.width),yt=Math.floor(Q*et.height);u===void 0&&(u=m(mt,yt));let ot=U?m(mt,yt):u;return ot.width=mt,ot.height=yt,ot.getContext("2d").drawImage(G,0,0,mt,yt),se("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+mt+"x"+yt+")."),ot}else return"data"in G&&se("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),G;return G}function y(G){return G.generateMipmaps}function S(G){i.generateMipmap(G)}function C(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(G,U,it,Q,et,mt=!1){if(G!==null){if(i[G]!==void 0)return i[G];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let yt;Q&&(yt=t.get("EXT_texture_norm16"),yt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=U;if(U===i.RED&&(it===i.FLOAT&&(ot=i.R32F),it===i.HALF_FLOAT&&(ot=i.R16F),it===i.UNSIGNED_BYTE&&(ot=i.R8),it===i.UNSIGNED_SHORT&&yt&&(ot=yt.R16_EXT),it===i.SHORT&&yt&&(ot=yt.R16_SNORM_EXT)),U===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(ot=i.R8UI),it===i.UNSIGNED_SHORT&&(ot=i.R16UI),it===i.UNSIGNED_INT&&(ot=i.R32UI),it===i.BYTE&&(ot=i.R8I),it===i.SHORT&&(ot=i.R16I),it===i.INT&&(ot=i.R32I)),U===i.RG&&(it===i.FLOAT&&(ot=i.RG32F),it===i.HALF_FLOAT&&(ot=i.RG16F),it===i.UNSIGNED_BYTE&&(ot=i.RG8),it===i.UNSIGNED_SHORT&&yt&&(ot=yt.RG16_EXT),it===i.SHORT&&yt&&(ot=yt.RG16_SNORM_EXT)),U===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(ot=i.RG8UI),it===i.UNSIGNED_SHORT&&(ot=i.RG16UI),it===i.UNSIGNED_INT&&(ot=i.RG32UI),it===i.BYTE&&(ot=i.RG8I),it===i.SHORT&&(ot=i.RG16I),it===i.INT&&(ot=i.RG32I)),U===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),it===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),it===i.UNSIGNED_INT&&(ot=i.RGB32UI),it===i.BYTE&&(ot=i.RGB8I),it===i.SHORT&&(ot=i.RGB16I),it===i.INT&&(ot=i.RGB32I)),U===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),it===i.UNSIGNED_INT&&(ot=i.RGBA32UI),it===i.BYTE&&(ot=i.RGBA8I),it===i.SHORT&&(ot=i.RGBA16I),it===i.INT&&(ot=i.RGBA32I)),U===i.RGB&&(it===i.UNSIGNED_SHORT&&yt&&(ot=yt.RGB16_EXT),it===i.SHORT&&yt&&(ot=yt.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),U===i.RGBA){let at=mt?Pr:we.getTransfer(et);it===i.FLOAT&&(ot=i.RGBA32F),it===i.HALF_FLOAT&&(ot=i.RGBA16F),it===i.UNSIGNED_BYTE&&(ot=at===Oe?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&yt&&(ot=yt.RGBA16_EXT),it===i.SHORT&&yt&&(ot=yt.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function E(G,U){let it;return G?U===null||U===ni||U===Ms?it=i.DEPTH24_STENCIL8:U===ii?it=i.DEPTH32F_STENCIL8:U===rr&&(it=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===ni||U===Ms?it=i.DEPTH_COMPONENT24:U===ii?it=i.DEPTH_COMPONENT32F:U===rr&&(it=i.DEPTH_COMPONENT16),it}function R(G,U){return y(G)===!0||G.isFramebufferTexture&&G.minFilter!==un&&G.minFilter!==En?Math.log2(Math.max(U.width,U.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?U.mipmaps.length:1}function I(G){let U=new WeakRef(G);n.get(G).__ref=U,p.add(U),M.register(G,U,U)}function L(G){let U=n.get(G).__ref;U!==void 0&&(p.delete(U),M.unregister(U))}function g(G){T(G.target)}function w(G){v(G.target)}function T(G){G.removeEventListener("dispose",g),L(G),N(G),G.isVideoTexture&&h.delete(G),G.isHTMLTexture&&f.delete(G)}function v(G){G.removeEventListener("dispose",w),L(G),z(G)}function A(){for(let G of p){let U=G.deref();U!==void 0&&(U.isRenderTarget===!0?v(U):T(U))}p.clear(),f.clear()}function N(G){let U=n.get(G);if(U.__webglInit===void 0)return;let it=G.source,Q=d.get(it);if(Q){let et=Q[U.__cacheKey];et.usedTimes--,et.usedTimes===0&&D(G),Object.keys(Q).length===0&&d.delete(it)}n.remove(G)}function D(G){let U=n.get(G);i.deleteTexture(U.__webglTexture);let it=G.source,Q=d.get(it);delete Q[U.__cacheKey],o.memory.textures--}function z(G){let U=n.get(G);U.__depthDisposeCallback&&U.__depthDisposeCallback();let it=G.depthTexture;if(it&&it.renderTarget===G&&T(it),G.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(U.__webglFramebuffer[et]))for(let mt=0;mt<U.__webglFramebuffer[et].length;mt++)i.deleteFramebuffer(U.__webglFramebuffer[et][mt]);else i.deleteFramebuffer(U.__webglFramebuffer[et]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[et])}else{if(Array.isArray(U.__webglFramebuffer))for(let et=0;et<U.__webglFramebuffer.length;et++)i.deleteFramebuffer(U.__webglFramebuffer[et]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let et=0;et<U.__webglColorRenderbuffer.length;et++)U.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[et]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let Q=G.textures;for(let et=0,mt=Q.length;et<mt;et++){let yt=n.get(Q[et]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(Q[et])}n.remove(G)}let F=0;function H(){F=0}function O(){return F}function W(G){F=G}function X(){let G=F;return G>=s.maxTextures&&se("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,G}function k(G){let U=[];return U.push(G.wrapS),U.push(G.wrapT),U.push(G.wrapR||0),U.push(G.magFilter),U.push(G.minFilter),U.push(G.anisotropy),U.push(G.internalFormat),U.push(G.format),U.push(G.type),U.push(G.generateMipmaps),U.push(G.mipmapsAutoUpdate),U.push(G.premultiplyAlpha),U.push(G.flipY),U.push(G.unpackAlignment),U.push(G.colorSpace),U.join()}function J(G,U){let it=n.get(G);if(G.isVideoTexture&&Ce(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&it.__version!==G.version){let Q=G.image;if(Q===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(it,G,U);return}}else G.isExternalTexture&&(it.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+U)}function j(G,U){let it=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&it.__version!==G.version){vt(it,G,U);return}else G.isExternalTexture&&(it.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+U)}function dt(G,U){let it=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&it.__version!==G.version){vt(it,G,U);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+U)}function V(G,U){let it=n.get(G);if(G.version>0&&it.__version!==G.version){ut(it,G,U);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+U)}let K={[Xs]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},xt={[un]:i.NEAREST,[af]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},pt={[uf]:i.NEVER,[jc]:i.ALWAYS,[ff]:i.LESS,[Kc]:i.LEQUAL,[df]:i.EQUAL,[Qc]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function ft(G,U){if(U.type===ii&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===En||U.magFilter===Xa||U.magFilter===eo||U.magFilter===Di||U.minFilter===En||U.minFilter===Xa||U.minFilter===eo||U.minFilter===Di)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,K[U.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,K[U.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,K[U.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,xt[U.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,xt[U.minFilter]),U.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,pt[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===un||U.minFilter!==eo&&U.minFilter!==Di||U.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(G,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function bt(G,U){let it=!1;G.__webglInit===void 0&&(G.__webglInit=!0,U.addEventListener("dispose",g),I(U));let Q=U.source,et=d.get(Q);et===void 0&&(et={},d.set(Q,et));let mt=k(U);if(mt!==G.__cacheKey){et[mt]===void 0&&(et[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,it=!0),et[mt].usedTimes++;let yt=et[G.__cacheKey];yt!==void 0&&(et[G.__cacheKey].usedTimes--,yt.usedTimes===0&&D(U)),G.__cacheKey=mt,G.__webglTexture=et[mt].texture}return it}function tt(G,U,it){return Math.floor(Math.floor(G/it)/U)}function Mt(G,U,it,Q){let mt=G.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,it,Q,U.data);else{mt.sort((q,gt)=>q.start-gt.start);let yt=0;for(let q=1;q<mt.length;q++){let gt=mt[yt],ht=mt[q],Pt=gt.start+gt.count,wt=tt(ht.start,U.width,4),Rt=tt(gt.start,U.width,4);ht.start<=Pt+1&&wt===Rt&&tt(ht.start+ht.count-1,U.width,4)===wt?gt.count=Math.max(gt.count,ht.start+ht.count-gt.start):(++yt,mt[yt]=ht)}mt.length=yt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let q=0,gt=mt.length;q<gt;q++){let ht=mt[q],Pt=Math.floor(ht.start/4),wt=Math.ceil(ht.count/4),Rt=Pt%U.width,Gt=Math.floor(Pt/U.width),me=wt,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,Rt,Gt,me,At,it,Q,U.data)}G.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function vt(G,U,it){let Q=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(Q=i.TEXTURE_3D);let et=bt(G,U),mt=U.source;e.bindTexture(Q,G.__webglTexture,i.TEXTURE0+it);let yt=n.get(mt);if(mt.version!==yt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&U.image instanceof ImageBitmap)===!1){let At=we.getPrimaries(we.workingColorSpace),ee=U.colorSpace===Oi?null:we.getPrimaries(U.colorSpace),ye=U.colorSpace===Oi||At===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}e.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment);let at=_(U.image,!1,s.maxTextureSize);at=Zt(U,at);let _t=r.convert(U.format,U.colorSpace),q=r.convert(U.type),gt=P(U.internalFormat,_t,q,U.normalized,U.colorSpace,U.isVideoTexture);ft(Q,U);let ht,Pt=U.mipmaps,wt=U.isVideoTexture!==!0,Rt=yt.__version===void 0||et===!0,Gt=mt.dataReady,me=R(U,at);if(U.isDepthTexture)gt=E(U.format===Ni,U.type),Rt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,gt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,gt,at.width,at.height,0,_t,q,null));else if(U.isDataTexture)if(Pt.length>0){wt&&Rt&&e.texStorage2D(i.TEXTURE_2D,me,gt,Pt[0].width,Pt[0].height);for(let At=0,ee=Pt.length;At<ee;At++)ht=Pt[At],wt?Gt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,ht.width,ht.height,_t,q,ht.data):e.texImage2D(i.TEXTURE_2D,At,gt,ht.width,ht.height,0,_t,q,ht.data);U.generateMipmaps=!1}else wt?(Rt&&e.texStorage2D(i.TEXTURE_2D,me,gt,at.width,at.height),Gt&&Mt(U,at,_t,q)):e.texImage2D(i.TEXTURE_2D,0,gt,at.width,at.height,0,_t,q,at.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){wt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,gt,Pt[0].width,Pt[0].height,at.depth);for(let At=0,ee=Pt.length;At<ee;At++)if(ht=Pt[At],U.format!==ri)if(_t!==null)if(wt){if(Gt)if(U.layerUpdates.size>0){let ye=hh(ht.width,ht.height,U.format,U.type);for(let Nt of U.layerUpdates){let Ue=ht.data.subarray(Nt*ye/ht.data.BYTES_PER_ELEMENT,(Nt+1)*ye/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,Nt,ht.width,ht.height,1,_t,Ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,ht.width,ht.height,at.depth,_t,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,gt,ht.width,ht.height,at.depth,0,ht.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,ht.width,ht.height,at.depth,_t,q,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,gt,ht.width,ht.height,at.depth,0,_t,q,ht.data);U.layerUpdates.size>0&&U.clearLayerUpdates()}else{wt&&Rt&&e.texStorage2D(i.TEXTURE_2D,me,gt,Pt[0].width,Pt[0].height);for(let At=0,ee=Pt.length;At<ee;At++)ht=Pt[At],U.format!==ri?_t!==null?wt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,ht.width,ht.height,_t,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,At,gt,ht.width,ht.height,0,ht.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Gt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,ht.width,ht.height,_t,q,ht.data):e.texImage2D(i.TEXTURE_2D,At,gt,ht.width,ht.height,0,_t,q,ht.data)}else if(U.isDataArrayTexture)if(wt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,gt,at.width,at.height,at.depth),Gt)if(U.layerUpdates.size>0){let At=hh(at.width,at.height,U.format,U.type);for(let ee of U.layerUpdates){let ye=at.data.subarray(ee*At/at.data.BYTES_PER_ELEMENT,(ee+1)*At/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,at.width,at.height,1,_t,q,ye)}U.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,_t,q,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,at.width,at.height,at.depth,0,_t,q,at.data);else if(U.isData3DTexture)wt?(Rt&&e.texStorage3D(i.TEXTURE_3D,me,gt,at.width,at.height,at.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,_t,q,at.data)):e.texImage3D(i.TEXTURE_3D,0,gt,at.width,at.height,at.depth,0,_t,q,at.data);else if(U.isFramebufferTexture){if(Rt)if(wt)e.texStorage2D(i.TEXTURE_2D,me,gt,at.width,at.height);else{let At=at.width,ee=at.height;for(let ye=0;ye<me;ye++)e.texImage2D(i.TEXTURE_2D,ye,gt,At,ee,0,_t,q,null),At>>=1,ee>>=1}}else if(U.isHTMLTexture){if("texElementImage2D"in i){let At=i.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),at.parentNode!==At){At.appendChild(at),f.add(U),At.onpaint=ee=>{let ye=ee.changedElements;for(let Nt of f)ye.includes(Nt.image)&&(Nt.needsUpdate=!0)},At.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let ye=i.RGBA,Nt=i.RGBA,Ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ye,Nt,Ue,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(wt&&Rt){let At=ie(Pt[0]);e.texStorage2D(i.TEXTURE_2D,me,gt,At.width,At.height)}for(let At=0,ee=Pt.length;At<ee;At++)ht=Pt[At],wt?Gt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,_t,q,ht):e.texImage2D(i.TEXTURE_2D,At,gt,_t,q,ht);U.generateMipmaps=!1}else if(wt){if(Rt){let At=ie(at);e.texStorage2D(i.TEXTURE_2D,me,gt,At.width,At.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,q,at)}else e.texImage2D(i.TEXTURE_2D,0,gt,_t,q,at);y(U)&&U.mipmapsAutoUpdate===!0&&S(Q),yt.__version=mt.version,U.onUpdate&&U.onUpdate(U)}G.__version=U.version}function ut(G,U,it){if(U.image.length!==6)return;let Q=bt(G,U),et=U.source;e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+it);let mt=n.get(et);if(et.version!==mt.__version||Q===!0){e.activeTexture(i.TEXTURE0+it);let yt=we.getPrimaries(we.workingColorSpace),ot=U.colorSpace===Oi?null:we.getPrimaries(U.colorSpace),at=U.colorSpace===Oi||yt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let _t=U.isCompressedTexture||U.image[0].isCompressedTexture,q=U.image[0]&&U.image[0].isDataTexture,gt=[];for(let Nt=0;Nt<6;Nt++)!_t&&!q?gt[Nt]=_(U.image[Nt],!0,s.maxCubemapSize):gt[Nt]=q?U.image[Nt].image:U.image[Nt],gt[Nt]=Zt(U,gt[Nt]);let ht=gt[0],Pt=r.convert(U.format,U.colorSpace),wt=r.convert(U.type),Rt=P(U.internalFormat,Pt,wt,U.normalized,U.colorSpace),Gt=U.isVideoTexture!==!0,me=mt.__version===void 0||Q===!0,At=et.dataReady,ee=R(U,ht);ft(i.TEXTURE_CUBE_MAP,U);let ye;if(U.isDepthTexture){if(Rt=E(U.format===Ni,U.type),me)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,ht.width,ht.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,ht.width,ht.height,0,Pt,wt,null)}else if(_t){Gt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Rt,ht.width,ht.height);for(let Nt=0;Nt<6;Nt++){ye=gt[Nt].mipmaps;for(let Ue=0;Ue<ye.length;Ue++){let an=ye[Ue];U.format!==ri?Pt!==null?Gt?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ue,0,0,an.width,an.height,Pt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ue,Rt,an.width,an.height,0,an.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ue,0,0,an.width,an.height,Pt,wt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ue,Rt,an.width,an.height,0,Pt,wt,an.data)}}}else{if(ye=U.mipmaps,Gt&&me){ye.length>0&&ee++;let Nt=ie(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Rt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(q){Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,gt[Nt].width,gt[Nt].height,Pt,wt,gt[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,gt[Nt].width,gt[Nt].height,0,Pt,wt,gt[Nt].data);for(let Ue=0;Ue<ye.length;Ue++){let Bi=ye[Ue].image[Nt].image;Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ue+1,0,0,Bi.width,Bi.height,Pt,wt,Bi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ue+1,Rt,Bi.width,Bi.height,0,Pt,wt,Bi.data)}}else{Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Pt,wt,gt[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,Pt,wt,gt[Nt]);for(let Ue=0;Ue<ye.length;Ue++){let an=ye[Ue];Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ue+1,0,0,Pt,wt,an.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ue+1,Rt,Pt,wt,an.image[Nt])}}}y(U)&&U.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),mt.__version=et.version,U.onUpdate&&U.onUpdate(U)}G.__version=U.version}function St(G,U,it,Q,et,mt){let yt=r.convert(it.format,it.colorSpace),ot=r.convert(it.type),at=P(it.internalFormat,yt,ot,it.normalized,it.colorSpace),_t=n.get(U),q=n.get(it);if(q.__renderTarget=U,!_t.__hasExternalTextures){let gt=Math.max(1,U.width>>mt),ht=Math.max(1,U.height>>mt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,mt,at,gt,ht,U.depth,0,yt,ot,null):e.texImage2D(et,mt,at,gt,ht,0,yt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,G),It(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,et,q.__webglTexture,0,Kt(U)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,et,q.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(G,U,it){if(i.bindRenderbuffer(i.RENDERBUFFER,G),U.depthBuffer){let Q=U.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,mt=E(U.stencilBuffer,et),yt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;It(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(U),mt,U.width,U.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(U),mt,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,mt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,G)}else{let Q=U.textures;for(let et=0;et<Q.length;et++){let mt=Q[et],yt=r.convert(mt.format,mt.colorSpace),ot=r.convert(mt.type),at=P(mt.internalFormat,yt,ot,mt.normalized,mt.colorSpace);It(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(U),at,U.width,U.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(U),at,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,at,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(G,U,it){let Q=U.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,G),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(U.depthTexture);et.__renderTarget=U;let mt=Q?U.depthTexture.image[0]:U.depthTexture.image;(!et.__webglTexture||mt.width!==U.width||mt.height!==U.height)&&(mt.width=U.width,mt.height=U.height,U.depthTexture.needsUpdate=!0),Q?V(U.depthTexture,0):J(U.depthTexture,0);let yt=et.__webglTexture,ot=Kt(U),at=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,_t=U.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(U.depthTexture.format===Pi)It(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,at,yt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,_t,at,yt,0);else if(U.depthTexture.format===Ni)It(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,at,yt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,_t,at,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(G){let U=n.get(G),it=G.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==G.depthTexture){let Q=G.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),Q){let et=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),U.__depthDisposeCallback=et}U.__boundDepthTexture=Q}if(G.depthTexture&&!U.__autoAllocateDepthBuffer)if(it)for(let Q=0;Q<6;Q++)Et(U.__webglFramebuffer[Q],G,Q);else G.texture.mipmaps.length>0?Et(U.__webglFramebuffer[0],G,0):Et(U.__webglFramebuffer,G,0);else if(it){U.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[Q]),U.__webglDepthbuffer[Q]===void 0)U.__webglDepthbuffer[Q]=i.createRenderbuffer(),Ft(U.__webglDepthbuffer[Q],G,!1);else{let et=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=U.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,mt)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),Ft(U.__webglDepthbuffer,G,!1);else{let et=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(G,U,it){let Q=n.get(G);U!==void 0&&St(Q.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&Yt(G)}function Bt(G){let U=G.texture,it=n.get(G),Q=n.get(U);G.addEventListener("dispose",w),I(G);let et=G.textures,mt=G.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=U.version,o.memory.textures++),mt){it.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(U.mipmaps.length>0){it.__webglFramebuffer[ot]=[];for(let at=0;at<U.mipmaps.length;at++)it.__webglFramebuffer[ot][at]=i.createFramebuffer()}else it.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(U.mipmaps.length>0){it.__webglFramebuffer=[];for(let ot=0;ot<U.mipmaps.length;ot++)it.__webglFramebuffer[ot]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(yt)for(let ot=0,at=et.length;ot<at;ot++){let _t=n.get(et[ot]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(G.samples>0&&It(G)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let ot=0;ot<et.length;ot++){let at=et[ot];it.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[ot]);let _t=r.convert(at.format,at.colorSpace),q=r.convert(at.type),gt=P(at.internalFormat,_t,q,at.normalized,at.colorSpace,G.isXRRenderTarget===!0),ht=Kt(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,gt,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,it.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(it.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ft(i.TEXTURE_CUBE_MAP,U);for(let ot=0;ot<6;ot++)if(U.mipmaps.length>0)for(let at=0;at<U.mipmaps.length;at++)St(it.__webglFramebuffer[ot][at],G,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,at);else St(it.__webglFramebuffer[ot],G,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);y(U)?S(i.TEXTURE_CUBE_MAP):U.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let ot=0,at=et.length;ot<at;ot++){let _t=et[ot],q=n.get(_t),gt=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(gt=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,q.__webglTexture),ft(gt,_t),St(it.__webglFramebuffer,G,_t,i.COLOR_ATTACHMENT0+ot,gt,0),y(_t)&&S(gt)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(ot=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Q.__webglTexture),ft(ot,U),U.mipmaps.length>0)for(let at=0;at<U.mipmaps.length;at++)St(it.__webglFramebuffer[at],G,U,i.COLOR_ATTACHMENT0,ot,at);else St(it.__webglFramebuffer,G,U,i.COLOR_ATTACHMENT0,ot,0);y(U)?S(ot):U.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&Yt(G)}function Z(G){let U=G.textures;for(let it=0,Q=U.length;it<Q;it++){let et=U[it];if(y(et)&&et.mipmapsAutoUpdate===!0){let mt=C(G),yt=n.get(et).__webglTexture;e.bindTexture(mt,yt),S(mt),e.unbindTexture()}}}let ve=[];function ue(G){if(G.samples>0){if(It(G)===!1){let U=G.textures,it=G.width,Q=G.height,et=i.COLOR_BUFFER_BIT,mt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(G),ot=U.length>1;if(ot)for(let _t=0;_t<U.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<U.length;_t++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let q=n.get(U[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,it,Q,0,0,it,Q,et,i.NEAREST),l===!0&&(ve.length=0,ve.push(i.COLOR_ATTACHMENT0+_t),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&ve.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let _t=0;_t<U.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let q=n.get(U[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let U=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function Kt(G){return Math.min(s.maxSamples,G.samples)}function It(G){let U=n.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Ce(G){let U=o.render.frame;h.get(G)!==U&&(h.set(G,U),G.update())}function Zt(G,U){let it=G.colorSpace,Q=G.format,et=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||it!==Cr&&it!==Oi&&(we.getTransfer(it)===Oe?(Q!==ri||et!==Bn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",it)),U}function ie(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=H,this.getTextureUnits=O,this.setTextureUnits=W,this.setTexture2D=J,this.setTexture2DArray=j,this.setTexture3D=dt,this.setTextureCube=V,this.rebindTextures=Ht,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=It,this.dispose=A}function e_(i,t){function e(n,s=Oi){let r,o=we.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===Zc)return i.RGB;if(n===ri)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===$c)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===ja||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===oo||n===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return r.COMPRESSED_R11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl||n===Ml||n===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===bl||n===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===wl||n===ao||n===Al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xi({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,M=typeof XRWebGLBinding<"u",x=new Eh,m={},_=e.getContextAttributes(),y=null,S=null,C=[],P=[],E=new Ct,R=null,I=null,L=new hn;L.viewport=new Xe;let g=new hn;g.viewport=new Xe;let w=[L,g],T=new Ha,v=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=C[k];return J===void 0&&(J=new $s,C[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=C[k];return J===void 0&&(J=new $s,C[k]=J),J.getGripSpace()},this.getHand=function(k){let J=C[k];return J===void 0&&(J=new $s,C[k]=J),J.getHandSpace()};function N(k){let J=P.indexOf(k.inputSource);if(J===-1)return;let j=C[J];j!==void 0&&(j.update(k.inputSource,k.frame,c||o),j.dispatchEvent({type:k.type,data:k.inputSource}))}function D(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",z);for(let k=0;k<C.length;k++){let J=P[k];J!==null&&(P[k]=null,C[k].disconnect(J))}v=null,A=null,x.reset();for(let k in m)delete m[k];if(t.setRenderTarget(y),d=null,u=null,f=null,s=null,S=null,X.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),I!==null){let k=I.camera;k.fov=I.fov,k.zoom=I.zoom,k.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",D),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,dt=null,V=null;_.depth&&(V=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=_.stencil?Ni:Pi,dt=_.stencil?Ms:ni);let K={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(K),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Dn(u.textureWidth,u.textureHeight,{format:ri,type:Bn,depthTexture:new Li(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Dn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),X.setContext(s),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(k){for(let J=0;J<k.removed.length;J++){let j=k.removed[J],dt=P.indexOf(j);dt>=0&&(P[dt]=null,C[dt].disconnect(j))}for(let J=0;J<k.added.length;J++){let j=k.added[J],dt=P.indexOf(j);if(dt===-1){for(let K=0;K<C.length;K++)if(K>=P.length){P.push(j),dt=K;break}else if(P[K]===null){P[K]=j,dt=K;break}if(dt===-1)break}let V=C[dt];V&&V.connect(j)}}function F(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let J=k.near,j=k.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(j=x.depthFar)),T.near=g.near=L.near=J,T.far=g.far=L.far=j,(v!==T.near||A!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),v=T.near,A=T.far),T.layers.mask=k.layers.mask|6,L.layers.mask=T.layers.mask&-5,g.layers.mask=T.layers.mask&-3;let dt=k.parent,V=T.cameras;F(T,dt);for(let K=0;K<V.length;K++)F(V[K],dt);T.projectionMatrix.copy(L.projectionMatrix),T.projectionMatrixInverse.copy(L.projectionMatrixInverse),I===null&&k.isPerspectiveCamera&&(I={camera:k,fov:k.fov,zoom:k.zoom}),H(k,T,dt)};function H(k,J,j){j===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(j.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ys*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(T)},this.getCameraTexture=function(k){return m[k]};let O=null;function W(k,J){if(h=J.getViewerPose(c||o),p=J,h!==null){let j=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let dt=!1;j.length!==T.cameras.length&&(T.cameras.length=0,dt=!0);for(let pt=0;pt<j.length;pt++){let ft=j[pt],bt=null;if(d!==null)bt=d.getViewport(ft);else{let Mt=f.getViewSubImage(u,ft);bt=Mt.viewport,pt===0&&(t.setRenderTargetTextures(S,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(S))}let tt=w[pt];tt===void 0&&(tt=new hn,tt.layers.enable(pt),tt.viewport=new Xe,w[pt]=tt),tt.matrix.fromArray(ft.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ft.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(bt.x,bt.y,bt.width,bt.height),pt===0&&(T.matrix.copy(tt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),dt===!0&&T.cameras.push(tt)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let pt=f.getDepthInformation(j[0]);pt&&pt.isValid&&pt.texture&&x.init(pt,s.renderState)}if(V&&V.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let pt=0;pt<j.length;pt++){let ft=j[pt].camera;if(ft){let bt=m[ft];bt||(bt=new Wr,m[ft]=bt);let tt=f.getCameraImage(ft);bt.sourceTexture=tt}}}}for(let j=0;j<C.length;j++){let dt=P[j],V=C[j];dt!==null&&V!==void 0&&V.update(dt,J,c||o)}O&&O(k,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let X=new Jf;X.setAnimationLoop(W),this.setAnimationLoop=function(k){O=k},this.dispose=function(){}}},s_=new Le,od=new de;od.set(-1,0,0,0,1,0,0,0,1);function r_(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,ah(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,_,y,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&d(x,m,S)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),M(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,_,y):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Je&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Je&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,S=_.envMapRotation;y&&(x.envMap.value=y,x.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(od),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,_,y){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=y*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,_){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function M(x,m){let _=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o_(i,t,e,n){let s={},r={};function o(_,y){let S=y.program;n.uniformBlockBinding(_,S,s[_.id])}function a(_,y){let S=s[_.id];S===void 0&&(p(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",x));let C=y.program;n.updateUBOMapping(_,C);let P=t.render.frame;r[_.id]!==P&&(c(_),r[_.id]=P)}function l(_){let y=i.createBuffer(),S=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],S=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let P=0,E=S.length;P<E;P++){let R=S[P];if(Array.isArray(R))for(let I=0,L=R.length;I<L;I++)h(R[I],P,I,C);else h(R,P,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,S,C){if(u(_,y,S,C)===!0){let P=_.__offset,E=_.value;if(Array.isArray(E)){let R=0;for(let I=0;I<E.length;I++){let L=E[I],g=M(L,!0);f(L,_.__data,R),R+=g.storage/Float32Array.BYTES_PER_ELEMENT}}else f(E,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,_.__data)}}function f(_,y,S){typeof _=="number"||typeof _=="boolean"?y[S]=_:_.isMatrix3?(y[S]=_.elements[0],y[S+1]=_.elements[1],y[S+2]=_.elements[2],y[S+3]=0,y[S+4]=_.elements[3],y[S+5]=_.elements[4],y[S+6]=_.elements[5],y[S+7]=0,y[S+8]=_.elements[6],y[S+9]=_.elements[7],y[S+10]=_.elements[8],y[S+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-S),S):_.toArray(y,S)}function u(_,y,S,C){let P=_.value,E=y+"_"+S;if(Array.isArray(P)){C[E]===void 0&&(C[E]=[]);let R=C[E],I=!1;for(let L=0;L<P.length;L++)d(P[L],R,L)===!0&&(I=!0);return I}return d(P,C,E)}function d(_,y,S){if(y[S]===void 0)return typeof _=="number"||typeof _=="boolean"?y[S]=_:ArrayBuffer.isView(_)?y[S]=_.slice():y[S]=_.clone(),!0;{let C=y[S];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return y[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function p(_){let y=_.uniforms,S=0,C=16;for(let E=0,R=y.length;E<R;E++){let I=Array.isArray(y[E])?y[E]:[y[E]];for(let L=0,g=I.length;L<g;L++){let w=I[L],T=Array.isArray(w.value)?w.value:[w.value],v=Array.isArray(y[E])||Array.isArray(w.value),A=S;for(let D=0,z=T.length;D<z;D++){let F=T[D],H=M(F,v),O=S%C,W=O%H.boundary,X=O+W;S+=W,X!==0&&C-X<H.storage&&(S+=C-X),D===0&&(A=S),S+=H.storage}let N=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new N((S-A)/Float32Array.BYTES_PER_ELEMENT),w.__offset=A}}let P=S%C;return P>0&&(S+=C-P),_.__size=S,_.__cache={},this}function M(_,y){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):se("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(_){let y=_.target;y.removeEventListener("dispose",x),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function l_(){return _i===null&&(_i=new _a(a_,16,16,ns,si),_i.name="DFG_LUT",_i.minFilter=En,_i.magFilter=En,_i.wrapS=hi,_i.wrapT=hi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Ll=class{constructor(t={}){let{canvas:e=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let M=d,x=new Set([Ka,Ja,$a]),m=new Set([Bn,ni,rr,Ms,Ya,Za]),_=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,P=null,E=[],R=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,g=!1,w=null,T=null,v=null,A=null;this._outputColorSpace=pn;let N=0,D=0,z=null,F=-1,H=null,O=new Xe,W=new Xe,X=null,k=new re(0),J=0,j=e.width,dt=e.height,V=1,K=null,xt=null,pt=new Xe(0,0,j,dt),ft=new Xe(0,0,j,dt),bt=!1,tt=new ms,Mt=new ya,vt=!1,ut=!1,St=new Le,Ft=new Y,Et=new Xe,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function Bt(){return z===null?V:1}let Z=n;function ve(B,$){return e.getContext(B,$)}let ue,Kt,It,Ce,Zt,ie,G,U,it,Q,et,mt,yt,ot,at,_t,q,gt,ht,Pt,wt,Rt,Gt;try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ka}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",ye,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),Z===null){let $="webgl2";if(Z=ve($,B),Z===null)throw ve($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(B){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ce("WebGLRenderer: "+B.message),B}function me(){ue=new y1(Z),ue.init(),wt=new e_(Z,ue),Kt=new l1(Z,ue,t,wt),It=new jx(Z,ue),Kt.reversedDepthBuffer&&u&&It.buffers.depth.setReversed(!0),T=Z.createFramebuffer(),v=Z.createFramebuffer(),A=Z.createFramebuffer(),Ce=new S1(Z),Zt=new zx,ie=new t_(Z,ue,It,Zt,Kt,wt,Ce),G=new _1(L),U=new Ep(Z),Rt=new o1(Z,U),it=new M1(Z,U,Ce,Rt),Q=new E1(Z,it,U,Rt,Ce),gt=new b1(Z,Kt,ie),at=new c1(Zt),et=new Bx(L,G,ue,Kt,Rt,at),mt=new r_(L,Zt),yt=new Gx,ot=new Yx(ue),q=new r1(L,G,It,Q,p,l),_t=new Qx(L,Q,Kt),Gt=new o_(Z,Ce,Kt,It),ht=new a1(Z,ue,Ce),Pt=new v1(Z,ue,Ce),Ce.programs=et.programs,L.capabilities=Kt,L.extensions=ue,L.properties=Zt,L.renderLists=yt,L.shadowMap=_t,L.state=It,L.info=Ce}M!==Bn&&(I=new w1(M,e.width,e.height,a,s,r));let At=new Th(L,Z);this.xr=At,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let B=ue.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=ue.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(B){B!==void 0&&(V=B,this.setSize(j,dt,!1))},this.getSize=function(B){return B.set(j,dt)},this.setSize=function(B,$,ct=!0){if(At.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}j=B,dt=$,e.width=Math.floor(B*V),e.height=Math.floor($*V),ct===!0&&(e.style.width=B+"px",e.style.height=$+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,B,$)},this.getDrawingBufferSize=function(B){return B.set(j*V,dt*V).floor()},this.setDrawingBufferSize=function(B,$,ct){j=B,dt=$,V=ct,e.width=Math.floor(B*ct),e.height=Math.floor($*ct),this.setViewport(0,0,B,$)},this.setEffects=function(B){if(M===Bn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let $=0;$<B.length;$++)if(B[$].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(O)},this.getViewport=function(B){return B.copy(pt)},this.setViewport=function(B,$,ct,st){B.isVector4?pt.set(B.x,B.y,B.z,B.w):pt.set(B,$,ct,st),It.viewport(O.copy(pt).multiplyScalar(Bt()).round())},this.getScissor=function(B){return B.copy(ft)},this.setScissor=function(B,$,ct,st){B.isVector4?ft.set(B.x,B.y,B.z,B.w):ft.set(B,$,ct,st),It.scissor(W.copy(ft).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(B){It.setScissorTest(bt=B)},this.setOpaqueSort=function(B){K=B},this.setTransparentSort=function(B){xt=B},this.getClearColor=function(B){return B.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(B=!0,$=!0,ct=!0){let st=0;if(B){let rt=!1;if(z!==null){let Dt=z.texture.format;rt=x.has(Dt)}if(rt){let Dt=z.texture.type,kt=m.has(Dt),Lt=q.getClearColor(),Ut=q.getClearAlpha(),$t=Lt.r,xe=Lt.g,Ee=Lt.b;kt?(_[0]=$t,_[1]=xe,_[2]=Ee,_[3]=Ut,Z.clearBufferuiv(Z.COLOR,0,_)):(y[0]=$t,y[1]=xe,y[2]=Ee,y[3]=Ut,Z.clearBufferiv(Z.COLOR,0,y))}else st|=Z.COLOR_BUFFER_BIT}$&&(st|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(st|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&Z.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),w=B},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),q.dispose(),yt.dispose(),ot.dispose(),ie.dispose(),Zt.dispose(),G.dispose(),Q.dispose(),it.dispose(),Rt.dispose(),Gt.dispose(),et.dispose(),At.dispose(),At.removeEventListener("sessionstart",Wh),At.removeEventListener("sessionend",Xh),as.stop()};function ee(B){B.preventDefault(),Dr("WebGLRenderer: Context Lost."),g=!0}function ye(){Dr("WebGLRenderer: Context Restored."),g=!1;let B=Ce.autoReset,$=_t.enabled,ct=_t.autoUpdate,st=_t.needsUpdate,rt=_t.type;me(),Ce.autoReset=B,_t.enabled=$,_t.autoUpdate=ct,_t.needsUpdate=st,_t.type=rt}function Nt(B){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ue(B){let $=B.target;$.removeEventListener("dispose",Ue),an($)}function an(B){Bi(B),Zt.remove(B)}function Bi(B){let $=Zt.get(B).programs;$!==void 0&&($.forEach(function(ct){et.releaseProgram(ct)}),B.isShaderMaterial&&et.releaseShaderCache(B))}this.renderBufferDirect=function(B,$,ct,st,rt,Dt){$===null&&($=Yt);let kt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Lt=Qd(B,$,ct,st,rt);It.setMaterial(st,kt);let Ut=ct.index,$t=1;if(st.wireframe===!0){if(Ut=it.getWireframeAttribute(ct),Ut===void 0)return;$t=2}let xe=ct.drawRange,Ee=ct.attributes.position,Wt=xe.start*$t,Te=(xe.start+xe.count)*$t;Dt!==null&&(Wt=Math.max(Wt,Dt.start*$t),Te=Math.min(Te,(Dt.start+Dt.count)*$t)),Ut!==null?(Wt=Math.max(Wt,0),Te=Math.min(Te,Ut.count)):Ee!=null&&(Wt=Math.max(Wt,0),Te=Math.min(Te,Ee.count));let Qe=Te-Wt;if(Qe<0||Qe===1/0)return;Rt.setup(rt,st,Lt,ct,Ut);let ze,Fe=ht;if(Ut!==null&&(ze=U.get(Ut),Fe=Pt,Fe.setIndex(ze)),rt.isMesh)st.wireframe===!0?(It.setLineWidth(st.wireframeLinewidth*Bt()),Fe.setMode(Z.LINES)):Fe.setMode(Z.TRIANGLES);else if(rt.isLine){let xn=st.linewidth;xn===void 0&&(xn=1),It.setLineWidth(xn*Bt()),rt.isLineSegments?Fe.setMode(Z.LINES):rt.isLineLoop?Fe.setMode(Z.LINE_LOOP):Fe.setMode(Z.LINE_STRIP)}else rt.isPoints?Fe.setMode(Z.POINTS):rt.isSprite&&Fe.setMode(Z.TRIANGLES);if(rt.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Fe.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let xn=rt._multiDrawStarts,Xt=rt._multiDrawCounts,Sn=rt._multiDrawCount,Ne=Ut?U.get(Ut).bytesPerElement:1,ls=Zt.get(st).currentProgram.getUniforms();for(let _n=0;_n<Sn;_n++)ls.setValue(Z,"_gl_DrawID",_n),Fe.render(xn[_n]/Ne,Xt[_n])}else if(rt.isInstancedMesh)Fe.renderInstances(Wt,Qe,rt.count);else if(ct.isInstancedBufferGeometry){let xn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Xt=Math.min(ct.instanceCount,xn);Fe.renderInstances(Wt,Qe,Xt)}else Fe.render(Wt,Qe)};function Vh(B,$,ct,st){w!==null&&B.isNodeMaterial&&w.setObject(st,B),vt===!0&&at.setState(B,ct,!1),B.transparent===!0&&B.side===Ke&&B.forceSinglePass===!1?(B.side=Je,B.needsUpdate=!0,pr(B,$,st),B.side=ji,B.needsUpdate=!0,pr(B,$,st),B.side=Ke):pr(B,$,st)}this.compile=function(B,$,ct=null){ct===null&&(ct=B),w!==null&&w.renderStart(B,$,ct),P=ot.get(ct),P.init($),R.push(P),ct.traverseVisible(function(rt){rt.isLight&&rt.layers.test($.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),B!==ct&&B.traverseVisible(function(rt){rt.isLight&&rt.layers.test($.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),P.setupLights(),w!==null&&w.updateLights(P.state.lightsArray),ut=this.localClippingEnabled,vt=at.init(this.clippingPlanes,ut),vt===!0&&at.setGlobalState(this.clippingPlanes,$),w!==null&&_t.render(P.state.shadowsArray,ct,$);let st=new Set;return B.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Dt=rt.material;if(Dt)if(Array.isArray(Dt))for(let kt=0;kt<Dt.length;kt++){let Lt=Dt[kt];Vh(Lt,ct,$,rt),st.add(Lt)}else Vh(Dt,ct,$,rt),st.add(Dt)}),P=R.pop(),w!==null&&w.renderEnd(),st},this.compileAsync=function(B,$,ct=null){let st=this.compile(B,$,ct);return new Promise(rt=>{function Dt(){if(st.forEach(function(kt){let Ut=Zt.get(kt).currentProgram;(Ut===void 0||Ut.isReady())&&st.delete(kt)}),st.size===0){rt(B);return}setTimeout(Dt,10)}ue.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Xl=null;function Jd(B){Xl&&Xl(B)}function Wh(){as.stop()}function Xh(){as.start()}let as=new Jf;as.setAnimationLoop(Jd),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(B){Xl=B,At.setAnimationLoop(B),B===null?as.stop():as.start()},At.addEventListener("sessionstart",Wh),At.addEventListener("sessionend",Xh),this.render=function(B,$){if($!==void 0&&$.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;w!==null&&w.renderStart(B,$);let ct=At.enabled===!0&&At.isPresenting===!0,st=I!==null&&(z===null||ct)&&I.begin(L,z);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera($),$=At.getCamera()),B.isScene===!0&&B.onBeforeRender(L,B,$,z),P=ot.get(B,R.length),P.init($),P.state.textureUnits=ie.getTextureUnits(),R.push(P),St.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Mt.setFromArrayCamera($):tt.setFromProjectionMatrix(St,Xn,$.reversedDepth),ut=this.localClippingEnabled,vt=at.init(this.clippingPlanes,ut),C=yt.get(B,E.length),C.init(),E.push(C),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let kt=L.xr.getDepthSensingMesh();kt!==null&&ql(kt,$,-1/0,L.sortObjects)}ql(B,$,0,L.sortObjects),C.finish(),w!==null&&w.updateLights(P.state.lightsArray),L.sortObjects===!0&&C.sort(K,xt),Ht=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Ht&&q.addToRenderList(C,B),this.info.autoReset===!0&&this.info.reset(),vt===!0&&at.beginShadows();let rt=P.state.shadowsArray;if(_t.render(rt,B,$),vt===!0&&at.endShadows(),(st&&I.hasRenderPass())===!1){let kt=C.opaque,Lt=C.transmissive;if(P.setupLights(),$.isArrayCamera){let Ut=$.cameras;if(Lt.length>0)for(let $t=0,xe=Ut.length;$t<xe;$t++){let Ee=Ut[$t];Yh(kt,Lt,B,Ee)}Ht&&q.render(B);for(let $t=0,xe=Ut.length;$t<xe;$t++){let Ee=Ut[$t];qh(C,B,Ee,Ee.viewport)}}else Lt.length>0&&Yh(kt,Lt,B,$),Ht&&q.render(B),qh(C,B,$)}z!==null&&D===0&&(ie.updateMultisampleRenderTarget(z),ie.updateRenderTargetMipmap(z)),st&&I.end(L),B.isScene===!0&&B.onAfterRender(L,B,$),Rt.resetDefaultState(),F=-1,H=null,R.pop(),R.length>0?(P=R[R.length-1],ie.setTextureUnits(P.state.textureUnits),vt===!0&&at.setGlobalState(L.clippingPlanes,P.state.camera)):P=null,E.pop(),E.length>0?C=E[E.length-1]:C=null,w!==null&&w.renderEnd()};function ql(B,$,ct,st){if(B.visible===!1)return;if(B.layers.test($.layers)){if(B.isGroup)ct=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update($);else if(B.isLight)P.pushLight(B),B.castShadow&&P.pushShadow(B);else if(B.isSprite){let kt=$.isArrayCamera?Mt:tt;if(!B.frustumCulled||B.intersectsFrustum(kt)){st&&Et.setFromMatrixPosition(B.matrixWorld).applyMatrix4(St);let Lt=Q.update(B),Ut=B.material;Ut.visible&&C.push(B,Lt,Ut,ct,Et.z,null,$)}}else if(B.isMesh||B.isLine||B.isPoints){let kt=$.isArrayCamera?Mt:tt;if(!B.frustumCulled||B.intersectsFrustum(kt)){let Lt=Q.update(B),Ut=B.material;if(st&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Et.copy(B.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Et.copy(Lt.boundingSphere.center)),Et.applyMatrix4(B.matrixWorld).applyMatrix4(St)),Array.isArray(Ut)){let $t=Lt.groups;for(let xe=0,Ee=$t.length;xe<Ee;xe++){let Wt=$t[xe],Te=Ut[Wt.materialIndex];Te&&Te.visible&&C.push(B,Lt,Te,ct,Et.z,Wt,$)}}else Ut.visible&&C.push(B,Lt,Ut,ct,Et.z,null,$)}}}let Dt=B.children;for(let kt=0,Lt=Dt.length;kt<Lt;kt++)ql(Dt[kt],$,ct,st)}function qh(B,$,ct,st){let{opaque:rt,transmissive:Dt,transparent:kt}=B;P.setupLightsView(ct),vt===!0&&at.setGlobalState(L.clippingPlanes,ct),st&&It.viewport(O.copy(st)),rt.length>0&&bo(rt,$,ct),Dt.length>0&&bo(Dt,$,ct),kt.length>0&&bo(kt,$,ct),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Yh(B,$,ct,st){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[st.id]===void 0){let Wt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[st.id]=new Dn(1,1,{generateMipmaps:!0,type:Wt?si:Bn,minFilter:Di,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Dt=P.state.transmissionRenderTarget[st.id],kt=st.viewport||O;Dt.setSize(kt.z*L.transmissionResolutionScale,kt.w*L.transmissionResolutionScale);let Lt=L.getRenderTarget(),Ut=L.getActiveCubeFace(),$t=L.getActiveMipmapLevel();L.setRenderTarget(Dt),L.getClearColor(k),J=L.getClearAlpha(),J<1&&L.setClearColor(16777215,.5),L.clear(),Ht&&q.render(ct);let xe=L.toneMapping;L.toneMapping=Yn;let Ee=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),P.setupLightsView(st),vt===!0&&at.setGlobalState(L.clippingPlanes,st),bo(B,ct,st),ie.updateMultisampleRenderTarget(Dt),ie.updateRenderTargetMipmap(Dt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Te=0,Qe=$.length;Te<Qe;Te++){let ze=$[Te],{object:Fe,geometry:xn,material:Xt,group:Sn}=ze;if(Xt.side===Ke&&Fe.layers.test(st.layers)){let Ne=Xt.side;Xt.side=Je,Xt.needsUpdate=!0,Zh(Fe,ct,st,xn,Xt,Sn),Xt.side=Ne,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(ie.updateMultisampleRenderTarget(Dt),ie.updateRenderTargetMipmap(Dt))}L.setRenderTarget(Lt,Ut,$t),L.setClearColor(k,J),Ee!==void 0&&(st.viewport=Ee),L.toneMapping=xe}function bo(B,$,ct){let st=$.isScene===!0?$.overrideMaterial:null;for(let rt=0,Dt=B.length;rt<Dt;rt++){let kt=B[rt],{object:Lt,geometry:Ut,group:$t}=kt,xe=kt.material;xe.allowOverride===!0&&st!==null&&(xe=st),Lt.layers.test(ct.layers)&&Zh(Lt,$,ct,Ut,xe,$t)}}function Zh(B,$,ct,st,rt,Dt){w!==null&&rt.isNodeMaterial&&w.setObject(B,rt),B.onBeforeRender(L,$,ct,st,rt,Dt),B.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),rt.onBeforeRender(L,$,ct,st,B,Dt),rt.transparent===!0&&rt.side===Ke&&rt.forceSinglePass===!1?(rt.side=Je,rt.needsUpdate=!0,L.renderBufferDirect(ct,$,st,rt,B,Dt),rt.side=ji,rt.needsUpdate=!0,L.renderBufferDirect(ct,$,st,rt,B,Dt),rt.side=Ke):L.renderBufferDirect(ct,$,st,rt,B,Dt),B.onAfterRender(L,$,ct,st,rt,Dt)}function $h(B){let $=0;for(let ct of B)ct.texture!==null&&$++;return $}function pr(B,$,ct){$.isScene!==!0&&($=Yt);let st=Zt.get(B),rt=P.state.lights,Dt=P.state.shadowsArray,kt=rt.state.version,Lt=et.getParameters(B,rt.state,Dt,$,ct,P.state.lightProbeGridArray),Ut=et.getProgramCacheKey(Lt),$t=st.programs;st.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?$.environment:null,st.fog=$.fog;let xe=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;st.envMap=G.get(B.envMap||st.environment,xe),st.envMapRotation=st.environment!==null&&B.envMap===null?$.environmentRotation:B.envMapRotation,$t===void 0&&(B.addEventListener("dispose",Ue),$t=new Map,st.programs=$t,st.programVariants=new Map);let Ee=$t.get(Ut);if(Ee!==void 0){if(st.currentProgram===Ee&&st.lightsStateVersion===kt)return Kh(B,Lt),Ee}else Lt.uniforms=et.getUniforms(B),w!==null&&B.isNodeMaterial&&w.build(B,ct,Lt),B.onBeforeCompile(Lt,L),Ee=et.acquireProgram(Lt,Ut),$t.set(Ut,Ee),st.uniforms=Lt.uniforms;let Wt=st.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Wt.clippingPlanes=at.uniform),Kh(B,Lt),st.needsLights=t0(B),st.lightsStateVersion=kt,st.needsLights&&(Wt.ambientLightColor.value=rt.state.ambient,Wt.lightProbe.value=rt.state.probe,Wt.sunLights.value=rt.state.sun,Wt.sunLightShadows.value=rt.state.sunShadow,Wt.directionalLights.value=rt.state.directional,Wt.directionalLightShadows.value=rt.state.directionalShadow,Wt.spotLights.value=rt.state.spot,Wt.spotLightShadows.value=rt.state.spotShadow,Wt.rectAreaLights.value=rt.state.rectArea,Wt.ltc_1.value=rt.state.rectAreaLTC1,Wt.ltc_2.value=rt.state.rectAreaLTC2,Wt.pointLights.value=rt.state.point,Wt.pointLightShadows.value=rt.state.pointShadow,Wt.hemisphereLights.value=rt.state.hemi,Wt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Wt.sunShadowCascade.value=rt.state.sunShadowCascade,Wt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Wt.spotLightMatrix.value=rt.state.spotLightMatrix,Wt.spotLightMap.value=rt.state.spotLightMap,Wt.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.numLightProbeGrids=$h(P.state.lightProbeGridArray),st.currentProgram=Ee,st.uniformsList=null,Ee}function Kd(B,$,ct,st,rt){let Dt=Zt.get(B),kt=Dt.currentProgram.id+","+st+","+rt,Lt=Dt.programVariants.get(kt);return Lt===void 0?(Lt=pr(B,$,ct),Dt.programVariants.set(kt,Lt)):(Dt.currentProgram=Lt,Dt.uniformsList=null,Dt.outputColorSpace=st,Dt.toneMapping=rt),Lt}function Jh(B){if(B.uniformsList===null){let $=B.currentProgram.getUniforms();B.uniformsList=or.seqWithValue($.seq,B.uniforms)}return B.uniformsList}function Kh(B,$){let ct=Zt.get(B);ct.outputColorSpace=$.outputColorSpace,ct.batching=$.batching,ct.batchingColor=$.batchingColor,ct.instancing=$.instancing,ct.instancingColor=$.instancingColor,ct.instancingMorph=$.instancingMorph,ct.skinning=$.skinning,ct.morphTargets=$.morphTargets,ct.morphNormals=$.morphNormals,ct.morphColors=$.morphColors,ct.morphTargetsCount=$.morphTargetsCount,ct.numClippingPlanes=$.numClippingPlanes,ct.numIntersection=$.numClipIntersection,ct.vertexAlphas=$.vertexAlphas,ct.vertexTangents=$.vertexTangents,ct.toneMapping=$.toneMapping}function Qd(B,$,ct,st,rt){$.isScene!==!0&&($=Yt),ie.resetTextureUnits();let Dt=$.fog,kt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?$.environment:null,Lt=z===null?L.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:we.workingColorSpace,Ut=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,$t=G.get(st.envMap||kt,Ut),xe=st.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Ee=!!ct.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Wt=!!ct.morphAttributes.position,Te=!!ct.morphAttributes.normal,Qe=!!ct.morphAttributes.color,ze=Yn;st.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ze=L.toneMapping);let Fe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,xn=Fe!==void 0?Fe.length:0,Xt=Zt.get(st),Sn=P.state.lights;if(vt===!0&&(ut===!0||B!==H)){let Ve=B===H&&st.id===F;at.setState(st,B,Ve)}let Ne=!1,ls=!1;st.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Sn.state.version||rt.isBatchedMesh&&Xt.batching===!1||!rt.isBatchedMesh&&Xt.batching===!0||rt.isBatchedMesh&&Xt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Xt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Xt.instancing===!1||!rt.isInstancedMesh&&Xt.instancing===!0||rt.isSkinnedMesh&&Xt.skinning===!1||!rt.isSkinnedMesh&&Xt.skinning===!0||rt.isInstancedMesh&&Xt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Xt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Xt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Xt.instancingMorph===!1&&rt.morphTexture!==null||Xt.envMap!==$t||st.fog===!0&&Xt.fog!==Dt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==at.numPlanes||Xt.numIntersection!==at.numIntersection)||Xt.vertexAlphas!==xe||Xt.vertexTangents!==Ee||Xt.morphTargets!==Wt||Xt.morphNormals!==Te||Xt.morphColors!==Qe||Xt.morphTargetsCount!==xn||Xt.numLightProbeGrids!==$h(P.state.lightProbeGridArray)?Ne=!0:(Xt.outputColorSpace!==Lt||Xt.toneMapping!==ze)&&(ls=!0):(Ne=!0,Xt.__version=st.version);let _n=Xt.currentProgram;(Ne===!0||ls===!0)&&(_n=ls===!0?Kd(st,$,rt,Lt,ze):pr(st,$,rt),w&&st.isNodeMaterial&&w.onUpdateProgram(st,_n,Xt));let Eo=!1,zi=!1,cs=!1,Pe=_n.getUniforms(),dn=Xt.uniforms;if(It.useProgram(_n.program)&&(Eo=!0,zi=!0,cs=!0),st.id!==F&&(F=st.id,zi=!0),Eo||H!==B){It.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Pe.setValue(Z,"projectionMatrix",B.projectionMatrix),Pe.setValue(Z,"viewMatrix",B.matrixWorldInverse);let ln=Pe.map.cameraPosition;ln!==void 0&&ln.setValue(Z,Ft.setFromMatrixPosition(B.matrixWorld)),Kt.logarithmicDepthBuffer&&Pe.setValue(Z,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Pe.setValue(Z,"isOrthographic",B.isOrthographicCamera===!0),H!==B&&(H=B,zi=!0,cs=!0)}if(Xt.needsLights&&(Sn.state.sunShadowMap.length>0&&Pe.setValue(Z,"sunShadowMap",Sn.state.sunShadowMap,ie),Sn.state.directionalShadowMap.length>0&&Pe.setValue(Z,"directionalShadowMap",Sn.state.directionalShadowMap,ie),Sn.state.spotShadowMap.length>0&&Pe.setValue(Z,"spotShadowMap",Sn.state.spotShadowMap,ie),Sn.state.pointShadowMap.length>0&&Pe.setValue(Z,"pointShadowMap",Sn.state.pointShadowMap,ie)),rt.isSkinnedMesh){Pe.setOptional(Z,rt,"bindMatrix"),Pe.setOptional(Z,rt,"bindMatrixInverse");let Ve=rt.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Pe.setValue(Z,"boneTexture",Ve.boneTexture,ie))}rt.isBatchedMesh&&(Pe.setOptional(Z,rt,"batchingTexture"),Pe.setValue(Z,"batchingTexture",rt._matricesTexture,ie),Pe.setOptional(Z,rt,"batchingIdTexture"),Pe.setValue(Z,"batchingIdTexture",rt._indirectTexture,ie),Pe.setOptional(Z,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Pe.setValue(Z,"batchingColorTexture",rt._colorsTexture,ie));let Kn=ct.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&gt.update(rt,ct,_n),(zi||Xt.receiveShadow!==rt.receiveShadow)&&(Xt.receiveShadow=rt.receiveShadow,Pe.setValue(Z,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&$.environment!==null&&(dn.envMapIntensity.value=$.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=l_()),zi){if(Pe.setValue(Z,"toneMappingExposure",L.toneMappingExposure),Xt.needsLights&&jd(dn,cs),Dt&&st.fog===!0&&mt.refreshFogUniforms(dn,Dt),mt.refreshMaterialUniforms(dn,st,V,dt,P.state.transmissionRenderTarget[B.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Ve=S,ln=0;for(let bi of P.state.lightProbeGridArray)bi.texture!==null&&(Ve.textures[ln]=bi.texture,Ve.min[ln]=bi.boundingBox.min,Ve.max[ln]=bi.boundingBox.max,Ve.resolution[ln]=bi.resolution,ln++);for(let bi in Ve)Ve[bi].length=ln;dn.probesSH.value=Ve.textures,dn.probesMin.value=Ve.min,dn.probesMax.value=Ve.max,dn.probesResolution.value=Ve.resolution}or.upload(Z,Jh(Xt),dn,ie)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(or.upload(Z,Jh(Xt),dn,ie),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Pe.setValue(Z,"center",rt.center),Pe.setValue(Z,"modelViewMatrix",rt.modelViewMatrix),Pe.setValue(Z,"normalMatrix",rt.normalMatrix),Pe.setValue(Z,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){let Ve=st.uniformsGroups;for(let ln=0,bi=Ve.length;ln<bi;ln++){let jh=Ve[ln];Gt.update(jh,_n),Gt.bind(jh,_n)}}return _n}function jd(B,$){B.ambientLightColor.needsUpdate=$,B.lightProbe.needsUpdate=$,B.sunLights.needsUpdate=$,B.sunLightShadows.needsUpdate=$,B.directionalLights.needsUpdate=$,B.directionalLightShadows.needsUpdate=$,B.pointLights.needsUpdate=$,B.pointLightShadows.needsUpdate=$,B.spotLights.needsUpdate=$,B.spotLightShadows.needsUpdate=$,B.rectAreaLights.needsUpdate=$,B.hemisphereLights.needsUpdate=$}function t0(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(B,$,ct){let st=Zt.get(B);st.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Zt.get(B.texture).__webglTexture=$,Zt.get(B.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ct,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,$){let ct=Zt.get(B);ct.__webglFramebuffer=$,ct.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(B,$=0,ct=0){z=B,N=$,D=ct;let st=null,rt=!1,Dt=!1;if(B){let Lt=Zt.get(B);if(Lt.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(Z.FRAMEBUFFER,Lt.__webglFramebuffer),O.copy(B.viewport),W.copy(B.scissor),X=B.scissorTest,It.viewport(O),It.scissor(W),It.setScissorTest(X),F=-1;return}else if(Lt.__webglFramebuffer===void 0)ie.setupRenderTarget(B);else if(Lt.__hasExternalTextures)ie.rebindTextures(B,Zt.get(B.texture).__webglTexture,Zt.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let xe=B.depthTexture;if(Lt.__boundDepthTexture!==xe){if(xe!==null&&Zt.has(xe)&&(B.width!==xe.image.width||B.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(B)}}let Ut=B.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Dt=!0);let $t=Zt.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray($t[$])?st=$t[$][ct]:st=$t[$],rt=!0):B.samples>0&&ie.useMultisampledRTT(B)===!1?st=Zt.get(B).__webglMultisampledFramebuffer:Array.isArray($t)?st=$t[ct]:st=$t,O.copy(B.viewport),W.copy(B.scissor),X=B.scissorTest}else O.copy(pt).multiplyScalar(V).floor(),W.copy(ft).multiplyScalar(V).floor(),X=bt;if(ct!==0&&(st=T),It.bindFramebuffer(Z.FRAMEBUFFER,st)&&It.drawBuffers(B,st),It.viewport(O),It.scissor(W),It.setScissorTest(X),rt){let Lt=Zt.get(B.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Lt.__webglTexture,ct)}else if(Dt){let Lt=$;for(let Ut=0;Ut<B.textures.length;Ut++){let $t=Zt.get(B.textures[Ut]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ut,$t.__webglTexture,ct,Lt)}}else if(B!==null&&ct!==0){let Lt=Zt.get(B.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Lt.__webglTexture,ct)}F=-1};function Qh(B){let $=Zt.get(B);return($.__readFormat!==B.format||$.__readType!==B.type)&&($.__readFormat=B.format,$.__readType=B.type,$.__formatReadable=Kt.textureFormatReadable(B.format),$.__typeReadable=Kt.textureTypeReadable(B.type)),$}this.readRenderTargetPixels=function(B,$,ct,st,rt,Dt,kt,Lt=0){if(!(B&&B.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Zt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&kt!==void 0&&(Ut=Ut[kt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut){It.bindFramebuffer(Z.FRAMEBUFFER,Ut);try{let $t=B.textures[Lt],xe=$t.format,Ee=$t.type;B.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Lt);let Wt=Qh($t);if(Wt.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=B.width-st&&ct>=0&&ct<=B.height-rt&&Z.readPixels($,ct,st,rt,wt.convert(xe),wt.convert(Ee),Dt)}finally{let $t=z!==null?Zt.get(z).__webglFramebuffer:null;It.bindFramebuffer(Z.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(B,$,ct,st,rt,Dt,kt,Lt=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Zt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&kt!==void 0&&(Ut=Ut[kt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut)if($>=0&&$<=B.width-st&&ct>=0&&ct<=B.height-rt){It.bindFramebuffer(Z.FRAMEBUFFER,Ut);let $t=B.textures[Lt],xe=$t.format,Ee=$t.type;B.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Lt);let Wt=Qh($t);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Te),Z.bufferData(Z.PIXEL_PACK_BUFFER,Dt.byteLength,Z.STREAM_READ),Z.readPixels($,ct,st,rt,wt.convert(xe),wt.convert(Ee),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Qe=z!==null?Zt.get(z).__webglFramebuffer:null;It.bindFramebuffer(Z.FRAMEBUFFER,Qe);let ze=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await _f(Z,ze,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Te),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Dt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Te),Z.deleteSync(ze),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,$=null,ct=0){let st=Math.pow(2,-ct),rt=Math.floor(B.image.width*st),Dt=Math.floor(B.image.height*st),kt=$!==null?$.x:0,Lt=$!==null?$.y:0;ie.setTexture2D(B,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ct,0,0,kt,Lt,rt,Dt),It.unbindTexture()},this.copyTextureToTexture=function(B,$,ct=null,st=null,rt=0,Dt=0){let kt,Lt,Ut,$t,xe,Ee,Wt,Te,Qe,ze=B.isCompressedTexture?B.mipmaps[Dt]:B.image;if(ct!==null)kt=ct.max.x-ct.min.x,Lt=ct.max.y-ct.min.y,Ut=ct.isBox3?ct.max.z-ct.min.z:1,$t=ct.min.x,xe=ct.min.y,Ee=ct.isBox3?ct.min.z:0;else{let Pe=Math.pow(2,-rt);kt=Math.floor(ze.width*Pe),Lt=Math.floor(ze.height*Pe),B.isDataArrayTexture?Ut=ze.depth:B.isData3DTexture?Ut=Math.floor(ze.depth*Pe):Ut=1,$t=0,xe=0,Ee=0}st!==null?(Wt=st.x,Te=st.y,Qe=st.z):(Wt=0,Te=0,Qe=0);let Fe=wt.convert($.format),xn=wt.convert($.type),Xt;$.isData3DTexture?(ie.setTexture3D($,0),Xt=Z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ie.setTexture2DArray($,0),Xt=Z.TEXTURE_2D_ARRAY):(ie.setTexture2D($,0),Xt=Z.TEXTURE_2D),It.activeTexture(Z.TEXTURE0),It.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,$.flipY),It.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),It.pixelStorei(Z.UNPACK_ALIGNMENT,$.unpackAlignment);let Sn=It.getParameter(Z.UNPACK_ROW_LENGTH),Ne=It.getParameter(Z.UNPACK_IMAGE_HEIGHT),ls=It.getParameter(Z.UNPACK_SKIP_PIXELS),_n=It.getParameter(Z.UNPACK_SKIP_ROWS),Eo=It.getParameter(Z.UNPACK_SKIP_IMAGES);It.pixelStorei(Z.UNPACK_ROW_LENGTH,ze.width),It.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ze.height),It.pixelStorei(Z.UNPACK_SKIP_PIXELS,$t),It.pixelStorei(Z.UNPACK_SKIP_ROWS,xe),It.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ee);let zi=B.isDataArrayTexture||B.isData3DTexture,cs=$.isDataArrayTexture||$.isData3DTexture;if(B.isDepthTexture){let Pe=Zt.get(B),dn=Zt.get($),Kn=Zt.get(Pe.__renderTarget),Ve=Zt.get(dn.__renderTarget);It.bindFramebuffer(Z.READ_FRAMEBUFFER,Kn.__webglFramebuffer),It.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let ln=0;ln<Ut;ln++)zi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Zt.get(B).__webglTexture,rt,Ee+ln),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Zt.get($).__webglTexture,Dt,Qe+ln)),Z.blitFramebuffer($t,xe,$t+kt,xe+Lt,Wt,Te,Wt+kt,Te+Lt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);It.bindFramebuffer(Z.READ_FRAMEBUFFER,null),It.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(rt!==0||B.isRenderTargetTexture||Zt.has(B)){let Pe=Zt.get(B),dn=Zt.get($);It.bindFramebuffer(Z.READ_FRAMEBUFFER,v),It.bindFramebuffer(Z.DRAW_FRAMEBUFFER,A);for(let Kn=0;Kn<Ut;Kn++)zi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Pe.__webglTexture,rt,Ee+Kn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Pe.__webglTexture,rt),cs?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,dn.__webglTexture,Dt,Qe+Kn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,dn.__webglTexture,Dt),rt!==0?Z.blitFramebuffer($t,xe,$t+kt,xe+Lt,Wt,Te,Wt+kt,Te+Lt,Z.COLOR_BUFFER_BIT,Z.NEAREST):cs?Z.copyTexSubImage3D(Xt,Dt,Wt,Te,Qe+Kn,$t,xe,kt,Lt):Z.copyTexSubImage2D(Xt,Dt,Wt,Te,$t,xe,kt,Lt);It.bindFramebuffer(Z.READ_FRAMEBUFFER,null),It.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else cs?B.isDataTexture||B.isData3DTexture?Z.texSubImage3D(Xt,Dt,Wt,Te,Qe,kt,Lt,Ut,Fe,xn,ze.data):$.isCompressedArrayTexture?Z.compressedTexSubImage3D(Xt,Dt,Wt,Te,Qe,kt,Lt,Ut,Fe,ze.data):Z.texSubImage3D(Xt,Dt,Wt,Te,Qe,kt,Lt,Ut,Fe,xn,ze):B.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Dt,Wt,Te,kt,Lt,Fe,xn,ze.data):B.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Dt,Wt,Te,ze.width,ze.height,Fe,ze.data):Z.texSubImage2D(Z.TEXTURE_2D,Dt,Wt,Te,kt,Lt,Fe,xn,ze);It.pixelStorei(Z.UNPACK_ROW_LENGTH,Sn),It.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ne),It.pixelStorei(Z.UNPACK_SKIP_PIXELS,ls),It.pixelStorei(Z.UNPACK_SKIP_ROWS,_n),It.pixelStorei(Z.UNPACK_SKIP_IMAGES,Eo),Dt===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&Z.generateMipmap(Xt),It.unbindTexture()},this.initRenderTarget=function(B){Zt.get(B).__webglFramebuffer===void 0&&ie.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ie.setTextureCube(B,0):B.isData3DTexture?ie.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ie.setTexture2DArray(B,0):ie.setTexture2D(B,0),It.unbindTexture()},this.resetState=function(){N=0,D=0,z=null,It.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var b={bg:462899,navy:661056,n2:990546,n3:1253722,n4:1715576,royal:1983704,r2:3365104,white:16054015,black:329485},De='"Familjen Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif',le='"IBM Plex Mono", ui-monospace, Menlo, monospace',_e=(i,t,e)=>Math.min(e,Math.max(t,i)),lt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Ae(i){return new re(b.navy).lerp(new re(b.royal),_e(i,0,1)).getHex()}var Jt=class{constructor(){this.fills=new Map,this.lines=new Map}_fill(t,e){let s=(t.index?t.toNonIndexed():t).attributes.position.array;this.fills.has(e)||this.fills.set(e,[]),this.fills.get(e).push(s)}_lines(t,e){this.lines.has(e)||this.lines.set(e,[]),this.lines.get(e).push(t)}solid(t,e,n=.85,s=28){return e!=null&&this._fill(t,e),n>0&&this._lines(new $i(t,s).attributes.position.array,n),this}fill(t,e){return this._fill(t,e),this}edges(t,e=.85,n=28){return this._lines(new $i(t,n).attributes.position.array,e),this}box(t,e,n,s,r,o,a,l=.85,c=0){let h=new He(t,e,n);return c&&h.rotateY(c),h.translate(s,r,o),this.solid(h,a,l)}seg(t,e=.6){return this._lines(new Float32Array(t),e),this}poly(t,e=.6,n=!1){let s=[];for(let r=0;r<t.length-1;r++)s.push(...t[r],...t[r+1]);return n&&t.length>2&&s.push(...t[t.length-1],...t[0]),this.seg(s,e)}prism(t,e,n,s,r=.85,o=0,a=.22){let l=new qe(t.map(([h,f])=>new Ct(h,-f))),c=new Un(l,{depth:n-e,bevelEnabled:!1,curveSegments:12});if(c.rotateX(-Math.PI/2),c.translate(0,e,0),this.solid(c,s,r,30),o>0)for(let h=e+o;h<n-.5;h+=o){let f=t.map(([u,d])=>[u,h,d]);this.poly(f,a,!0)}return this}build(t=!0){let e=new Qt;for(let[n,s]of this.fills){let r=s.reduce((h,f)=>h+f.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new he;l.setAttribute("position",new $e(o,3)),l.computeBoundingSphere();let c=new jt({color:n,fog:t,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,side:Ke});e.add(new Vt(l,c))}for(let[n,s]of this.lines){let r=s.reduce((h,f)=>h+f.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new he;l.setAttribute("position",new $e(o,3)),l.computeBoundingSphere();let c=new Rn({color:b.white,transparent:n<1,opacity:n,fog:t,depthWrite:!1});e.add(new Ii(l,c))}return e}};function Se(i,t,e,{repeat:n,aniso:s=8}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new kr(r);return a.colorSpace=pn,a.anisotropy=s,ad.push(()=>{o.clearRect(0,0,i,t),e(o,i,t),a.needsUpdate=!0}),n&&(a.wrapS=a.wrapT=Xs,a.repeat.set(n[0],n[1])),a.userData={canvas:r,ctx:o},a}var ad=[];typeof document<"u"&&document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{for(let i of ad.splice(0))i()});var nt=(i,t=1)=>`rgba(${i>>16&255},${i>>8&255},${i&255},${t})`;function Ol(i,t,e,n=b.navy){return Se(512,512,(s,r,o)=>{s.fillStyle=nt(n),s.fillRect(0,0,r,o);let a=5,l=r/a;s.strokeStyle="rgba(244,246,255,.10)",s.lineWidth=2;for(let c=1;c<a;c++)s.beginPath(),s.moveTo(c*l,0),s.lineTo(c*l,o),s.moveTo(0,c*l),s.lineTo(r,c*l),s.stroke();s.strokeStyle="rgba(244,246,255,.26)",s.lineWidth=3,s.beginPath(),s.moveTo(1.5,0),s.lineTo(1.5,o),s.moveTo(0,1.5),s.lineTo(r,1.5),s.stroke()},{repeat:[t,e],aniso:16})}var qt={HW:1.8,H:3,AZ:-12,END:-16.3,BZ:-13.4,BZD:-14.9,E0:7,RISE:6.15,SLOPE:Math.tan(Math.PI/6),CUT_Z:-6,TX:22.8,TY:-5,TZ:0};qt.E1=qt.E0+qt.RISE/qt.SLOPE;qt.TOP=qt.E1+2;qt.TZ=9+qt.E1;qt.WELL0=qt.E0+(qt.TY*-1-2.6)/qt.SLOPE;var ld=i=>new Y(i.z+qt.TX,i.y+qt.TY,-i.x+qt.TZ),cd=i=>new Y(i.z,i.y,-i.x),hd=i=>new Y(qt.TZ-i.z,i.y-qt.TY,i.x-qt.TX);function ud(){return{x0:qt.END+qt.TX,x1:qt.AZ+qt.TX,z0:qt.TZ-qt.TOP,z1:qt.TZ-qt.WELL0}}function Rh(i){let e=n=>n>11?n:.55*Math.log1p(Math.exp(n/.55));return qt.SLOPE*(e(i-qt.E0)-e(i-qt.E1))}function wh(i,t,e){let n=Se(Math.round(i*300),Math.round(t*300),e,{aniso:8});return new Vt(new te(i,t),new jt({map:n,fog:!1}))}function Ah(i,t,e){return(n,s,r)=>{n.fillStyle=nt(b.royal),n.fillRect(0,0,s,r),n.strokeStyle=nt(b.white,.9),n.lineWidth=Math.max(3,r*.025),n.strokeRect(r*.05,r*.05,s-r*.1,r-r*.1),n.fillStyle=nt(b.white),n.textBaseline="middle";let o=e==="right"?s-r*.44:r*.62,a=r/2,l=r*.28;n.beginPath(),e==="right"?(n.moveTo(o-l,a-l*.36),n.lineTo(o,a-l*.36),n.lineTo(o,a-l*.8),n.lineTo(o+l*.9,a),n.lineTo(o,a+l*.8),n.lineTo(o,a+l*.36),n.lineTo(o-l,a+l*.36)):(n.moveTo(o-l*.36,a+l),n.lineTo(o-l*.36,a),n.lineTo(o-l*.8,a),n.lineTo(o,a-l*.9),n.lineTo(o+l*.8,a),n.lineTo(o+l*.36,a),n.lineTo(o+l*.36,a+l)),n.closePath(),n.fill();let c=e==="right"?r*.32:r*1.15,h=e==="right"?o-l-r*.16-c:s-r*.2-c,f=r*.36;for(n.font=`600 ${Math.round(f)}px ${De}`;n.measureText(i).width>h&&f>r*.2;)f-=2,n.font=`600 ${Math.round(f)}px ${De}`;n.textAlign="left",n.fillText(i,c,r*.42),n.font=`500 ${Math.round(r*.16)}px ${le}`,n.fillStyle=nt(b.white,.78),n.fillText(t.toUpperCase(),c,r*.76)}}function Ul(i){let{HW:t,H:e,AZ:n,END:s,BZ:r,BZD:o,E0:a,E1:l,TOP:c,RISE:h,SLOPE:f}=qt,u=new Qt,d=new Jt,p=i?c+.05:8.2,M=b.n2,x=b.n3,m=b.navy,_=s,y=n,S=(_+y)/2,C=y-_;d.box(2*t+.2,.1,-s+.2,0,-.05,s/2+.1-.1,m,0);{let H=i?a+.1:p;d.box(H-t+.1,.1,C+.2,(t+H)/2,-.05,S,m,0)}let P=[];for(let H=0;H>=s;H-=1.2)P.push(-t,.012,H,t,.012,H);for(let H=-t+1.2;H<t;H+=1.2)P.push(H,.012,0,H,.012,s);for(let H=t;H<=Math.min(p,a);H+=1.2)P.push(H,.012,_,H,.012,y);for(let H of[_+1.2,_+2.4,_+3.6])P.push(t,.012,H,Math.min(p,a),.012,H);d.seg(P,.12),d.box(.3,.03,11.4,0,.03,-5.7,b.royal,0);let E=[],R=[[0,0],[0,-11.4],[.15,-12.4],[.7,-13.1],[1.6,r],[Math.min(p,a-.4),r]];for(let H of[-.15,.15])for(let O=0;O<R.length-1;O++){let[W,X]=R[O],[k,J]=R[O+1],j=k-W,dt=J-X,V=Math.hypot(j,dt),K=-dt/V*H,xt=j/V*H;E.push(W+K,.048,X+xt,k+K,.048,J+xt)}d.seg(E,.55);{let H=R.slice(1);for(let O=0;O<H.length-1;O++){let[W,X]=H[O],[k,J]=H[O+1],j=(W+k)/2,dt=(X+J)/2,V=Math.hypot(k-W,J-X),K=Math.atan2(k-W,J-X),xt=new He(.3,.03,V+.02);xt.rotateY(K),xt.translate(j,.03,dt),d.fill(xt,b.royal)}}{let H=[];for(let O=-.4;O>-11.2;O-=.6)for(let W of[-.08,.08])H.push(W-.03,.05,O,W+.03,.05,O);for(let O=1.9;O<Math.min(p,a-.5);O+=.6)for(let W of[r-.08,r+.08])H.push(O,.05,W-.03,O,.05,W+.03);d.seg(H,.6)}let I=(H,O,W,X,k,J)=>{let j=Math.hypot(W-H,X-O),dt=new He(j+.2,J-k,.1);dt.rotateY(-Math.atan2(X-O,W-H)),dt.translate((H+W)/2,(k+J)/2,(O+X)/2),d.fill(dt,M)},L=.05;I(-t-L,0,-t-L,s-.05,-.1,e+.1),I(t+L,0,t+L,n-L,-.1,e+.1),I(-t-.1,s-L,p,s-L,-.1,i?h-.01:e+.1),I(t,n+L,p,n+L,-.1,i?h-.01:e+.1),i?(I(-t-.1,L,t+.1,L,-.1,e+.1),I(p,_-.1,p,y+.1,-.1,h)):I(p,_,p,y,-.1,e+.1);let g=[],w=[],T=(H,O,W,X,k)=>{let J=Math.hypot(W-H,X-O),j=(W-H)/J,dt=(X-O)/J,V=k[0]*.002,K=k[1]*.002;for(let pt of[.12,1,2.62])g.push(H+V,pt,O+K,W+V,pt,X+K);for(let pt=1.2;pt<J-.1;pt+=2.4)g.push(H+j*pt+V,.12,O+dt*pt+K,H+j*pt+V,2.62,O+dt*pt+K);let xt=new He(J,.14,.01);xt.rotateY(-Math.atan2(X-O,W-H)),xt.translate((H+W)/2+k[0]*.006,2.74,(O+X)/2+k[1]*.006),w.push(xt)};T(-t,-.05,-t,s,[1,0]),T(t,-.05,t,n,[-1,0]),T(-t,s,Math.min(p,a-.6),s,[0,1]),T(t,n,Math.min(p,a-.6),n,[0,-1]),d.seg(g,.26);for(let H of w)d.fill(H,b.royal);let v=[];for(let[H,O,W]of[[-t+.003,-3.4,1],[-t+.003,-8.2,1],[t-.003,-5.8,-1]]){let X=[H,1.15,O-.55],k=[H,2.35,O-.55],J=[H,2.35,O+.55],j=[H,1.15,O+.55];v.push(...X,...k,...k,...J,...J,...j,...j,...X);let dt=.06;v.push(H,1.15+dt,O-.55+dt,H,2.35-dt,O-.55+dt,H,2.35-dt,O-.55+dt,H,2.35-dt,O+.55-dt,H,2.35-dt,O+.55-dt,H,1.15+dt,O+.55-dt,H,1.15+dt,O+.55-dt,H,1.15+dt,O-.55+dt)}d.seg(v,.6),d.box(2*t+.3,.1,-s+.3,0,e+.05,s/2,x,0);let A=i?a+.4/f+.02:p;d.box(A-t+.1,.1,C+.2,(t+A)/2,e+.05,S,x,0);let N=[];for(let H=-1.2;H>s;H-=2.4)N.push(-t,e-.003,H,t,e-.003,H);for(let H=t+1.2;H<A;H+=2.4)N.push(H,e-.003,_,H,e-.003,y);d.seg(N,.15);for(let H of[-.65,.65])d.box(.12,.04,-s-1.6,H,e-.02,s/2-.2,Ae(.78),.9);for(let H of[r+.65,o-.65])d.box(A-t-1,.04,.12,(t+.6+A)/2,e-.02,H,Ae(.78),.9);let D=wh(2.6,.5,Ah("Track 7","Bullet Train \xB7 Platform","up"));D.position.set(0,2.55,-4.17),u.add(D),d.seg([-.9,2.8,-4.2,-.9,e,-4.2,.9,2.8,-4.2,.9,e,-4.2],.7),d.box(2.66,.56,.04,0,2.55,-4.23,b.black,.8);let z=wh(2.4,1,Ah("Track 7","Bullet Train","right"));z.position.set(-.1,1.85,s+.06),u.add(z),d.box(2.48,1.08,.04,-.1,1.85,s+.025,b.black,.8);let F=null;if(i){let H=Math.atan(f),O=(l-a)/Math.cos(H),W=(a+l)/2,X=h/2,k=(ut,St,Ft,Et,Yt,Ht)=>{let Bt=new He(O+.4,St,ut);Bt.rotateZ(H),Bt.translate(W+Math.sin(H)*Et,X-Math.cos(H)*Et,Ft),d.solid(Bt,Yt,Ht)};k(C,.2,S,.5,b.n2,.55),d.box(a-t+.02,.04,C,(t+a)/2,.02,S,m,0),d.box(c-l+.05,.12,C,(l+c)/2,h-.06,S,b.n3,.6);let J=(ut,St)=>Rh(ut)+St;for(let ut of[r,o]){k(1.04,.3,ut,.42,b.n3,.5);for(let Yt of[-1,1])k(.09,.1,ut+Yt*.62,.02,b.n4,.6);k(.24,.16,ut+(ut===r?-.74:.74),.04,b.n3,.5),k(.8,.16,ut+(ut===r?1:-1),.04,b.n3,.5),d.box(.7,.05,1.04,a-.35,.03,ut,b.n4,.75),d.box(.7,.05,1.04,l+.35,h+.01,ut,b.n4,.75);{let Yt=[];for(let Ht=-5;Ht<=5;Ht++){let Bt=ut+Ht*.09;Yt.push(a-.7,.06,Bt,a,.06,Bt,l,h+.04,Bt,l+.7,h+.04,Bt)}d.seg(Yt,.35)}for(let Yt of[-1,1]){let Ht=ut+Yt*.62,Bt=[],Z=[];for(let Kt=a-.9;Kt<=l+.9;Kt+=.25)Bt.push([Kt,J(Kt,.98),Ht]),Z.push([Kt,J(Kt,.12),Ht]);d.poly(Bt,.95),d.poly(Bt.map(([Kt,It,Ce])=>[Kt,It-.06,Ce]),.5),d.poly(Z,.6);for(let[Kt,It]of[[a-.9,-1],[l+.9,1]]){let Ce=[];for(let Zt=0;Zt<=10;Zt++){let ie=Zt/10*Math.PI;Ce.push([Kt+It*Math.sin(ie)*.32,J(Kt,.98)-.43+Math.cos(ie)*.43,Ht])}d.poly(Ce,.95)}let ve=[];for(let Kt=a-.4;Kt<=l+.5;Kt+=1.2)ve.push(Kt,J(Kt,.12),Ht,Kt,J(Kt,.92),Ht);d.seg(ve,.28);let ue=[];for(let Kt=a+.6;Kt<=l;Kt+=2.4)ue.push(Kt,J(Kt,.3),Ht,Kt+.5,J(Kt+.5,.8),Ht);d.seg(ue,.18)}let St=[],Ft=a-1.4,Et=ut===r;for(let Yt of[0,1]){let Ht=Ft-Yt*.5,Bt=Et?Ht+.25:Ht-.25,Z=Et?Ht-.15:Ht+.15;St.push(Z,.05,ut-.2,Bt,.05,ut,Bt,.05,ut,Z,.05,ut+.2)}d.seg(St,.8)}let j=qt.WELL0,dt=A,V=e,K=(j-dt)/Math.cos(H);{let ut=new He(K+.1,.1,C+.2);ut.rotateZ(H),ut.translate((dt+j)/2,(V+h-1.15)/2+.05,S),d.fill(ut,x)}d.seg([j,h-1.15,_,j,h-1.15,y,j,h-1.15,_,j,h+.01,_,j,h-1.15,y,j,h+.01,y],.7);{let ut=new He(.1,1.25,C+.2);ut.translate(j,h-.57,S),d.fill(ut,b.n3)}for(let ut of[r+.65,o-.65]){let St=new He(K-.6,.04,.12);St.rotateZ(H),St.translate((dt+j)/2-.05,(V+h-1.15)/2-.02,ut),d.solid(St,Ae(.78),.9)}for(let ut of[_+.004,y-.004]){let St=[];for(let Ft=a-.6;Ft<=c;Ft+=.5)St.push([Ft,Math.min(h-.05,J(Ft,2.2)),ut]);d.poly(St,.3)}let xt=h,pt=1.1;for(let ut of[_+.05,y-.05]){d.seg([j,xt+pt,ut,l-.3,xt+pt,ut,j,xt+.08,ut,l-.3,xt+.08,ut],.85);let St=[];for(let Et=j;Et<=l-.29;Et+=1.25)St.push(Et,xt,ut,Et,xt+pt,ut);d.seg(St,.5);let Ft=[];for(let Et=j+.4;Et<l-.8;Et+=2.5)Ft.push(Et,xt+.3,ut,Et+.35,xt+.85,ut);d.seg(Ft,.2)}d.seg([j-.05,xt+pt,_,j-.05,xt+pt,y,j-.05,xt+.08,_,j-.05,xt+.08,y,j-.05,xt,S,j-.05,xt+pt,S],.85);let ft=wh(1.8,.42,Ah("Track 7","Platform","up"));ft.position.set(a-1.1,2.62,r),ft.rotation.y=-Math.PI/2,u.add(ft),d.box(.03,.48,1.86,a-1.08,2.62,r,b.black,.8),d.seg([a-1.08,2.86,r-.6,a-1.08,e,r-.6,a-1.08,2.86,r+.6,a-1.08,e,r+.6],.7);let bt=.4,tt=.5,Mt=Math.floor((l-a)/bt)-1,vt=ut=>{let St=new Jt,Ft=[];for(let Yt=-1;Yt<Mt;Yt++){let Ht=a+Yt*bt,Bt=(Ht-a)*f,Z=Ht+bt;for(let ve of[ut-tt,ut+tt])Ft.push(Ht,Bt,ve,Z,Bt,ve,Z,Bt,ve,Z,Bt+bt*f,ve);Ft.push(Ht,Bt,ut-tt,Ht,Bt,ut+tt);for(let ve=1;ve<8;ve++){let ue=Ht+ve/8*bt;Ft.push(ue,Bt+.002,ut-tt,ue,Bt+.002,ut+tt)}}St.seg(Ft,.38);let Et=St.build(!1);return u.add(Et),Et};F=[vt(r),vt(o)]}return u.add(d.build()),{group:u,update(H){if(!F)return;let O=.4,W=(H*qt.RIDE%O+O)%O,X=O-W;F[0].position.set(W,W*qt.SLOPE,0),F[1].position.set(X-O,(X-O)*qt.SLOPE,0)}}}qt.RIDE=2.9;var Ze={W:13,H:13,Z0:-40,Z1:40,BOARD_Z:-39.2,BOARD_Y:7.2,BOARD_W:18,BOARD_H:7.2,GATE_Z:-32};function pd(){let i=new gn;i.background=new re(b.bg),i.fog=new ei(b.bg,60,150);let{W:t,H:e,Z0:n,Z1:s}=Ze,r=s-n,o=new Jt,a=new Vt(new te(2*t,r),new jt({map:Ol(1,2*t/12,r/12,b.navy)}));a.rotation.x=-Math.PI/2,i.add(a),o.poly([[-t+1.2,.01,n+1.2],[t-1.2,.01,n+1.2],[t-1.2,.01,s-1.2],[-t+1.2,.01,s-1.2]],.35,!0),o.poly([[-2.4,.01,n+4],[2.4,.01,n+4],[2.4,.01,s-2],[-2.4,.01,s-2]],.22,!0);for(let _ of[-1,1]){let y=new te(r,e);y.rotateY(-_*Math.PI/2),y.translate(_*t,e/2,0),o.fill(y,b.n2);for(let S=n+8;S<s-4;S+=8){let C=_*(t-.02),P=S-2.2,E=S+2.2,R=3.2,I=10.2,L=new te(4.4,I-R);L.rotateY(-_*Math.PI/2),L.translate(C,(R+I)/2,S),o.fill(L,Ae(.42)),o.poly([[C,R,P],[C,R,E],[C,I,E],[C,I,P]],.8,!0);for(let g=1;g<4;g++)o.seg([C,R,P+g*1.1,C,I,P+g*1.1],.35);for(let g=R+1.4;g<I;g+=1.4)o.seg([C,g,P,C,g,E],.35)}for(let S=n+4;S<=s-4;S+=8){let C=_*(t-2.6),P=new Re(.85,.95,e-2.4,20,1);P.translate(C,1.2+(e-2.4)/2,S),o.solid(P,b.n3,.85,30);for(let E=0;E<8;E++){let R=E/8*Math.PI*2;o.seg([C+Math.cos(R)*.95,1.2,S+Math.sin(R)*.95,C+Math.cos(R)*.85,e-1.2,S+Math.sin(R)*.85],.28)}o.box(2.3,1.2,2.3,C,.6,S,b.n4,.85),o.box(2.4,.5,2.4,C,e-1,S,b.n4,.85),o.box(2,.3,2,C,e-.6,S,b.n4,.6)}o.box(3.6,1.1,r,_*(t-1.8),e-.05,0,b.n3,.85);for(let S=n;S<s;S+=2)o.seg([_*(t-3.6),e-.6,S,_*(t-3.6),e+.5,S],.25)}let l=t,c=36,h=new te(r,Math.PI,1,c),f=h.attributes.position;for(let _=0;_<f.count;_++){let y=f.getX(_),S=f.getY(_)+Math.PI/2;f.setXYZ(_,Math.cos(S)*l,e+.5+Math.sin(S)*l,y)}o.fill(h,b.n2);for(let _=0;_<=18;_++){let y=_/18*Math.PI,S=Math.cos(y)*l,C=e+.5+Math.sin(y)*l;o.seg([S,C,n,S,C,s],_%3?.18:.4)}for(let _=n;_<=s;_+=3.2){let y=[];for(let S=0;S<=36;S++){let C=S/36*Math.PI;y.push([Math.cos(C)*l,e+.5+Math.sin(C)*l,_])}o.poly(y,Math.round((_-n)/3.2)%5?.18:.45)}for(let _ of[n,s]){let y=_<0?1:-1,S=new qe;if(S.moveTo(-t,0),_===n){let w=qt.HW,T=qt.H;S.lineTo(-w,0),S.lineTo(-w,T),S.lineTo(w,T),S.lineTo(w,0)}S.lineTo(t,0),S.lineTo(t,e+.5);for(let w=0;w<=36;w++){let T=w/36*Math.PI;S.lineTo(Math.cos(T)*l,e+.5+Math.sin(T)*l)}S.lineTo(-t,0);let C=new qn(S,24);C.translate(0,0,_),o.fill(C,b.n2);let P=8.5,E=13.5,R=_+y*.04,I=new qe;I.moveTo(-P,3.5),I.lineTo(P,3.5),I.lineTo(P,E);for(let w=0;w<=32;w++){let T=w/32*Math.PI;I.lineTo(Math.cos(T)*P,E+Math.sin(T)*P)}let L=new qn(I,24);L.translate(0,0,R),o.fill(L,Ae(.5));let g=[[-P,3.5,R],[P,3.5,R],[P,E,R]];for(let w=0;w<=32;w++){let T=w/32*Math.PI;g.push([Math.cos(T)*P,E+Math.sin(T)*P,R])}o.poly(g,.9,!0);for(let w=-P+1.7;w<P;w+=1.7){let T=E+Math.sqrt(Math.max(0,P*P-w*w));o.seg([w,3.5,R,w,T,R],.4)}for(let w=3.5+1.6;w<E+P;w+=1.6){let T=w<=E?P:Math.sqrt(Math.max(0,P*P-(w-E)**2));o.seg([-T,w,R,T,w,R],.4)}for(let w=1;w<8;w++){let T=w/8*Math.PI;o.seg([0,E,R,Math.cos(T)*P,E+Math.sin(T)*P,R],.4)}for(let w of[-8.5,8.5])o.poly([[w-1.6,0,R],[w-1.6,4.2,R],[w+1.6,4.2,R],[w+1.6,0,R]],.7)}for(let _=n+12;_<=s-10;_+=16){let S=e+.5+l;o.seg([0,9.8+1.2,_,0,S-.3,_],.35);for(let[C,P,E]of[[1.6,0,.85],[1.1,.7,.6],[.6,1.2,.5]]){let R=[];for(let I=0;I<=32;I++){let L=I/32*Math.PI*2;R.push([Math.cos(L)*C,9.8+P,_+Math.sin(L)*C])}o.poly(R,E)}for(let C=0;C<8;C++){let P=C/8*Math.PI*2;o.seg([Math.cos(P)*1.6,9.8,_+Math.sin(P)*1.6,0,9.8+1.2,_],.35)}}{let _=n+.16,y=qt.HW,S=qt.H;o.poly([[-y,0,_+.13],[-y,S,_+.13],[y,S,_+.13],[y,0,_+.13]],.95),o.poly([[-y-.3,0,_+.13],[-y-.3,S+.3,_+.13],[y+.3,S+.3,_+.13],[y+.3,0,_+.13]],.5),o.box(2*y+.6,.3,.24,0,S+.15,_,b.n4,.6);for(let C of[-1,1])o.box(.3,S,.24,C*(y+.15),S/2,_,b.n4,.6)}for(let _=n+10;_<=s-12;_+=8){let y=t-4.6;o.box(1,1.1,6.2,y,.55,_,b.n4,.8),o.box(1.2,.08,6.4,y,1.14,_,b.n3,.8);let S=[];for(let C=-3;C<=3;C++)S.push(y-.1,1.18,_+C*.9,y-.1,2.5,_+C*.9);o.seg(S,.45),o.seg([y-.1,2.5,_-2.7,y-.1,2.5,_+2.7,y-.1,1.9,_-2.7,y-.1,1.9,_+2.7],.6),o.box(.06,.5,4.2,y-.1,2.85,_,b.royal,.8)}for(let _=n+14;_<=s-10;_+=8.5)for(let y of[-1,1])c_(o,-t+5.6+y*.42,_,y);for(let _=n+18.25;_<=s-10;_+=17)fd(o,-t+5.6,_,1.2,lt(_));for(let _ of[n+9,n+25,n+41,n+57])for(let y of[-1,1])fd(o,y*(t-5.2),_+4.5*y*0,.7,lt(_*y),!0);{for(let S of[3.2,2.7,1.2]){let C=[];for(let P=0;P<=64;P++){let E=P/64*Math.PI*2;C.push([Math.cos(E)*S,.012,6+Math.sin(E)*S])}o.poly(C,S>3?.5:.35)}let y=[];for(let S=0;S<16;S++){let C=S/16*Math.PI*2,P=S%4?1.9:2.7;y.push(0,.012,6,Math.cos(C)*P,.012,6+Math.sin(C)*P)}o.seg(y,.3)}for(let _ of[-1,1]){for(let S=n+4;S<=s-4;S+=8){let C=_*(t-.05);o.box(.12,.7,.34,C,2.7,S+4,b.n4,.7),o.box(.22,.12,.5,C-_*.12,3.1,S+4,Ae(.85),.6)}o.box(.08,.9,r-2,_*(t-.06),e-1.6,0,b.n3,.75);let y=[];for(let S=n+1;S<s-1;S+=.6)y.push(_*(t-.11),e-2.05,S,_*(t-.11),e-1.85,S);o.seg(y,.3)}u_(o,t-9.5,22);let u=new Qt;Fl(o,u,t-6.6,n+13.2,-1,0),Fl(o,u,t-6.6,n+14.45,-1,1),Fl(o,u,t-6.6,n+15.7,-1,2),dd(o,u,t-6.7,n+18.2,-1),dd(o,u,-t+6.7,n+12.6,1),Fl(o,u,-t+6.6,n+15.2,1,1);{let _=[];for(let y=s-6;y>Ze.GATE_Z+2.2;y-=.5)_.push(-.3,.013,y,.3,.013,y);o.seg(_,.2),o.seg([-.3,.013,s-6,-.3,.013,Ze.GATE_Z+2.2,.3,.013,s-6,.3,.013,Ze.GATE_Z+2.2],.45)}for(let[_,y,S,C,P]of[[-t+.08,n+26,"Waiting area","\u5019\u8F66\u533A \xB7 Salle d\u2019attente",Math.PI/2],[t-.08,n+26,"Tickets","\u552E\u7968 \xB7 Billets",-Math.PI/2],[-t+.08,s-10,"Exit","\u51FA\u53E3 \xB7 Sortie",Math.PI/2],[t-.08,s-10,"Information","\u95EE\u8BAF \xB7 Renseignements",-Math.PI/2]])u.add(h_(S,C,_,3.6,y,P,3.4));i.add(u),i.add(o.build());let d=Ul(!1);d.group.position.z=n,i.add(d.group);let p=f_();p.group.position.set(0,Ze.BOARD_Y,Ze.BOARD_Z+.6),i.add(p.group);let M=d_();M.group.position.set(0,Ze.BOARD_Y+Ze.BOARD_H/2+2,Ze.BOARD_Z+.6),i.add(M.group);let x=p_();x.group.position.z=Ze.GATE_Z,i.add(x.group);function m(_){p.update(_),M.update()}return{scene:i,board:p,gates:x,update:m}}function c_(i,t,e,n){i.box(.5,.07,4.6,t,.46-.035,e,b.n4,.8),i.box(.07,.46,4.6,t-n*.26,.46+.3,e,b.n4,.8);for(let o of[-4.6/2+.12,0,4.6/2-.12])i.box(.06,.46-.07,.06,t+n*.16,(.46-.07)/2,e+o,b.n3,.6),i.box(.06,.46+.53,.06,t-n*.25,(.46+.53)/2,e+o,b.n3,.6),i.box(.5,.015,.12,t,.008,e+o,b.n3,.6);for(let o of[-4.6/2+.05,4.6/2-.05])i.box(.42,.05,.05,t,.46+.22,e+o,b.n3,.6);for(let o of[-4.6/2+.05,4.6/2-.05])i.box(.04,.22,.04,t+n*.14,.46+.11,e+o,b.n3,.5)}function fd(i,t,e,n,s,r=!1){let o=.9*n,a=.75*n;i.box(o,a,o,t,a/2,e,b.n4,.8),i.box(o+.08,.06,o+.08,t,a,e,b.n3,.7);let l=[],c=r?2.6:1.1*n+.6,h=r?14:11;r&&i.seg([t,a,e,t,c-.4,e],.6);for(let u=0;u<h;u++){let d=u/h*Math.PI*2+s*6,p=(r?1.05:.7*n)*(.75+.25*lt(s+u)),M=r?c-.4:a+.05,x=M+(r?.5:.5+.5*lt(s*3+u)),m=t+Math.cos(d)*p,_=e+Math.sin(d)*p,y=x-(r?.7:.15)*lt(u+s),S=t+Math.cos(d)*p*.55,C=e+Math.sin(d)*p*.55,P=x+.18,E=-Math.sin(d)*.13,R=Math.cos(d)*.13;l.push(t,M,e,S+E,P,C+R,m,y,_,t,M,e,m,y,_,S-E,P,C-R),i.poly([[t,M,e],[S+E,P,C+R],[m,y,_],[S-E,P,C-R],[t,M,e]],.55),i.seg([t,M,e,m,y,_],.3)}let f=new he;f.setAttribute("position",new ae(l,3)),i.fill(f,Ae(.55))}function h_(i,t,e,n,s,r,o){let a=o*.3,l=new Vt(new te(o,a),new jt({map:Se(1024,Math.round(1024*a/o),(c,h,f)=>{c.fillStyle=nt(b.royal),c.fillRect(0,0,h,f),c.strokeStyle=nt(b.white,.9),c.lineWidth=6,c.strokeRect(10,10,h-20,f-20),c.fillStyle=nt(b.white),c.textBaseline="middle",c.font=`600 ${Math.round(f*.34)}px ${De}`,c.fillText(i,44,f*.38),c.font=`500 ${Math.round(f*.17)}px ${le}`,c.fillStyle=nt(b.white,.8),c.fillText(t,46,f*.72)})}));return l.position.set(e,n,s),l.rotation.y=r,l}function Fl(i,t,e,n,s,r){i.box(.8,1.95,1.15,e,1.95/2,n,b.n4,.85),i.box(.8+.04,.08,1.15+.04,e,1.95+.04,n,b.n3,.7);let c=new Vt(new te(1.15-.08,1.95-.1),new jt({map:Se(256,432,(h,f,u)=>{h.fillStyle=nt(b.navy),h.fillRect(0,0,f,u),h.fillStyle=nt(r===1?b.royal:b.n4),h.fillRect(8,8,f-16,40),h.fillStyle=nt(b.white),h.font=`600 22px ${De}`,h.textBaseline="middle",h.fillText(r===1?"Drinks \u996E\u6599":r===2?"Tea \xB7 Coffee":"Water \u6C34",18,29),h.fillStyle=nt(b.n2),h.fillRect(12,58,f-24,250),h.strokeStyle=nt(b.white,.6),h.lineWidth=2,h.strokeRect(12,58,f-24,250);for(let d=0;d<4;d++)for(let p=0;p<5;p++){let M=22+p*45,x=66+d*61,m=(d+p+r)%3;h.fillStyle=nt(d%2?b.r2:b.white,.85),h.beginPath(),h.roundRect(M+8,x+14-m*4,20,34+m*4,6),h.fill(),h.fillStyle=nt(b.navy),h.fillRect(M+12,x+8-m*4,12,8),h.fillStyle=nt(b.white,.9),h.fillRect(M+10,x+50,16,5)}h.fillStyle=nt(b.black),h.fillRect(f-70,326,46,70),h.strokeStyle=nt(b.white,.5),h.strokeRect(f-70,326,46,70),h.fillStyle=nt(b.white,.8),h.fillRect(f-58,340,22,4),h.fillStyle=nt(b.black),h.fillRect(16,372,130,44),h.strokeRect(16,372,130,44)})}));c.position.set(e+s*(.8/2+.005),1.95/2,n),c.rotation.y=s*Math.PI/2,t.add(c)}function dd(i,t,e,n,s){[["Cans","\u7F50","circle"],["Bottles","\u74F6","circle"],["Paper","\u7EB8","slot"],["Other","\u5176\u4ED6","square"]].forEach(([c,h,f],u)=>{let d=n+(u-1.5)*.5;i.box(.5,.95,.46,e,.95/2,d,u%2?b.n4:b.n3,.8),i.box(.5+.02,.05,.46+.02,e,.95+.025,d,b.n2,.7);let p=e+s*(.5/2+.006);if(f==="circle"){let x=[];for(let m=0;m<=20;m++){let _=m/20*Math.PI*2;x.push([p,.95-.22+Math.sin(_)*.09,d+Math.cos(_)*.09])}i.poly(x,.85)}else f==="slot"?i.poly([[p,.95-.2,d-.15],[p,.95-.2,d+.15],[p,.95-.25,d+.15],[p,.95-.25,d-.15],[p,.95-.2,d-.15]],.85):i.poly([[p,.95-.14,d-.11],[p,.95-.14,d+.11],[p,.95-.33,d+.11],[p,.95-.33,d-.11],[p,.95-.14,d-.11]],.85);let M=new Vt(new te(.46-.04,.22),new jt({map:Se(256,120,(x,m,_)=>{x.fillStyle=nt(u===3?b.n4:b.royal),x.fillRect(0,0,m,_),x.fillStyle=nt(b.white),x.textBaseline="middle",x.textAlign="center",x.font=`600 40px ${De}`,x.fillText(c,m/2,_*.36),x.font=`500 32px ${De}`,x.fillStyle=nt(b.white,.85),x.fillText(h,m/2,_*.78)})}));M.position.set(p+s*.001,.95-.55,d),M.rotation.y=s*Math.PI/2,t.add(M)}),i.box(.5+.1,.08,4*(.46+.04)+.1,e,.04,n,b.n2,.6)}function u_(i,t,e){let n=(s,r)=>{let o=[];for(let a=0;a<8;a++){let l=a/8*Math.PI*2+Math.PI/8;o.push([t+Math.cos(l)*s,r,e+Math.sin(l)*s])}return o};i.prism(n(1.5,0).map(([s,,r])=>[s,r]),0,1.05,b.n4,.8,0),i.prism(n(1.6,0).map(([s,,r])=>[s,r]),1.05,1.15,b.n3,.8,0);for(let s of n(1.45,0))i.seg([s[0],1.15,s[2],s[0],2.6,s[2]],.5);i.prism(n(1.7,0).map(([s,,r])=>[s,r]),2.6,2.9,b.n3,.8,0),i.prism(n(.7,0).map(([s,,r])=>[s,r]),2.9,3.6,b.n4,.8,0),i.poly(n(.71,3.25),.7,!0)}var Ch=[];function md(i){Ch=i}function f_(){let n=Math.max(4,Math.min(6,Ch.length-1)),s=622/n,r=-1,o=-1,a=Se(2048,820,()=>{o=-1},{aniso:16}),l=a.userData.ctx,c=new Qt,{BOARD_W:h,BOARD_H:f}=Ze,u=new Jt;u.box(h+.6,f+.6,.5,0,0,-.3,b.black,.9);for(let I of[-h/2+1,h/2-1])u.seg([I,f/2+.3,-.3,I,f/2+3.4,-.3],.5);c.add(u.build());let d=new Vt(new te(h,f),new jt({map:a}));d.position.z=.01,c.add(d);let p="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",M=["ON TIME","ON TIME","DELAYED","CANCELLED"],x=[],m=(I,L)=>{let g=M.filter(w=>w!==I.status);I.status=g[Math.floor(Math.random()*g.length)],I.flap=L,I.next=L+4+Math.random()*6};function _(I){let L=Ch.slice(1,n+1);for(;x.length<L.length;){let g={status:"ON TIME",flap:-1,next:0};x.push(g)}return L.forEach((g,w)=>{let T=x[w];if(T.st=g,g.id==="contact"){T.status="BOARDING";return}T.next||(T.status=M[Math.floor(Math.random()*M.length)],T.next=I+2+Math.random()*6)}),L}function y(I,L,g,w){if(I<0)return g;let T=w-I-L*.06,v="";for(let A=0;A<g.length;A++){let N=A*.035+.25;T>N||g[A]===" "?v+=g[A]:v+=T<0?" ":p[Math.floor(lt(A*31+Math.floor(w*30)+L)*p.length)]}return v}let S=nt(b.white),C="rgba(244,246,255,.62)";function P(I,L,g,w,T){let v=g;for(l.font=`${L} ${v}px ${w}`;l.measureText(I).width>T&&v>26;)v-=2,l.font=`${L} ${v}px ${w}`}let E={contact:"7"};function R(I){let L=_(I);l.fillStyle=nt(b.black),l.fillRect(0,0,2048,820),l.fillStyle=nt(b.royal),l.fillRect(0,0,2048,128),l.fillStyle=S,l.font=`600 64px ${De}`,l.textBaseline="middle",l.textAlign="left",l.fillText("Departures",48,128/2+2);let g=new Date,w=String(g.getHours()).padStart(2,"0"),T=String(g.getMinutes()).padStart(2,"0");l.font=`600 58px ${le}`,l.fillStyle=S,l.textAlign="right",l.fillText(`${w}:${T}`,2e3,128/2+4),l.textAlign="left";let v=[60,300,1488,1988],A=192;l.font=`500 30px ${le}`,l.fillStyle=C,l.fillText("TIME",v[0],162),l.fillText("DESTINATION",v[1],162),l.fillText("TRACK",v[2],162),l.textAlign="right",l.fillText("STATUS",v[3],162),l.textAlign="left";let N=g.getHours()*60+g.getMinutes();L.forEach((D,z)=>{let F=x[z],H=A+z*s,O=H+s/2+2;z%2&&(l.fillStyle=nt(b.navy,.9),l.fillRect(24,H+3,2e3,s-6)),D.id==="contact"&&(l.fillStyle=nt(b.royal,.55),l.fillRect(24,H+3,2e3,s-6),l.fillStyle=S,l.fillRect(24,H+3,8,s-6));let W=N+2+z*7,X=`${String(Math.floor(W/60)%24).padStart(2,"0")}:${String(W%60).padStart(2,"0")}`;l.font=`500 44px ${le}`,l.fillStyle=S,l.fillText(y(r,z,X,I),v[0],O),P(D.name,600,60,De,v[2]-v[1]-60),l.fillText(y(r,z,D.name,I),v[1],O),l.font=`600 48px ${le}`,l.fillText(y(r,z,E[D.id]||String([5,6,8,9,4][z%5]),I),v[2]+30,O);let k=Math.max(r,F.flap);l.font=`600 40px ${le}`,l.textAlign="right",l.fillStyle=F.status==="BOARDING"?S:F.status==="CANCELLED"?"rgba(244,246,255,.5)":F.status==="DELAYED"?nt(b.r2):C;let J=y(k,z,F.status,I);if(l.fillText(J,v[3],O),F.status==="BOARDING"){let j=l.measureText("BOARDING").width;Math.floor(I*1.6)%2&&(l.fillStyle=S,l.fillRect(v[3]-j-34,O-8,16,16))}l.textAlign="left",l.fillStyle="rgba(244,246,255,.1)",l.fillRect(24,H+s-2,2e3,2)}),a.needsUpdate=!0}return{group:c,face:d,flap(I){r=I,o=-1},update(I){let L=r>=0&&I-r<2.4;for(let w of x)w.st&&w.st.id!=="contact"&&w.next&&I>w.next&&m(w,I),w.flap>=0&&I-w.flap<1&&(L=!0);let g=L?-2:Math.floor(I*1.6)*1e3+Math.floor(Date.now()/3e4);(L||g!==o)&&(R(I),o=g)}}}function d_(){let i=new Qt,t=new Jt,e=(l,c)=>{let h=[];for(let f=0;f<=64;f++){let u=f/64*Math.PI*2;h.push([Math.cos(u)*l,Math.sin(u)*l,.02])}t.poly(h,c)},n=new pi(1.3,64);t.fill(n,b.navy),e(1.3,.95),e(1.12,.4);for(let l=0;l<12;l++){let c=l/12*Math.PI*2,h=l%3?1:.88;t.seg([Math.sin(c)*h,Math.cos(c)*h,.02,Math.sin(c)*1.1,Math.cos(c)*1.1,.02],.9)}i.add(t.build(!1));let s=new jt({color:b.white}),r=new Vt(new te(.08,.6),s);r.geometry.translate(0,.26,0),r.position.z=.04,i.add(r);let o=new Vt(new te(.05,.92),s);o.geometry.translate(0,.42,0),o.position.z=.05,i.add(o);let a=new Vt(new te(.02,1),new jt({color:b.r2}));return a.geometry.translate(0,.38,0),a.position.z=.06,i.add(a),{group:i,update(){let l=new Date,c=l.getSeconds(),h=l.getMinutes()+c/60,f=l.getHours()%12+h/60;a.rotation.z=-c/60*Math.PI*2,o.rotation.z=-h/60*Math.PI*2,r.rotation.z=-f/12*Math.PI*2}}}function p_(){let i=new Qt,t=new Jt,e=[-4.55,-3.25,-1.95,-.65,.65,1.95,3.25,4.55];for(let l of e)if(t.box(.26,1.05,1.7,l,.525,0,b.n3,.9),t.box(.28,.06,1.72,l,1.08,0,b.black,.6),t.seg([l,1.115,-.7,l,1.115,.7],.9),l>-4.5){let c=l-.02;t.box(.2,.09,.22,c,1.155,.6,b.n4,.95),t.box(.11,.016,.006,c,1.168,.712,b.black,.9),t.box(.11,.008,.004,c,1.19,.712,b.royal,0),t.seg([c-.03,1.204,.74,c,1.204,.7,c,1.204,.7,c+.03,1.204,.74],.9)}for(let l of[-1,1])t.box(7,1.1,.05,l*8.6,.55,0,Ae(.3),.6);for(let l=0;l<e.length-1;l++){let c=(e[l]+e[l+1])/2;t.poly([[c-.25,.01,2.2],[c,.01,1.7],[c+.25,.01,2.2]],.5)}i.add(t.build());let n=[],s=new jt({color:Ae(.55),transparent:!0,opacity:.55,side:Ke,depthWrite:!1}),r=new Rn({color:b.white,transparent:!0,opacity:.85}),o=new te(.46,.75),a=new $i(o);for(let l=0;l<e.length-1;l++)for(let c of[0,1]){let h=new Qt;h.position.set(c?e[l+1]-.13:e[l]+.13,.85,0);let f=new Vt(o,s);f.position.x=c?-.23:.23,h.add(f);let u=new Ii(a,r);u.position.x=f.position.x,h.add(u),i.add(h),n.push({pivot:h,side:c,lane:l})}return{group:i,slot:new Y(.63,1.168,.716),open(l){for(let c of n)c.lane===3&&(c.pivot.rotation.y=(c.side?1:-1)*l*1.45)}}}var Tt={LEN:104,NOSE:17,A:1.7,CY:2.35,B:1.85,N:4,DOOR_Z:50.6,DOOR_W:1.1,DOOR_Y0:1.2,DOOR_Y1:3.3,FLOOR:1.2,ROW0:28.5,PITCH:1.22,ROWS:17,SEAT_ROW:13,CAR:[26,52]},mo=Tt.ROW0+Tt.SEAT_ROW*Tt.PITCH;function po(i){let t=Math.min(_e(i/Tt.NOSE,0,1),_e((Tt.LEN-i)/Tt.NOSE,0,1)),e=Tt.A*(.16+.84*Math.pow(t,.45)),n=1.22+(Tt.CY+Tt.B-1.22)*(1-Math.pow(1-t,2.3)),s=Tt.CY-Tt.B+.6*Math.pow(1-t,1.6);return{hw:e,cy:(n+s)/2,hh:(n-s)/2}}function gd(i){let t=(i-Tt.CY)/Tt.B;return Math.sign(t)*Math.asin(Math.pow(Math.abs(t),Tt.N/2))}function xd(i,t){return Math.sign(i)*Math.pow(Math.abs(i),t)}function fo(i,t,e=0){let n=po(i);return[(n.hw+e)*xd(Math.cos(t),2/Tt.N),n.cy+(n.hh+e)*xd(Math.sin(t),2/Tt.N),i]}function Ge(i,t,e=.004){let n=po(i),s=(t-n.cy)/n.hh;return Math.abs(s)>=.999?null:[(n.hw+e)*Math.pow(1-Math.pow(Math.abs(s),Tt.N),1/Tt.N),t,i]}function _d(i,t,e){let n=[],s=[],r=[],o=t.length;for(let l of i)for(let c of t){let h=fo(l,c);n.push(...h),s.push(l/Tt.LEN,(h[1]-.5)/3.7)}for(let l=0;l<i.length-1;l++)for(let c=0;c<o-1;c++){if(e&&!e(i[l],i[l+1],t[c],t[c+1]))continue;let h=l*o+c,f=h+1,u=h+o,d=u+1;r.push(h,f,u,f,d,u)}let a=new he;return a.setAttribute("position",new ae(n,3)),a.setAttribute("uv",new ae(s,2)),a.setIndex(r),a}var is=[[0,26],[26,52],[52,78],[78,Tt.LEN]];function m_(){let i=[];for(let[t,e]of is){let n=Math.max(t+3.2,Tt.NOSE-1),s=Math.min(e-3.2,Tt.LEN-Tt.NOSE+1);for(let r=n;r<s;r+=Tt.PITCH)i.push(r)}return i}function lr(){let i=[];for(let[t,e]of is)t>1&&i.push(t+1.4),e<Tt.LEN-1&&i.push(e-1.4);return i}function g_(){let e=s=>s/Tt.LEN*4096,n=s=>512-(s-.5)/3.7*512;return Se(4096,512,s=>{s.fillStyle=nt(b.n3),s.fillRect(0,0,4096,512),s.fillStyle=nt(b.navy),s.fillRect(0,n(.95),4096,512-n(.95)),s.fillStyle=nt(b.royal),s.fillRect(0,n(1.78),4096,n(1.5)-n(1.78));for(let r of lr())s.fillStyle=nt(b.n4),s.fillRect(e(r-.55),n(3.3),e(1.1),n(1.2)-n(3.3));for(let[r,o]of[[7.2,13.4],[Tt.LEN-13.4,Tt.LEN-7.2]]){s.fillStyle=nt(b.black),s.beginPath();let a=r<50,l=a?r:o,c=a?o:r;s.moveTo(e(l),n(3.02)),s.quadraticCurveTo(e((l+c)/2),n(3.5),e(c),n(4.3)),s.lineTo(e(c),n(4.4)),s.lineTo(e(l),n(4.4)),s.closePath(),s.fill()}s.fillStyle=nt(b.white),s.fillRect(e(1.2),n(1.62),e(2.6),n(1.38)-n(1.62)),s.fillRect(e(Tt.LEN-3.8),n(1.62),e(2.6),n(1.38)-n(1.62)),s.font=`600 44px ${De}`,s.textBaseline="middle",s.fillStyle=nt(b.white);for(let r of[18.5,70.5])s.save(),s.scale(1,1.6),s.fillText("BULLET TRAIN",e(r),n(1.2)/1.6),s.restore()},{aniso:16})}function yd(){let i=new Qt,t=[];for(let T=0;T<Tt.NOSE;T+=.3)t.push(T);for(let T=Tt.NOSE;T<=Tt.LEN-Tt.NOSE;T+=1)t.push(T);for(let T=Tt.LEN-Tt.NOSE+.3;T<Tt.LEN;T+=.3)t.push(T);t.push(Tt.LEN);let e=Tt.DOOR_Z-Tt.DOOR_W/2,n=Tt.DOOR_Z+Tt.DOOR_W/2,s=lr();for(let T of s)t.push(T-Tt.DOOR_W/2,T+Tt.DOOR_W/2);t.sort((T,v)=>T-v);let r=gd(Tt.DOOR_Y0),o=gd(Tt.DOOR_Y1),a=[];for(let T=0;T<=64;T++)a.push(-Math.PI+T/64*Math.PI*2);a.push(r,o),a.sort((T,v)=>T-v);let l=(T,v)=>s.some(A=>T>=A-Tt.DOOR_W/2-1e-6&&v<=A+Tt.DOOR_W/2+1e-6),c=(T,v,A,N)=>!(l(T,v)&&A>=r-1e-6&&N<=o+1e-6),h=new jt({map:g_(),polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});i.add(new Vt(_d(t,a,c),h));for(let T of[0,Tt.LEN]){let v=po(T),A=new Vt(new fn(1,20,12),new jt({color:b.n3}));A.scale.set(v.hw,v.hh,.25),A.position.set(0,v.cy,T),i.add(A)}let f=new Jt,u=(T,v,A=.006)=>{let N=[];for(let D=0;D<=48;D++)N.push(fo(T,-Math.PI+D/48*Math.PI*2,A));f.poly(N,v)};for(let T=.6;T<Tt.NOSE;T+=1.2)u(T,.4),u(Tt.LEN-T,.4);for(let[T]of is.slice(1))u(T-.18,.75),u(T+.18,.75);let d=[];for(let T=.15;T<=Tt.LEN-.15;T+=.5)d.push(T);for(let T of[Math.PI/2,1.05,Math.PI-1.05,0,Math.PI,-.7,-Math.PI+.7])f.poly(d.map(v=>fo(v,T,.006)),T===Math.PI/2?.7:.4);for(let T of[.95,1.5,1.78,2.05,2.95])for(let v of[-1,1]){let A=[];for(let N of d){let D=Ge(N,T);D?A.push([v*D[0],D[1],D[2]]):A.length&&(A.length>1&&f.poly(A,T===2.05||T===2.95?.22:.6),A=[])}A.length>1&&f.poly(A,T===2.05||T===2.95?.22:.6)}let p=(T,v,A,N,D,z)=>{let F=[];for(let H=0;H<=4;H++){let O=Ge(T+(v-T)*H/4,A);O&&F.push([D*O[0],A,O[2]])}for(let H=0;H<=4;H++){let O=A+(N-A)*H/4,W=Ge(v,O);W&&F.push([D*W[0],O,v])}for(let H=0;H<=4;H++){let O=Ge(v-(v-T)*H/4,N);O&&F.push([D*O[0],N,O[2]])}for(let H=0;H<=4;H++){let O=N-(N-A)*H/4,W=Ge(T,O);W&&F.push([D*W[0],O,T])}F.length>2&&f.poly(F,z,!0)},M=[],x=(T,v,A,N,D)=>{let H=[];for(let O=0;O<=3;O++){let W=[];for(let X=0;X<=2;X++){let k=T+(v-T)*O/3,J=A+(N-A)*X/2,j=Ge(k,J,.012);W.push(j?[D*j[0],J,k]:null)}H.push(W)}for(let O=0;O<3;O++)for(let W=0;W<2;W++){let X=H[O][W],k=H[O+1][W],J=H[O][W+1],j=H[O+1][W+1];X&&k&&J&&j&&M.push(...X,...k,...J,...k,...j,...J)}};for(let T of m_())for(let v of[-1,1])p(T-.31,T+.31,2.05,2.95,v,.75),x(T-.3,T+.3,2.06,2.94,v);for(let T of lr())for(let v of[-1,1])v>0||(p(T-.2,T+.2,2.3,2.95,v,.6),x(T-.19,T+.19,2.31,2.94,v));{let T=new he;T.setAttribute("position",new ae(M,3)),f.fill(T,Ae(.45))}for(let T of lr())for(let v of[-1,1])v>0||p(T-.55,T+.55,1.2,3.3,v,.8);for(let T of[-1,1])for(let[v,A]of[[7.2,13.4],[Tt.LEN-7.2,Tt.LEN-13.4]]){let N=[];for(let D=0;D<=10;D++){let z=v+(A-v)*D/10,F=3.02+(4.3-3.02)*Math.pow(D/10,1.6),H=Ge(z,F,.01);H&&N.push([T*H[0],F,z])}f.poly(N,.85)}f.box(2.6,.5,Tt.LEN-18,0,.62,Tt.LEN/2,b.black,.5);for(let T of[[6,22],[30,48],[56,74],[82,98]])for(let v of T){f.box(2.3,.4,2.6,0,.5,v,b.black,.7);for(let A of[-.85,.85])for(let N of[-1,1]){let D=[];for(let z=0;z<=20;z++){let F=z/20*Math.PI*2;D.push([N*1.2,.43+Math.sin(F)*.43,v+A+Math.cos(F)*.43])}f.poly(D,.7)}}let m=Tt.CY+Tt.B-.05;f.box(1.6,.3,3.4,0,m+.1,64,b.n4,.8),f.poly([[0,m+.25,65.3],[0,m+1,64.2],[0,m+1.6,64.9]],.85),f.seg([-.7,m+1.6,64.9,.7,m+1.6,64.9],.85);let _=(T,v,A,N,D,z)=>p(T,v,A,N,D,z);for(let T of[-1,1]){for(let[A,N]of[[2.4,4],[Tt.LEN-4,Tt.LEN-2.4]]){let D=[];for(let F=0;F<=16;F++){let H=F/16*Math.PI*2,O=(A+N)/2+Math.cos(H)*(N-A)/2,W=1.62+Math.sin(H)*.09,X=Ge(O,W,.01);X&&D.push([T*X[0],W,O])}D.length>4&&f.poly(D,.95,!0);let z=[];for(let F=0;F<=8;F++){let H=A+.2+(N-A-.4)*F/8,O=Ge(H,1.62,.012);O&&z.push([T*O[0],1.62,H])}z.length>1&&f.poly(z,.6)}let v=[];for(let A=Tt.NOSE-4;A<=Tt.LEN-Tt.NOSE+4;A+=.5){let N=Ge(A,1.86,.006);N&&v.push([T*N[0],1.86,A])}f.poly(v,.45);for(let[A,N]of is)for(let D=A+6.5;D<N-3;D+=6.5)if(!(D<Tt.NOSE||D>Tt.LEN-Tt.NOSE))for(let[z,F]of[[.98,1.48],[1.8,2.02],[2.98,3.5]]){let H=Ge(D,z),O=Ge(D,F);H&&O&&f.seg([T*H[0],z,D,T*O[0],F,D],.3)}for(let[A,N]of[[23.6,28.4],[49.6,54.4],[75.6,80.4]])_(A,N,.62,.92,T,.35);for(let A=10;A<Tt.LEN-10;A+=2.2){let N=Ge(A,.62),D=Ge(A,.92);N&&D&&!is.some(([z])=>Math.abs(A-z)<1.6)&&f.seg([T*N[0],.62,A,T*D[0],.92,A],.18)}for(let A of lr()){let N=A+.64,D=Ge(N,2,.01),z=Ge(N,2.32,.01);D&&z&&f.seg([T*D[0],2,N,T*z[0],2.32,N],.8)}}for(let T of[21.5,38,72,82.5]){let v=po(T).cy+po(T).hh;f.box(1.3,.32,4.6,0,v+.12,T,b.n4,.75),f.seg([-.5,v+.29,T-2,.5,v+.29,T-2,-.5,v+.29,T+2,.5,v+.29,T+2],.4)}for(let T of[-1.2,1.2]){let v=[];for(let A=0;A<=6;A++)v.push(.45,m+.25+A*.05,64+T,.55,m+.25+A*.05,64+T);f.seg(v,.5)}for(let T of[[6,22],[30,48],[56,74],[82,98]])for(let v of T)for(let A of[-1,1]){let N=A*1.27;f.seg([N,.36,v-1.45,N,.36,v+1.45,N,.74,v-1.2,N,.74,v+1.2,N,.36,v-1.45,N,.74,v-1.2,N,.36,v+1.45,N,.74,v+1.2],.75);for(let D of[-.85,.85]){f.box(.18,.2,.32,N,.43,v+D,b.n3,.6);let z=[];for(let F=0;F<6;F++)z.push(N,.74+F*.04,v+D-.12,N,.76+F*.04,v+D+.12);f.seg(z,.5)}}let y=f.build();i.add(y);let S=[];for(let T=0;T<=12;T++)S.push(r+(o-r)*T/12);let C=new jt({color:b.n4,side:Ke,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),P=[],E=new Jt;for(let T of s){let v=T-Tt.DOOR_W/2,A=T+Tt.DOOR_W/2,N=new Qt;N.add(new Vt(_d([v,T,A],S,null),C));let D=new Jt,z=[];for(let V=0;V<=12;V++)z.push(fo(v,S[V],.008));for(let V=12;V>=0;V--)z.push(fo(A,S[V],.008));D.poly(z,.95,!0);let F=[Ge(T-.2,2.3),Ge(T+.2,2.3),Ge(T+.2,2.95),Ge(T-.2,2.95)];D.poly(F,.8,!0);let H=Ge(T+.4,2,.012),O=Ge(T+.4,2.32,.012);if(D.seg([H[0],2,T+.4,O[0],2.32,T+.4],.8),N.add(D.build()),i.add(N),P.push(N),T>Tt.CAR[0]&&T<Tt.CAR[1])continue;let W=-.9,X=1.62,k=Tt.FLOOR,J=Tt.DOOR_Y1+.15,j=T-1.05,dt=T+1.05;E.box(.06,J-k,dt-j,W,(k+J)/2,T,Ae(.3),.6);for(let V of[j,dt])E.box(X-W,J-k,.06,(W+X)/2,(k+J)/2,V,Ae(.24),.6);E.box(X-W,.06,dt-j,(W+X)/2,k,T,b.navy,.5),E.box(X-W,.06,dt-j,(W+X)/2,J,T,Ae(.16),.5),E.box(.04,.05,.9,W+.04,2.95,T,Ae(.75),0),E.seg([W+.04,1.3,T-.6,W+.04,2.6,T-.6,W+.04,1.3,T+.6,W+.04,2.6,T+.6],.4)}i.add(E.build());function R(T){let v=_e(T/.25,0,1)*.07,A=_e((T-.25)/.75,0,1);for(let N of P)N.position.set(v,0,A*(Tt.DOOR_W+.05))}let I=T=>Se(256,256,(v,A,N)=>{v.clearRect(0,0,A,N),v.fillStyle=nt(b.white),v.font=`700 200px ${De}`,v.textAlign="center",v.textBaseline="middle",v.fillText(String(T),A/2,N/2+10)},{aniso:16});is.forEach(([T],v)=>{let A=new jt({map:I(v+6),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),N=Math.max(T+3.8,Tt.NOSE+1.5);for(let D of[-1,1]){let F=Ge(N,3.45,.02),H=Ge(N,3.45+.1,.02);if(!F||!H)continue;let O=Math.atan2(F[0]-H[0],.1),W=new Vt(new te(.5,.5),A);W.position.set(D*F[0],3.45,N),W.rotation.order="YXZ",W.rotation.y=D*Math.PI/2,W.rotation.x=-O,i.add(W)}});let L=T=>Se(256,256,(v,A,N)=>{v.clearRect(0,0,A,N),v.fillStyle=nt(b.royal),v.beginPath(),v.roundRect(8,8,A-16,N-16,28),v.fill(),v.strokeStyle=nt(b.white),v.lineWidth=8,v.stroke(),v.fillStyle=nt(b.white),v.font=`700 170px ${De}`,v.textAlign="center",v.textBaseline="middle",v.fillText(String(T),A/2,N/2+10)},{aniso:16}),g=is.map((T,v)=>new jt({map:L(v+6),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));for(let T of lr()){let v=is.findIndex(([H,O])=>T>=H&&T<O);if(v<0)continue;let A=3.62,N=Ge(T,A,.03),D=Ge(T,A+.1,.03);if(!N||!D)continue;let z=Math.atan2(N[0]-D[0],.1),F=new Vt(new te(.34,.34),g[v]);F.position.set(N[0],A,T),F.rotation.order="YXZ",F.rotation.y=Math.PI/2,F.rotation.x=-z,i.add(F)}let w=x_();return i.add(w.group),{group:i,setDoor:R,inside:w,shell:y}}function x_(){let i=new Qt,[t,e]=Tt.CAR,n=Tt.FLOOR,s=1.52,r=28,o=49.2,a=new Jt;a.box(2*s,.1,e-t,0,n-.05,(t+e)/2,b.navy,.5);for(let L=t+.5;L<e;L+=1.04)a.seg([-.32,n+.002,L,.32,n+.002,L],.12);a.seg([-.33,n+.003,t,-.33,n+.003,e,.33,n+.003,t,.33,n+.003,e],.35);let l=1.96,c=3.02,h=.46,f=[];for(let L=0;L<Tt.ROWS;L++)f.push(Tt.ROW0+L*Tt.PITCH-.12);let u=Ae(.3),d=Ae(.2);for(let L of[-1,1]){a.box(.08,l-n,o-r,L*s,(n+l)/2,(r+o)/2,d,.6),a.box(.08,3.22-c,o-r,L*s,(c+3.22)/2,(r+o)/2,u,.6);let g=r;for(let w of f){let T=w-h;T>g&&a.box(.08,c-l,T-g,L*s,(l+c)/2,(g+T)/2,u,.7),g=w+h,a.box(.2,.04,2*h+.1,L*(s-.08),l-.03,w,b.n4,.6)}a.box(.08,c-l,o-g,L*s,(l+c)/2,(g+o)/2,u,.7);for(let w of f){let T=L*(s-.05),v=w-h,A=w+h;a.box(.1,.05,2*h+.1,T,c-.025,w,b.navy,.95),a.box(.1,.05,2*h+.1,T,l+.025,w,b.navy,.95),a.box(.1,c-l,.05,T,(l+c)/2,v+.025,b.navy,.95),a.box(.1,c-l,.05,T,(l+c)/2,A-.025,b.navy,.95);let N=L*(s+.01);a.seg([N,l+.25,v+.12,N,l+.55,v+.32,N,l+.2,v+.3,N,l+.42,v+.45],.16)}for(let[w,T]of[[t,r],[o,e]])if(L>0){let v=w===o?Tt.DOOR_Z:t+1.4,A=v-Tt.DOOR_W/2,N=v+Tt.DOOR_W/2;a.box(.08,3.22-n,A-w,L*s,(n+3.22)/2,(w+A)/2,d,.6),a.box(.08,3.22-n,T-N,L*s,(n+3.22)/2,(N+T)/2,d,.6),a.box(.08,3.22-Tt.DOOR_Y1,N-A,L*s,(Tt.DOOR_Y1+3.22)/2,v,d,.6);for(let D of[A,N])a.box(.3,Tt.DOOR_Y1-n,.04,L*(s+.12),(n+Tt.DOOR_Y1)/2,D,b.n4,.7);a.box(.3,.04,N-A,L*(s+.12),n,v,b.n4,.7),a.box(.3,.04,N-A,L*(s+.12),Tt.DOOR_Y1,v,b.n4,.7)}else a.box(.08,3.22-n,T-w,L*s,(n+3.22)/2,(w+T)/2,d,.6);a.box(.42,.04,o-r-.4,L*(s-.22),3.1,(r+o)/2,null,.55)}for(let L of[r,o,t+.05,e-.05])a.box(s-.45,3.6-n,.08,-(s+.45)/2,(n+3.6)/2,L,u,.7),a.box(s-.45,3.6-n,.08,(s+.45)/2,(n+3.6)/2,L,u,.7),a.box(.9,3.6-3.32,.08,0,3.46,L,u,.7);for(let L of[-1,1]){let g=L*.58,w=L*1.4,T=o+.045;a.poly([[g,n+.12,T],[w,n+.12,T],[w,3.36,T],[g,3.36,T]],.5,!0),a.poly([[g+L*.08,n+.22,T],[w-L*.08,n+.22,T],[w-L*.08,2.3,T],[g+L*.08,2.3,T]],.25,!0),a.box(Math.abs(w-g)-.04,.05,.03,(g+w)/2,1.02+n*0,T,b.navy,.6)}a.seg([-.45,n,o+.045,-.45,3.32,o+.045,.45,n,o+.045,.45,3.32,o+.045,-.45,3.32,o+.045,.45,3.32,o+.045],.8);{let L=Se(512,256,(w,T,v)=>{w.fillStyle=nt(b.royal),w.fillRect(0,0,T,v),w.strokeStyle=nt(b.white),w.lineWidth=6,w.strokeRect(8,8,T-16,v-16),w.fillStyle=nt(b.white),w.textBaseline="middle",w.font=`700 150px ${De}`,w.fillText("7",40,v/2+6),w.font=`600 44px ${De}`,w.fillText("Car 7",170,v/2-28),w.font=`500 32px ${le}`,w.fillStyle=nt(b.white,.8),w.fillText("SEATS 1\u201317",170,v/2+30)},{aniso:8}),g=new Vt(new te(.44,.22),new jt({map:L,fog:!1}));g.position.set(.9,2.78,o+.05),i.add(g)}let p=3.09,M=Math.asin(s/p),x=new te(e-t,2*M,1,12),m=x.attributes.position;for(let L=0;L<m.count;L++){let g=m.getX(L)+(t+e)/2,w=Math.PI/2+m.getY(L);m.setXYZ(L,Math.cos(w)*p,3.62-p+Math.sin(w)*p,g)}a.fill(x,Ae(.16));for(let L of[-.62,.62])a.box(.1,.03,o-r-.6,L,3.47,(r+o)/2,Ae(.75),.9);let _=[-1.16,-.61,.61,1.16],y=new Jt;for(let L=0;L<Tt.ROWS;L++){let g=Tt.ROW0+L*Tt.PITCH;for(let w of _){a.box(.48,.14,.52,w,n+.44,g,b.n4,.55);let T=L===Tt.SEAT_ROW&&w===-1.16,v=T?y:a,A=new He(.46,.78,.13);A.rotateX(.2),A.translate(w,n+.8,g+.3),v.solid(A,Ae(.5),.6);let N=new He(.38,.22,.05);N.rotateX(.2),N.translate(w,n+1.04,g+.255),v.solid(N,b.white,0);let D=new He(.34,.24,.012);D.translate(0,.12,.072),D.rotateX(.2),D.translate(w,n+.8,g+.3),v.solid(D,b.n4,.55);let z=new He(.34,.16,.012);z.translate(0,-.2,.072),z.rotateX(.2),z.translate(w,n+.8,g+.3),v.solid(z,null,.35),a.box(.4,.38,.3,w,n+.19,g+.05,b.navy,.35)}for(let w of[-1.42,-.885,-.35,.35,.885,1.42])a.box(.06,.06,.5,w,n+.66,g+.02,b.black,.4)}i.add(a.build(!1));let S=y.build(!1);i.add(S);let C=Se(1024,96,()=>{},{aniso:8}),P=new jt({map:C,fog:!1});for(let[L,g]of[[r+.06,0],[o-.06,Math.PI]]){let w=new Vt(new te(1.5,.15),P);w.position.set(0,3.16,L),w.rotation.y=g,i.add(w)}let E="",R=-1;function I(L){let g=C.userData.ctx,w=1024,T=96;g.fillStyle=nt(b.black),g.fillRect(0,0,w,T),g.font=`600 58px ${De}`,g.textBaseline="middle",g.fillStyle=nt(b.white);let v=g.measureText(E).width+160,A=w-L*160%(v+w);g.fillText(E,A,T/2+2),C.needsUpdate=!0}return{group:i,mySeat:S,setLed(L){E=L},update(L){let g=Math.floor(L*30);E&&g!==R&&(R=g,I(L))}}}var __={work:1700,school:3400,contact:2600},yo={out:640,back:1150},Ss={L:1e3,POS:[0]};function Nh(i){Ss.POS=[0];for(let t=1;t<i.length;t++)Ss.POS.push(Ss.POS[t-1]+(__[i[t].id]||Ss.L))}var Mi=i=>-(Ss.POS[i]!=null?Ss.POS[i]:i*Ss.L),y_=-5.54,Ed=-.82;function M_(i){let t=new he;return t.setAttribute("position",new ae(i,3)),t}function en(i,t,e,{op:n=.3,verts:s=[],vop:r=.7,ringOps:o=null,capTop:a=!0,capBottom:l=!1}={}){let c=[],h=t[0].length;for(let u=0;u<t.length-1;u++){let d=t[u],p=t[u+1];for(let M=0;M<h;M++){let x=(M+1)%h;c.push(...d[M],...d[x],...p[M],...d[x],...p[x],...p[M])}}let f=u=>{let d=[0,0,0];for(let p of u)d[0]+=p[0]/h,d[1]+=p[1]/h,d[2]+=p[2]/h;for(let p=0;p<h;p++)c.push(...d,...u[p],...u[(p+1)%h])};a&&f(t[t.length-1]),l&&f(t[0]),e!=null&&i.fill(M_(c),e),t.forEach((u,d)=>{let p=o?o[d]:n;p>0&&i.poly(u,p,!0)});for(let u of s)i.poly(t.map(d=>d[u]),r)}var Mo=(i,t,e,n,s=40,r=0)=>{let o=[];for(let a=0;a<s;a++){let l=r+a/s*Math.PI*2;o.push([i+Math.cos(l)*e,n,t+Math.sin(l)*e])}return o};function wn(i,t,e,n,s,r={}){let o=r.n||40;en(i,n.map(([a,l])=>Mo(t,e,Math.max(a,.01),l,o)),s,r)}function ne(i,t,e,n,s=0){let r=Math.cos(s),o=Math.sin(s);return[[-e/2,-n/2],[e/2,-n/2],[e/2,n/2],[-e/2,n/2]].map(([a,l])=>[i+a*r+l*o,t-a*o+l*r])}function oi(i,t,e,n,s,r=0){let o=Math.cos(r),a=Math.sin(r),l=e/2,c=n/2;return[[-l+s,-c],[l-s,-c],[l,-c+s],[l,c-s],[l-s,c],[-l+s,c],[-l,c-s],[-l,-c+s]].map(([h,f])=>[i+h*o+f*a,t-h*a+f*o])}function oe(i,t,e,n,s,{floor:r=4,floorOp:o=.13,mull:a=0,mullOp:l=.1,op:c=.8,roof:h=!0}={}){if(i.prism(t,e,n,s,c,r,o),h&&r>0&&n-e>12){let f=0,u=0;for(let[m,_]of t)f+=m/t.length,u+=_/t.length;let d=t.map(([m,_])=>[f+(m-f)*.9,n+1.1,u+(_-u)*.9]);i.poly(d,Math.min(.5,c*.5),!0);let p=.34+lt(f*.37+u*.11)*.14,M=3+lt(f+u)*3,x=t.map(([m,_])=>[f+(m-f)*p+(m-f)*.08,u+(_-u)*p]);if(i.prism(x,n,n+M,b.n3,c*.8,0),n-e>110){let m=8+lt(f*.9)*14;i.seg([f,n+M,u,f,n+M+m,u,f-2,n+M+m*.6,u,f+2,n+M+m*.6,u],.6)}}if(a>0)for(let f=0;f<t.length;f++){let[u,d]=t[f],[p,M]=t[(f+1)%t.length],x=Math.hypot(p-u,M-d),m=Math.floor(x/a),_=[];for(let y=1;y<m;y++){let S=y/m,C=u+(p-u)*S,P=d+(M-d)*S;_.push(C,e,P,C,n,P)}_.length&&i.seg(_,l)}}var ge=(i,t,e)=>{let n=zn.degToRad(e);return[Ed-t*Math.cos(n),i-t*Math.sin(n)]};function _o(i,t,e,n,s,r,{rings:o=9,color:a=b.n2,op:l=.28}={}){let h=[];for(let u=0;u<56;u++){let d=u/56*Math.PI*2;h.push(1+.16*Math.sin(d*2+r)+.09*Math.sin(d*3+r*2.3)+.05*Math.sin(d*5+r*4.1))}let f=[];for(let u=0;u<=o;u++){let d=u/o,p=s*d,M=n*Math.pow(1-d,.62)*(u===o?.04:1)+.5,x=Math.sin(r+d*2)*n*.08*d,m=Math.cos(r*1.7+d*2)*n*.08*d;f.push(h.map((_,y)=>{let S=y/56*Math.PI*2;return[t+x+Math.cos(S)*M*_,p,e+m+Math.sin(S)*M*_]}))}en(i,f,a,{op:l,ringOps:f.map((u,d)=>d===0?.45:d===o?0:l)})}function v_(i,t,e,n){return Se(1024,384,(s,r,o)=>{s.fillStyle=nt(b.white),s.fillRect(0,0,r,o),s.fillStyle=nt(b.royal),s.fillRect(0,0,r,14),s.fillStyle=nt(b.navy),s.textAlign="center",s.textBaseline="middle";let a=120;for(s.font=`600 ${a}px ${De}`;s.measureText(i).width>r-120&&a>60;)a-=4,s.font=`600 ${a}px ${De}`;s.fillText(i,r/2,126),s.font=`500 32px ${le}`,s.fillStyle=nt(b.navy,.62),s.fillText(t.toUpperCase(),r/2,210),s.fillStyle=nt(b.royal),s.fillRect(0,262,r,122),s.fillStyle=nt(b.white),s.font=`500 40px ${De}`,s.textAlign="left",s.fillText(e?"\u2190  "+e:"",34,323),s.textAlign="right",s.font=`600 44px ${De}`,s.fillText(n?"Next stop: "+n+"  \u2192":"Last stop",r-34,323)},{aniso:16})}function S_(i,t){return Se(2048,256,(e,n,s)=>{e.fillStyle=nt(b.navy),e.fillRect(0,0,n,s),e.strokeStyle=nt(b.white,.6),e.lineWidth=3,e.strokeRect(6,6,n-12,s-12),e.fillStyle=nt(b.royal),e.fillRect(6,s-30,n-12,24),e.fillStyle=nt(b.white),e.font=`600 140px ${De}`,e.textBaseline="middle",e.fillText(i,70,s/2-10),e.font=`500 48px ${le}`,e.fillStyle=nt(b.white,.7),e.textAlign="right",e.fillText(t.toUpperCase(),n-70,s/2-8)})}function Ih(i,t,e,n=!0){return new Vt(new te(t,e),new jt({map:i,fog:n,transparent:!0}))}function b_(i,t,e,n){let s=function(o,a,l,c,{lift:h=.12,size:f=.03,pin:u=!1}={}){u&&n.push(new Y(a,l>60?l*.5:l*.8,c));let d=Math.hypot(a-Ed,c-e),p=l+Math.max(8,d*h),M=Se(1024,96,(S,C,P)=>{S.font=`600 44px ${le}`;let E=Math.min(C-40,S.measureText(o).width+64);S.clearRect(0,0,C,P),S.fillStyle=nt(b.bg,.78),S.fillRect((C-E)/2,8,E,P-16),S.strokeStyle=nt(b.white,.85),S.lineWidth=2,S.strokeRect((C-E)/2+1,9,E-2,P-18),S.fillStyle=nt(b.royal),S.fillRect((C-E)/2+16,P/2-7,14,14),S.fillStyle=nt(b.white),S.textBaseline="middle",S.textAlign="left",S.fillText(o,(C-E)/2+44,P/2+2)},{aniso:4}),x=new Yi({map:M,fog:!1,depthWrite:!1,transparent:!0}),m=new ps(x);m.center.set(.5,0);let _=d*f;m.scale.set(_*1024/96,_,1),m.position.set(a,p,c),m.renderOrder=5,i.add(m),t.seg([a,l,c,a,p,c],.55);let y=d*.004;t.poly(Mo(a,c,y,l,12),.8,!0)};return s.pin=(r,o,a)=>n.push(new Y(r,o,a)),s}var bs={unionDowntown(i,t,e,n){let[s,r]=ge(e,900,40),o=(M,x)=>{let m=[];for(let _=0;_<3;_++){let y=Math.PI/2+_*2*Math.PI/3,S=[Math.cos(y),Math.sin(y)],C=[-Math.sin(y),Math.cos(y)],P=x/Math.sin(Math.PI/3),E=y+Math.PI/3;m.push([M*S[0]-x*C[0],M*S[1]-x*C[1]],[M*S[0]+x*C[0],M*S[1]+x*C[1]],[P*Math.cos(E),P*Math.sin(E)])}return m},a=[];for(let M=0;M<=14;M++){let x=M/14*334,m=1-x/334,_=9+25*Math.pow(m,1.7),y=4.6+3*m;a.push(o(_,y).map(([S,C])=>[s+S,x,r+C]))}en(i,a,b.n4,{op:.16,verts:[0,1,3,4,6,7],vop:.85,ringOps:a.map((M,x)=>x===0?.7:.16),capTop:!1}),wn(i,s,r,[[9,330],[17,333],[22.5,338],[23,343],[21,349],[16,353],[8,356]],b.n3,{op:.75}),i.poly(Mo(s,r,23.1,340.5,40),.9,!0),wn(i,s,r,[[6.6,356],[6.2,444],[9,446],[9,452],[5,454]],b.n4,{op:.5}),wn(i,s,r,[[3.4,454],[2.6,500],[1.6,530],[.7,553]],b.n3,{op:.4,n:10,verts:[0,5],vop:.7}),n("CN TOWER \xB7 553 M",s,553,r,{lift:.04});let[l,c]=ge(e,1e3,22),h=102,f=[];for(let M=0;M<=10;M++){let x=M/10*Math.PI/2,m=h*Math.cos(x)*(M===10?.02:1),_=32+54*Math.sin(x);f.push(Mo(l,c,m,_,64))}wn(i,l,c,[[h+2,0],[h+2,22],[h,32]],b.n3,{op:.7,n:64,capTop:!1}),en(i,f,b.n2,{op:0,ringOps:f.map((M,x)=>x===0?.8:0)});for(let M of[-.62,-.18,.28]){let x=[];for(let m=0;m<=30;m++){let _=-1+2*m/30,y=Math.sqrt(Math.max(0,1-M*M-_*_*(1-M*M))),S=M*h,C=Math.sqrt(Math.max(0,h*h-S*S)),P=_*C,E=Math.sqrt(Math.max(0,h*h-S*S-P*P));x.push([l+S,32+54*E/h,c+P])}i.poly(x,.6)}for(let M=0;M<24;M++){let x=M/24*Math.PI*2,m=[];for(let _=0;_<=10;_++){let y=_/10*Math.PI/2;m.push([l+Math.cos(x)*h*Math.cos(y),32+54*Math.sin(y),c+Math.sin(x)*h*Math.cos(y)])}i.poly(m,.14)}for(let M=0;M<48;M++){let x=M/48*Math.PI*2;i.seg([l+Math.cos(x)*(h+2.1),0,c+Math.sin(x)*(h+2.1),l+Math.cos(x)*(h+2.1),22,c+Math.sin(x)*(h+2.1)],.25)}n("ROGERS CENTRE",l,86,c,{lift:.05});let[u,d]=ge(e,300,40);oe(i,ne(u,d,80,46),0,62,b.n2,{floor:4.3,mull:5}),oe(i,ne(u,d,40,30),62,104,b.n2,{floor:4.3,mull:4});let p=[];for(let[M,x,m]of[[40,30,104],[26,16,118],[6,4,124]])p.push(ne(u,d,M,x).map(([_,y])=>[_,m,y]));en(i,p,b.n4,{op:.8,verts:[0,1,2,3],vop:.8}),n("ROYAL YORK \xB7 124 M",u,124,d,{lift:.08}),xo(i,e,21,22,[520,1400],[46,78],[70,300]),E_(i,e,n)},waterloo(i,t,e,n){let[s,r]=ge(e,420,30);for(let u of[0,9]){let d=[];for(let p=0;p<=80;p++){let M=p/80*Math.PI*2;d.push([s+Math.cos(M)*(330+u),.2,r+Math.sin(M)*(260+u)])}i.poly(d,.5)}let[o,a]=ge(e,260,22);oe(i,ne(o,a,46,46),0,8,b.n3,{floor:0}),oe(i,ne(o,a,36,36),8,46,b.n4,{floor:3.8,floorOp:.2,mull:2.4,mullOp:.22}),i.box(38,2,38,o,47,a,b.n3,.8),n("DANA PORTER LIBRARY",o,48,a,{lift:.12,pin:!0});let[l,c]=ge(e,170,4);oe(i,ne(l,c,70,34,.12),0,14,b.n3,{floor:4.5,mull:3,mullOp:.14}),oe(i,ne(l-6,c-26,30,18,.12),0,18,b.n2,{floor:4.5}),n("HAGEY HALL \xB7 AFM",l,14,c,{lift:.14,pin:!0});let[h,f]=ge(e,430,35);oe(i,ne(h,f,150,90,.3),0,16,b.n2,{floor:5,mull:6});for(let u=0;u<8;u++){let d=-60+u*17,p=h+Math.cos(.3)*d,M=f-Math.sin(.3)*d;wn(i,p,M,[[3,16],[3,24],[3.6,25]],b.n4,{op:.6,n:12})}n("DAVIS CENTRE",h,25,f,{lift:.08,pin:!0});{let[u,d]=ge(e,260,-13);oe(i,ne(u,d,80,44),0,11,b.n3,{floor:5.5,mull:4}),i.box(30,11.4,6,u+25,5.7,d,Ae(.4),.8),n("STUDENT LIFE CENTRE",u,11,d,{lift:.14,pin:!0})}cr(i,e,46,[110,520],[-40,-22],61),cr(i,e,30,[470,700],[-10,70],63)},zc(i,t,e,n){go(i,e,13,{off:40,len:700,cross:[-330,70,300]});let[s,r]=ge(e,120,8);oe(i,ne(s,r,34,70),0,15,b.n4,{floor:3.8,floorOp:.3,mull:1.6,mullOp:.1}),i.box(36,.8,72,s,15.4,r,b.n3,.8),i.box(4,4.2,10,s+18.5,2.1,r+8,b.royal,.8);for(let o=0;o<9;o++){let a=s+30,l=r-32+o*8;i.seg([a-6,.1,l,a+6,.1,l],.35)}i.poly(ne(s+30,r,14,72).map(([o,a])=>[o,.1,a]),.45,!0),n("Z&C CPA",s,16,r,{lift:.16}),n.pin(s+14,12,r-20),n.pin(s+14,7,r+18),n.pin(s+17,3,r+8),n.pin(s+14,10,r);{let[o,a]=ge(e,210,-18);oe(i,ne(o,a,26,110,.05),0,7,b.n3,{floor:0});for(let l=0;l<11;l++)i.box(.4,.8,8,o+13.2,5.4,a-50+l*10,l%3?b.n4:b.royal,.7)}{let[o,a]=ge(e,260,30);oe(i,oi(o,a,46,30,6),0,9,b.n2,{floor:4.2,mull:3})}Md(i,e,31,30,[300,620],[-30,20]);for(let[o,a,l,c]of[[46,520,30,44],[58,640,26,62],[66,760,30,80]]){let[h,f]=ge(e,a,o);oe(i,oi(h,f,l,l*.8,4),0,c,b.n2,{floor:3.1,mull:3.5})}cr(i,e,60,[60,480],[-40,60],7);{let[o,a]=ge(e,900,40);n("RICHMOND HILL",o,30,a,{lift:.05})}},ridc(i,t,e,n){go(i,e,17,{off:40,len:760});let[s,r]=ge(e,160,10);oe(i,ne(s,r,46,80),0,9,b.n4,{floor:4.5,floorOp:.3,mull:2,mullOp:.18}),oe(i,ne(s-4,r,32,64),9,52,b.n3,{floor:3.6,floorOp:.16,mull:2.4,mullOp:.12}),i.box(34,1.2,66,s-4,52.6,r,b.n4,.8),n.pin(s+12,46,r-18),n.pin(s+12,30,r+14),n.pin(s+23,6,r+22),n.pin(s+12,18,r-6);{let[o,a]=ge(e,240,-20);oe(i,ne(o,a,18,40),0,14,b.n2,{floor:0}),en(i,[ne(o,a,18,40).map(([c,h])=>[c,14,h]),ne(o,a,2,40).map(([c,h])=>[c,22,h])],b.n3,{op:.6,verts:[0,1,2,3],vop:.7});let l=a+24;oe(i,ne(o,l,9,9),0,26,b.n2,{floor:0}),en(i,[ne(o,l,9,9).map(([c,h])=>[c,26,h]),ne(o,l,.4,.4).map(([c,h])=>[c,52,h])],b.n4,{op:.7,verts:[0,1,2,3],vop:.8})}{let[o,a]=ge(e,330,24);i.poly(ne(o,a,140,110,.4).map(([l,c])=>[l,.1,c]),.4,!0),i.seg([o-60,.12,a-40,o+60,.12,a+40,o-50,.12,a+45,o+55,.12,a-35],.3)}cr(i,e,40,[270,400],[12,36],23);for(let o=0;o<9;o++){let[a,l]=ge(e,420+lt(o*2.7)*380,-30+o*9+lt(o)*4),c=70+lt(o*4.1)*90,h=18+lt(o*1.3)*8,f=o%3===0?oi(a,l,h,h,4):o%3===1?ne(a,l,h,h*.7,.3):null;f?oe(i,f,0,c,o%2?b.n3:b.n2,{floor:3,floorOp:.1,mull:2.8,op:.65}):wn(i,a,l,[[h*.55,0],[h*.55,c],[h*.4,c+6]],b.n3,{op:.6,n:24,ringOps:[.6,.6,.6]})}{let[o,a]=ge(e,900,30);n("TORONTO",o,0,a,{lift:.3})}},brookfield(i,t,e,n){go(i,e,29,{off:40,len:760,cross:[-200,60,280]});let[s,r]=ge(e,760,18),[o,a]=ge(e,700,32),l=(y,S,C,P,E,R)=>{oe(i,oi(y,S,C,P,4),0,E,b.n4,{floor:E/(R?53:49),floorOp:.13,mull:3,mullOp:.12}),oe(i,oi(y,S,C-6,P-6,3),E,E+6,b.n3,{floor:0}),oe(i,oi(y,S,C-14,P-14,2),E+6,E+12,b.n3,{floor:0})};l(s,r,46,40,249,!0),l(o,a,40,36,195,!1),n("TD CANADA TRUST TOWER \xB7 261 M",s,261,r,{lift:.04,pin:!0}),n("BAY WELLINGTON TOWER \xB7 207 M",o,207,a,{lift:.05,pin:!0});let c=(s+o)/2,h=(r+a)/2,f=o-s,u=a-r,d=Math.hypot(f,u),p=f/d,M=u/d,x=-M,m=p,_=[];for(let y=0;y<=26;y++){let S=-d/2+20+y*((d-40)/26),C=[];for(let P=0;P<=14;P++){let E=-1+2*P/14,R=27*(1-E*E*.55)-0,I=c+p*S+x*E*7,L=h+M*S+m*E*7;C.push([I,P===0||P===14?0:R,L])}_.push(C),i.poly(C,.7)}en(i,_.map(y=>y.slice(1,14)),Ae(.32),{op:0,capTop:!1}),n("ALLEN LAMBERT GALLERIA",c,27,h,{lift:.09,pin:!0});for(let[y,S,C,P]of[[2,360,36,223],[-12,420,34,179],[54,700,40,239]]){let[E,R]=ge(e,S,y);oe(i,ne(E,R,C,C*.6),0,P,b.black,{floor:P/56,floorOp:.1,mull:3,mullOp:.08,op:.65})}{let[y,S]=ge(e,360,2);n("TD CENTRE",y,223,S,{lift:.05,pin:!0})}xo(i,e,51,12,[900,1500],[60,85],[60,200])},hk(i,t,e,n){let[s,r]=ge(e,900,30);i.box(2330,.4,2600,-1235,.2,r,Ae(.28),0);let o=[];for(let c=0;c<90;c++){let h=-60-lt(c*3.1)*1500,f=r-1300+lt(c*7.3)*2600,u=8+lt(c)*30;o.push(h,.5,f-u/2,h,.5,f+u/2)}i.seg(o,.3),i.seg([-70,.5,r-1300,-70,.5,r+1300],.6);{let[c,h]=ge(e,420,12);n("TOLO HARBOUR",c,0,h,{lift:.06})}let[a,l]=ge(e,1900,24);_o(i,a,l,620,702,2.1,{rings:14,color:b.n3,op:.45}),_o(i,a+200,l+700,480,678,5.3,{rings:13,color:b.n3,op:.45}),n("MA ON SHAN \xB7 702 M",a,702,l,{lift:.03});for(let c=0;c<16;c++){let[h,f]=ge(e,520+lt(c*4.3)*200,-4+c*2.6);oe(i,ne(h,f,20,20),0,110+lt(c)*60,b.n3,{floor:3,floorOp:.08,mull:4})}_o(i,560,e-120,380,180,.7,{rings:9});for(let c=0;c<12;c++){let h=120+lt(c*2.2)*160,f=-1.6+lt(c*5.1)*1.5,u=560+Math.cos(f)*h*.85,d=e-120+Math.sin(f)*h*.85,p=180*Math.pow(Math.max(0,1-h*.85/390),1.2);oe(i,ne(u,d,30,18,f),p-2,p+18+lt(c)*20,b.n4,{floor:3.6,mull:3})}n("CUHK",560,180,e-120,{lift:.1})},gta(i,t,e,n){go(i,e,11,{off:40,len:760,cross:[-260,70,300]});for(let o=0;o<14;o++){let[a,l]=ge(e,560+lt(o*3.3)*160,6+o*2.4),c=90+lt(o*5.1)*70,h=22+lt(o)*10;oe(i,o%3?ne(a,l,h,h*.8,lt(o*2)*.6):oi(a,l,h,h,4),0,c,o%2?b.n3:b.n4,{floor:3,floorOp:.1,mull:3.2,mullOp:.08,op:.7})}{let[o,a]=ge(e,600,22);n("NORTH YORK CENTRE",o,160,a,{lift:.05,pin:!0})}xo(i,e,41,12,[1200,1700],[-9,4],[30,110]);{let[o,a]=ge(e,1400,-3);n("MARKHAM",o,80,a,{lift:.04,pin:!0})}let[s,r]=ge(e,190,-14);for(let o=0;o<12;o++){let a=r-60+o*10.4,l=7+o%3*3;oe(i,ne(s,a,14,9.6),0,l,o%2?b.n3:b.n2,{floor:3.4,floorOp:.2,mull:2.4,mullOp:.2}),i.box(.4,.5,9,s+7.2,3.6,a,b.royal,.7)}n("NEWMARKET \xB7 MAIN ST",s,13,r,{lift:.12,pin:!0}),Md(i,e,7,34,[90,420],[14,46]),cr(i,e,70,[70,460],[-20,60],19);{let[o,a]=ge(e,320,34);n("AURORA",o,10,a,{lift:.1,pin:!0})}},contact(i,t,e,n,s){let[r,o]=ge(e,130,13),a=Ih(Se(2048,512,(l,c,h)=>{l.clearRect(0,0,c,h),l.fillStyle=nt(b.white),l.font=`600 300px ${De}`,l.textBaseline="middle",l.textAlign="center",l.fillText("Let's chat.",c/2,h/2)}),60,15);a.position.set(r,24,o),a.scale.setScalar(.62),a.rotation.y=Math.PI/2-.24,s.add(a),i.box(46,.8,2.4,r-1.5,18,o,b.n4,.8,Math.PI/2-.24);for(let l of[-19,-7,7,19]){let c=r-1.5,h=o+l;i.seg([c,0,h,c,18,h],.6)}i.box(3.4,1.4,1.2,0,1,e-120,b.royal,.9),xo(i,e,71,16,[400,1100],[0,70],[40,160])}};bs.home=function(t,e,n){xo(t,n,7,18,[620,1500],[-10,70],[40,150]);for(let o=0;o<7;o++){let[a,l]=ge(n,190+o*55,-4+o*9),c=24+lt(o*4.1)*22,h=.25*lt(o);oe(t,ne(a,l,40,14,h),0,c,o%2?b.n3:b.n2,{floor:3,floorOp:.14,mull:4,mullOp:.1,op:.7})}let[s,r]=ge(n,300,26);for(let o=0;o<6;o++){let a=o/6*Math.PI*2;t.seg([s+Math.cos(a)*6,0,r+Math.sin(a)*6,s+Math.cos(a)*4,28,r+Math.sin(a)*4],.5)}wn(t,s,r,[[4.2,28],[7.5,31],[7.5,38],[5,41],[.4,43]],b.n4,{op:.6,n:24}),cr(t,n,40,[110,420],[-30,60],17)};bs.work=function(t,e,n,s){let[r,o]=ge(n,520,4),[a,l]=ge(n,560,15),c=(S,C,P,E,R)=>{oe(t,oi(S,C,P,E,4),0,R,b.n4,{floor:4.6,floorOp:.13,mull:3,mullOp:.12}),oe(t,oi(S,C,P-6,E-6,3),R,R+6,b.n3,{floor:0}),oe(t,oi(S,C,P-14,E-14,2),R+6,R+12,b.n3,{floor:0})};c(r,o,46,40,249),c(a,l,40,36,195);let h=(r+a)/2,f=(o+l)/2,u=a-r,d=l-o,p=Math.hypot(u,d),M=u/p,x=d/p,m=-x,_=M,y=[];for(let S=0;S<=20;S++){let C=-p/2+22+S*((p-44)/20),P=[];for(let E=0;E<=14;E++){let R=-1+2*E/14,I=27*(1-R*R*.55),L=h+M*C+m*R*7,g=f+x*C+_*R*7;P.push([L,E===0||E===14?0:I,g])}y.push(P),t.poly(P,.7)}en(t,y.map(S=>S.slice(1,14)),Ae(.32),{op:0,capTop:!1}),s("BROOKFIELD PLACE",r,261,o,{lift:.04,pin:!0}),bs.unionDowntown(t,e,n,s);{let[S,C]=ge(n,1250,6);oe(t,ne(S,C,34,34,.3),0,170,b.n4,{floor:4,floorOp:.1,mull:3,op:.65}),s("TORONTO",S,170,C,{lift:.04,pin:!0})}{let[S,C]=ge(n,2300,-2);oe(t,ne(S,C,60,40),0,40,b.n3,{floor:4,mull:5,op:.6}),s("RICHMOND HILL \u2192",S,40,C,{lift:.035,pin:!0})}go(t,n,29,{off:40,len:760,cross:[-200,60,280]})};bs.school=bs.waterloo;function Td(i,t,e,n=0,s=b.n4){let r=Math.cos(n),o=Math.sin(n),a=(f,u)=>[t+f*r+u*o,e-f*o+u*r];i.box(1.8,.7,4.4,t,.65,e,s,.7,n);let l=[[-.78,-1.1],[.78,-1.1],[.78,.9],[-.78,.9]].map(([f,u])=>a(f,u)),c=[[-.66,-.6],[.66,-.6],[.66,.55],[-.66,.55]].map(([f,u])=>a(f,u));en(i,[l.map(([f,u])=>[f,1,u]),c.map(([f,u])=>[f,1.48,u])],b.n3,{op:.6,verts:[0,1,2,3],vop:.6});let h=[];for(let[f,u]of[[-.92,-1.4],[.92,-1.4],[-.92,1.4],[.92,1.4]]){let[d,p]=a(f,u);h.push(d,.05,p,d,.6,p)}i.seg(h,.5)}function go(i,t,e,{off:n=40,len:s=700,cross:r=[-180,40,260],lanes:o=2}={}){let a=-n,l=o*3.5,c=t-s/2,h=t+s/2,f=[];for(let p of[0,2*l])f.push(a-p,.06,c,a-p,.06,h);for(let p of[-3,2*l+3])f.push(a-p,.06,c,a-p,.06,h);i.seg(f,.45);let u=[];for(let p=c;p<h;p+=9)for(let M=1;M<2*o;M++)M!==o&&u.push(a-M*3.5,.06,p,a-M*3.5,.06,p+4);i.seg(u,.22),i.seg([a-l+.12,.06,c,a-l+.12,.06,h,a-l-.12,.06,c,a-l-.12,.06,h],.55);for(let p of r){let M=t+p;i.seg([a+3,.06,M-l,-1600,.06,M-l,a+3,.06,M+l,-1600,.06,M+l],.4);let x=[];for(let _=a-2*l-12;_>-1600;_-=10)x.push(_,.06,M,_-5,.06,M);i.seg(x,.2);let m=[];for(let _=-l+.6;_<l;_+=1.1)m.push(a-2*l-1,.06,M+_,a-2*l-5,.06,M+_);i.seg(m,.4)}let d=[];for(let p=c+6;p<h;p+=32)for(let[M,x]of[[a+1.5,-1],[a-2*l-1.5,1]])d.push(M,0,p,M,8,p,M,8,p,M+x*2.2,8.3,p);i.seg(d,.55);for(let p=0;p<Math.round(s/28);p++){let M=Math.floor(lt(e+p*3.7)*2*o),x=c+lt(e+p*5.3)*s;if(r.some(_=>Math.abs(x-t-_)<l+3))continue;let m=a-(M+.5)*3.5;Td(i,m,x,0,lt(e+p)>.5?b.n4:b.n2)}}function Md(i,t,e,n,[s,r],[o,a]){for(let l=0;l<n;l++){let[c,h]=ge(t,s+lt(e+l*3.1)*(r-s),o+lt(e+l*4.7)*(a-o)),f=9+lt(e+l)*5,u=5+lt(e+l*2.3)*3,d=Math.round(lt(e+l*6.1))*Math.PI/2,p=ne(c,h,f,f*.75,d);oe(i,p,0,u,b.n3,{floor:0,op:.55}),en(i,[p.map(([M,x])=>[M,u,x]),p.map(([M,x])=>[c+(M-c)*.15,u+f*.3,h+(x-h)*.15])],b.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}function xo(i,t,e,n,[s,r],[o,a],[l,c]){for(let h=0;h<n;h++){let f=s+lt(e+h*3.1)*(r-s),u=o+lt(e+h*5.7)*(a-o),d=l+Math.pow(lt(e+h*7.3),1.6)*(c-l),[p,M]=ge(t,f,u),x=24+lt(e+h)*22,m=Math.floor(lt(e+h*9.1)*6),_=lt(e+h*2)*.5,y=[b.n3,b.n2,b.n4][h%3],S={floor:4,floorOp:.09,mull:4,mullOp:.07,op:.6};if(m===0)oe(i,oi(p,M,x,x*.8,5,_),0,d,y,S);else if(m===1)oe(i,ne(p,M,x*1.3,x,_),0,d*.45,y,S),oe(i,ne(p,M,x,x*.75,_),d*.45,d*.8,y,S),oe(i,ne(p,M,x*.6,x*.5,_),d*.8,d,y,S);else if(m===2){wn(i,p,M,[[x*.5,0],[x*.5,d],[x*.36,d+5]],y,{op:.55,n:28,ringOps:[.6,.6,.6]});let C=[];for(let P=4;P<d;P+=4)C.push(Mo(p,M,x*.5+.05,P,28));C.forEach(P=>i.poly(P,.08,!0))}else if(m===3)oe(i,ne(p,M,x*1.8,x*1.4,_),0,14,b.n4,{...S,floor:4.6,floorOp:.2}),oe(i,ne(p,M,x,x*.45,_),14,d,y,S);else if(m===4){let C=ne(p,M,x,x*.7,_);oe(i,C,0,d,y,{...S,roof:!1}),en(i,[C.map(([P,E])=>[P,d,E]),C.map(([P,E],R)=>[P,d+(R<2?18:2),E])],b.n4,{op:.6,verts:[0,1,2,3],vop:.7})}else{oe(i,ne(p,M,x*1.6,x*.8,_),0,10,b.n4,S);for(let C of[-1,1]){let[P,E]=[p+C*x*.45*Math.cos(_),M-C*x*.45*Math.sin(_)];oe(i,ne(P,E,x*.5,x*.5,_),10,d*(C>0?1:.86),y,S)}}}}function E_(i,t,e){{let[n,s]=ge(t,640,48);oe(i,ne(n,s,46,46,.2),0,260,b.n2,{floor:4.4,mull:3,op:.7});let r=[];for(let o=0;o<4;o++)r.push(ne(n,s,46-o*9,46-o*9,.2).map(([a,l])=>[a,260+o*8,l]));en(i,r,b.n3,{op:.6,verts:[0,1,2,3],vop:.7}),e("SCOTIA PLAZA \xB7 275 M",n,275,s,{lift:.04})}{let[n,s]=ge(t,760,56);oe(i,ne(n,s,50,50,.2),0,298,b.n4,{floor:4,floorOp:.12,mull:2.4,op:.7}),e("FIRST CANADIAN PLACE \xB7 298 M",n,298,s,{lift:.04})}{let[n,s]=ge(t,380,36),r=(o,a,l,c)=>[0,1,2].map(h=>[o+Math.cos(c+h*2.094)*l,a+Math.sin(c+h*2.094)*l]);oe(i,r(n,s,34,.3),0,180,b.royal,{floor:4.5,floorOp:.2,mull:3,op:.55}),oe(i,r(n+40,s+30,26,2.4),0,112,b.royal,{floor:4.5,floorOp:.2,mull:3,op:.55}),e("ROYAL BANK PLAZA",n,180,s,{lift:.06})}{let[n,s]=ge(t,640,-18);for(let[r,o]of[[0,240],[80,200]]){let a=ne(n,s+r,40,30,.1);oe(i,a,0,o,b.n3,{floor:4,mull:2.6,op:.65,roof:!1}),en(i,[a.map(([l,c])=>[l,o,c]),a.map(([l,c],h)=>[l,o+(h===0||h===3?14:0),c])],b.n4,{op:.7,verts:[0,1,2,3],vop:.7})}e("CIBC SQUARE",n,254,s,{lift:.05})}}function Lh(i,t,e,n){let s=[],r=[];for(let o of[-1,1])for(let a=t;a>e;){let l=140+lt(n+a*.01)*160,c=o*(30+lt(n+a)*30);for(let h=0;h<6;h++){let f=110+lt(n+a*.3+h)*180,u=c,d=c+o*f,p=a,M=a-l,x=lt(n+h*7+a)>.5;if(r.push(u,.06,p,d,.06,p,d,.06,p,d,.06,M,d,.06,M,u,.06,M,u,.06,M,u,.06,p),x)for(let m=p-6;m>M;m-=9)s.push(u,.05,m,d,.05,m);else for(let m=9;m<f;m+=9)s.push(u+o*m,.05,p,u+o*m,.05,M);if(lt(n+h*3.3+a*.7)>.8){let m=(u+d)/2,_=(p+M)/2,y=ne(m,_,14,24);oe(i,y,0,7,b.n3,{floor:0,op:.6}),en(i,[y.map(([S,C])=>[S,7,C]),ne(m,_,.6,24).map(([S,C])=>[S,12,C])],b.n2,{op:.5,verts:[0,1,2,3],vop:.6}),wn(i,m+13,_,[[3.2,0],[3.2,16],[2.6,18.4],[.3,19.6]],b.n4,{op:.5,n:16,ringOps:[.6,.4,.5,0]})}if(c=d+o*8,Math.abs(c)>1100)break}a-=l+8}i.seg(s,.1),i.seg(r,.26)}function T_(i,t,e,n,s,r=0){if(r===0){for(let o=0;o<3;o++){let a=n*(.18+o*.25),l=s*(1-o*.24);wn(i,t,e,[[l,a],[.05,a+n*.4]],o%2?b.n3:b.n2,{op:0,n:9,ringOps:[.5,0],verts:[0,4],vop:.35})}i.seg([t,0,e,t,n*.2,e],.45)}else wn(i,t,e,[[.2,0],[.2,n*.38],[s*.8,n*.45],[s,n*.66],[s*.7,n*.88],[.1,n]],b.n3,{op:0,n:10,ringOps:[0,0,.3,.4,.25,0]})}function w_(i,t,e,n){let s=t-e,r=a=>t-a*s,o=(a,l)=>[r(a),r(l)];Lh(i,...o(.12,.36),n),Lh(i,...o(.66,.84),n+5);for(let a=0;a<70;a++){let l=lt(n+a*2.3),c=r(l<.5?.14+l*.4:.66+(l-.5)*.34),h=lt(n+a*5.1)>.5?1:-1,f=h*(40+lt(n+a*7.7)*160),u=new Re(.8,.8,1.4,14);u.rotateZ(Math.PI/2),u.translate(f,.8,c),i.solid(u,b.n4,.55,40)}{let l=[];for(let c=r(.1);c>r(.4);c-=140){let h=[[-4,-4],[4,-4],[4,4],[-4,4]];for(let[f,u]of h)i.seg([85+f,0,c+u,85+f*.15,34,c+u*.15],.45);for(let f of[12,22])i.poly(h.map(([u,d])=>{let p=1-f/40;return[85+u*p,f,c+d*p]}),.3,!0);i.seg([74,26,c,96,26,c,77,31,c,93,31,c,85,34,c,85,38,c],.5);for(let[f,u]of[[-11,26],[11,26],[-8,31],[8,31]])for(let d=0;d<10;d++){let p=d/10,M=(d+1)/10;l.push(85+f,u-3*Math.sin(p*Math.PI),c-p*140,85+f,u-3*Math.sin(M*Math.PI),c-M*140)}}i.seg(l,.22)}for(let[a,l,c]of[[.38,.47,150],[.85,.93,120]])for(let h=0;h<c;h++){let f=h%2?1:-1,u=f*(11+Math.pow(lt(n+h*3.7),1.8)*230),d=r(a+lt(n+h*1.9)*(l-a)),p=10+lt(n+h)*9;T_(i,u,d,p,p*.3,lt(n+h*9.3)>.7?1:0)}{let a=r(.52),l=46,c=[],h=[],f=y=>a+Math.sin(y*.004)*60+Math.sin(y*.011)*18;for(let y=-1600;y<1600;y+=20){let S=f(y),C=f(y+20);h.push(y,.04,S-l/2,y+20,.04,C-l/2,y+20,.04,C+l/2,y,.04,S-l/2,y+20,.04,C+l/2,y,.04,S+l/2),c.push(y,.06,S-l/2,y+20,.06,C-l/2,y,.06,S+l/2,y+20,.06,C+l/2)}let u=new he;u.setAttribute("position",new ae(h,3)),i.fill(u,Ae(.45)),i.seg(c,.6);let d=[];for(let y=0;y<120;y++){let S=-1200+lt(n+y*4.4)*2400,C=f(S)+(lt(n+y*8.8)-.5)*l*.8;d.push(S,.05,C,S+6+lt(y)*10,.05,C)}i.seg(d,.3);let p=a+60,M=a-60,x=6.5,m=12,_=(p-M)/m;for(let y of[-2.6,2.6]){i.seg([y,.3,p,y,.3,M,y,x,p-_,y,x,M+_],.85);let S=[];for(let C=0;C<m;C++){let P=p-C*_,E=P-_,R=I=>I===0||I===m?.3:x;S.push(y,.3,P,y,R(C),P),S.push(y,C<m/2?.3:R(C),P,y,C<m/2?R(C+1):.3,E)}i.seg(S,.6),i.box(.3,.9,p-M,y,-.15,a,b.n4,.7)}for(let y=1;y<m;y++)i.seg([-2.6,x,p-y*_,2.6,x,p-y*_],.4);for(let y of[a+18,a-18])i.box(3,7,4,0,-3.6,y,b.n3,.6)}{let a=r(.58),l=r(.64);for(let h=0;h<60;h++){let f=lt(n+h*6.6)>.35?-1:1,u=f*(30+lt(n+h*2.2)*260),d=a+(l-a)*lt(n+h*4.4),p=8+lt(h)*6,M=4.5+lt(h*3)*3.5,x=Math.round(lt(h*5))*Math.PI/2,m=ne(u,d,p,p*.75,x);oe(i,m,0,M,b.n3,{floor:0,op:.55}),en(i,[m.map(([_,y])=>[_,M,y]),m.map(([_,y])=>[u+(_-u)*.12,M+p*.32,d+(y-d)*.12])],b.n2,{op:.4,verts:[0,1,2,3],vop:.5})}let c=(a+l)/2;i.seg([-24,.06,a,-24,.06,l,-36,.06,a,-36,.06,l],.4);{let f=c+20;oe(i,ne(-70,f,14,26),0,11,b.n4,{floor:0,op:.7}),en(i,[ne(-70,f,14,26).map(([u,d])=>[u,11,d]),ne(-70,f,.6,26).map(([u,d])=>[u,18,d])],b.n3,{op:.6,verts:[0,1,2,3],vop:.6}),oe(i,ne(-70,f-16,7,7),0,20,b.n4,{floor:0,op:.7}),en(i,[ne(-70,f-16,7,7).map(([u,d])=>[u,20,d]),ne(-70,f-16,.3,.3).map(([u,d])=>[u,36,d])],b.n3,{op:.7,verts:[0,1,2,3],vop:.8})}{let f=c-30;for(let u=0;u<4;u++)wn(i,26,f-u*9,[[4.2,0],[4.2,30],[3.6,32]],b.n4,{op:.55,n:18,ringOps:[.6,.5,.5]});oe(i,ne(36,f-13,8,40),0,40,b.n3,{floor:0,op:.7})}{let f=c-60;for(let u=0;u<4;u++){let d=u/4*Math.PI*2+.6;i.seg([-150+Math.cos(d)*5,0,f+Math.sin(d)*5,-150+Math.cos(d)*3,24,f+Math.sin(d)*3],.5)}wn(i,-150,f,[[3,24],[7,26],[7,31],[.4,34]],b.n4,{op:.6,n:24})}}for(let a=0;a<9;a++){let l=-330-lt(n+a*3.1)*260,c=r(.64+a*.024),h=70+lt(n+a)*14,f=lt(n+a*7.7)*2.1;wn(i,l,c,[[2.2,0],[1.2,h]],b.n3,{op:.5,n:10,ringOps:[.5,.5]}),i.box(3.2,3,9,l,h+1.2,c+1.5,b.n4,.7);let u=[];for(let d=0;d<3;d++){let p=f+d*2.094;u.push(l+.2,h+1.2,c-3.2,l+.2+0,h+1.2+Math.sin(p)*40,c-3.2+Math.cos(p)*40)}i.seg(u,.8),i.solid(new fn(1.1,10,8).translate(l,h+1.2,c-3.4),b.n4,.6)}{let a=r(.495),l=22,c=8.5,h=900;i.box(h,1.2,l,0,c,a,b.n3,.85),i.box(h,1.1,.4,0,c+1.15,a+l/2-.2,b.n4,.7),i.box(h,1.1,.4,0,c+1.15,a-l/2+.2,b.n4,.7);for(let u of[-8,8,-60,60,-120,120,-190,190])for(let d of[-6,6])i.box(1.4,c,1.4,u,c/2,a+d,b.n4,.75);let f=[];for(let u=-h/2;u<h/2;u+=9)for(let d of[-3.5,0,3.5])f.push(u,c+.62,a+d,u+4,c+.62,a+d);i.seg(f,.35);for(let u=0;u<26;u++){let d=-h/2+20+lt(n+u*9.1)*(h-40),p=[-7,-3.5,3.5,7][u%4],M=u%5===0,x=M?14:4.4;i.box(x,M?3.6:.75,M?2.5:1.8,d,c+.6+(M?1.8:.38),a+p,b.n4,.75),M||i.box(2.2,.5,1.5,d-.2,c+1.25,a+p,b.n3,.6)}i.seg([-40,c+.6,a-11,-40,c+7,a-11,-40,c+7,a-11,-40,c+7,a+11,-40,c+.6,a+11,-40,c+7,a+11],.7),i.box(.3,2.4,9,-40,c+5.6,a+4,b.royal,.8)}for(let[a,l]of[[.12,.36],[.66,.84]])for(let c of[-1,1]){let h=[],f=[],u=c*15,d=r(a),p=r(l);for(let M=d;M>p;M-=6)h.push(u,0,M,u,1.3,M);f.push(u,1.15,d,u,1.15,p,u,.65,d,u,.65,p),i.seg(h,.45),i.seg(f,.4)}{let l=r(.75),c=[];for(let u=0;u<=48;u++){let d=u/48*Math.PI*2,p=1+.18*Math.sin(d*3+1)+.1*Math.sin(d*7);c.push([420+Math.cos(d)*260*p,.04,l+Math.sin(d)*120*p])}let h=[];for(let u=0;u<48;u++)h.push(420,.03,l,...c[u],...c[u+1]);let f=new he;f.setAttribute("position",new ae(h,3)),i.fill(f,Ae(.45)),i.poly(c,.55),i.box(3,.4,30,220,.3,l,b.n4,.6)}}function vd(i,t,e){let r=[];for(let f=0;f<=24;f++){let u=f/24*Math.PI;r.push([Math.cos(u)*4.6,2.2+Math.sin(u)*4.6,t])}let o=new qe;o.moveTo(-60,0),o.lineTo(-4.6,0),r.forEach(([f,u])=>o.lineTo(f,u)),o.lineTo(4.6,0),o.lineTo(60,0),o.lineTo(60,30),o.lineTo(-60,30),o.lineTo(-60,0);let a=new qe;a.moveTo(-60,0),a.lineTo(-4.6,0),a.lineTo(-4.6,2.2);for(let f=24;f>=0;f--){let u=f/24*Math.PI;a.lineTo(Math.cos(u)*4.6,2.2+Math.sin(u)*4.6)}a.lineTo(4.6,0),a.lineTo(60,0),a.lineTo(60,26),a.lineTo(-60,26),a.lineTo(-60,0);let l=new qn(a,20);l.translate(0,0,t),i.fill(l,b.n3),i.poly([[-4.6,0,t],[-4.6,2.2,t],...r.slice().reverse(),[4.6,2.2,t],[4.6,0,t]].map(f=>[f[0],f[1],t+e*.05]),.9);for(let f=0;f<=12;f++){let u=f/12*Math.PI;i.seg([Math.cos(u)*4.6,2.2+Math.sin(u)*4.6,t+e*.05,Math.cos(u)*(4.6+1.1),2.2+Math.sin(u)*(4.6+1.1),t+e*.05],.5)}i.box(15,1.2,1.4,0,2.2+4.6+2,t+e*.4,b.n4,.8);let c=new Re(4.6,4.6,40,24,1,!0,-Math.PI/2,Math.PI);c.rotateX(Math.PI/2),c.rotateZ(Math.PI/2),c.rotateZ(Math.PI),c.translate(0,2.2,t-e*20),i.fill(c,b.black);let h=new te(2*4.6,2*4.6+2.2);h.translate(0,(2*4.6+2.2)/2-.5,t-e*40),i.fill(h,b.black),_o(i,0,t-e*90,110,34,t*.01,{rings:9,color:b.n2,op:.3})}function Sd(i,t,e,n,s){let r=(u,d)=>{let p=1.69*d,M=1.85*(.4+.6*d),x=1+M,m=[];for(let _=0;_<14;_++){let y=_/14*Math.PI*2,S=Math.cos(y),C=Math.sin(y);m.push([t+p*Math.sign(S)*Math.pow(Math.abs(S),.5),Math.max(1.05,x+M*Math.sign(C)*Math.pow(Math.abs(C),.5)),u])}return m},o=[],a=[];for(let u=0;u<=8;u++){let d=u/8;o.push(e+s*15*d),a.push(.08+.92*Math.sin(d*Math.PI/2))}o.push(e+s*(n-15)),a.push(1);for(let u=1;u<=8;u++){let d=1-u/8;o.push(e+s*(n-15*d)),a.push(.08+.92*Math.sin(d*Math.PI/2))}let c=o.map((u,d)=>r(u,a[d]));en(i,c,b.n4,{op:0,ringOps:c.map((u,d)=>d===0||d===c.length-1?.6:d%4===0?.25:0),verts:[0,3,7,11],vop:.6});let h=e+s*15,f=e+s*(n-15);for(let u of[-1,1]){i.seg([t+u*1.7,2.75,h,t+u*1.7,2.75,f,t+u*1.7,2.25,h,t+u*1.7,2.25,f],.5),i.box(.04,.16,Math.abs(f-h),t+u*1.71,1.75,(h+f)/2,b.royal,0);for(let d=0;d<n-2*15;d+=26){let p=h+s*d;i.seg([t+u*1.71,1.2,p,t+u*1.71,3.3,p],.45)}}}function cr(i,t,e,[n,s],[r,o],a){for(let l=0;l<e;l++){let[c,h]=ge(t,n+lt(a+l*1.7)*(s-n),r+lt(a+l*4.9)*(o-r)),f=7+lt(a+l)*6,u=2.6+lt(a+l*3)*1.6;wn(i,c,h,[[.2,0],[.2,f*.35],[u,f*.45],[u*.9,f*.75],[.2,f]],b.n3,{op:.22,n:10,ringOps:[0,0,.5,.25,0]})}}function bd(i,t,e,n,s,r=null){let o=t*(1.85+s/2),a=t*1.85,l=t*(1.85+s);if(!r)i.box(s,1.15,n,o,.575,e,b.n3,.75);else{let u=new qe([[a,e-n/2],[l,e-n/2],[l,e+n/2],[a,e+n/2]].map(([p,M])=>new Ct(p,-M)));u.holes.push(new gi([[r.x0,r.z0],[r.x0,r.z1],[r.x1,r.z1],[r.x1,r.z0]].map(([p,M])=>new Ct(p,-M))));let d=new Un(u,{depth:1.15,bevelEnabled:!1});d.rotateX(-Math.PI/2),i.solid(d,b.n3,.75,30)}let c=[];for(let u=e-n/2;u<=e+n/2;u+=2.4)r&&u>r.z0-.01&&u<r.z1+.01?c.push(a,1.152,u,Math.min(a,l)===a?r.x0:r.x1,1.152,u,r.x1,1.152,u,l,1.152,u):c.push(a,1.152,u,l,1.152,u);i.seg(c,.12),i.box(.32,.02,n,t*2.35,1.16,e,b.royal,0),i.seg([t*2.19,1.172,e-n/2,t*2.19,1.172,e+n/2,t*2.51,1.172,e-n/2,t*2.51,1.172,e+n/2],.7);let h=5.6,f=5.4;i.box(f,.3,n-10,t*(1.6+f/2),h,e,b.n4,.8),i.box(.12,.55,n-10,t*1.58,h-.05,e,b.n3,.8);for(let u=e-n/2+10;u<=e+n/2-10;u+=16)i.box(.24,h-1.15,.24,t*(1.6+f*.62),(h+1.15)/2,u,b.n4,.7);i.seg([t*2.6,h-.16,e-n/2+7,t*2.6,h-.16,e+n/2-7],.9)}var wd=[[-26,6],[-23.2,7],[0,7],[2.8,8],[26,8],[28.8,9]],Bl=null;function A_(){return Bl||(Bl=Se(1024,512,(i,t,e)=>{i.clearRect(0,0,t,e),[6,7,8,9].forEach((o,a)=>{let l=a*256;i.fillStyle=nt(b.royal),i.beginPath(),i.roundRect(l+24,24,208,208,28),i.fill(),i.strokeStyle=nt(b.white,.9),i.lineWidth=6,i.beginPath(),i.roundRect(l+40,40,176,176,18),i.stroke(),i.fillStyle=nt(b.white),i.font=`600 120px ${De}`,i.textAlign="center",i.textBaseline="middle",i.fillText(String(o),l+128,122),i.font=`500 26px ${le}`,i.fillText("CAR",l+128,196)}),i.fillStyle=nt(b.white),i.beginPath(),i.arc(128,384,118,0,Math.PI*2),i.fill(),i.strokeStyle=nt(b.black),i.lineWidth=8,i.beginPath(),i.arc(128,384,110,0,Math.PI*2),i.stroke();for(let o=0;o<60;o++){let a=o/60*Math.PI*2,l=o%5?98:84;i.lineWidth=o%5?3:8,i.beginPath(),i.moveTo(128+Math.sin(a)*l,384-Math.cos(a)*l),i.lineTo(128+Math.sin(a)*104,384-Math.cos(a)*104),i.stroke()}let n=(o,a,l,c)=>{i.strokeStyle=c,i.lineWidth=l,i.lineCap="round",i.beginPath(),i.moveTo(128-Math.sin(o)*14,384+Math.cos(o)*14),i.lineTo(128+Math.sin(o)*a,384-Math.cos(o)*a),i.stroke()};n((10+9/60)/12*Math.PI*2,58,10,nt(b.black)),n(9/60*Math.PI*2,88,7,nt(b.black)),n(32/60*Math.PI*2,92,3,nt(b.royal));let s=256,r=256;i.fillStyle=nt(b.black),i.fillRect(s,r,768,256),i.strokeStyle=nt(b.white,.6),i.lineWidth=4,i.strokeRect(s+8,r+8,752,240),i.fillStyle=nt(b.royal),i.fillRect(s+8,r+8,752,58),i.fillStyle=nt(b.white),i.textBaseline="middle",i.textAlign="left",i.font=`600 34px ${De}`,i.fillText("Bullet Train",s+30,r+38),i.textAlign="right",i.font=`500 26px ${le}`,i.fillText("TRACK 7",s+740,r+38),i.textAlign="left",i.font=`500 30px ${le}`,i.fillStyle=nt(b.white,.75),i.fillText("CARS",s+30,r+116),i.fillStyle=nt(b.white),i.font=`600 64px ${De}`,i.fillText("6  \xB7  7  \xB7  8  \xB7  9",s+150,r+118),i.font=`500 26px ${le}`,i.fillStyle=nt(b.white,.75),i.fillText("ALL SEATS RESERVED  \xB7  STAND BEHIND THE GATES",s+30,r+196)}),Bl)}function R_(i){let t=[],e=[];for(let[s,r,o,a,l,c,h,f,u,d]of i){let p;d==="up"?p=[[s+a/2,r,o+l/2],[s+a/2,r,o-l/2],[s-a/2,r,o-l/2],[s-a/2,r,o+l/2]]:d==="+x"?p=[[s,r-l/2,o+a/2],[s,r-l/2,o-a/2],[s,r+l/2,o-a/2],[s,r+l/2,o+a/2]]:p=[[s,r-l/2,o-a/2],[s,r-l/2,o+a/2],[s,r+l/2,o+a/2],[s,r+l/2,o-a/2]];let M=[[c,h],[f,h],[f,u],[c,u]];for(let x of[0,1,2,0,2,3])t.push(...p[x]),e.push(...M[x])}let n=new he;return n.setAttribute("position",new ae(t,3)),n.setAttribute("uv",new ae(e,2)),n.computeBoundingSphere(),new Vt(n,new jt({map:A_(),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function Dh(i,t,e,n){let s=t-n*.1;i.box(.5,.06,2.4,s,1.6,e,b.n4,.75),i.box(.06,.45,2.4,s-n*.25,1.9,e,b.n4,.7);for(let r of[-1,1])i.box(.42,.45,.06,s,1.37,e+r*1,b.n3,.7)}function zl(i,t,e,n){i.box(.75,1.85,1,t,1.15+.925,e,b.n3,.8);let s=t+n*.376;i.seg([s,1.5,e-.42,s,2.85,e-.42,s,2.85,e-.42,s,2.85,e+.2,s,2.85,e+.2,s,1.5,e+.2,s,1.5,e+.2,s,1.5,e-.42],.8);let r=[];for(let o=1.75;o<2.8;o+=.27)r.push(s,o,e-.42,s,o,e+.2);i.seg(r,.35),i.box(.02,.18,.18,s,2.2,e+.32,b.royal,.6),i.box(.02,.12,.5,s,1.3,e-.1,b.black,.6)}function Ph(i,t,e,n){let s=t*2.05,r=1.15,o=1.15+1.25,a=e-56,l=e+58,c=.82,h=wd.map(([_])=>e+_),f=[],u=a;for(let _ of h)f.push([u,_-c-.32]),u=_+c+.32;f.push([u,l]);for(let[_,y]of f){if(y-_<.2)continue;i.box(.08,.14,y-_,s,r+.07,(_+y)/2,b.n4,.6),i.box(.12,.05,y-_,s,o,(_+y)/2,b.royal,.85);let S=[];for(let C=_;C<=y+.01;C+=1.6)S.push(s,r+.14,C,s,o,C);i.seg(S,.55),i.seg([s,r+.7,_,s,r+.7,y],.14)}for(let _ of h)for(let y of[-1,1]){let S=_+y*(c+.16);i.box(.3,1.3,.32,s+t*.05,r+.65,S,b.n4,.85),i.box(.02,.06,.12,s-t*.1,o-.12,S,b.white,0)}let d=()=>new Jt,p=d(),M=d();for(let _ of h)for(let[y,S]of[[p,-1],[M,1]]){let C=_+S*c,P=_;y.seg([s,r+.15,C,s,o-.08,C,s,o-.08,C,s,o-.08,P,s,o-.08,P,s,r+.15,P,s,r+.15,P,s,r+.15,C],.75),y.seg([s,r+.6,C+S*-.1,s,r+1,C+S*-.35],.3)}if(!n){for(let _ of[p,M])for(let[y,S]of _.lines)S.forEach(C=>i.seg(Array.from(C),y));return null}let x=p.build(),m=M.build();return{groups:[x,m],set(_){let y=c*_;x.position.z=-y,m.position.z=y}}}function C_(i,t,e,n,s){Ph(i,-1,n,!1);let r=e===0?Ph(i,1,n,!0):(Ph(i,1,n,!1),null);for(let[a,l]of wd){let c=(l-6)*.25,h=[c,.5,c+.25,1];t.push([2.95,1.162,n+a,.9,.9,...h,"up"]),t.push([-2.95,1.162,n+a,.9,.9,...h,"up"])}for(let a of[-1,1]){for(let c of[n+18,n-21])t.push([a*4.31,4.65,c,2.4,.8,.25,0,1,.5,a<0?"+x":"-x"]),i.box(.08,.86,2.48,a*4.36,4.65,c,b.black,.8),i.seg([a*4.36,5.08,c-.9,a*4.36,5.6,c-.9,a*4.36,5.08,c+.9,a*4.36,5.6,c+.9],.6);let l=n-7.5;t.push([a*4.31,4.5,l,.62,.62,0,0,.25,.5,a<0?"+x":"-x"]),i.seg([a*4.36,4.81,l,a*4.36,5.6,l],.6)}let o=-1;for(let a of[6.5,-11,26,-32])Dh(i,o*6.7,s+a,1);if(zl(i,o*8.5,s+15,1),zl(i,o*8.5,s+16.1,1),e===0){for(let h of[22,38,-14,-30])Dh(i,9.6,h,-1);zl(i,11.3,-8,-1),zl(i,11.3,-9.1,-1);let a=s+44,l=-6.6;i.box(3.6,2.7,9,l,1.15+1.35,a,b.n2,.8);let c=[];for(let h=a-4.5;h<=a+4.5;h+=1.5)c.push(l+1.81,1.2,h,l+1.81,3.8,h);i.seg(c,.55),i.box(3.8,.12,9.2,l,3.9,a,b.n4,.8)}else{let a=s+38,l=-5.4;i.box(2.8,2.6,8,l,1.15+1.3,a,b.n2,.8);let c=[];for(let h=a-4;h<=a+4;h+=1.6)c.push(l+1.41,1.2,h,l+1.41,3.75,h);i.seg(c,.55),i.box(3,.12,8.2,l,3.8,a,b.n4,.8)}return r}function Ad(i){let t=new gn;t.background=new re(b.bg),t.fog=new ei(b.bg,320,3400),Nh(i);let e=i.length,n=Mi(e-1)-1600,s=1200,r=i.map((g,w)=>Mi(w)),o=(g,w)=>r.some(T=>Math.abs(g-T)<w),a=Se(8,512,(g,w,T)=>{let v=g.createLinearGradient(0,0,0,T);v.addColorStop(0,nt(b.bg)),v.addColorStop(.34,nt(b.bg)),v.addColorStop(.47,nt(b.n3)),v.addColorStop(.5,nt(b.n4)),v.addColorStop(.52,nt(b.bg)),v.addColorStop(1,nt(b.bg)),g.fillStyle=v,g.fillRect(0,0,w,T)}),l=new Vt(new fn(5e3,32,32),new jt({map:a,side:Je,fog:!1,depthWrite:!1}));l.renderOrder=-10,t.add(l);let c=new Qt,h=new Vt(new te(9e3,9e3),new jt({color:b.navy,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}));h.rotation.x=-Math.PI/2,h.position.y=-.03,c.add(h);let f=ud(),u=new qe([[-4500,-4500],[4500,-4500],[4500,4500],[-4500,4500]].map(([g,w])=>new Ct(g,w)));u.holes.push(new gi([[f.x0,-f.z0],[f.x0,-f.z1],[f.x1,-f.z1],[f.x1,-f.z0]].map(([g,w])=>new Ct(g,w))));let d=new Vt(new qn(u),h.material);d.rotation.x=-Math.PI/2,d.position.y=-.03,d.visible=!1,c.add(d);let p=!1;{let g=new Jt,w=4e3,T=[],v=[];for(let A=-w;A<=w;A+=25)(A%100===0?v:T).push(A,0,-w,A,0,w,-w,0,A,w,0,A);g.seg(T,.07),g.seg(v,.16),c.add(g.build())}t.add(c);let M=new Jt,x=s-n,m=(s+n)/2;M.box(3.6,.3,x,0,.15,m,b.n2,0),M.seg([-1.8,.3,s,-1.8,.3,n,1.8,.3,s,1.8,.3,n],.4),M.seg([-.72,.42,s,-.72,.42,n,.72,.42,s,.72,.42,n],.9);let _=[];for(let g=s;g>n;g-=.65)_.push(-1.25,.31,g,1.25,.31,g);M.seg(_,.22);let y=[],S=[];for(let g=s;g>n;g-=50)if(!o(g,125)){y.push(-3.6,0,g,-3.6,7.4,g,-3.6,6.5,g,.6,6.5,g,-3.6,7,g,.2,6.5,g);for(let w=0;w<50;w+=10)y.push(0,5.45,g-w,0,6.5-Math.sin(w/50*Math.PI)*.4,g-w)}M.seg(y,.55),M.seg([0,5.45,s,0,5.45,n],.5);for(let g=s;g>n;g-=4)o(g,125)||S.push(-6.2,0,g,-6.2,1.3,g,6.2,0,g,6.2,1.3,g);M.seg(S,.25);for(let g of[-6.2,6.2])for(let w of[.6,1.3])M.seg([g,w,s,g,w,n],.22);for(let g=0;g<70;g++){let w=260+lt(g*3.3)*420,T=lt(g*2.3)>.4?-1:1,v=s-lt(g*5.1)*x,A=T*(w*1.4+80+lt(g*7.7)*1500);o(v,900)&&Math.abs(A)<1500||_o(M,A,v,w,70+lt(g*9.1)*260,g*1.37,{rings:8+Math.floor(lt(g)*5)})}for(let g=0;g<46;g++){let w=lt(g*3.3)>.45?-1:1,T=s-lt(g*7.9)*x,v=w*(70+lt(g*5.1)*380);if(o(T,520)||lt(g*1.9)>.55)continue;let A=4+Math.floor(lt(g*2.2)*9);for(let N=0;N<A;N++){let D=v+(lt(g*9+N)-.5)*90,z=T+(lt(g*11+N*3)-.5)*140;if(Math.abs(D)<14)continue;let F=9+lt(N*4.7+g)*7,H=5+lt(N*3.1+g)*5,O=lt(N+g)*3,W=ne(D,z,F,F*.75,O);oe(M,W,0,H,b.n3,{floor:0,op:.55}),en(M,[W.map(([X,k])=>[X,H,k]),W.map(([X,k])=>[D+(X-D)*.15,H+F*.3,z+(k-z)*.15])],b.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}for(let g=1;g<e;g++){let w=Mi(g-1),T=Mi(g),v=i[g].id;v==="school"?w_(M,w-380,T+420,g*13.7):v==="contact"?(vd(M,w-yo.out,-1),vd(M,T+yo.back,1)):w-T>2400&&Lh(M,w-600,T+600,g*13.7)}M.seg([-140,.05,s,-140,.05,n,-156,.05,s,-156,.05,n],.35);{let g=[];for(let w=s;w>n;w-=24)g.push(-148,.05,w,-148,.05,w-10);M.seg(g,.2)}for(let g=0;g<160;g++){let w=s-lt(g*2.9+.3)*x;o(w,160)||Td(M,lt(g*1.3)>.5?-144:-152,w,0,lt(g*7.1)>.5?b.n4:b.n3)}t.add(M.build());let C=[],P=null;i.forEach((g,w)=>{let T=Mi(w),v=new Qt,A=new Jt,N=w>0?i[w-1].name:"",D=w<e-1?i[w+1].name:"",z=T+y_;bd(A,-1,T-10,230,7.2),bd(A,1,T-10,230,w===0?10:6,w===0?f:null);let F=new jt({map:v_(g.name,w===0?"Start of the line":g.kick.indexOf(g.when)>=0?g.kick:g.when+" \xB7 "+g.kick,N,D)});F.color.setScalar(.92);for(let J of[z+7.5,z-42,z+36,z-80,z+74]){let dt=new Vt(new te(2.1,.79),F);dt.rotation.y=Math.PI/2,dt.position.set(-4.27,3.2,J),v.add(dt),A.box(.06,.87,2.18,-4.31,3.2,J,b.n4,.8),A.seg([-4.31,1.15,J-.9,-4.31,3.2-.44,J-.9,-4.31,1.15,J+.9,-4.31,3.2-.44,J+.9],.8)}for(let J of[z-1.95,z+36,z-42]){let j=new Vt(new te(3.3,1.24),F);j.rotation.y=-Math.PI/2,j.position.set(4.27,3.15,J),v.add(j),A.box(.06,1.34,3.42,4.31,3.15,J,b.n4,.8),A.seg([4.31,1.15,J-1.5,4.31,2.48,J-1.5,4.31,1.15,J+1.5,4.31,2.48,J+1.5],.8)}let H=new jt({map:S_(g.name,w===0?"Bullet Train \xB7 Track 7":"Stop "+w+" \xB7 "+g.when)});for(let J of[z-22,z+58]){let j=new Vt(new te(9,1.12),H);j.rotation.y=Math.PI/2,j.position.set(-1.5,4.75,J),v.add(j);let dt=new Vt(new te(9,1.12),H);dt.rotation.y=-Math.PI/2,dt.position.set(1.5,4.75,J+14),v.add(dt)}if(w===0){for(let V=-120;V<=100;V+=9){let K=[];for(let xt=0;xt<=40;xt++){let pt=xt/40*Math.PI;K.push([1.6+Math.cos(pt)*29,4.2+Math.sin(pt)*15,V])}A.poly(K,.42);for(let xt of[-27.4,-11.8,12.9,30.6])A.seg([xt,1.15,V,xt,4.2+15*Math.sqrt(Math.max(0,1-((xt-1.6)/29)**2))-.2,V],.3)}for(let V=1;V<20;V++){let K=V/20*Math.PI;A.seg([1.6+Math.cos(K)*29,4.2+Math.sin(K)*15,-120,1.6+Math.cos(K)*29,4.2+Math.sin(K)*15,100],V%5?.12:.3)}for(let V of[-11.8,-27.4,13.9,29.5]){A.box(3.6,.3,340,V,.15,-10,b.n2,0),A.seg([V-.72,.42,160,V-.72,.42,-180,V+.72,.42,160,V+.72,.42,-180],.8);let K=[];for(let xt=160;xt>-180;xt-=.65)K.push(V-1.25,.31,xt,V+1.25,.31,xt);A.seg(K,.16)}for(let[V,K]of[[-13.65,-25.55],[15.75,27.65]]){let xt=Math.abs(K-V),pt=(V+K)/2;A.box(xt,1.15,230,pt,.575,-10,b.n3,.75);for(let ft of[V,K]){let bt=[];for(let tt=104;tt>-124;tt-=.6)bt.push(ft-Math.sign(ft-pt)*.5,1.16,tt,ft-Math.sign(ft-pt)*.5,1.16,tt-.3);A.seg(bt,.35)}for(let ft=90;ft>-120;ft-=24)A.box(.5,3.4,.5,pt,2.85,ft,b.n4,.6),Dh(A,pt,ft+6,1)}Sd(A,-11.8,66,104,-1),Sd(A,29.5,-70,104,1);for(let[V,K,xt]of[[3.2,-9,"7"],[12,-9,"8"],[3.2,30,"7"],[12,30,"8"]]){let pt=Ih(Se(256,256,(ft,bt,tt)=>{ft.fillStyle=nt(b.royal),ft.fillRect(0,0,bt,tt),ft.strokeStyle=nt(b.white),ft.lineWidth=8,ft.strokeRect(10,10,bt-20,tt-20),ft.fillStyle=nt(b.white),ft.font=`700 170px ${De}`,ft.textAlign="center",ft.textBaseline="middle",ft.fillText(xt,bt/2,tt/2+8)},{aniso:16}),1.3,1.3);for(let ft of[-1,1]){let bt=ft>0?pt:pt.clone();bt.position.set(V+ft*.03,5.2,K),bt.rotation.y=ft*Math.PI/2,v.add(bt)}A.box(.04,1.36,1.36,V,5.2,K,b.black,.8),A.seg([V,5.85,K-.5,V,7.6,K-.5,V,5.85,K+.5,V,7.6,K+.5],.6)}for(let[V,K,xt]of[[13,"Bullet Train","Track 7"],[-16,"Next: "+(i[1]?i[1].name:""),"Now boarding"]]){let pt=Ih(Se(1024,256,(ft,bt,tt)=>{ft.fillStyle=nt(b.black),ft.fillRect(0,0,bt,tt),ft.strokeStyle=nt(b.white,.7),ft.lineWidth=4,ft.strokeRect(6,6,bt-12,tt-12),ft.fillStyle=nt(b.white),ft.font=`600 96px ${De}`,ft.textBaseline="middle",ft.fillText(K,44,tt/2-6),ft.font=`500 44px ${le}`,ft.fillStyle=nt(b.white,.75),ft.textAlign="right",ft.fillText(xt.toUpperCase(),bt-44,tt/2-2),ft.fillStyle=nt(b.royal),ft.fillRect(6,tt-22,bt-12,16)}),5.6,1.4);pt.position.set(4.6,5,V),pt.rotation.y=-Math.PI/2,v.add(pt),A.seg([4.6,5.7,V-2.4,4.6,7.4,V-2.4,4.6,5.7,V+2.4,4.6,7.4,V+2.4],.6)}}let O=[],W=C_(A,O,w,T,z);W&&(W.groups.forEach(J=>v.add(J)),P=W),v.add(R_(O));let X=[],k=b_(v,A,z,X);bs[g.id]&&bs[g.id](A,T,z,k,v),A._extra&&A._extra.forEach(J=>v.add(J)),v.add(A.build()),t.add(v),C.push({g:v,zc:T,pins:X})});let E=Ul(!0);E.group.rotation.y=Math.PI/2,E.group.position.set(qt.TX,qt.TY,qt.TZ),t.add(E.group);let R=new Vt(new He(f.x1-f.x0,.06,f.z1-f.z0),new jt({color:b.n3}));R.position.set((f.x0+f.x1)/2,1.12,(f.z0+f.z1)/2),t.add(R);function I(g){p=!!g,E.group.visible=p,R.visible=!p,h.visible=!p,d.visible=p}I(!1);function L(g,w,T){l.position.copy(T.position),p?(c.position.x=0,c.position.z=0,E.update(g)):(c.position.x=Math.round(T.position.x/100)*100,c.position.z=Math.round(T.position.z/100)*100);for(let v of C)v.g.visible=Math.abs(T.position.z-v.zc)<3600}return{scene:t,update:L,setWell:I,setGate:g=>P&&P.set(g),pins:g=>C[g]?C[g].pins:[]}}var rn=(i,t,e)=>i<t?t:i>e?e:i,An=i=>(i=rn(i,0,1),i*i*(3-2*i)),Hn=i=>(i=rn(i,0,1),i*i*i*(i*(i*6-15)+10));var Rd=(i,t,e)=>i+(t-i)*e;var Hl=Math.PI/180;function Cd(i,t){let e=i.length,n=[],s=new Array(e).fill(0);for(let r=0;r<e-1;r++)n.push((t[r+1]-t[r])/Math.max(1e-6,i[r+1]-i[r]));for(let r=1;r<e-1;r++)s[r]=n[r-1]*n[r]<=0?0:(n[r-1]+n[r])/2;for(let r=0;r<e-1;r++){if(n[r]===0){s[r]=0,s[r+1]=0;continue}let o=s[r]/n[r],a=s[r+1]/n[r],l=o*o+a*a;if(l>9){let c=3/Math.sqrt(l);s[r]=c*o*n[r],s[r+1]=c*a*n[r]}}return r=>{if(r<=i[0])return t[0];if(r>=i[e-1])return t[e-1];let o=0;for(;o<e-2&&r>i[o+1];)o++;let a=i[o+1]-i[o],l=(r-i[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*s[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*s[o+1]}}var Oh=9.2;function Pd(i,t,e,n){let s=hd(e),r=n.clone().sub(e),o=new Y(-r.z,r.y,r.x),a=Math.atan2(-o.x,-o.z)/Hl,l=Math.atan2(o.y,Math.hypot(o.x,o.z))/Hl,c=qt.BZ,h=1.7,f=qt.RISE+1.62,u=[[0,h,i+40,0,t],[0,h,15,0,1.5],[0,h,Oh,0,-4],[0,h,7.6,0,-3],[0,h,2.2,0,-2],[0,h,-3.8,0,0],[0,h,-8.4,0,0],[.42,h,-11.8,-36,0],[2.3,h,c+.18,-80,1.5],[4.6,h,c,-90,-6]];for(let O=6;O<=qt.E1+.9;O+=.75){let W=rn((O-qt.E0)/(qt.E1-qt.E0),0,1),X=O<qt.E0+1?-6-24*Hn((O-4.6)/1.9):W<.72?-30+38*Hn((O-qt.E0-1)/2.4):8-8*Hn((W-.72)/.28);u.push([O,Rh(O)+1.66,c,-90,X])}u.push([qt.TOP-.2,f,c-.05,-91,-.5]),u.push([qt.TOP+1.5,f,c-.55,-72,-1]),u.push([qt.TOP+3,f,c-1.85,-40,-1]),u.push([s.x,f,s.z,a,l]);let d=u.map(O=>new Y(O[0],O[1],O[2])),p=new js(d,!1,"centripetal"),M=4e3,x=p.getLengths(M),m=x[M],_=u.map((O,W)=>{let X=W/(u.length-1);return x[Math.round(X*M)]}),y=Cd(_,u.map(O=>O[3])),S=Cd(_,u.map(O=>O[4])),C=.02,P=Math.ceil(m/C)+1,E=new Float32Array(P),R=new Float32Array(P),I=new Y,L=O=>O.z>.5?5.5:O.x<qt.E0-2.6?3.9:O.x<qt.E0-.6?2.6:O.x<=qt.E1+.4?qt.RIDE/Math.cos(Math.PI/6):2.9,g=new Float32Array(P);for(let O=0;O<P;O++)p.getPointAt(Math.min(1,O*C/m),I),g[O]=L(I);let w=Math.round(1.6/C),T=0,v=new Float64Array(P+1);for(let O=0;O<P;O++)T+=g[O],v[O+1]=T;for(let O=0;O<P;O++){let W=Math.max(0,O-w),X=Math.min(P,O+w+1);E[O]=(v[X]-v[W])/(X-W)}for(let O=0;O<P;O++){p.getPointAt(Math.min(1,O*C/m),I);let W=Math.abs(I.z-Oh);E[O]*=.06+.94*Hn(W/2.6)}for(let O=0;O<P;O++){let W=O*C;E[O]=Math.max(.02,Math.min(E[O],.45+Math.sqrt(2*2.4*W),Math.sqrt(2*1.5*Math.max(0,m-W))))}R[0]=0;for(let O=1;O<P;O++)R[O]=R[O-1]+C*2/(E[O]+E[O-1]);let A=R[P-1],N=A;for(let O=0;O<P;O++)if(p.getPointAt(Math.min(1,O*C/m),I),I.z<=Oh){N=R[O];break}let D=m,z=m;for(let O=0;O<P;O++)if(p.getPointAt(Math.min(1,O*C/m),I),D===m&&I.z<qt.CUT_Z&&I.x<.5&&(D=O*C),z===m&&I.x>qt.E0){z=O*C;break}let F=new Y,H=new Y;return{T:A,L:m,sCut:D,sEsc:z,tStop:N,at(O){let W;if(O>=A)W=m;else{let J=0,j=P-1;for(;j-J>1;){let V=J+j>>1;R[V]<=O?J=V:j=V}let dt=(O-R[J])/Math.max(1e-6,R[j]-R[J]);W=(J+dt)*C}W=rn(W,0,m),p.getPointAt(W/m,F);let X=y(W)*Hl,k=S(W)*Hl;return H.set(-Math.sin(X)*Math.cos(k),Math.sin(k),-Math.cos(X)*Math.cos(k)),{s:W,pos:F,dir:H,done:O>=A}}}}var Uh=.16,Id=.0747;function P_(i,t,e){let n=Se(1200,560,(o,a,l)=>s(o,a,l,e.stamped),{aniso:16});return n.userData.redraw=()=>{let o=n.userData.ctx;s(o,1200,560,e.stamped),n.needsUpdate=!0},n;function s(o,a,l,c){o.clearRect(0,0,a,l);let h=46;o.fillStyle=nt(b.white),o.beginPath(),o.roundRect(0,0,a,l,h),o.fill(),o.globalCompositeOperation="destination-out";for(let d of[0,a])o.beginPath(),o.arc(d,l*.6,26,0,Math.PI*2),o.fill();o.globalCompositeOperation="source-over",o.strokeStyle=nt(b.royal),o.lineWidth=8,o.beginPath(),o.roundRect(14,14,a-28,l-28,h-12),o.stroke(),o.fillStyle=nt(b.royal),o.fillRect(14,14,26,l-28);let f=84;o.textBaseline="alphabetic",o.font=`600 34px ${le}`,o.fillStyle=nt(b.royal),o.textAlign="left",o.fillText("BULLET TRAIN",f,92),o.textAlign="right",o.fillText("ONE WAY",a-64,92),o.setLineDash([14,12]),o.strokeStyle=nt(b.navy,.25),o.lineWidth=4,o.beginPath(),o.moveTo(f,122),o.lineTo(a-64,122),o.moveTo(f,448),o.lineTo(a-64,448),o.stroke(),o.setLineDash([]),o.textAlign="left",o.font=`500 28px ${le}`,o.fillStyle=nt(b.navy,.6),o.fillText("FROM",f,196),o.fillText("TO",700,196),o.fillStyle=nt(b.navy),o.font=`700 70px ${De}`,o.fillText(r(o,i,520),f,282),o.fillText(r(o,t,420),700,282),o.fillStyle=nt(b.royal),o.font=`700 64px ${De}`,o.fillText("\u2192",600,280),o.font=`500 30px ${le}`,o.fillStyle=nt(b.navy,.7),o.fillText("TRACK 7",f,510),o.textAlign="center",o.fillText("CAR 7",a/2-40,510),o.textAlign="right",o.fillText("SEAT 7A \xB7 WINDOW",a-64,510),o.fillStyle=nt(b.navy,.85);let u=f;for(let d=0;d<46;d++){let p=3+d*7%5*2;if(o.fillRect(u,330,p,80),u+=p+6,u>560)break}c&&(o.save(),o.translate(322,372),o.rotate(-.16),o.strokeStyle=nt(b.royal),o.lineWidth=9,o.beginPath(),o.roundRect(-160,-52,320,104,16),o.stroke(),o.fillStyle=nt(b.royal),o.font=`700 58px ${le}`,o.textAlign="center",o.textBaseline="middle",o.fillText("BOARDED",0,4),o.restore())}function r(o,a,l){for(;o.measureText(a).width>l&&o.font.match(/(\d+)px/);){let c=+o.font.match(/(\d+)px/)[1]-2;o.font=o.font.replace(/\d+px/,c+"px")}return a}}var vo=(i,t,e)=>new Y(i,t,e);function Ld(i,t){let e=new gn,n=new Qt;n.matrixAutoUpdate=!1,e.add(n);let s=new Qt;n.add(s);let r={stamped:!1},o=P_(i,t,r),a=new Ln(new Y(0,0,1),1e6),l=new jt({map:o,transparent:!0,side:Ke,fog:!1,clippingPlanes:[a],toneMapped:!1}),c=new Vt(new te(Uh,Id),l);s.add(c);let h=new Vt(new te(Uh+.003,Id+.003),new jt({color:b.royal,side:Je,fog:!1,clippingPlanes:[a]}));h.position.z=-6e-4,s.add(h);let f={p:vo(0,0,0),q:new tn},u=new Le,d=new Le,p=new tn,M=vo(0,0,0),x=vo(1,1,1),m={show:0,showTo:0,showT0:0,from:0,gate:null,stamped:!1};function _(y,S){let C=y.aspect<.9,P=C?.62:.5,E=P*Math.tan(zn.degToRad(y.fov/2)),R=E*y.aspect;return S.p.set(C?R-.11:Math.min(R*.72,R-.1),-E*(C?.66:.6),-P),S.q.setFromEuler(new Nn(-.1,-.28,-.5)),S}return{scene:e,ticket:c,show(y,S,C){if(S){m.show=m.showTo=y?1:0;return}m.from=m.show,m.showTo=y?1:0,m.showT0=C},gate(y){m.gate=y},stamp(){r.stamped||(r.stamped=!0,o.userData.redraw())},visible(){return m.show>.001||m.showTo>0},update(y,S){let C=Math.min(1,(S-m.showT0)/(m.showTo?1.1:.9)),P=m.showTo?1-Math.pow(1-C,3):C*C;m.show=m.from+(m.showTo-m.from)*P,_(y,f),M.copy(f.p),p.copy(f.q),M.y-=(1-m.show)*.34,M.x+=(1-m.show)*.08,p.multiply(new tn().setFromAxisAngle(vo(0,0,1),(1-m.show)*-.35)),a.constant=1e6,a.normal.set(0,0,1);let E=m.gate;if(E){let R=S-E.t0;y.updateMatrixWorld(),d.copy(y.matrixWorld).invert();let I=E.dir.clone().negate(),L=E.up.clone(),g=new Y().crossVectors(L,I).normalize();L.crossVectors(I,g).normalize();let w=new Le().makeBasis(I,g,L),T=new tn().setFromRotationMatrix(w),v=W=>{let k=vo(-Uh/2,0,0).clone().applyQuaternion(T);return E.slot.clone().addScaledVector(E.dir,W).sub(k)},A=Gl((R-.9)/.6),N=Gl((R-2.3)/.5),D=-.012+.1*A-.1*N,F=v(D).applyMatrix4(d),H=new tn().setFromRotationMatrix(u.extractRotation(d)).multiply(T),O=Gl(R/.9)*(1-Gl((R-2.8)/.9));M.lerp(F,O),p.slerp(H,O),R>1.9&&this.stamp(),A>0&&N<1&&(a.normal.copy(E.dir).negate(),a.constant=-a.normal.dot(E.slot)+5e-4),R>3.8&&(m.gate=null)}n.matrix.compose(M,p,x).premultiply(y.matrixWorld),n.matrixWorldNeedsUpdate=!0,n.visible=m.show>.001}}}function Gl(i){return i=Math.min(1,Math.max(0,i)),i*i*i*(i*(i*6-15)+10)}var hr=(i,t,e)=>new Y(i,t,e),Jn=(i,t,e)=>i+(t-i)*e;function Gn(i,t,e,n,s,r=.75){let o=new Y(...e).normalize().multiplyScalar(n),a=t.map(u=>hr(...u)),l=a.map(u=>u.clone().sub(o)),c=[],h=a.length;for(let u=1;u<h-1;u++)c.push(a[0],a[u],a[u+1],l[0],l[u+1],l[u]);for(let u=0;u<h;u++){let d=(u+1)%h;c.push(a[u],l[u],a[d],a[d],l[u],l[d])}let f=new he().setFromPoints(c);f.computeVertexNormals(),i.solid(f,s,r,20)}function Dd(i,t,e,n){let s=hr(...t),r=hr(...e),o=hr(...n),a=new he,l=r.clone().add(o).sub(s);a.setAttribute("position",new ae([s.x,s.y,s.z,r.x,r.y,r.z,l.x,l.y,l.z,o.x,o.y,o.z],3)),a.setAttribute("uv",new ae([0,0,1,0,1,1,0,1],2)),a.setIndex([0,1,2,0,2,3]);let c=new Vt(a,new jt({map:i,transparent:!0,depthWrite:!1,toneMapped:!1}));return c.renderOrder=3,c}var So={x:.92,nearZ:-.5,nearY:-.56,farZ:-1.02,farY:-.36},$n=(i,t,e=0)=>[i*So.x,Jn(So.nearY,So.farY,t)+e*.93,Jn(So.nearZ,So.farZ,t)+e*.37],I_=[0,.93,.37];function Nd(){let i=new gn,t=new Qt;i.add(t);let e=new Jt,n={y:-.24,z:-1.48,x:.98},s={y:.4,z:-.98,x:.84};Gn(e,[[-1.4,-.36,-1.02],[1.4,-.36,-1.02],[1.4,n.y-.02,n.z],[-1.4,n.y-.02,n.z]],[0,1,.2],.05,b.n2,.6);for(let R of[-1,1]){let I=[R*n.x,n.y,n.z],L=[R*(n.x+.2),n.y,n.z+.06],g=[R*s.x,s.y,s.z],w=[R*(s.x+.2),s.y,s.z+.08];Gn(e,[I,L,w,g],[0,.4,1],.08,b.n3,.85),Gn(e,[[R*1.2,-.9,-1.4],[R*1.2,-.9,.5],[R*1.12,.62,.5],[R*1.12,.5,-.95]],[-R,0,0],.04,b.navy,.5),Gn(e,[[R*1.17,-.05,-.92],[R*1.17,-.05,-.12],[R*1.12,.42,-.14],[R*1.12,.42,-.86]],[-R,0,0],.01,b.black,.7),e.seg([R*1.15,.1,-.9,R*1.15,.1,-.13],.25)}Gn(e,[[-1.1,s.y,s.z],[1.1,s.y,s.z],[1.12,.6,-.55],[-1.12,.6,-.55]],[0,-1,.3],.05,b.n2,.6),Gn(e,[[-1.12,.6,-.55],[1.12,.6,-.55],[1.12,.66,.6],[-1.12,.66,.6]],[0,-1,0],.04,b.navy,.4),e.box(.6,.02,.12,0,.585,-.4,b.n3,.5);for(let R=0;R<8;R++)e.seg([-.27+R*.077,.574,-.44,-.27+R*.077,.574,-.36],.3);Gn(e,[[-.82,.36,-.95],[-.1,.36,-.95],[-.1,.25,-1.03],[-.82,.25,-1.03]],[0,.4,1],.015,b.n3,.6),e.box(.74,.03,.03,-.46,.38,-.94,b.n4,.5),Gn(e,[$n(-1,0),$n(1,0),$n(1,1),$n(-1,1)],I_,.04,b.n2,.7),Gn(e,[[-.92,-.56,-.5],[.92,-.56,-.5],[.92,-1.2,-.42],[-.92,-1.2,-.42]],[0,0,1],.03,b.navy,.5);let r=(R,I)=>[R*.86,Jn(-.36,-.2,I),Jn(-1.02,-1.3,I)];Gn(e,[r(-1,0),r(1,0),r(1,1),r(-1,1)],[0,.87,.49],.03,b.n3,.8),Gn(e,[[-.9,-.19,-1.31],[.9,-.19,-1.31],[.9,-.17,-1.2],[-.9,-.17,-1.2]],[0,1,0],.02,b.n2,.7);for(let R of[-1,1])Gn(e,[[R*.92,-.56,-.5],[R*1.18,-.5,-.5],[R*1.18,-.36,-1.1],[R*.92,-.36,-1.02]],[0,1,.3],.04,b.n3,.6),Gn(e,[[R*.95,-.6,-.2],[R*1.16,-.6,-.2],[R*1.16,-.52,-.5],[R*.95,-.56,-.5]],[0,1,.2],.04,b.n2,.5);let o=(R,I,L,g,w=!1)=>{let[T,v,A]=$n(R,I,.012);e.box(L,.012,L*.9,T,v,A,g,w?.9:.55)};[-.86,-.8,-.74,-.62,-.56,.56,.62,.68,.8,.86].forEach((R,I)=>o(R,.16,.034,I%3===0?b.royal:b.n4,I%3===0)),[-.3,-.24,-.18,.18,.24,.3].forEach((R,I)=>o(R,.12,.03,I===2||I===3?b.white:b.n4));for(let R=0;R<6;R++){let[I,L,g]=$n(-.2+R*.08,.36,.01);e.box(.026,.01,.04,I,L,g,b.black,.5),e.seg([I,L,g,I,L+.035,g-.012],.85)}let l=Se(512,640,(R,I,L)=>{R.fillStyle=nt(b.white,.94),R.fillRect(0,0,I,L),R.strokeStyle=nt(b.navy),R.lineWidth=3,R.strokeRect(10,10,I-20,L-20),R.fillStyle=nt(b.navy),R.font=`700 30px ${le}`,R.fillText("DRIVER TIMETABLE",30,58),R.font=`500 20px ${le}`,R.fillText("TRAIN 7 \xB7 ROUTE EC",30,90),R.fillRect(30,104,I-60,3),[["CENTRAL","DEP"],["TORONTO","ARR/DEP"],["WATERLOO","ARR/DEP"],["JUNCTION","PICK"],["INTERESTS","x5"],["THE END","ARR"]].forEach(([w,T],v)=>{let A=150+v*70;R.font=`600 26px ${le}`,R.fillText(w,30,A),R.font=`500 22px ${le}`,R.fillText(T,I-40-R.measureText(T).width,A),R.fillStyle=nt(b.navy,.25),R.fillRect(30,A+18,I-60,2),R.fillStyle=nt(b.navy)})});t.add(Dd(l,$n(-.11,.42,.03),$n(.11,.42,.03),[-.11,-.36,-.92])),e.seg([...$n(-.12,.41,.02),...$n(.12,.41,.02)],.8);let c=new Qt,h=new Qt;for(let[R,I,L]of[[c,-.6,"P"],[h,.6,"B"]]){let[g,w,T]=$n(I,.52,.02),v=new qe;v.moveTo(-.075,0);for(let D=0;D<=16;D++){let z=Math.PI*(.18+.64*D/16);v.lineTo(Math.cos(z)*-.11,Math.sin(z)*.085)}v.lineTo(.075,0),v.lineTo(-.075,0);let A=new Un(v,{depth:.05,bevelEnabled:!1});A.rotateY(Math.PI/2),A.translate(g-.025,w,T),e.solid(A,b.n4,.7),e.box(.13,.012,.2,g,w+.002,T,b.black,.6);for(let D=0;D<=6;D++){let z=-.62+D*.207,F=.092;e.seg([g-.03,w+Math.cos(z)*F,T+Math.sin(z)*F,g+.03,w+Math.cos(z)*F,T+Math.sin(z)*F],D%3?.35:.8)}R.position.set(g,w+.02,T);let N=new Jt;N.solid(new Re(.009,.012,.15,10).translate(0,.075,0),b.n3,.7),N.solid(new Re(.018,.018,.12,16).rotateZ(Math.PI/2).translate(0,.155,0),L==="P"?b.royal:b.white,.6);for(let D of[-1,1])N.solid(new fn(.02,12,8).translate(D*.06,.155,0),L==="P"?b.r2:b.white,0);R.add(N.build(!1)),t.add(R)}let f=[];for(let[R,I]of[[-.8,"BC"],[.8,"MR"]]){let L=hr(...$n(R,.74,.035)),g=.06,w=Se(256,256,(A,N)=>{A.fillStyle=nt(b.black),A.beginPath(),A.arc(N/2,N/2,N/2-4,0,Math.PI*2),A.fill(),A.strokeStyle=nt(b.white,.9),A.lineWidth=6,A.stroke();for(let D=0;D<=10;D++){let z=Math.PI*.75+D*Math.PI*.15,F=D%5?92:80;A.lineWidth=D%5?3:5,A.beginPath(),A.moveTo(N/2+Math.cos(z)*F,N/2+Math.sin(z)*F),A.lineTo(N/2+Math.cos(z)*108,N/2+Math.sin(z)*108),A.stroke()}A.fillStyle=nt(b.white),A.font=`600 30px ${le}`,A.textAlign="center",A.fillText(I,N/2,N/2+70)},{aniso:4}),T=new Vt(new pi(g,32),new jt({map:w,toneMapped:!1}));T.position.copy(L),T.lookAt(0,0,0),T.renderOrder=3,t.add(T);let v=new Vt(new te(.004,g*.85).translate(0,g*.42,0),new jt({color:b.white,toneMapped:!1}));v.position.copy(L).multiplyScalar(.995),v.lookAt(0,0,0),v.renderOrder=4,t.add(v),f.push(v)}{e.box(.07,.03,.2,1.04,-.43,-.8,b.black,.7),e.box(.05,.05,.05,1.04,-.43+.03,-.8-.08,b.n4,.6);let g=[];for(let w=0;w<=40;w++){let T=w/40,v=T*28;g.push([1.04-.06+Math.cos(v)*.012,-.43-.02-T*.12+Math.sin(v)*.012,-.8+.06+T*.1])}e.poly(g,.45)}e.seg([.15,n.y+.02,n.z+.01,.92,n.y+.035,n.z+.02],.9),e.seg([.15,n.y+.02,n.z+.01,.6,n.y+.06,n.z+.03],.5),e.box(.05,.03,.04,.12,n.y+.01,n.z+.02,b.black,.7),t.add(e.build(!1));{let R=new Jt,I=(L,g)=>[Jn(n.x,s.x,g)*L,Jn(n.y,s.y,g),Jn(n.z,s.z,g)];R.poly([I(-1,0),I(1,0),I(1,1),I(-1,1)],.5,!0);for(let[L,g,w]of[[-.7,-.35,.07],[-.55,-.2,.05],[.3,.7,.05]])R.seg([...I(L,.06),...I(g,.9)],w);t.add(R.build(!1))}let u=512,d=300,p=[-.56,0,.56].map(R=>{let I=Se(u,d,N=>{N.fillStyle=nt(b.black),N.fillRect(0,0,u,d)},{aniso:4}),L=.235/.86,g=R/.86,w=r(g-L,.1),T=r(g+L,.1),v=r(g-L,.93),A=N=>[N[0],N[1]+.004,N[2]+.006];return t.add(Dd(I,A(w),A(T),A(v))),I}),M=new Qt;t.add(M);let x=R=>R.userData.ctx;function m(R,I){R.fillStyle=nt(b.black),R.fillRect(0,0,u,d),R.fillStyle=nt(b.navy),R.fillRect(0,0,u,40),R.fillStyle=nt(b.white,.9),R.font=`600 20px ${le}`,R.textBaseline="middle",R.fillText(I,14,21),R.strokeStyle=nt(b.white,.25),R.lineWidth=2,R.strokeRect(4,4,u-8,d-8)}let _=-1,y=0;function S(R){{let I=x(p[0]);m(I,"SPEED  km/h");let L=Math.round(R.speed*3.6),g=R.limit;I.fillStyle=nt(b.white),I.font=`600 110px ${le}`,I.textAlign="right",I.fillText(String(L),330,140),I.textAlign="left",I.font=`500 20px ${le}`,I.fillStyle=nt(b.white,.6),I.fillText("ATC",360,92),I.fillStyle=nt(b.white),I.font=`600 44px ${le}`,I.fillText(String(g),360,136);let w=24,T=u-24,v=210;I.strokeStyle=nt(b.white,.4),I.lineWidth=2,I.strokeRect(w,v,T-w,26),I.fillStyle=nt(b.royal),I.fillRect(w+2,v+2,(T-w-4)*_e(L/320,0,1),22),I.fillStyle=nt(b.white),I.fillRect(w+(T-w)*_e(g/320,0,1)-2,v-8,4,42),I.font=`500 16px ${le}`,I.fillStyle=nt(b.white,.55),[0,100,200,300].forEach(A=>I.fillText(String(A),w+(T-w)*A/320-6,v+50)),p[0].needsUpdate=!0}{let I=x(p[1]);m(I,R.routeTitle||"ROUTE");let L=R.pick,g=R.options||[];I.strokeStyle=nt(b.white,.85),I.lineWidth=4,I.lineCap="round";let w=60,T=190,v=210;I.beginPath(),I.moveTo(w,T),I.lineTo(v,T),I.stroke(),g.length?g.forEach((N,D)=>{let z=(D-(g.length-1)/2)*64,F=L===D;I.strokeStyle=F?nt(b.r2):nt(b.white,L==null?.7:.25),I.lineWidth=F?7:4,I.beginPath(),I.moveTo(v,T),I.bezierCurveTo(v+60,T,v+70,T+z,v+130,T+z),I.lineTo(u-150,T+z),I.stroke(),I.fillStyle=F?nt(b.white):nt(b.white,L==null?.85:.35),I.font=`600 20px ${le}`,I.fillText(`${D+1} ${N.toUpperCase()}`,u-140,T+z+1)}):(I.beginPath(),I.moveTo(v,T),I.lineTo(u-40,T),I.stroke());let A=w+(v-w)*_e(R.progress||0,0,1);I.fillStyle=nt(b.white),I.fillRect(A-14,T-9,28,18),I.fillStyle=nt(b.royal),I.fillRect(A+8,T-9,6,18),I.fillStyle=nt(b.white,.7),I.font=`500 18px ${le}`,I.fillText(R.routeNote||"",16,74),p[1].needsUpdate=!0}{let I=x(p[2]);m(I,"STATUS"),[["DOORS","CLOSED"],["PANTOGRAPH","UP"],["POWER",R.notch>0?`P${R.notch}`:"OFF"],["BRAKE",R.brake>0?`B${R.brake}`:"RELEASED"],["SIGNAL",R.signal||"CLEAR"],["NEXT",R.next||"-"]].forEach(([g,w],T)=>{let v=74+T*38;I.fillStyle=nt(b.white,.55),I.font=`500 19px ${le}`,I.fillText(g,18,v);let A=g==="SIGNAL"&&w!=="CLEAR"||g==="POWER"&&R.notch>0;I.fillStyle=A?nt(b.r2):nt(b.white),I.font=`600 21px ${le}`,I.textAlign="right",I.fillText(w,u-18,v),I.textAlign="left",I.fillStyle=nt(b.white,.1),I.fillRect(18,v+16,u-36,1)}),p[2].needsUpdate=!0}}let C={speed:0,limit:0,notch:0,brake:5,pick:null,options:[],progress:0,routeTitle:"ROUTE",routeNote:"",signal:"CLEAR",next:""},P=0,E=0;return{scene:i,root:t,state:C,hit(R,I,L){let w=((N,D)=>hr(Jn(n.x,s.x,D)*N,Jn(n.y,s.y,D),Jn(n.z,s.z,D)))(R,I),T=new Jt,v=[];for(let N=0;N<7;N++){let D=N*.9+R*7,z=.018+N%3*.008;v.push(w.x,w.y,w.z+.002,w.x+Math.cos(D)*z,w.y+Math.sin(D)*z,w.z+.002-Math.sin(D)*z*.5)}T.seg(v,.9);let A=T.build(!1);A.userData.t0=L,M.add(A)},clearHits(){for(;M.children.length;)M.remove(M.children[0])},update(R){P=Jn(P,-.55+C.notch*.2,.12),E=Jn(E,-.5+C.brake*.17,.12),c.rotation.x=P,h.rotation.x=E,f[0].rotation.z=1.1-C.brake*.32,f[1].rotation.z=-.4+Math.sin(R*.3)*.03;for(let I of M.children){let L=R-I.userData.t0;I.children.forEach(g=>{g.material.opacity=_e(1-(L-1.4)/.8,0,1)*.9}),L>2.4&&(I.visible=!1)}(R-_>.1||R<_||y<3)&&(_=R,y++,S(C))}}}var vi=(i,t,e)=>new Y(i,t,e);var L_=new re(b.bg),Od=new re(b.white);function D_(i){let t=new he;return t.setAttribute("position",new ae(i,3)),t}function Ye(i,t,e,{op:n=.3,ringOps:s=null,verts:r=[],vop:o=.7,capA:a=!1,capB:l=!0}={}){let c=[],h=t[0].length;for(let u=0;u<t.length-1;u++){let d=t[u],p=t[u+1];for(let M=0;M<h;M++){let x=(M+1)%h;c.push(...d[M],...d[x],...p[M],...d[x],...p[x],...p[M])}}let f=u=>{let d=[0,0,0];for(let p of u)d[0]+=p[0]/h,d[1]+=p[1]/h,d[2]+=p[2]/h;for(let p=0;p<h;p++)c.push(...d,...u[p],...u[(p+1)%h])};a&&f(t[0]),l&&f(t[t.length-1]),e!=null&&i.fill(D_(c),e),t.forEach((u,d)=>{let p=s?s[d]:n;p>0&&i.poly(u,p,!0)});for(let u of r)i.poly(t.map(d=>d[u]),o)}var fe=(i,t,e,n,s,r,o="x")=>{let a=[];for(let l=0;l<r;l++){let c=l/r*Math.PI*2,h=Math.cos(c)*n,f=Math.sin(c)*s;a.push(o==="x"?[i,t+f,e+h]:o==="y"?[i+h,t,e+f]:[i+h,t+f,e])}return a};function Fh(i,t,e,n,s,r,o=.8){let a=new qe(t.map(([c,h])=>new Ct(c,h))),l=new Un(a,{depth:s,bevelEnabled:!1});e==="xz"?(l.rotateX(Math.PI/2),l.translate(0,n+s/2,0)):l.translate(0,0,n-s/2),i.solid(l,r,o,30)}function Fd(i,t,e=4e3){let n=Se(4,256,(r,o,a)=>{let l=r.createLinearGradient(0,0,0,a);l.addColorStop(0,nt(i)),l.addColorStop(.5,nt(t)),l.addColorStop(1,nt(t)),r.fillStyle=l,r.fillRect(0,0,o,a)},{aniso:1}),s=new Vt(new fn(e,32,16),new jt({map:n,side:Je,fog:!1,depthWrite:!1}));return s.renderOrder=-10,s}var Ud=null,Bh=()=>Ud||(Ud=Se(64,64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(244,246,255,.85)"),e.addColorStop(1,"rgba(244,246,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)},{aniso:1}));function Cn(i,t,e=1,n=!0){let s=new he;s.setAttribute("position",new $e(new Float32Array(i*3),3));let r=new Ks({color:b.white,map:Bh(),size:t,transparent:!0,opacity:e,depthWrite:!1,blending:n?es:ts}),o=new Hr(s,r);return o.frustumCulled=!1,o}var ss=class{constructor(t,e=L_,n=!0){this.max=t,this.bg=new re(e),this.n=0;let s=new he;s.setAttribute("position",new $e(new Float32Array(t*6),3)),s.setAttribute("color",new $e(new Float32Array(t*6),3)),this.obj=new Ii(s,new Rn({vertexColors:!0,fog:n})),this.obj.frustumCulled=!1,this.p=s.attributes.position.array,this.c=s.attributes.color.array,this.tmp=new re}begin(){this.n=0}add(t,e,n,s,r,o,a,l){if(this.n>=this.max)return;let c=this.n*6;this.n++,this.p[c]=t,this.p[c+1]=e,this.p[c+2]=n,this.p[c+3]=r,this.p[c+4]=o,this.p[c+5]=a,this.tmp.copy(this.bg).lerp(Od,_e(s,0,1)),this.c[c]=this.tmp.r,this.c[c+1]=this.tmp.g,this.c[c+2]=this.tmp.b,this.tmp.copy(this.bg).lerp(Od,_e(l,0,1)),this.c[c+3]=this.tmp.r,this.c[c+4]=this.tmp.g,this.c[c+5]=this.tmp.b}end(){let t=this.obj.geometry;t.setDrawRange(0,this.n*2),t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0}};function Bd(i,t,e){let n=new gn;return n.background=new re(i),e&&(n.fog=new ei(i,t,e)),n}function zd(){let i=new Jt,t=new Qt,n=[[7.6,.02,.02,.1],[7,.22,.24,.12],[6,.42,.46,.1],[4.8,.58,.62,.12],[3.4,.84,.7,.1],[1.6,.98,.74,.05],[-1,1,.76,.02],[-3.8,.92,.72,.05],[-6.2,.7,.62,.05],[-7.4,.56,.52,.05]].map(([r,o,a,l])=>fe(r,l,0,o,a,16));Ye(i,n,b.n4,{op:0,ringOps:n.map((r,o)=>o===0||o===n.length-1?.8:o%3===0?.25:0),verts:[0,4,8,12],vop:.85,capB:!1});let s=[[5.4,.02,.02],[4.9,.32,.26],[3.9,.38,.36],[2.8,.3,.3],[2.2,.05,.06]].map(([r,o,a])=>{let l=[];for(let c=0;c<=10;c++){let h=c/10*Math.PI;l.push([r,.56+Math.sin(h)*a,Math.cos(h)*o])}return l});Ye(i,s.map(r=>r.slice(0,10)),b.black,{op:0,ringOps:[0,.6,.6,.6,0],verts:[5],vop:.8});for(let r of[-1,1])i.box(2.4,.66,.42,2.4,-.04,r*.98,b.n3,.8),i.box(.06,.6,.38,3.62,-.04,r*.98,b.black,.9);for(let r of[-1,1]){Fh(i,[[1,.8*r],[-4.6,4.25*r],[-5.7,4.25*r],[-6.1,.8*r]].map(([a,l])=>[a,l]),"xz",-.18,.12,b.n3),i.seg([-5.1,-.06,.8*r,-5.6,-.06,4.2*r],.35),Fh(i,[[3.5,.86*r],[2.2,2.45*r],[1.6,2.45*r],[1.9,.86*r]],"xz",.12,.07,b.n4);let o=[-1.4,-1.6,-4.2,-4.4].map((a,l)=>fe(a,-.12,4.38*r,l===0?.01:.09,l===0?.01:.09,8));Ye(i,o,b.n2,{op:.5,ringOps:[0,.5,.5,.5]}),i.box(1.6,.12,.08,-2.6,-.34,2.4*r,b.n2,.6)}return Fh(i,[[-3.4,.7],[-7.2,.7],[-7.5,3.55],[-6.5,3.55]],"xy",0,.12,b.n4),i.seg([-6.2,.8,0,-6.9,3.4,0],.4),Ye(i,[fe(-7.4,.05,0,.5,.48,16),fe(-8,.05,0,.44,.42,16)],b.black,{op:.8,capB:!1}),t.add(i.build(!1)),t}function Hd(){let i=new Qt,t=new Jt,e=(r,o,a,l=b.n4,c=.75)=>{let h=vi(...r),f=vi(...o),u=h.distanceTo(f),d=new Re(a,a*.9,u,10);d.translate(0,u/2,0);let p=new tn().setFromUnitVectors(vi(0,1,0),f.clone().sub(h).normalize());d.applyQuaternion(p),d.translate(h.x,h.y,h.z),t.solid(d,l,c,40)};for(let r of[-1,1]){let o=r*.13;t.box(.09,.02,1.62,o,.01,.1,b.n2,.85),t.poly([[o-.045,.02,.91],[o-.045,.06,1],[o-.045,.12,1.05]],.85),t.poly([[o+.045,.02,.91],[o+.045,.06,1],[o+.045,.12,1.05]],.85),t.box(.13,.22,.3,o,.13,0,b.black,.8),e([o,.22,.02],[o*.9,.56,.2],.065),e([o*.9,.56,.2],[o*.8,.86,-.06],.08),e([r*.22,1.28,.08],[r*.3,1.02,.3],.05),e([r*.3,1.02,.3],[r*.3,1.04,.52],.045),t.box(.08,.1,.1,r*.3,1.04,.56,b.black,.8),e([r*.32,1.1,.56],[r*.5,.06,-.4],.01,b.white,.9),t.poly(fe(r*.48,.16,-.32,.05,.05,10,"y"),.8,!0)}let n=[[.86,.2,.15,-.06],[1.1,.22,.14,.02],[1.32,.24,.13,.08],[1.38,.16,.1,.1]].map(([r,o,a,l])=>fe(0,r,l,o,a,14,"y"));Ye(t,n,b.royal,{op:0,ringOps:[.6,0,.5,0],verts:[0,7],vop:.5});let s=[];for(let r=0;r<=6;r++){let o=-Math.PI/2+r/6*Math.PI,a=Math.cos(o)*.12+.005;s.push(fe(0,1.55+Math.sin(o)*.13,.14,a,a,16,"y"))}return Ye(t,s,b.n4,{op:0,ringOps:s.map((r,o)=>o===3?.6:0)}),t.box(.2,.06,.06,0,1.56,.25,b.black,.9),t.box(.24,.02,.02,0,1.56,.22,b.r2,.7),i.add(t.build(!0)),i}function Gd(){let i=new Qt;i.rotation.y=Math.PI;let t=new Qt;i.add(t);let e=p=>p.rotateZ(Math.PI/2);{let p=new Jt,M=(x,m,_,y)=>[[x,_,-m*.3],[x,_,m*.3],[x,(_+y)/2,m/2],[x,y,m*.22],[x,y,-m*.22],[x,(_+y)/2,-m/2]];Ye(p,[M(-6.6,2.4,4.6,5.4),M(-4,4.6,4,6.5),M(0,5.2,3.9,7),M(3.6,4.6,4,6.6),M(6.2,2.8,4.3,5.6),M(7.1,1.4,4.6,5.1)],b.n3,{op:0,ringOps:[.85,.4,.55,.4,.6,.9],verts:[0,1,2,3,4,5],vop:.85,capA:!0,capB:!0});for(let x of[-3,-1.2,.6,2.4]){let m=M(x,5.15,3.95,6.98);p.poly([m[2],m[3],m[4],m[5]],.45)}p.box(3.2,.08,1.6,.4,7.02,0,b.royal,.85),p.solid(new fn(.85,18,12).scale(1.2,.75,1).translate(6.4,4.05,0),b.n2,.85,40);for(let x of[-.38,.38])p.solid(e(new Re(.1,.12,2.2,10)).translate(7.8,3.95,x),b.n2,.85);p.box(.06,.32,1.1,7.13,4.95,0,b.royal,.9),p.seg([-2.6,6.8,0,-2.9,8.6,0,-2.9,8.6,0,-2.3,8.9,0],.8),p.solid(new fn(.16,10,8).translate(-2.3,8.9,0),b.royal,.9);for(let x of[-1,1])for(let m of[4.2,.2,-3.8])p.solid(new Re(.5,.6,.7,12).translate(m,4.05,x*2),b.n2,.8);t.add(p.build(!0))}let n=2.8,s=3.1,r=[[4.2,1],[.2,1],[-3.8,1],[4.2,-1],[.2,-1],[-3.8,-1]],o=()=>{let p=new Jt;p.solid(new fn(.34,12,10),b.n2,.85,40);let M=new Qt;return M.add(p.build(!0)),i.add(M),M},a=r.map(([p,M])=>{let x=new Qt,m=new Qt,_=new Jt,y=new Jt;_.box(n,.42,.5,n/2,0,0,b.n3,.85),_.box(n*.55,.2,.62,n*.45,.25,0,b.n4,.7),x.add(_.build(!0)),y.box(s,.3,.36,s/2,0,0,b.n3,.85),y.seg([.2,.22,0,s-.4,.22,0],.5),m.add(y.build(!0));let S=new Qt,C=new Jt;for(let P of[-.55,0,.55])C.box(.95,.14,.18,.4*Math.cos(P),.07,.4*Math.sin(P),b.n2,.85,-P);return C.box(.4,.22,.4,-.15,.14,0,b.n3,.85),S.add(C.build(!0)),i.add(S),i.add(x,m),{up:x,lo:m,ft:S,kneeJ:o(),hip:vi(p,4,M*2),side:M,group:0}});a[0].group=0,a[2].group=0,a[4].group=0,a[1].group=1,a[3].group=1,a[5].group=1;let l=1.9,c=1.8,h=l*c/2,f=vi(0,0,0),u=vi(0,0,0);function d(p,M){t.position.set(0,M,0);for(let x of a){let m=(p/c+x.group*.5)%1,_=x.hip.clone();_.y+=M;let y=x.hip.x-.4,S=x.side*4.4,C,P;if(m<.5){let v=m/.5;C=y-h/2+h*v,P=Math.sin(v*Math.PI)*.9}else{let v=(m-.5)/.5;C=y+h/2-h*v,P=0}let E=vi(C,P+.2,S);u.subVectors(E,_);let R=Math.hypot(u.x,u.z),I=vi(u.x/R,0,u.z/R),L=Math.min(u.length(),n+s-.01),g=Math.acos(_e((n*n+L*L-s*s)/(2*n*L),-1,1)),w=Math.atan2(u.y,R)+g,T=_.clone().addScaledVector(I,Math.cos(w)*n);T.y+=Math.sin(w)*n,T.x+=.9,x.up.position.copy(_),x.up.quaternion.setFromUnitVectors(vi(1,0,0),f.subVectors(T,_).normalize()),x.up.scale.x=T.distanceTo(_)/n,x.lo.position.copy(T),x.lo.quaternion.setFromUnitVectors(vi(1,0,0),f.subVectors(E,T).normalize()),x.lo.scale.x=E.distanceTo(T)/s,x.kneeJ.position.copy(T),x.ft.position.set(E.x,E.y-.2,E.z)}}return{rig:i,body:t,legs:a,step:d,L1:n,SPEED:l,T:c}}var zt=(i,t,e)=>new Y(i,t,e),pe=(i,t,e)=>{let n=_e((e-i)/(t-i),0,1);return n*n*(3-2*n)},on=(i,t,e)=>i+(t-i)*e,rs=3.5,kd=.3,kl=.7175;function Si(i){let t=[0];for(let s=1;s<i.length;s++){let[r,o]=i[s-1],[a,l]=i[s];t.push(t[s-1]+(o+l)/2*(a-r))}let e=i[i.length-1][0],n=s=>{let r=1;for(;r<i.length-1&&s>i[r][0];)r++;return r};return{T:e,v(s){if(s<=i[0][0])return i[0][1];if(s>=e)return i[i.length-1][1];let r=n(s),[o,a]=i[r-1],[l,c]=i[r];return on(a,c,(s-o)/(l-o))},s(s){if(s<=i[0][0])return i[0][1]*(s-i[0][0]);if(s>=e)return t[t.length-1]+i[i.length-1][1]*(s-e);let r=n(s),[o,a]=i[r-1],[l,c]=i[r],h=s-o,f=(c-a)/(l-o);return t[r-1]+a*h+.5*f*h*h}}}function os(i,t,e,{x:n=a=>0,masts:s=!0,step:r=2,slabColor:o=b.n2}={}){let a=[],l=[],c=[],h=[],f=[];for(let m=t;m<=e+1e-6;m+=r){let _=n(m),y=n(m+.5)-n(m-.5),S=1/Math.hypot(1,y),C=y*S;a.push([_-1.7*S,.14,-m-1.7*C]),l.push([_+1.7*S,.14,-m+1.7*C]),c.push([_-kl*S,kd,-m-kl*C]),h.push([_+kl*S,kd,-m+kl*C])}let u=[];for(let m=0;m<a.length-1;m++)u.push(...a[m],...l[m],...a[m+1],...l[m],...l[m+1],...a[m+1]);let d=new he;d.setAttribute("position",new ae(u,3)),i.fill(d,o),i.poly(a,.35),i.poly(l,.35),i.poly(c,.95),i.poly(h,.95),i.poly(c.map(([m,_,y])=>[m,_-.08,y]),.25),i.poly(h.map(([m,_,y])=>[m,_-.08,y]),.25);for(let m=t;m<=e;m+=.65){let _=n(m);f.push(_-1,.16,-m,_-.45,.16,-m,_+.45,.16,-m,_+1,.16,-m)}for(let m=t;m<=e;m+=5){let _=n(m);f.push(_-1.7,.145,-m,_+1.7,.145,-m)}if(i.seg(f,.2),!s)return;let p=[],M=[],x=[];for(let m=Math.ceil(t/50)*50,_=0;m<=e;m+=50,_++){let y=n(m);for(let S of[-1,1])i.box(.3,7.4,.3,y+S*3.6,3.7,-m,b.n3,.7),i.seg([y+S*3.6,6.9,-m,y,6.6,-m,y+S*3.6,5.9,-m,y+S*.25,5.45,-m],.55);p.push([y+(_%2?.22:-.22),5.4,-m]),M.push([y,6.6,-m])}i.poly(p,.55),i.poly(M,.4);for(let m=0;m<p.length-1;m++)for(let _=1;_<6;_++){let y=_/6,S=p[m],C=p[m+1],P=Math.sin(y*Math.PI)*.5;x.push(on(S[0],C[0],y),5.4,on(S[2],C[2],y),on(M[m][0],M[m+1][0],y),6.6-P,on(S[2],C[2],y))}i.seg(x,.25)}function ai(i,t,e,{x:n=0,hill:s=b.n2,wall:r=34}={}){let l=t-e*.05,c=new qe;c.moveTo(-r,0),c.lineTo(-4.6,0),c.lineTo(-4.6,2.2);for(let M=24;M>=0;M--){let x=M/24*Math.PI;c.lineTo(Math.cos(x)*4.6,2.2+Math.sin(x)*4.6)}c.lineTo(4.6,0),c.lineTo(r,0),c.lineTo(r*.8,14),c.lineTo(-r*.8,14),c.lineTo(-r,0);let h=new qn(c,20);h.translate(n,0,t),i.fill(h,b.n3);let f=[];for(let M=0;M<=24;M++){let x=M/24*Math.PI;f.push([n+Math.cos(x)*4.6,2.2+Math.sin(x)*4.6,l])}i.poly([[n+4.6,0,l],...f,[n-4.6,0,l]],.9);for(let M=0;M<=12;M++){let x=M/12*Math.PI;i.seg([n+Math.cos(x)*4.6,2.2+Math.sin(x)*4.6,l,n+Math.cos(x)*(4.6+1.1),2.2+Math.sin(x)*(4.6+1.1),l],.5)}i.poly([[n-r,0,l],[n-r*.8,14,l],[n+r*.8,14,l],[n+r,0,l]],.5);let u=new Re(4.6,4.6,60,24,1,!0,-Math.PI/2,Math.PI);u.rotateX(Math.PI/2),u.rotateZ(Math.PI/2),u.rotateZ(Math.PI),u.translate(n,2.2,t+e*30),i.fill(u,b.black);let d=new te(60,2.2);d.rotateY(Math.PI/2);for(let M of[-1,1]){let x=d.clone();x.translate(n+M*4.6,2.2/2,t+e*30),i.fill(x,b.black)}let p=new te(2*4.6,2*4.6+2.2);p.translate(n,(2*4.6+2.2)/2,t+e*60),i.fill(p,b.black);for(let M=0;M<9;M++){let x=70-M*7.5,m=M*3.2+2,_=[];for(let y=0;y<=40;y++){let S=y/40*Math.PI*2;_.push([n+Math.cos(S)*x*1.3,m,t+e*(x*.9+6)+Math.sin(S)*x*.9])}i.poly(_,.2)}i.solid(new mi(70,30,28,1,!0).scale(1.3,1,.9).translate(n,15,t+e*70),s,0)}function fr(i,t,e,n,s,r,o=10){let a=Bd(i,t,e);a.add(Fd(n,s,4e3));let l=Ol(o,6e3/(o*5),6e3/(o*5),r),c=new Vt(new te(6e3,6e3),new jt({map:l}));return c.rotation.x=-Math.PI/2,c.position.set(0,-.02,-1500),a.add(c),a}function kn(i,t=1){let e=new ps(new Yi({map:Bh(),color:b.white,transparent:!0,opacity:t,depthWrite:!1,blending:es,fog:!1}));return e.scale.set(i,i,1),e}function N_(){let i=new gn;i.background=new re(b.black),i.fog=new ei(b.black,30,260);let t=new Jt,e=900,n=4.6,s=2.2;os(t,-20,e,{masts:!1,slabColor:b.navy});let r=[];for(let c=0;c<=e;c+=5){let h=[];for(let f=0;f<=16;f++){let u=f/16*Math.PI;h.push([Math.cos(u)*n,s+Math.sin(u)*n,-c])}t.poly([[n,0,-c],...h,[-n,0,-c]],c%25?.07:.22)}for(let c of[-1,1])t.poly([[c*n,1,20],[c*n,1,-e]],.3),t.poly([[c*(n-.05),3.4,20],[c*(n-.05),3.4,-e]],.18),o(c);function o(c){t.box(.8,.5,e+20,c*(n-.6),.25,-e/2+10,b.n2,.25)}let a=Cn(Math.ceil(e/25)*2,1.4,.95,!0);{let c=a.geometry.attributes.position.array,h=0;for(let f=0;f<=e;f+=25)for(let u of[-1,1])c[h++]=u*(n-.3),c[h++]=3.9,c[h++]=-f}i.add(t.build(!0),a);let l=Si([[0,72],[4,72]]);return{scene:i,p:l,L:e,x:()=>0,look:()=>[0,0],update(){},dark:!0}}function O_(){let i=fr(726856,120,900,330534,1715320,b.navy),t=150,e=200,n=15,s=t+e,r=new Jt,o=[0],a=-1,l=(I,L)=>L===1?0:L===2?I?n:-n:(I-1)*n,c=(I,L,g)=>I<=t||L<0?0:l(L,g)*(1-Math.cos(Math.PI*_e((I-t)/(e-40),0,1)))/2;os(r,-40,t,{});let h=[0,1,2].map(()=>new Jt);[0,1,2].forEach(I=>os(h[I],t,s+30,{x:L=>c(L,I,3),masts:I===1})),ai(r,0,1,{wall:40});{let I=-s,L=4.6,g=2.2,w=new qe;w.moveTo(-120,0),w.lineTo(120,0),w.lineTo(110,34),w.lineTo(-110,34),w.lineTo(-120,0);for(let v of[0,1,2]){let A=l(v,3),N=new gi;N.moveTo(A+L,0),N.lineTo(A+L,g);for(let O=0;O<=24;O++){let W=O/24*Math.PI;N.lineTo(A+Math.cos(W)*L,g+Math.sin(W)*L)}N.lineTo(A-L,0),N.lineTo(A+L,0),w.holes.push(N);let D=[];for(let O=0;O<=24;O++){let W=O/24*Math.PI;D.push([A+Math.cos(W)*L,g+Math.sin(W)*L,I+.05])}r.poly([[A+L,0,I+.05],...D,[A-L,0,I+.05]],.9);let z=new Re(L,L,50,24,1,!0,-Math.PI/2,Math.PI);z.rotateX(Math.PI/2),z.rotateZ(Math.PI/2),z.rotateZ(Math.PI),z.translate(A,g,I-25),r.fill(z,b.black);let F=new te(50,g);F.rotateY(Math.PI/2);for(let O of[-1,1]){let W=F.clone();W.translate(A+O*L,g/2,I-25),r.fill(W,b.black)}let H=new te(2*L,2*L+g);H.translate(A,(2*L+g)/2,I-50),r.fill(H,b.black)}let T=new qn(w,24);T.translate(0,0,I),r.fill(T,b.n3),r.poly([[-120,0,I+.05],[-110,34,I+.05],[110,34,I+.05],[120,0,I+.05]],.5);for(let v=6;v<34;v+=6)r.seg([-118+v*.3,v,I+.06,118-v*.3,v,I+.06],.12);for(let v=0;v<7;v++){let A=[];for(let N=0;N<=40;N++){let D=N/40*Math.PI;A.push([Math.cos(D)*(130-v*14),34+Math.sin(D)*(14+v*4)*.5+v*3,I-20-v*12])}r.poly(A,.2)}r.solid(new mi(150,70,32,1,!0).scale(1,1,.5).translate(0,35,I-70),b.n2,0)}let f=t-40;r.box(.12,2.2,.12,2.6,1.1,-(f-3),b.n3,.8);let u=-(t-12);r.box(.4,7.6,.4,-5.2,3.8,u,b.n3,.85),r.box(.4,7.6,.4,5.2,3.8,u,b.n3,.85),r.box(11,.5,.5,0,7.5,u,b.n3,.85),r.box(.08,.6,.08,-3.4,6.95,u,b.n2,.6),r.box(.08,.6,.08,3.4,6.95,u,b.n2,.6);for(let I of[-1,1]){r.poly([[I*9,0,30],[I*9,0,-t+20],[I*48,0,-s+20]],.25);for(let L=0;L<26;L++){let g=20-L*13-lt(L*3+I)*8,w=I*(16+lt(L+I*7)*30)+(g<-t?I*20:0);if(g<-s+30)continue;let T=6+lt(L*5)*7;r.solid(new mi(T*.35,T,7).translate(w,T/2+1,g),b.n3,.45),r.seg([w,0,g,w,1,g],.4)}}let d=h.map(I=>I.build(!0));i.add(r.build(!0),...d);let p=Se(1024,256,()=>{}),M=new Vt(new te(6.4,1.6),new jt({map:p,transparent:!0,toneMapped:!1,fog:!1}));M.position.set(0,6.3,u+.3),i.add(M);let x=[-3.4,3.4].map(I=>{let L=new Qt,g=new Jt;g.box(.8,.9,.3,0,0,0,b.black,.8),L.add(g.build(!1)),L.position.set(I,6.2,u+.2);let w=new Vt(new pi(.26,24),new jt({color:b.n3,toneMapped:!1,fog:!1}));w.position.z=.16,L.add(w);let T=new zr(new he().setFromPoints(Array.from({length:24},(A,N)=>zt(Math.cos(N/24*Math.PI*2)*.27,Math.sin(N/24*Math.PI*2)*.27,.17))),new Rn({color:b.white,fog:!1}));L.add(T);let v=kn(2.4,0);return v.position.z=.3,L.add(v),i.add(L),{lamp:w,halo:v}}),m=[0,1,2].map(I=>{let L=Se(1024,256,()=>{}),g=new Vt(new te(12,3),new jt({map:L,transparent:!0,toneMapped:!1,fog:!1}));return g.position.set(l(I,3),13,-s+.2),i.add(g),{t:L,m:g}}),_=[];function y(){m.forEach(({t:T,m:v},A)=>{let N=o.indexOf(A);if(v.visible=N>=0,N<0)return;let D=T.userData.ctx,z=1024,F=256,H=a===N;D.clearRect(0,0,z,F),D.fillStyle=H?nt(b.royal):nt(b.bg,.92),D.fillRect(6,6,z-12,F-12),D.strokeStyle=nt(b.white),D.lineWidth=6,D.strokeRect(6,6,z-12,F-12),D.fillStyle=nt(b.white),D.font=`700 120px ${le}`,D.textBaseline="middle",D.fillText(String(N+1),50,F/2+6),D.fillRect(150,40,4,F-80),D.font=`600 92px ${le}`,D.fillText(_[N].toUpperCase(),190,F/2+6),T.needsUpdate=!0});let I=p.userData.ctx,L=1024,g=256;I.clearRect(0,0,L,g),I.fillStyle=nt(b.black),I.fillRect(0,0,L,g),I.strokeStyle=nt(b.white,.7),I.lineWidth=6,I.strokeRect(3,3,L-6,g-6);let w=o.length;o.forEach((T,v)=>{let A=L/2+l(T,3)/n*300,N=a===v;I.strokeStyle=N?nt(b.r2):nt(b.white,a<0?.55:.15),I.lineWidth=N?22:12,I.lineCap="round";let D=l(T,3)/n;I.beginPath(),I.moveTo(L/2,g-40),I.quadraticCurveTo(L/2,g/2,A,70),I.stroke(),I.beginPath(),I.moveTo(A-30-D*10,100),I.lineTo(A,58),I.lineTo(A+30-D*10,100),I.stroke(),I.fillStyle=N?nt(b.white):nt(b.white,.6),I.font=`700 44px ${le}`,I.fillText(String(v+1),A+(D<0?-80:40)+0,120)}),p.needsUpdate=!0}let S=[[0,34],[1,34],[7.6,0]],C=7.6,P=Si(S),E={scene:i,L:s,hold:{at:C,kind:"pick"},get p(){return P},configure(I){_=I.slice();let L=_.length;o=L===1?[1]:L===2?[0,2]:[0,1,2],a=-1,P=Si([[0,34],[1,34],[C,0],[C+.01,0],[C+8.4,50]]),d.forEach((g,w)=>{g.visible=o.includes(w)}),y(),E.dist=P.s(C+8.4),E.dist},choose(I){a=I,y()},x(I){return a<0?0:c(I,o[a],3)},look(I,L){return[-(a<0?0:l(o[a],3))*.55*pe(C,C+3,I)*(1-pe(C+6,C+8,I)),1.5*pe(2,C,I)*(1-pe(C,C+3,I))]},update(I,L,g){let w=a<0;x.forEach(({lamp:T,halo:v})=>{T.material.color.set(w?b.n3:b.r2),v.material.opacity=w?0:.85+Math.sin(g*8)*.05}),w&&m.forEach(({m:T})=>{T.scale.setScalar(1+Math.sin(g*3)*.015)})},stopS:()=>P.s(C)};function R(){}return E}var Gh={tunnel:N_,junction:O_};function Es(i,t,e,n,s=.8){let r=t.map(c=>zt(...c)),o=r.map(c=>c.clone().add(zt(0,-e,0))),a=r.length,l=[];for(let c=1;c<a-1;c++)l.push(r[0],r[c],r[c+1],o[0],o[c+1],o[c]);for(let c=0;c<a;c++){let h=(c+1)%a;l.push(r[c],o[c],r[h],r[h],o[c],o[h])}i.solid(new he().setFromPoints(l),n,s,20)}function Wd(i,t,e,n,s=.8){let r=t.map(([c,h])=>zt(e/2,h,c)),o=t.map(([c,h])=>zt(-e/2,h,c)),a=r.length,l=[];for(let c=1;c<a-1;c++)l.push(r[0],r[c],r[c+1],o[0],o[c+1],o[c]);for(let c=0;c<a;c++){let h=(c+1)%a;l.push(r[c],o[c],r[h],r[h],o[c],o[h])}i.solid(new he().setFromPoints(l),n,s,20)}function U_(){let i=new Qt,t=new Qt;i.add(t);let e=new Jt,n=4.15,r=[[0,.04,-.35],[.5,.7,-.25],[1.4,1.3,-.12],[2.8,1.72,0],[4.6,1.88,0],[20,1.88,0],[36.5,1.88,0],[40,1.62,.25],[43.5,1.05,.75],[46.6,.32,1.25]].map(([f,u,d])=>fe(0,n+d,f-23.5,u,u*1.04,20,"z"));Ye(e,r,b.n3,{op:0,ringOps:r.map((f,u)=>u===0?0:u===2||u===4||u===7?.35:u===r.length-1?.8:0),verts:[0,5,10,15],vop:.75,capB:!0});for(let f of[-1,1]){e.box(.03,.28,31,f*1.9,n-.05,20.5-23.5,b.royal,0);let u=[];for(let d=5.6;d<37;d+=.53)Math.abs(d-9.5)<.6||Math.abs(d-27)<.6||u.push(f*1.885,n+.42,d-23.5,f*1.885,n+.66,d-23.5);e.seg(u,.55);for(let d of[3.6,9.5,27,38.5])e.poly([[f*1.89,n-.4,d-23.5-.45],[f*1.89,n+1.05,d-23.5-.45],[f*1.89,n+1.05,d-23.5+.45],[f*1.89,n-.4,d-23.5+.45]],.35,!0);for(let d=0;d<3;d++){let p=1.75+d*.42-23.5,M=f*(.55+d*.36);Es(e,[[M,n+1.08-d*.05,p],[M+f*.33,n+1-d*.07,p+.35],[M+f*.33,n+.72-d*.07,p+.42],[M,n+.76-d*.05,p+.06]],.02,b.black,.6)}}for(let f of[-1,1]){let u=n-1.35,d=n-1.35+19*.1;Es(e,[[f*1.6,u,15.8-23.5],[f*19,d,25.6-23.5],[f*19,d,27.4-23.5],[f*7,u+.5,24-23.5],[f*1.6,u,25.4-23.5]],.32,b.n4,.85);for(let _ of[.3,.55,.78]){let y=f*on(3,18,_),S=on(24.6,27,_)-23.5,C=on(u,d,_)-.32;e.box(.22,.3,1.8,y,C-.1,S,b.n3,.6)}e.seg([f*7,u+.5+.01,24-23.5,f*18.6,d+.01,27.2-23.5],.4);let p=f*6,M=n-2.5,x=[[11.6,1.16],[12.2,1.2],[14.6,1.18],[16.6,.92],[17.4,.62]].map(([_,y])=>fe(p,M,_-23.5,y,y,20,"z"));Ye(e,x,b.n2,{op:0,ringOps:[.9,.4,0,.4,.8],verts:[0,5,10,15],vop:.5,capB:!0}),e.solid(new pi(1.05,20).translate(p,M,11.62-23.5),b.black,0),e.solid(new mi(.32,.7,12).rotateX(-Math.PI/2).translate(p,M,11.9-23.5),b.n4,.5),Es(e,[[p-.15,M+1.6,13.5-23.5],[p-.15,M+1.6,17.6-23.5],[p-.15,M+.9,16.8-23.5],[p-.15,M+.9,13.2-23.5]].map(([_,y,S])=>[_,y,S]),.01,b.n3,.5);let m=n+.9;Es(e,[[f*.8,m,39.4-23.5],[f*7.5,m+.5,44.6-23.5],[f*7.5,m+.5,45.9-23.5],[f*.8,m,44.8-23.5]],.2,b.n4,.85)}Wd(e,[[36.5-23.5,n+1.7],[44.8-23.5,n+13.4],[46.9-23.5,n+13.4],[46.7-23.5,n+1.7]],.3,b.n4,.85),e.seg([0,n+4,43.2-23.5+.02,0,n+12.8,46.2-23.5],.35),t.add(e.build(!0));let o=[],a=(f,u,d,p,M)=>{for(let x of[-1,1])f.solid(new Re(p,p,M,16).rotateZ(Math.PI/2).translate(u+x*(M/2+.06),p,d),b.black,.8,40)};for(let f of[-1,1]){let u=new Qt;u.position.set(f*3.6,n-1.4,23.2-23.5);let d=new Jt;d.box(.26,n-1.4-.9,.26,0,-(n-1.4-.9)/2,0,b.n2,.8);let p=new Jt;p.box(.2,.2,2,0,.6,0,b.n2,.7),a(p,0,-.62,.56,.42),a(p,0,.62,.56,.42);let M=p.build(!0);M.position.y=-(n-1.4),u.add(d.build(!0),M),t.add(u),o.push({g:u,s:f,main:!0})}{let f=new Qt;f.position.set(0,n-1.7,3.4-23.5);let u=new Jt,d=new Jt;u.box(.2,n-1.7-.42,.2,0,-(n-1.7-.42)/2,0,b.n2,.8),a(d,0,0,.42,.3);let p=d.build(!0);p.position.y=-(n-1.7),f.add(u.build(!0),p),t.add(f),o.push({g:f,s:0,main:!1})}let l=[-1,1].map(f=>{let u=kn(5,.9);return u.position.set(f*2.6,n-1.3,16.5-23.5),t.add(u),u}),c=[-1,1].map(f=>{let u=kn(3.5,0);return u.position.set(f*19.1,n-1.35+1.9,26.6-23.5),t.add(u),u}),h=kn(2.6,0);return h.position.set(0,n+2,20-23.5),t.add(h),{g:i,body:t,CY:n,pose(f,u){for(let p of o)p.g.rotation[p.main?"z":"x"]=p.main?-p.s*u*1.5:u*1.6;let d=f%1.2<.08;c.forEach(p=>{p.material.opacity=d?1:0}),h.material.opacity=(f+.5)%1<.12?.9:.1,l.forEach(p=>{p.material.opacity=.75+Math.sin(f*30)*.05})}}}function Xd(i){return(t,e=zt(0,0,0),n=null)=>{let s=0;for(;s<i.length-2&&t>i[s+1][0];)s++;let r=i[Math.max(0,s-1)],o=i[s],a=i[s+1],l=i[Math.min(i.length-1,s+2)],c=_e((t-o[0])/(a[0]-o[0]),0,1),h=a[0]-o[0],f=a[1].clone().sub(r[1]).multiplyScalar(h/Math.max(.001,a[0]-r[0])),u=l[1].clone().sub(o[1]).multiplyScalar(h/Math.max(.001,l[0]-o[0])),d=c*c,p=d*c,M=2*p-3*d+1,x=p-2*d+c,m=-2*p+3*d,_=p-d;if(e.copy(o[1]).multiplyScalar(M).addScaledVector(f,x).addScaledVector(a[1],m).addScaledVector(u,_),t>i[i.length-1][0]){let y=i.length-1;e.copy(i[y][1]).addScaledVector(i[y][1].clone().sub(i[y-1][1]).divideScalar(i[y][0]-i[y-1][0]),t-i[y][0])}if(n){let y=6*d-6*c,S=3*d-4*c+1,C=-6*d+6*c,P=3*d-2*c;n.copy(o[1]).multiplyScalar(y).addScaledVector(f,S).addScaledVector(a[1],C).addScaledVector(u,P).divideScalar(h)}return e}}var Vd=new Le,Vl=zt(0,0,0),zh=zt(0,0,0),ur=zt(0,0,0);function Hh(i,t,e){ur.copy(t).normalize().negate(),Vl.set(0,1,0).cross(ur).normalize(),zh.copy(ur).cross(Vl),Vl.applyAxisAngle(ur,e),zh.applyAxisAngle(ur,e),Vd.makeBasis(Vl,zh,ur),i.quaternion.setFromRotationMatrix(Vd)}function Fi(i,t){let e=t.x-i.x,n=t.y-i.y,s=t.z-i.z,r=Math.hypot(e,s);return[Math.atan2(-e,-s)*180/Math.PI,Math.atan2(n,r)*180/Math.PI]}function F_(){let i=fr(924501,250,2600,330536,2768790,727630,10),t=new Jt,e=1150;os(t,-40,e+40,{}),ai(t,0,1),ai(t,-e,-1);{let V=[];for(let K=-30;K>-e+20;K-=6)V.push(-11,0,K,-11,2.6,K);t.seg(V,.35),t.poly([[-11,2.6,-30],[-11,2.6,-e+20]],.45),t.poly([[-11,1.3,-30],[-11,1.3,-e+20]],.2)}let n=-52,s=45,r=-40,o=-3200;t.box(s,.06,r-o,n,.03,(r+o)/2,857664,0),t.poly([[n-s/2,.08,r],[n-s/2,.08,o]],.8),t.poly([[n+s/2,.08,r],[n+s/2,.08,o]],.8);{let V=[];for(let K=r-90;K>o;K-=50)V.push(n,.08,K,n,.08,K-30);t.seg(V,.75);for(let K=0;K<12;K++){let xt=n-s/2+3+K*3.6+(K>=6?3:0);t.box(1.8,.02,30,xt,.08,r-22,b.white,0)}for(let K of[r-160,r-310,r-460])for(let xt of[-1,1])for(let pt=0;pt<3;pt++)t.box(1.8,.02,22,n+xt*(6+pt*2.6),.08,K,Ae(.35),0)}{let V=Se(256,512,(xt,pt,ft)=>{xt.clearRect(0,0,pt,ft),xt.fillStyle=nt(b.white,.85),xt.font=`700 250px ${le}`,xt.textAlign="center",xt.save(),xt.translate(pt/2,ft/2),xt.rotate(Math.PI),xt.fillText("27",0,90),xt.restore()}),K=new Vt(new te(14,28),new jt({map:V,transparent:!0,depthWrite:!1}));K.rotation.x=-Math.PI/2,K.position.set(n,.1,r-75),i.add(K)}let a=Cn(2*64+40,1.3,.85,!0);{let V=a.geometry.attributes.position.array,K=0;for(let xt=0;xt<64;xt++)for(let pt of[-1,1])V[K++]=n+pt*(s/2+1),V[K++]=.5,V[K++]=r-xt*60;for(let xt=0;xt<40;xt++)V[K++]=n-s/2+xt%20*2.3,V[K++]=.4,V[K++]=r+(xt<20?1:-2)}i.add(a);let l=-160;t.poly([[l-11,.06,-100],[l-11,.06,-2600]],.4),t.poly([[l+11,.06,-100],[l+11,.06,-2600]],.4);{let V=[];for(let K=-100;K>-2600;K-=16)V.push(l,.07,K,l,.07,K-8);t.seg(V,.4)}for(let V of[-400,-900,-1500])t.poly([[l+11,.06,V],[n-s/2,.06,V-60]],.35);{t.prism([[-310,-300],[-270,-300],[-270,-1100],[-310,-1100]],0,16,b.n3,.7,5.3,.2);let pt=[];for(let ft=0;ft<=16;ft++){let bt=ft/16*Math.PI;pt.push([-290+Math.cos(bt)*22,16+Math.sin(bt)*7,-300])}t.poly(pt,.6);for(let ft=-300;ft>=-1100;ft-=40){let bt=pt.map(([tt,Mt])=>[tt,Mt,ft]);t.poly(bt,.25)}t.poly([[-268,16,-300],[-268,16,-1100]],.6),t.poly([[-312,16,-300],[-312,16,-1100]],.4),t.poly([[-290,23,-300],[-290,23,-1100]],.5);for(let ft=3;ft<15;ft+=2.6)t.poly([[-290+20.05,ft,-300],[-290+20.05,ft,-1100]],.15);for(let ft=0;ft<6;ft++){let bt=-370-ft*120;t.box(26,3,3,-256,6,bt,b.n4,.6),t.box(2,6,2,-246,3,bt,b.n2,.5);let tt=new Jt,Mt=[];for(let[ut,St]of[[0,.1],[2,1.6],[6,1.9],[30,1.9],[36,.4]])Mt.push(fe(0,4,ut-18,St,St,12,"z"));Ye(tt,Mt,b.n3,{op:0,ringOps:[0,.3,0,0,.6],verts:[0,3,6,9],vop:.5});for(let ut of[-1,1])Es(tt,[[ut*1.5,2.8,-6],[ut*16,3.6,2],[ut*16,3.6,3.6],[ut*1.5,2.8,2]],.25,b.n4,.6);Wd(tt,[[12,5.5],[16.5,13],[18,13],[18,5.5]],.25,b.n4,.6);let vt=tt.build(!0);vt.position.set(-220,0,bt-4),vt.rotation.y=Math.PI/2,i.add(vt)}}{Ye(t,[fe(-255,0,-1250,6,6,12,"y"),fe(-255,40,-1250,3.8,3.8,12,"y"),fe(-255,44,-1250,5.5,5.5,12,"y")],b.n3,{op:.4,verts:[0,3,6,9],vop:.5});let xt=[fe(-255,44,-1250,7.2,7.2,12,"y"),fe(-255,47,-1250,8.6,8.6,12,"y"),fe(-255,50,-1250,8,8,12,"y"),fe(-255,51.5,-1250,5,5,12,"y")];Ye(t,xt,b.black,{op:.7,verts:[0,2,4,6,8,10],vop:.6}),t.seg([-255,51.5,-1250,-255,58,-1250],.8)}for(let[V,K]of[[-300,-1500],[-300,-1620],[-300,-1740]]){let xt=[];for(let bt=0;bt<=14;bt++){let tt=bt/14*Math.PI;xt.push([V+Math.cos(tt)*36,Math.sin(tt)*16+6,K])}let pt=new qe;pt.moveTo(-36,0),xt.forEach(([bt,tt])=>pt.lineTo(bt-V,tt)),pt.lineTo(-36,0);let ft=new Un(pt,{depth:80,bevelEnabled:!1});ft.rotateY(Math.PI/2),ft.translate(V+40,0,K),t.solid(ft,b.n3,.4,30)}{let V=n+40,K=-520;t.seg([V,0,K,V,7,K],.7),Ye(t,[fe(V+.2,6.8,K,.5,.5,10,"x"),fe(V+3.2,6.4,K+.3,.32,.32,10,"x")],b.white,{op:.4})}for(let V=0;V<8;V++)t.seg([n-9,2,r+30+V*30,n+9,2,r+30+V*30],.4);for(let V=0;V<160;V++){let K=-1100+lt(V)*1500,xt=-1400-lt(V*3)*1400,pt=9+lt(V*5)*10;t.solid(new mi(pt*.4,pt,6).translate(K,pt/2,xt),b.n3,.25)}for(let V=0;V<14;V++)t.poly([[30,.05,-100-V*12],[80,.05,-100-V*12]],.2);i.add(t.build(!0));let c=U_();i.add(c.g);let h=Si([[0,46],[19,46],[22.5,62],[40,62]]),f=-24,u=V=>f+h.s(V),d=V=>140+36*V+1.5*V*V,p=V=>{let K=V-9.2;return K<=0?0:K<1?4.5*K*K:4.5+9*(K-1)+1*(K-1)*(K-1)},M=V=>pe(8,9.6,V)*10*Math.PI/180,x=(V,K=zt(0,0,0))=>K.set(n,p(V),-d(V)),m=Cn(40,4,.18,!0);i.add(m);let _=new Qt,y=zd();y.rotation.y=Math.PI/2,_.add(y),i.add(_);let S=kn(6,.95);S.position.set(0,.05,8.3),_.add(S);let C=kn(3,.9);C.position.set(0,.05,9.6),_.add(C);let P=12.6,E=V=>u(P+V),R=[[0,-12,24,-100],[.5,7,16,18],[1.15,2,20,125],[1.85,-32,40,205],[2.6,-88,84,255],[3.5,-148,145,272],[4.5,-196,214,258],[5.8,-228,300,222],[7.5,-240,410,170]].map(([V,K,xt,pt])=>[V,zt(K,xt,-(E(V)+pt))]),I=Xd(R),L=V=>pe(1,1.9,V)*1.25+pe(4,5.5,V)*.2,g=[1.55,1.8,2.05,2.3,2.55,2.8],w=4,T=g.length*w,v=2.8,A=1.6,N=[],D=zt(0,0,0),z=zt(0,0,0);g.forEach((V,K)=>{I(V,D,z);let xt=z.clone().normalize(),pt=zt(0,1,0).cross(xt.clone().negate()).normalize(),ft=zt(0,-1,0);for(let bt=0;bt<w;bt++){let tt=bt%2?1:-1,Mt=34+(bt>>1)*14,vt=z.clone().multiplyScalar(.45).addScaledVector(pt,tt*Mt).addScaledVector(ft,22+lt(K*9+bt)*10);N.push({t0:V,p0:D.clone().addScaledVector(xt,-6),v0:vt})}});let F=(V,K,xt)=>{let pt=(1-Math.exp(-A*K))/A;return xt.copy(V.p0).addScaledVector(V.v0,pt).add(zt(0,-2.2*K*K,0))},H=Cn(T,7,1,!0);i.add(H);let O=new ss(T*14+40,924501);i.add(O.obj);let W=zt(0,0,0),X=zt(0,0,0),k=zt(0,0,0),J=zt(0,0,0),j=zt(0,0,0),dt=zt(0,0,0);return{scene:i,p:h,L:e,START:f,x:()=>0,caption:[9.5,22],look(V){j.set(0,rs,-u(V));let K=Fi(j,x(V,dt).add(zt(0,c.CY+2,8))),xt=V-P;I(xt,J);let pt=Fi(j,J),ft=pe(.6,2.4,V)*(1-pe(P+.4,P+1.4,V)),bt=pe(P+.4,P+1.4,V)*(1-pe(P+6.2,P+8.2,V)),tt=_e(K[0]*.78,0,36)*ft+_e(pt[0]*.75,-10,34)*bt,Mt=_e(K[1]*.7,-3,14)*ft+_e(pt[1]*.62,0,21)*bt;return[tt,Mt]},update(V){x(V,dt),c.g.position.copy(dt),c.g.rotation.set(M(V),0,0),c.pose(V,pe(11,14.5,V));let K=m.geometry.attributes.position.array,xt=p(V)<3;for(let bt=0;bt<40;bt++){let tt=(V*1.4+lt(bt))%1,Mt=bt%2?1:-1;K[bt*3]=n+Mt*6+(lt(bt*3)-.5)*4*tt,K[bt*3+1]=xt?1.2+tt*2:-50,K[bt*3+2]=dt.z+8+tt*40}m.geometry.attributes.position.needsUpdate=!0;let pt=V-P;_.visible=pt>-.2&&pt<9,_.visible&&(I(pt,W,k),_.position.copy(W),Hh(_,k,L(pt)),S.material.opacity=.8+Math.sin(V*60)*.15,S.scale.setScalar(5.5+Math.sin(V*47)*.8));let ft=H.geometry.attributes.position.array;if(O.begin(),N.forEach((bt,tt)=>{let Mt=pt-bt.t0;if(Mt<0||Mt>v+1.5){ft[tt*3+1]=-500;return}F(bt,Math.min(Mt,v),X),Mt<v?(ft[tt*3]=X.x,ft[tt*3+1]=X.y,ft[tt*3+2]=X.z):ft[tt*3+1]=-500;let vt=1-pe(v-.3,v+1.5,Mt),ut=null;for(let St=0;St<=12;St++){let Ft=Math.max(0,Mt-St*.12);F(bt,Math.min(Ft,v),W);let Et=vt*(1-St/12)*.75;if(ut&&O.add(ut.x,ut.y,ut.z,ut.a,W.x,W.y,W.z,Et),ut={x:W.x,y:W.y,z:W.z,a:Et},Ft<=0)break}}),H.geometry.attributes.position.needsUpdate=!0,H.material.size=7,pt>1.6&&pt<5)for(let bt of[-1,1]){let tt=null;for(let Mt=0;Mt<=10;Mt++){let vt=pt-Mt*.06;I(vt,W,k);let ut=k.normalize(),St=zt(0,1,0).cross(ut.clone().negate()).normalize().applyAxisAngle(ut,-L(vt));W.addScaledVector(St,bt*4.3);let Ft=pe(1.6,2.2,vt)*(1-pe(4.2,5,vt))*(1-Mt/10)*.55;tt&&O.add(tt.x,tt.y,tt.z,tt.a,W.x,W.y,W.z,Ft),tt={x:W.x,y:W.y,z:W.z,a:Ft}}}O.end()}}}function B_(i,t=b.r2){let e=i.clone(!0),n=new jt({color:t,transparent:!0,opacity:.5,depthWrite:!1,blending:es,fog:!1}),s=new Rn({color:b.white,transparent:!0,opacity:.5,depthWrite:!1,fog:!1});return e.traverse(r=>{r.isMesh?r.material=n:r.isLineSegments&&(r.material=s)}),e.userData.set=r=>{n.opacity=r*.45,s.opacity=r*.7,e.visible=r>.01},e}function z_(){let i=fr(792144,120,1100,462128,1714800,792656,6),t=new Jt,e=480,n=163,s=-(n+62),r=34,o=23,a=.95,l=new Jt,c=new Qt,h=new Qt;c.position.set(r,0,s),c.rotation.y=a,h.position.set(-r,0,-s),c.add(h),i.add(c);let f=A=>{A.x-=r,A.z-=s;let N=Math.cos(a),D=Math.sin(a),z=A.x*N+A.z*D,F=-A.x*D+A.z*N;return A.x=z+r,A.z=F+s,A};os(t,-40,e+40,{masts:!1}),ai(t,0,1),ai(t,-e,-1);{t.box(2,80,900,-70,40,-300,b.n2,.3);let N=[];for(let D=6;D<80;D+=6)N.push(-70+1.05,D,140,-70+1.05,D,-740);for(let D=140;D>-740;D-=6)N.push(-70+1.05,0,D,-70+1.05,80,D);t.seg(N,.08);for(let D of[22,44]){t.box(14,1.2,600,-62,D,-280,b.n3,.6);for(let z=0;z<26;z++){let F=0-z*22-lt(z+D)*8,H=2.4+lt(z*3+D)*1.6,O=5+lt(z*7+D)*6;t.solid(new Re(H,H,O,14).translate(-63,D+.6+O/2,F),z%3?b.n4:b.navy,.6),t.solid(new Re(H*1.05,H*1.05,.8,14).translate(-63,D+.6+O+.4,F),b.royal,.5)}}}for(let A=0;A<7;A++){let N=-20+A%2*30,D=-40-A*80;t.seg([N,160,D,N,48,D],.4),Ye(t,[fe(N,48,D,.6,.6,14,"y"),fe(N,42,D,6,6,14,"y")],b.n3,{op:.6,verts:[0,7],vop:.4})}let u=Cn(7,18,.55,!0);{let A=u.geometry.attributes.position.array;for(let N=0;N<7;N++)A[N*3]=-20+N%2*30,A[N*3+1]=41,A[N*3+2]=-40-N*80}i.add(u);{l.box(22,6,46,r,3,s,b.n2,.6),l.box(22,24,40,r,6+24/2,s,b.n3,.85),l.box(22+1.2,1.2,40+1.2,r,30+.6,s,b.n4,.8),l.box(.2,12.4,24.4,o-.12,12.4,s,b.black,.8),l.box(.4,7,24,o-.2,24,s,b.n4,.75),l.box(.3,2.4,12,o-.45,24.2,s,b.black,.6),l.box(.5,.6,16,o-.7,26.4,s,b.white,.6);for(let z=0;z<3;z++)l.solid(new Re(1.2,1.2,.7,20).rotateZ(Math.PI/2).translate(o-.35,9+z*3.6,s+16.2),b.n2,.8);for(let z=0;z<3;z++)l.seg([o-.72,9+z*3.6,s+16.2,o-.72,9.9+z*3.6,s+16.2-.4+z*.3],.95);l.solid(new Re(2,2,26,16).translate(r+4,43,s-12),b.n2,.6)}let d=Se(512,256,(A,N,D)=>{A.fillStyle=nt(b.black),A.fillRect(0,0,N,D),A.strokeStyle=nt(b.white,.6),A.lineWidth=6,A.strokeRect(4,4,N-8,D-8),A.fillStyle=nt(b.white),A.font=`600 120px ${le}`,A.textAlign="center",A.fillText("150\xB0C",N/2,150),A.font=`500 34px ${le}`,A.fillStyle=nt(b.white,.6),A.fillText("MACARONS \xB7 14 MIN",N/2,215)});{let A=new Vt(new te(9,4.5),new jt({map:d,toneMapped:!1}));A.rotation.y=-Math.PI/2,A.position.set(o-.32,20.2,s+16.2),h.add(A)}{let N=s-52;Ye(t,Array.from({length:8},(D,z)=>{let F=z/7*Math.PI/2;return fe(32,12-Math.cos(F)*12,N,3+Math.sin(F)*13,3+Math.sin(F)*13,28,"y")}),b.n4,{op:0,ringOps:[0,0,0,.3,0,0,0,.9],verts:[0,7,14,21],vop:.3,capB:!1});for(let D=0;D<8;D++){let z=D*Math.PI/8,F=[];for(let H=0;H<=16;H++){let O=H/16;F.push([36+Math.cos(z)*Math.sin(O*Math.PI)*3.4,8+O*14,N-4+Math.sin(z)*Math.sin(O*Math.PI)*3.4])}t.poly(F,.75)}t.solid(new Re(.9,.9,16,12).translate(36,30,N-4),b.n2,.7)}let p=(A,N,D,z,F)=>{let H=new Jt;M(H,F);let O=H.build(!0);O.scale.setScalar(z),O.position.set(A,N,D),i.add(O)};{let N=s-86;for(let D of[4,11,18])t.box(12,.4,30,14,D,N,b.n3,.7);for(let[D,z]of[[-5.6,-14.6],[5.6,-14.6],[-5.6,14.6],[5.6,14.6]])t.box(.5,18.6,.5,14+D,9.3,N+z,b.n2,.7);for(let D of[4.2,11.2,18.2])for(let z=0;z<4;z++)for(let F=0;F<2;F++)p(14-2.8+F*5.6,D,N-10.5+z*7,120,[b.r2,b.n4,b.white,b.royal][(z+F+D)%4|0])}i.add(t.build(!0)),h.add(l.build(!0));function M(A,N){let z=[[.001,.016],[.012,.0155],[.019,.0135],[.0215,.0105],[.022,.009]],F=(H,O)=>{let W=z.map(([X,k])=>fe(0,H+O*(k-.009),0,X,X,22,"y"));Ye(A,(O>0,W.slice().reverse()),N,{op:0,ringOps:W.map((X,k)=>k===W.length-1?.6:k===1?.2:0),capB:!1})};F(.0115,1),F(0,-1),A.solid(new Re(.021*1.05,.021*1.02,.0026,22).translate(0,.0103,0),Ae(.75),.55),A.solid(new Re(.021*.9,.021*.9,.0062,22).translate(0,.0062,0),b.white,0),A.solid(new Re(.021*1.02,.021*1.05,.0026,22).translate(0,.0021,0),Ae(.75),.55)}let x=new Qt;x.position.set(o-.3,6.2,s),h.add(x);{let A=new Jt;A.box(.6,12.4,24.4,-.3,6.2,0,b.n4,.9),A.box(.2,6.6,15,-.65,7,0,b.black,.8);for(let N of[-9,9])A.box(1.4,.5,.5,-1.1,11.3,N,b.n2,.8);A.box(.6,.7,19,-1.9,11.3,0,b.white,.8),A.seg([-.76,4,-7,-.76,10,-3,-.76,4,2,-.76,8,6],.25),x.add(A.build(!0))}let m=kn(26,0);m.position.set(o+4,12,s),h.add(m);let _=kn(14,.5);_.position.set(o-1.2,13.2,s),h.add(_);let y=Cn(120,3.4,.35,!0);h.add(y);let S=new Qt;i.add(S);{let A=new Jt;M(A,b.r2);let N=A.build(!0);N.scale.setScalar(190),S.add(N);let D=new Jt,z=.0278*190,F=1.7;D.solid(new Re(F,F,.35,32).translate(0,z+.1,0),b.white,.9),D.poly(fe(0,z+.29,0,F*.84,F*.84,32,"y"),.3,!0),D.solid(new Re(F*.82,F*.82,.05,32).translate(0,z+.29,0),Ae(.95),0);let H=[];for(let W=0;W<9;W++){let X=W/9*Math.PI*2;H.push(Math.cos(X)*.18,z+.33,Math.sin(X)*.18,Math.cos(X)*F*.78,z+.33,Math.sin(X)*F*.78)}D.seg(H,.95),D.poly(fe(0,z+.33,0,.18,.18,12,"y"),.9,!0);let O=D.build(!0);O.rotation.z=.12,S.add(O)}let C=Cn(40,1.2,.9,!0);i.add(C);let P=9,E=[[0,34],[2,34],[P,0],[P+7.5,0],[P+15,48],[60,48]],R=Si(E),I=-24,L=A=>I+R.s(A),g=zt(0,0,0),w=zt(0,0,0),T=zt(-1.5,8.2,-(n+30)),v=(A,N)=>{let D=f(zt(r-2,8.3,s)),z=f(zt(o-6,10.5,s));if(A<1.3)return N.copy(D);if(A<2.6)return N.lerpVectors(D,z,pe(1.3,2.6,A));if(A<4.4){let F=pe(2.6,4.4,A);return N.lerpVectors(z,T,F),N.y+=Math.sin(F*Math.PI)*4,N}return N.copy(T),N.y+=Math.sin((A-4.4)*1.6)*.35,N.x+=pe(7.5,11,A)*5,N.y+=pe(7.5,11,A)*6,N};return{scene:i,p:R,L:e,START:I,x:()=>0,hold:{at:P,kind:"action",text:"Open the oven"},caption:[P+1.6,P+13],look(A){g.set(0,rs,-L(A));let N=Fi(g,f(zt(o,14,s))),D=A-P;v(Math.max(0,D),w);let z=Fi(g,w),F=pe(2.5,P-.5,A)*(1-pe(P+2.4,P+4.2,A)),H=pe(P+2.4,P+4.2,A)*(1-pe(P+9,P+11.5,A));return[_e(N[0],-24,0)*.8*F+_e(z[0],-20,20)*.7*H,_e(N[1],0,14)*.8*F+_e(z[1],0,24)*.75*H]},update(A,N,D){let z=A-P,F=z<=0?0:pe(0,1.2,z)-Math.sin(_e((z-1.2)/.5,0,1)*Math.PI)*.04;x.rotation.z=F*Math.PI/2*.96,m.material.opacity=_e(F,0,1)*(.85+Math.sin(D*5)*.05),_.material.opacity=(1-_e(F*2,0,1))*(.45+Math.sin(D*2.3)*.08);let H=y.geometry.attributes.position.array;for(let X=0;X<120;X++){let k=(D*.35+lt(X))%1;if(z<.6||z>12){H[X*3+1]=-100;continue}H[X*3]=o-2-k*6-lt(X*3)*3,H[X*3+1]=17+k*16+Math.sin(k*6+X)*1.2,H[X*3+2]=s-10+lt(X*7)*20+Math.sin(k*4+X)*2}y.geometry.attributes.position.needsUpdate=!0,y.material.opacity=.32*pe(.5,1.5,z)*(1-pe(9,12,z)),v(Math.max(0,z),w),S.position.copy(w);let O=pe(2.6,4.4,z);S.rotation.set(.42*O+Math.sin(z*1.3)*.04*O,z>0?(z-2.6)*.5*O:0,-.18*O),S.visible=z>.9;let W=C.geometry.attributes.position.array;for(let X=0;X<40;X++){let k=lt(X)*Math.PI*2+D*.4,J=5+lt(X*3)*2.5,j=z>4.2&&z<11;W[X*3]=w.x+Math.cos(k)*J,W[X*3+1]=j?w.y+Math.sin(k*2+D)*2.2:-100,W[X*3+2]=w.z+Math.sin(k)*J*.4}C.geometry.attributes.position.needsUpdate=!0,C.material.opacity=.5+Math.sin(D*9)*.4}}}function H_(){let i=fr(1056350,140,1500,396332,2834328,1517162,8),t=new Jt,e=660;os(t,-40,e+40,{}),ai(t,0,1,{hill:b.n3}),ai(t,-e,-1,{hill:b.n3});for(let g of[-1,1]){let w=[];for(let T=-20;T<=e+20;T+=10)w.push([g*(5.2+Math.sin(T*.05)*.5),.6+Math.sin(T*.11+g)*.3,-T]);t.poly(w,.35)}let n=g=>Math.abs(g)<12?0:(Math.abs(g)-12)*.36;for(let g of[-1,1]){let w=[];for(let v=0;v<12;v++){let A=g*(12+v*12),N=g*(12+(v+1)*12);w.push(A,n(A),60,N,n(N),60,A,n(A),-e-60,N,n(N),60,N,n(N),-e-60,A,n(A),-e-60)}let T=new he;T.setAttribute("position",new ae(w,3)),t.fill(T,1780854);for(let v=16;v<150;v+=8)t.poly([[g*v,n(g*v)+.05,60],[g*v,n(g*v)+.05,-e-60]],v%24?.07:.16)}let s=(g,w,T)=>{let v=n(g);for(let A=0;A<4;A++){let N=v+T*(.16+A*.2),D=T*(.32-A*.065);t.solid(new mi(D,T*.36,8).translate(g,N+T*.18,w),A%2?b.n2:b.n3,.55),t.poly(fe(g,N+.02,w,D*1.02,D*1.02,8,"y"),.65,!0)}t.box(T*.04,T*.18,T*.04,g,v+T*.09,w,b.black,.4)};for(let g=0;g<230;g++){let w=g%2?1:-1,T=30-lt(g*1.3)*(e+120),v=g%3!==0,A=w*(v?7+lt(g*2.1)*9:18+lt(g*2.7)*90);Math.abs(T+316)<40&&v||s(A,T,(v?7:9)+lt(g*3.3)*8)}for(let g=0;g<14;g++){let w=-1.4+g/13*2.8,T=1300+lt(g)*500,v=Math.sin(w)*T,A=-Math.cos(w)*T-400,N=320+lt(g*3)*420,D=380+lt(g*5)*300,z=[[v-D,0,A],[v-D*.35,N*.62,A],[v-D*.08,N,A],[v+D*.22,N*.74,A],[v+D,0,A]],F=[];for(let X=1;X<4;X++)F.push(...z[0],...z[X],...z[X+1]);let H=new he;H.setAttribute("position",new ae(F,3)),t.fill(H,g%2?b.n3:b.n2),t.poly(z,.6);let O=[[v-D*.35+D*.16,N*.62+N*.38*.3,A+1],[v-D*.08,N,A+1],[v+D*.22-D*.1,N*.74+N*.26*.35,A+1]],W=new he;W.setAttribute("position",new ae([...O[0],...O[1],...O[2]],3)),t.fill(W,13227007),t.poly(O,.5)}let r=14,o=-298;{t.solid(new he().setFromPoints([zt(r,2.4,o-3),zt(r,2.4,o+3),zt(r+9,n(r+9),o+3),zt(r,2.4,o-3),zt(r+9,n(r+9),o+3),zt(r+9,n(r+9),o-3),zt(r,0,o-3),zt(r,2.4,o-3),zt(r,2.4,o+3),zt(r,0,o-3),zt(r,2.4,o+3),zt(r,0,o+3)]),13227007,.7,10);for(let w of[o-4,o+4])t.seg([r-1,0,w,r-1,2.2,w],.7)}let a=-150,l=g=>26+g*.12,c=[-160,-95,-35,30,95,160];for(let g of c){let w=n(g);t.box(.9,l(g)-w+1,.9,g,(w+l(g))/2,a,b.n3,.8),t.box(1,.5,8,g,l(g)+.8,a,b.n4,.8);for(let T of[-3.5,3.5])t.solid(new Re(.5,.5,.3,12).rotateZ(Math.PI/2).translate(g,l(g)+.6,a+T),b.n2,.7)}for(let g of[-3.5,3.5])t.poly([[-160,l(-160)+.2,a+g],[160,l(160)+.2,a+g]],.75);i.add(t.build(!0));let h=[];for(let g=0;g<16;g++){let w=new Jt;w.seg([0,0,0,0,-3.2,0],.8),w.box(1.8,.15,.7,0,-3.3,.1,b.n4,.8),w.box(1.8,.9,.12,0,-2.85,.45,b.n4,.7),w.seg([-.9,-3,-.4,.9,-3,-.4],.6);let T=w.build(!0);i.add(T),h.push({o:T,k:g})}let f=Hd();f.scale.setScalar(2.1),i.add(f);let u=Cn(220,1,.85,!0);i.add(u);let d=Cn(700,.35,.85,!0);i.add(d);let p=new ss(120,1056350);i.add(p.obj);let M=[[0,40],[2,40],[8,15],[15.5,15],[21.5,50],[60,50]],x=Si(M),m=-24,_=g=>m+x.s(g),y=10.6,S=-17,C=12.5,P=zt(70,n(70)+.1,o),E=zt(r,2.4,o),R=(g,w)=>{let T=g-y;if(T<0){let F=_e(1+T/3.4,0,1);return w.lerpVectors(P,E,F*F)}let v=2.4+C*T-4.9*T*T,A=r+S*T,N=n(A);if(v>N)return w.set(A,v,o-T*2);let D=(C+Math.sqrt(C*C+4*4.9*2.4-0))/9.8,z=r+S*D;return w.set(A,Math.max(N,0)+.02,o-T*2)},I=zt(0,0,0),L=zt(0,0,0);return{scene:i,p:x,L:e,START:m,x:()=>0,caption:[y-3,y+7],look(g){I.set(0,rs,-_(g)),R(g,L);let w=Fi(I,L.clone().add(zt(0,1.5,0))),T=pe(y-3.2,y-1.6,g)*(1-pe(y+2.6,y+4.2,g)),v=Fi(I,zt(0,l(0),a)),A=pe(1.5,3.5,g)*(1-pe(5.5,7.5,g));return[_e(w[0],-40,40)*.8*T,_e(w[1],-2,16)*.8*T+_e(v[1],0,14)*.6*A]},update(g,w,T){h.forEach(F=>{let H=(T*.012+F.k/16)%1,O=H<.5,W=O?H*2:(H-.5)*2,X=O?-160+320*W:160-320*W;F.o.position.set(X,l(X)+.2,a+(O?-3.5:3.5))}),R(g,L),f.position.copy(L);let v=g-y,A=v>0&&L.y>n(L.x)+.05;f.rotation.set(0,-Math.PI/2+(v>0?pe(.1,2.1,v)*Math.PI*2:0),A?Math.sin(_e(v/2.2,0,1)*Math.PI)*.35:0,"YXZ");let N=u.geometry.attributes.position.array;for(let F=0;F<220;F++){let H=F<110?y:y+2.55,O=F<110?E:zt(r+S*2.55,n(r+S*2.55),o-5),W=g-H-lt(F)*.15;if(W<0||W>1.6){N[F*3+1]=-100;continue}let X=(F<110?S*.5:S*.7)+(lt(F*3)-.5)*10,k=4+lt(F*5)*7,J=(lt(F*7)-.5)*8;N[F*3]=O.x+X*W,N[F*3+1]=Math.max(O.y+k*W-4.9*W*W,-100),N[F*3+2]=O.z+J*W}u.geometry.attributes.position.needsUpdate=!0;let D=-_(g),z=d.geometry.attributes.position.array;p.begin();for(let F=0;F<700;F++){let H=(lt(F)-.5)*60,O=((lt(F*3)*30-T*(1.2+lt(F*5)))%30+30)%30,W=-110+(lt(F*7)*120+w)%120,X=D+W;z[F*3]=H,z[F*3+1]=O,z[F*3+2]=X,F<120&&p.add(H,O,X,0,H,O,X+x.v(g)*.05,.35)}d.geometry.attributes.position.needsUpdate=!0,p.end()}}}function G_(){let i=new Qt,t=new Qt;i.add(t);let e=new Jt,n=(d,p,M,x=b.n3,m=.75)=>{let _=zt(...d),y=zt(...p),S=_.distanceTo(y),C=new Re(M,M*.88,S,10);C.translate(0,S/2,0),C.applyQuaternion(new tn().setFromUnitVectors(zt(0,1,0),y.clone().sub(_).normalize())),C.translate(_.x,_.y,_.z),e.solid(C,x,m,40)};n([-.12,.98,0],[-.16,.52,-.14],.085,b.n4),n([-.16,.52,-.14],[-.15,.1,0],.07,b.n4),n([.12,.98,0],[.15,.54,.12],.085,b.n4),n([.15,.54,.12],[.16,.12,.28],.07,b.n4),e.box(.13,.12,.3,-.15,.06,-.06,b.black,.8),e.box(.13,.03,.3,-.15,0,-.06,b.royal,.6),e.box(.13,.12,.3,.16,.08,.24,b.black,.8);let s=[[.92,.17,.12],[1.05,.16,.11],[1.25,.19,.12],[1.42,.22,.13],[1.5,.12,.09]].map(([d,p,M])=>fe(0,d,0,p,M,14,"y"));Ye(e,s,b.n3,{op:0,ringOps:[.5,0,0,.4,0],verts:[0,7],vop:.45}),e.box(.36,.05,.26,0,.98,0,b.black,.7),e.box(.03,.48,.02,0,1.2,-.125,b.royal,0);for(let d of[-1,1]){let p=new He(.2,.05,.24);p.rotateZ(-d*.45),p.translate(d*.24,1.47,0),e.solid(p,b.r2,.9)}for(let d of[-1,1])n([d*.22,1.42,0],[d*.26,1.2,-.22],.055,b.n4),n([d*.26,1.2,-.22],[d*.18,1.28,-.5],.048,b.n4),e.box(.06,.07,.07,d*.18,1.28,-.52,b.black,.8),e.box(.05,.08,.2,d*.18,1.33,-.6,b.black,.85),e.box(.052,.02,.16,d*.18,1.37,-.6,b.royal,.7),e.box(.04,.1,.04,d*.18,1.25,-.55,b.black,.7);let r=[];for(let d=0;d<=7;d++){let p=-Math.PI/2+d/7*Math.PI,M=Math.cos(p)*.13+.004;r.push(fe(0,1.66+Math.sin(p)*.15,0,M,M*1.08,16,"y"))}Ye(e,r,b.n4,{op:0,ringOps:r.map((d,p)=>p===3?.5:0),verts:[4,12],vop:.35}),e.box(.035,.17,.02,0,1.67,-.135,b.white,0),t.add(e.build(!0));let o=kn(.45,.9);o.position.set(0,1.67,-.16),t.add(o);let a=14,l=new he;l.setAttribute("position",new $e(new Float32Array(a*2*3),3));let c=[];for(let d=0;d<a-1;d++){let p=d*2;c.push(p,p+1,p+2,p+1,p+3,p+2)}l.setIndex(c);let h=new Vt(l,new jt({color:b.royal,side:Ke}));h.frustumCulled=!1,i.add(h);let f=new Zi(new he().setAttribute("position",new $e(new Float32Array(a*3),3)),new Rn({color:b.white,transparent:!0,opacity:.8}));f.frustumCulled=!1,i.add(f);let u=[-1,1].map(d=>{let p=kn(1.1,0);return p.position.set(d*.18,1.33,-.75),t.add(p),p});return{g:i,body:t,flashes:u,scarf(d,p){let M=l.attributes.position.array,x=f.geometry.attributes.position.array,m=1.5+_e(p,0,1)*.6;for(let _=0;_<a;_++){let y=_/(a-1),S=.12+y*m,C=Math.sin(d*9-y*6)*.12*y*(.4+p),P=1.5-y*(.5-p*.35)+C*.6,E=.06+Math.sin(d*5-y*4)*.08*y;M[_*6]=E,M[_*6+1]=P+.06,M[_*6+2]=S,M[_*6+3]=E+C*.3,M[_*6+4]=P-.06,M[_*6+5]=S,x[_*3]=E,x[_*3+1]=P+.06,x[_*3+2]=S}l.attributes.position.needsUpdate=!0,f.geometry.attributes.position.needsUpdate=!0}}}function k_(){let i=fr(726086,90,900,264224,1320042,660548,4),t=new Jt,e=520;os(t,-40,e+40,{masts:!1}),ai(t,0,1),ai(t,-e,-1);for(let g of[-1,1]){t.box(6,.3,e+80,g*7,.15,-e/2,b.n2,.4);let w=20,T=0;for(;w>-e-20;){let v=16+lt(T*3+g)*18,A=18+lt(T*5+g)*40,N=g*11,D=g*(25+lt(T*7)*10);t.prism([[N,w],[D,w],[D,w-v],[N,w-v]],0,A,T%2?b.n3:b.n2,.7,3.4,.14);let z=[];for(let F=w-2;F>w-v+1;F-=2.2)z.push(N+.02*g,4,F,N+.02*g,A-1,F);t.seg(z,.08),t.box(2.2,.25,v-1,N-g*1.1,4.2,w-v/2,b.royal,.7),w-=v+1.5,T++}}for(let g=-10;g>-e;g-=24){let w=[];for(let T=0;T<=10;T++){let v=T/10;w.push([-11+22*v,14-Math.sin(v*Math.PI)*1.2,g])}t.poly(w,.3)}i.add(t.build(!0));let n=["ARCADE","PLAY","\u6E38\u620F","LEVEL 7","PRESS START","HIGH SCORE","1UP","GG","CONTINUE?","\u5BF9\u6218","COMBO x12","READY"];for(let g=0;g<22;g++){let w=g%2?1:-1,T=-30-g*22-lt(g)*8,v=n[g%n.length],A=g%4===1,N=Se(A?192:768,A?640:192,(O,W,X)=>{O.fillStyle=nt(b.black,.9),O.fillRect(0,0,W,X),O.strokeStyle=nt(g%3?b.r2:b.white),O.lineWidth=10,O.strokeRect(8,8,W-16,X-16),O.fillStyle=nt(g%3?b.white:b.r2),O.textAlign="center",O.textBaseline="middle",A?(O.font=`700 92px ${le}`,[...v.replace(/ .*/,"").slice(0,5)].forEach((k,J,j)=>O.fillText(k,W/2,X/2+(J-(j.length-1)/2)*110))):(O.font=`700 ${v.length>8?84:110}px ${le}`,O.fillText(v,W/2,X/2+6))},{aniso:4}),D=A?3:12,z=A?10:3,F=new Vt(new te(D,z),new jt({map:N,toneMapped:!1,fog:!0}));F.position.set(w*10.6,A?12:7.6+g%3*5,T),F.rotation.y=-w*Math.PI/2,i.add(F);let H=kn(A?9:14,.12);H.position.copy(F.position).add(zt(-w*.5,0,0)),i.add(H)}let s=1.75,r=G_();r.g.scale.setScalar(s),i.add(r.g);let o=kn(3.2,.13);o.position.set(0,1.1,.25),r.body.add(o);let a=[0,1,2,3].map(()=>{let g=B_(r.body);return g.scale.setScalar(s),g.traverse(w=>{w.isSprite&&(w.visible=!1)}),i.add(g),g}),l=new ss(80,726086);i.add(l.obj);let c=Cn(160,.5,.9,!0);i.add(c);let h=new ss(60,726086);i.add(h.obj);let f=[[0,30],[2,30],[6.5,6],[13.8,6],[19,42],[60,42]],u=Si(f),d=-24,p=g=>d+u.s(g),M=5.6,x=g=>-p(g),m=1.7,_=[[M,-5.2,9,.3],[M+.13,3,13,.3],[M+.95,5,25,m],[M+4.75,3.6,15,.3],[M+5.05,2.4,38,.3],[M+5.3,1.2,70,.3]].map(([g,w,T,v])=>[g,w,x(g)-T,v]);{let g=_[2][2],w=new Jt;w.box(2.6,m,2.6,5,m/2,g,b.n2,.85),w.box(2.9,.12,2.9,5,m,g,b.royal,.8);let T=Se(512,128,(A,N,D)=>{A.fillStyle=nt(b.black),A.fillRect(0,0,N,D),A.fillStyle=nt(b.white),A.font=`700 64px ${le}`,A.textAlign="center",A.textBaseline="middle",A.fillText("TOKENS",N/2,D/2+4)}),v=new Vt(new te(2.2,.55),new jt({map:T,toneMapped:!1}));v.position.set(5,m*.62,g+1.31),i.add(v),i.add(w.build(!0))}let y=.11;function S(g,w){if(g<_[0][0])return null;for(let T=_.length-1;T>=0;T--){let[v,A,N]=_[T];if(g>=v){let D=_[T][3];if(T===_.length-1)return g<v+.12?w.set(A,D,N):null;let[z,F,H,O]=_[T+1];if(g>z-y){let X=pe(z-y,z,g);return w.set(on(A,F,X),on(D,O,X),on(N,H,X))}let W=pe(v,v+.35,g);return w.set(A+(T===1?.8*W:0),D,N-(T===1?1.6*W:0))}}return null}let C=M+1.85,P=M+3.9,E=[];for(let g=0,w=C+.12;w<P;w+=.085,g++)E.push({t:w,c:g%3===0,s:g%2?1:-1,u:(lt(g*3)-.5)*1.3,v:.18+lt(g*5)*.55,done:!1});let R=zt(0,0,0),I=zt(0,0,0),L=g=>g<M+1.15?0:g<C?-pe(M+1.15,C-.1,g)*Math.PI:g<P+.2?-Math.PI:-Math.PI-pe(P+.2,P+.6,g)*Math.PI;return{scene:i,p:u,L:e,START:d,x:()=>0,caption:[M+.6,M+7],hits:E,look(g){if(I.set(0,rs,x(g)),!S(g,R))return[0,0];let T=Fi(I,R.clone().add(zt(0,1.2*s,0))),v=pe(M-.2,M+.4,g)*(1-pe(M+5,M+6.2,g));return[_e(T[0],-30,30)*.7*v,_e(T[1],-4,6)*.5*v]},update(g,w,T){let v=S(g,R);r.g.visible=!!v;let A=_.some(([z],F)=>F>0&&g>z-y&&g<z);v&&(r.g.position.copy(R),r.g.rotation.y=L(g),r.body.visible=!A),r.scarf(T,A?1:g>C&&g<P?.25:.5),a.forEach((z,F)=>{z.userData.set(0)}),l.begin();let N=c.geometry.attributes.position.array,D=0;for(_.forEach(([z,F,H,O],W)=>{if(!W)return;let[,X,k,J]=_[W-1],j=g-(z-y);if(j<0||j>.45)return;let dt=1-pe(.02,.4,j);for(let V=0;V<4;V++){let K=(V+1)/5,xt=a[V];xt.userData.used===W&&j>.6||(xt.position.set(on(X,F,K),on(J,O,K),on(k,H,K)),xt.rotation.y=L(z-y),xt.userData.set(dt*dt*(.15+K*.4)))}for(let V of[.6,1.1,1.5])l.add(X,V*s+J,k,0,F,V*s+O,H,dt*.95);for(let V=0;V<40&&D<160;V++,D++){let K=lt(V+W*50);N[D*3]=on(X,F,K)+(lt(V*3)-.5)*.8,N[D*3+1]=on(J,O,K)+.3+lt(V*7)*2.2+j*.8,N[D*3+2]=on(k,H,K)+(lt(V*5)-.5)*.8}});D<160;D++)N[D*3+1]=-100;c.geometry.attributes.position.needsUpdate=!0,l.end(),h.begin(),I.set(0,rs,x(g)),r.flashes.forEach(z=>{z.material.opacity=0});for(let z of E){let F=g-(z.t-.09);if(F<0||F>.09)continue;let H=r.flashes[z.s>0?1:0];H.material.opacity=1,H.scale.setScalar(.9+lt(z.t*10)*.6);let O=zt(z.s*.18,1.33,-.75).multiplyScalar(s).applyAxisAngle(zt(0,1,0),L(g)).add(R),W=zt(I.x+z.u*.9,I.y-.2+z.v*.5,I.z-1.3),X=F/.09,k=O.clone().lerp(W,Math.max(0,X-.25)),J=O.clone().lerp(W,X);h.add(k.x,k.y,k.z,.2,J.x,J.y,J.z,1)}h.end()}}}function V_(){let i=new Qt,t=new Jt;Es(t,[[0,.35,-7.5],[5.2,.1,3.2],[3.2,.1,4.2],[-3.2,.1,4.2],[-5.2,.1,3.2]],.5,b.n3,.85),Ye(t,[fe(0,.4,-6.6,.05,.05,8,"z"),fe(0,.55,-3,.9,.55,8,"z"),fe(0,.55,2.4,1.1,.6,8,"z"),fe(0,.4,4.2,.8,.4,8,"z")],b.n4,{op:0,ringOps:[0,.5,.5,.7],verts:[0,2,6],vop:.6}),Ye(t,[fe(0,.9,-3.2,.05,.05,10,"z"),fe(0,1.15,-2.2,.48,.36,10,"z"),fe(0,1.1,-.6,.5,.36,10,"z"),fe(0,.95,.4,.2,.1,10,"z")],b.black,{op:0,ringOps:[0,.6,.6,0],verts:[2],vop:.6});for(let n of[-1,1]){let s=n*2.6;Ye(t,[fe(s,.3,-1.6,.35,.35,12,"z"),fe(s,.3,-1,.62,.62,12,"z"),fe(s,.3,3.6,.62,.62,12,"z"),fe(s,.3,4.4,.5,.5,12,"z")],b.n2,{op:0,ringOps:[.6,.4,.4,.8],verts:[0,3,6,9],vop:.5}),t.solid(new Re(.08,.1,3.2,8).rotateX(Math.PI/2).translate(s,.75,-3),b.n4,.8),t.box(.12,.08,2.6,n*3.9,.16,2.4,b.royal,.5),Es(t,[[n*5,.12,2.7],[n*5.1,1.2,3.6],[n*5.1,1.2,4.1],[n*5,.12,4.1]],.08,b.n4,.7)}i.add(t.build(!0));let e=[-1,1].map(n=>{let s=kn(3.2,.9);return s.position.set(n*2.6,.3,4.7),i.add(s),s});return{g:i,glows:e,guns:[zt(-2.6,.75,-4.7),zt(2.6,.75,-4.7)]}}function W_(){let i=fr(660032,200,2400,132122,1713008,726086,10),t=new Jt,e=560;os(t,-40,e+40,{}),ai(t,0,1),ai(t,-e,-1);let n=Cn(900,2.2,.9,!0);{let g=n.geometry.attributes.position.array;for(let w=0;w<900;w++){let T=lt(w)*Math.PI*2,v=.06+lt(w*3)*1.3,A=3600;g[w*3]=Math.cos(T)*Math.cos(v)*A,g[w*3+1]=Math.sin(v)*A,g[w*3+2]=Math.sin(T)*Math.cos(v)*A-600}n.material.fog=!1}i.add(n);{let g=new Jt,w=zt(900,820,-3e3);g.solid(new fn(300,32,20).translate(w.x,w.y,w.z),b.n3,0),g.poly(fe(w.x,w.y,w.z,300,300,64,"z"),.6,!0);for(let v of[430,470,520]){let A=fe(0,0,0,v,v*.22,96,"z").map(([N,D])=>{let F=N*Math.cos(-.3)-D*Math.sin(-.3),H=N*Math.sin(-.3)+D*Math.cos(-.3);return[w.x+F,w.y+H,w.z+120]});g.poly(A,v===470?.55:.3,!0)}let T=g.build(!1);i.add(T)}let s=[];for(let g=0;g<46;g++){let w=-.9+lt(g)*1.5,T=700+lt(g*3)*900,v=Math.sin(w)*T+120,A=-Math.cos(w)*T-300,N=120+lt(g*5)*380,D=g%4;if(D===0){Ye(t,[fe(v,0,A,14,14,10,"y"),fe(v,N*.85,A,6,6,10,"y"),fe(v,N,A,.5,.5,10,"y")],b.n3,{op:0,ringOps:[0,.4,0],verts:[0,5],vop:.6});for(let z of[.35,.55,.72]){let F=N*z;t.solid(new Re(22-z*12,18-z*10,5,16).translate(v,F,A),b.n4,.6)}}else if(D===1){let z=34+lt(g*7)*20,F=0;for(let H=0;H<4;H++){let O=N/4;t.prism([[v-z,A-z],[v+z,A-z],[v+z,A+z],[v-z,A+z]],F,F+O,H%2?b.n2:b.n3,.55,8,.12),F+=O,z*=.74}}else if(D===2){t.solid(new fn(40+lt(g)*30,20,10,0,Math.PI*2,0,Math.PI/2).translate(v,0,A),b.n3,0);let z=40+lt(g)*30;for(let F=1;F<5;F++)t.poly(fe(v,z*Math.sin(F/5*Math.PI/2),A,z*Math.cos(F/5*Math.PI/2),z*Math.cos(F/5*Math.PI/2),24,"y"),.35,!0);for(let F=0;F<8;F++){let H=[];for(let O=0;O<=8;O++){let W=O/8*Math.PI/2;H.push([v+Math.cos(F*Math.PI/4)*Math.cos(W)*z,Math.sin(W)*z,A+Math.sin(F*Math.PI/4)*Math.cos(W)*z])}t.poly(H,.3)}}else t.prism([[v-18,A-10],[v+18,A-10],[v+12,A+10],[v-12,A+10]],0,N,b.n2,.6,12,.14),t.seg([v,N,A,v,N+60,A],.7);s.push([v,A,N])}for(let g=0;g<16;g++){let w=s[g*2],T=s[g*2+1];if(!w||!T)continue;let v=Math.min(w[2],T[2])*(.3+lt(g)*.3);t.poly([[w[0],v,w[1]],[T[0],v,T[1]]],.5),t.poly([[w[0],v+4,w[1]],[T[0],v+4,T[1]]],.3)}for(let g=0;g<70;g++){let w=g%3?-1:1,T=w*(14+lt(g*3)*70),v=20-lt(g*5)*(e+80),A=.8+lt(g)*3.5;t.prism(Array.from({length:6},(N,D)=>[T+Math.cos(D*1.05+g)*A,v+Math.sin(D*1.05+g)*A*.8]),0,A*.7,b.n3,.6)}i.add(t.build(!0));let r=Cn(260,5,.9,!0);r.material.fog=!1,i.add(r);let o=Gd(),a=new Qt;a.add(o.rig),o.rig.scale.setScalar(2.1),a.rotation.y=Math.PI/2,i.add(a);let l=V_();l.g.children.forEach(g=>g.scale.setScalar(1.35)),l.guns.forEach(g=>g.multiplyScalar(1.35)),i.add(l.g);let c=new ss(80,660032);i.add(c.obj),c.obj.material.fog=!1;let h=Cn(40,2.6,1,!0);i.add(h);let f=[[0,30],[2,30],[7,9],[17,9],[22,44],[60,44]],u=Si(f),d=-24,p=g=>d+u.s(g),M=-26,x=-(p(0)+230),m=o.SPEED*1.5,_=9.4,y=g=>p(_+g),S=Xd([[0,-4,26,-70],[.6,-1.5,15,12],[1.4,1,12,80],[2.4,2,14,190],[3.4,14,26,300],[4.6,70,70,400],[6.2,160,140,470]].map(([g,w,T,v])=>[g,zt(w,T,-(y(g)+v))])),C=g=>-pe(2.4,3.8,g)*1.05+Math.sin(g*2.2)*.06,P=[];for(let g=0;g<16;g++)P.push(.9+g*.1);let E=zt(0,0,0),R=zt(0,0,0),I=zt(0,0,0),L=zt(0,0,0);return{scene:i,p:u,L:e,START:d,x:()=>0,caption:[3.5,15],look(g){I.set(0,rs,-p(g)),L.set(M,8,x+m*g);let w=Fi(I,L),T=pe(1.5,3.5,g)*(1-pe(_-.3,_+.8,g))+pe(_+3.6,_+5,g)*(1-pe(_+7.5,_+9,g));S(g-_,E);let v=Fi(I,E),A=pe(_+.5,_+1.1,g)*(1-pe(_+3.4,_+4.6,g));return[_e(w[0],0,40)*.75*T+_e(v[0],-25,25)*.6*A,_e(w[1],-2,10)*.6*T+_e(v[1],0,16)*.6*A]},update(g,w,T){a.position.set(M,0,x+m*g),o.step(g,Math.sin(g*(Math.PI*4/o.T))*.07);let v=r.geometry.attributes.position.array;for(let D=0;D<260;D++){let z=s[D*7%s.length],F=s[(D*7+5)%s.length],H=(T*(.02+lt(D)*.03)+lt(D*3))%1,O=Math.min(z[2],F[2])*(.2+lt(D*5)*.4);v[D*3]=on(z[0],F[0],H),v[D*3+1]=O+Math.sin(H*Math.PI)*20,v[D*3+2]=on(z[1],F[1],H)}r.geometry.attributes.position.needsUpdate=!0;let A=g-_;l.g.visible=A>-.2&&A<8,l.g.visible&&(S(A,E,R),l.g.position.copy(E),Hh(l.g,R,C(A)),l.glows.forEach(D=>{D.material.opacity=.8+Math.sin(T*40)*.15})),c.begin();let N=h.geometry.attributes.position.array;P.forEach((D,z)=>{let F=A-D;if(F<0||F>1.2){N[z*3+1]=-500;return}S(D,E,R);let H=R.clone().normalize(),O=l.guns[z%2].clone(),W=new mn;Hh(W,R,C(D)),O.applyQuaternion(W.quaternion).add(E);let X=O.clone().addScaledVector(H,420*F),k=O.clone().addScaledVector(H,Math.max(0,420*F-22));c.add(k.x,k.y,k.z,.15,X.x,X.y,X.z,1),N[z*3]=X.x,N[z*3+1]=X.y,N[z*3+2]=X.z});for(let D=P.length;D<40;D++)N[D*3+1]=-500;c.end(),h.geometry.attributes.position.needsUpdate=!0}}}Object.assign(Gh,{airport:F_,bakery:z_,slopes:H_,arcade:k_,galaxy:W_});var dr={aviation:"airport",baking:"bakery",skiing:"slopes",starwars:"galaxy",gaming:"arcade"},X_=3.4,kh=6,q_=.35;function qd({renderer:i,camera:t,world:e,train:n,ui:s,stops:r,interests:o,zStop:a,onArrive:l}){let c=r.length-1,h=c-1,f=Nd(),u=new hn(60,1,.05,20),d=new gn,p=new er(-1,1,1,-1,0,1),M=new Vt(new te(2,2),new jt({color:0,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}));d.add(M);let x={},m=X=>x[X]||(x[X]=Gh[X]()),_=o.map(X=>X.id).filter(X=>dr[X]),y=null,S=0,C=!1,P=new Set;function E(){let X=Mi(h),k=X-yo.out,J=a(h),j=J+kh-k+14;return{kind:"depart",world:!0,p:Si([[0,0],[.01,0],[10.4,72],[40,72]]),START:0,end:V=>V>j,hold:{at:.005,kind:"action",text:"Start the train"},fadeOut:V=>An((V-j+9)/8),trainZ:V=>J-V,next:"TUNNEL"}}function R(){let X=Mi(c),k=X+yo.back,J=a(c),j=k+22-kh,dt=j-J,V=64,K=V*V/(2*dt),xt=V/K;return{kind:"arrive",world:!0,p:{v:ft=>Math.max(0,V-K*ft),s:ft=>ft>=xt?dt:V*ft-.5*K*ft*ft,T:xt},START:0,end:()=>!1,trainZ:ft=>j-ft,T:xt,stopped:!1,next:"THE END"}}function I(X){let k=m("tunnel");return{kind:"tunnel",sc:k,p:k.p,START:0,end:(J,j)=>j>2.3,fadeOut:(J,j)=>An((j-2)/.3),next:X}}function L(){let X=m("junction"),k=_.slice(0,3),J=k.map(j=>o.find(dt=>dt.id===j).track);return X.configure(J),{kind:"junction",sc:X,p:null,START:-22,opts:k,names:J,end:j=>j>X.L+28,fadeOut:j=>An((j-X.L-10)/16),hold:{at:X.hold.at,kind:"pick"},next:"JUNCTION"}}function g(X){let k=m(dr[X]),J=o.find(j=>j.id===X);return{kind:"scene",id:X,it:J,sc:k,p:k.p,START:k.START,hold:k.hold||null,end:j=>j>k.L+28,fadeOut:j=>An((j-k.L-10)/16),next:J.track.toUpperCase()}}function w(){return _.length?_.length===1?[I(T(_[0]).toUpperCase()),g(_[0])]:[I("JUNCTION"),L()]:[I("THE END"),R()]}let T=X=>o.find(k=>k.id===X).track,v=[];function A(X){y=X,y.t=0,C=!y.hold,P=new Set,y.p==null&&y.sc&&(y.p=y.sc.p),f.clearHits(),s.prompt(null),s.choice(null),s.icap(null);let k=f.state;y.kind==="junction"?(k.options=y.names,k.pick=null,k.routeTitle="ROUTE \xB7 JUNCTION",k.routeNote="SELECT A TRACK",s.led("Junction ahead: choose a track")):y.kind==="scene"?(k.options=[],k.routeTitle=`ROUTE \xB7 ${y.it.track.toUpperCase()}`,k.routeNote=y.it.h.toUpperCase(),s.led(`${y.it.track} line`)):y.kind==="depart"?(k.options=[],k.routeTitle="ROUTE \xB7 WATERLOO",k.routeNote="DEPARTURE",s.led(`${r[h].name}: departure`)):y.kind==="tunnel"?(k.options=[],s.led(y.next?`Tunnel \xB7 next: ${y.next}`:"Tunnel")):y.kind==="arrive"&&(k.options=[],k.routeTitle="ROUTE \xB7 THE END",k.routeNote="ARRIVING",s.led(`Now arriving: ${r[c].name}`)),k.next=y.next||"";let J=y.p?Math.max(...[0,2,4,8,12,16,20,24].map(j=>y.p.v(j))):0;if(k.limit=Math.max(30,Math.ceil(J*3.6/10)*10+20),y.sc&&y.sc.scene&&!y.compiled){try{i.compile(y.sc.scene,t)}catch{}y.compiled=!0}}function N(){if(!v.length)if(y.kind==="depart")v=[I("JUNCTION"),L()];else if(y.kind==="junction"){let X=y.opts[y.pick];_=_.filter(k=>k!==X),v=[I(T(X).toUpperCase()),g(X)]}else y.kind==="scene"&&(v=w());v.length&&A(v.shift())}function D(){!y||!y.hold||C||y.hold.kind!=="pick"&&(C=!0,s.prompt(null))}function z(X){!y||y.kind!=="junction"||C||X<0||X>=y.opts.length||(y.pick=X,C=!0,y.sc.choose(X),f.state.pick=X,f.state.routeNote=`ROUTE SET: ${y.names[X].toUpperCase()}`,s.choice(null),s.led(`Route set: ${y.names[X]}`),m(dr[y.opts[X]]),m("tunnel"))}let F=new Nn(0,0,0,"YXZ"),H=0,O=60;function W(X,k,J){if(S+=X,!y)return;let j=y.hold;j&&!C&&y.t+X>=j.at?y.t<j.at&&(y.t=j.at,j.kind==="pick"?s.choice(y.names,z):s.prompt(j.text,D)):y.t+=X;let dt=y.t,V=y.p,K=y.START+V.s(dt),xt=V.v(dt),pt=V.v(dt+.25)-xt,ft=f.state;ft.speed=xt,ft.notch=pt>.05?rn(Math.round(pt*6),1,5):0,ft.brake=pt<-.05?rn(Math.round(-pt*5),1,4):xt<.3?6:0,ft.signal=y.kind==="junction"&&!C?"STOP":"CLEAR",ft.progress=y.kind==="junction"?rn((K+22)/(y.sc.L*.5),0,1):.5,s.speed(xt);let bt,tt=0,Mt=[0,0],vt=0;if(y.world){bt=e.scene;let Et=y.trainZ(K);if(n.group.position.z=Et,n.shell.visible=!1,n.inside.mySeat.visible=!1,n.group.visible=!1,t.position.set(0,X_,Et+kh),y.kind==="arrive"){let Yt=y.T-dt;Mt=[-10*An((3-Yt)/3),4*An((3-Yt)/3)],dt>=y.T&&!y.stopped&&(y.stopped=!0,l())}}else{let Et=y.sc;bt=Et.scene;let Yt=Et.x(K),Ht=Et.x(K+.5)-Et.x(K-.5);if(tt=-Math.atan(Ht),t.position.set(Yt,rs,-K),Mt=Et.look(dt,K),Mt=[rn(Mt[0],-24,24),rn(Mt[1],-8,16)],Et.update(dt,K,S),Et.hits)for(let Bt of Et.hits)!P.has(Bt)&&dt>=Bt.t&&(P.add(Bt),Bt.c!==!1&&f.hit(Bt.u,Bt.v,S));if(y.kind==="scene"){let[Bt,Z]=Et.caption||[0,0];s.icap(dt>Bt&&dt<Z?y.it:null)}}y.fadeOut&&(vt=Math.max(vt,y.fadeOut(K,dt))),vt=Math.max(vt,1-An(dt/q_)),y.kind==="depart"&&(vt=Math.max(y.fadeOut(K,dt),1-An(S/.8)));let ut=t.aspect;O=ut<.9?78:ut<1.3?68:58,Math.abs(t.fov-O)>.001&&(t.fov=O,t.updateProjectionMatrix()),u.fov=O,u.aspect=ut,u.updateProjectionMatrix();let St=zn.degToRad(Mt[0]),Ft=zn.degToRad(Mt[1]-1.5);if(F.set(Ft,tt+St,0),t.quaternion.setFromEuler(F),F.set(Ft,St,0),u.quaternion.setFromEuler(F),window.__eyeOff){let Et=window.__eyeOff;t.position.x+=Et[0],t.position.y+=Et[1],t.position.z+=Et[2],F.set(zn.degToRad(Et[3]),zn.degToRad(Et[4]||0),0),t.quaternion.setFromEuler(F),f.root.visible=!1}t.updateMatrixWorld(!0),y.world&&e.update(k,X,t),i.render(bt,t),i.autoClear=!1,vt>.001&&(M.material.opacity=rn(vt,0,1),i.render(d,p)),i.clearDepth(),f.update(S),i.render(f.scene,u),i.autoClear=!0,H=xt,y.end(K,dt)&&N()}return{start(){S=0,_=o.map(X=>X.id).filter(X=>dr[X]),v=[],A(E())},cab:f,frame:W,release:D,choose:z,holding:()=>!!(y&&y.hold&&!C&&y.t>=y.hold.at),holdKind:()=>y&&y.hold?y.hold.kind:null,seg:()=>y,debug(X,k,J){if(S=5,v=[],X==="depart")A(E());else if(X==="arrive")A(R());else if(X==="tunnel")A(I("JUNCTION"));else if(X==="junction")A(L()),J!=null&&J!==""&&(y.t=y.hold.at,z(parseInt(J,10)));else{let j=Object.keys(dr).find(dt=>dr[dt]===X);A(g(j)),y.hold&&J==="go"&&(y.t=y.hold.at,C=!0)}y.hold&&!C&&k>=y.hold.at?(y.t=y.hold.at,y.hold.kind==="pick"?s.choice(y.names,z):s.prompt(y.hold.text,D)):y.t=k}}}var Be=(i,t,e)=>new Y(i,t,e),Vn=i=>Mi(i)-Tt.DOOR_Z,Wl=Be(-.82,2.5,mo+.12),$d=Be(-5,2.44,mo-1.6),Y_=Be(-2,2.4,0),Z_=[[0,Be(6.2,2.77,Tt.DOOR_Z+.4),Be(-2,2.4,Tt.DOOR_Z)],[.2,Be(2.6,2.77,Tt.DOOR_Z),Be(-6,2.55,Tt.DOOR_Z)],[.34,Be(1,2.8,Tt.DOOR_Z),Be(-.4,2.7,Tt.DOOR_Z-6)],[.47,Be(.15,2.8,50),Be(0,2.68,40)],[.64,Be(0,2.8,47.2),Be(-.2,2.6,38)],[.82,Be(-.3,2.7,mo+.5),Be(-3.5,2.55,mo-1.8)],[1,Wl.clone(),$d.clone()]],Yd=Be(6.2,2.77,.4),Zd=Be(-12,2.5,-4.5);function Kv({root:i,stops:t,interests:e=[],onExit:n,debug:s}){Nh(t);let r=t.length,o=r-1;md(t);let a=$_(i,t),l=Ld(t[0].name,t[o].name),c=new Ll({antialias:!0,powerPreference:"high-performance"}),h=Math.min(window.devicePixelRatio||1,2);c.setPixelRatio(h),c.setSize(i.clientWidth,i.clientHeight),c.toneMapping=Yn,c.outputColorSpace=pn,c.localClippingEnabled=!0,c.domElement.className="t3-gl",i.insertBefore(c.domElement,i.firstChild);let f=new hn(55,i.clientWidth/i.clientHeight,.12,12e3),u=pd(),d=Ad(t),p=yd();d.scene.add(p.group),d.scene.add(f);let M=o-1,x=1/0,m=qd({renderer:c,camera:f,world:d,train:p,ui:a,stops:t,interests:e,zStop:Vn,onArrive:()=>{P=o,a.led(t[o].name),a.route(o,o),a.card(o,null)}}),_="hall",y=0,S=0,C=!1,P=0,E=null,R=!1,I=0,L=0,g=55,w=null,T=0,v=1/0,A=!1,N=!1,D=!1,z=1/0,F=()=>f.aspect<.9?75:60,H=Vn(0)+360;function O(){let Q=f.aspect;f.fov=Q<.9?68:55,f.updateProjectionMatrix();let et=Math.atan(Math.tan(zn.degToRad(f.fov/2))*Q),mt=rn((Ze.BOARD_W/2+.8)/Math.tan(et)/.66,29,62);L=Ze.BOARD_Z+mt,I=Math.min(L+40,37.5),g=f.fov}function W(){let Q=f.position.z,et=Math.atan2(Ze.BOARD_Y-.4-1.7,Q-Ze.BOARD_Z)*180/Math.PI;w=Pd(Q,et,Yd,Zd),H=Vn(0)+360,X(0),p.shell.visible=!0,p.inside.mySeat.visible=!0,p.group.position.z=H,d.setWell(!0)}function X(Q){p.setDoor(Q),d.setGate(Q)}function k(Q,et=0){_=Q,y=et,a.phase(Q)}let J=Be(0,0,0),j=Be(0,0,0);function dt(Q,et){let mt=0;for(;mt<Q.length-2&&et>Q[mt+1][0];)mt++;let yt=Q[Math.max(0,mt-1)],ot=Q[mt],at=Q[mt+1],_t=Q[Math.min(Q.length-1,mt+2)],q=rn((et-ot[0])/(at[0]-ot[0]),0,1),gt=ht=>{let Pt=yt[ht],wt=ot[ht],Rt=at[ht],Gt=_t[ht],me=q*q,At=me*q;return Be(.5*(2*wt.x+(-Pt.x+Rt.x)*q+(2*Pt.x-5*wt.x+4*Rt.x-Gt.x)*me+(-Pt.x+3*wt.x-3*Rt.x+Gt.x)*At),.5*(2*wt.y+(-Pt.y+Rt.y)*q+(2*Pt.y-5*wt.y+4*Rt.y-Gt.y)*me+(-Pt.y+3*wt.y-3*Rt.y+Gt.y)*At),.5*(2*wt.z+(-Pt.z+Rt.z)*q+(2*Pt.z-5*wt.z+4*Rt.z-Gt.z)*me+(-Pt.z+3*wt.z-3*Rt.z+Gt.z)*At))};return[gt(1),gt(2)]}function V(Q){let et=rn(Q/10,50,89),mt=rn(et/16,3.2,5.5),yt=rn(et/13,4.2,6.8),ot=.5*et*mt,at=.5*et*yt;if(ot+at>Q){let _t=Math.sqrt(2*Q/(mt/et+yt/et));return{D:Q,vmax:_t,ta:mt*_t/et,td:yt*_t/et,tc:0,total:(mt+yt)*_t/et}}return{D:Q,vmax:et,ta:mt,td:yt,tc:(Q-ot-at)/et,total:mt+yt+(Q-ot-at)/et}}function K(Q,et){let{vmax:mt,ta:yt,td:ot,tc:at}=Q;if(et<=0)return 0;if(et<yt)return .5*mt/yt*et*et;let _t=.5*mt*yt;if(et<yt+at)return _t+mt*(et-yt);let q=Math.min(et-yt-at,ot);return _t+mt*at+mt*q-.5*mt/ot*q*q}function xt(Q,et){let{vmax:mt,ta:yt,td:ot,tc:at}=Q;return et<=0?0:et<yt?mt*et/yt:et<yt+at?mt:Math.max(0,mt*(1-(et-yt-at)/ot))}function pt(Q){if(E||_!=="ride"||Q!==P+1||Q>o)return;let et=Math.abs(Vn(Q)-Vn(P)),mt=V(et);E={from:P,to:Q,p:mt,t:0,arriving:!1},a.card(null),a.pins(null),a.route(P,Q),a.led(`Next stop: ${t[Q].name}`)}function ft(){let Q=t[P];a.led(Q.name),a.card(P,P<o?t[P+1]:null,P===M?"Into the driver\u2019s cab \u2192":null),a.route(P,P),a.pins(d.pins(P).length?(Q.facts||[]).slice(0,d.pins(P).length):null)}let bt=performance.now(),tt=0,Mt=0,vt=Be(0,0,0),ut=u.gates.slot.clone().add(Be(0,0,Ze.GATE_Z));function St(Q){if(R)return;let et=Math.min(.05,(Q-bt)/1e3);bt=Q;let mt=C?0:et;S+=mt,y+=mt;let yt=u.scene;if(_==="hall")f.position.set(0,1.7,I),j.set(0,Ze.BOARD_Y-.4,Ze.BOARD_Z),f.lookAt(j),y>.4&&!a.flapped&&(u.board.flap(S),a.flapped=!0),y>2&&(W(),k("gate"));else if(_==="gate"){T<w.tStop?T=Math.min(w.tStop,T+mt):S>=v+2.6&&(T+=mt);let at=T<w.tStop?T-w.tStop:v===1/0?0:S-v,_t=w.at(T),q=_t.s>=w.sCut;if(!A&&T>=w.tStop-.9&&w.tStop<w.T&&(A=!0,l.show(!0,!1,S),a.prompt("Insert your ticket",()=>Yt())),q)yt=d.scene,f.position.copy(ld(_t.pos)),j.copy(cd(_t.dir)).add(f.position);else{f.position.set(_t.pos.x,_t.pos.y,_t.pos.z+Ze.Z0);let ht=Hn((at+1.4)/1.2)*(1-Hn((at-2.2)/1));vt.copy(ut).sub(f.position).normalize(),j.copy(_t.dir).lerp(vt,(f.aspect<.9?.95:.5)*ht).normalize().add(f.position)}f.lookAt(j);let gt=q?Rd(g,F(),Hn((_t.s-w.sCut)/Math.max(1,w.sEsc-w.sCut))):g;Math.abs(f.fov-gt)>1e-4&&(f.fov=gt,f.updateProjectionMatrix()),u.gates.open(v===1/0?0:An((at-1.3)/.7)),p.group.position.z=H,_t.done&&k("platform")}if(_==="platform"||_==="board"){if(yt=d.scene,_==="platform"){let _t=rn((y-2.3)/8.6,0,1);H=Vn(0)+360*Math.pow(1-_t,3);let q=H;f.position.copy(Yd);let gt=Be(1.2,2.1,70),ht=Hn((y-1.7)/1.6);J.lerpVectors(Zd,gt,ht),J.lerp(Y_,Hn((22-q)/34)),f.lookAt(J),y>2.3+8.6+.2&&X(An((y-2.3-8.6-.2)/1.2)),y>2.3+8.6+1.5&&!N&&(N=!0,a.prompt("Board the train",()=>Ht()))}else{H=Vn(0),X(y<4?1:1-An((y-5.2)/1));let ot=z===1/0?.82*Hn(y/5.2):.82+.18*Hn((S-z)/1.6);y>5.3&&!D&&(D=!0,a.prompt("Take a seat",()=>Bt()));let[at,_t]=dt(Z_,ot);p.shell.visible=ot<.5,p.inside.mySeat.visible=ot<.9,f.position.set(at.x,at.y,at.z+H),f.lookAt(_t.x,_t.y,_t.z+H),S-z>1.8&&(k("ride"),d.setWell(!1),P=0,a.led(`Next stop: ${t[1].name}`),a.rideIn(),Et=C?1/0:S+1.4)}p.group.position.z=H}if(_==="ride"){yt=d.scene,!E&&P===0&&S>=Et&&(Et=1/0,pt(1));let ot=0;if(E){E.t+=mt;let _t=K(E.p,E.t);ot=xt(E.p,E.t),H=Vn(E.from)-_t,E.p.total-E.t<5&&!E.arriving&&(E.arriving=!0,a.led(`Now arriving: ${t[E.to].name}`)),E.t>=E.p.total&&(P=E.to,H=Vn(P),E=null,ft())}p.group.position.z=H,p.shell.visible=!1,p.inside.mySeat.visible=!1,f.position.set(Wl.x,Wl.y,Wl.z+H),J.copy($d),J.z+=H;let at=Math.abs(H-Vn(0));J.y+=1.5*An((at-60)/160)*(1-An((at-380)/260)),f.lookAt(J),a.speed(ot),S>=x&&(x=1/0,k("cab"),a.card(null),a.pins(null),a.route(M,o),a.fade(!1),m.start())}if(_==="cab"){m.frame(mt,S,i),Ft(et),it=requestAnimationFrame(St);return}if(p.inside.update(S),yt===u.scene?u.update(S,mt):d.update(S,mt,f),c.render(yt,f),(_==="hall"||_==="gate"||_==="platform"||_==="board")&&(f.updateMatrixWorld(),l.update(f,S),l.visible()&&(c.autoClear=!1,c.clearDepth(),c.render(l.scene,f),c.autoClear=!0)),_==="ride"&&!E&&a.pinsOn()){let ot=i.clientWidth,at=i.clientHeight;a.placePins(d.pins(P).map(_t=>(vt.copy(_t).project(f),vt.z<1&&Math.abs(vt.x)<.96&&Math.abs(vt.y)<.92?[(vt.x+1)/2*ot,(1-vt.y)/2*at]:null)))}Ft(et),it=requestAnimationFrame(St)}function Ft(Q){Mt++,!C&&Mt>30&&(Q>.034?tt++:tt=Math.max(0,tt-1),tt>40&&h>1&&(h=Math.max(1,h-.25),c.setPixelRatio(h),tt=0))}let Et=1/0;function Yt(){_!=="gate"||v!==1/0||(a.prompt(null),v=S,l.gate({t0:S,slot:ut,dir:Be(0,-.14,-1).normalize(),up:Be(0,1,0)}))}function Ht(){_==="platform"&&(a.prompt(null),l.show(!1,!1,S),k("board"))}function Bt(){_!=="board"||z!==1/0||(a.prompt(null),z=S)}function Z(){_!=="ride"||E||x!==1/0||(P===M?(x=S+.7,a.card(null),a.pins(null),a.fade(!0)):P<M&&pt(P+1))}let ve=0,ue=0;function Kt(Q){if(_==="ride"){if(Q.preventDefault(),E||performance.now()<ue){ve=0;return}ve+=Q.deltaY*(Q.deltaMode===1?16:1),ve>60?(ve=0,ue=performance.now()+900,Z()):ve<0&&(ve=0)}}i.addEventListener("wheel",Kt,{passive:!1});let It=null,Ce=null;i.addEventListener("touchstart",Q=>{let et=Q.touches[0];Ce=et.clientX,It=et.clientY},{passive:!0}),i.addEventListener("touchend",Q=>{if(Ce==null||_!=="ride")return;if(Q.target&&Q.target.closest&&Q.target.closest("button,a,.t3-card")){Ce=It=null;return}let et=Q.changedTouches[0],mt=et.clientX-Ce,yt=et.clientY-It;Ce=It=null,(Math.abs(mt)>Math.abs(yt)?-mt:-yt)>50&&Z()},{passive:!0});function Zt(Q){if(Q.key==="Escape"){Q.preventDefault(),U();return}let et=Q.target&&Q.target.closest&&Q.target.closest("button,a");_==="ride"?["ArrowRight","ArrowDown","PageDown"," "].includes(Q.key)&&!(et&&Q.key===" ")&&(Q.preventDefault(),Z()):_==="cab"&&/^[1-3]$/.test(Q.key)&&(Q.preventDefault(),m.choose(parseInt(Q.key,10)-1)),(Q.key==="Enter"||Q.key===" "&&_==="cab")&&!et&&a.act()&&Q.preventDefault()}i.addEventListener("keydown",Zt);function ie(){let Q=i.clientWidth,et=i.clientHeight;f.aspect=Q/et,c.setSize(Q,et),_==="hall"||_==="gate"?O():(f.fov=F(),f.updateProjectionMatrix())}window.addEventListener("resize",ie);function G(){bt=performance.now()}document.addEventListener("visibilitychange",G),a.on({next:Z,exit:()=>U(),ledText:Q=>p.inside.setLed(Q)});function U(){n&&n()}if(O(),f.position.set(0,1.7,I),f.lookAt(0,Ze.BOARD_Y,Ze.BOARD_Z),a.phase("hall"),s){window.__dbg={world:d,hall:u,train:p,cabRide:m,camera:f},window.__trainInfo=()=>({calls:c.info.render.calls,tris:c.info.render.triangles,lines:c.info.render.lines,pr:c.getPixelRatio()});let[Q,et,mt]=s.split(":"),yt=parseFloat(et)||0;C=!0,S=yt+3;let ot=()=>{f.fov=F(),f.updateProjectionMatrix()},at=s.split(":")[3];if(Q==="hall")k("hall",Math.min(yt,1.9));else if(Q==="gate")W(),k("gate",0),mt==="1"?(T=w.tStop,A=!0,l.show(!0,!0,S),v=S-yt,l.gate({t0:v,slot:ut,dir:Be(0,-.14,-1).normalize(),up:Be(0,1,0)}),yt>2.6&&(T+=yt-2.6)):(T=yt,yt>=w.tStop-.9&&(A=!0,l.show(!0,!0,S),a.prompt("Insert your ticket",()=>Yt())));else if(Q==="platform")l.show(!0,!0,S),W(),ot(),k("platform",yt);else if(Q==="board")ot(),k("board",yt),mt==="1"&&(D=!0,z=S-yt,y=6);else if(Q==="ride"||Q==="station"){ot(),k("ride"),a.rideIn();let _t=parseInt(mt||"1",10);if(Q==="station")P=_t,H=Vn(_t),ft();else{P=_t-1;let q=V(Math.abs(Vn(_t)-Vn(_t-1)));E={from:_t-1,to:_t,p:q,t:yt,arriving:!1},a.led(`Next stop: ${t[_t].name}`),a.route(_t-1,_t)}}else Q==="cab"&&(ot(),k("cab"),a.route(M,o),m.debug(et||"depart",parseFloat(mt)||0,at));u.board.flap(-10),a.flapped=!0}let it=requestAnimationFrame(St);return setTimeout(()=>{try{i.focus({preventScroll:!0})}catch{i.focus()}},50),function(){R=!0,cancelAnimationFrame(it),window.removeEventListener("resize",ie),document.removeEventListener("visibilitychange",G),i.removeEventListener("wheel",Kt),i.removeEventListener("keydown",Zt),c.dispose(),c.forceContextLoss&&c.forceContextLoss(),a.destroy()}}function Ie(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n}function $_(i,t){let e=t.length-1,n={},s=Ie("div","t3-ui");i.appendChild(s);let r=Ie("div","t3-top"),o=Ie("div","t3-led");o.setAttribute("aria-live","polite");let a=Ie("div","t3-ledin");o.appendChild(a);let l=Ie("button","t3-exit","Back to the site");l.type="button",l.addEventListener("click",()=>n.exit()),r.append(o,l),s.appendChild(r);let c=Ie("button","t3-prompt");c.type="button",s.appendChild(c);let h=null;c.addEventListener("click",()=>h&&h());let f=Ie("div","t3-choice");f.setAttribute("role","group"),f.setAttribute("aria-label","Choose a track"),s.appendChild(f);let u=Ie("div","t3-pins");s.appendChild(u);let d=Ie("div","t3-card");s.appendChild(d);let p=Ie("div","t3-route");p.setAttribute("aria-hidden","true");let M=t.map(g=>{let w=Ie("span","t3-stop");return w.innerHTML=`<i></i><span>${g.name}</span>`,p.appendChild(w),w});s.appendChild(p);let x=Ie("div","t3-rhint","Scroll, swipe or press \u2192 for the next stop");s.appendChild(x);let m=Ie("div","t3-spd");m.innerHTML="<b>0</b><span>km/h</span>",s.appendChild(m);let _=Ie("div","t3-icap");_.innerHTML="<span></span><p></p>",s.appendChild(_);let y=Ie("div","t3-fade");s.appendChild(y);let S=[],C=[],P=null,E=null,R=null;function I(g){if(!P||P[g]){S[g]&&S[g].classList.add("pulse");return}P[g]=!0,S[g]&&S[g].classList.add("done"),C[g]&&(C[g].classList.add("open"),C[g].setAttribute("aria-expanded","true"));let w=P.filter(Boolean).length;E&&(E.textContent=w===P.length?"All found":`${w} of ${P.length} found`)}return{flapped:!1,on(g){Object.assign(n,g)},phase(g){i.setAttribute("data-phase",g)},prompt(g,w){if(h=w||null,!g){c.classList.remove("in");return}c.textContent=g,c.classList.add("in"),setTimeout(()=>{try{c.focus({preventScroll:!0})}catch{}},60)},act(){return!h||!c.classList.contains("in")?!1:(h(),!0)},choice(g,w){if(f.innerHTML="",!g){f.classList.remove("in");return}f.appendChild(Ie("p","t3-chead","Junction ahead \xB7 choose a track"));let T=Ie("div","t3-crow");g.forEach((v,A)=>{let N=Ie("button","t3-cbtn");N.type="button",N.innerHTML="<em></em><span></span>",N.firstChild.textContent=`0${A+1}`,N.lastChild.textContent=v,N.addEventListener("click",()=>w(A)),T.appendChild(N)}),f.appendChild(T),f.classList.remove("in"),f.offsetWidth,f.classList.add("in"),setTimeout(()=>{try{T.firstChild.focus({preventScroll:!0})}catch{}},60)},fade(g){y.classList.toggle("in",g)},rideIn(){i.setAttribute("data-phase","ride")},led(g){n.ledText&&n.ledText(g),a.textContent=g,o.classList.remove("in"),o.offsetWidth,o.classList.add("in")},speed(g){m.firstChild.textContent=Math.round(g*3.6),m.classList.toggle("in",g>1)},route(g,w){M.forEach((T,v)=>{T.classList.toggle("here",v===g&&g===w),T.classList.toggle("past",v<Math.min(g,w)||g===w&&v<g),T.classList.toggle("to",v===w&&g!==w)}),p.classList.add("in")},icap(g){let w=g?g.id:null;if(w!==R){if(R=w,!g){_.classList.remove("in");return}_.firstChild.textContent=g.h,_.lastChild.textContent=g.t,_.classList.add("in")}},card(g,w,T){if(g==null){d.classList.remove("in");return}x.style.visibility=w?"":"hidden";let v=t[g],A=v.facts||[];if(d.innerHTML="",d.appendChild(Ie("p","t3-k",v.kick)),d.appendChild(Ie("h2","",v.h||v.name)),C=[],P=A.length?A.map(()=>!1):null,E=null,A.length){let D=Ie("div","t3-fhead");D.appendChild(Ie("span","","Tap the numbers out the window")),E=Ie("b","",`0 of ${A.length} found`),D.appendChild(E),d.appendChild(D);let z=Ie("ol","t3-facts");A.forEach(([F,H,O],W)=>{let X=Ie("li"),k=Ie("button","t3-fact");k.type="button",k.setAttribute("aria-expanded","false"),k.innerHTML=`<em>0${W+1}</em><strong></strong>${H?"<small></small>":""}${O?"<span></span>":""}`,k.querySelector("strong").textContent=F,H&&(k.querySelector("small").textContent=H),O&&(k.querySelector("span").textContent=O),k.addEventListener("click",()=>I(W)),X.appendChild(k),z.appendChild(X),C.push(k)}),d.appendChild(z)}else if(v.chips&&v.chips.length){let D=Ie("div","t3-chips");v.chips.forEach(z=>D.appendChild(Ie("span","",z))),d.appendChild(D)}let N=Ie("div","t3-btns");if(v.go&&v.go[2]){let D=Ie("a","t3-btn ghost",v.go[0]);D.href=v.go[1],D.target="_blank",D.rel="noopener",N.appendChild(D)}if(w){let D=Ie("button","t3-btn solid",T||`Next stop: ${w.name} \u2192`);D.type="button",D.addEventListener("click",()=>n.next()),N.appendChild(D)}else{let D=Ie("button","t3-btn solid","Back to the site");D.type="button",D.addEventListener("click",()=>n.exit()),N.appendChild(D)}d.appendChild(N),d.classList.remove("in"),d.offsetWidth,d.classList.add("in")},pins(g){if(u.innerHTML="",S=[],!g){u.classList.remove("in");return}g.forEach(([w],T)=>{let v=Ie("button","t3-pin",String(T+1));v.type="button",v.setAttribute("aria-label",`Show ${w}`),v.addEventListener("click",()=>I(T)),u.appendChild(v),S.push(v)}),u.classList.add("in")},pinsOn(){return S.length>0},placePins(g){S.forEach((w,T)=>{let v=g[T];if(!v){w.style.visibility="hidden";return}w.style.visibility="",w.style.transform=`translate(${v[0].toFixed(1)}px, ${v[1].toFixed(1)}px)`})},destroy(){s.remove()}}}export{Kv as start};
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
