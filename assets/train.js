var Wa="187";var Gu=0,Lc=1,ku=2;var no=1,Vu=2,sr=3,ts=0,Ke=1,We=2,gs=0,es=1,ns=2,Dc=3,Nc=4,Wu=5;var xs=100,Xu=101,qu=102,Yu=103,Zu=104,$u=200,Ju=201,Ku=202,Qu=203,Oc=204,Uc=205,ju=206,tf=207,ef=208,nf=209,sf=210,rf=211,of=212,af=213,lf=214,oa=0,aa=1,la=2,Vs=3,ca=4,ha=5,ua=6,fa=7,Fc=0,cf=1,hf=2,Yn=0,Bc=1,zc=2,Hc=3,Gc=4,kc=5,Vc=6,Wc=7;var Xc=300,_s=301,rr=302,Xa=303,qa=304,Ws=1e3,fi=1001,da=1002,fn=1003,uf=1004;var io=1005;var En=1006,Ya=1007;var Ni=1008;var Fn=1009,qc=1010,Yc=1011,or=1012,Za=1013,si=1014,ri=1015,oi=1016,$a=1017,Ja=1018,ys=1020,Zc=35902,$c=35899,Jc=1021,Kc=1022,ai=1023,Ii=1026,Oi=1027,Qc=1028,Ka=1029,is=1030,Qa=1031;var ja=1033,so=33776,ro=33777,oo=33778,ao=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37488,ll=37489,lo=37490,cl=37491,hl=37808,ul=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,xl=37815,_l=37816,yl=37817,Ml=37818,vl=37819,Sl=37820,bl=37821,El=36492,Tl=36494,wl=36495,Al=36283,Rl=36284,co=36285,Cl=36286;var Cr=2300,pa=2301,sa=2302,vc=2303,Sc=2400,bc=2401,Ec=2402;var ff=3200;var jc=0,df=1,Ui="",pn="srgb",Pr="srgb-linear",Ir="linear",Oe="srgb";var ra=7680;var pf=519,mf=512,gf=513,xf=514,th=515,_f=516,yf=517,eh=518,nh=519,ih=35044;var sh="300 es",Xn=2e3,Lr=2001;function ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=Dr("canvas");return i.style.display="block",i}var su={},Xs=null;function Nr(...i){let t="THREE."+i.shift();Xs?Xs("log",t,...i):console.log(t,...i)}function vf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=vf(i);let t="THREE."+i.shift();if(Xs)Xs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=vf(i);let t="THREE."+i.shift();if(Xs)Xs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Tr(...i){let t=i.join(" ");t in su||(su[t]=!0,ce(...i))}function Sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bf={[oa]:oa,[la]:ua,[ca]:ca,[Vs]:ha,[aa]:aa,[ua]:la,[fa]:fa,[ha]:Vs},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=1234567,Gs=Math.PI/180,qs=180/Math.PI;function Fi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function rh(i,t){return(i%t+t)%t}function hd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ud(i,t,e){return i!==t?(e-i)/(t-i):0}function wr(i,t,e){return(1-e)*i+e*t}function fd(i,t,e,n){return wr(i,t,1-Math.exp(-e*n))}function dd(i,t=1){return t-Math.abs(rh(i,t*2)-t)}function pd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function md(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function gd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xd(i,t){return i+Math.random()*(t-i)}function _d(i){return i*(.5-Math.random())}function yd(i){i!==void 0&&(ru=i);let t=ru+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Md(i){return i*Gs}function vd(i){return i*qs}function Sd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function oh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ah(i,t){if(t.constructor===Float32Array)return i;let e=Pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function lh(i,t){if(t.constructor===Float32Array)return i;let e=Pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bn={DEG2RAD:Gs,RAD2DEG:qs,generateUUID:Fi,clamp:Ee,euclideanModulo:rh,mapLinear:hd,inverseLerp:ud,lerp:wr,damp:fd,pingpong:dd,smoothstep:pd,smootherstep:md,randInt:gd,randFloat:xd,randFloatSpread:_d,seededRandom:yd,degToRad:Md,radToDeg:vd,isPowerOfTwo:Sd,ceilPowerOfTwo:bd,floorPowerOfTwo:oh,setQuaternionFromProperEuler:Ed,normalize:lh,denormalize:ah},ph=class ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ph.prototype.isVector2=!0;var Ct=ph,tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],S=r[o+3];if(u!==S||l!==d||c!==f||h!==p){let x=l*d+c*f+h*p+u*S;x<0&&(d=-d,f=-f,p=-p,S=-S,x=-x);let _=1-a;if(x<.9995){let M=Math.acos(x),y=Math.sin(M);_=Math.sin(_*M)/y,a=Math.sin(a*M)/y,l=l*_+d*a,c=c*_+f*a,h=h*_+p*a,u=u*_+S*a}else{l=l*_+d*a,c=c*_+f*a,h=h*_+p*a,u=u*_+S*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mh=class mh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mh.prototype.isVector3=!0;var Z=mh,Jl=new Z,ou=new tn,gh=class gh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],S=s[0],x=s[3],_=s[6],M=s[1],y=s[4],T=s[7],P=s[2],D=s[5],w=s[8];return r[0]=o*S+a*M+l*P,r[3]=o*x+a*y+l*D,r[6]=o*_+a*T+l*w,r[1]=c*S+h*M+u*P,r[4]=c*x+h*y+u*D,r[7]=c*_+h*T+u*w,r[2]=d*S+f*M+p*P,r[5]=d*x+f*y+p*D,r[8]=d*_+f*T+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/p;return t[0]=u*S,t[1]=(s*c-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=d*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=f*S,t[7]=(n*l-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return Tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return Tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};gh.prototype.isMatrix3=!0;var me=gh,Kl=new me,au=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){let i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:au,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:au,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var Ce=Td();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Dr("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wd=0,Ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ql(s[o].image)):r.push(Ql(s[o]))}else r=Ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Ad=0,jl=new Z,Tn=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=En,o=Ni,a=ai,l=Fn,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Fi(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ws:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ws:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Xc;Tn.DEFAULT_ANISOTROPY=1;var xh=class xh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],S=l[2],x=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,T=(f+1)/2,P=(_+1)/2,D=(h+d)/4,w=(u+S)/4,R=(p+x)/4;return y>T&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=D/n,r=w/n):T>P?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=D/s,r=R/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=w/r,s=R/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-p)*(x-p)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(x-p)/M,this.y=(u-S)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xh.prototype.isVector4=!0;var Ye=xh,ga=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Or=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Va=class Va{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,S,x)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,S,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=f,_[7]=p,_[11]=S,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Va().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,S=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-S*c,e[9]=-a*l,e[2]=S-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,S=c*u;e[0]=d+S*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=S+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,S=c*u;e[0]=d-S*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=S-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,S=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+S,e[1]=l*u,e[5]=S*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,S=a*c;e[0]=l*h,e[4]=S-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-S*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,S=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+S,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=S*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rd,t,Cd)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ki.crossVectors(n,Pn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ki.crossVectors(n,Pn)),ki.normalize(),wo.crossVectors(Pn,ki),s[0]=ki.x,s[4]=wo.x,s[8]=Pn.x,s[1]=ki.y,s[5]=wo.y,s[9]=Pn.y,s[2]=ki.z,s[6]=wo.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],S=n[6],x=n[10],_=n[14],M=n[3],y=n[7],T=n[11],P=n[15],D=s[0],w=s[4],R=s[8],L=s[12],B=s[1],b=s[5],I=s[9],m=s[13],g=s[2],v=s[6],C=s[10],A=s[14],O=s[3],F=s[7],U=s[11],N=s[15];return r[0]=o*D+a*B+l*g+c*O,r[4]=o*w+a*b+l*v+c*F,r[8]=o*R+a*I+l*C+c*U,r[12]=o*L+a*m+l*A+c*N,r[1]=h*D+u*B+d*g+f*O,r[5]=h*w+u*b+d*v+f*F,r[9]=h*R+u*I+d*C+f*U,r[13]=h*L+u*m+d*A+f*N,r[2]=p*D+S*B+x*g+_*O,r[6]=p*w+S*b+x*v+_*F,r[10]=p*R+S*I+x*C+_*U,r[14]=p*L+S*m+x*A+_*N,r[3]=M*D+y*B+T*g+P*O,r[7]=M*w+y*b+T*v+P*F,r[11]=M*R+y*I+T*C+P*U,r[15]=M*L+y*m+T*A+P*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],S=t[7],x=t[11],_=t[15],M=l*f-c*d,y=a*f-c*u,T=a*d-l*u,P=o*f-c*h,D=o*d-l*h,w=o*u-a*h;return e*(S*M-x*y+_*T)-n*(p*M-x*P+_*D)+s*(p*y-S*P+_*w)-r*(p*T-S*D+x*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],S=t[13],x=t[14],_=t[15],M=e*a-n*o,y=e*l-s*o,T=e*c-r*o,P=n*l-s*a,D=n*c-r*a,w=s*c-r*l,R=h*S-u*p,L=h*x-d*p,B=h*_-f*p,b=u*x-d*S,I=u*_-f*S,m=d*_-f*x,g=M*m-y*I+T*b+P*B-D*L+w*R;if(g===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=(a*m-l*I+c*b)*v,t[1]=(s*I-n*m-r*b)*v,t[2]=(S*w-x*D+_*P)*v,t[3]=(d*D-u*w-f*P)*v,t[4]=(l*B-o*m-c*L)*v,t[5]=(e*m-s*B+r*L)*v,t[6]=(x*T-p*w-_*y)*v,t[7]=(h*w-d*T+f*y)*v,t[8]=(o*I-a*B+c*R)*v,t[9]=(n*B-e*I-r*R)*v,t[10]=(p*D-S*T+_*M)*v,t[11]=(u*T-h*D-f*M)*v,t[12]=(a*L-o*b-l*R)*v,t[13]=(e*b-n*L+s*R)*v,t[14]=(S*y-p*P-x*M)*v,t[15]=(h*P-u*y+d*M)*v,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,S=o*h,x=o*u,_=a*u,M=l*c,y=l*h,T=l*u,P=n.x,D=n.y,w=n.z;return s[0]=(1-(S+_))*P,s[1]=(f+T)*P,s[2]=(p-y)*P,s[3]=0,s[4]=(f-T)*D,s[5]=(1-(d+_))*D,s[6]=(x+M)*D,s[7]=0,s[8]=(p+y)*w,s[9]=(x-M)*w,s[10]=(1-(d+S))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,u=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,S;if(l)p=r/(o-r),S=o*r/(o-r);else if(a===Xn)p=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Lr)p=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,S;if(l)p=1/(o-r),S=o/(o-r);else if(a===Xn)p=-2/(o-r),S=-(o+r)/(o-r);else if(a===Lr)p=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Va.prototype.isMatrix4=!0;var Le=Va,Ts=new Z,jn=new Le,Rd=new Z(0,0,0),Cd=new Z(1,1,1),ki=new Z,wo=new Z,Pn=new Z,cu=new Le,hu=new tn,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pd=0,uu=new Z,ws=new tn,Ti=new Le,Ao=new Z,gr=new Z,Id=new Z,Ld=new tn,fu=new Z(1,0,0),du=new Z(0,1,0),pu=new Z(0,0,1),mu={type:"added"},Dd={type:"removed"},As={type:"childadded",child:null},tc={type:"childremoved",child:null},mn=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new Nn,n=new tn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new me}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ao.copy(t):Ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(gr,Ao,this.up):Ti.lookAt(Ao,gr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(Ti),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),As.child=t,this.dispatchEvent(As),As.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dd),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,Id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new Z(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ae=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nd={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let x=e.getJointPose(S,n),_=this._getHandJoint(c,S);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=rh(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ec(o,r,t+1/3),this.g=ec(o,r,t),this.b=ec(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=Ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return Ce.workingToColorSpace(Mn.copy(this),t),Math.round(Ee(Mn.r*255,0,255))*65536+Math.round(Ee(Mn.g*255,0,255))*256+Math.round(Ee(Mn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=pn){Ce.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Ro);let n=wr(Vi.h,Ro.h,e),s=wr(Vi.s,Ro.s,e),r=wr(Vi.l,Ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new he;he.NAMES=Ef;var ni=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new he(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gn=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new Z,wi=new Z,nc=new Z,Ai=new Z,Rs=new Z,Cs=new Z,gu=new Z,ic=new Z,sc=new Z,rc=new Z,oc=new Ye,ac=new Ye,lc=new Ye,ui=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),wi.subVectors(n,e),nc.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(wi),l=ti.dot(nc),c=wi.dot(wi),h=wi.dot(nc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return oc.setScalar(0),ac.setScalar(0),lc.setScalar(0),oc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,n),lc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(lc,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),wi.subVectors(t,e),ti.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ti.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Rs.subVectors(s,n),Cs.subVectors(r,n),ic.subVectors(t,n);let l=Rs.dot(ic),c=Cs.dot(ic);if(l<=0&&c<=0)return e.copy(n);sc.subVectors(t,s);let h=Rs.dot(sc),u=Cs.dot(sc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Rs,o);rc.subVectors(t,r);let f=Rs.dot(rc),p=Cs.dot(rc);if(p>=0&&f<=p)return e.copy(r);let S=f*c-l*p;if(S<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Cs,a);let x=h*p-f*u;if(x<=0&&u-h>=0&&f-p>=0)return gu.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(gu,a);let _=1/(x+S+d);return o=S*_,a=d*_,e.copy(n).addScaledVector(Rs,o).addScaledVector(Cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),Po.subVectors(this.max,xr),Ps.subVectors(t.a,xr),Is.subVectors(t.b,xr),Ls.subVectors(t.c,xr),Wi.subVectors(Is,Ps),Xi.subVectors(Ls,Is),hs.subVectors(Ps,Ls);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-hs.z,hs.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,hs.z,0,-hs.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-hs.y,hs.x,0];return!cc(e,Ps,Is,Ls,Po)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,Ps,Is,Ls,Po))?!1:(Io.crossVectors(Wi,Xi),e=[Io.x,Io.y,Io.z],cc(e,Ps,Is,Ls,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ei=new Z,Co=new Yi,Ps=new Z,Is=new Z,Ls=new Z,Wi=new Z,Xi=new Z,hs=new Z,xr=new Z,Po=new Z,Io=new Z,us=new Z;function cc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var je=new Z,Lo=new Ct,Od=0,Je=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ih,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=t!==void 0?Pl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ah(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lh(t,this.array)}};var Fr=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Br=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ud=new Yi,_r=new Z,hc=new Z,Zi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ud.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(hc)),this.expandByPoint(_r.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fd=0,Wn=new Le,uc=new mn,Ds=new Z,In=new Yi,yr=new Yi,hn=new Z,se=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?Br:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(In.min,yr.min),In.expandByPoint(hn),hn.addVectors(In.max,yr.max),In.expandByPoint(hn)):(In.expandByPoint(yr.min),In.expandByPoint(yr.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hn.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),hn.add(Ds)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new Z,l[L]=new Z;let h=new Z,u=new Z,d=new Z,f=new Ct,p=new Ct,S=new Ct,x=new Z,_=new Z;function M(L,B,b){c[L]=c[B]=c[b]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,B),d.fromBufferAttribute(n,b),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,B),S.fromBufferAttribute(r,b),u.sub(h),d.sub(h),p.sub(f),S.sub(f);let I=1/(p.x*S.y-S.x*p.y);isFinite(I)&&(x.copy(u).multiplyScalar(S.y).addScaledVector(d,-p.y).multiplyScalar(I),_.copy(d).multiplyScalar(p.x).addScaledVector(u,-S.x).multiplyScalar(I),a[L].add(x),a[B].add(x),a[b].add(x),l[L].add(_),l[B].add(_),l[b].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,B=y.length;L<B;++L){let b=y[L],I=b.start,m=b.count;for(let g=I,v=I+m;g<v;g+=3)M(t.getX(g+0),t.getX(g+1),t.getX(g+2))}let T=new Z,P=new Z,D=new Z,w=new Z;function R(L){D.fromBufferAttribute(s,L),w.copy(D);let B=a[L];T.copy(B),T.sub(D.multiplyScalar(D.dot(B))).normalize(),P.crossVectors(w,B);let I=P.dot(l[L])<0?-1:1;o.setXYZW(L,T.x,T.y,T.z,I)}for(let L=0,B=n.count;L<B;++L)c[L]&&R(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,h=new Z,u=new Z;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),S=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let S=0,x=l.length;S<x;S++){a.isInterleavedBufferAttribute?f=l[S]*a.data.stride+a.offset:f=l[S]*h;for(let _=0;_<h;_++)d[p++]=c[f++]}return new Je(d,h,u)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ih,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new Z,zr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Pl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ah(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lh(t,this.data.array)}},fc=new Z,Bd=new Z,zd=new me,Ln=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fc.subVectors(n,e).cross(Bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zd.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hd=0,mi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=es,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Uc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$s=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ns,Mr=new Z,Os=new Z,Us=new Z,Fs=new Ct,vr=new Ct,Tf=new Le,Do=new Z,Sr=new Z,No=new Z,_u=new Ct,dc=new Ct,yu=new Ct,Hr=class extends mn{constructor(t=new $s){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _a(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new zr(n,3,0,!1)),Ns.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Tf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Us.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Oo(Do.set(-.5,-.5,0),Us,o,Os,s,r),Oo(Sr.set(.5,-.5,0),Us,o,Os,s,r),Oo(No.set(.5,.5,0),Us,o,Os,s,r),_u.set(0,0),dc.set(1,0),yu.set(1,1);let a=t.ray.intersectTriangle(Do,Sr,No,!1,Mr);if(a===null&&(Oo(Sr.set(-.5,.5,0),Us,o,Os,s,r),dc.set(0,1),a=t.ray.intersectTriangle(Do,No,Sr,!1,Mr),a===null))return;let l=t.ray.origin.distanceTo(Mr);l<t.near||l>t.far||e.push({distance:l,point:Mr.clone(),uv:ui.getInterpolation(Mr,Do,Sr,No,_u,dc,yu,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Oo(i,t,e,n,s,r){Fs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(vr.x=r*Fs.x-s*Fs.y,vr.y=s*Fs.x+r*Fs.y):vr.copy(Fs),i.copy(t),i.x+=vr.x,i.y+=vr.y,i.applyMatrix4(Tf)}var Ci=new Z,pc=new Z,Uo=new Z,Fo=new Z,Js=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pc.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Fo.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Uo),a=Fo.dot(this.direction),l=-Fo.dot(Uo),c=Fo.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let S=1/h;u*=S,d*=S,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pc).addScaledVector(Uo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,S=e.y-o.y,x=e.z-o.z,_=n.x-o.x,M=n.y-o.y,y=n.z-o.z,T=Math.abs(l),P=Math.abs(c),D=Math.abs(h),w,R,L,B,b,I,m,g,v,C,A,O;if(T>=P&&T>=D?(L=l,I=u,v=p,O=_,l>=0?(w=c,R=h,B=d,b=f,m=S,g=x,C=M,A=y):(w=h,R=c,B=f,b=d,m=x,g=S,C=y,A=M)):P>=D?(L=c,I=d,v=S,O=M,c>=0?(w=h,R=l,B=f,b=u,m=x,g=p,C=y,A=_):(w=l,R=h,B=u,b=f,m=p,g=x,C=_,A=y)):(L=h,I=f,v=x,O=y,h>=0?(w=l,R=c,B=u,b=d,m=p,g=S,C=_,A=M):(w=c,R=l,B=d,b=u,m=S,g=p,C=M,A=_)),L===0)return null;let F=w/L,U=R/L,N=1/L,G=B-F*I,V=b-U*I,k=m-F*v,$=g-U*v,Q=C-F*O,lt=A-U*O,q=Q*$-lt*k,nt=G*lt-V*Q,bt=k*V-$*G;if(s){if(q<0||nt<0||bt<0)return null}else if((q<0||nt<0||bt<0)&&(q>0||nt>0||bt>0))return null;let _t=q+nt+bt;if(_t===0)return null;let Rt=N*(q*I+nt*v+bt*O);return(_t>0?Rt<0:Rt>0)?null:this.at(Rt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mu=new Le,fs=new Js,Bo=new Zi,vu=new Z,zo=new Z,Ho=new Z,Go=new Z,mc=new Z,ko=new Z,Su=new Z,Vo=new Z,Vt=class extends mn{constructor(t=new se,e=new re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(mc.fromBufferAttribute(u,t),o?ko.addScaledVector(mc,h):ko.addScaledVector(mc.sub(e),h))}e.add(ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(Bo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Bo,vu)===null||fs.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(Mu.copy(r).invert(),fs.copy(t.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,S=d.length;p<S;p++){let x=d[p],_=o[x.materialIndex],M=Math.max(x.start,f.start),y=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let T=M,P=y;T<P;T+=3){let D=a.getX(T),w=a.getX(T+1),R=a.getX(T+2);s=Wo(this,_,t,n,c,h,u,D,w,R),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let x=p,_=S;x<_;x+=3){let M=a.getX(x),y=a.getX(x+1),T=a.getX(x+2);s=Wo(this,o,t,n,c,h,u,M,y,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,S=d.length;p<S;p++){let x=d[p],_=o[x.materialIndex],M=Math.max(x.start,f.start),y=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let T=M,P=y;T<P;T+=3){let D=T,w=T+1,R=T+2;s=Wo(this,_,t,n,c,h,u,D,w,R),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let x=p,_=S;x<_;x+=3){let M=x,y=x+1,T=x+2;s=Wo(this,o,t,n,c,h,u,M,y,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Gd(i,t,e,n,s,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ts,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vo);return c<e.near||c>e.far?null:{distance:c,point:Vo.clone(),object:i}}function Wo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,zo),i.getVertexPosition(l,Ho),i.getVertexPosition(c,Go);let h=Gd(i,t,e,n,zo,Ho,Go,Su);if(h){let u=new Z;ui.getBarycoord(Su,zo,Ho,Go,u),s&&(h.uv=ui.getInterpolatedAttribute(s,a,l,c,u,new Ct)),r&&(h.uv1=ui.getInterpolatedAttribute(r,a,l,c,u,new Ct)),o&&(h.normal=ui.getInterpolatedAttribute(o,a,l,c,u,new Z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new Z,materialIndex:0};ui.getNormal(zo,Ho,Go,d.normal),h.face=d,h.barycoord=u}return h}var ya=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=fn,h=fn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=new Zi,kd=new Ct(.5,.5),Xo=new Z,ps=class{constructor(t=new Ln,e=new Ln,n=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],S=r[9],x=r[10],_=r[11],M=r[12],y=r[13],T=r[14],P=r[15];if(s[0].setComponents(c-o,f-h,_-p,P-M).normalize(),s[1].setComponents(c+o,f+h,_+p,P+M).normalize(),s[2].setComponents(c+a,f+u,_+S,P+y).normalize(),s[3].setComponents(c-a,f-u,_-S,P-y).normalize(),n)s[4].setComponents(l,d,x,T).normalize(),s[5].setComponents(c-l,f-d,_-x,P-T).normalize();else if(s[4].setComponents(c-l,f-d,_-x,P-T).normalize(),e===Xn)s[5].setComponents(c+l,f+d,_+x,P+T).normalize();else if(e===Lr)s[5].setComponents(l,d,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=kd.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xo.x=s.normal.x>0?t.max.x:t.min.x,Xo.y=s.normal.y>0?t.max.y:t.min.y,Xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Le,Ma=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Rn=class extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},va=new Z,Sa=new Z,Eu=new Le,br=new Js,qo=new Zi,gc=new Z,Tu=new Z,$i=class extends mn{constructor(t=new se,e=new Rn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)va.fromBufferAttribute(e,s-1),Sa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=va.distanceTo(Sa);t.setAttribute("lineDistance",new Qt(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;Eu.copy(s).invert(),br.copy(t.ray).applyMatrix4(Eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let S=f,x=p-1;S<x;S+=c){let _=h.getX(S),M=h.getX(S+1),y=Yo(this,t,br,l,_,M,S);y&&e.push(y)}if(this.isLineLoop){let S=h.getX(p-1),x=h.getX(f),_=Yo(this,t,br,l,S,x,p-1);_&&e.push(_)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let S=f,x=p-1;S<x;S+=c){let _=Yo(this,t,br,l,S,S+1,S);_&&e.push(_)}if(this.isLineLoop){let S=Yo(this,t,br,l,p-1,f,p-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(va.fromBufferAttribute(a,s),Sa.fromBufferAttribute(a,r),e.distanceSqToSegment(va,Sa,gc,Tu)>n)return;gc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(gc);if(!(c<t.near||c>t.far))return{distance:c,point:Tu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var wu=new Z,Au=new Z,Li=class extends $i{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)wu.fromBufferAttribute(e,s),Au.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wu.distanceTo(Au);t.setAttribute("lineDistance",new Qt(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Gr=class extends $i{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ks=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ru=new Le,Tc=new Js,Zo=new Zi,$o=new Z,kr=class extends mn{constructor(t=new se,e=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,t.ray.intersectsSphere(Zo)===!1)return;Ru.copy(s).invert(),Tc.copy(t.ray).applyMatrix4(Ru);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,S=f;p<S;p++){let x=c.getX(p);$o.fromBufferAttribute(u,x),Cu($o,x,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,S=f;p<S;p++)$o.fromBufferAttribute(u,p),Cu($o,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cu(i,t,e,n,s,r,o){let a=Tc.distanceSqToPoint(i);if(a<e){let l=new Z;Tc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vr=class extends Tn{constructor(t=[],e=_s,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wr=class extends Tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends Tn{constructor(t,e,n=si,s,r,o,a=fn,l=fn,c,h=Ii,u=1){if(h!==Ii&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xr=class extends Di{constructor(t,e=si,n=_s,s,r,o=fn,a=fn,l,c=Ii){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qr=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ze=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function p(S,x,_,M,y,T,P,D,w,R,L){let B=T/w,b=P/R,I=T/2,m=P/2,g=D/2,v=w+1,C=R+1,A=0,O=0,F=new Z;for(let U=0;U<C;U++){let N=U*b-m;for(let G=0;G<v;G++){let V=G*B-I;F[S]=V*M,F[x]=N*y,F[_]=g,c.push(F.x,F.y,F.z),F[S]=0,F[x]=0,F[_]=D>0?1:-1,h.push(F.x,F.y,F.z),u.push(G/w),u.push(1-U/R),A+=1}}for(let U=0;U<R;U++)for(let N=0;N<w;N++){let G=d+N+v*U,V=d+N+v*(U+1),k=d+(N+1)+v*(U+1),$=d+(N+1)+v*U;l.push(G,V,$),l.push(V,k,$),O+=6}a.addGroup(f,O,L),f+=O,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gi=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Z,h=new Ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,S=[],x=n/2,_=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2));function M(){let T=new Z,P=new Z,D=0,w=(e-t)/n;for(let R=0;R<=r;R++){let L=[],B=R/r,b=B*(e-t)+t;for(let I=0;I<=s;I++){let m=I/s,g=m*l+a,v=Math.sin(g),C=Math.cos(g);P.x=b*v,P.y=-B*n+x,P.z=b*C,u.push(P.x,P.y,P.z),T.set(v,w,C).normalize(),d.push(T.x,T.y,T.z),f.push(m,1-B),L.push(p++)}S.push(L)}for(let R=0;R<s;R++)for(let L=0;L<r;L++){let B=S[L][R],b=S[L+1][R],I=S[L+1][R+1],m=S[L][R+1];(t>0||L!==0)&&(h.push(B,b,m),D+=3),(e>0||L!==r-1)&&(h.push(b,I,m),D+=3)}c.addGroup(_,D,0),_+=D}function y(T){let P=p,D=new Ct,w=new Z,R=0,L=T===!0?t:e,B=T===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,x*B,0),d.push(0,B,0),f.push(.5,.5),p++;let b=p;for(let I=0;I<=s;I++){let g=I/s*l+a,v=Math.cos(g),C=Math.sin(g);w.x=L*C,w.y=x*B,w.z=L*v,u.push(w.x,w.y,w.z),d.push(0,B,0),D.x=v*.5+.5,D.y=C*.5*B+.5,f.push(D.x,D.y),p++}for(let I=0;I<s;I++){let m=P+I,g=b+I;T===!0?h.push(g,g+1,m):h.push(g+1,g,m),R+=3}c.addGroup(_,R,T===!0?1:2),_+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qn=class i extends we{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ba=class i extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new Z,T=new Z,P=new Z;for(let D=0;D<e.length;D+=3)f(e[D+0],y),f(e[D+1],T),f(e[D+2],P),l(y,T,P,M)}function l(M,y,T,P){let D=P+1,w=[];for(let R=0;R<=D;R++){w[R]=[];let L=M.clone().lerp(T,R/D),B=y.clone().lerp(T,R/D),b=D-R;for(let I=0;I<=b;I++)I===0&&R===D?w[R][I]=L:w[R][I]=L.clone().lerp(B,I/b)}for(let R=0;R<D;R++)for(let L=0;L<2*(D-R)-1;L++){let B=Math.floor(L/2);L%2===0?(d(w[R][B+1]),d(w[R+1][B]),d(w[R][B])):(d(w[R][B+1]),d(w[R+1][B+1]),d(w[R+1][B]))}}function c(M){let y=new Z;for(let T=0;T<r.length;T+=3)y.x=r[T+0],y.y=r[T+1],y.z=r[T+2],y.normalize().multiplyScalar(M),r[T+0]=y.x,r[T+1]=y.y,r[T+2]=y.z}function h(){let M=new Z;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let T=x(M)/2/Math.PI+.5,P=_(M)/Math.PI+.5;o.push(T,1-P)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],T=o[M+2],P=o[M+4],D=Math.max(y,T,P),w=Math.min(y,T,P);D>.9&&w<.1&&(y<.2&&(o[M+0]+=1),T<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){let T=M*3;y.x=t[T+0],y.y=t[T+1],y.z=t[T+2]}function p(){let M=new Z,y=new Z,T=new Z,P=new Z,D=new Ct,w=new Ct,R=new Ct;for(let L=0,B=0;L<r.length;L+=9,B+=6){M.set(r[L+0],r[L+1],r[L+2]),y.set(r[L+3],r[L+4],r[L+5]),T.set(r[L+6],r[L+7],r[L+8]),D.set(o[B+0],o[B+1]),w.set(o[B+2],o[B+3]),R.set(o[B+4],o[B+5]),P.copy(M).add(y).add(T).divideScalar(3);let b=x(P);S(D,B+0,M,b),S(w,B+2,y,b),S(R,B+4,T,b)}}function S(M,y,T,P){P<0&&M.x===1&&(o[y]=M.x-1),T.x===0&&T.z===0&&(o[y]=P/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Jo=new Z,Ko=new Z,xc=new Z,Qo=new ui,Ji=class extends se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Gs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:S,b:x,c:_}=Qo;if(S.fromBufferAttribute(a,c[0]),x.fromBufferAttribute(a,c[1]),_.fromBufferAttribute(a,c[2]),Qo.getNormal(xc),u[0]=`${Math.round(S.x*s)},${Math.round(S.y*s)},${Math.round(S.z*s)}`,u[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let y=(M+1)%3,T=u[M],P=u[y],D=Qo[h[M]],w=Qo[h[y]],R=`${T}_${P}`,L=`${P}_${T}`,B=d.get(L);B?(xc.dot(B.normal)<=r&&(f.push(D.x,D.y,D.z),f.push(w.x,w.y,w.z)),d.set(L,null)):d.has(R)||d.set(R,{index0:c[M],index1:c[y],normal:xc.clone()})}}for(let p of d.values())if(p){let{index0:S,index1:x}=p;Jo.fromBufferAttribute(a,S),Ko.fromBufferAttribute(a,x),f.push(Jo.x,Jo.y,Jo.z),f.push(Ko.x,Ko.y,Ko.z)}this.setAttribute("position",new Qt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ct:new Z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],o=[],a=new Z,l=new Le;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new Z)}r[0]=new Z,o[0]=new Z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ea=class extends Qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Pu=new Z,Iu=new Z,_c=new ch,yc=new ch,Mc=new ch,js=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Iu.subVectors(s[0],s[1]).add(s[0]),c=Iu);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),S=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);S<1e-4&&(S=1),p<1e-4&&(p=S),x<1e-4&&(x=S),_c.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,S,x),yc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,S,x),Mc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,S,x)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Mc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_c.calc(l),yc.calc(l),Mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Vd(i,t){let e=1-i;return e*e*t}function Wd(i,t){return 2*(1-i)*i*t}function Xd(i,t){return i*i*t}function Ar(i,t,e,n){return Vd(i,t)+Wd(i,e)+Xd(i,n)}function qd(i,t){let e=1-i;return e*e*e*t}function Yd(i,t){let e=1-i;return 3*e*e*i*t}function Zd(i,t){return 3*(1-i)*i*i*t}function $d(i,t){return i*i*i*t}function Rr(i,t,e,n,s){return qd(i,t)+Yd(i,e)+Zd(i,n)+$d(i,s)}var Yr=class extends On{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends On{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y),Rr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zr=class extends On{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends On{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends On{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends On{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y),Ar(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Lu(a,l.x,c.x,h.x,u.x),Lu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:Ea,CatmullRomCurve3:js,CubicBezierCurve:Yr,CubicBezierCurve3:Ta,EllipseCurve:Qs,LineCurve:Zr,LineCurve3:wa,QuadraticBezierCurve:$r,QuadraticBezierCurve3:Aa,SplineCurve:Jr}),Ra=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xi=class extends Ra{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Zr(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new $r(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Yr(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Qs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ve=class extends xi{constructor(t){super(t),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xi().fromJSON(s))}return this}};function Jd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ep(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Kr(r,o,e,a,l,c,0),o}function wf(i,t,e,n,s){let r;if(s===fp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Du(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Du(o/n|0,i[o],i[o+1],r);return r&&tr(r,r.next)&&(jr(r),r=r.next),r}function ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tr(e,e.next)||qe(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&op(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Qd(i,n,s,r):Kd(i)){t.push(l.i,i.i,c.i),jr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jd(ms(i),t),Kr(i,t,e,n,s,r,2)):o===2&&tp(i,t,e,n,s,r):Kr(ms(i),t,e,n,s,r,1);break}}}function Kd(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Er(s,a,r,l,o,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),S=Math.max(a,l,c),x=Math.max(h,u,d),_=Ac(f,p,t,e,n),M=Ac(S,x,t,e,n),y=i.prevZ,T=i.nextZ;for(;y&&y.z>=_&&T&&T.z<=M;){if(y.x>=f&&y.x<=S&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&Er(a,h,l,u,c,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0||(y=y.prevZ,T.x>=f&&T.x<=S&&T.y>=p&&T.y<=x&&T!==s&&T!==o&&Er(a,h,l,u,c,d,T.x,T.y)&&qe(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;y&&y.z>=_;){if(y.x>=f&&y.x<=S&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&Er(a,h,l,u,c,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;T&&T.z<=M;){if(T.x>=f&&T.x<=S&&T.y>=p&&T.y<=x&&T!==s&&T!==o&&Er(a,h,l,u,c,d,T.x,T.y)&&qe(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function jd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!tr(n,s)&&Rf(n,e,e.next,s)&&Qr(n,s)&&Qr(s,n)&&(t.push(n.i,e.i,s.i),jr(e),jr(e.next),e=i=s),e=e.next}while(e!==i);return ms(e)}function tp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cp(o,a)){let l=Cf(o,a);o=ms(o,o.next),l=ms(l,l.next),Kr(o,t,e,n,s,r,0),Kr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ep(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=wf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(lp(c))}s.sort(np);for(let r=0;r<s.length;r++)e=ip(s[r],e);return e}function np(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ip(i,t){let e=sp(i,t);if(!e)return t;let n=Cf(e,i);return ms(n,n.next),ms(e,e.next)}function sp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(tr(i,e))return e;do{if(tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Af(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Qr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&rp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function rp(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function op(i,t,e,n){let s=i;do s.z===0&&(s.z=Ac(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ap(s)}function ap(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ac(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Af(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Er(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Af(i,t,e,n,s,r,o,a)}function cp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hp(i,t)&&(Qr(i,t)&&Qr(t,i)&&up(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||tr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tr(i,t){return i.x===t.x&&i.y===t.y}function Rf(i,t,e,n){let s=ta(qe(i,t,e)),r=ta(qe(i,t,n)),o=ta(qe(e,n,i)),a=ta(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&jo(i,e,t)||r===0&&jo(i,n,t)||o===0&&jo(e,i,n)||a===0&&jo(e,t,n))}function jo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ta(i){return i>0?1:i<0?-1:0}function hp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qr(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function up(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cf(i,t){let e=Rc(i.i,i.x,i.y),n=Rc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Du(i,t,e,n){let s=Rc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cc=class{static triangulate(t,e,n=2){return Jd(t,e,n)}},di=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nu(t),Ou(n,t);let o=t.length;e.forEach(Nu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ou(n,e[l]);let a=Cc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ou(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var wn=class i extends se{constructor(t=new Ve([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:dp,y,T=!1,P,D,w,R;if(_){y=_.getSpacedPoints(h),T=!0,d=!1;let it=_.isCatmullRomCurve3?_.closed:!1;P=_.computeFrenetFrames(h,it),D=new Z,w=new Z,R=new Z}d||(x=0,f=0,p=0,S=0);let L=a.extractPoints(c),B=L.shape,b=L.holes;if(!di.isClockWise(B)){B=B.reverse();for(let it=0,xt=b.length;it<xt;it++){let St=b[it];di.isClockWise(St)&&(b[it]=St.reverse())}}function m(it){let St=10000000000000001e-36,ft=it[0];for(let et=1;et<=it.length;et++){let Tt=et%it.length,gt=it[Tt],Ot=gt.x-ft.x,vt=gt.y-ft.y,Lt=Ot*Ot+vt*vt,X=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(ft.x),Math.abs(ft.y)),Xt=St*X*X;if(Lt<=Xt){it.splice(Tt,1),et--;continue}ft=gt}}m(B),b.forEach(m);let g=b.length,v=B;for(let it=0;it<g;it++){let xt=b[it];B=B.concat(xt)}function C(it,xt,St){return xt||fe("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(xt,St)}let A=B.length;function O(it,xt,St){let ft,et,Tt,gt=it.x-xt.x,Ot=it.y-xt.y,vt=St.x-it.x,Lt=St.y-it.y,X=gt*gt+Ot*Ot,Xt=gt*Lt-Ot*vt;if(Math.abs(Xt)>Number.EPSILON){let qt=Math.sqrt(X),Gt=Math.sqrt(vt*vt+Lt*Lt),wt=xt.x-Ot/qt,xe=xt.y+gt/qt,kt=St.x-Lt/Gt,ie=St.y+vt/Gt,W=((kt-wt)*Lt-(ie-xe)*vt)/(gt*Lt-Ot*vt);ft=wt+gt*W-it.x,et=xe+Ot*W-it.y;let z=ft*ft+et*et;if(z<=2)return new Ct(ft,et);Tt=Math.sqrt(z/2)}else{let qt=!1;gt>Number.EPSILON?vt>Number.EPSILON&&(qt=!0):gt<-Number.EPSILON?vt<-Number.EPSILON&&(qt=!0):Math.sign(Ot)===Math.sign(Lt)&&(qt=!0),qt?(ft=-Ot,et=gt,Tt=Math.sqrt(X)):(ft=gt,et=Ot,Tt=Math.sqrt(X/2))}return new Ct(ft/Tt,et/Tt)}let F=[];for(let it=0,xt=v.length,St=xt-1,ft=it+1;it<xt;it++,St++,ft++)St===xt&&(St=0),ft===xt&&(ft=0),F[it]=O(v[it],v[St],v[ft]);let U=[],N,G=F.concat();for(let it=0,xt=g;it<xt;it++){let St=b[it];N=[];for(let ft=0,et=St.length,Tt=et-1,gt=ft+1;ft<et;ft++,Tt++,gt++)Tt===et&&(Tt=0),gt===et&&(gt=0),N[ft]=O(St[ft],St[Tt],St[gt]);U.push(N),G=G.concat(N)}let V;if(x===0)V=di.triangulateShape(v,b);else{let it=[],xt=[];for(let St=0;St<x;St++){let ft=St/x,et=f*Math.cos(ft*Math.PI/2),Tt=p*Math.sin(ft*Math.PI/2)+S;for(let gt=0,Ot=v.length;gt<Ot;gt++){let vt=C(v[gt],F[gt],Tt);nt(vt.x,vt.y,-et),ft===0&&it.push(vt)}for(let gt=0,Ot=g;gt<Ot;gt++){let vt=b[gt];N=U[gt];let Lt=[];for(let X=0,Xt=vt.length;X<Xt;X++){let qt=C(vt[X],N[X],Tt);nt(qt.x,qt.y,-et),ft===0&&Lt.push(qt)}ft===0&&xt.push(Lt)}}V=di.triangulateShape(it,xt)}let k=V.length,$=p+S;for(let it=0;it<A;it++){let xt=d?C(B[it],G[it],$):B[it];T?(w.copy(P.normals[0]).multiplyScalar(xt.x),D.copy(P.binormals[0]).multiplyScalar(xt.y),R.copy(y[0]).add(w).add(D),nt(R.x,R.y,R.z)):nt(xt.x,xt.y,0)}for(let it=1;it<=h;it++)for(let xt=0;xt<A;xt++){let St=d?C(B[xt],G[xt],$):B[xt];T?(w.copy(P.normals[it]).multiplyScalar(St.x),D.copy(P.binormals[it]).multiplyScalar(St.y),R.copy(y[it]).add(w).add(D),nt(R.x,R.y,R.z)):nt(St.x,St.y,u/h*it)}for(let it=x-1;it>=0;it--){let xt=it/x,St=f*Math.cos(xt*Math.PI/2),ft=p*Math.sin(xt*Math.PI/2)+S;for(let et=0,Tt=v.length;et<Tt;et++){let gt=C(v[et],F[et],ft);nt(gt.x,gt.y,u+St)}for(let et=0,Tt=b.length;et<Tt;et++){let gt=b[et];N=U[et];for(let Ot=0,vt=gt.length;Ot<vt;Ot++){let Lt=C(gt[Ot],N[Ot],ft);T?nt(Lt.x,Lt.y+y[h-1].y,y[h-1].x+St):nt(Lt.x,Lt.y,u+St)}}}Q(),lt();function Q(){let it=s.length/3;if(d){let xt=0,St=A*xt;for(let ft=0;ft<k;ft++){let et=V[ft];bt(et[2]+St,et[1]+St,et[0]+St)}xt=h+x*2,St=A*xt;for(let ft=0;ft<k;ft++){let et=V[ft];bt(et[0]+St,et[1]+St,et[2]+St)}}else{for(let xt=0;xt<k;xt++){let St=V[xt];bt(St[2],St[1],St[0])}for(let xt=0;xt<k;xt++){let St=V[xt];bt(St[0]+A*h,St[1]+A*h,St[2]+A*h)}}n.addGroup(it,s.length/3-it,0)}function lt(){let it=s.length/3,xt=0;q(v,xt),xt+=v.length;for(let St=0,ft=b.length;St<ft;St++){let et=b[St];q(et,xt),xt+=et.length}n.addGroup(it,s.length/3-it,1)}function q(it,xt){let St=it.length;for(;--St>=0;){let ft=St,et=St-1;et<0&&(et=it.length-1);for(let Tt=0,gt=h+x*2;Tt<gt;Tt++){let Ot=A*Tt,vt=A*(Tt+1),Lt=xt+ft+Ot,X=xt+et+Ot,Xt=xt+et+vt,qt=xt+ft+vt;_t(Lt,X,Xt,qt)}}}function nt(it,xt,St){l.push(it),l.push(xt),l.push(St)}function bt(it,xt,St){Rt(it),Rt(xt),Rt(St);let ft=s.length/3,et=M.generateTopUV(n,s,ft-3,ft-2,ft-1);Nt(et[0]),Nt(et[1]),Nt(et[2])}function _t(it,xt,St,ft){Rt(it),Rt(xt),Rt(ft),Rt(xt),Rt(St),Rt(ft);let et=s.length/3,Tt=M.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);Nt(Tt[0]),Nt(Tt[1]),Nt(Tt[3]),Nt(Tt[1]),Nt(Tt[2]),Nt(Tt[3])}function Rt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function Nt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wc[s.type]().fromJSON(s)),new i(n,t.options)}},dp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ct(r,o),new Ct(a,l),new Ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],S=t[r*3],x=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ct(o,1-l),new Ct(c,1-u),new Ct(d,1-p),new Ct(S,1-_)]:[new Ct(a,1-l),new Ct(h,1-u),new Ct(f,1-p),new Ct(x,1-_)]}};function pp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var er=class i extends ba{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var jt=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],S=[],x=[];for(let _=0;_<h;_++){let M=_*d-o;for(let y=0;y<c;y++){let T=y*u-r;p.push(T,-M,0),S.push(0,0,1),x.push(y/a),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<a;M++){let y=M+c*_,T=M+c*(_+1),P=M+1+c*(_+1),D=M+1+c*_;f.push(y,T,D),f.push(T,P,D)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(S,3)),this.setAttribute("uv",new Qt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ii=class i extends se{constructor(t=new Ve([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;di.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,_=p.length;x<_;x++){let M=p[x];di.isClockWise(M)===!0&&(p[x]=M.reverse())}let S=di.triangulateShape(f,p);for(let x=0,_=p.length;x<_;x++){let M=p[x];f=f.concat(M)}for(let x=0,_=f.length;x<_;x++){let M=f[x];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let x=0,_=S.length;x<_;x++){let M=S[x],y=M[0]+u,T=M[1]+u,P=M[2]+u;n.push(y,T,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return mp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function mp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var en=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new Z,d=new Z,f=[],p=[],S=[],x=[];for(let _=0;_<=n;_++){let M=[],y=_/n,T=o+y*a,P=t*Math.cos(T),D=Math.sqrt(t*t-P*P),w=0;_===0&&o===0?w=.5/e:_===n&&l===Math.PI&&(w=-.5/e);for(let R=0;R<=e;R++){let L=R/e,B=s+L*r;u.x=-D*Math.cos(B),u.y=P,u.z=D*Math.sin(B),p.push(u.x,u.y,u.z),d.copy(u).normalize(),S.push(d.x,d.y,d.z),x.push(L+w,1-y),M.push(c++)}h.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let y=h[_][M+1],T=h[_][M],P=h[_+1][M],D=h[_+1][M+1];(_!==0||o>0)&&f.push(y,T,D),(_!==n-1||l<Math.PI)&&f.push(T,P,D)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(S,3)),this.setAttribute("uv",new Qt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uu(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Pf={clone:Ms,merge:vn},xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pa=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},La=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bc:r=t,a=2*e-n;break;case Ec:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:o=t,l=2*n-e;break;case Ec:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),S=p*p,x=S*p,_=-d*x+2*d*S-d*p,M=(1+d)*x+(-1.5-2*d)*S+(-.5+d)*p+1,y=(-1-f)*x+(1.5+f)*S+.5*p,T=f*x-f*S;for(let P=0;P!==a;++P)r[P]=_*o[h+P]+M*o[c+P]+y*o[l+P]+T*o[u+P];return r}},Da=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Na=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oa=class extends Ki{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),S=1-p;for(let x=0;x!==a;++x)r[x]=o[c+x]*S+o[l+x]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let S=o[c+p],x=o[l+p],_=f*d+p*2,M=u[_],y=u[_+1],T=t*d+p*2,P=h[T],D=h[T+1],w=Mp(n,e,M,P,s);r[p]=If(w,S,y,D,x)}return r}};function If(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function yp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Mp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=If(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=yp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ea(t.settings)&&(n.settings={inTangents:Bs(t.settings.inTangents,Array),outTangents:Bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case pa:e=this.InterpolantFactoryMethodLinear;break;case sa:e=this.InterpolantFactoryMethodSmooth;break;case vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return sa;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ea(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ea(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){fe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let S=e[u+p];if(S!==e[d+p]||S!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=pa;var Qi=class extends Un{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Cr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="color";var Fa=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="number";var Ba=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},to=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Un{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Cr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="vector";var Ha=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lf=new Ha,Ga=class{constructor(t){this.manager=t!==void 0?t:Lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=new Z,ia=new tn,hi=new Z,eo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,ia,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(na,ia,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qi=new Z,zu=new Ct,Hu=new Ct,un=class extends eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,zu,Hu),e.subVectors(Hu,zu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nr=class extends eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var zs=-90,Hs=1,ir=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(zs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new un(zs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new un(zs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new un(zs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new un(zs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new un(zs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ka=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",vp=new RegExp("["+uh+"]","g"),fh="[^"+uh+"]",Sp="[^"+uh.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",fh),Ep=/(WCOD+)?/.source.replace("WCOD",Sp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),Ap=new RegExp("^"+bp+Ep+Tp+wp+"$"),Rp=["material","materials","bones","map"],Pc=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(t){let e=Ap.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Pc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var _h=class _h{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};_h.prototype.isMatrix2=!0;var Ic=_h;function dh(i,t,e,n){let s=Cp(n);switch(e){case Jc:return i*t;case Qc:return i*t/s.components*s.byteLength;case Ka:return i*t/s.components*s.byteLength;case is:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case Kc:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case ja:return i*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(i,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(i,8)*Math.max(t,8)/2;case sl:case rl:case al:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:case lo:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case El:case Tl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Al:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case co:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cp(i){switch(i){case Fn:case qc:return{byteLength:1,components:1};case or:case Yc:case oi:return{byteLength:2,components:1};case $a:case Ja:return{byteLength:2,components:4};case si:case Za:case ri:return{byteLength:4,components:1};case Zc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);function t0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],S=u[f];S.start<=p.start+p.count+1?p.count=Math.max(p.count,S.start+S.count-p.start):(++d,u[d]=S)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let S=u[f];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,em=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Am=`PhysicalMaterial material;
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
#endif`,Rm=`uniform sampler2D dfgLUT;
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
}`,Cm=`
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mg=`float getShadowMask() {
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
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform float backgroundBlurriness;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Bg=`#define DISTANCE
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
}`,zg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,Yg=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,Kg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,jg=`#define PHONG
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
}`,t1=`#define STANDARD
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
}`,e1=`#define STANDARD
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
}`,n1=`#define TOON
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
}`,i1=`#define TOON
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
}`,s1=`uniform float size;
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,a1=`uniform vec3 color;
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
}`,l1=`uniform float rotation;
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
}`,c1=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Ip,alphahash_pars_fragment:Lp,alphamap_fragment:Dp,alphamap_pars_fragment:Np,alphatest_fragment:Op,alphatest_pars_fragment:Up,aomap_fragment:Fp,aomap_pars_fragment:Bp,batching_pars_vertex:zp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:kp,bsdfs:Vp,iridescence_fragment:Wp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:$p,color_fragment:Jp,color_pars_fragment:Kp,color_pars_vertex:Qp,color_vertex:jp,common:tm,defaultnormal_vertex:em,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:om,colorspace_pars_fragment:am,envmap_fragment:lm,envmap_common_pars_fragment:cm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:Sm,envmap_vertex:fm,fog_vertex:dm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:_m,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Mm,lights_pars_begin:vm,lights_toon_fragment:bm,lights_toon_pars_fragment:Em,lights_phong_fragment:Tm,lights_phong_pars_fragment:wm,lights_physical_fragment:Am,lights_physical_pars_fragment:Rm,lights_fragment_begin:Cm,lights_fragment_maps:Pm,lights_fragment_end:Im,lightprobes_pars_fragment:Lm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Um,map_fragment:Fm,map_pars_fragment:Bm,map_particle_fragment:zm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:km,morphinstance_vertex:Vm,morphcolor_vertex:Wm,morphnormal_vertex:Xm,morphtarget_pars_vertex:qm,morphtarget_vertex:Ym,normal_fragment_begin:Zm,normal_fragment_maps:$m,normal_pars_fragment:Jm,normal_pars_vertex:Km,normal_vertex:Qm,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:ng,iridescence_pars_fragment:ig,opaque_fragment:sg,packing:rg,premultiplied_alpha_fragment:og,project_vertex:ag,dithering_fragment:lg,dithering_pars_fragment:cg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:dg,shadowmap_vertex:pg,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:xg,skinning_vertex:_g,skinnormal_vertex:yg,specularmap_fragment:Mg,specularmap_pars_fragment:vg,tonemapping_fragment:Sg,tonemapping_pars_fragment:bg,transmission_fragment:Eg,transmission_pars_fragment:Tg,uv_pars_fragment:wg,uv_pars_vertex:Ag,uv_vertex:Rg,worldpos_vertex:Cg,background_vert:Pg,background_frag:Ig,backgroundCube_vert:Lg,backgroundCube_frag:Dg,cube_vert:Ng,cube_frag:Og,depth_vert:Ug,depth_frag:Fg,distance_vert:Bg,distance_frag:zg,equirect_vert:Hg,equirect_frag:Gg,linedashed_vert:kg,linedashed_frag:Vg,meshbasic_vert:Wg,meshbasic_frag:Xg,meshlambert_vert:qg,meshlambert_frag:Yg,meshmatcap_vert:Zg,meshmatcap_frag:$g,meshnormal_vert:Jg,meshnormal_frag:Kg,meshphong_vert:Qg,meshphong_frag:jg,meshphysical_vert:t1,meshphysical_frag:e1,meshtoon_vert:n1,meshtoon_frag:i1,points_vert:s1,points_frag:r1,shadow_vert:o1,shadow_frag:a1,sprite_vert:l1,sprite_frag:c1},zt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Mi={basic:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:vn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:vn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new he(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:vn([zt.points,zt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:vn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:vn([zt.common,zt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:vn([zt.sprite,zt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:vn([zt.common,zt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:vn([zt.lights,zt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Mi.physical={uniforms:vn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Il={r:0,b:0,g:0},h1=new Le,e0=new me;e0.set(-1,0,0,0,1,0,0,0,1);function u1(i,t,e,n,s,r){let o=new he(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let T=M.backgroundBlurriness>0;y=t.get(y,T)}return y}function p(M){let y=!1,T=f(M);T===null?x(o,a):T&&T.isColor&&(x(T,1),y=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,y){let T=f(y);T&&T.isCubeTexture?(c===void 0&&(c=new Vt(new ze(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Ms(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,D,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(y.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(e0),c.material.toneMapped=Ce.getTransfer(T.colorSpace)!==Oe,(h!==T||u!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Vt(new jt(2,2),new _i({name:"BackgroundMaterial",uniforms:Ms(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(T.colorSpace)!==Oe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function x(M,y){M.getRGB(Il,hh(i)),e.buffers.color.setClear(Il.r,Il.g,Il.b,y,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),a=y,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,x(o,a)},render:p,addToRenderList:S,dispose:_}}function f1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,I,m,g,v){let C=!1,A=u(b,g,m,I);r!==A&&(r=A,c(r.object)),C=f(b,g,m,v),C&&p(b,g,m,v),v!==null&&t.update(v,i.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,T(b,I,m,g),v!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(v).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,I,m,g){let v=g.wireframe===!0,C=n[I.id];C===void 0&&(C={},n[I.id]=C);let A=b.isInstancedMesh===!0?b.id:0,O=C[A];O===void 0&&(O={},C[A]=O);let F=O[m.id];F===void 0&&(F={},O[m.id]=F);let U=F[v];return U===void 0&&(U=d(l()),F[v]=U),U}function d(b){let I=[],m=[],g=[];for(let v=0;v<e;v++)I[v]=0,m[v]=0,g[v]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:m,attributeDivisors:g,object:b,attributes:{},index:null}}function f(b,I,m,g){let v=r.attributes,C=I.attributes,A=0,O=m.getAttributes();for(let F in O)if(O[F].location>=0){let N=v[F],G=C[F];if(G===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),N===void 0||N.attribute!==G||G&&N.data!==G.data)return!0;A++}return r.attributesNum!==A||r.index!==g}function p(b,I,m,g){let v={},C=I.attributes,A=0,O=m.getAttributes();for(let F in O)if(O[F].location>=0){let N=C[F];N===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(N=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(N=b.instanceColor));let G={};G.attribute=N,N&&N.data&&(G.data=N.data),v[F]=G,A++}r.attributes=v,r.attributesNum=A,r.index=g}function S(){let b=r.newAttributes;for(let I=0,m=b.length;I<m;I++)b[I]=0}function x(b){_(b,0)}function _(b,I){let m=r.newAttributes,g=r.enabledAttributes,v=r.attributeDivisors;m[b]=1,g[b]===0&&(i.enableVertexAttribArray(b),g[b]=1),v[b]!==I&&(i.vertexAttribDivisor(b,I),v[b]=I)}function M(){let b=r.newAttributes,I=r.enabledAttributes;for(let m=0,g=I.length;m<g;m++)I[m]!==b[m]&&(i.disableVertexAttribArray(m),I[m]=0)}function y(b,I,m,g,v,C,A){A===!0?i.vertexAttribIPointer(b,I,m,v,C):i.vertexAttribPointer(b,I,m,g,v,C)}function T(b,I,m,g){S();let v=g.attributes,C=m.getAttributes(),A=I.defaultAttributeValues;for(let O in C){let F=C[O];if(F.location>=0){let U=v[O];if(U===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(U=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(U=b.instanceColor)),U!==void 0){let N=U.normalized,G=U.itemSize,V=t.get(U);if(V===void 0)continue;let k=V.buffer,$=V.type,Q=V.bytesPerElement,lt=$===i.INT||$===i.UNSIGNED_INT||U.gpuType===Za;if(U.isInterleavedBufferAttribute){let q=U.data,nt=q.isInterleavedBuffer===!0?q.stride:q.itemSize,bt=U.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let _t=0;_t<F.locationSize;_t++)_(F.location+_t,q.meshPerAttribute);b.isInstancedMesh!==!0&&g._maxInstanceCount===void 0&&(g._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let _t=0;_t<F.locationSize;_t++)x(F.location+_t);i.bindBuffer(i.ARRAY_BUFFER,k);for(let _t=0;_t<F.locationSize;_t++)y(F.location+_t,G/F.locationSize,$,N,nt*Q,(bt+G/F.locationSize*_t)*Q,lt)}else{if(U.isInstancedBufferAttribute){for(let q=0;q<F.locationSize;q++)_(F.location+q,U.meshPerAttribute);b.isInstancedMesh!==!0&&g._maxInstanceCount===void 0&&(g._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let q=0;q<F.locationSize;q++)x(F.location+q);i.bindBuffer(i.ARRAY_BUFFER,k);for(let q=0;q<F.locationSize;q++)y(F.location+q,G/F.locationSize,$,N,G*Q,G/F.locationSize*q*Q,lt)}}else if(A!==void 0){let N=A[O];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(F.location,N);break;case 3:i.vertexAttrib3fv(F.location,N);break;case 4:i.vertexAttrib4fv(F.location,N);break;default:i.vertexAttrib1fv(F.location,N)}}}}M()}function P(){L();for(let b in n){let I=n[b];for(let m in I){let g=I[m];for(let v in g){let C=g[v];for(let A in C)h(C[A].object),delete C[A];delete g[v]}}delete n[b]}}function D(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let m in I){let g=I[m];for(let v in g){let C=g[v];for(let A in C)h(C[A].object),delete C[A];delete g[v]}}delete n[b.id]}function w(b){for(let I in n){let m=n[I];for(let g in m){let v=m[g];if(v[b.id]===void 0)continue;let C=v[b.id];for(let A in C)h(C[A].object),delete C[A];delete v[b.id]}}}function R(b){for(let I in n){let m=n[I],g=b.isInstancedMesh===!0?b.id:0,v=m[g];if(v!==void 0){for(let C in v){let A=v[C];for(let O in A)h(A[O].object),delete A[O];delete v[C]}delete m[g],Object.keys(m).length===0&&delete n[I]}}}function L(){B(),o=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:B,dispose:P,releaseStatesOfGeometry:D,releaseStatesOfObject:R,releaseStatesOfProgram:w,initAttributes:S,enableAttribute:x,disableUnusedAttributes:M}}function d1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function p1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==ai&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Fn&&w!==ri&&!R&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:S,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:T,maxSamples:P,samples:D}}function m1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ln,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,S=u.clipIntersection,x=u.clipShadows,_=i.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let M=r?0:n,y=M*4,T=_.clippingState||null;l.value=T,T=h(p,d,y,f);for(let P=0;P!==y;++P)T[P]=e[P];_.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let S=u!==null?u.length:0,x=null;if(S!==0){if(x=l.value,p!==!0||x===null){let _=f+S*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<_)&&(x=new Float32Array(_));for(let y=0,T=f;y!==S;++y,T+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(x,T),x[T+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,x}}var fo=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:gs});r.uniforms.tEquirect.value=e;let o=new Vt(s,r),a=e.minFilter;return e.minFilter===Ni&&(e.minFilter=En),new ir(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Df=256,g1=3,x1=20,n0=256,i0=16,_1=3,y1=new Z,M1=new he,Dl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ir(1,10,null),this._boxMesh=new Vt(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=y1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(M1));let x=new ir(n,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Df,oh(t))}_fromTexture(t,e){t.mapping===_s||t.mapping===rr?this._setSize(t.image.length===0?Df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Nf(t,!1,!1),n=Math.log2(t)-g1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===_s||t.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=S1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/i0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-_1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(n0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Nf(i,t,e){return new fo(i,{minFilter:Ni,generateMipmaps:t,type:oi,colorSpace:Pr,depthBuffer:e})}function po(i,t,e){return new _i({name:i,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:Ke,blending:gs,depthTest:!1,depthWrite:!1})}function v1(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${n0}u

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
	`)}function S1(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:i0}},`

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
	`)}function b1(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x1}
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
	`)}function Of(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function E1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xa||f===qa)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let S=new fo(p.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Xa||f===qa,S=f===_s||f===rr;if(p||S){let x=e.get(d),_=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Dl(i)),x=p?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let M=d.image;return p&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new Dl(i)),x=p?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function a(d,f){return f===Xa?d.mapping=_s:f===qa&&(d.mapping=rr),d}function l(d){let f=0,p=6;for(let S=0;S<p;S++)d[S]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function T1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Tr("WebGLRenderer: "+n+" extension not supported."),s}}}function w1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let S=r.get(p);S&&(t.remove(S),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(p){let S=p.attributes;for(let x in S)t.update(S[x],i.ARRAY_BUFFER)}function u(p){let S=p.index,x=p.attributes.position,_=0;if(x===void 0)return;let M=S!==null?S.array.length:x.array.length/3-1,y=x.count>=65535?Br:Fr,T=new y(Math.ceil(M/3)*6,1),P=T.array;if(S!==null){let w=S.array;_=S.version;for(let R=0,L=0;R<M;R+=3){let B=w[R+0],b=w[R+1],I=w[R+2];P[L++]=B,P[L++]=b,P[L++]=b,P[L++]=I,P[L++]=I,P[L++]=B}}else{_=x.version;for(let w=0,R=0;w<M;w+=3){let L=w+0,B=w+1,b=w+2;P[R++]=L,P[R++]=B,P[R++]=B,P[R++]=b,P[R++]=b,P[R++]=L}}T.version=_;let D=r.get(p);D&&t.remove(D),r.set(p,T)}function d(p){let S=r.get(p);if(S){let x=p.index;x!==null&&S.version<x.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let S=s[p].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function A1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let S=0;for(let x=0;x<f;x++)S+=d[x];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function R1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function C1(i,t,e){let n=new WeakMap,s=new Ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let L=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),S===!0&&(y=3);let T=a.attributes.position.count*y,P=1;T>t.maxTextureSize&&(P=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let D=new Float32Array(T*P*4*u),w=new Or(D,T,P,u);w.type=ri,w.needsUpdate=!0;let R=y*4;for(let B=0;B<u;B++){let b=x[B],I=_[B],m=M[B],g=T*P*4*B;for(let v=0;v<b.count;v++){let C=v*R;f===!0&&(s.fromBufferAttribute(b,v),D[g+C+0]=s.x,D[g+C+1]=s.y,D[g+C+2]=s.z,D[g+C+3]=0),p===!0&&(s.fromBufferAttribute(I,v),D[g+C+4]=s.x,D[g+C+5]=s.y,D[g+C+6]=s.z,D[g+C+7]=0),S===!0&&(s.fromBufferAttribute(m,v),D[g+C+8]=s.x,D[g+C+9]=s.y,D[g+C+10]=s.z,D[g+C+11]=m.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new Ct(T,P)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function P1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var I1={[Bc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function L1(i,t,e,n,s,r){let o=new Dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new se;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Vt(h,u),f=new nr(-1,1,1,-1,0,1),p=null,S=null,x=!1,_,M=null,y=[],T=!1;this.setSize=function(P,D){o.setSize(P,D),a!==null&&a.setSize(P,D),l!==null&&l.setSize(P,D);for(let w=0;w<y.length;w++){let R=y[w];R.setSize&&R.setSize(P,D)}},this.setEffects=function(P){y=P,T=y.length>0&&y[0].isRenderPass===!0;let D=o.width,w=o.height;y.length>0&&a===null&&(a=new Dn(D,w,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(D,w,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(L=>L.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Di(D,w),r===!0&&(c.format=Oi,c.type=ys)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let L=0;L<y.length;L++){let B=y[L];B.setSize&&B.setSize(D,w),R&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(P,D){if(x||P.toneMapping===Yn&&y.length===0)return!1;if(M=D,D!==null){let w=D.width,R=D.height;(o.width!==w||o.height!==R)&&this.setSize(w,R)}return T===!1&&P.setRenderTarget(o),_=P.toneMapping,P.toneMapping=Yn,!0},this.hasRenderPass=function(){return T},this.end=function(P,D){P.toneMapping=_,x=!0;let w=o,R=a;for(let L=0;L<y.length;L++){let B=y[L];B.enabled!==!1&&(B.render(P,R,w,D),B.needsSwap!==!1&&(w=R,R=R===a?l:a))}if(p!==P.outputColorSpace||S!==P.toneMapping){p=P.outputColorSpace,S=P.toneMapping,u.defines={},Ce.getTransfer(p)===Oe&&(u.defines.SRGB_TRANSFER="");let L=I1[S];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,P.setRenderTarget(M),P.render(d,f),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var s0=new Tn,r0=new Di(1,1),o0=new Xr(1),a0=new Or,l0=new xa,c0=new Vr,Ff=[],Bf=[],zf=new Float32Array(16),Hf=new Float32Array(9),Gf=new Float32Array(4);function lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ol(i,t){let e=Bf[t];e===void 0&&(e=new Int32Array(t),Bf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function D1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function F1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Gf.set(n),i.uniformMatrix2fv(this.addr,!1,Gf),rn(e,n)}}function B1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Hf.set(n),i.uniformMatrix3fv(this.addr,!1,Hf),rn(e,n)}}function z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),rn(e,n)}}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function W1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Ul(i){return i.version===0&&(i.compareFunction=nh,i.needsUpdate=!0),i}function Z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul(r0):r=s0,e.setTexture2D(t||r,s)}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||l0,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ul(o0):r=c0,e.setTextureCube(t||r,s)}function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||a0,s)}function Q1(i){switch(i){case 5126:return D1;case 35664:return N1;case 35665:return O1;case 35666:return U1;case 35674:return F1;case 35675:return B1;case 35676:return z1;case 5124:case 35670:return H1;case 35667:case 35671:return G1;case 35668:case 35672:return k1;case 35669:case 35673:return V1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return K1}}function j1(i,t){i.uniform1fv(this.addr,t)}function tx(i,t){let e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function ex(i,t){let e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function nx(i,t){let e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function ix(i,t){let e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sx(i,t){let e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rx(i,t){let e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ox(i,t){i.uniform1iv(this.addr,t)}function ax(i,t){i.uniform2iv(this.addr,t)}function lx(i,t){i.uniform3iv(this.addr,t)}function cx(i,t){i.uniform4iv(this.addr,t)}function hx(i,t){i.uniform1uiv(this.addr,t)}function ux(i,t){i.uniform2uiv(this.addr,t)}function fx(i,t){i.uniform3uiv(this.addr,t)}function dx(i,t){i.uniform4uiv(this.addr,t)}function px(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ul(r0):o=s0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function mx(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||l0,r[o])}function gx(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ul(o0):o=c0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function xx(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||a0,r[o])}function _x(i){switch(i){case 5126:return j1;case 35664:return tx;case 35665:return ex;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ox;case 35667:case 35671:return ax;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return fx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q1(e.type)}},Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_x(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function kf(i,t){i.seq.push(t),i.map[t.id]=t}function yx(i,t,e){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),o=yh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kf(e,c===void 0?new vh(a,i,t):new Sh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new bh(a),kf(e,u)),e=u}}}var ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);yx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mx=37297,vx=0;function Sx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Wf=new me;function bx(i){Ce._getMatrix(Wf,Ce.workingColorSpace,i);let t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Sx(i.getShaderSource(t),a)}else return r}function Ex(i,t){let e=bx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tx={[Bc]:"Linear",[zc]:"Reinhard",[Hc]:"Cineon",[Gc]:"ACESFilmic",[Vc]:"AgX",[Wc]:"Neutral",[kc]:"Custom"};function wx(i,t){let e=Tx[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ll=new Z;function Ax(){Ce.getLuminanceCoefficients(Ll);let i=Ll.x.toFixed(4),t=Ll.y.toFixed(4),e=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function Cx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Px(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function uo(i){return i!==""}function qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(Ix,Lx)}function Lx(i,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eh(e)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(i){return i.replace(Dx,Nx)}function Nx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ox={[no]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function Ux(i){return Ox[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fx={[rr]:"ENVMAP_MODE_REFRACTION"};function Bx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zx={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function Hx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zx[i.combine]||"ENVMAP_BLENDING_NONE"}function Gx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ux(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bx(e),u=Hx(e),d=Rx(e),f=Cx(r),p=s.createProgram(),S,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(uo).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(uo).join(`
`),x.length>0&&(x+=`
`)):(S=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),x=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?be.tonemapping_pars_fragment:"",e.toneMapping!==Yn?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Ex("linearToOutputTexel",e.outputColorSpace),Ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),o=Eh(o),o=qf(o,e),o=Yf(o,e),a=Eh(a),a=qf(a,e),a=Yf(a,e),o=Zf(o),a=Zf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=_+S+o,y=_+x+a,T=Vf(s,s.VERTEX_SHADER,M),P=Vf(s,s.FRAGMENT_SHADER,y);s.attachShader(p,T),s.attachShader(p,P),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function D(B){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(T)||"",m=s.getShaderInfoLog(P)||"",g=b.trim(),v=I.trim(),C=m.trim(),A=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,P);else{let F=Xf(s,T,"vertex"),U=Xf(s,P,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+g+`
`+F+`
`+U)}else g!==""?ce("WebGLProgram: Program Info Log:",g):(v===""||C==="")&&(O=!1);O&&(B.diagnostics={runnable:A,programLog:g,vertexShader:{log:v,prefix:S},fragmentShader:{log:C,prefix:x}})}s.deleteShader(T),s.deleteShader(P),w=new ar(s,p),R=Px(s,p)}let w;this.getUniforms=function(){return w===void 0&&D(this),w};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Mx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=P,this}var kx=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wh(t),e.set(t,n)),n}},wh=class{constructor(t){this.id=kx++,this.code=t,this.usedTimes=0}};function Vx(i){return i===is||i===lo||i===co}function Wx(i,t,e,n,s,r){let o=new Ur,a=new Th,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,R,L,B,b,I){let m=B.fog,g=b.geometry,v=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,C=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,A=t.get(w.envMap||v,C),O=d[w.type],F=n.precision;w.precision!==null&&(F=n.getMaxPrecision(w.precision),F!==w.precision&&ce("WebGLProgram.getParameters:",w.precision,"not supported, using",F,"instead."));let U=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,N=U!==void 0?U.length:0,G=0;g.morphAttributes.position!==void 0&&(G=1),g.morphAttributes.normal!==void 0&&(G=2),g.morphAttributes.color!==void 0&&(G=3);let V,k,$,Q;if(O){let Bt=Mi[O];V=Bt.vertexShader,k=Bt.fragmentShader}else{V=w.vertexShader,k=w.fragmentShader;let Bt=a.getVertexShaderStage(w),Ue=a.getFragmentShaderStage(w);a.update(w,Bt,Ue),$=Bt.id,Q=Ue.id}let lt=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),nt=b.isInstancedMesh===!0,bt=b.isBatchedMesh===!0,_t=!!w.map,Rt=!!w.matcap,Nt=!!A,it=Nt&&A.isPMREMTexture===!0,xt=!!w.aoMap,St=!!w.lightMap,ft=!!w.bumpMap&&w.wireframe===!1,et=!!w.normalMap,Tt=!!w.displacementMap,gt=!!w.emissiveMap,Ot=!!w.metalnessMap,vt=!!w.roughnessMap,Lt=w.anisotropy>0,X=w.clearcoat>0,Xt=w.diffuseRoughness>0,qt=w.dispersion>0,Gt=w.retroreflectivity>0,wt=w.iridescence>0,xe=w.sheen>0,kt=w.transmission>0,ie=Lt&&!!w.anisotropyMap,W=X&&!!w.clearcoatMap,z=X&&!!w.clearcoatNormalMap,st=X&&!!w.clearcoatRoughnessMap,j=Xt&&!!w.diffuseRoughnessMap,tt=wt&&!!w.iridescenceMap,pt=wt&&!!w.iridescenceThicknessMap,Mt=xe&&!!w.sheenColorMap,ct=xe&&!!w.sheenRoughnessMap,ht=!!w.specularMap,yt=!!w.specularColorMap,Y=!!w.specularIntensityMap,mt=kt&&!!w.transmissionMap,dt=kt&&!!w.thicknessMap,Dt=!!w.gradientMap,At=!!w.alphaMap,It=w.alphaTest>0,Yt=!!w.alphaHash,_e=!!w.extensions,Pt=Yn;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Pt=i.toneMapping);let le=it?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Se={shaderID:O,shaderType:w.type,shaderName:w.name,vertexShader:V,fragmentShader:k,defines:w.defines,customVertexShaderID:$,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:F,batching:bt,batchingColor:bt&&b._colorsTexture!==null,instancing:nt,instancingColor:nt&&b.instanceColor!==null,instancingMorph:nt&&b.morphTexture!==null,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:_t,matcap:Rt,envMap:Nt,envMapMode:Nt&&A.mapping,envMapPMREM:it,envMapMaxLod:it?le.length-1:null,envMapSize:it?le[0].width:null,aoMap:xt,lightMap:St,bumpMap:ft,normalMap:et,displacementMap:Tt,emissiveMap:gt,normalMapObjectSpace:et&&w.normalMapType===df,normalMapTangentSpace:et&&w.normalMapType===jc,packedNormalMap:et&&w.normalMapType===jc&&Vx(w.normalMap.format),metalnessMap:Ot,roughnessMap:vt,anisotropy:Lt,anisotropyMap:ie,clearcoat:X,clearcoatMap:W,clearcoatNormalMap:z,clearcoatRoughnessMap:st,diffuseRoughness:Xt,diffuseRoughnessMap:j,dispersion:qt,retroreflection:Gt,iridescence:wt,iridescenceMap:tt,iridescenceThicknessMap:pt,sheen:xe,sheenColorMap:Mt,sheenRoughnessMap:ct,specularMap:ht,specularColorMap:yt,specularIntensityMap:Y,transmission:kt,transmissionMap:mt,thicknessMap:dt,gradientMap:Dt,opaque:w.transparent===!1&&w.blending===es&&w.alphaToCoverage===!1,alphaMap:At,alphaTest:It,alphaHash:Yt,combine:w.combine,mapUv:_t&&f(w.map.channel),aoMapUv:xt&&f(w.aoMap.channel),lightMapUv:St&&f(w.lightMap.channel),bumpMapUv:ft&&f(w.bumpMap.channel),normalMapUv:et&&f(w.normalMap.channel),displacementMapUv:Tt&&f(w.displacementMap.channel),emissiveMapUv:gt&&f(w.emissiveMap.channel),metalnessMapUv:Ot&&f(w.metalnessMap.channel),roughnessMapUv:vt&&f(w.roughnessMap.channel),anisotropyMapUv:ie&&f(w.anisotropyMap.channel),clearcoatMapUv:W&&f(w.clearcoatMap.channel),clearcoatNormalMapUv:z&&f(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&f(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&f(w.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(w.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(w.sheenColorMap.channel),sheenRoughnessMapUv:ct&&f(w.sheenRoughnessMap.channel),specularMapUv:ht&&f(w.specularMap.channel),specularColorMapUv:yt&&f(w.specularColorMap.channel),specularIntensityMapUv:Y&&f(w.specularIntensityMap.channel),transmissionMapUv:mt&&f(w.transmissionMap.channel),thicknessMapUv:dt&&f(w.thicknessMap.channel),alphaMapUv:At&&f(w.alphaMap.channel),vertexTangents:!!g.attributes.tangent&&(et||Lt),vertexNormals:!!g.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!g.attributes.uv&&(_t||At),fog:!!m,useFog:w.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||g.attributes.normal===void 0&&et===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:g.attributes.position!==void 0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:G,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:I.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:_t&&w.map.isVideoTexture===!0&&Ce.getTransfer(w.map.colorSpace)===Oe,decodeVideoTextureEmissive:gt&&w.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(w.emissiveMap.colorSpace)===Oe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===We,flipSided:w.side===Ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:_e&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&w.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function S(w){let R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)R.push(L),R.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(x(R,w),_(R,w),R.push(i.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function x(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapPMREM),w.push(R.envMapMaxLod),w.push(R.envMapSize),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.diffuseRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.numSunLights),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numSunLightShadows),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.numLightProbeGrids),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function _(w,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),w.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),w.push(o.mask)}function M(w){let R=d[w.type],L;if(R){let B=Mi[R];L=Pf.clone(B.uniforms)}else L=w.uniforms;return L}function y(w,R){let L=h.get(R);return L!==void 0?++L.usedTimes:(L=new Gx(i,R,w,s),c.push(L),h.set(R,L)),L}function T(w){if(--w.usedTimes===0){let R=c.indexOf(w);c[R]=c[c.length-1],c.pop(),h.delete(w.cacheKey),w.destroy()}}function P(w){a.remove(w)}function D(){a.dispose()}return{getParameters:p,getProgramCacheKey:S,getUniforms:M,acquireProgram:y,releaseProgram:T,releaseShaderCache:P,programs:c,dispose:D}}function Xx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,S,x,_){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:x,group:_},i[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=o(d),M.groupOrder=S,M.renderOrder=d.renderOrder,M.z=x,M.group=_),t++,M}function l(d,f,p,S,x,_,M){M.reversedDepth===!0&&(x=-x);let y=a(d,f,p,S,x,_);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(d,f,p,S,x,_){let M=a(d,f,p,S,x,_);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||qx),n.length>1&&n.sort(f||Jf),s.length>1&&s.sort(f||Jf)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Yx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Kf,i.set(n,[o])):s>=r.length?(o=new Kf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new he};break;case"SpotLight":e={position:new Z,direction:new Z,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function $x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jx=0;function Kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qx(i){let t=new Zx,e=$x(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let s=new Z,r=new Le,o=new Le;function a(c){let h=0,u=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,p=0,S=0,x=0,_=0,M=0,y=0,T=0,P=0,D=0,w=0,R=0,L=0,B=0;c.sort(Kx);for(let I=0,m=c.length;I<m;I++){let g=c[I],v=g.color,C=g.intensity,A=g.distance,O=null;if(g.shadow&&g.shadow.map&&(g.shadow.map.texture.format===is?O=g.shadow.map.texture:O=g.shadow.map.depthTexture||g.shadow.map.texture),g.isAmbientLight)h+=v.r*C,u+=v.g*C,d+=v.b*C;else if(g.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(g.sh.coefficients[F],C);B++}else if(g.isSunLight){let F=t.get(g);if(F.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){let U=g.shadow,N=e.get(g);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[p]=N,n.sunShadowMap[p]=O;let G=U.getViewportCount();for(let V=0;V<G;V++)n.sunShadowMatrix[S+V]=U.getMatrix(V),n.sunShadowCascade[S+V]=U._cascadeData[V];S+=G,p++}n.sun[f]=F,f++}else if(g.isDirectionalLight){let F=t.get(g);if(F.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){let U=g.shadow,N=e.get(g);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,n.directionalShadow[x]=N,n.directionalShadowMap[x]=O,n.directionalShadowMatrix[x]=g.shadow.matrix,P++}n.directional[x]=F,x++}else if(g.isSpotLight){let F=t.get(g);F.position.setFromMatrixPosition(g.matrixWorld),F.color.copy(v).multiplyScalar(C),F.distance=A,F.coneCos=Math.cos(g.angle),F.penumbraCos=Math.cos(g.angle*(1-g.penumbra)),F.decay=g.decay,n.spot[M]=F;let U=g.shadow;if(g.map&&(n.spotLightMap[R]=g.map,R++,U.updateMatrices(g),g.castShadow&&L++),n.spotLightMatrix[M]=U.matrix,g.castShadow){let N=e.get(g);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,n.spotShadow[M]=N,n.spotShadowMap[M]=O,w++}M++}else if(g.isRectAreaLight){let F=t.get(g);F.color.copy(v).multiplyScalar(C),F.halfWidth.set(g.width*.5,0,0),F.halfHeight.set(0,g.height*.5,0),n.rectArea[y]=F,y++}else if(g.isPointLight){let F=t.get(g);if(F.color.copy(g.color).multiplyScalar(g.intensity),F.distance=g.distance,F.decay=g.decay,g.castShadow){let U=g.shadow,N=e.get(g);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,N.shadowCameraNear=U.camera.near,N.shadowCameraFar=U.camera.far,n.pointShadow[_]=N,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=g.shadow.matrix,D++}n.point[_]=F,_++}else if(g.isHemisphereLight){let F=t.get(g);F.skyColor.copy(g.color).multiplyScalar(C),F.groundColor.copy(g.groundColor).multiplyScalar(C),n.hemi[T]=F,T++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let b=n.hash;(b.sunLength!==f||b.directionalLength!==x||b.pointLength!==_||b.spotLength!==M||b.rectAreaLength!==y||b.hemiLength!==T||b.numSunShadows!==p||b.numDirectionalShadows!==P||b.numPointShadows!==D||b.numSpotShadows!==w||b.numSpotMaps!==R||b.numLightProbes!==B)&&(n.sun.length=f,n.directional.length=x,n.spot.length=M,n.rectArea.length=y,n.point.length=_,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+R-L,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=B,b.sunLength=f,b.directionalLength=x,b.pointLength=_,b.spotLength=M,b.rectAreaLength=y,b.hemiLength=T,b.numSunShadows=p,b.numDirectionalShadows=P,b.numPointShadows=D,b.numSpotShadows=w,b.numSpotMaps=R,b.numLightProbes=B,n.version=Jx++)}function l(c,h){let u=0,d=0,f=0,p=0,S=0,x=0,_=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){let T=c[M];if(T.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(_),u++}else if(T.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(_),d++}else if(T.isSpotLight){let P=n.spot[p];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(_),P.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(_),p++}else if(T.isRectAreaLight){let P=n.rectArea[S];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(_),o.identity(),r.copy(T.matrixWorld),r.premultiply(_),o.extractRotation(r),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),S++}else if(T.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(_),f++}else if(T.isHemisphereLight){let P=n.hemi[x];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(_),x++}}}return{setup:a,setupView:l,state:n}}function Qf(i){let t=new Qx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qf(i),t.set(s,[a])):r>=o.length?(a=new Qf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`,n_=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],i_=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],jf=new Le,ho=new Z,Mh=new Z;function s_(i,t,e){let n=new ps,s=new Ct,r=new Ct,o=new Ye,a=new Pa,l=new Ia,c={},h=e.maxTextureSize,u={[ts]:Ke,[Ke]:ts,[We]:We},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new se;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Vt(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let _=this.type;this.render=function(D,w,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||D.length===0)return;this.type===Vu&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=no);let L=i.getRenderTarget(),B=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),I=i.state;I.setBlending(gs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let m=_!==this.type;m&&w.traverse(function(g){g.material&&(Array.isArray(g.material)?g.material.forEach(v=>v.needsUpdate=!0):g.material.needsUpdate=!0)});for(let g=0,v=D.length;g<v;g++){let C=D[g],A=C.shadow;if(A===void 0){ce("WebGLShadowMap:",C,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let O=A.getFrameExtents();s.multiply(O),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,A.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(A.camera._reversedDepth=F,A.map===null||m===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===sr){if(C.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Dn(s.x,s.y,{format:is,type:oi,minFilter:En,magFilter:En,generateMipmaps:!1}),A.map.texture.name=C.name+".shadowMap",A.map.depthTexture=new Di(s.x,s.y,ri),A.map.depthTexture.name=C.name+".shadowMapDepth",A.map.depthTexture.format=Ii,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=fn,A.map.depthTexture.magFilter=fn}else C.isPointLight?(A.map=new fo(s.x),A.map.depthTexture=new Xr(s.x,si)):(A.map=new Dn(s.x,s.y),A.map.depthTexture=new Di(s.x,s.y,si)),A.map.depthTexture.name=C.name+".shadowMap",A.map.depthTexture.format=Ii,this.type===no?(A.map.depthTexture.compareFunction=F?eh:th,A.map.depthTexture.minFilter=En,A.map.depthTexture.magFilter=En):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=fn,A.map.depthTexture.magFilter=fn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let U=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();C.isPointLight!==!0&&A.updateMatrices(C,R);let N=A.camera.layers.mask&4294967294?A.camera.layers:R.layers;for(let G=0;G<U;G++){let V=A.getCamera(G);if(C.isPointLight){let k=A.camera,$=A.matrix,Q=C.distance||k.far;Q!==k.far&&(k.far=Q,k.updateProjectionMatrix()),ho.setFromMatrixPosition(C.matrixWorld),k.position.copy(ho),Mh.copy(k.position),Mh.add(n_[G]),k.up.copy(i_[G]),k.lookAt(Mh),k.updateMatrixWorld(),$.makeTranslation(-ho.x,-ho.y,-ho.z),jf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),A._frustum.setFromProjectionMatrix(jf,k.coordinateSystem,k.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)i.setRenderTarget(A.map,G),i.clear();else{G===0&&(i.setRenderTarget(A.map),i.clear());let k=A.getViewport(G);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),I.viewport(o)}n=A.getFrustum(G),T(w,R,V,C,N,this.type)}A.isPointLightShadow!==!0&&this.type===sr&&M(A,R),A.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(L,B,b)};function M(D,w){let R=t.update(S);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null?D.mapPass=new Dn(s.x,s.y,{format:is,type:oi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),d.uniforms.shadow_pass.value=D.map.depthTexture,d.uniforms.resolution.value.set(D.map.width,D.map.height),d.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(w,null,R,d,S,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value.set(D.map.width,D.map.height),f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(w,null,R,f,S,null)}function y(D,w,R,L){let B=null,b=R.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(b!==void 0)B=b;else if(B=R.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let I=B.uuid,m=w.uuid,g=c[I];g===void 0&&(g={},c[I]=g);let v=g[m];v===void 0&&(v=B.clone(),g[m]=v,w.addEventListener("dispose",P)),B=v}if(B.visible=w.visible,B.wireframe=w.wireframe,L===sr?B.side=w.shadowSide!==null?w.shadowSide:w.side:B.side=w.shadowSide!==null?w.shadowSide:u[w.side],B.alphaMap=w.alphaMap,B.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,B.map=w.map,B.clipShadows=w.clipShadows,B.clippingPlanes=w.clippingPlanes,B.clipIntersection=w.clipIntersection,B.displacementMap=w.displacementMap,B.displacementScale=w.displacementScale,B.displacementBias=w.displacementBias,B.wireframeLinewidth=w.wireframeLinewidth,B.linewidth=w.linewidth,R.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let I=i.properties.get(B);I.light=R}return B}function T(D,w,R,L,B,b){if(D.visible===!1)return;if(D.layers.test(B)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&b===sr)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,D.matrixWorld);let g=t.update(D),v=D.material;if(Array.isArray(v)){let C=g.groups;for(let A=0,O=C.length;A<O;A++){let F=C[A],U=v[F.materialIndex];if(U&&U.visible){let N=y(D,U,L,b);D.onBeforeShadow(i,D,w,R,g,N,F),i.renderBufferDirect(R,null,g,N,D,F),D.onAfterShadow(i,D,w,R,g,N,F)}}}else if(v.visible){let C=y(D,v,L,b);D.onBeforeShadow(i,D,w,R,g,C,null),i.renderBufferDirect(R,null,g,C,D,null),D.onAfterShadow(i,D,w,R,g,C,null)}}let m=D.children;for(let g=0,v=m.length;g<v;g++)T(m[g],w,R,L,B,b)}function P(D){D.target.removeEventListener("dispose",P);for(let R in c){let L=c[R],B=D.target.uuid;B in L&&(L[B].dispose(),delete L[B])}}}function r_(i,t){function e(){let Y=!1,mt=new Ye,dt=null,Dt=new Ye(0,0,0,0);return{setMask:function(At){dt!==At&&!Y&&(i.colorMask(At,At,At,At),dt=At)},setLocked:function(At){Y=At},setClear:function(At,It,Yt,_e,Pt){Pt===!0&&(At*=_e,It*=_e,Yt*=_e),mt.set(At,It,Yt,_e),Dt.equals(mt)===!1&&(i.clearColor(At,It,Yt,_e),Dt.copy(mt))},reset:function(){Y=!1,dt=null,Dt.set(-1,0,0,0)}}}function n(){let Y=!1,mt=!1,dt=null,Dt=null,At=null;return{setReversed:function(It){if(mt!==It){let Yt=t.get("EXT_clip_control");It?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),mt=It;let _e=At;At=null,this.setClear(_e)}},getReversed:function(){return mt},setTest:function(It){It?q(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(It){dt!==It&&!Y&&(i.depthMask(It),dt=It)},setFunc:function(It){if(mt&&(It=bf[It]),Dt!==It){switch(It){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=It}},setLocked:function(It){Y=It},setClear:function(It){At!==It&&(At=It,mt&&(It=1-It),i.clearDepth(It))},reset:function(){Y=!1,dt=null,Dt=null,At=null,mt=!1}}}function s(){let Y=!1,mt=null,dt=null,Dt=null,At=null,It=null,Yt=null,_e=null,Pt=null;return{setTest:function(le){Y||(le?q(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(le){mt!==le&&!Y&&(i.stencilMask(le),mt=le)},setFunc:function(le,Se,Bt){(dt!==le||Dt!==Se||At!==Bt)&&(i.stencilFunc(le,Se,Bt),dt=le,Dt=Se,At=Bt)},setOp:function(le,Se,Bt){(It!==le||Yt!==Se||_e!==Bt)&&(i.stencilOp(le,Se,Bt),It=le,Yt=Se,_e=Bt)},setLocked:function(le){Y=le},setClear:function(le){Pt!==le&&(i.clearStencil(le),Pt=le)},reset:function(){Y=!1,mt=null,dt=null,Dt=null,At=null,It=null,Yt=null,_e=null,Pt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],S=null,x=!1,_=null,M=null,y=null,T=null,P=null,D=null,w=null,R=new he(0,0,0),L=0,B=!1,b=null,I=null,m=null,g=null,v=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,O=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),A=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),A=O>=2);let U=null,N={},G=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),k=new Ye().fromArray(G),$=new Ye().fromArray(V);function Q(Y,mt,dt,Dt){let At=new Uint8Array(4),It=i.createTexture();i.bindTexture(Y,It),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<dt;Yt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(mt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return It}let lt={};lt[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Vs),ft(!1),et(Lc),q(i.CULL_FACE),xt(gs);function q(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function nt(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function bt(Y,mt){return d[Y]!==mt?(i.bindFramebuffer(Y,mt),d[Y]=mt,Y===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),Y===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function _t(Y,mt){let dt=p,Dt=!1;if(Y){dt=f.get(mt),dt===void 0&&(dt=[],f.set(mt,dt));let At=Y.textures;if(dt.length!==At.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Yt=At.length;It<Yt;It++)dt[It]=i.COLOR_ATTACHMENT0+It;dt.length=At.length,Dt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(dt)}function Rt(Y){return S!==Y?(i.useProgram(Y),S=Y,!0):!1}let Nt={[xs]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};Nt[Yu]=i.MIN,Nt[Zu]=i.MAX;let it={[$u]:i.ZERO,[Ju]:i.ONE,[Ku]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[Uc]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[rf]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(Y,mt,dt,Dt,At,It,Yt,_e,Pt,le){if(Y===gs){x===!0&&(nt(i.BLEND),x=!1);return}if(x===!1&&(q(i.BLEND),x=!0),Y!==Wu){if(Y!==_||le!==B){if((M!==xs||P!==xs)&&(i.blendEquation(i.FUNC_ADD),M=xs,P=xs),le)switch(Y){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",Y);break}else switch(Y){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dc:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",Y);break}y=null,T=null,D=null,w=null,R.set(0,0,0),L=0,_=Y,B=le}return}At=At||mt,It=It||dt,Yt=Yt||Dt,(mt!==M||At!==P)&&(i.blendEquationSeparate(Nt[mt],Nt[At]),M=mt,P=At),(dt!==y||Dt!==T||It!==D||Yt!==w)&&(i.blendFuncSeparate(it[dt],it[Dt],it[It],it[Yt]),y=dt,T=Dt,D=It,w=Yt),(_e.equals(R)===!1||Pt!==L)&&(i.blendColor(_e.r,_e.g,_e.b,Pt),R.copy(_e),L=Pt),_=Y,B=!1}function St(Y,mt){Y.side===We?nt(i.CULL_FACE):q(i.CULL_FACE);let dt=Y.side===Ke;mt&&(dt=!dt),ft(dt),Y.blending===es&&Y.transparent===!1?xt(gs):xt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Dt=Y.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),gt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(Y){b!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),b=Y)}function et(Y){Y!==Gu?(q(i.CULL_FACE),Y!==I&&(Y===Lc?i.cullFace(i.BACK):Y===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),I=Y}function Tt(Y){Y!==m&&(A&&i.lineWidth(Y),m=Y)}function gt(Y,mt,dt){Y?(q(i.POLYGON_OFFSET_FILL),(g!==mt||v!==dt)&&(g=mt,v=dt,o.getReversed()&&(mt=-mt,dt=-dt),i.polygonOffset(mt,dt))):nt(i.POLYGON_OFFSET_FILL)}function Ot(Y){Y?q(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function vt(Y){Y===void 0&&(Y=i.TEXTURE0+C-1),U!==Y&&(i.activeTexture(Y),U=Y)}function Lt(Y,mt,dt){dt===void 0&&(U===null?dt=i.TEXTURE0+C-1:dt=U);let Dt=N[dt];Dt===void 0&&(Dt={type:void 0,texture:void 0},N[dt]=Dt),(Dt.type!==Y||Dt.texture!==mt)&&(U!==dt&&(i.activeTexture(dt),U=dt),i.bindTexture(Y,mt||lt[Y]),Dt.type=Y,Dt.texture=mt)}function X(){let Y=N[U];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function wt(){try{i.texSubImage3D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function ie(){try{i.texStorage2D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function W(){try{i.texStorage3D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function z(){try{i.texImage2D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function st(){try{i.texImage3D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function j(Y){return u[Y]!==void 0?u[Y]:i.getParameter(Y)}function tt(Y,mt){u[Y]!==mt&&(i.pixelStorei(Y,mt),u[Y]=mt)}function pt(Y){k.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),k.copy(Y))}function Mt(Y){$.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),$.copy(Y))}function ct(Y,mt){let dt=c.get(mt);dt===void 0&&(dt=new WeakMap,c.set(mt,dt));let Dt=dt.get(Y);Dt===void 0&&(Dt=i.getUniformBlockIndex(mt,Y.name),i.uniformBlockBinding(mt,Dt,Dt),dt.set(Y,Dt))}function ht(Y,mt,dt){let At=c.get(mt).get(Y);l[At]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,dt),l[At]=dt)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},U=null,N={},d={},l={},f=new WeakMap,p=[],S=null,x=!1,_=null,M=null,y=null,T=null,P=null,D=null,w=null,R=new he(0,0,0),L=0,B=!1,b=null,I=null,m=null,g=null,v=null,k.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:nt,bindFramebuffer:bt,drawBuffers:_t,useProgram:Rt,setBlending:xt,setMaterial:St,setFlipSided:ft,setCullFace:et,setLineWidth:Tt,setPolygonOffset:gt,setScissorTest:Ot,activeTexture:vt,bindTexture:Lt,unbindTexture:X,compressedTexImage2D:Xt,compressedTexImage3D:qt,texImage2D:z,texImage3D:st,pixelStorei:tt,getParameter:j,updateUBOMapping:ct,uniformBlockBinding:ht,texStorage2D:ie,texStorage3D:W,texSubImage2D:Gt,texSubImage3D:wt,compressedTexSubImage2D:xe,compressedTexSubImage3D:kt,scissor:pt,viewport:Mt,reset:yt}}function o_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,S=new FinalizationRegistry(W=>p.delete(W)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(W,z){return x?new OffscreenCanvas(W,z):Dr("canvas")}function M(W,z,st){let j=1,tt=ie(W);if((tt.width>st||tt.height>st)&&(j=st/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let pt=Math.floor(j*tt.width),Mt=Math.floor(j*tt.height);d===void 0&&(d=_(pt,Mt));let ct=z?_(pt,Mt):d;return ct.width=pt,ct.height=Mt,ct.getContext("2d").drawImage(W,0,0,pt,Mt),ce("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+pt+"x"+Mt+")."),ct}else return"data"in W&&ce("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),W;return W}function y(W){return W.generateMipmaps}function T(W){i.generateMipmap(W)}function P(W){return W.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?i.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(W,z,st,j,tt,pt=!1){if(W!==null){if(i[W]!==void 0)return i[W];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let Mt;j&&(Mt=t.get("EXT_texture_norm16"),Mt||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=z;if(z===i.RED&&(st===i.FLOAT&&(ct=i.R32F),st===i.HALF_FLOAT&&(ct=i.R16F),st===i.UNSIGNED_BYTE&&(ct=i.R8),st===i.UNSIGNED_SHORT&&Mt&&(ct=Mt.R16_EXT),st===i.SHORT&&Mt&&(ct=Mt.R16_SNORM_EXT)),z===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(ct=i.R8UI),st===i.UNSIGNED_SHORT&&(ct=i.R16UI),st===i.UNSIGNED_INT&&(ct=i.R32UI),st===i.BYTE&&(ct=i.R8I),st===i.SHORT&&(ct=i.R16I),st===i.INT&&(ct=i.R32I)),z===i.RG&&(st===i.FLOAT&&(ct=i.RG32F),st===i.HALF_FLOAT&&(ct=i.RG16F),st===i.UNSIGNED_BYTE&&(ct=i.RG8),st===i.UNSIGNED_SHORT&&Mt&&(ct=Mt.RG16_EXT),st===i.SHORT&&Mt&&(ct=Mt.RG16_SNORM_EXT)),z===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(ct=i.RG8UI),st===i.UNSIGNED_SHORT&&(ct=i.RG16UI),st===i.UNSIGNED_INT&&(ct=i.RG32UI),st===i.BYTE&&(ct=i.RG8I),st===i.SHORT&&(ct=i.RG16I),st===i.INT&&(ct=i.RG32I)),z===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),st===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),st===i.UNSIGNED_INT&&(ct=i.RGB32UI),st===i.BYTE&&(ct=i.RGB8I),st===i.SHORT&&(ct=i.RGB16I),st===i.INT&&(ct=i.RGB32I)),z===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),st===i.UNSIGNED_INT&&(ct=i.RGBA32UI),st===i.BYTE&&(ct=i.RGBA8I),st===i.SHORT&&(ct=i.RGBA16I),st===i.INT&&(ct=i.RGBA32I)),z===i.RGB&&(st===i.UNSIGNED_SHORT&&Mt&&(ct=Mt.RGB16_EXT),st===i.SHORT&&Mt&&(ct=Mt.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),z===i.RGBA){let ht=pt?Ir:Ce.getTransfer(tt);st===i.FLOAT&&(ct=i.RGBA32F),st===i.HALF_FLOAT&&(ct=i.RGBA16F),st===i.UNSIGNED_BYTE&&(ct=ht===Oe?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&Mt&&(ct=Mt.RGBA16_EXT),st===i.SHORT&&Mt&&(ct=Mt.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function w(W,z){let st;return W?z===null||z===si||z===ys?st=i.DEPTH24_STENCIL8:z===ri?st=i.DEPTH32F_STENCIL8:z===or&&(st=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===si||z===ys?st=i.DEPTH_COMPONENT24:z===ri?st=i.DEPTH_COMPONENT32F:z===or&&(st=i.DEPTH_COMPONENT16),st}function R(W,z){return y(W)===!0||W.isFramebufferTexture&&W.minFilter!==fn&&W.minFilter!==En?Math.log2(Math.max(z.width,z.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?z.mipmaps.length:1}function L(W){let z=new WeakRef(W);n.get(W).__ref=z,p.add(z),S.register(W,z,z)}function B(W){let z=n.get(W).__ref;z!==void 0&&(p.delete(z),S.unregister(z))}function b(W){m(W.target)}function I(W){g(W.target)}function m(W){W.removeEventListener("dispose",b),B(W),C(W),W.isVideoTexture&&h.delete(W),W.isHTMLTexture&&u.delete(W)}function g(W){W.removeEventListener("dispose",I),B(W),O(W)}function v(){for(let W of p){let z=W.deref();z!==void 0&&(z.isRenderTarget===!0?g(z):m(z))}p.clear(),u.clear()}function C(W){let z=n.get(W);if(z.__webglInit===void 0)return;let st=W.source,j=f.get(st);if(j){let tt=j[z.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&A(W),Object.keys(j).length===0&&f.delete(st)}n.remove(W)}function A(W){let z=n.get(W);i.deleteTexture(z.__webglTexture);let st=W.source,j=f.get(st);delete j[z.__cacheKey],o.memory.textures--}function O(W){let z=n.get(W);z.__depthDisposeCallback&&z.__depthDisposeCallback();let st=W.depthTexture;if(st&&st.renderTarget===W&&m(st),W.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(z.__webglFramebuffer[tt]))for(let pt=0;pt<z.__webglFramebuffer[tt].length;pt++)i.deleteFramebuffer(z.__webglFramebuffer[tt][pt]);else i.deleteFramebuffer(z.__webglFramebuffer[tt]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[tt])}else{if(Array.isArray(z.__webglFramebuffer))for(let tt=0;tt<z.__webglFramebuffer.length;tt++)i.deleteFramebuffer(z.__webglFramebuffer[tt]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let tt=0;tt<z.__webglColorRenderbuffer.length;tt++)z.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[tt]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let j=W.textures;for(let tt=0,pt=j.length;tt<pt;tt++){let Mt=n.get(j[tt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(j[tt])}n.remove(W)}let F=0;function U(){F=0}function N(){return F}function G(W){F=W}function V(){let W=F;return W>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,W}function k(W){let z=[];return z.push(W.wrapS),z.push(W.wrapT),z.push(W.wrapR||0),z.push(W.magFilter),z.push(W.minFilter),z.push(W.anisotropy),z.push(W.internalFormat),z.push(W.format),z.push(W.type),z.push(W.generateMipmaps),z.push(W.mipmapsAutoUpdate),z.push(W.premultiplyAlpha),z.push(W.flipY),z.push(W.unpackAlignment),z.push(W.colorSpace),z.join()}function $(W,z){let st=n.get(W);if(W.isVideoTexture&&xe(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&st.__version!==W.version){let j=W.image;if(j===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{St(st,W,z);return}}else W.isExternalTexture&&(st.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+z)}function Q(W,z){let st=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&st.__version!==W.version){St(st,W,z);return}else W.isExternalTexture&&(st.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+z)}function lt(W,z){let st=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&st.__version!==W.version){St(st,W,z);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+z)}function q(W,z){let st=n.get(W);if(W.version>0&&st.__version!==W.version){ft(st,W,z);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+z)}let nt={[Ws]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},bt={[fn]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},_t={[mf]:i.NEVER,[nh]:i.ALWAYS,[gf]:i.LESS,[th]:i.LEQUAL,[xf]:i.EQUAL,[eh]:i.GEQUAL,[_f]:i.GREATER,[yf]:i.NOTEQUAL};function Rt(W,z){if(z.type===ri&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===En||z.magFilter===Ya||z.magFilter===io||z.magFilter===Ni||z.minFilter===En||z.minFilter===Ya||z.minFilter===io||z.minFilter===Ni)&&ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(W,i.TEXTURE_WRAP_S,nt[z.wrapS]),i.texParameteri(W,i.TEXTURE_WRAP_T,nt[z.wrapT]),(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)&&i.texParameteri(W,i.TEXTURE_WRAP_R,nt[z.wrapR]),i.texParameteri(W,i.TEXTURE_MAG_FILTER,bt[z.magFilter]),i.texParameteri(W,i.TEXTURE_MIN_FILTER,bt[z.minFilter]),z.compareFunction&&(i.texParameteri(W,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(W,i.TEXTURE_COMPARE_FUNC,_t[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===fn||z.minFilter!==io&&z.minFilter!==Ni||z.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||n.get(z).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(W,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,s.getMaxAnisotropy())),n.get(z).__currentAnisotropy=z.anisotropy}}}function Nt(W,z){let st=!1;W.__webglInit===void 0&&(W.__webglInit=!0,z.addEventListener("dispose",b),L(z));let j=z.source,tt=f.get(j);tt===void 0&&(tt={},f.set(j,tt));let pt=k(z);if(pt!==W.__cacheKey){tt[pt]===void 0&&(tt[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,st=!0),tt[pt].usedTimes++;let Mt=tt[W.__cacheKey];Mt!==void 0&&(tt[W.__cacheKey].usedTimes--,Mt.usedTimes===0&&A(z)),W.__cacheKey=pt,W.__webglTexture=tt[pt].texture}return st}function it(W,z,st){return Math.floor(Math.floor(W/st)/z)}function xt(W,z,st,j){let pt=W.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,z.width,z.height,st,j,z.data);else{pt.sort((Y,mt)=>Y.start-mt.start);let Mt=0;for(let Y=1;Y<pt.length;Y++){let mt=pt[Mt],dt=pt[Y],Dt=mt.start+mt.count,At=it(dt.start,z.width,4),It=it(mt.start,z.width,4);dt.start<=Dt+1&&At===It&&it(dt.start+dt.count-1,z.width,4)===At?mt.count=Math.max(mt.count,dt.start+dt.count-mt.start):(++Mt,pt[Mt]=dt)}pt.length=Mt+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,z.width);for(let Y=0,mt=pt.length;Y<mt;Y++){let dt=pt[Y],Dt=Math.floor(dt.start/4),At=Math.ceil(dt.count/4),It=Dt%z.width,Yt=Math.floor(Dt/z.width),_e=At,Pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(i.TEXTURE_2D,0,It,Yt,_e,Pt,st,j,z.data)}W.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function St(W,z,st){let j=i.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),z.isData3DTexture&&(j=i.TEXTURE_3D);let tt=Nt(W,z),pt=z.source;e.bindTexture(j,W.__webglTexture,i.TEXTURE0+st);let Mt=n.get(pt);if(pt.version!==Mt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let Pt=Ce.getPrimaries(Ce.workingColorSpace),le=z.colorSpace===Ui?null:Ce.getPrimaries(z.colorSpace),Se=z.colorSpace===Ui||Pt===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}e.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment);let ht=M(z.image,!1,s.maxTextureSize);ht=kt(z,ht);let yt=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),mt=D(z.internalFormat,yt,Y,z.normalized,z.colorSpace,z.isVideoTexture);Rt(j,z);let dt,Dt=z.mipmaps,At=z.isVideoTexture!==!0,It=Mt.__version===void 0||tt===!0,Yt=pt.dataReady,_e=R(z,ht);if(z.isDepthTexture)mt=w(z.format===Oi,z.type),It&&(At?e.texStorage2D(i.TEXTURE_2D,1,mt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,mt,ht.width,ht.height,0,yt,Y,null));else if(z.isDataTexture)if(Dt.length>0){At&&It&&e.texStorage2D(i.TEXTURE_2D,_e,mt,Dt[0].width,Dt[0].height);for(let Pt=0,le=Dt.length;Pt<le;Pt++)dt=Dt[Pt],At?Yt&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,dt.width,dt.height,yt,Y,dt.data):e.texImage2D(i.TEXTURE_2D,Pt,mt,dt.width,dt.height,0,yt,Y,dt.data);z.generateMipmaps=!1}else At?(It&&e.texStorage2D(i.TEXTURE_2D,_e,mt,ht.width,ht.height),Yt&&xt(z,ht,yt,Y)):e.texImage2D(i.TEXTURE_2D,0,mt,ht.width,ht.height,0,yt,Y,ht.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){At&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,mt,Dt[0].width,Dt[0].height,ht.depth);for(let Pt=0,le=Dt.length;Pt<le;Pt++)if(dt=Dt[Pt],z.format!==ai)if(yt!==null)if(At){if(Yt)if(z.layerUpdates.size>0){let Se=dh(dt.width,dt.height,z.format,z.type);for(let Bt of z.layerUpdates){let Ue=dt.data.subarray(Bt*Se/dt.data.BYTES_PER_ELEMENT,(Bt+1)*Se/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,Bt,dt.width,dt.height,1,yt,Ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,0,dt.width,dt.height,ht.depth,yt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pt,mt,dt.width,dt.height,ht.depth,0,dt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,0,dt.width,dt.height,ht.depth,yt,Y,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Pt,mt,dt.width,dt.height,ht.depth,0,yt,Y,dt.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{At&&It&&e.texStorage2D(i.TEXTURE_2D,_e,mt,Dt[0].width,Dt[0].height);for(let Pt=0,le=Dt.length;Pt<le;Pt++)dt=Dt[Pt],z.format!==ai?yt!==null?At?Yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Pt,0,0,dt.width,dt.height,yt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Pt,mt,dt.width,dt.height,0,dt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Yt&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,dt.width,dt.height,yt,Y,dt.data):e.texImage2D(i.TEXTURE_2D,Pt,mt,dt.width,dt.height,0,yt,Y,dt.data)}else if(z.isDataArrayTexture)if(At){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,mt,ht.width,ht.height,ht.depth),Yt)if(z.layerUpdates.size>0){let Pt=dh(ht.width,ht.height,z.format,z.type);for(let le of z.layerUpdates){let Se=ht.data.subarray(le*Pt/ht.data.BYTES_PER_ELEMENT,(le+1)*Pt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,ht.width,ht.height,1,yt,Y,Se)}z.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,yt,Y,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,ht.width,ht.height,ht.depth,0,yt,Y,ht.data);else if(z.isData3DTexture)At?(It&&e.texStorage3D(i.TEXTURE_3D,_e,mt,ht.width,ht.height,ht.depth),Yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,yt,Y,ht.data)):e.texImage3D(i.TEXTURE_3D,0,mt,ht.width,ht.height,ht.depth,0,yt,Y,ht.data);else if(z.isFramebufferTexture){if(It)if(At)e.texStorage2D(i.TEXTURE_2D,_e,mt,ht.width,ht.height);else{let Pt=ht.width,le=ht.height;for(let Se=0;Se<_e;Se++)e.texImage2D(i.TEXTURE_2D,Se,mt,Pt,le,0,yt,Y,null),Pt>>=1,le>>=1}}else if(z.isHTMLTexture){if("texElementImage2D"in i){let Pt=i.canvas;if(Pt.hasAttribute("layoutsubtree")||Pt.setAttribute("layoutsubtree","true"),ht.parentNode!==Pt){Pt.appendChild(ht),u.add(z),Pt.onpaint=le=>{let Se=le.changedElements;for(let Bt of u)Se.includes(Bt.image)&&(Bt.needsUpdate=!0)},Pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let Se=i.RGBA,Bt=i.RGBA,Ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Se,Bt,Ue,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(At&&It){let Pt=ie(Dt[0]);e.texStorage2D(i.TEXTURE_2D,_e,mt,Pt.width,Pt.height)}for(let Pt=0,le=Dt.length;Pt<le;Pt++)dt=Dt[Pt],At?Yt&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,yt,Y,dt):e.texImage2D(i.TEXTURE_2D,Pt,mt,yt,Y,dt);z.generateMipmaps=!1}else if(At){if(It){let Pt=ie(ht);e.texStorage2D(i.TEXTURE_2D,_e,mt,Pt.width,Pt.height)}Yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Y,ht)}else e.texImage2D(i.TEXTURE_2D,0,mt,yt,Y,ht);y(z)&&z.mipmapsAutoUpdate===!0&&T(j),Mt.__version=pt.version,z.onUpdate&&z.onUpdate(z)}W.__version=z.version}function ft(W,z,st){if(z.image.length!==6)return;let j=Nt(W,z),tt=z.source;e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+st);let pt=n.get(tt);if(tt.version!==pt.__version||j===!0){e.activeTexture(i.TEXTURE0+st);let Mt=Ce.getPrimaries(Ce.workingColorSpace),ct=z.colorSpace===Ui?null:Ce.getPrimaries(z.colorSpace),ht=z.colorSpace===Ui||Mt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let yt=z.isCompressedTexture||z.image[0].isCompressedTexture,Y=z.image[0]&&z.image[0].isDataTexture,mt=[];for(let Bt=0;Bt<6;Bt++)!yt&&!Y?mt[Bt]=M(z.image[Bt],!0,s.maxCubemapSize):mt[Bt]=Y?z.image[Bt].image:z.image[Bt],mt[Bt]=kt(z,mt[Bt]);let dt=mt[0],Dt=r.convert(z.format,z.colorSpace),At=r.convert(z.type),It=D(z.internalFormat,Dt,At,z.normalized,z.colorSpace),Yt=z.isVideoTexture!==!0,_e=pt.__version===void 0||j===!0,Pt=tt.dataReady,le=R(z,dt);Rt(i.TEXTURE_CUBE_MAP,z);let Se;if(z.isDepthTexture){if(It=w(z.format===Oi,z.type),_e)if(Yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,dt.width,dt.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,dt.width,dt.height,0,Dt,At,null)}else if(yt){Yt&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,It,dt.width,dt.height);for(let Bt=0;Bt<6;Bt++){Se=mt[Bt].mipmaps;for(let Ue=0;Ue<Se.length;Ue++){let ln=Se[Ue];z.format!==ai?Dt!==null?Yt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue,0,0,ln.width,ln.height,Dt,ln.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue,It,ln.width,ln.height,0,ln.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue,0,0,ln.width,ln.height,Dt,At,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue,It,ln.width,ln.height,0,Dt,At,ln.data)}}}else{if(Se=z.mipmaps,Yt&&_e){Se.length>0&&le++;let Bt=ie(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,It,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Y){Yt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,mt[Bt].width,mt[Bt].height,Dt,At,mt[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,mt[Bt].width,mt[Bt].height,0,Dt,At,mt[Bt].data);for(let Ue=0;Ue<Se.length;Ue++){let Hi=Se[Ue].image[Bt].image;Yt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue+1,0,0,Hi.width,Hi.height,Dt,At,Hi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue+1,It,Hi.width,Hi.height,0,Dt,At,Hi.data)}}else{Yt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,Dt,At,mt[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,Dt,At,mt[Bt]);for(let Ue=0;Ue<Se.length;Ue++){let ln=Se[Ue];Yt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue+1,0,0,Dt,At,ln.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue+1,It,Dt,At,ln.image[Bt])}}}y(z)&&z.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),pt.__version=tt.version,z.onUpdate&&z.onUpdate(z)}W.__version=z.version}function et(W,z,st,j,tt,pt){let Mt=r.convert(st.format,st.colorSpace),ct=r.convert(st.type),ht=D(st.internalFormat,Mt,ct,st.normalized,st.colorSpace),yt=n.get(z),Y=n.get(st);if(Y.__renderTarget=z,!yt.__hasExternalTextures){let mt=Math.max(1,z.width>>pt),dt=Math.max(1,z.height>>pt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,pt,ht,mt,dt,z.depth,0,Mt,ct,null):e.texImage2D(tt,pt,ht,mt,dt,0,Mt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,W),wt(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,tt,Y.__webglTexture,0,Gt(z)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,tt,Y.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(W,z,st){if(i.bindRenderbuffer(i.RENDERBUFFER,W),z.depthBuffer){let j=z.depthTexture,tt=j&&j.isDepthTexture?j.type:null,pt=w(z.stencilBuffer,tt),Mt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(z)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(z),pt,z.width,z.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(z),pt,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,pt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,W)}else{let j=z.textures;for(let tt=0;tt<j.length;tt++){let pt=j[tt],Mt=r.convert(pt.format,pt.colorSpace),ct=r.convert(pt.type),ht=D(pt.internalFormat,Mt,ct,pt.normalized,pt.colorSpace);wt(z)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(z),ht,z.width,z.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(z),ht,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,ht,z.width,z.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(W,z,st){let j=z.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,W),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(z.depthTexture);tt.__renderTarget=z;let pt=j?z.depthTexture.image[0]:z.depthTexture.image;(!tt.__webglTexture||pt.width!==z.width||pt.height!==z.height)&&(pt.width=z.width,pt.height=z.height,z.depthTexture.needsUpdate=!0),j?q(z.depthTexture,0):$(z.depthTexture,0);let Mt=tt.__webglTexture,ct=Gt(z),ht=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,yt=z.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(z.depthTexture.format===Ii)wt(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,ht,Mt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,yt,ht,Mt,0);else if(z.depthTexture.format===Oi)wt(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,ht,Mt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,yt,ht,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(W){let z=n.get(W),st=W.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==W.depthTexture){let j=W.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),j){let tt=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),z.__depthDisposeCallback=tt}z.__boundDepthTexture=j}if(W.depthTexture&&!z.__autoAllocateDepthBuffer)if(st)for(let j=0;j<6;j++)gt(z.__webglFramebuffer[j],W,j);else W.texture.mipmaps.length>0?gt(z.__webglFramebuffer[0],W,0):gt(z.__webglFramebuffer,W,0);else if(st){z.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[j]),z.__webglDepthbuffer[j]===void 0)z.__webglDepthbuffer[j]=i.createRenderbuffer(),Tt(z.__webglDepthbuffer[j],W,!1);else{let tt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=z.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,pt)}}else if(W.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=i.createRenderbuffer(),Tt(z.__webglDepthbuffer,W,!1);else{let tt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=z.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(W,z,st){let j=n.get(W);z!==void 0&&et(j.__webglFramebuffer,W,W.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&Ot(W)}function Lt(W){let z=W.texture,st=n.get(W),j=n.get(z);W.addEventListener("dispose",I),L(W);let tt=W.textures,pt=W.isWebGLCubeRenderTarget===!0,Mt=tt.length>1;if(Mt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=z.version,o.memory.textures++),pt){st.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(z.mipmaps.length>0){st.__webglFramebuffer[ct]=[];for(let ht=0;ht<z.mipmaps.length;ht++)st.__webglFramebuffer[ct][ht]=i.createFramebuffer()}else st.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(z.mipmaps.length>0){st.__webglFramebuffer=[];for(let ct=0;ct<z.mipmaps.length;ct++)st.__webglFramebuffer[ct]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ct=0,ht=tt.length;ct<ht;ct++){let yt=n.get(tt[ct]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(W.samples>0&&wt(W)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){let ht=tt[ct];st.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[ct]);let yt=r.convert(ht.format,ht.colorSpace),Y=r.convert(ht.type),mt=D(ht.internalFormat,yt,Y,ht.normalized,ht.colorSpace,W.isXRRenderTarget===!0),dt=Gt(W);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,mt,W.width,W.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,st.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),W.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(st.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,z);for(let ct=0;ct<6;ct++)if(z.mipmaps.length>0)for(let ht=0;ht<z.mipmaps.length;ht++)et(st.__webglFramebuffer[ct][ht],W,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else et(st.__webglFramebuffer[ct],W,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);y(z)?T(i.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let ct=0,ht=tt.length;ct<ht;ct++){let yt=tt[ct],Y=n.get(yt),mt=i.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(mt=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Y.__webglTexture),Rt(mt,yt),et(st.__webglFramebuffer,W,yt,i.COLOR_ATTACHMENT0+ct,mt,0),y(yt)&&T(mt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(ct=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,j.__webglTexture),Rt(ct,z),z.mipmaps.length>0)for(let ht=0;ht<z.mipmaps.length;ht++)et(st.__webglFramebuffer[ht],W,z,i.COLOR_ATTACHMENT0,ct,ht);else et(st.__webglFramebuffer,W,z,i.COLOR_ATTACHMENT0,ct,0);y(z)?T(ct):z.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),e.unbindTexture()}W.depthBuffer&&Ot(W)}function X(W){let z=W.textures;for(let st=0,j=z.length;st<j;st++){let tt=z[st];if(y(tt)&&tt.mipmapsAutoUpdate===!0){let pt=P(W),Mt=n.get(tt).__webglTexture;e.bindTexture(pt,Mt),T(pt),e.unbindTexture()}}}let Xt=[];function qt(W){if(W.samples>0){if(wt(W)===!1){let z=W.textures,st=W.width,j=W.height,tt=i.COLOR_BUFFER_BIT,pt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(W),ct=z.length>1;if(ct)for(let yt=0;yt<z.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let yt=0;yt<z.length;yt++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[yt]);let Y=n.get(z[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,st,j,0,0,st,j,tt,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+yt),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&Xt.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let yt=0;yt<z.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[yt]);let Y=n.get(z[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){let z=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[z])}}}function Gt(W){return Math.min(s.maxSamples,W.samples)}function wt(W){let z=n.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function xe(W){let z=o.render.frame;h.get(W)!==z&&(h.set(W,z),W.update())}function kt(W,z){let st=W.colorSpace,j=W.format,tt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||st!==Pr&&st!==Ui&&(Ce.getTransfer(st)===Oe?(j!==ai||tt!==Fn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",st)),z}function ie(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.getTextureUnits=N,this.setTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=Q,this.setTexture3D=lt,this.setTextureCube=q,this.rebindTextures=vt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=et,this.useMultisampledRTT=wt,this.dispose=v}function a_(i,t){function e(n,s=Ui){let r,o=Ce.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return i.BYTE;if(n===Yc)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===Kc)return i.RGB;if(n===ai)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===Qc)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===is)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===so||n===ro||n===oo||n===ao)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===ol||n===al||n===ll||n===lo||n===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===al)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lo)return r.COMPRESSED_RG11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl||n===Ml||n===vl||n===Sl||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Tl||n===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===Rl||n===co||n===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _i({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,S=typeof XRWebGLBinding<"u",x=new Ah,_={},M=e.getContextAttributes(),y=null,T=null,P=[],D=[],w=new Ct,R=null,L=null,B=new un;B.viewport=new Ye;let b=new un;b.viewport=new Ye;let I=[B,b],m=new ka,g=null,v=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let $=P[k];return $===void 0&&($=new Zs,P[k]=$),$.getTargetRaySpace()},this.getControllerGrip=function(k){let $=P[k];return $===void 0&&($=new Zs,P[k]=$),$.getGripSpace()},this.getHand=function(k){let $=P[k];return $===void 0&&($=new Zs,P[k]=$),$.getHandSpace()};function C(k){let $=D.indexOf(k.inputSource);if($===-1)return;let Q=P[$];Q!==void 0&&(Q.update(k.inputSource,k.frame,c||o),Q.dispatchEvent({type:k.type,data:k.inputSource}))}function A(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",O);for(let k=0;k<P.length;k++){let $=D[k];$!==null&&(D[k]=null,P[k].disconnect($))}g=null,v=null,x.reset();for(let k in _)delete _[k];if(t.setRenderTarget(y),f=null,d=null,u=null,s=null,T=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),L!==null){let k=L.camera;k.fov=L.fov,k.zoom=L.zoom,k.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",A),s.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,lt=null,q=null;M.depth&&(q=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=M.stencil?Oi:Ii,lt=M.stencil?ys:si);let nt={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new Dn(d.textureWidth,d.textureHeight,{format:ai,type:Fn,depthTexture:new Di(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Dn(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(k){for(let $=0;$<k.removed.length;$++){let Q=k.removed[$],lt=D.indexOf(Q);lt>=0&&(D[lt]=null,P[lt].disconnect(Q))}for(let $=0;$<k.added.length;$++){let Q=k.added[$],lt=D.indexOf(Q);if(lt===-1){for(let nt=0;nt<P.length;nt++)if(nt>=D.length){D.push(Q),lt=nt;break}else if(D[nt]===null){D[nt]=Q,lt=nt;break}if(lt===-1)break}let q=P[lt];q&&q.connect(Q)}}function F(k,$){$===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices($.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let $=k.near,Q=k.far;x.texture!==null&&(x.depthNear>0&&($=x.depthNear),x.depthFar>0&&(Q=x.depthFar)),m.near=b.near=B.near=$,m.far=b.far=B.far=Q,(g!==m.near||v!==m.far)&&(s.updateRenderState({depthNear:m.near,depthFar:m.far}),g=m.near,v=m.far),m.layers.mask=k.layers.mask|6,B.layers.mask=m.layers.mask&-5,b.layers.mask=m.layers.mask&-3;let lt=k.parent,q=m.cameras;F(m,lt);for(let nt=0;nt<q.length;nt++)F(q[nt],lt);m.projectionMatrix.copy(B.projectionMatrix),m.projectionMatrixInverse.copy(B.projectionMatrixInverse),L===null&&k.isPerspectiveCamera&&(L={camera:k,fov:k.fov,zoom:k.zoom}),U(k,m,lt)};function U(k,$,Q){Q===null?k.matrix.copy($.matrixWorld):(k.matrix.copy(Q.matrixWorld),k.matrix.invert(),k.matrix.multiply($.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=qs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(m)},this.getCameraTexture=function(k){return _[k]};let N=null;function G(k,$){if(h=$.getViewerPose(c||o),p=$,h!==null){let Q=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let lt=!1;Q.length!==m.cameras.length&&(m.cameras.length=0,lt=!0);for(let _t=0;_t<Q.length;_t++){let Rt=Q[_t],Nt=null;if(f!==null)Nt=f.getViewport(Rt);else{let xt=u.getViewSubImage(d,Rt);Nt=xt.viewport,_t===0&&(t.setRenderTargetTextures(T,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(T))}let it=I[_t];it===void 0&&(it=new un,it.layers.enable(_t),it.viewport=new Ye,I[_t]=it),it.matrix.fromArray(Rt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Rt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),_t===0&&(m.matrix.copy(it.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),lt===!0&&m.cameras.push(it)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let _t=u.getDepthInformation(Q[0]);_t&&_t.isValid&&_t.texture&&x.init(_t,s.renderState)}if(q&&q.includes("camera-access")&&S){t.state.unbindTexture(),u=n.getBinding();for(let _t=0;_t<Q.length;_t++){let Rt=Q[_t].camera;if(Rt){let Nt=_[Rt];Nt||(Nt=new qr,_[Rt]=Nt);let it=u.getCameraImage(Rt);Nt.sourceTexture=it}}}}for(let Q=0;Q<P.length;Q++){let lt=D[Q],q=P[Q];lt!==null&&q!==void 0&&q.update(lt,$,c||o)}N&&N(k,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let V=new t0;V.setAnimationLoop(G),this.setAnimationLoop=function(k){N=k},this.dispose=function(){}}},h_=new Le,h0=new me;h0.set(-1,0,0,0,1,0,0,0,1);function u_(i,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,hh(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,M,y,T){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),u(x,_)):_.isMeshPhongMaterial?(r(x,_),h(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),d(x,_),_.isMeshPhysicalMaterial&&f(x,_,T)):_.isMeshMatcapMaterial?(r(x,_),p(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),S(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(o(x,_),_.isLineDashedMaterial&&a(x,_)):_.isPointsMaterial?l(x,_,M,y):_.isSpriteMaterial?c(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===Ke&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===Ke&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let M=t.get(_),y=M.envMap,T=M.envMapRotation;y&&(x.envMap.value=y,x.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(T)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(h0),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function o(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function a(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function l(x,_,M,y){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*M,x.scale.value=y*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function u(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function d(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function f(x,_,M){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Ke&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,_){_.matcap&&(x.matcap.value=_.matcap)}function S(x,_){let M=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f_(i,t,e,n){let s={},r={};function o(M,y){let T=y.program;n.uniformBlockBinding(M,T,s[M.id])}function a(M,y){let T=s[M.id];T===void 0&&(p(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",x));let P=y.program;n.updateUBOMapping(M,P);let D=t.render.frame;r[M.id]!==D&&(c(M),r[M.id]=D)}function l(M){let y=i.createBuffer(),T=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,P),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(M){let y=s[M.id],T=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let D=0,w=T.length;D<w;D++){let R=T[D];if(Array.isArray(R))for(let L=0,B=R.length;L<B;L++)h(R[L],D,L,P);else h(R,D,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,y,T,P){if(d(M,y,T,P)===!0){let D=M.__offset,w=M.value;if(Array.isArray(w)){let R=0;for(let L=0;L<w.length;L++){let B=w[L],b=S(B,!0);u(B,M.__data,R),R+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else u(w,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,M.__data)}}function u(M,y,T){typeof M=="number"||typeof M=="boolean"?y[T]=M:M.isMatrix3?(y[T]=M.elements[0],y[T+1]=M.elements[1],y[T+2]=M.elements[2],y[T+3]=0,y[T+4]=M.elements[3],y[T+5]=M.elements[4],y[T+6]=M.elements[5],y[T+7]=0,y[T+8]=M.elements[6],y[T+9]=M.elements[7],y[T+10]=M.elements[8],y[T+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-T),T):M.toArray(y,T)}function d(M,y,T,P){let D=M.value,w=y+"_"+T;if(Array.isArray(D)){P[w]===void 0&&(P[w]=[]);let R=P[w],L=!1;for(let B=0;B<D.length;B++)f(D[B],R,B)===!0&&(L=!0);return L}return f(D,P,w)}function f(M,y,T){if(y[T]===void 0)return typeof M=="number"||typeof M=="boolean"?y[T]=M:ArrayBuffer.isView(M)?y[T]=M.slice():y[T]=M.clone(),!0;{let P=y[T];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return y[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function p(M){let y=M.uniforms,T=0,P=16;for(let w=0,R=y.length;w<R;w++){let L=Array.isArray(y[w])?y[w]:[y[w]];for(let B=0,b=L.length;B<b;B++){let I=L[B],m=Array.isArray(I.value)?I.value:[I.value],g=Array.isArray(y[w])||Array.isArray(I.value),v=T;for(let A=0,O=m.length;A<O;A++){let F=m[A],U=S(F,g),N=T%P,G=N%U.boundary,V=N+G;T+=G,V!==0&&P-V<U.storage&&(T+=P-V),A===0&&(v=T),T+=U.storage}let C=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new C((T-v)/Float32Array.BYTES_PER_ELEMENT),I.__offset=v}}let D=T%P;return D>0&&(T+=P-D),M.__size=T,M.__cache={},this}function S(M,y){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(M){let y=M.target;y.removeEventListener("dispose",x),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:_}}var d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function p_(){return yi===null&&(yi=new ya(d_,16,16,is,oi),yi.name="DFG_LUT",yi.minFilter=En,yi.magFilter=En,yi.wrapS=fi,yi.wrapT=fi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Nl=class{constructor(t={}){let{canvas:e=Mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let S=f,x=new Set([ja,Qa,Ka]),_=new Set([Fn,si,or,ys,$a,Ja]),M=new Uint32Array(4),y=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},P=null,D=null,w=[],R=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,b=!1,I=null,m=null,g=null,v=null;this._outputColorSpace=pn;let C=0,A=0,O=null,F=-1,U=null,N=new Ye,G=new Ye,V=null,k=new he(0),$=0,Q=e.width,lt=e.height,q=1,nt=null,bt=null,_t=new Ye(0,0,Q,lt),Rt=new Ye(0,0,Q,lt),Nt=!1,it=new ps,xt=new Ma,St=!1,ft=!1,et=new Le,Tt=new Z,gt=new Ye,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Lt(){return O===null?q:1}let X=n;function Xt(H,J){return e.getContext(H,J)}let qt,Gt,wt,xe,kt,ie,W,z,st,j,tt,pt,Mt,ct,ht,yt,Y,mt,dt,Dt,At,It,Yt;try{let H={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wa}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Se,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),X===null){let J="webgl2";if(X=Xt(J,H),X===null)throw Xt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(H){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),fe("WebGLRenderer: "+H.message),H}function _e(){qt=new T1(X),qt.init(),At=new a_(X,qt),Gt=new p1(X,qt,t,At),wt=new r_(X,qt),Gt.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),m=X.createFramebuffer(),g=X.createFramebuffer(),v=X.createFramebuffer(),xe=new R1(X),kt=new Xx,ie=new o_(X,qt,wt,kt,Gt,At,xe),W=new E1(B),z=new Pp(X),It=new f1(X,z),st=new w1(X,z,xe,It),j=new P1(X,st,z,It,xe),mt=new C1(X,Gt,ie),ht=new m1(kt),tt=new Wx(B,W,qt,Gt,It,ht),pt=new u_(B,kt),Mt=new Yx,ct=new jx(qt),Y=new u1(B,W,wt,j,p,l),yt=new s_(B,j,Gt),Yt=new f_(X,xe,Gt,wt),dt=new d1(X,qt,xe),Dt=new A1(X,qt,xe),xe.programs=tt.programs,B.capabilities=Gt,B.extensions=qt,B.properties=kt,B.renderLists=Mt,B.shadowMap=yt,B.state=wt,B.info=xe}S!==Fn&&(L=new L1(S,e.width,e.height,a,s,r));let Pt=new Rh(B,X);this.xr=Pt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let H=qt.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=qt.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(H){H!==void 0&&(q=H,this.setSize(Q,lt,!1))},this.getSize=function(H){return H.set(Q,lt)},this.setSize=function(H,J,ut=!0){if(Pt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=H,lt=J,e.width=Math.floor(H*q),e.height=Math.floor(J*q),ut===!0&&(e.style.width=H+"px",e.style.height=J+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,H,J)},this.getDrawingBufferSize=function(H){return H.set(Q*q,lt*q).floor()},this.setDrawingBufferSize=function(H,J,ut){Q=H,lt=J,q=ut,e.width=Math.floor(H*ut),e.height=Math.floor(J*ut),this.setViewport(0,0,H,J)},this.setEffects=function(H){if(S===Fn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(H){for(let J=0;J<H.length;J++)if(H[J].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(H||[])},this.getCurrentViewport=function(H){return H.copy(N)},this.getViewport=function(H){return H.copy(_t)},this.setViewport=function(H,J,ut,rt){H.isVector4?_t.set(H.x,H.y,H.z,H.w):_t.set(H,J,ut,rt),wt.viewport(N.copy(_t).multiplyScalar(Lt()).round())},this.getScissor=function(H){return H.copy(Rt)},this.setScissor=function(H,J,ut,rt){H.isVector4?Rt.set(H.x,H.y,H.z,H.w):Rt.set(H,J,ut,rt),wt.scissor(G.copy(Rt).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(H){wt.setScissorTest(Nt=H)},this.setOpaqueSort=function(H){nt=H},this.setTransparentSort=function(H){bt=H},this.getClearColor=function(H){return H.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(H=!0,J=!0,ut=!0){let rt=0;if(H){let at=!1;if(O!==null){let Ft=O.texture.format;at=x.has(Ft)}if(at){let Ft=O.texture.type,Zt=_.has(Ft),Ut=Y.getClearColor(),Ht=Y.getClearAlpha(),te=Ut.r,Me=Ut.g,Ae=Ut.b;Zt?(M[0]=te,M[1]=Me,M[2]=Ae,M[3]=Ht,X.clearBufferuiv(X.COLOR,0,M)):(y[0]=te,y[1]=Me,y[2]=Ae,y[3]=Ht,X.clearBufferiv(X.COLOR,0,y))}else rt|=X.COLOR_BUFFER_BIT}J&&(rt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(rt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&X.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(H){H.setRenderer(this),I=H},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Y.dispose(),Mt.dispose(),ct.dispose(),ie.dispose(),kt.dispose(),W.dispose(),j.dispose(),st.dispose(),It.dispose(),Yt.dispose(),tt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Zh),Pt.removeEventListener("sessionend",$h),as.stop()};function le(H){H.preventDefault(),Nr("WebGLRenderer: Context Lost."),b=!0}function Se(){Nr("WebGLRenderer: Context Restored."),b=!1;let H=xe.autoReset,J=yt.enabled,ut=yt.autoUpdate,rt=yt.needsUpdate,at=yt.type;_e(),xe.autoReset=H,yt.enabled=J,yt.autoUpdate=ut,yt.needsUpdate=rt,yt.type=at}function Bt(H){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function Ue(H){let J=H.target;J.removeEventListener("dispose",Ue),ln(J)}function ln(H){Hi(H),kt.remove(H)}function Hi(H){let J=kt.get(H).programs;J!==void 0&&(J.forEach(function(ut){tt.releaseProgram(ut)}),H.isShaderMaterial&&tt.releaseShaderCache(H))}this.renderBufferDirect=function(H,J,ut,rt,at,Ft){J===null&&(J=Ot);let Zt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Ut=rd(H,J,ut,rt,at);wt.setMaterial(rt,Zt);let Ht=ut.index,te=1;if(rt.wireframe===!0){if(Ht=st.getWireframeAttribute(ut),Ht===void 0)return;te=2}let Me=ut.drawRange,Ae=ut.attributes.position,$t=Me.start*te,Re=(Me.start+Me.count)*te;Ft!==null&&($t=Math.max($t,Ft.start*te),Re=Math.min(Re,(Ft.start+Ft.count)*te)),Ht!==null?($t=Math.max($t,0),Re=Math.min(Re,Ht.count)):Ae!=null&&($t=Math.max($t,0),Re=Math.min(Re,Ae.count));let Qe=Re-$t;if(Qe<0||Qe===1/0)return;It.setup(at,rt,Ut,ut,Ht);let Ge,Be=dt;if(Ht!==null&&(Ge=z.get(Ht),Be=Dt,Be.setIndex(Ge)),at.isMesh)rt.wireframe===!0?(wt.setLineWidth(rt.wireframeLinewidth*Lt()),Be.setMode(X.LINES)):Be.setMode(X.TRIANGLES);else if(at.isLine){let xn=rt.linewidth;xn===void 0&&(xn=1),wt.setLineWidth(xn*Lt()),at.isLineSegments?Be.setMode(X.LINES):at.isLineLoop?Be.setMode(X.LINE_LOOP):Be.setMode(X.LINE_STRIP)}else at.isPoints?Be.setMode(X.POINTS):at.isSprite&&Be.setMode(X.TRIANGLES);if(at.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))Be.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let xn=at._multiDrawStarts,Jt=at._multiDrawCounts,Sn=at._multiDrawCount,Ne=Ht?z.get(Ht).bytesPerElement:1,ls=kt.get(rt).currentProgram.getUniforms();for(let _n=0;_n<Sn;_n++)ls.setValue(X,"_gl_DrawID",_n),Be.render(xn[_n]/Ne,Jt[_n])}else if(at.isInstancedMesh)Be.renderInstances($t,Qe,at.count);else if(ut.isInstancedBufferGeometry){let xn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Jt=Math.min(ut.instanceCount,xn);Be.renderInstances($t,Qe,Jt)}else Be.render($t,Qe)};function Yh(H,J,ut,rt){I!==null&&H.isNodeMaterial&&I.setObject(rt,H),St===!0&&ht.setState(H,ut,!1),H.transparent===!0&&H.side===We&&H.forceSinglePass===!1?(H.side=Ke,H.needsUpdate=!0,mr(H,J,rt),H.side=ts,H.needsUpdate=!0,mr(H,J,rt),H.side=We):mr(H,J,rt)}this.compile=function(H,J,ut=null){ut===null&&(ut=H),I!==null&&I.renderStart(H,J,ut),D=ct.get(ut),D.init(J),R.push(D),ut.traverseVisible(function(at){at.isLight&&at.layers.test(J.layers)&&(D.pushLight(at),at.castShadow&&D.pushShadow(at))}),H!==ut&&H.traverseVisible(function(at){at.isLight&&at.layers.test(J.layers)&&(D.pushLight(at),at.castShadow&&D.pushShadow(at))}),D.setupLights(),I!==null&&I.updateLights(D.state.lightsArray),ft=this.localClippingEnabled,St=ht.init(this.clippingPlanes,ft),St===!0&&ht.setGlobalState(this.clippingPlanes,J),I!==null&&yt.render(D.state.shadowsArray,ut,J);let rt=new Set;return H.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Ft=at.material;if(Ft)if(Array.isArray(Ft))for(let Zt=0;Zt<Ft.length;Zt++){let Ut=Ft[Zt];Yh(Ut,ut,J,at),rt.add(Ut)}else Yh(Ft,ut,J,at),rt.add(Ft)}),D=R.pop(),I!==null&&I.renderEnd(),rt},this.compileAsync=function(H,J,ut=null){let rt=this.compile(H,J,ut);return new Promise(at=>{function Ft(){if(rt.forEach(function(Zt){let Ht=kt.get(Zt).currentProgram;(Ht===void 0||Ht.isReady())&&rt.delete(Zt)}),rt.size===0){at(H);return}setTimeout(Ft,10)}qt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let Zl=null;function id(H){Zl&&Zl(H)}function Zh(){as.stop()}function $h(){as.start()}let as=new t0;as.setAnimationLoop(id),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(H){Zl=H,Pt.setAnimationLoop(H),H===null?as.stop():as.start()},Pt.addEventListener("sessionstart",Zh),Pt.addEventListener("sessionend",$h),this.render=function(H,J){if(J!==void 0&&J.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;I!==null&&I.renderStart(H,J);let ut=Pt.enabled===!0&&Pt.isPresenting===!0,rt=L!==null&&(O===null||ut)&&L.begin(B,O);if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(J),J=Pt.getCamera()),H.isScene===!0&&H.onBeforeRender(B,H,J,O),D=ct.get(H,R.length),D.init(J),D.state.textureUnits=ie.getTextureUnits(),R.push(D),et.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?xt.setFromArrayCamera(J):it.setFromProjectionMatrix(et,Xn,J.reversedDepth),ft=this.localClippingEnabled,St=ht.init(this.clippingPlanes,ft),P=Mt.get(H,w.length),P.init(),w.push(P),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let Zt=B.xr.getDepthSensingMesh();Zt!==null&&$l(Zt,J,-1/0,B.sortObjects)}$l(H,J,0,B.sortObjects),P.finish(),I!==null&&I.updateLights(D.state.lightsArray),B.sortObjects===!0&&P.sort(nt,bt),vt=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,vt&&Y.addToRenderList(P,H),this.info.autoReset===!0&&this.info.reset(),St===!0&&ht.beginShadows();let at=D.state.shadowsArray;if(yt.render(at,H,J),St===!0&&ht.endShadows(),(rt&&L.hasRenderPass())===!1){let Zt=P.opaque,Ut=P.transmissive;if(D.setupLights(),J.isArrayCamera){let Ht=J.cameras;if(Ut.length>0)for(let te=0,Me=Ht.length;te<Me;te++){let Ae=Ht[te];Kh(Zt,Ut,H,Ae)}vt&&Y.render(H);for(let te=0,Me=Ht.length;te<Me;te++){let Ae=Ht[te];Jh(P,H,Ae,Ae.viewport)}}else Ut.length>0&&Kh(Zt,Ut,H,J),vt&&Y.render(H),Jh(P,H,J)}O!==null&&A===0&&(ie.updateMultisampleRenderTarget(O),ie.updateRenderTargetMipmap(O)),rt&&L.end(B),H.isScene===!0&&H.onAfterRender(B,H,J),It.resetDefaultState(),F=-1,U=null,R.pop(),R.length>0?(D=R[R.length-1],ie.setTextureUnits(D.state.textureUnits),St===!0&&ht.setGlobalState(B.clippingPlanes,D.state.camera)):D=null,w.pop(),w.length>0?P=w[w.length-1]:P=null,I!==null&&I.renderEnd()};function $l(H,J,ut,rt){if(H.visible===!1)return;if(H.layers.test(J.layers)){if(H.isGroup)ut=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(J);else if(H.isLight)D.pushLight(H),H.castShadow&&D.pushShadow(H);else if(H.isSprite){let Zt=J.isArrayCamera?xt:it;if(!H.frustumCulled||H.intersectsFrustum(Zt)){rt&&gt.setFromMatrixPosition(H.matrixWorld).applyMatrix4(et);let Ut=j.update(H),Ht=H.material;Ht.visible&&P.push(H,Ut,Ht,ut,gt.z,null,J)}}else if(H.isMesh||H.isLine||H.isPoints){let Zt=J.isArrayCamera?xt:it;if(!H.frustumCulled||H.intersectsFrustum(Zt)){let Ut=j.update(H),Ht=H.material;if(rt&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),gt.copy(H.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),gt.copy(Ut.boundingSphere.center)),gt.applyMatrix4(H.matrixWorld).applyMatrix4(et)),Array.isArray(Ht)){let te=Ut.groups;for(let Me=0,Ae=te.length;Me<Ae;Me++){let $t=te[Me],Re=Ht[$t.materialIndex];Re&&Re.visible&&P.push(H,Ut,Re,ut,gt.z,$t,J)}}else Ht.visible&&P.push(H,Ut,Ht,ut,gt.z,null,J)}}}let Ft=H.children;for(let Zt=0,Ut=Ft.length;Zt<Ut;Zt++)$l(Ft[Zt],J,ut,rt)}function Jh(H,J,ut,rt){let{opaque:at,transmissive:Ft,transparent:Zt}=H;D.setupLightsView(ut),St===!0&&ht.setGlobalState(B.clippingPlanes,ut),rt&&wt.viewport(N.copy(rt)),at.length>0&&Eo(at,J,ut),Ft.length>0&&Eo(Ft,J,ut),Zt.length>0&&Eo(Zt,J,ut),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Kh(H,J,ut,rt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[rt.id]===void 0){let $t=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[rt.id]=new Dn(1,1,{generateMipmaps:!0,type:$t?oi:Fn,minFilter:Ni,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let Ft=D.state.transmissionRenderTarget[rt.id],Zt=rt.viewport||N;Ft.setSize(Zt.z*B.transmissionResolutionScale,Zt.w*B.transmissionResolutionScale);let Ut=B.getRenderTarget(),Ht=B.getActiveCubeFace(),te=B.getActiveMipmapLevel();B.setRenderTarget(Ft),B.getClearColor(k),$=B.getClearAlpha(),$<1&&B.setClearColor(16777215,.5),B.clear(),vt&&Y.render(ut);let Me=B.toneMapping;B.toneMapping=Yn;let Ae=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),D.setupLightsView(rt),St===!0&&ht.setGlobalState(B.clippingPlanes,rt),Eo(H,ut,rt),ie.updateMultisampleRenderTarget(Ft),ie.updateRenderTargetMipmap(Ft),qt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Re=0,Qe=J.length;Re<Qe;Re++){let Ge=J[Re],{object:Be,geometry:xn,material:Jt,group:Sn}=Ge;if(Jt.side===We&&Be.layers.test(rt.layers)){let Ne=Jt.side;Jt.side=Ke,Jt.needsUpdate=!0,Qh(Be,ut,rt,xn,Jt,Sn),Jt.side=Ne,Jt.needsUpdate=!0,$t=!0}}$t===!0&&(ie.updateMultisampleRenderTarget(Ft),ie.updateRenderTargetMipmap(Ft))}B.setRenderTarget(Ut,Ht,te),B.setClearColor(k,$),Ae!==void 0&&(rt.viewport=Ae),B.toneMapping=Me}function Eo(H,J,ut){let rt=J.isScene===!0?J.overrideMaterial:null;for(let at=0,Ft=H.length;at<Ft;at++){let Zt=H[at],{object:Ut,geometry:Ht,group:te}=Zt,Me=Zt.material;Me.allowOverride===!0&&rt!==null&&(Me=rt),Ut.layers.test(ut.layers)&&Qh(Ut,J,ut,Ht,Me,te)}}function Qh(H,J,ut,rt,at,Ft){I!==null&&at.isNodeMaterial&&I.setObject(H,at),H.onBeforeRender(B,J,ut,rt,at,Ft),H.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),at.onBeforeRender(B,J,ut,rt,H,Ft),at.transparent===!0&&at.side===We&&at.forceSinglePass===!1?(at.side=Ke,at.needsUpdate=!0,B.renderBufferDirect(ut,J,rt,at,H,Ft),at.side=ts,at.needsUpdate=!0,B.renderBufferDirect(ut,J,rt,at,H,Ft),at.side=We):B.renderBufferDirect(ut,J,rt,at,H,Ft),H.onAfterRender(B,J,ut,rt,at,Ft)}function jh(H){let J=0;for(let ut of H)ut.texture!==null&&J++;return J}function mr(H,J,ut){J.isScene!==!0&&(J=Ot);let rt=kt.get(H),at=D.state.lights,Ft=D.state.shadowsArray,Zt=at.state.version,Ut=tt.getParameters(H,at.state,Ft,J,ut,D.state.lightProbeGridArray),Ht=tt.getProgramCacheKey(Ut),te=rt.programs;rt.environment=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?J.environment:null,rt.fog=J.fog;let Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap;rt.envMap=W.get(H.envMap||rt.environment,Me),rt.envMapRotation=rt.environment!==null&&H.envMap===null?J.environmentRotation:H.envMapRotation,te===void 0&&(H.addEventListener("dispose",Ue),te=new Map,rt.programs=te,rt.programVariants=new Map);let Ae=te.get(Ht);if(Ae!==void 0){if(rt.currentProgram===Ae&&rt.lightsStateVersion===Zt)return eu(H,Ut),Ae}else Ut.uniforms=tt.getUniforms(H),I!==null&&H.isNodeMaterial&&I.build(H,ut,Ut),H.onBeforeCompile(Ut,B),Ae=tt.acquireProgram(Ut,Ht),te.set(Ht,Ae),rt.uniforms=Ut.uniforms;let $t=rt.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&($t.clippingPlanes=ht.uniform),eu(H,Ut),rt.needsLights=ad(H),rt.lightsStateVersion=Zt,rt.needsLights&&($t.ambientLightColor.value=at.state.ambient,$t.lightProbe.value=at.state.probe,$t.sunLights.value=at.state.sun,$t.sunLightShadows.value=at.state.sunShadow,$t.directionalLights.value=at.state.directional,$t.directionalLightShadows.value=at.state.directionalShadow,$t.spotLights.value=at.state.spot,$t.spotLightShadows.value=at.state.spotShadow,$t.rectAreaLights.value=at.state.rectArea,$t.ltc_1.value=at.state.rectAreaLTC1,$t.ltc_2.value=at.state.rectAreaLTC2,$t.pointLights.value=at.state.point,$t.pointLightShadows.value=at.state.pointShadow,$t.hemisphereLights.value=at.state.hemi,$t.sunShadowMatrix.value=at.state.sunShadowMatrix,$t.sunShadowCascade.value=at.state.sunShadowCascade,$t.directionalShadowMatrix.value=at.state.directionalShadowMatrix,$t.spotLightMatrix.value=at.state.spotLightMatrix,$t.spotLightMap.value=at.state.spotLightMap,$t.pointShadowMatrix.value=at.state.pointShadowMatrix),rt.numLightProbeGrids=jh(D.state.lightProbeGridArray),rt.currentProgram=Ae,rt.uniformsList=null,Ae}function sd(H,J,ut,rt,at){let Ft=kt.get(H),Zt=Ft.currentProgram.id+","+rt+","+at,Ut=Ft.programVariants.get(Zt);return Ut===void 0?(Ut=mr(H,J,ut),Ft.programVariants.set(Zt,Ut)):(Ft.currentProgram=Ut,Ft.uniformsList=null,Ft.outputColorSpace=rt,Ft.toneMapping=at),Ut}function tu(H){if(H.uniformsList===null){let J=H.currentProgram.getUniforms();H.uniformsList=ar.seqWithValue(J.seq,H.uniforms)}return H.uniformsList}function eu(H,J){let ut=kt.get(H);ut.outputColorSpace=J.outputColorSpace,ut.batching=J.batching,ut.batchingColor=J.batchingColor,ut.instancing=J.instancing,ut.instancingColor=J.instancingColor,ut.instancingMorph=J.instancingMorph,ut.skinning=J.skinning,ut.morphTargets=J.morphTargets,ut.morphNormals=J.morphNormals,ut.morphColors=J.morphColors,ut.morphTargetsCount=J.morphTargetsCount,ut.numClippingPlanes=J.numClippingPlanes,ut.numIntersection=J.numClipIntersection,ut.vertexAlphas=J.vertexAlphas,ut.vertexTangents=J.vertexTangents,ut.toneMapping=J.toneMapping}function rd(H,J,ut,rt,at){J.isScene!==!0&&(J=Ot),ie.resetTextureUnits();let Ft=J.fog,Zt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?J.environment:null,Ut=O===null?B.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ce.workingColorSpace,Ht=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,te=W.get(rt.envMap||Zt,Ht),Me=rt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Ae=!!ut.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),$t=!!ut.morphAttributes.position,Re=!!ut.morphAttributes.normal,Qe=!!ut.morphAttributes.color,Ge=Yn;rt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ge=B.toneMapping);let Be=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,xn=Be!==void 0?Be.length:0,Jt=kt.get(rt),Sn=D.state.lights;if(St===!0&&(ft===!0||H!==U)){let Xe=H===U&&rt.id===F;ht.setState(rt,H,Xe)}let Ne=!1,ls=!1;rt.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Sn.state.version||at.isBatchedMesh&&Jt.batching===!1||!at.isBatchedMesh&&Jt.batching===!0||at.isBatchedMesh&&Jt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Jt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Jt.instancing===!1||!at.isInstancedMesh&&Jt.instancing===!0||at.isSkinnedMesh&&Jt.skinning===!1||!at.isSkinnedMesh&&Jt.skinning===!0||at.isInstancedMesh&&Jt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Jt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Jt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Jt.instancingMorph===!1&&at.morphTexture!==null||Jt.envMap!==te||rt.fog===!0&&Jt.fog!==Ft||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==ht.numPlanes||Jt.numIntersection!==ht.numIntersection)||Jt.vertexAlphas!==Me||Jt.vertexTangents!==Ae||Jt.morphTargets!==$t||Jt.morphNormals!==Re||Jt.morphColors!==Qe||Jt.morphTargetsCount!==xn||Jt.numLightProbeGrids!==jh(D.state.lightProbeGridArray)?Ne=!0:(Jt.outputColorSpace!==Ut||Jt.toneMapping!==Ge)&&(ls=!0):(Ne=!0,Jt.__version=rt.version);let _n=Jt.currentProgram;(Ne===!0||ls===!0)&&(_n=ls===!0?sd(rt,J,at,Ut,Ge):mr(rt,J,at),I&&rt.isNodeMaterial&&I.onUpdateProgram(rt,_n,Jt));let To=!1,Gi=!1,cs=!1,Pe=_n.getUniforms(),dn=Jt.uniforms;if(wt.useProgram(_n.program)&&(To=!0,Gi=!0,cs=!0),rt.id!==F&&(F=rt.id,Gi=!0),To||U!==H){wt.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),Pe.setValue(X,"projectionMatrix",H.projectionMatrix),Pe.setValue(X,"viewMatrix",H.matrixWorldInverse);let cn=Pe.map.cameraPosition;cn!==void 0&&cn.setValue(X,Tt.setFromMatrixPosition(H.matrixWorld)),Gt.logarithmicDepthBuffer&&Pe.setValue(X,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Pe.setValue(X,"isOrthographic",H.isOrthographicCamera===!0),U!==H&&(U=H,Gi=!0,cs=!0)}if(Jt.needsLights&&(Sn.state.sunShadowMap.length>0&&Pe.setValue(X,"sunShadowMap",Sn.state.sunShadowMap,ie),Sn.state.directionalShadowMap.length>0&&Pe.setValue(X,"directionalShadowMap",Sn.state.directionalShadowMap,ie),Sn.state.spotShadowMap.length>0&&Pe.setValue(X,"spotShadowMap",Sn.state.spotShadowMap,ie),Sn.state.pointShadowMap.length>0&&Pe.setValue(X,"pointShadowMap",Sn.state.pointShadowMap,ie)),at.isSkinnedMesh){Pe.setOptional(X,at,"bindMatrix"),Pe.setOptional(X,at,"bindMatrixInverse");let Xe=at.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Pe.setValue(X,"boneTexture",Xe.boneTexture,ie))}at.isBatchedMesh&&(Pe.setOptional(X,at,"batchingTexture"),Pe.setValue(X,"batchingTexture",at._matricesTexture,ie),Pe.setOptional(X,at,"batchingIdTexture"),Pe.setValue(X,"batchingIdTexture",at._indirectTexture,ie),Pe.setOptional(X,at,"batchingColorTexture"),at._colorsTexture!==null&&Pe.setValue(X,"batchingColorTexture",at._colorsTexture,ie));let Qn=ut.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&mt.update(at,ut,_n),(Gi||Jt.receiveShadow!==at.receiveShadow)&&(Jt.receiveShadow=at.receiveShadow,Pe.setValue(X,"receiveShadow",at.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&J.environment!==null&&(dn.envMapIntensity.value=J.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=p_()),Gi){if(Pe.setValue(X,"toneMappingExposure",B.toneMappingExposure),Jt.needsLights&&od(dn,cs),Ft&&rt.fog===!0&&pt.refreshFogUniforms(dn,Ft),pt.refreshMaterialUniforms(dn,rt,q,lt,D.state.transmissionRenderTarget[H.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Xe=T,cn=0;for(let Ei of D.state.lightProbeGridArray)Ei.texture!==null&&(Xe.textures[cn]=Ei.texture,Xe.min[cn]=Ei.boundingBox.min,Xe.max[cn]=Ei.boundingBox.max,Xe.resolution[cn]=Ei.resolution,cn++);for(let Ei in Xe)Xe[Ei].length=cn;dn.probesSH.value=Xe.textures,dn.probesMin.value=Xe.min,dn.probesMax.value=Xe.max,dn.probesResolution.value=Xe.resolution}ar.upload(X,tu(Jt),dn,ie)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(ar.upload(X,tu(Jt),dn,ie),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Pe.setValue(X,"center",at.center),Pe.setValue(X,"modelViewMatrix",at.modelViewMatrix),Pe.setValue(X,"normalMatrix",at.normalMatrix),Pe.setValue(X,"modelMatrix",at.matrixWorld),rt.uniformsGroups!==void 0){let Xe=rt.uniformsGroups;for(let cn=0,Ei=Xe.length;cn<Ei;cn++){let iu=Xe[cn];Yt.update(iu,_n),Yt.bind(iu,_n)}}return _n}function od(H,J){H.ambientLightColor.needsUpdate=J,H.lightProbe.needsUpdate=J,H.sunLights.needsUpdate=J,H.sunLightShadows.needsUpdate=J,H.directionalLights.needsUpdate=J,H.directionalLightShadows.needsUpdate=J,H.pointLights.needsUpdate=J,H.pointLightShadows.needsUpdate=J,H.spotLights.needsUpdate=J,H.spotLightShadows.needsUpdate=J,H.rectAreaLights.needsUpdate=J,H.hemisphereLights.needsUpdate=J}function ad(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(H,J,ut){let rt=kt.get(H);rt.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),kt.get(H.texture).__webglTexture=J,kt.get(H.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ut,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,J){let ut=kt.get(H);ut.__webglFramebuffer=J,ut.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(H,J=0,ut=0){O=H,C=J,A=ut;let rt=null,at=!1,Ft=!1;if(H){let Ut=kt.get(H);if(Ut.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(X.FRAMEBUFFER,Ut.__webglFramebuffer),N.copy(H.viewport),G.copy(H.scissor),V=H.scissorTest,wt.viewport(N),wt.scissor(G),wt.setScissorTest(V),F=-1;return}else if(Ut.__webglFramebuffer===void 0)ie.setupRenderTarget(H);else if(Ut.__hasExternalTextures)ie.rebindTextures(H,kt.get(H.texture).__webglTexture,kt.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let Me=H.depthTexture;if(Ut.__boundDepthTexture!==Me){if(Me!==null&&kt.has(Me)&&(H.width!==Me.image.width||H.height!==Me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(H)}}let Ht=H.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ft=!0);let te=kt.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(te[J])?rt=te[J][ut]:rt=te[J],at=!0):H.samples>0&&ie.useMultisampledRTT(H)===!1?rt=kt.get(H).__webglMultisampledFramebuffer:Array.isArray(te)?rt=te[ut]:rt=te,N.copy(H.viewport),G.copy(H.scissor),V=H.scissorTest}else N.copy(_t).multiplyScalar(q).floor(),G.copy(Rt).multiplyScalar(q).floor(),V=Nt;if(ut!==0&&(rt=m),wt.bindFramebuffer(X.FRAMEBUFFER,rt)&&wt.drawBuffers(H,rt),wt.viewport(N),wt.scissor(G),wt.setScissorTest(V),at){let Ut=kt.get(H.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ut.__webglTexture,ut)}else if(Ft){let Ut=J;for(let Ht=0;Ht<H.textures.length;Ht++){let te=kt.get(H.textures[Ht]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ht,te.__webglTexture,ut,Ut)}}else if(H!==null&&ut!==0){let Ut=kt.get(H.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ut.__webglTexture,ut)}F=-1};function nu(H){let J=kt.get(H);return(J.__readFormat!==H.format||J.__readType!==H.type)&&(J.__readFormat=H.format,J.__readType=H.type,J.__formatReadable=Gt.textureFormatReadable(H.format),J.__typeReadable=Gt.textureTypeReadable(H.type)),J}this.readRenderTargetPixels=function(H,J,ut,rt,at,Ft,Zt,Ut=0){if(!(H&&H.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=kt.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Zt!==void 0&&(Ht=Ht[Zt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){wt.bindFramebuffer(X.FRAMEBUFFER,Ht);try{let te=H.textures[Ut],Me=te.format,Ae=te.type;H.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ut);let $t=nu(te);if($t.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=H.width-rt&&ut>=0&&ut<=H.height-at&&X.readPixels(J,ut,rt,at,At.convert(Me),At.convert(Ae),Ft)}finally{let te=O!==null?kt.get(O).__webglFramebuffer:null;wt.bindFramebuffer(X.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(H,J,ut,rt,at,Ft,Zt,Ut=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=kt.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Zt!==void 0&&(Ht=Ht[Zt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(J>=0&&J<=H.width-rt&&ut>=0&&ut<=H.height-at){wt.bindFramebuffer(X.FRAMEBUFFER,Ht);let te=H.textures[Ut],Me=te.format,Ae=te.type;H.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ut);let $t=nu(te);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Re),X.bufferData(X.PIXEL_PACK_BUFFER,Ft.byteLength,X.STREAM_READ),X.readPixels(J,ut,rt,at,At.convert(Me),At.convert(Ae),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Qe=O!==null?kt.get(O).__webglFramebuffer:null;wt.bindFramebuffer(X.FRAMEBUFFER,Qe);let Ge=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Sf(X,Ge,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Re),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ft),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Re),X.deleteSync(Ge),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,J=null,ut=0){let rt=Math.pow(2,-ut),at=Math.floor(H.image.width*rt),Ft=Math.floor(H.image.height*rt),Zt=J!==null?J.x:0,Ut=J!==null?J.y:0;ie.setTexture2D(H,0),X.copyTexSubImage2D(X.TEXTURE_2D,ut,0,0,Zt,Ut,at,Ft),wt.unbindTexture()},this.copyTextureToTexture=function(H,J,ut=null,rt=null,at=0,Ft=0){let Zt,Ut,Ht,te,Me,Ae,$t,Re,Qe,Ge=H.isCompressedTexture?H.mipmaps[Ft]:H.image;if(ut!==null)Zt=ut.max.x-ut.min.x,Ut=ut.max.y-ut.min.y,Ht=ut.isBox3?ut.max.z-ut.min.z:1,te=ut.min.x,Me=ut.min.y,Ae=ut.isBox3?ut.min.z:0;else{let Pe=Math.pow(2,-at);Zt=Math.floor(Ge.width*Pe),Ut=Math.floor(Ge.height*Pe),H.isDataArrayTexture?Ht=Ge.depth:H.isData3DTexture?Ht=Math.floor(Ge.depth*Pe):Ht=1,te=0,Me=0,Ae=0}rt!==null?($t=rt.x,Re=rt.y,Qe=rt.z):($t=0,Re=0,Qe=0);let Be=At.convert(J.format),xn=At.convert(J.type),Jt;J.isData3DTexture?(ie.setTexture3D(J,0),Jt=X.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ie.setTexture2DArray(J,0),Jt=X.TEXTURE_2D_ARRAY):(ie.setTexture2D(J,0),Jt=X.TEXTURE_2D),wt.activeTexture(X.TEXTURE0),wt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,J.flipY),wt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),wt.pixelStorei(X.UNPACK_ALIGNMENT,J.unpackAlignment);let Sn=wt.getParameter(X.UNPACK_ROW_LENGTH),Ne=wt.getParameter(X.UNPACK_IMAGE_HEIGHT),ls=wt.getParameter(X.UNPACK_SKIP_PIXELS),_n=wt.getParameter(X.UNPACK_SKIP_ROWS),To=wt.getParameter(X.UNPACK_SKIP_IMAGES);wt.pixelStorei(X.UNPACK_ROW_LENGTH,Ge.width),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ge.height),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,te),wt.pixelStorei(X.UNPACK_SKIP_ROWS,Me),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,Ae);let Gi=H.isDataArrayTexture||H.isData3DTexture,cs=J.isDataArrayTexture||J.isData3DTexture;if(H.isDepthTexture){let Pe=kt.get(H),dn=kt.get(J),Qn=kt.get(Pe.__renderTarget),Xe=kt.get(dn.__renderTarget);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Qn.__webglFramebuffer),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let cn=0;cn<Ht;cn++)Gi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,kt.get(H).__webglTexture,at,Ae+cn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,kt.get(J).__webglTexture,Ft,Qe+cn)),X.blitFramebuffer(te,Me,te+Zt,Me+Ut,$t,Re,$t+Zt,Re+Ut,X.DEPTH_BUFFER_BIT,X.NEAREST);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(at!==0||H.isRenderTargetTexture||kt.has(H)){let Pe=kt.get(H),dn=kt.get(J);wt.bindFramebuffer(X.READ_FRAMEBUFFER,g),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,v);for(let Qn=0;Qn<Ht;Qn++)Gi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Pe.__webglTexture,at,Ae+Qn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pe.__webglTexture,at),cs?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,dn.__webglTexture,Ft,Qe+Qn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,dn.__webglTexture,Ft),at!==0?X.blitFramebuffer(te,Me,te+Zt,Me+Ut,$t,Re,$t+Zt,Re+Ut,X.COLOR_BUFFER_BIT,X.NEAREST):cs?X.copyTexSubImage3D(Jt,Ft,$t,Re,Qe+Qn,te,Me,Zt,Ut):X.copyTexSubImage2D(Jt,Ft,$t,Re,te,Me,Zt,Ut);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else cs?H.isDataTexture||H.isData3DTexture?X.texSubImage3D(Jt,Ft,$t,Re,Qe,Zt,Ut,Ht,Be,xn,Ge.data):J.isCompressedArrayTexture?X.compressedTexSubImage3D(Jt,Ft,$t,Re,Qe,Zt,Ut,Ht,Be,Ge.data):X.texSubImage3D(Jt,Ft,$t,Re,Qe,Zt,Ut,Ht,Be,xn,Ge):H.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ft,$t,Re,Zt,Ut,Be,xn,Ge.data):H.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ft,$t,Re,Ge.width,Ge.height,Be,Ge.data):X.texSubImage2D(X.TEXTURE_2D,Ft,$t,Re,Zt,Ut,Be,xn,Ge);wt.pixelStorei(X.UNPACK_ROW_LENGTH,Sn),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ne),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,ls),wt.pixelStorei(X.UNPACK_SKIP_ROWS,_n),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,To),Ft===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&X.generateMipmap(Jt),wt.unbindTexture()},this.initRenderTarget=function(H){kt.get(H).__webglFramebuffer===void 0&&ie.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?ie.setTextureCube(H,0):H.isData3DTexture?ie.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?ie.setTexture2DArray(H,0):ie.setTexture2D(H,0),wt.unbindTexture()},this.resetState=function(){C=0,A=0,O=null,wt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var E={bg:462899,navy:661056,n2:990546,n3:1253722,n4:1715576,royal:1983704,r2:3365104,white:16054015,black:329485},De='"Familjen Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif',ue='"IBM Plex Mono", ui-monospace, Menlo, monospace',ve=(i,t,e)=>Math.min(e,Math.max(t,i)),K=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function de(i){return new he(E.navy).lerp(new he(E.royal),ve(i,0,1)).getHex()}var ee=class{constructor(){this.fills=new Map,this.lines=new Map}_fill(t,e){let s=(t.index?t.toNonIndexed():t).attributes.position.array;this.fills.has(e)||this.fills.set(e,[]),this.fills.get(e).push(s)}_lines(t,e){this.lines.has(e)||this.lines.set(e,[]),this.lines.get(e).push(t)}solid(t,e,n=.85,s=28){return e!=null&&this._fill(t,e),n>0&&this._lines(new Ji(t,s).attributes.position.array,n),this}fill(t,e){return this._fill(t,e),this}edges(t,e=.85,n=28){return this._lines(new Ji(t,n).attributes.position.array,e),this}box(t,e,n,s,r,o,a,l=.85,c=0){let h=new ze(t,e,n);return c&&h.rotateY(c),h.translate(s,r,o),this.solid(h,a,l)}seg(t,e=.6){return this._lines(new Float32Array(t),e),this}poly(t,e=.6,n=!1){let s=[];for(let r=0;r<t.length-1;r++)s.push(...t[r],...t[r+1]);return n&&t.length>2&&s.push(...t[t.length-1],...t[0]),this.seg(s,e)}prism(t,e,n,s,r=.85,o=0,a=.22){let l=new Ve(t.map(([h,u])=>new Ct(h,-u))),c=new wn(l,{depth:n-e,bevelEnabled:!1,curveSegments:12});if(c.rotateX(-Math.PI/2),c.translate(0,e,0),this.solid(c,s,r,30),o>0)for(let h=e+o;h<n-.5;h+=o){let u=t.map(([d,f])=>[d,h,f]);this.poly(u,a,!0)}return this}build(t=!0){let e=new ae;for(let[n,s]of this.fills){let r=s.reduce((h,u)=>h+u.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new se;l.setAttribute("position",new Je(o,3)),l.computeBoundingSphere();let c=new re({color:n,fog:t,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,side:We});e.add(new Vt(l,c))}for(let[n,s]of this.lines){let r=s.reduce((h,u)=>h+u.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new se;l.setAttribute("position",new Je(o,3)),l.computeBoundingSphere();let c=new Rn({color:E.white,transparent:n<1,opacity:n,fog:t,depthWrite:!1});e.add(new Li(l,c))}return e}};function Te(i,t,e,{repeat:n,aniso:s=8}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new Wr(r);return a.colorSpace=pn,a.anisotropy=s,u0.push(()=>{o.clearRect(0,0,i,t),e(o,i,t),a.needsUpdate=!0}),n&&(a.wrapS=a.wrapT=Ws,a.repeat.set(n[0],n[1])),a.userData={canvas:r,ctx:o},a}var u0=[];typeof document<"u"&&document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{for(let i of u0.splice(0))i()});var ot=(i,t=1)=>`rgba(${i>>16&255},${i>>8&255},${i&255},${t})`;function Fl(i,t,e,n=E.navy){return Te(512,512,(s,r,o)=>{s.fillStyle=ot(n),s.fillRect(0,0,r,o);let a=5,l=r/a;s.strokeStyle="rgba(244,246,255,.10)",s.lineWidth=2;for(let c=1;c<a;c++)s.beginPath(),s.moveTo(c*l,0),s.lineTo(c*l,o),s.moveTo(0,c*l),s.lineTo(r,c*l),s.stroke();s.strokeStyle="rgba(244,246,255,.26)",s.lineWidth=3,s.beginPath(),s.moveTo(1.5,0),s.lineTo(1.5,o),s.moveTo(0,1.5),s.lineTo(r,1.5),s.stroke()},{repeat:[t,e],aniso:16})}var Kt={HW:1.8,H:3,AZ:-12,END:-16.3,BZ:-13.4,BZD:-14.9,E0:7,RISE:6.15,SLOPE:Math.tan(Math.PI/6),CUT_Z:-6,TX:22.8,TY:-5,TZ:0};Kt.E1=Kt.E0+Kt.RISE/Kt.SLOPE;Kt.TOP=Kt.E1+2;Kt.TZ=9+Kt.E1;Kt.WELL0=Kt.E0+(Kt.TY*-1-2.6)/Kt.SLOPE;var f0=i=>new Z(i.z+Kt.TX,i.y+Kt.TY,-i.x+Kt.TZ),d0=i=>new Z(i.z,i.y,-i.x),p0=i=>new Z(Kt.TZ-i.z,i.y-Kt.TY,i.x-Kt.TX);function m0(){return{x0:Kt.END+Kt.TX,x1:Kt.AZ+Kt.TX,z0:Kt.TZ-Kt.TOP,z1:Kt.TZ-Kt.WELL0}}function Ih(i){let e=n=>n>11?n:.55*Math.log1p(Math.exp(n/.55));return Kt.SLOPE*(e(i-Kt.E0)-e(i-Kt.E1))}function Ch(i,t,e){let n=Te(Math.round(i*300),Math.round(t*300),e,{aniso:8});return new Vt(new jt(i,t),new re({map:n,fog:!1}))}function Ph(i,t,e){return(n,s,r)=>{n.fillStyle=ot(E.royal),n.fillRect(0,0,s,r),n.strokeStyle=ot(E.white,.9),n.lineWidth=Math.max(3,r*.025),n.strokeRect(r*.05,r*.05,s-r*.1,r-r*.1),n.fillStyle=ot(E.white),n.textBaseline="middle";let o=e==="right"?s-r*.44:r*.62,a=r/2,l=r*.28;n.beginPath(),e==="right"?(n.moveTo(o-l,a-l*.36),n.lineTo(o,a-l*.36),n.lineTo(o,a-l*.8),n.lineTo(o+l*.9,a),n.lineTo(o,a+l*.8),n.lineTo(o,a+l*.36),n.lineTo(o-l,a+l*.36)):(n.moveTo(o-l*.36,a+l),n.lineTo(o-l*.36,a),n.lineTo(o-l*.8,a),n.lineTo(o,a-l*.9),n.lineTo(o+l*.8,a),n.lineTo(o+l*.36,a),n.lineTo(o+l*.36,a+l)),n.closePath(),n.fill();let c=e==="right"?r*.32:r*1.15,h=e==="right"?o-l-r*.16-c:s-r*.2-c,u=r*.36;for(n.font=`600 ${Math.round(u)}px ${De}`;n.measureText(i).width>h&&u>r*.2;)u-=2,n.font=`600 ${Math.round(u)}px ${De}`;n.textAlign="left",n.fillText(i,c,r*.42),n.font=`500 ${Math.round(r*.16)}px ${ue}`,n.fillStyle=ot(E.white,.78),n.fillText(t.toUpperCase(),c,r*.76)}}function Bl(i){let{HW:t,H:e,AZ:n,END:s,BZ:r,BZD:o,E0:a,E1:l,TOP:c,RISE:h,SLOPE:u}=Kt,d=new ae,f=new ee,p=i?c+.05:8.2,S=E.n2,x=E.n3,_=E.navy,M=s,y=n,T=(M+y)/2,P=y-M;f.box(2*t+.2,.1,-s+.2,0,-.05,s/2+.1-.1,_,0);{let U=i?a+.1:p;f.box(U-t+.1,.1,P+.2,(t+U)/2,-.05,T,_,0)}let D=[];for(let U=0;U>=s;U-=1.2)D.push(-t,.012,U,t,.012,U);for(let U=-t+1.2;U<t;U+=1.2)D.push(U,.012,0,U,.012,s);for(let U=t;U<=Math.min(p,a);U+=1.2)D.push(U,.012,M,U,.012,y);for(let U of[M+1.2,M+2.4,M+3.6])D.push(t,.012,U,Math.min(p,a),.012,U);f.seg(D,.12),f.box(.3,.03,11.4,0,.03,-5.7,E.royal,0);let w=[],R=[[0,0],[0,-11.4],[.15,-12.4],[.7,-13.1],[1.6,r],[Math.min(p,a-.4),r]];for(let U of[-.15,.15])for(let N=0;N<R.length-1;N++){let[G,V]=R[N],[k,$]=R[N+1],Q=k-G,lt=$-V,q=Math.hypot(Q,lt),nt=-lt/q*U,bt=Q/q*U;w.push(G+nt,.048,V+bt,k+nt,.048,$+bt)}f.seg(w,.55);{let U=R.slice(1);for(let N=0;N<U.length-1;N++){let[G,V]=U[N],[k,$]=U[N+1],Q=(G+k)/2,lt=(V+$)/2,q=Math.hypot(k-G,$-V),nt=Math.atan2(k-G,$-V),bt=new ze(.3,.03,q+.02);bt.rotateY(nt),bt.translate(Q,.03,lt),f.fill(bt,E.royal)}}{let U=[];for(let N=-.4;N>-11.2;N-=.6)for(let G of[-.08,.08])U.push(G-.03,.05,N,G+.03,.05,N);for(let N=1.9;N<Math.min(p,a-.5);N+=.6)for(let G of[r-.08,r+.08])U.push(N,.05,G-.03,N,.05,G+.03);f.seg(U,.6)}let L=(U,N,G,V,k,$)=>{let Q=Math.hypot(G-U,V-N),lt=new ze(Q+.2,$-k,.1);lt.rotateY(-Math.atan2(V-N,G-U)),lt.translate((U+G)/2,(k+$)/2,(N+V)/2),f.fill(lt,S)},B=.05;L(-t-B,0,-t-B,s-.05,-.1,e+.1),L(t+B,0,t+B,n-B,-.1,e+.1),L(-t-.1,s-B,p,s-B,-.1,i?h-.01:e+.1),L(t,n+B,p,n+B,-.1,i?h-.01:e+.1),i?(L(-t-.1,B,t+.1,B,-.1,e+.1),L(p,M-.1,p,y+.1,-.1,h)):L(p,M,p,y,-.1,e+.1);let b=[],I=[],m=(U,N,G,V,k)=>{let $=Math.hypot(G-U,V-N),Q=(G-U)/$,lt=(V-N)/$,q=k[0]*.002,nt=k[1]*.002;for(let _t of[.12,1,2.62])b.push(U+q,_t,N+nt,G+q,_t,V+nt);for(let _t=1.2;_t<$-.1;_t+=2.4)b.push(U+Q*_t+q,.12,N+lt*_t+nt,U+Q*_t+q,2.62,N+lt*_t+nt);let bt=new ze($,.14,.01);bt.rotateY(-Math.atan2(V-N,G-U)),bt.translate((U+G)/2+k[0]*.006,2.74,(N+V)/2+k[1]*.006),I.push(bt)};m(-t,-.05,-t,s,[1,0]),m(t,-.05,t,n,[-1,0]),m(-t,s,Math.min(p,a-.6),s,[0,1]),m(t,n,Math.min(p,a-.6),n,[0,-1]),f.seg(b,.26);for(let U of I)f.fill(U,E.royal);let g=[];for(let[U,N,G]of[[-t+.003,-3.4,1],[-t+.003,-8.2,1],[t-.003,-5.8,-1]]){let V=[U,1.15,N-.55],k=[U,2.35,N-.55],$=[U,2.35,N+.55],Q=[U,1.15,N+.55];g.push(...V,...k,...k,...$,...$,...Q,...Q,...V);let lt=.06;g.push(U,1.15+lt,N-.55+lt,U,2.35-lt,N-.55+lt,U,2.35-lt,N-.55+lt,U,2.35-lt,N+.55-lt,U,2.35-lt,N+.55-lt,U,1.15+lt,N+.55-lt,U,1.15+lt,N+.55-lt,U,1.15+lt,N-.55+lt)}f.seg(g,.6),f.box(2*t+.3,.1,-s+.3,0,e+.05,s/2,x,0);let v=i?a+.4/u+.02:p;f.box(v-t+.1,.1,P+.2,(t+v)/2,e+.05,T,x,0);let C=[];for(let U=-1.2;U>s;U-=2.4)C.push(-t,e-.003,U,t,e-.003,U);for(let U=t+1.2;U<v;U+=2.4)C.push(U,e-.003,M,U,e-.003,y);f.seg(C,.15);for(let U of[-.65,.65])f.box(.12,.04,-s-1.6,U,e-.02,s/2-.2,de(.78),.9);for(let U of[r+.65,o-.65])f.box(v-t-1,.04,.12,(t+.6+v)/2,e-.02,U,de(.78),.9);let A=Ch(2.6,.5,Ph("Track 7","Bullet Train \xB7 Platform","up"));A.position.set(0,2.55,-4.17),d.add(A),f.seg([-.9,2.8,-4.2,-.9,e,-4.2,.9,2.8,-4.2,.9,e,-4.2],.7),f.box(2.66,.56,.04,0,2.55,-4.23,E.black,.8);let O=Ch(2.4,1,Ph("Track 7","Bullet Train","right"));O.position.set(-.1,1.85,s+.06),d.add(O),f.box(2.48,1.08,.04,-.1,1.85,s+.025,E.black,.8);let F=null;if(i){let U=Math.atan(u),N=(l-a)/Math.cos(U),G=(a+l)/2,V=h/2,k=(ft,et,Tt,gt,Ot,vt)=>{let Lt=new ze(N+.4,et,ft);Lt.rotateZ(U),Lt.translate(G+Math.sin(U)*gt,V-Math.cos(U)*gt,Tt),f.solid(Lt,Ot,vt)};k(P,.2,T,.5,E.n2,.55),f.box(a-t+.02,.04,P,(t+a)/2,.02,T,_,0),f.box(c-l+.05,.12,P,(l+c)/2,h-.06,T,E.n3,.6);let $=(ft,et)=>Ih(ft)+et;for(let ft of[r,o]){k(1.04,.3,ft,.42,E.n3,.5);for(let Ot of[-1,1])k(.09,.1,ft+Ot*.62,.02,E.n4,.6);k(.24,.16,ft+(ft===r?-.74:.74),.04,E.n3,.5),k(.8,.16,ft+(ft===r?1:-1),.04,E.n3,.5),f.box(.7,.05,1.04,a-.35,.03,ft,E.n4,.75),f.box(.7,.05,1.04,l+.35,h+.01,ft,E.n4,.75);{let Ot=[];for(let vt=-5;vt<=5;vt++){let Lt=ft+vt*.09;Ot.push(a-.7,.06,Lt,a,.06,Lt,l,h+.04,Lt,l+.7,h+.04,Lt)}f.seg(Ot,.35)}for(let Ot of[-1,1]){let vt=ft+Ot*.62,Lt=[],X=[];for(let Gt=a-.9;Gt<=l+.9;Gt+=.25)Lt.push([Gt,$(Gt,.98),vt]),X.push([Gt,$(Gt,.12),vt]);f.poly(Lt,.95),f.poly(Lt.map(([Gt,wt,xe])=>[Gt,wt-.06,xe]),.5),f.poly(X,.6);for(let[Gt,wt]of[[a-.9,-1],[l+.9,1]]){let xe=[];for(let kt=0;kt<=10;kt++){let ie=kt/10*Math.PI;xe.push([Gt+wt*Math.sin(ie)*.32,$(Gt,.98)-.43+Math.cos(ie)*.43,vt])}f.poly(xe,.95)}let Xt=[];for(let Gt=a-.4;Gt<=l+.5;Gt+=1.2)Xt.push(Gt,$(Gt,.12),vt,Gt,$(Gt,.92),vt);f.seg(Xt,.28);let qt=[];for(let Gt=a+.6;Gt<=l;Gt+=2.4)qt.push(Gt,$(Gt,.3),vt,Gt+.5,$(Gt+.5,.8),vt);f.seg(qt,.18)}let et=[],Tt=a-1.4,gt=ft===r;for(let Ot of[0,1]){let vt=Tt-Ot*.5,Lt=gt?vt+.25:vt-.25,X=gt?vt-.15:vt+.15;et.push(X,.05,ft-.2,Lt,.05,ft,Lt,.05,ft,X,.05,ft+.2)}f.seg(et,.8)}let Q=Kt.WELL0,lt=v,q=e,nt=(Q-lt)/Math.cos(U);{let ft=new ze(nt+.1,.1,P+.2);ft.rotateZ(U),ft.translate((lt+Q)/2,(q+h-1.15)/2+.05,T),f.fill(ft,x)}f.seg([Q,h-1.15,M,Q,h-1.15,y,Q,h-1.15,M,Q,h+.01,M,Q,h-1.15,y,Q,h+.01,y],.7);{let ft=new ze(.1,1.25,P+.2);ft.translate(Q,h-.57,T),f.fill(ft,E.n3)}for(let ft of[r+.65,o-.65]){let et=new ze(nt-.6,.04,.12);et.rotateZ(U),et.translate((lt+Q)/2-.05,(q+h-1.15)/2-.02,ft),f.solid(et,de(.78),.9)}for(let ft of[M+.004,y-.004]){let et=[];for(let Tt=a-.6;Tt<=c;Tt+=.5)et.push([Tt,Math.min(h-.05,$(Tt,2.2)),ft]);f.poly(et,.3)}let bt=h,_t=1.1;for(let ft of[M+.05,y-.05]){f.seg([Q,bt+_t,ft,l-.3,bt+_t,ft,Q,bt+.08,ft,l-.3,bt+.08,ft],.85);let et=[];for(let gt=Q;gt<=l-.29;gt+=1.25)et.push(gt,bt,ft,gt,bt+_t,ft);f.seg(et,.5);let Tt=[];for(let gt=Q+.4;gt<l-.8;gt+=2.5)Tt.push(gt,bt+.3,ft,gt+.35,bt+.85,ft);f.seg(Tt,.2)}f.seg([Q-.05,bt+_t,M,Q-.05,bt+_t,y,Q-.05,bt+.08,M,Q-.05,bt+.08,y,Q-.05,bt,T,Q-.05,bt+_t,T],.85);let Rt=Ch(1.8,.42,Ph("Track 7","Platform","up"));Rt.position.set(a-1.1,2.62,r),Rt.rotation.y=-Math.PI/2,d.add(Rt),f.box(.03,.48,1.86,a-1.08,2.62,r,E.black,.8),f.seg([a-1.08,2.86,r-.6,a-1.08,e,r-.6,a-1.08,2.86,r+.6,a-1.08,e,r+.6],.7);let Nt=.4,it=.5,xt=Math.floor((l-a)/Nt)-1,St=ft=>{let et=new ee,Tt=[];for(let Ot=-1;Ot<xt;Ot++){let vt=a+Ot*Nt,Lt=(vt-a)*u,X=vt+Nt;for(let Xt of[ft-it,ft+it])Tt.push(vt,Lt,Xt,X,Lt,Xt,X,Lt,Xt,X,Lt+Nt*u,Xt);Tt.push(vt,Lt,ft-it,vt,Lt,ft+it);for(let Xt=1;Xt<8;Xt++){let qt=vt+Xt/8*Nt;Tt.push(qt,Lt+.002,ft-it,qt,Lt+.002,ft+it)}}et.seg(Tt,.38);let gt=et.build(!1);return d.add(gt),gt};F=[St(r),St(o)]}return d.add(f.build()),{group:d,update(U){if(!F)return;let N=.4,G=(U*Kt.RIDE%N+N)%N,V=N-G;F[0].position.set(G,G*Kt.SLOPE,0),F[1].position.set(V-N,(V-N)*Kt.SLOPE,0)}}}Kt.RIDE=2.9;var $e={W:24,H:13,Z0:-40,Z1:40,BOARD_Z:-39.2,BOARD_Y:8,BOARD_W:22,BOARD_H:8.4,GATE_Z:-32};function M0(){let i=new gn;i.background=new he(E.bg),i.fog=new ni(E.bg,90,230);let{W:t,H:e,Z0:n,Z1:s}=$e,r=s-n,o=new ee,a=(m,g,v)=>m+(g-m)*v,l=[],c=[],h=new re({color:de(.7),transparent:!0,opacity:.1,side:We,depthWrite:!1}),u=17,d=new Vt(new jt(2*t,r),new re({map:Fl(1,2*t/6,r/6,E.navy)}));d.rotation.x=-Math.PI/2,i.add(d);{let m=(v,C,A,O,F)=>o.poly([[v,.01,C],[A,.01,C],[A,.01,O],[v,.01,O]],F,!0);m(-t+.6,n+.6,t-.6,s-.6,.45),m(-t+1.4,n+1.4,t-1.4,s-1.4,.3);let g=[];for(let v=-t+1.4;v<=t-1.4;v+=1.2)g.push(v,.011,n+.6,v,.011,n+1.4,v,.011,s-1.4,v,.011,s-.6);for(let v=n+1.4;v<=s-1.4;v+=1.2)g.push(-t+.6,.011,v,-t+1.4,.011,v,t-1.4,.011,v,t-.6,.011,v);o.seg(g,.18)}for(let m of[-1,1]){let g=m*t,v=new jt(r,u);v.rotateY(-m*Math.PI/2),v.translate(g,u/2,0),o.fill(v,E.n2);let C=[];for(let A=.6;A<5.4;A+=.6)C.push(g-m*.01,A,n,g-m*.01,A,s);o.seg(C,.12);for(let A=n;A<=s+.01;A+=8)o.box(.45,u,1.1,g-m*.22,u/2,A,E.n3,.75),o.box(.65,.5,1.4,g-m*.3,.25,A,E.n4,.6),o.box(.6,.4,1.35,g-m*.3,12.2,A,E.n3,.5);for(let A=n+4;A<s;A+=8){let O=g-m*.03,F=A-3,U=A+3,N=new jt(6,4.2);N.rotateY(-m*Math.PI/2),N.translate(O,2.1,A),o.fill(N,de(.32)),o.poly([[O,0,F],[O,4.2,F],[O,4.2,U],[O,0,U]],.8),o.seg([O,3.3,F,O,3.3,U,O,0,A-1,O,3.3,A-1,O,0,A+1,O,3.3,A+1,O,0,A+2,O,3.3,A+2,O,0,A-2,O,3.3,A-2],.4),o.box(.25,.7,6.2,g-m*.15,4.75,A,E.n4,.75);for(let[G,V]of[[6.4,10.6],[13,16]])for(let k of[-1.75,1.75]){let $=A+k,Q=new jt(2.4,V-G);Q.rotateY(-m*Math.PI/2),Q.translate(O,(G+V)/2,$),o.fill(Q,de(.38)),o.poly([[O,G,$-1.2],[O,V,$-1.2],[O,V,$+1.2],[O,G,$+1.2]],.7,!0),o.seg([O,G,$,O,V,$,O,G+(V-G)*.68,$-1.2,O,G+(V-G)*.68,$+1.2],.35),o.box(.3,.12,2.7,g-m*.12,G-.06,$,E.n4,.6)}}o.box(1.2,.8,r,g-m*.55,u-.4,0,E.n3,.85),o.box(.6,.3,r,g-m*.3,u-1,0,E.n4,.6)}for(let m of[n,s]){let g=m<0?1:-1,v=m+g*.03,C=new Ve;if(C.moveTo(-t,0),m===n){let O=Kt.HW,F=Kt.H;C.lineTo(-O,0),C.lineTo(-O,F),C.lineTo(O,F),C.lineTo(O,0)}C.lineTo(t,0),C.lineTo(t,u),C.lineTo(-t,u),C.lineTo(-t,0);let A=new ii(C);A.translate(0,0,m),o.fill(A,E.n2);for(let O=-t;O<=t+.01;O+=8)o.box(1.1,u,.45,O,u/2,m+g*.22,E.n3,.75);o.box(2*t,.8,1.2,0,u-.4,m+g*.55,E.n3,.85);for(let O=-t+4;O<t;O+=8)for(let[F,U]of[[13,16]])for(let N of[-1.75,1.75]){let G=O+N,V=new jt(2.4,U-F);V.translate(G,(F+U)/2,v),o.fill(V,de(.38)),o.poly([[G-1.2,F,v],[G-1.2,U,v],[G+1.2,U,v],[G+1.2,F,v]],.7,!0),o.seg([G,F,v,G,U,v],.35)}if(m===s)for(let O of[-8,0,8]){let F=new jt(5.6,9.5);F.translate(O,4.75,v),o.fill(F,de(.34)),o.poly([[O-2.8,0,v],[O-2.8,9.5,v],[O+2.8,9.5,v],[O+2.8,0,v]],.85);let U=[];for(let G of[-1.4,0,1.4])U.push(O+G,3.2,v,O+G,9.5,v);U.push(O-2.8,3.2,v,O+2.8,3.2,v,O-2.8,6.4,v,O+2.8,6.4,v),o.seg(U,.4);let N=[];for(let G=0;G<=24;G++){let V=Math.PI+G/24*Math.PI;N.push([O+Math.cos(V)*1.3,.01,v+g*(-Math.sin(V)*1.3)])}o.poly(N,.6),o.seg([O,0,v-g*0,O,2.8,v,O-1.3,2.8,v,O+1.3,2.8,v],.5)}else{let O=[];for(let F=.6;F<5.4;F+=.6)for(let U of[-1,1])O.push(U*t,F,v,U*(Kt.HW+.3),F,v);o.seg(O,.12)}}let f=[-12,0,12],p=u+.2,S=3.6,x=m=>p+1.6+S*(1-Math.abs(m/(r/2)));for(let m of f)for(let g of[-.45,.45]){let v=m+g,C=[],A=[],O=[];C.push(v,p,n,v,p,s);for(let F=n;F<s-.01;F+=4)A.push(v,x(F),F,v,x(F+4),F+4);for(let F=n,U=0;F<s-.01;F+=4,U++)O.push(v,p,F,v,x(F),F),O.push(v,U%2?p:x(F),F,v,U%2?x(F+4):p,F+4);O.push(v,p,s,v,x(s),s),o.seg(C,.95),o.seg(A,.95),o.seg(O,.6),o.box(.32,.5,r,v,p,0,E.n4,0);for(let F=n;F<s-.01;F+=4){let U=x(F),N=x(F+4),G=new ze(.32,.45,Math.hypot(4,N-U));G.rotateX(-Math.atan2(N-U,4)),G.translate(v,(U+N)/2,F+2),o.solid(G,E.n4,0)}}for(let m of f){let g=[];for(let v=n;v<s;v+=1)g.push(m-.45,p,v,m+.45,p,v+1,m-.45,x(v),v,m+.45,x(v+1),v+1);o.seg(g,.22)}for(let m of f)for(let g of[n,s])o.box(2.2,1.6,1.4,m,u-.8,g+(g<0?.7:-.7),E.n3,.8);let _=6.2,M=16,y=[[-t,-12],[-12,0],[0,12],[12,t]],T=(m,g)=>Math.abs(Math.abs(m)-t)<.01?u+.4:x(g)+.2,P=(m,g,v,C)=>{let A=a(m,g,v),O=a(T(m,C),T(g,C),v),F=Math.cosh(2.2*(2*v-1)),U=Math.cosh(2.2);return[A,O+_*(U-F)/(U-1),C]};for(let[m,g]of y){let v=[];for(let U=n;U<s-.01;U+=2)for(let N=0;N<M;N++){let G=P(m,g,N/M,U),V=P(m,g,(N+1)/M,U),k=P(m,g,(N+1)/M,U+2),$=P(m,g,N/M,U+2);v.push(...G,...V,...k,...G,...k,...$)}let C=new se;C.setAttribute("position",new Qt(v,3)),o.fill(C,de(.22));let A=[],O=[],F=[];for(let U=n;U<=s+.01;U+=4)for(let N=0;N<M;N++)A.push(...P(m,g,N/M,U),...P(m,g,(N+1)/M,U));for(let U=1;U<M;U+=2)for(let N=n;N<s-.01;N+=2)O.push(...P(m,g,U/M,N),...P(m,g,U/M,N+2));for(let U=n;U<s-.01;U+=2)for(let N=0;N<M;N+=2)F.push(...P(m,g,N/M,U),...P(m,g,(N+2)/M,U+2)),F.push(...P(m,g,(N+2)/M,U),...P(m,g,N/M,U+2));o.seg(A,.55),o.seg(O,.3),o.seg(F,.16);for(let U of[n,s]){let N=[];for(let $=0;$<=M;$++)N.push(P(m,g,$/M,U));let G=[];N.forEach(($,Q)=>{Q%2===0&&G.push($[0],u,U,...$)}),o.seg(G,.3);let V=[];for(let $=0;$<M;$++)V.push(N[$][0],u,U,...N[$],...N[$+1],N[$][0],u,U,...N[$+1],N[$+1][0],u,U);let k=new se;k.setAttribute("position",new Qt(V,3)),o.fill(k,de(.28))}}let D=[[-10.5,-12],[10.5,-12],[-10.5,12],[10.5,12]];for(let[m,g]of D){let A=new jt(5.2,13);A.rotateX(-Math.PI/2),A.translate(m,.012,g),o.fill(A,E.black),o.poly([[m-2.6,.02,g-6.5],[m+2.6,.02,g-6.5],[m+2.6,.02,g+6.5],[m-2.6,.02,g+6.5]],.9,!0),o.poly([[m-2.6-.9,.012,g-6.5-.9],[m+2.6+.9,.012,g-6.5-.9],[m+2.6+.9,.012,g+6.5+.9],[m-2.6-.9,.012,g+6.5+.9]],.3,!0);let O=g<0?1:-1,F=g+O*6.5,U=[[m-2.6,g-O*6.5],[m-2.6,F],null,[m+2.6,g-O*6.5],[m+2.6,F],null,[m-2.6,g-O*6.5],[m+2.6,g-O*6.5]];for(let N=0;N<U.length-1;N++){let G=U[N],V=U[N+1];if(!G||!V)continue;let k=Math.hypot(V[0]-G[0],V[1]-G[1]),$=new jt(k,1.05);$.rotateY(-Math.atan2(V[1]-G[1],V[0]-G[0])),$.translate((G[0]+V[0])/2,.55,(G[1]+V[1])/2),l.push(new Vt($,h)),o.seg([G[0],1.1,G[1],V[0],1.1,V[1],G[0],.05,G[1],V[0],.05,V[1]],.85);let Q=[];for(let lt=0;lt<=Math.round(k/1.5);lt++){let q=lt/Math.round(k/1.5);Q.push(a(G[0],V[0],q),.05,a(G[1],V[1],q),a(G[0],V[0],q),1.1,a(G[1],V[1],q))}o.seg(Q,.45)}for(let[N,G]of[[-1.5,0],[0,1],[1.5,0]]){let V=[];for(let $=0;$<22;$++){let Q=F-O*(.4+$*.42),lt=-$*.3;V.push(m+N-(G?.9:.5),lt,Q,m+N+(G?.9:.5),lt,Q)}o.seg(V,.5);for(let $ of G?[-.95,.95]:[-.6,.6])o.seg([m+N+$,.9,F,m+N+$,.9-22*.3,F-O*22*.42],.7)}l.push(x0(`Tracks ${g<0?m<0?"3 \xB7 4":"9 \xB7 10":m<0?"1 \xB7 2":"11 \xB7 12"}`,"Platforms \xB7 \u7AD9\u53F0 \xB7 Quais",m,3.6,F+O*.4,g<0?0:Math.PI,3))}{o.seg([-.3,11.2+1.7,2,-.3,p,2,.3,11.2+1.7,2,.3,p,2],.6),o.box(3,3,3,0,11.2,2,E.n3,.85),o.box(3.2,.25,3.2,0,11.2+1.6,2,E.n4,.7),o.box(3.2,.25,3.2,0,11.2-1.6,2,E.n4,.7),o.solid(new en(.35,12,8).translate(0,11.2-1.95,2),E.n4,.6);for(let[v,C,A]of[[0,0,1.52],[Math.PI,0,-1.52],[Math.PI/2,1.52,0],[-Math.PI/2,-1.52,0]]){let O=y0();O.group.scale.setScalar(1.05),O.group.rotation.y=v,O.group.position.set(C,11.2,2+A),i.add(O.group),c.push(O)}}for(let m of f){let g=new ze(.22,.05,r-2);g.translate(m,p-.3,0),o.fill(g,E.royal)}{let m=n+.16,g=Kt.HW,v=Kt.H;o.poly([[-g,0,m+.13],[-g,v,m+.13],[g,v,m+.13],[g,0,m+.13]],.95),o.poly([[-g-.3,0,m+.13],[-g-.3,v+.3,m+.13],[g+.3,v+.3,m+.13],[g+.3,0,m+.13]],.5),o.box(2*g+.6,.3,.24,0,v+.15,m,E.n4,.6);for(let C of[-1,1])o.box(.3,v,.24,C*(g+.15),v/2,m,E.n4,.6)}for(let m=n+10;m<=s-12;m+=8){let g=t-4.6;o.box(1,1.1,6.2,g,.55,m,E.n4,.8),o.box(1.2,.08,6.4,g,1.14,m,E.n3,.8);let v=[];for(let C=-3;C<=3;C++)v.push(g-.1,1.18,m+C*.9,g-.1,2.5,m+C*.9);o.seg(v,.45),o.seg([g-.1,2.5,m-2.7,g-.1,2.5,m+2.7,g-.1,1.9,m-2.7,g-.1,1.9,m+2.7],.6),o.box(.06,.5,4.2,g-.1,2.85,m,E.royal,.8)}for(let m=n+14;m<=s-10;m+=8.5)for(let g of[-1,1])m_(o,-t+5.6+g*.42,m,g);for(let m=n+18.25;m<=s-10;m+=17)g0(o,-t+5.6,m,1.2,K(m));for(let m of[n+9,n+25,n+41,n+57])for(let g of[-1,1])g0(o,g*(t-5.2),m+4.5*g*0,.7,K(m*g),!0);{for(let v of[3.2,2.7,1.2]){let C=[];for(let A=0;A<=64;A++){let O=A/64*Math.PI*2;C.push([Math.cos(O)*v,.012,6+Math.sin(O)*v])}o.poly(C,v>3?.5:.35)}let g=[];for(let v=0;v<16;v++){let C=v/16*Math.PI*2,A=v%4?1.9:2.7;g.push(0,.012,6,Math.cos(C)*A,.012,6+Math.sin(C)*A)}o.seg(g,.3)}g_(o,t-9.5,22);let w=new ae;zl(o,w,t-6.6,n+13.2,-1,0),zl(o,w,t-6.6,n+14.45,-1,1),zl(o,w,t-6.6,n+15.7,-1,2),_0(o,w,t-6.7,n+18.2,-1),_0(o,w,-t+6.7,n+12.6,1),zl(o,w,-t+6.6,n+15.2,1,1);{let m=[];for(let g=s-6;g>$e.GATE_Z+2.2;g-=.5)m.push(-.3,.013,g,.3,.013,g);o.seg(m,.2),o.seg([-.3,.013,s-6,-.3,.013,$e.GATE_Z+2.2,.3,.013,s-6,.3,.013,$e.GATE_Z+2.2],.45)}for(let[m,g,v,C,A]of[[-t+.08,n+26,"Waiting area","\u5019\u8F66\u533A \xB7 Salle d\u2019attente",Math.PI/2],[t-.08,n+26,"Tickets","\u552E\u7968 \xB7 Billets",-Math.PI/2],[-t+.08,s-10,"Exit","\u51FA\u53E3 \xB7 Sortie",Math.PI/2],[t-.08,s-10,"Information","\u95EE\u8BAF \xB7 Renseignements",-Math.PI/2]])w.add(x0(v,C,m,3.6,g,A,3.4));for(let m of l)w.add(m);i.add(w),i.add(o.build());let R=Bl(!1);R.group.position.z=n,i.add(R.group);let L=x_();L.group.position.set(0,$e.BOARD_Y,$e.BOARD_Z+.6),i.add(L.group);let B=y0();B.group.position.set(0,$e.BOARD_Y+$e.BOARD_H/2+2,$e.BOARD_Z+.6),i.add(B.group);let b=__(t);b.group.position.z=$e.GATE_Z,i.add(b.group);function I(m){L.update(m),B.update();for(let g of c)g.update()}return{scene:i,board:L,gates:b,update:I}}function m_(i,t,e,n){i.box(.5,.07,4.6,t,.46-.035,e,E.n4,.8),i.box(.07,.46,4.6,t-n*.26,.46+.3,e,E.n4,.8);for(let o of[-4.6/2+.12,0,4.6/2-.12])i.box(.06,.46-.07,.06,t+n*.16,(.46-.07)/2,e+o,E.n3,.6),i.box(.06,.46+.53,.06,t-n*.25,(.46+.53)/2,e+o,E.n3,.6),i.box(.5,.015,.12,t,.008,e+o,E.n3,.6);for(let o of[-4.6/2+.05,4.6/2-.05])i.box(.42,.05,.05,t,.46+.22,e+o,E.n3,.6);for(let o of[-4.6/2+.05,4.6/2-.05])i.box(.04,.22,.04,t+n*.14,.46+.11,e+o,E.n3,.5)}function g0(i,t,e,n,s,r=!1){let o=.9*n,a=.75*n;i.box(o,a,o,t,a/2,e,E.n4,.8),i.box(o+.08,.06,o+.08,t,a,e,E.n3,.7);let l=[],c=r?2.6:1.1*n+.6,h=r?14:11;r&&i.seg([t,a,e,t,c-.4,e],.6);for(let d=0;d<h;d++){let f=d/h*Math.PI*2+s*6,p=(r?1.05:.7*n)*(.75+.25*K(s+d)),S=r?c-.4:a+.05,x=S+(r?.5:.5+.5*K(s*3+d)),_=t+Math.cos(f)*p,M=e+Math.sin(f)*p,y=x-(r?.7:.15)*K(d+s),T=t+Math.cos(f)*p*.55,P=e+Math.sin(f)*p*.55,D=x+.18,w=-Math.sin(f)*.13,R=Math.cos(f)*.13;l.push(t,S,e,T+w,D,P+R,_,y,M,t,S,e,_,y,M,T-w,D,P-R),i.poly([[t,S,e],[T+w,D,P+R],[_,y,M],[T-w,D,P-R],[t,S,e]],.55),i.seg([t,S,e,_,y,M],.3)}let u=new se;u.setAttribute("position",new Qt(l,3)),i.fill(u,de(.55))}function x0(i,t,e,n,s,r,o){let a=o*.3,l=new Vt(new jt(o,a),new re({map:Te(1024,Math.round(1024*a/o),(c,h,u)=>{c.fillStyle=ot(E.royal),c.fillRect(0,0,h,u),c.strokeStyle=ot(E.white,.9),c.lineWidth=6,c.strokeRect(10,10,h-20,u-20),c.fillStyle=ot(E.white),c.textBaseline="middle",c.font=`600 ${Math.round(u*.34)}px ${De}`,c.fillText(i,44,u*.38),c.font=`500 ${Math.round(u*.17)}px ${ue}`,c.fillStyle=ot(E.white,.8),c.fillText(t,46,u*.72)})}));return l.position.set(e,n,s),l.rotation.y=r,l}function zl(i,t,e,n,s,r){i.box(.8,1.95,1.15,e,1.95/2,n,E.n4,.85),i.box(.8+.04,.08,1.15+.04,e,1.95+.04,n,E.n3,.7);let c=new Vt(new jt(1.15-.08,1.95-.1),new re({map:Te(256,432,(h,u,d)=>{h.fillStyle=ot(E.navy),h.fillRect(0,0,u,d),h.fillStyle=ot(r===1?E.royal:E.n4),h.fillRect(8,8,u-16,40),h.fillStyle=ot(E.white),h.font=`600 22px ${De}`,h.textBaseline="middle",h.fillText(r===1?"Drinks \u996E\u6599":r===2?"Tea \xB7 Coffee":"Water \u6C34",18,29),h.fillStyle=ot(E.n2),h.fillRect(12,58,u-24,250),h.strokeStyle=ot(E.white,.6),h.lineWidth=2,h.strokeRect(12,58,u-24,250);for(let f=0;f<4;f++)for(let p=0;p<5;p++){let S=22+p*45,x=66+f*61,_=(f+p+r)%3;h.fillStyle=ot(f%2?E.r2:E.white,.85),h.beginPath(),h.roundRect(S+8,x+14-_*4,20,34+_*4,6),h.fill(),h.fillStyle=ot(E.navy),h.fillRect(S+12,x+8-_*4,12,8),h.fillStyle=ot(E.white,.9),h.fillRect(S+10,x+50,16,5)}h.fillStyle=ot(E.black),h.fillRect(u-70,326,46,70),h.strokeStyle=ot(E.white,.5),h.strokeRect(u-70,326,46,70),h.fillStyle=ot(E.white,.8),h.fillRect(u-58,340,22,4),h.fillStyle=ot(E.black),h.fillRect(16,372,130,44),h.strokeRect(16,372,130,44)})}));c.position.set(e+s*(.8/2+.005),1.95/2,n),c.rotation.y=s*Math.PI/2,t.add(c)}function _0(i,t,e,n,s){[["Cans","\u7F50","circle"],["Bottles","\u74F6","circle"],["Paper","\u7EB8","slot"],["Other","\u5176\u4ED6","square"]].forEach(([c,h,u],d)=>{let f=n+(d-1.5)*.5;i.box(.5,.95,.46,e,.95/2,f,d%2?E.n4:E.n3,.8),i.box(.5+.02,.05,.46+.02,e,.95+.025,f,E.n2,.7);let p=e+s*(.5/2+.006);if(u==="circle"){let x=[];for(let _=0;_<=20;_++){let M=_/20*Math.PI*2;x.push([p,.95-.22+Math.sin(M)*.09,f+Math.cos(M)*.09])}i.poly(x,.85)}else u==="slot"?i.poly([[p,.95-.2,f-.15],[p,.95-.2,f+.15],[p,.95-.25,f+.15],[p,.95-.25,f-.15],[p,.95-.2,f-.15]],.85):i.poly([[p,.95-.14,f-.11],[p,.95-.14,f+.11],[p,.95-.33,f+.11],[p,.95-.33,f-.11],[p,.95-.14,f-.11]],.85);let S=new Vt(new jt(.46-.04,.22),new re({map:Te(256,120,(x,_,M)=>{x.fillStyle=ot(d===3?E.n4:E.royal),x.fillRect(0,0,_,M),x.fillStyle=ot(E.white),x.textBaseline="middle",x.textAlign="center",x.font=`600 40px ${De}`,x.fillText(c,_/2,M*.36),x.font=`500 32px ${De}`,x.fillStyle=ot(E.white,.85),x.fillText(h,_/2,M*.78)})}));S.position.set(p+s*.001,.95-.55,f),S.rotation.y=s*Math.PI/2,t.add(S)}),i.box(.5+.1,.08,4*(.46+.04)+.1,e,.04,n,E.n2,.6)}function g_(i,t,e){let n=(s,r)=>{let o=[];for(let a=0;a<8;a++){let l=a/8*Math.PI*2+Math.PI/8;o.push([t+Math.cos(l)*s,r,e+Math.sin(l)*s])}return o};i.prism(n(1.5,0).map(([s,,r])=>[s,r]),0,1.05,E.n4,.8,0),i.prism(n(1.6,0).map(([s,,r])=>[s,r]),1.05,1.15,E.n3,.8,0);for(let s of n(1.45,0))i.seg([s[0],1.15,s[2],s[0],2.6,s[2]],.5);i.prism(n(1.7,0).map(([s,,r])=>[s,r]),2.6,2.9,E.n3,.8,0),i.prism(n(.7,0).map(([s,,r])=>[s,r]),2.9,3.6,E.n4,.8,0),i.poly(n(.71,3.25),.7,!0)}var Lh=[];function v0(i){Lh=i}function x_(){let n=Math.max(4,Math.min(6,Lh.length-1)),s=622/n,r=-1,o=-1,a=Te(2048,820,()=>{o=-1},{aniso:16}),l=a.userData.ctx,c=new ae,{BOARD_W:h,BOARD_H:u}=$e,d=new ee;d.box(h+.6,u+.6,.5,0,0,-.3,E.black,.9);for(let L of[-h/2+1,h/2-1])d.seg([L,u/2+.3,-.3,L,u/2+3.4,-.3],.5);c.add(d.build());let f=new Vt(new jt(h,u),new re({map:a}));f.position.z=.01,c.add(f);let p="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",S=["ON TIME","ON TIME","DELAYED","CANCELLED"],x=[],_=(L,B)=>{let b=S.filter(I=>I!==L.status);L.status=b[Math.floor(Math.random()*b.length)],L.flap=B,L.next=B+4+Math.random()*6};function M(L){let B=Lh.slice(1,n+1);for(;x.length<B.length;){let b={status:"ON TIME",flap:-1,next:0};x.push(b)}return B.forEach((b,I)=>{let m=x[I];if(m.st=b,b.id==="contact"){m.status="BOARDING";return}m.next||(m.status=S[Math.floor(Math.random()*S.length)],m.next=L+2+Math.random()*6)}),B}function y(L,B,b,I){if(L<0)return b;let m=I-L-B*.06,g="";for(let v=0;v<b.length;v++){let C=v*.035+.25;m>C||b[v]===" "?g+=b[v]:g+=m<0?" ":p[Math.floor(K(v*31+Math.floor(I*30)+B)*p.length)]}return g}let T=ot(E.white),P="rgba(244,246,255,.62)";function D(L,B,b,I,m){let g=b;for(l.font=`${B} ${g}px ${I}`;l.measureText(L).width>m&&g>26;)g-=2,l.font=`${B} ${g}px ${I}`}let w={contact:"7"};function R(L){let B=M(L);l.fillStyle=ot(E.black),l.fillRect(0,0,2048,820),l.fillStyle=ot(E.royal),l.fillRect(0,0,2048,128),l.fillStyle=T,l.font=`600 64px ${De}`,l.textBaseline="middle",l.textAlign="left",l.fillText("Departures",48,128/2+2);let b=new Date,I=String(b.getHours()).padStart(2,"0"),m=String(b.getMinutes()).padStart(2,"0");l.font=`600 58px ${ue}`,l.fillStyle=T,l.textAlign="right",l.fillText(`${I}:${m}`,2e3,128/2+4),l.textAlign="left";let g=[60,300,1488,1988],v=192;l.font=`500 30px ${ue}`,l.fillStyle=P,l.fillText("TIME",g[0],162),l.fillText("DESTINATION",g[1],162),l.fillText("TRACK",g[2],162),l.textAlign="right",l.fillText("STATUS",g[3],162),l.textAlign="left";let C=b.getHours()*60+b.getMinutes();B.forEach((A,O)=>{let F=x[O],U=v+O*s,N=U+s/2+2;O%2&&(l.fillStyle=ot(E.navy,.9),l.fillRect(24,U+3,2e3,s-6)),A.id==="contact"&&(l.fillStyle=ot(E.royal,.55),l.fillRect(24,U+3,2e3,s-6),l.fillStyle=T,l.fillRect(24,U+3,8,s-6));let G=C+2+O*7,V=`${String(Math.floor(G/60)%24).padStart(2,"0")}:${String(G%60).padStart(2,"0")}`;l.font=`500 44px ${ue}`,l.fillStyle=T,l.fillText(y(r,O,V,L),g[0],N),D(A.name,600,60,De,g[2]-g[1]-60),l.fillText(y(r,O,A.name,L),g[1],N),l.font=`600 48px ${ue}`,l.fillText(y(r,O,w[A.id]||String([5,6,8,9,4][O%5]),L),g[2]+30,N);let k=Math.max(r,F.flap);l.font=`600 40px ${ue}`,l.textAlign="right",l.fillStyle=F.status==="BOARDING"?T:F.status==="CANCELLED"?"rgba(244,246,255,.5)":F.status==="DELAYED"?ot(E.r2):P;let $=y(k,O,F.status,L);if(l.fillText($,g[3],N),F.status==="BOARDING"){let Q=l.measureText("BOARDING").width;Math.floor(L*1.6)%2&&(l.fillStyle=T,l.fillRect(g[3]-Q-34,N-8,16,16))}l.textAlign="left",l.fillStyle="rgba(244,246,255,.1)",l.fillRect(24,U+s-2,2e3,2)}),a.needsUpdate=!0}return{group:c,face:f,flap(L){r=L,o=-1},update(L){let B=r>=0&&L-r<2.4;for(let I of x)I.st&&I.st.id!=="contact"&&I.next&&L>I.next&&_(I,L),I.flap>=0&&L-I.flap<1&&(B=!0);let b=B?-2:Math.floor(L*1.6)*1e3+Math.floor(Date.now()/3e4);(B||b!==o)&&(R(L),o=b)}}}function y0(){let i=new ae,t=new ee,e=(l,c)=>{let h=[];for(let u=0;u<=64;u++){let d=u/64*Math.PI*2;h.push([Math.cos(d)*l,Math.sin(d)*l,.02])}t.poly(h,c)},n=new gi(1.3,64);t.fill(n,E.navy),e(1.3,.95),e(1.12,.4);for(let l=0;l<12;l++){let c=l/12*Math.PI*2,h=l%3?1:.88;t.seg([Math.sin(c)*h,Math.cos(c)*h,.02,Math.sin(c)*1.1,Math.cos(c)*1.1,.02],.9)}i.add(t.build(!1));let s=new re({color:E.white}),r=new Vt(new jt(.08,.6),s);r.geometry.translate(0,.26,0),r.position.z=.04,i.add(r);let o=new Vt(new jt(.05,.92),s);o.geometry.translate(0,.42,0),o.position.z=.05,i.add(o);let a=new Vt(new jt(.02,1),new re({color:E.r2}));return a.geometry.translate(0,.38,0),a.position.z=.06,i.add(a),{group:i,update(){let l=new Date,c=l.getSeconds(),h=l.getMinutes()+c/60,u=l.getHours()%12+h/60;a.rotation.z=-c/60*Math.PI*2,o.rotation.z=-h/60*Math.PI*2,r.rotation.z=-u/12*Math.PI*2}}}function __(i=13){let t=new ae,e=new ee,n=[-4.55,-3.25,-1.95,-.65,.65,1.95,3.25,4.55];for(let c of n)if(e.box(.26,1.05,1.7,c,.525,0,E.n3,.9),e.box(.28,.06,1.72,c,1.08,0,E.black,.6),e.seg([c,1.115,-.7,c,1.115,.7],.9),c>-4.5){let h=c-.02;e.box(.2,.09,.22,h,1.155,.6,E.n4,.95),e.box(.11,.016,.006,h,1.168,.712,E.black,.9),e.box(.11,.008,.004,h,1.19,.712,E.royal,0),e.seg([h-.03,1.204,.74,h,1.204,.7,h,1.204,.7,h+.03,1.204,.74],.9)}for(let c of[-1,1]){let u=i-.4,d=u-4.7;e.box(d,1.1,.05,c*(4.7+d/2),.55,0,de(.3),.6),e.seg([c*4.7,1.12,0,c*u,1.12,0],.8);let f=[];for(let p=4.7;p<=u;p+=1.5)f.push(c*p,0,0,c*p,1.12,0);e.seg(f,.45)}for(let c=0;c<n.length-1;c++){let h=(n[c]+n[c+1])/2;e.poly([[h-.25,.01,2.2],[h,.01,1.7],[h+.25,.01,2.2]],.5)}t.add(e.build());let s=[],r=new re({color:de(.55),transparent:!0,opacity:.55,side:We,depthWrite:!1}),o=new Rn({color:E.white,transparent:!0,opacity:.85}),a=new jt(.46,.75),l=new Ji(a);for(let c=0;c<n.length-1;c++)for(let h of[0,1]){let u=new ae;u.position.set(h?n[c+1]-.13:n[c]+.13,.85,0);let d=new Vt(a,r);d.position.x=h?-.23:.23,u.add(d);let f=new Li(l,o);f.position.x=d.position.x,u.add(f),t.add(u),s.push({pivot:u,side:h,lane:c})}return{group:t,slot:new Z(.63,1.168,.716),open(c){for(let h of s)h.lane===3&&(h.pivot.rotation.y=(h.side?1:-1)*c*1.45)}}}var Et={LEN:104,NOSE:17,A:1.7,CY:2.35,B:1.85,N:4,DOOR_Z:50.6,DOOR_W:1.1,DOOR_Y0:1.2,DOOR_Y1:3.3,FLOOR:1.2,ROW0:28.5,PITCH:1.22,ROWS:17,SEAT_ROW:13,CAR:[26,52]},xo=Et.ROW0+Et.SEAT_ROW*Et.PITCH;function go(i){let t=Math.min(ve(i/Et.NOSE,0,1),ve((Et.LEN-i)/Et.NOSE,0,1)),e=Et.A*(.16+.84*Math.pow(t,.45)),n=1.22+(Et.CY+Et.B-1.22)*(1-Math.pow(1-t,2.3)),s=Et.CY-Et.B+.6*Math.pow(1-t,1.6);return{hw:e,cy:(n+s)/2,hh:(n-s)/2}}function S0(i){let t=(i-Et.CY)/Et.B;return Math.sign(t)*Math.asin(Math.pow(Math.abs(t),Et.N/2))}function b0(i,t){return Math.sign(i)*Math.pow(Math.abs(i),t)}function mo(i,t,e=0){let n=go(i);return[(n.hw+e)*b0(Math.cos(t),2/Et.N),n.cy+(n.hh+e)*b0(Math.sin(t),2/Et.N),i]}function Fe(i,t,e=.004){let n=go(i),s=(t-n.cy)/n.hh;return Math.abs(s)>=.999?null:[(n.hw+e)*Math.pow(1-Math.pow(Math.abs(s),Et.N),1/Et.N),t,i]}function E0(i,t,e){let n=[],s=[],r=[],o=t.length;for(let l of i)for(let c of t){let h=mo(l,c);n.push(...h),s.push(l/Et.LEN,(h[1]-.5)/3.7)}for(let l=0;l<i.length-1;l++)for(let c=0;c<o-1;c++){if(e&&!e(i[l],i[l+1],t[c],t[c+1]))continue;let h=l*o+c,u=h+1,d=h+o,f=d+1;r.push(h,u,d,u,f,d)}let a=new se;return a.setAttribute("position",new Qt(n,3)),a.setAttribute("uv",new Qt(s,2)),a.setIndex(r),a}var Bi=[[0,26],[26,52],[52,78],[78,Et.LEN]];function T0(){let i=[];for(let[t,e]of Bi){let n=Math.max(t+3.2,Et.NOSE-1),s=Math.min(e-3.2,Et.LEN-Et.NOSE+1);for(let r=n;r<s;r+=Et.PITCH)i.push(r)}return i}function cr(){let i=[];for(let[t,e]of Bi)t>1&&i.push(t+1.4),e<Et.LEN-1&&i.push(e-1.4);return i}function y_(){let e=s=>s/Et.LEN*4096,n=s=>512-(s-.5)/3.7*512;return Te(4096,512,s=>{s.fillStyle=ot(E.n3),s.fillRect(0,0,4096,512),s.fillStyle=ot(E.navy),s.fillRect(0,n(.95),4096,512-n(.95)),s.fillStyle=ot(E.royal),s.fillRect(0,n(1.78),4096,n(1.5)-n(1.78));for(let r of cr())s.fillStyle=ot(E.n4),s.fillRect(e(r-.55),n(3.3),e(1.1),n(1.2)-n(3.3));for(let[r,o]of[[7.2,13.4],[Et.LEN-13.4,Et.LEN-7.2]]){s.fillStyle=ot(E.black),s.beginPath();let a=r<50,l=a?r:o,c=a?o:r;s.moveTo(e(l),n(3.02)),s.quadraticCurveTo(e((l+c)/2),n(3.5),e(c),n(4.3)),s.lineTo(e(c),n(4.4)),s.lineTo(e(l),n(4.4)),s.closePath(),s.fill()}s.fillStyle=ot(E.white),s.fillRect(e(1.2),n(1.62),e(2.6),n(1.38)-n(1.62)),s.fillRect(e(Et.LEN-3.8),n(1.62),e(2.6),n(1.38)-n(1.62)),s.font=`600 44px ${De}`,s.textBaseline="middle",s.fillStyle=ot(E.white);for(let r of[18.5,70.5])s.save(),s.scale(1,1.6),s.fillText("BULLET TRAIN",e(r),n(1.2)/1.6),s.restore()},{aniso:16})}function w0(){let i=new ae,t=[];for(let m=0;m<Et.NOSE;m+=.3)t.push(m);for(let m=Et.NOSE;m<=Et.LEN-Et.NOSE;m+=1)t.push(m);for(let m=Et.LEN-Et.NOSE+.3;m<Et.LEN;m+=.3)t.push(m);t.push(Et.LEN);let e=Et.DOOR_Z-Et.DOOR_W/2,n=Et.DOOR_Z+Et.DOOR_W/2,s=cr();for(let m of s)t.push(m-Et.DOOR_W/2,m+Et.DOOR_W/2);t.sort((m,g)=>m-g);let r=S0(Et.DOOR_Y0),o=S0(Et.DOOR_Y1),a=[];for(let m=0;m<=64;m++)a.push(-Math.PI+m/64*Math.PI*2);a.push(r,o),a.sort((m,g)=>m-g);let l=(m,g)=>s.some(v=>m>=v-Et.DOOR_W/2-1e-6&&g<=v+Et.DOOR_W/2+1e-6),c=(m,g,v,C)=>!(l(m,g)&&v>=r-1e-6&&C<=o+1e-6),h=new re({map:y_(),polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});i.add(new Vt(E0(t,a,c),h));for(let m of[0,Et.LEN]){let g=go(m),v=new Vt(new en(1,20,12),new re({color:E.n3}));v.scale.set(g.hw,g.hh,.25),v.position.set(0,g.cy,m),i.add(v)}let u=new ee,d=(m,g,v=.006)=>{let C=[];for(let A=0;A<=48;A++)C.push(mo(m,-Math.PI+A/48*Math.PI*2,v));u.poly(C,g)};for(let m=.6;m<Et.NOSE;m+=1.2)d(m,.4),d(Et.LEN-m,.4);for(let[m]of Bi.slice(1))d(m-.18,.75),d(m+.18,.75);let f=[];for(let m=.15;m<=Et.LEN-.15;m+=.5)f.push(m);for(let m of[Math.PI/2,1.05,Math.PI-1.05,0,Math.PI,-.7,-Math.PI+.7])u.poly(f.map(g=>mo(g,m,.006)),m===Math.PI/2?.7:.4);for(let m of[.95,1.5,1.78,2.05,2.95])for(let g of[-1,1]){let v=[];for(let C of f){let A=Fe(C,m);A?v.push([g*A[0],A[1],A[2]]):v.length&&(v.length>1&&u.poly(v,m===2.05||m===2.95?.22:.6),v=[])}v.length>1&&u.poly(v,m===2.05||m===2.95?.22:.6)}let p=(m,g,v,C,A,O)=>{let F=[];for(let U=0;U<=4;U++){let N=Fe(m+(g-m)*U/4,v);N&&F.push([A*N[0],v,N[2]])}for(let U=0;U<=4;U++){let N=v+(C-v)*U/4,G=Fe(g,N);G&&F.push([A*G[0],N,g])}for(let U=0;U<=4;U++){let N=Fe(g-(g-m)*U/4,C);N&&F.push([A*N[0],C,N[2]])}for(let U=0;U<=4;U++){let N=C-(C-v)*U/4,G=Fe(m,N);G&&F.push([A*G[0],N,m])}F.length>2&&u.poly(F,O,!0)},S=[],x=(m,g,v,C,A)=>{let U=[];for(let N=0;N<=3;N++){let G=[];for(let V=0;V<=2;V++){let k=m+(g-m)*N/3,$=v+(C-v)*V/2,Q=Fe(k,$,.012);G.push(Q?[A*Q[0],$,k]:null)}U.push(G)}for(let N=0;N<3;N++)for(let G=0;G<2;G++){let V=U[N][G],k=U[N+1][G],$=U[N][G+1],Q=U[N+1][G+1];V&&k&&$&&Q&&S.push(...V,...k,...$,...k,...Q,...$)}};for(let m of T0())for(let g of[-1,1])p(m-.31,m+.31,2.05,2.95,g,.75),x(m-.3,m+.3,2.06,2.94,g);for(let m of cr())for(let g of[-1,1])g>0||(p(m-.2,m+.2,2.3,2.95,g,.6),x(m-.19,m+.19,2.31,2.94,g));{let m=new se;m.setAttribute("position",new Qt(S,3)),u.fill(m,de(.28))}for(let m of T0())for(let g of[-1,1]){let v=Fe(m-.18,2.85,.02),C=Fe(m+.05,2.2,.02);v&&C&&u.seg([g*v[0],2.85,m-.18,g*C[0],2.2,m+.05],.22)}for(let[m]of Bi.slice(1))for(let g=-2;g<=2;g++)d(m+g*.07,.3,-.03);for(let m of cr())for(let g of[-1,1])g>0||p(m-.55,m+.55,1.2,3.3,g,.8);for(let m of[-1,1])for(let[g,v]of[[7.2,13.4],[Et.LEN-7.2,Et.LEN-13.4]]){let C=[];for(let A=0;A<=10;A++){let O=g+(v-g)*A/10,F=3.02+(4.3-3.02)*Math.pow(A/10,1.6),U=Fe(O,F,.01);U&&C.push([m*U[0],F,O])}u.poly(C,.85)}u.box(2.6,.5,Et.LEN-18,0,.62,Et.LEN/2,E.black,.5);for(let m of[[6,22],[30,48],[56,74],[82,98]])for(let g of m){u.box(2.3,.4,2.6,0,.5,g,E.black,.7);for(let v of[-.85,.85])for(let C of[-1,1]){let A=[];for(let O=0;O<=20;O++){let F=O/20*Math.PI*2;A.push([C*1.2,.43+Math.sin(F)*.43,g+v+Math.cos(F)*.43])}u.poly(A,.7)}}let _=Et.CY+Et.B-.05;u.box(1.6,.3,3.4,0,_+.1,64,E.n4,.8),u.poly([[0,_+.25,65.3],[0,_+1,64.2],[0,_+1.6,64.9]],.85),u.seg([-.7,_+1.6,64.9,.7,_+1.6,64.9],.85);let M=(m,g,v,C,A,O)=>p(m,g,v,C,A,O);for(let m of[-1,1]){for(let[v,C]of[[2.4,4],[Et.LEN-4,Et.LEN-2.4]]){let A=[];for(let F=0;F<=16;F++){let U=F/16*Math.PI*2,N=(v+C)/2+Math.cos(U)*(C-v)/2,G=1.62+Math.sin(U)*.09,V=Fe(N,G,.01);V&&A.push([m*V[0],G,N])}A.length>4&&u.poly(A,.95,!0);let O=[];for(let F=0;F<=8;F++){let U=v+.2+(C-v-.4)*F/8,N=Fe(U,1.62,.012);N&&O.push([m*N[0],1.62,U])}O.length>1&&u.poly(O,.6)}let g=[];for(let v=Et.NOSE-4;v<=Et.LEN-Et.NOSE+4;v+=.5){let C=Fe(v,1.86,.006);C&&g.push([m*C[0],1.86,v])}u.poly(g,.45);for(let[v,C]of Bi)for(let A=v+6.5;A<C-3;A+=6.5)if(!(A<Et.NOSE||A>Et.LEN-Et.NOSE))for(let[O,F]of[[.98,1.48],[1.8,2.02],[2.98,3.5]]){let U=Fe(A,O),N=Fe(A,F);U&&N&&u.seg([m*U[0],O,A,m*N[0],F,A],.3)}for(let[v,C]of[[23.6,28.4],[49.6,54.4],[75.6,80.4]])M(v,C,.62,.92,m,.35);for(let v=10;v<Et.LEN-10;v+=2.2){let C=Fe(v,.62),A=Fe(v,.92);C&&A&&!Bi.some(([O])=>Math.abs(v-O)<1.6)&&u.seg([m*C[0],.62,v,m*A[0],.92,v],.18)}for(let v of cr()){let C=v+.64,A=Fe(C,2,.01),O=Fe(C,2.32,.01);A&&O&&u.seg([m*A[0],2,C,m*O[0],2.32,C],.8)}}for(let m of[21.5,38,72,82.5]){let g=go(m).cy+go(m).hh;u.box(1.3,.32,4.6,0,g+.12,m,E.n4,.75),u.seg([-.5,g+.29,m-2,.5,g+.29,m-2,-.5,g+.29,m+2,.5,g+.29,m+2],.4)}for(let m of[-1.2,1.2]){let g=[];for(let v=0;v<=6;v++)g.push(.45,_+.25+v*.05,64+m,.55,_+.25+v*.05,64+m);u.seg(g,.5)}for(let m of[[6,22],[30,48],[56,74],[82,98]])for(let g of m)for(let v of[-1,1]){let C=v*1.27;u.seg([C,.36,g-1.45,C,.36,g+1.45,C,.74,g-1.2,C,.74,g+1.2,C,.36,g-1.45,C,.74,g-1.2,C,.36,g+1.45,C,.74,g+1.2],.75);for(let A of[-.85,.85]){u.box(.18,.2,.32,C,.43,g+A,E.n3,.6);let O=[];for(let F=0;F<6;F++)O.push(C,.74+F*.04,g+A-.12,C,.76+F*.04,g+A+.12);u.seg(O,.5)}}let y=u.build();i.add(y);let T=[];for(let m=0;m<=12;m++)T.push(r+(o-r)*m/12);let P=new re({color:E.n4,side:We,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),D=[],w=new ee;for(let m of s){let g=m-Et.DOOR_W/2,v=m+Et.DOOR_W/2,C=new ae;C.add(new Vt(E0([g,m,v],T,null),P));let A=new ee,O=[];for(let q=0;q<=12;q++)O.push(mo(g,T[q],.008));for(let q=12;q>=0;q--)O.push(mo(v,T[q],.008));A.poly(O,.95,!0);let F=[Fe(m-.2,2.3),Fe(m+.2,2.3),Fe(m+.2,2.95),Fe(m-.2,2.95)];A.poly(F,.8,!0);let U=Fe(m+.4,2,.012),N=Fe(m+.4,2.32,.012);if(A.seg([U[0],2,m+.4,N[0],2.32,m+.4],.8),C.add(A.build()),i.add(C),D.push(C),m>Et.CAR[0]&&m<Et.CAR[1])continue;let G=-.9,V=1.62,k=Et.FLOOR,$=Et.DOOR_Y1+.15,Q=m-1.05,lt=m+1.05;w.box(.06,$-k,lt-Q,G,(k+$)/2,m,de(.3),.6);for(let q of[Q,lt])w.box(V-G,$-k,.06,(G+V)/2,(k+$)/2,q,de(.24),.6);w.box(V-G,.06,lt-Q,(G+V)/2,k,m,E.navy,.5),w.box(V-G,.06,lt-Q,(G+V)/2,$,m,de(.16),.5),w.box(.04,.05,.9,G+.04,2.95,m,de(.75),0),w.seg([G+.04,1.3,m-.6,G+.04,2.6,m-.6,G+.04,1.3,m+.6,G+.04,2.6,m+.6],.4)}i.add(w.build());function R(m){let g=ve(m/.25,0,1)*.07,v=ve((m-.25)/.75,0,1);for(let C of D)C.position.set(g,0,v*(Et.DOOR_W+.05))}let L=m=>Te(256,256,(g,v,C)=>{g.clearRect(0,0,v,C),g.fillStyle=ot(E.white),g.font=`700 200px ${De}`,g.textAlign="center",g.textBaseline="middle",g.fillText(String(m),v/2,C/2+10)},{aniso:16});Bi.forEach(([m],g)=>{let v=new re({map:L(g+6),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),C=Math.max(m+3.8,Et.NOSE+1.5);for(let A of[-1,1]){let F=Fe(C,3.45,.02),U=Fe(C,3.45+.1,.02);if(!F||!U)continue;let N=Math.atan2(F[0]-U[0],.1),G=new Vt(new jt(.5,.5),v);G.position.set(A*F[0],3.45,C),G.rotation.order="YXZ",G.rotation.y=A*Math.PI/2,G.rotation.x=-N,i.add(G)}});let B=m=>Te(256,256,(g,v,C)=>{g.clearRect(0,0,v,C),g.fillStyle=ot(E.royal),g.beginPath(),g.roundRect(8,8,v-16,C-16,28),g.fill(),g.strokeStyle=ot(E.white),g.lineWidth=8,g.stroke(),g.fillStyle=ot(E.white),g.font=`700 170px ${De}`,g.textAlign="center",g.textBaseline="middle",g.fillText(String(m),v/2,C/2+10)},{aniso:16}),b=Bi.map((m,g)=>new re({map:B(g+6),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));for(let m of cr()){let g=Bi.findIndex(([U,N])=>m>=U&&m<N);if(g<0)continue;let v=3.62,C=Fe(m,v,.03),A=Fe(m,v+.1,.03);if(!C||!A)continue;let O=Math.atan2(C[0]-A[0],.1),F=new Vt(new jt(.34,.34),b[g]);F.position.set(C[0],v,m),F.rotation.order="YXZ",F.rotation.y=Math.PI/2,F.rotation.x=-O,i.add(F)}let I=M_();return i.add(I.group),{group:i,setDoor:R,inside:I,shell:y}}function li(i,t,e,n){n=Math.min(n,i/2-.001,t/2-.001);let s=-i/2,r=-t/2,o=i/2,a=t/2,l=new Ve;l.moveTo(s+n,r),l.lineTo(o-n,r),l.quadraticCurveTo(o,r,o,r+n),l.lineTo(o,a-n),l.quadraticCurveTo(o,a,o-n,a),l.lineTo(s+n,a),l.quadraticCurveTo(s,a,s,a-n),l.lineTo(s,r+n),l.quadraticCurveTo(s,r,s+n,r);let c=new wn(l,{depth:e,bevelEnabled:!1,curveSegments:6});return c.translate(0,0,-e/2),c}function M_(){let i=new ae,[t,e]=Et.CAR,n=Et.FLOOR,s=1.52,r=28,o=49.2,a=new ee;a.box(2*s,.1,e-t,0,n-.05,(t+e)/2,E.navy,.5);for(let b=t+.5;b<e;b+=1.04)a.seg([-.32,n+.002,b,.32,n+.002,b],.12);a.seg([-.33,n+.003,t,-.33,n+.003,e,.33,n+.003,t,.33,n+.003,e],.35);let l=1.96,c=3.02,h=.46,u=[];for(let b=0;b<Et.ROWS;b++)u.push(Et.ROW0+b*Et.PITCH-.12);let d=de(.3),f=de(.2);for(let b of[-1,1]){a.box(.08,l-n,o-r,b*s,(n+l)/2,(r+o)/2,f,.6),a.box(.08,3.22-c,o-r,b*s,(c+3.22)/2,(r+o)/2,d,.6);let I=r;for(let m of u){let g=m-h;g>I&&a.box(.08,c-l,g-I,b*s,(l+c)/2,(I+g)/2,d,.7),I=m+h,a.box(.2,.04,2*h+.1,b*(s-.08),l-.03,m,E.n4,.6)}a.box(.08,c-l,o-I,b*s,(l+c)/2,(I+o)/2,d,.7);for(let m of u){let g=b*(s-.05),v=m-h,C=m+h;a.box(.1,.05,2*h+.1,g,c-.025,m,E.navy,.95),a.box(.1,.05,2*h+.1,g,l+.025,m,E.navy,.95),a.box(.1,c-l,.05,g,(l+c)/2,v+.025,E.navy,.95),a.box(.1,c-l,.05,g,(l+c)/2,C-.025,E.navy,.95);let A=b*(s+.01);a.seg([A,l+.25,v+.12,A,l+.55,v+.32,A,l+.2,v+.3,A,l+.42,v+.45],.16)}for(let[m,g]of[[t,r],[o,e]])if(b>0){let v=m===o?Et.DOOR_Z:t+1.4,C=v-Et.DOOR_W/2,A=v+Et.DOOR_W/2;a.box(.08,3.22-n,C-m,b*s,(n+3.22)/2,(m+C)/2,f,.6),a.box(.08,3.22-n,g-A,b*s,(n+3.22)/2,(A+g)/2,f,.6),a.box(.08,3.22-Et.DOOR_Y1,A-C,b*s,(Et.DOOR_Y1+3.22)/2,v,f,.6);for(let O of[C,A])a.box(.3,Et.DOOR_Y1-n,.04,b*(s+.12),(n+Et.DOOR_Y1)/2,O,E.n4,.7);a.box(.3,.04,A-C,b*(s+.12),n,v,E.n4,.7),a.box(.3,.04,A-C,b*(s+.12),Et.DOOR_Y1,v,E.n4,.7)}else a.box(.08,3.22-n,g-m,b*s,(n+3.22)/2,(m+g)/2,f,.6)}for(let b of[r,o,t+.05,e-.05])a.box(s-.45,3.6-n,.08,-(s+.45)/2,(n+3.6)/2,b,d,.7),a.box(s-.45,3.6-n,.08,(s+.45)/2,(n+3.6)/2,b,d,.7),a.box(.9,3.6-3.32,.08,0,3.46,b,d,.7);for(let b of[-1,1]){let I=b*.58,m=b*1.4,g=o+.045;a.poly([[I,n+.12,g],[m,n+.12,g],[m,3.36,g],[I,3.36,g]],.5,!0),a.poly([[I+b*.08,n+.22,g],[m-b*.08,n+.22,g],[m-b*.08,2.3,g],[I+b*.08,2.3,g]],.25,!0),a.box(Math.abs(m-I)-.04,.05,.03,(I+m)/2,1.02+n*0,g,E.navy,.6)}a.seg([-.45,n,o+.045,-.45,3.32,o+.045,.45,n,o+.045,.45,3.32,o+.045,-.45,3.32,o+.045,.45,3.32,o+.045],.8);{let b=Te(512,256,(m,g,v)=>{m.fillStyle=ot(E.royal),m.fillRect(0,0,g,v),m.strokeStyle=ot(E.white),m.lineWidth=6,m.strokeRect(8,8,g-16,v-16),m.fillStyle=ot(E.white),m.textBaseline="middle",m.font=`700 150px ${De}`,m.fillText("7",40,v/2+6),m.font=`600 44px ${De}`,m.fillText("Car 7",170,v/2-28),m.font=`500 32px ${ue}`,m.fillStyle=ot(E.white,.8),m.fillText("SEATS 1\u201317",170,v/2+30)},{aniso:8}),I=new Vt(new jt(.44,.22),new re({map:b,fog:!1}));I.position.set(.9,2.78,o+.05),i.add(I)}let p=3.09,S=Math.asin(s/p),x=new jt(e-t,2*S,1,12),_=x.attributes.position;for(let b=0;b<_.count;b++){let I=_.getX(b)+(t+e)/2,m=Math.PI/2+_.getY(b);_.setXYZ(b,Math.cos(m)*p,3.62-p+Math.sin(m)*p,I)}a.fill(x,de(.16));for(let b of[-.62,.62])a.box(.1,.03,o-r-.6,b,3.47,(r+o)/2,de(.75),.9);let M=[-1.16,-.61,.61,1.16],y=new ee,T=(b,I,m,g,v=0)=>(v&&b.rotateX(v),b.translate(I,m,g),b);for(let b=0;b<Et.ROWS;b++){let I=Et.ROW0+b*Et.PITCH;for(let m of M){let g=b===Et.SEAT_ROW&&m===-1.16,v=g?y:a;a.solid(T(li(.48,.13,.52,.05),m,n+.45,I),E.n4,.55),a.solid(T(li(.44,.03,.46,.04),m,n+.525,I-.01),de(.42),0);let C=li(.47,.84,.14,.1);C.translate(0,.42,0),v.solid(T(C,m,n+.42,I+.3,.2),de(.5),.6);let A=li(.43,.26,.06,.08);A.translate(0,.72,-.08),v.solid(T(A,m,n+.42,I+.3,.2),de(.56),.45);let O=li(.34,.2,.01,.05);O.translate(0,.72,-.115),v.solid(T(O,m,n+.42,I+.3,.2),E.white,0);let F=li(.22,.035,.035,.015);F.translate(0,.8,.09),v.solid(T(F,m,n+.42,I+.3,.2),E.n4,.6);let U=li(.36,.26,.014,.04);U.translate(0,.5,.077),v.solid(T(U,m,n+.42,I+.3,.2),E.n4,.55);let N=li(.06,.02,.01,.008);N.translate(0,.6,.086),v.solid(T(N,m,n+.42,I+.3,.2),E.r2,0);let G=li(.36,.16,.012,.03);G.translate(0,.2,.077),v.solid(T(G,m,n+.42,I+.3,.2),null,.35),a.box(.34,.34,.26,m,n+.2,I+.05,E.navy,.35);let V=li(.36,.03,.18,.02);a.solid(T(V,m,n+.1,I-.32,-.35),E.n4,.4)}for(let m of[-1.42,-.885,-.35,.35,.885,1.42]){let g=li(.5,.07,.07,.03);g.rotateY(Math.PI/2),a.solid(T(g,m,n+.66,I+.02),E.black,.45),a.box(.05,.16,.05,m,n+.55,I+.18,E.navy,.3)}}{let b=new jt(.66,o-r);b.rotateX(-Math.PI/2),b.translate(0,n+.004,(r+o)/2),a.fill(b,E.n3);let I=[];for(let m=r;m<o-.3;m+=.3)I.push(-.3,n+.006,m,0,n+.006,m+.15,0,n+.006,m+.15,.3,n+.006,m+.3,.3,n+.006,m,0,n+.006,m+.15,0,n+.006,m+.15,-.3,n+.006,m+.3);a.seg(I,.08)}for(let b of[-1,1]){let I=b*s,m=b*(s-.46);for(let v=r+.6;v<o;v+=2.44)a.seg([I,2.98,v,m,3.12,v,I,3.12,v,m,3.12,v],.5);a.seg([m,3.14,r+.3,m,3.14,o-.3,m,3.07,r+.3,m,3.07,o-.3],.75),a.box(.46,.025,o-r-.6,b*(s-.23),3.105,(r+o)/2,de(.26),0);for(let v=0;v<Et.ROWS;v++){let C=Et.ROW0+v*Et.PITCH;for(let A of[.2,.34])a.box(.07,.015,.07,b*(s-A),3.09,C-.1,E.r2,0)}let g=new ze(.05,.02,o-r-.8);g.translate(b*(s-.5),3.28,(r+o)/2),a.fill(g,E.r2)}a.seg([-.07,3.615,r+.3,-.07,3.615,o-.3,.07,3.615,r+.3,.07,3.615,o-.3],.4);for(let b=0;b<Et.ROWS;b+=2){let I=Et.ROW0+b*Et.PITCH;a.box(.36,.01,.18,-.3,3.6,I,de(.8),0),a.box(.36,.01,.18,.3,3.6,I,de(.8),0)}for(let b of[-1,1])for(let I=0;I<Et.ROWS;I++){let m=Et.ROW0+I*Et.PITCH-.12,g=b*(s-.07);a.box(.06,.07,2*h,g,c-.06,m,E.n4,.5);let v=b>0?{2:.32,7:.55,11:.2}[I]:{3:.4,6:.25}[I];if(v){let C=new jt(2*h-.1,v);C.rotateY(-b*Math.PI/2),C.translate(g,c-.09-v/2,m),a.solid(C,de(.4),.5),a.box(.05,.03,.12,g,c-.09-v,m,E.n4,.6)}}i.add(a.build(!1));let P=y.build(!1);i.add(P);let D=Te(1024,96,()=>{},{aniso:8}),w=new re({map:D,fog:!1});for(let[b,I]of[[r+.06,0],[o-.06,Math.PI]]){let m=new Vt(new jt(1.5,.15),w);m.position.set(0,3.16,b),m.rotation.y=I,i.add(m)}let R="",L=-1;function B(b){let I=D.userData.ctx,m=1024,g=96;I.fillStyle=ot(E.black),I.fillRect(0,0,m,g),I.font=`600 58px ${De}`,I.textBaseline="middle",I.fillStyle=ot(E.white);let v=I.measureText(R).width+160,C=m-b*160%(v+m);I.fillText(R,C,g/2+2),D.needsUpdate=!0}return{group:i,mySeat:P,setLed(b){R=b},update(b){let I=Math.floor(b*30);R&&I!==L&&(L=I,B(b))}}}var v_={work:1700,school:3400,contact:2600},vo={out:640,back:1150},vs={L:1e3,POS:[0]};function Bh(i){vs.POS=[0];for(let t=1;t<i.length;t++)vs.POS.push(vs.POS[t-1]+(v_[i[t].id]||vs.L))}var vi=i=>-(vs.POS[i]!=null?vs.POS[i]:i*vs.L),S_=-5.54,b_=-.82;function I0(i){let t=new se;return t.setAttribute("position",new Qt(i,3)),t}function nn(i,t,e,{op:n=.3,verts:s=[],vop:r=.7,ringOps:o=null,capTop:a=!0,capBottom:l=!1}={}){let c=[],h=t[0].length;for(let d=0;d<t.length-1;d++){let f=t[d],p=t[d+1];for(let S=0;S<h;S++){let x=(S+1)%h;c.push(...f[S],...f[x],...p[S],...f[x],...p[x],...p[S])}}let u=d=>{let f=[0,0,0];for(let p of d)f[0]+=p[0]/h,f[1]+=p[1]/h,f[2]+=p[2]/h;for(let p=0;p<h;p++)c.push(...f,...d[p],...d[(p+1)%h])};a&&u(t[t.length-1]),l&&u(t[0]),e!=null&&i.fill(I0(c),e),t.forEach((d,f)=>{let p=o?o[f]:n;p>0&&i.poly(d,p,!0)});for(let d of s)i.poly(t.map(f=>f[d]),r)}var kl=(i,t,e,n,s=40,r=0)=>{let o=[];for(let a=0;a<s;a++){let l=r+a/s*Math.PI*2;o.push([i+Math.cos(l)*e,n,t+Math.sin(l)*e])}return o};function zn(i,t,e,n,s,r={}){let o=r.n||40;nn(i,n.map(([a,l])=>kl(t,e,Math.max(a,.01),l,o)),s,r)}function ne(i,t,e,n,s=0){let r=Math.cos(s),o=Math.sin(s);return[[-e/2,-n/2],[e/2,-n/2],[e/2,n/2],[-e/2,n/2]].map(([a,l])=>[i+a*r+l*o,t-a*o+l*r])}function $n(i,t,e,n,s,r=0){let o=Math.cos(r),a=Math.sin(r),l=e/2,c=n/2;return[[-l+s,-c],[l-s,-c],[l,-c+s],[l,c-s],[l-s,c],[-l+s,c],[-l,c-s],[-l,-c+s]].map(([h,u])=>[i+h*o+u*a,t-h*a+u*o])}function oe(i,t,e,n,s,{floor:r=4,floorOp:o=.13,mull:a=0,mullOp:l=.1,op:c=.8,roof:h=!0}={}){if(i.prism(t,e,n,s,c,r,o),h&&r>0&&n-e>12){let u=0,d=0;for(let[_,M]of t)u+=_/t.length,d+=M/t.length;let f=t.map(([_,M])=>[u+(_-u)*.9,n+1.1,d+(M-d)*.9]);i.poly(f,Math.min(.5,c*.5),!0);let p=.34+K(u*.37+d*.11)*.14,S=3+K(u+d)*3,x=t.map(([_,M])=>[u+(_-u)*p+(_-u)*.08,d+(M-d)*p]);if(i.prism(x,n,n+S,E.n3,c*.8,0),n-e>110){let _=8+K(u*.9)*14;i.seg([u,n+S,d,u,n+S+_,d,u-2,n+S+_*.6,d,u+2,n+S+_*.6,d],.6)}}if(a>0)for(let u=0;u<t.length;u++){let[d,f]=t[u],[p,S]=t[(u+1)%t.length],x=Math.hypot(p-d,S-f),_=Math.floor(x/a),M=[];for(let y=1;y<_;y++){let T=y/_,P=d+(p-d)*T,D=f+(S-f)*T;M.push(P,e,D,P,n,D)}M.length&&i.seg(M,l)}}var ye=(i,t,e)=>{let n=Bn.degToRad(e);return[b_-t*Math.cos(n),i-t*Math.sin(n)]};function Mo(i,t,e,n,s,r,{rings:o=9,color:a=E.n2,op:l=.28}={}){let h=[];for(let d=0;d<56;d++){let f=d/56*Math.PI*2;h.push(1+.16*Math.sin(f*2+r)+.09*Math.sin(f*3+r*2.3)+.05*Math.sin(f*5+r*4.1))}let u=[];for(let d=0;d<=o;d++){let f=d/o,p=s*f,S=n*Math.pow(1-f,.62)*(d===o?.04:1)+.5,x=Math.sin(r+f*2)*n*.08*f,_=Math.cos(r*1.7+f*2)*n*.08*f;u.push(h.map((M,y)=>{let T=y/56*Math.PI*2;return[t+x+Math.cos(T)*S*M,p,e+_+Math.sin(T)*S*M]}))}nn(i,u,a,{op:l,ringOps:u.map((d,f)=>f===0?.45:f===o?0:l)})}function E_(i,t,e,n){return Te(1024,384,(s,r,o)=>{s.fillStyle=ot(E.white),s.fillRect(0,0,r,o),s.fillStyle=ot(E.royal),s.fillRect(0,0,r,14),s.fillStyle=ot(E.navy),s.textAlign="center",s.textBaseline="middle";let a=120;for(s.font=`600 ${a}px ${De}`;s.measureText(i).width>r-120&&a>60;)a-=4,s.font=`600 ${a}px ${De}`;s.fillText(i,r/2,126),s.font=`500 32px ${ue}`,s.fillStyle=ot(E.navy,.62),s.fillText(t.toUpperCase(),r/2,210),s.fillStyle=ot(E.royal),s.fillRect(0,262,r,122),s.fillStyle=ot(E.white),s.font=`500 40px ${De}`,s.textAlign="left",s.fillText(e?"\u2190  "+e:"",34,323),s.textAlign="right",s.font=`600 44px ${De}`,s.fillText(n?"Next stop: "+n+"  \u2192":"Last stop",r-34,323)},{aniso:16})}function T_(i,t){return Te(2048,256,(e,n,s)=>{e.fillStyle=ot(E.navy),e.fillRect(0,0,n,s),e.strokeStyle=ot(E.white,.6),e.lineWidth=3,e.strokeRect(6,6,n-12,s-12),e.fillStyle=ot(E.royal),e.fillRect(6,s-30,n-12,24),e.fillStyle=ot(E.white),e.font=`600 140px ${De}`,e.textBaseline="middle",e.fillText(i,70,s/2-10),e.font=`500 48px ${ue}`,e.fillStyle=ot(E.white,.7),e.textAlign="right",e.fillText(t.toUpperCase(),n-70,s/2-8)})}function Oh(i,t,e,n=!0){return new Vt(new jt(t,e),new re({map:i,fog:n,transparent:!0}))}function w_(i,t,e,n){let s=function(o,a,l,c,{pin:h=!1}={}){h&&n.push(new Z(a,l>60?l*.5:l*.8,c))};return s.pin=(r,o,a)=>n.push(new Z(r,o,a)),s}var Ss={unionDowntown(i,t,e,n){let[s,r]=ye(e,900,40),o=(S,x)=>{let _=[];for(let M=0;M<3;M++){let y=Math.PI/2+M*2*Math.PI/3,T=[Math.cos(y),Math.sin(y)],P=[-Math.sin(y),Math.cos(y)],D=x/Math.sin(Math.PI/3),w=y+Math.PI/3;_.push([S*T[0]-x*P[0],S*T[1]-x*P[1]],[S*T[0]+x*P[0],S*T[1]+x*P[1]],[D*Math.cos(w),D*Math.sin(w)])}return _},a=[];for(let S=0;S<=14;S++){let x=S/14*334,_=1-x/334,M=9+25*Math.pow(_,1.7),y=4.6+3*_;a.push(o(M,y).map(([T,P])=>[s+T,x,r+P]))}nn(i,a,E.n4,{op:.16,verts:[0,1,3,4,6,7],vop:.85,ringOps:a.map((S,x)=>x===0?.7:.16),capTop:!1}),zn(i,s,r,[[9,330],[17,333],[22.5,338],[23,343],[21,349],[16,353],[8,356]],E.n3,{op:.75}),i.poly(kl(s,r,23.1,340.5,40),.9,!0),zn(i,s,r,[[6.6,356],[6.2,444],[9,446],[9,452],[5,454]],E.n4,{op:.5}),zn(i,s,r,[[3.4,454],[2.6,500],[1.6,530],[.7,553]],E.n3,{op:.4,n:10,verts:[0,5],vop:.7}),n("CN TOWER \xB7 553 M",s,553,r,{lift:.04});let[l,c]=ye(e,1e3,22),h=102,u=[];for(let S=0;S<=10;S++){let x=S/10*Math.PI/2,_=h*Math.cos(x)*(S===10?.02:1),M=32+54*Math.sin(x);u.push(kl(l,c,_,M,64))}zn(i,l,c,[[h+2,0],[h+2,22],[h,32]],E.n3,{op:.7,n:64,capTop:!1}),nn(i,u,E.n2,{op:0,ringOps:u.map((S,x)=>x===0?.8:0)});for(let S of[-.62,-.18,.28]){let x=[];for(let _=0;_<=30;_++){let M=-1+2*_/30,y=Math.sqrt(Math.max(0,1-S*S-M*M*(1-S*S))),T=S*h,P=Math.sqrt(Math.max(0,h*h-T*T)),D=M*P,w=Math.sqrt(Math.max(0,h*h-T*T-D*D));x.push([l+T,32+54*w/h,c+D])}i.poly(x,.6)}for(let S=0;S<24;S++){let x=S/24*Math.PI*2,_=[];for(let M=0;M<=10;M++){let y=M/10*Math.PI/2;_.push([l+Math.cos(x)*h*Math.cos(y),32+54*Math.sin(y),c+Math.sin(x)*h*Math.cos(y)])}i.poly(_,.14)}for(let S=0;S<48;S++){let x=S/48*Math.PI*2;i.seg([l+Math.cos(x)*(h+2.1),0,c+Math.sin(x)*(h+2.1),l+Math.cos(x)*(h+2.1),22,c+Math.sin(x)*(h+2.1)],.25)}n("ROGERS CENTRE",l,86,c,{lift:.05});let[d,f]=ye(e,300,40);oe(i,ne(d,f,80,46),0,62,E.n2,{floor:4.3,mull:5}),oe(i,ne(d,f,40,30),62,104,E.n2,{floor:4.3,mull:4});let p=[];for(let[S,x,_]of[[40,30,104],[26,16,118],[6,4,124]])p.push(ne(d,f,S,x).map(([M,y])=>[M,_,y]));nn(i,p,E.n4,{op:.8,verts:[0,1,2,3],vop:.8}),n("ROYAL YORK \xB7 124 M",d,124,f,{lift:.08}),yo(i,e,21,22,[520,1400],[46,78],[70,300]),A_(i,e,n)},waterloo(i,t,e,n){let[s,r]=ye(e,420,30);for(let d of[0,9]){let f=[];for(let p=0;p<=80;p++){let S=p/80*Math.PI*2;f.push([s+Math.cos(S)*(330+d),.2,r+Math.sin(S)*(260+d)])}i.poly(f,.5)}let[o,a]=ye(e,260,22);oe(i,ne(o,a,46,46),0,8,E.n3,{floor:0}),oe(i,ne(o,a,36,36),8,46,E.n4,{floor:3.8,floorOp:.2,mull:2.4,mullOp:.22}),i.box(38,2,38,o,47,a,E.n3,.8),n("DANA PORTER LIBRARY",o,48,a,{lift:.12,pin:!0});let[l,c]=ye(e,170,4);oe(i,ne(l,c,70,34,.12),0,14,E.n3,{floor:4.5,mull:3,mullOp:.14}),oe(i,ne(l-6,c-26,30,18,.12),0,18,E.n2,{floor:4.5}),n("HAGEY HALL \xB7 AFM",l,14,c,{lift:.14,pin:!0});let[h,u]=ye(e,430,35);oe(i,ne(h,u,150,90,.3),0,16,E.n2,{floor:5,mull:6});for(let d=0;d<8;d++){let f=-60+d*17,p=h+Math.cos(.3)*f,S=u-Math.sin(.3)*f;zn(i,p,S,[[3,16],[3,24],[3.6,25]],E.n4,{op:.6,n:12})}n("DAVIS CENTRE",h,25,u,{lift:.08,pin:!0});{let[d,f]=ye(e,260,-13);oe(i,ne(d,f,80,44),0,11,E.n3,{floor:5.5,mull:4}),i.box(30,11.4,6,d+25,5.7,f,de(.4),.8),n("STUDENT LIFE CENTRE",d,11,f,{lift:.14,pin:!0})}hr(i,e,46,[110,520],[-40,-22],61),hr(i,e,30,[470,700],[-10,70],63)},zc(i,t,e,n){_o(i,e,13,{off:40,len:700,cross:[-330,70,300]});let[s,r]=ye(e,120,8);oe(i,ne(s,r,34,70),0,15,E.n4,{floor:3.8,floorOp:.3,mull:1.6,mullOp:.1}),i.box(36,.8,72,s,15.4,r,E.n3,.8),i.box(4,4.2,10,s+18.5,2.1,r+8,E.royal,.8);for(let o=0;o<9;o++){let a=s+30,l=r-32+o*8;i.seg([a-6,.1,l,a+6,.1,l],.35)}i.poly(ne(s+30,r,14,72).map(([o,a])=>[o,.1,a]),.45,!0),n("Z&C CPA",s,16,r,{lift:.16}),n.pin(s+14,12,r-20),n.pin(s+14,7,r+18),n.pin(s+17,3,r+8),n.pin(s+14,10,r);{let[o,a]=ye(e,210,-18);oe(i,ne(o,a,26,110,.05),0,7,E.n3,{floor:0});for(let l=0;l<11;l++)i.box(.4,.8,8,o+13.2,5.4,a-50+l*10,l%3?E.n4:E.royal,.7)}{let[o,a]=ye(e,260,30);oe(i,$n(o,a,46,30,6),0,9,E.n2,{floor:4.2,mull:3})}A0(i,e,31,30,[300,620],[-30,20]);for(let[o,a,l,c]of[[46,520,30,44],[58,640,26,62],[66,760,30,80]]){let[h,u]=ye(e,a,o);oe(i,$n(h,u,l,l*.8,4),0,c,E.n2,{floor:3.1,mull:3.5})}hr(i,e,60,[60,480],[-40,60],7);{let[o,a]=ye(e,900,40);n("RICHMOND HILL",o,30,a,{lift:.05})}},ridc(i,t,e,n){_o(i,e,17,{off:40,len:760});let[s,r]=ye(e,160,10);oe(i,ne(s,r,46,80),0,9,E.n4,{floor:4.5,floorOp:.3,mull:2,mullOp:.18}),oe(i,ne(s-4,r,32,64),9,52,E.n3,{floor:3.6,floorOp:.16,mull:2.4,mullOp:.12}),i.box(34,1.2,66,s-4,52.6,r,E.n4,.8),n.pin(s+12,46,r-18),n.pin(s+12,30,r+14),n.pin(s+23,6,r+22),n.pin(s+12,18,r-6);{let[o,a]=ye(e,240,-20);oe(i,ne(o,a,18,40),0,14,E.n2,{floor:0}),nn(i,[ne(o,a,18,40).map(([c,h])=>[c,14,h]),ne(o,a,2,40).map(([c,h])=>[c,22,h])],E.n3,{op:.6,verts:[0,1,2,3],vop:.7});let l=a+24;oe(i,ne(o,l,9,9),0,26,E.n2,{floor:0}),nn(i,[ne(o,l,9,9).map(([c,h])=>[c,26,h]),ne(o,l,.4,.4).map(([c,h])=>[c,52,h])],E.n4,{op:.7,verts:[0,1,2,3],vop:.8})}{let[o,a]=ye(e,330,24);i.poly(ne(o,a,140,110,.4).map(([l,c])=>[l,.1,c]),.4,!0),i.seg([o-60,.12,a-40,o+60,.12,a+40,o-50,.12,a+45,o+55,.12,a-35],.3)}hr(i,e,40,[270,400],[12,36],23);for(let o=0;o<9;o++){let[a,l]=ye(e,420+K(o*2.7)*380,-30+o*9+K(o)*4),c=70+K(o*4.1)*90,h=18+K(o*1.3)*8,u=o%3===0?$n(a,l,h,h,4):o%3===1?ne(a,l,h,h*.7,.3):null;u?oe(i,u,0,c,o%2?E.n3:E.n2,{floor:3,floorOp:.1,mull:2.8,op:.65}):zn(i,a,l,[[h*.55,0],[h*.55,c],[h*.4,c+6]],E.n3,{op:.6,n:24,ringOps:[.6,.6,.6]})}{let[o,a]=ye(e,900,30);n("TORONTO",o,0,a,{lift:.3})}},brookfield(i,t,e,n){_o(i,e,29,{off:40,len:760,cross:[-200,60,280]});let[s,r]=ye(e,760,18),[o,a]=ye(e,700,32),l=(y,T,P,D,w,R)=>{oe(i,$n(y,T,P,D,4),0,w,E.n4,{floor:w/(R?53:49),floorOp:.13,mull:3,mullOp:.12}),oe(i,$n(y,T,P-6,D-6,3),w,w+6,E.n3,{floor:0}),oe(i,$n(y,T,P-14,D-14,2),w+6,w+12,E.n3,{floor:0})};l(s,r,46,40,249,!0),l(o,a,40,36,195,!1),n("TD CANADA TRUST TOWER \xB7 261 M",s,261,r,{lift:.04,pin:!0}),n("BAY WELLINGTON TOWER \xB7 207 M",o,207,a,{lift:.05,pin:!0});let c=(s+o)/2,h=(r+a)/2,u=o-s,d=a-r,f=Math.hypot(u,d),p=u/f,S=d/f,x=-S,_=p,M=[];for(let y=0;y<=26;y++){let T=-f/2+20+y*((f-40)/26),P=[];for(let D=0;D<=14;D++){let w=-1+2*D/14,R=27*(1-w*w*.55)-0,L=c+p*T+x*w*7,B=h+S*T+_*w*7;P.push([L,D===0||D===14?0:R,B])}M.push(P),i.poly(P,.7)}nn(i,M.map(y=>y.slice(1,14)),de(.32),{op:0,capTop:!1}),n("ALLEN LAMBERT GALLERIA",c,27,h,{lift:.09,pin:!0});for(let[y,T,P,D]of[[2,360,36,223],[-12,420,34,179],[54,700,40,239]]){let[w,R]=ye(e,T,y);oe(i,ne(w,R,P,P*.6),0,D,E.black,{floor:D/56,floorOp:.1,mull:3,mullOp:.08,op:.65})}{let[y,T]=ye(e,360,2);n("TD CENTRE",y,223,T,{lift:.05,pin:!0})}yo(i,e,51,12,[900,1500],[60,85],[60,200])},hk(i,t,e,n){let[s,r]=ye(e,900,30);i.box(2330,.4,2600,-1235,.2,r,de(.28),0);let o=[];for(let c=0;c<90;c++){let h=-60-K(c*3.1)*1500,u=r-1300+K(c*7.3)*2600,d=8+K(c)*30;o.push(h,.5,u-d/2,h,.5,u+d/2)}i.seg(o,.3),i.seg([-70,.5,r-1300,-70,.5,r+1300],.6);{let[c,h]=ye(e,420,12);n("TOLO HARBOUR",c,0,h,{lift:.06})}let[a,l]=ye(e,1900,24);Mo(i,a,l,620,702,2.1,{rings:14,color:E.n3,op:.45}),Mo(i,a+200,l+700,480,678,5.3,{rings:13,color:E.n3,op:.45}),n("MA ON SHAN \xB7 702 M",a,702,l,{lift:.03});for(let c=0;c<16;c++){let[h,u]=ye(e,520+K(c*4.3)*200,-4+c*2.6);oe(i,ne(h,u,20,20),0,110+K(c)*60,E.n3,{floor:3,floorOp:.08,mull:4})}Mo(i,560,e-120,380,180,.7,{rings:9});for(let c=0;c<12;c++){let h=120+K(c*2.2)*160,u=-1.6+K(c*5.1)*1.5,d=560+Math.cos(u)*h*.85,f=e-120+Math.sin(u)*h*.85,p=180*Math.pow(Math.max(0,1-h*.85/390),1.2);oe(i,ne(d,f,30,18,u),p-2,p+18+K(c)*20,E.n4,{floor:3.6,mull:3})}n("CUHK",560,180,e-120,{lift:.1})},gta(i,t,e,n){_o(i,e,11,{off:40,len:760,cross:[-260,70,300]});for(let o=0;o<14;o++){let[a,l]=ye(e,560+K(o*3.3)*160,6+o*2.4),c=90+K(o*5.1)*70,h=22+K(o)*10;oe(i,o%3?ne(a,l,h,h*.8,K(o*2)*.6):$n(a,l,h,h,4),0,c,o%2?E.n3:E.n4,{floor:3,floorOp:.1,mull:3.2,mullOp:.08,op:.7})}{let[o,a]=ye(e,600,22);n("NORTH YORK CENTRE",o,160,a,{lift:.05,pin:!0})}yo(i,e,41,12,[1200,1700],[-9,4],[30,110]);{let[o,a]=ye(e,1400,-3);n("MARKHAM",o,80,a,{lift:.04,pin:!0})}let[s,r]=ye(e,190,-14);for(let o=0;o<12;o++){let a=r-60+o*10.4,l=7+o%3*3;oe(i,ne(s,a,14,9.6),0,l,o%2?E.n3:E.n2,{floor:3.4,floorOp:.2,mull:2.4,mullOp:.2}),i.box(.4,.5,9,s+7.2,3.6,a,E.royal,.7)}n("NEWMARKET \xB7 MAIN ST",s,13,r,{lift:.12,pin:!0}),A0(i,e,7,34,[90,420],[14,46]),hr(i,e,70,[70,460],[-20,60],19);{let[o,a]=ye(e,320,34);n("AURORA",o,10,a,{lift:.1,pin:!0})}},contact(i,t,e,n,s){let[r,o]=ye(e,130,13),a=Oh(Te(2048,512,(l,c,h)=>{l.clearRect(0,0,c,h),l.fillStyle=ot(E.white),l.font=`600 300px ${De}`,l.textBaseline="middle",l.textAlign="center",l.fillText("Let's chat.",c/2,h/2)}),60,15);a.position.set(r,24,o),a.scale.setScalar(.62),a.rotation.y=Math.PI/2-.24,s.add(a),i.box(46,.8,2.4,r-1.5,18,o,E.n4,.8,Math.PI/2-.24);for(let l of[-19,-7,7,19]){let c=r-1.5,h=o+l;i.seg([c,0,h,c,18,h],.6)}i.box(3.4,1.4,1.2,0,1,e-120,E.royal,.9),yo(i,e,71,16,[400,1100],[0,70],[40,160])}};Ss.home=function(t,e,n){yo(t,n,7,18,[620,1500],[-10,70],[40,150]);for(let o=0;o<7;o++){let[a,l]=ye(n,190+o*55,-4+o*9),c=24+K(o*4.1)*22,h=.25*K(o);oe(t,ne(a,l,40,14,h),0,c,o%2?E.n3:E.n2,{floor:3,floorOp:.14,mull:4,mullOp:.1,op:.7})}let[s,r]=ye(n,300,26);for(let o=0;o<6;o++){let a=o/6*Math.PI*2;t.seg([s+Math.cos(a)*6,0,r+Math.sin(a)*6,s+Math.cos(a)*4,28,r+Math.sin(a)*4],.5)}zn(t,s,r,[[4.2,28],[7.5,31],[7.5,38],[5,41],[.4,43]],E.n4,{op:.6,n:24}),hr(t,n,40,[110,420],[-30,60],17)};Ss.work=function(t,e,n,s){let[r,o]=ye(n,520,4),[a,l]=ye(n,560,15),c=(T,P,D,w,R)=>{oe(t,$n(T,P,D,w,4),0,R,E.n4,{floor:4.6,floorOp:.13,mull:3,mullOp:.12}),oe(t,$n(T,P,D-6,w-6,3),R,R+6,E.n3,{floor:0}),oe(t,$n(T,P,D-14,w-14,2),R+6,R+12,E.n3,{floor:0})};c(r,o,46,40,249),c(a,l,40,36,195);let h=(r+a)/2,u=(o+l)/2,d=a-r,f=l-o,p=Math.hypot(d,f),S=d/p,x=f/p,_=-x,M=S,y=[];for(let T=0;T<=20;T++){let P=-p/2+22+T*((p-44)/20),D=[];for(let w=0;w<=14;w++){let R=-1+2*w/14,L=27*(1-R*R*.55),B=h+S*P+_*R*7,b=u+x*P+M*R*7;D.push([B,w===0||w===14?0:L,b])}y.push(D),t.poly(D,.7)}nn(t,y.map(T=>T.slice(1,14)),de(.32),{op:0,capTop:!1}),s("BROOKFIELD PLACE",r,261,o,{lift:.04,pin:!0}),Ss.unionDowntown(t,e,n,s);{let[T,P]=ye(n,1250,6);oe(t,ne(T,P,34,34,.3),0,170,E.n4,{floor:4,floorOp:.1,mull:3,op:.65}),s("TORONTO",T,170,P,{lift:.04,pin:!0})}{let[T,P]=ye(n,2300,-2);oe(t,ne(T,P,60,40),0,40,E.n3,{floor:4,mull:5,op:.6}),s("RICHMOND HILL \u2192",T,40,P,{lift:.035,pin:!0})}_o(t,n,29,{off:40,len:760,cross:[-200,60,280]})};Ss.school=Ss.waterloo;function L0(i,t,e,n=0,s=E.n4){let r=Math.cos(n),o=Math.sin(n),a=(u,d)=>[t+u*r+d*o,e-u*o+d*r];i.box(1.8,.7,4.4,t,.65,e,s,.7,n);let l=[[-.78,-1.1],[.78,-1.1],[.78,.9],[-.78,.9]].map(([u,d])=>a(u,d)),c=[[-.66,-.6],[.66,-.6],[.66,.55],[-.66,.55]].map(([u,d])=>a(u,d));nn(i,[l.map(([u,d])=>[u,1,d]),c.map(([u,d])=>[u,1.48,d])],E.n3,{op:.6,verts:[0,1,2,3],vop:.6});let h=[];for(let[u,d]of[[-.92,-1.4],[.92,-1.4],[-.92,1.4],[.92,1.4]]){let[f,p]=a(u,d);h.push(f,.05,p,f,.6,p)}i.seg(h,.5)}function _o(i,t,e,{off:n=40,len:s=700,cross:r=[-180,40,260],lanes:o=2}={}){let a=-n,l=o*3.5,c=t-s/2,h=t+s/2,u=[];for(let p of[0,2*l])u.push(a-p,.06,c,a-p,.06,h);for(let p of[-3,2*l+3])u.push(a-p,.06,c,a-p,.06,h);i.seg(u,.45);let d=[];for(let p=c;p<h;p+=9)for(let S=1;S<2*o;S++)S!==o&&d.push(a-S*3.5,.06,p,a-S*3.5,.06,p+4);i.seg(d,.22),i.seg([a-l+.12,.06,c,a-l+.12,.06,h,a-l-.12,.06,c,a-l-.12,.06,h],.55);for(let p of r){let S=t+p;i.seg([a+3,.06,S-l,-1600,.06,S-l,a+3,.06,S+l,-1600,.06,S+l],.4);let x=[];for(let M=a-2*l-12;M>-1600;M-=10)x.push(M,.06,S,M-5,.06,S);i.seg(x,.2);let _=[];for(let M=-l+.6;M<l;M+=1.1)_.push(a-2*l-1,.06,S+M,a-2*l-5,.06,S+M);i.seg(_,.4)}let f=[];for(let p=c+6;p<h;p+=32)for(let[S,x]of[[a+1.5,-1],[a-2*l-1.5,1]])f.push(S,0,p,S,8,p,S,8,p,S+x*2.2,8.3,p);i.seg(f,.55);for(let p=0;p<Math.round(s/28);p++){let S=Math.floor(K(e+p*3.7)*2*o),x=c+K(e+p*5.3)*s;if(r.some(M=>Math.abs(x-t-M)<l+3))continue;let _=a-(S+.5)*3.5;L0(i,_,x,0,K(e+p)>.5?E.n4:E.n2)}}function A0(i,t,e,n,[s,r],[o,a]){for(let l=0;l<n;l++){let[c,h]=ye(t,s+K(e+l*3.1)*(r-s),o+K(e+l*4.7)*(a-o)),u=9+K(e+l)*5,d=5+K(e+l*2.3)*3,f=Math.round(K(e+l*6.1))*Math.PI/2,p=ne(c,h,u,u*.75,f);oe(i,p,0,d,E.n3,{floor:0,op:.55}),nn(i,[p.map(([S,x])=>[S,d,x]),p.map(([S,x])=>[c+(S-c)*.15,d+u*.3,h+(x-h)*.15])],E.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}function yo(i,t,e,n,[s,r],[o,a],[l,c]){for(let h=0;h<n;h++){let u=s+K(e+h*3.1)*(r-s),d=o+K(e+h*5.7)*(a-o),f=l+Math.pow(K(e+h*7.3),1.6)*(c-l),[p,S]=ye(t,u,d),x=24+K(e+h)*22,_=Math.floor(K(e+h*9.1)*6),M=K(e+h*2)*.5,y=[E.n3,E.n2,E.n4][h%3],T={floor:4,floorOp:.09,mull:4,mullOp:.07,op:.6};if(_===0)oe(i,$n(p,S,x,x*.8,5,M),0,f,y,T);else if(_===1)oe(i,ne(p,S,x*1.3,x,M),0,f*.45,y,T),oe(i,ne(p,S,x,x*.75,M),f*.45,f*.8,y,T),oe(i,ne(p,S,x*.6,x*.5,M),f*.8,f,y,T);else if(_===2){zn(i,p,S,[[x*.5,0],[x*.5,f],[x*.36,f+5]],y,{op:.55,n:28,ringOps:[.6,.6,.6]});let P=[];for(let D=4;D<f;D+=4)P.push(kl(p,S,x*.5+.05,D,28));P.forEach(D=>i.poly(D,.08,!0))}else if(_===3)oe(i,ne(p,S,x*1.8,x*1.4,M),0,14,E.n4,{...T,floor:4.6,floorOp:.2}),oe(i,ne(p,S,x,x*.45,M),14,f,y,T);else if(_===4){let P=ne(p,S,x,x*.7,M);oe(i,P,0,f,y,{...T,roof:!1}),nn(i,[P.map(([D,w])=>[D,f,w]),P.map(([D,w],R)=>[D,f+(R<2?18:2),w])],E.n4,{op:.6,verts:[0,1,2,3],vop:.7})}else{oe(i,ne(p,S,x*1.6,x*.8,M),0,10,E.n4,T);for(let P of[-1,1]){let[D,w]=[p+P*x*.45*Math.cos(M),S-P*x*.45*Math.sin(M)];oe(i,ne(D,w,x*.5,x*.5,M),10,f*(P>0?1:.86),y,T)}}}}function A_(i,t,e){{let[n,s]=ye(t,640,48);oe(i,ne(n,s,46,46,.2),0,260,E.n2,{floor:4.4,mull:3,op:.7});let r=[];for(let o=0;o<4;o++)r.push(ne(n,s,46-o*9,46-o*9,.2).map(([a,l])=>[a,260+o*8,l]));nn(i,r,E.n3,{op:.6,verts:[0,1,2,3],vop:.7}),e("SCOTIA PLAZA \xB7 275 M",n,275,s,{lift:.04})}{let[n,s]=ye(t,760,56);oe(i,ne(n,s,50,50,.2),0,298,E.n4,{floor:4,floorOp:.12,mull:2.4,op:.7}),e("FIRST CANADIAN PLACE \xB7 298 M",n,298,s,{lift:.04})}{let[n,s]=ye(t,380,36),r=(o,a,l,c)=>[0,1,2].map(h=>[o+Math.cos(c+h*2.094)*l,a+Math.sin(c+h*2.094)*l]);oe(i,r(n,s,34,.3),0,180,E.royal,{floor:4.5,floorOp:.2,mull:3,op:.55}),oe(i,r(n+40,s+30,26,2.4),0,112,E.royal,{floor:4.5,floorOp:.2,mull:3,op:.55}),e("ROYAL BANK PLAZA",n,180,s,{lift:.06})}{let[n,s]=ye(t,640,-18);for(let[r,o]of[[0,240],[80,200]]){let a=ne(n,s+r,40,30,.1);oe(i,a,0,o,E.n3,{floor:4,mull:2.6,op:.65,roof:!1}),nn(i,[a.map(([l,c])=>[l,o,c]),a.map(([l,c],h)=>[l,o+(h===0||h===3?14:0),c])],E.n4,{op:.7,verts:[0,1,2,3],vop:.7})}e("CIBC SQUARE",n,254,s,{lift:.05})}}function Uh(i,t,e,n){let s=[],r=[],o=[[],[],[]];for(let a of[-1,1])for(let l=t;l>e;){let c=140+K(n+l*.01)*160,h=a*(30+K(n+l)*30);for(let u=0;u<6;u++){let d=110+K(n+l*.3+u)*180,f=h,p=h+a*d,S=l,x=l-c,_=K(n+u*7+l)>.5;if(o[Math.floor(K(n+u*2.9+l*.17)*3)].push(f,.02,S,p,.02,S,p,.02,x,f,.02,S,p,.02,x,f,.02,x),r.push(f,.06,S,p,.06,S,p,.06,S,p,.06,x,p,.06,x,f,.06,x,f,.06,x,f,.06,S),_)for(let M=S-6;M>x;M-=9)s.push(f,.05,M,p,.05,M);else for(let M=9;M<d;M+=9)s.push(f+a*M,.05,S,f+a*M,.05,x);if(K(n+u*3.3+l*.7)>.8){let M=(f+p)/2,y=(S+x)/2,T=ne(M,y,14,24);oe(i,T,0,7,E.n3,{floor:0,op:.6}),nn(i,[T.map(([P,D])=>[P,7,D]),ne(M,y,.6,24).map(([P,D])=>[P,12,D])],E.n2,{op:.5,verts:[0,1,2,3],vop:.6}),zn(i,M+13,y,[[3.2,0],[3.2,16],[2.6,18.4],[.3,19.6]],E.n4,{op:.5,n:16,ringOps:[.6,.4,.5,0]})}if(h=p+a*8,Math.abs(h)>1100)break}l-=c+8}i.seg(s,.17),i.seg(r,.34),o.forEach((a,l)=>{a.length&&i.fill(I0(a),de([.06,.12,.18][l]))})}function Dh(i,t,e,n,s,r=0){let o=t*.37+e*.11;if(r===0){let a=new qn(s,n*.86,8,1,!0);a.translate(t,n*.14+n*.43,e),i.fill(a,E.n2);let l=[t,0,e,t,n,e];for(let c=n*.16;c<n*.97;c+=.55+n*.035){let h=1-(c-n*.14)/(n*.86),u=s*h*(.85+K(o+c)*.3);for(let d=0;d<6;d++){let f=d*1.047+c;l.push(t,c,e,t+Math.cos(f)*u*1.02,c-u*.35,e+Math.sin(f)*u*1.02)}}i.seg(l,.3)}else{i.seg([t,0,e,t,n*.45,e,t,n*.45,e,t-s*.4,n*.7,e,t,n*.45,e,t+s*.35,n*.68,e+s*.2],.4);for(let a=0;a<5;a++){let l=a*1.3+o,c=a===0?0:s*.45,h=s*(a===0?.75:.5+K(o+a)*.2),u=new er(h,1);u.scale(1,.85,1),u.translate(t+Math.cos(l)*c,n*(.68+(a===0?.06:K(o+a*3)*.14)),e+Math.sin(l)*c),i.fill(u,a%2?E.n3:E.n4)}}}function R_(i,t,e,n){let s=t-e,r=a=>t-a*s,o=(a,l)=>[r(a),r(l)];Uh(i,...o(.12,.36),n),Uh(i,...o(.66,.84),n+5);for(let a=0;a<70;a++){let l=K(n+a*2.3),c=r(l<.5?.14+l*.4:.66+(l-.5)*.34),h=K(n+a*5.1)>.5?1:-1,u=h*(40+K(n+a*7.7)*160),d=new we(.8,.8,1.4,14);d.rotateZ(Math.PI/2),d.translate(u,.8,c),i.solid(d,E.n4,.55,40)}{let l=[];for(let c=r(.1);c>r(.4);c-=140){let h=[[-4,-4],[4,-4],[4,4],[-4,4]];for(let[u,d]of h)i.seg([85+u,0,c+d,85+u*.15,34,c+d*.15],.45);for(let u of[12,22])i.poly(h.map(([d,f])=>{let p=1-u/40;return[85+d*p,u,c+f*p]}),.3,!0);i.seg([74,26,c,96,26,c,77,31,c,93,31,c,85,34,c,85,38,c],.5);for(let[u,d]of[[-11,26],[11,26],[-8,31],[8,31]])for(let f=0;f<10;f++){let p=f/10,S=(f+1)/10;l.push(85+u,d-3*Math.sin(p*Math.PI),c-p*140,85+u,d-3*Math.sin(S*Math.PI),c-S*140)}}i.seg(l,.22)}for(let[a,l]of[[.12,.36],[.66,.84]]){for(let c=r(a)-120,h=0;c>r(l);c-=230+K(n+c*.03)*160,h++){let u=h%2?-1:1,d=u*(34+K(n+h)*30),f=u*(260+K(n+h*2.2)*300);for(let p=d;Math.abs(p)<Math.abs(f);p+=u*(9+K(n+p*.7)*8)){let S=9+K(n+p+c)*7;Dh(i,p,c+(K(p)-.5)*4,S,S*.34,K(n+p*1.3)>.85?0:1)}}for(let c=0;c<5;c++){let h=r(a+(c+.5)/5*(l-a)),u=(c%2?-1:1)*(200+K(n+c*4.4)*320);for(let d=0;d<26;d++){let f=11+K(n+c*50+d)*8;Dh(i,u+(K(n+d*3.1+c)-.5)*90,h+(K(n+d*5.3+c)-.5)*120,f,f*.36,K(n+d*7+c)>.8?0:1)}}}for(let[a,l,c]of[[.38,.47,150],[.85,.93,120]])for(let h=0;h<c;h++){let u=h%2?1:-1,d=u*(24+Math.pow(K(n+h*3.7),1.8)*230),f=r(a+K(n+h*1.9)*(l-a)),p=10+K(n+h)*9;Dh(i,d,f,p,p*(K(n+h*9.3)>.45?.36:.19),K(n+h*9.3)>.45?1:0)}{let a=r(.52),l=46,c=[],h=[],u=y=>a+Math.sin(y*.004)*60+Math.sin(y*.011)*18;for(let y=-1600;y<1600;y+=20){let T=u(y),P=u(y+20);h.push(y,.04,T-l/2,y+20,.04,P-l/2,y+20,.04,P+l/2,y,.04,T-l/2,y+20,.04,P+l/2,y,.04,T+l/2),c.push(y,.06,T-l/2,y+20,.06,P-l/2,y,.06,T+l/2,y+20,.06,P+l/2)}let d=new se;d.setAttribute("position",new Qt(h,3)),i.fill(d,de(.45)),i.seg(c,.6);let f=[];for(let y=0;y<120;y++){let T=-1200+K(n+y*4.4)*2400,P=u(T)+(K(n+y*8.8)-.5)*l*.8;f.push(T,.05,P,T+6+K(y)*10,.05,P)}i.seg(f,.3);let p=a+60,S=a-60,x=6.5,_=12,M=(p-S)/_;for(let y of[-2.6,2.6]){i.seg([y,.3,p,y,.3,S,y,x,p-M,y,x,S+M],.85);let T=[];for(let P=0;P<_;P++){let D=p-P*M,w=D-M,R=L=>L===0||L===_?.3:x;T.push(y,.3,D,y,R(P),D),T.push(y,P<_/2?.3:R(P),D,y,P<_/2?R(P+1):.3,w)}i.seg(T,.6),i.box(.3,.9,p-S,y,-.15,a,E.n4,.7)}for(let y=1;y<_;y++)i.seg([-2.6,x,p-y*M,2.6,x,p-y*M],.4);for(let y of[a+18,a-18])i.box(3,7,4,0,-3.6,y,E.n3,.6)}{let a=r(.58),l=r(.64);for(let h=0;h<60;h++){let u=K(n+h*6.6)>.35?-1:1,d=u*(30+K(n+h*2.2)*260),f=a+(l-a)*K(n+h*4.4),p=8+K(h)*6,S=4.5+K(h*3)*3.5,x=Math.round(K(h*5))*Math.PI/2,_=ne(d,f,p,p*.75,x);oe(i,_,0,S,E.n3,{floor:0,op:.55}),nn(i,[_.map(([M,y])=>[M,S,y]),_.map(([M,y])=>[d+(M-d)*.12,S+p*.32,f+(y-f)*.12])],E.n2,{op:.4,verts:[0,1,2,3],vop:.5})}let c=(a+l)/2;i.seg([-24,.06,a,-24,.06,l,-36,.06,a,-36,.06,l],.4);{let u=c+20;oe(i,ne(-70,u,14,26),0,11,E.n4,{floor:0,op:.7}),nn(i,[ne(-70,u,14,26).map(([d,f])=>[d,11,f]),ne(-70,u,.6,26).map(([d,f])=>[d,18,f])],E.n3,{op:.6,verts:[0,1,2,3],vop:.6}),oe(i,ne(-70,u-16,7,7),0,20,E.n4,{floor:0,op:.7}),nn(i,[ne(-70,u-16,7,7).map(([d,f])=>[d,20,f]),ne(-70,u-16,.3,.3).map(([d,f])=>[d,36,f])],E.n3,{op:.7,verts:[0,1,2,3],vop:.8})}{let u=c-30;for(let d=0;d<4;d++)zn(i,26,u-d*9,[[4.2,0],[4.2,30],[3.6,32]],E.n4,{op:.55,n:18,ringOps:[.6,.5,.5]});oe(i,ne(36,u-13,8,40),0,40,E.n3,{floor:0,op:.7})}{let u=c-60;for(let d=0;d<4;d++){let f=d/4*Math.PI*2+.6;i.seg([-150+Math.cos(f)*5,0,u+Math.sin(f)*5,-150+Math.cos(f)*3,24,u+Math.sin(f)*3],.5)}zn(i,-150,u,[[3,24],[7,26],[7,31],[.4,34]],E.n4,{op:.6,n:24})}}for(let a=0;a<9;a++){let l=-330-K(n+a*3.1)*260,c=r(.64+a*.024),h=70+K(n+a)*14,u=K(n+a*7.7)*2.1;zn(i,l,c,[[2.2,0],[1.2,h]],E.n3,{op:.5,n:10,ringOps:[.5,.5]}),i.box(3.2,3,9,l,h+1.2,c+1.5,E.n4,.7);let d=[];for(let f=0;f<3;f++){let p=u+f*2.094;d.push(l+.2,h+1.2,c-3.2,l+.2+0,h+1.2+Math.sin(p)*40,c-3.2+Math.cos(p)*40)}i.seg(d,.8),i.solid(new en(1.1,10,8).translate(l,h+1.2,c-3.4),E.n4,.6)}{let a=r(.495),l=22,c=8.5,h=900;i.box(h,1.2,l,0,c,a,E.n3,.85),i.box(h,1.1,.4,0,c+1.15,a+l/2-.2,E.n4,.7),i.box(h,1.1,.4,0,c+1.15,a-l/2+.2,E.n4,.7);for(let d of[-8,8,-60,60,-120,120,-190,190])for(let f of[-6,6])i.box(1.4,c,1.4,d,c/2,a+f,E.n4,.75);let u=[];for(let d=-h/2;d<h/2;d+=9)for(let f of[-3.5,0,3.5])u.push(d,c+.62,a+f,d+4,c+.62,a+f);i.seg(u,.35);for(let d=0;d<26;d++){let f=-h/2+20+K(n+d*9.1)*(h-40),p=[-7,-3.5,3.5,7][d%4],S=d%5===0,x=S?14:4.4;i.box(x,S?3.6:.75,S?2.5:1.8,f,c+.6+(S?1.8:.38),a+p,E.n4,.75),S||i.box(2.2,.5,1.5,f-.2,c+1.25,a+p,E.n3,.6)}i.seg([-40,c+.6,a-11,-40,c+7,a-11,-40,c+7,a-11,-40,c+7,a+11,-40,c+.6,a+11,-40,c+7,a+11],.7),i.box(.3,2.4,9,-40,c+5.6,a+4,E.royal,.8)}for(let[a,l]of[[.12,.36],[.66,.84]])for(let c of[-1,1]){let h=[],u=[],d=c*15,f=r(a),p=r(l);for(let S=f;S>p;S-=6)h.push(d,0,S,d,1.3,S);u.push(d,1.15,f,d,1.15,p,d,.65,f,d,.65,p),i.seg(h,.45),i.seg(u,.4)}{let l=r(.75),c=[];for(let d=0;d<=48;d++){let f=d/48*Math.PI*2,p=1+.18*Math.sin(f*3+1)+.1*Math.sin(f*7);c.push([420+Math.cos(f)*260*p,.04,l+Math.sin(f)*120*p])}let h=[];for(let d=0;d<48;d++)h.push(420,.03,l,...c[d],...c[d+1]);let u=new se;u.setAttribute("position",new Qt(h,3)),i.fill(u,de(.45)),i.poly(c,.55),i.box(3,.4,30,220,.3,l,E.n4,.6)}}function C_(i,t,e,n){let s=t-140,r=e+130;for(let o of[-1,1])for(let a=s;a>r;){let l=22+K(n+a*.13+o)*34,c=16+K(n+a*.7)*16,h=3.4*Math.floor(6+K(n+a*.31+o*3)*7),u=o*((o<0?128:52)+c/2+K(n+a*.53)*(o<0?40:14)),d=a-l/2;oe(i,ne(u,d,c,l),0,h,K(n+a)>.5?E.n3:E.n2,{floor:3.4,floorOp:.16,mull:2.6,mullOp:.12,op:.7}),i.box(c+.6,.8,l+.6,u,h+.4,d,E.n4,.5),a-=l+4+K(n+a*.9)*10}for(let o=t-450;o>e+450;){let a=18+K(n+o*.41)*40,l=12+K(n+o*.23)*14,c=4.5+K(n+o*.67)*5;if(K(n+o*.19)>.35){let h=-(34+l/2+K(n+o*.83)*20),u=o-a/2;oe(i,ne(h,u,l,a),0,c,E.n2,{floor:0,mull:6,mullOp:.1,op:.6}),i.seg([h-l/2,c,u,h+l/2,c+1.6,u,h+l/2,c+1.6,u,h+l/2,c,u],.35)}o-=a+14+K(n+o*.37)*40}{let o=[];for(let a=t-450;a>e+450;a-=6)o.push(-14,1.6,a,-14,1.6,a-6,-14,0,a,-14,1.6,a);i.seg(o,.25)}for(let o=0;o<90;o++){let a=o%3===0?1:-1,l=s-K(n+o*4.1)*(s-r),c=a*(120+Math.pow(K(n+o*2.7),.8)*560),h=3.1*Math.floor(40+K(n+o*6.3)*26),u=22+K(n+o*1.7)*10,d=u*(.8+K(o)*.4),f=(K(n+o*8.3)-.5)*.3;oe(i,ne(c,l,u*2.2,d*2,f),0,15,E.n4,{floor:5,floorOp:.2,mull:4,mullOp:.14,op:.65});let p=o%4,S=p===1?$n(c,l,u,d,5,f):ne(c,l,u,d,f);if(oe(i,S,15,h,[E.n3,E.n2,E.n4][o%3],{floor:3.1,floorOp:.11,mull:p===2?1.6:3.2,mullOp:.09,op:.62}),p===3){let x=ne(c,l,u*.7,d*.7,f);oe(i,x,h,h+14,E.n2,{floor:0,op:.55})}}{let a=(t+e)/2-900,l=d=>{let f=new we(2.2,9,330,3,1,!1,d);return f.translate(-1350,165,a),f},c=new we(4.2,7.5,440,12,1);c.translate(-1350,220,a),i.solid(c,E.n3,.75,40);for(let d=0;d<3;d++){let f=new we(1.5,6,300,6,1);f.translate(-1350+Math.cos(d*2.094)*9,150,a+Math.sin(d*2.094)*9),i.solid(f,E.n3,.7,40)}let h=(d,f,p,S)=>{let x=new we(d,f,p,24,1);x.translate(-1350,S,a),i.solid(x,E.n4,.8,30)};h(18,13,6,336),h(21,18,8,343),h(17,21,6,350),h(12,17,5,355.5),h(7,9,6,447);let u=new we(.8,3.2,110,8,1);u.translate(-1350,498,a),i.solid(u,E.n4,.75,40)}{let c=t+400,h=e-400,u=c-h,d=(c+h)/2;i.box(26,1.4,u,-95,10.5,d,E.n3,.85);for(let S of[-26/2+.25,26/2-.25])i.box(.5,1.1,u,-95+S,10.5+1.25,d,E.n4,.7);for(let S=c;S>h;S-=32){for(let x of[-7,7])i.box(1.8,10.5-.7,1.8,-95+x,(10.5-.7)/2,S,E.n4,.7);i.box(22,1.2,2.2,-95,10.5-1.1,S,E.n4,.6)}let f=[];for(let S=c;S>h;S-=9)for(let x of[-8.4,-4.2,4.2,8.4])f.push(-95+x,10.5+.72,S,-95+x,10.5+.72,S-4);i.seg(f,.3),i.seg([-95-.3,10.5+.72,c,-95-.3,10.5+.72,h,-95+.3,10.5+.72,c,-95+.3,10.5+.72,h],.6);let p=[];for(let S=c;S>h;S-=40)p.push(-95,10.5+.7,S,-95,10.5+12,S,-98,10.5+12,S,-92,10.5+12,S);i.seg(p,.45);for(let S=0;S<140;S++){let x=c-K(n+S*3.9)*u,_=[-10.5,-6.3,-2.1,2.1,6.3,10.5][S%6],M=S%7===0,y=M?15:4.5;i.box(1.9,M?3.6:1.4,y,-95+_,10.5+.7+(M?1.8:.7),x,M?E.n2:E.n4,.55)}}{let a=t+1600,l=e-2200,c=[-1700,.03,a,-7e3,.03,a,-7e3,.03,l,-1700,.03,a,-7e3,.03,l,-1700,.03,l],h=new se;h.setAttribute("position",new Qt(c,3)),i.fill(h,de(.34));let u=[],d=-1700,f=a;for(let x=a;x>l;x-=60){let _=-1700+Math.sin(x*.004)*40+Math.sin(x*.017)*12;u.push(d,.05,f,_,.05,x),d=_,f=x}i.seg(u,.7);let p=[];for(let x=0;x<700;x++){let _=Math.pow(K(n+x*1.3),1.4),M=-1740-_*4200,y=a-K(n+x*7.7)*(a-l),T=8+_*70;p.push(M,.05,y,M,.05,y-T)}i.seg(p,.14);let S=[];for(let x=t-200;x>t-1500;x-=30)S.push(-1960,.6,x,-1960,.6,x-30);i.seg(S,.6);for(let x=0;x<6;x++)i.box(60,1.2,4,-1730,.6,t-300-x*40,E.n4,.6);for(let x=0;x<16;x++){let _=-2e3-K(n+x*5.5)*1600,M=t-K(n+x*9.2)*(t-e+600),y=10+K(x)*6;i.seg([_,.3,M,_,y,M],.6),i.poly([[_,y,M],[_,1.4,M],[_,1.4,M+y*.5]],.6,!0),i.box(1.6,.6,y*.55,_,.4,M+y*.2,E.n4,.6)}}}function R0(i,t,e){let r=[];for(let u=0;u<=24;u++){let d=u/24*Math.PI;r.push([Math.cos(d)*4.6,2.2+Math.sin(d)*4.6,t])}let o=new Ve;o.moveTo(-60,0),o.lineTo(-4.6,0),r.forEach(([u,d])=>o.lineTo(u,d)),o.lineTo(4.6,0),o.lineTo(60,0),o.lineTo(60,30),o.lineTo(-60,30),o.lineTo(-60,0);let a=new Ve;a.moveTo(-60,0),a.lineTo(-4.6,0),a.lineTo(-4.6,2.2);for(let u=24;u>=0;u--){let d=u/24*Math.PI;a.lineTo(Math.cos(d)*4.6,2.2+Math.sin(d)*4.6)}a.lineTo(4.6,0),a.lineTo(60,0),a.lineTo(60,26),a.lineTo(-60,26),a.lineTo(-60,0);let l=new ii(a,20);l.translate(0,0,t),i.fill(l,E.n3),i.poly([[-4.6,0,t],[-4.6,2.2,t],...r.slice().reverse(),[4.6,2.2,t],[4.6,0,t]].map(u=>[u[0],u[1],t+e*.05]),.9);for(let u=0;u<=12;u++){let d=u/12*Math.PI;i.seg([Math.cos(d)*4.6,2.2+Math.sin(d)*4.6,t+e*.05,Math.cos(d)*(4.6+1.1),2.2+Math.sin(d)*(4.6+1.1),t+e*.05],.5)}i.box(15,1.2,1.4,0,2.2+4.6+2,t+e*.4,E.n4,.8);let c=new we(4.6,4.6,40,24,1,!0,-Math.PI/2,Math.PI);c.rotateX(Math.PI/2),c.rotateZ(Math.PI/2),c.rotateZ(Math.PI),c.translate(0,2.2,t-e*20),i.fill(c,E.black);let h=new jt(2*4.6,2*4.6+2.2);h.translate(0,(2*4.6+2.2)/2-.5,t-e*40),i.fill(h,E.black),Mo(i,0,t-e*90,110,34,t*.01,{rings:9,color:E.n2,op:.3})}function C0(i,t,e,n,s){let r=(d,f)=>{let p=1.69*f,S=1.85*(.4+.6*f),x=1+S,_=[];for(let M=0;M<14;M++){let y=M/14*Math.PI*2,T=Math.cos(y),P=Math.sin(y);_.push([t+p*Math.sign(T)*Math.pow(Math.abs(T),.5),Math.max(1.05,x+S*Math.sign(P)*Math.pow(Math.abs(P),.5)),d])}return _},o=[],a=[];for(let d=0;d<=8;d++){let f=d/8;o.push(e+s*15*f),a.push(.08+.92*Math.sin(f*Math.PI/2))}o.push(e+s*(n-15)),a.push(1);for(let d=1;d<=8;d++){let f=1-d/8;o.push(e+s*(n-15*f)),a.push(.08+.92*Math.sin(f*Math.PI/2))}let c=o.map((d,f)=>r(d,a[f]));nn(i,c,E.n4,{op:0,ringOps:c.map((d,f)=>f===0||f===c.length-1?.6:f%4===0?.25:0),verts:[0,3,7,11],vop:.6});let h=e+s*15,u=e+s*(n-15);for(let d of[-1,1]){i.seg([t+d*1.7,2.75,h,t+d*1.7,2.75,u,t+d*1.7,2.25,h,t+d*1.7,2.25,u],.5),i.box(.04,.16,Math.abs(u-h),t+d*1.71,1.75,(h+u)/2,E.royal,0);for(let f=0;f<n-2*15;f+=26){let p=h+s*f;i.seg([t+d*1.71,1.2,p,t+d*1.71,3.3,p],.45)}}}function hr(i,t,e,[n,s],[r,o],a){for(let l=0;l<e;l++){let[c,h]=ye(t,n+K(a+l*1.7)*(s-n),r+K(a+l*4.9)*(o-r)),u=7+K(a+l)*6,d=2.6+K(a+l*3)*1.6;zn(i,c,h,[[.2,0],[.2,u*.35],[d,u*.45],[d*.9,u*.75],[.2,u]],E.n3,{op:.22,n:10,ringOps:[0,0,.5,.25,0]})}}function P0(i,t,e,n,s,r=null,o=!0){let a=t*(1.85+s/2),l=t*1.85,c=t*(1.85+s);if(!r)i.box(s,1.15,n,a,.575,e,E.n3,.75);else{let y=new Ve([[l,e-n/2],[c,e-n/2],[c,e+n/2],[l,e+n/2]].map(([P,D])=>new Ct(P,-D)));y.holes.push(new xi([[r.x0,r.z0],[r.x0,r.z1],[r.x1,r.z1],[r.x1,r.z0]].map(([P,D])=>new Ct(P,-D))));let T=new wn(y,{depth:1.15,bevelEnabled:!1});T.rotateX(-Math.PI/2),i.solid(T,E.n3,.75,30)}let h=[];for(let y=e-n/2;y<=e+n/2;y+=2.4)r&&y>r.z0-.01&&y<r.z1+.01?h.push(l,1.152,y,Math.min(l,c)===l?r.x0:r.x1,1.152,y,r.x1,1.152,y,c,1.152,y):h.push(l,1.152,y,c,1.152,y);if(i.seg(h,.12),i.box(.32,.02,n,t*2.35,1.16,e,E.royal,0),i.seg([t*2.19,1.172,e-n/2,t*2.19,1.172,e+n/2,t*2.51,1.172,e-n/2,t*2.51,1.172,e+n/2],.7),!o)return;let u=a,d=s/2+.5,f=5,p=5.9,S=e-n/2+6,x=e+n/2-6,_=x-S,M=(S+x)/2;for(let y=S+6;y<=x-5.9;y+=12){i.box(.34,f-1.15,.34,u,(f+1.15)/2,y,E.n4,.75),i.box(.6,.16,.6,u,1.23,y,E.n3,.6);for(let T of[-1,1])i.seg([u,f-1.1,y,u+T*d*.6,f+(p-f)*.6-.05,y,u,f-1.1,y,u+T*.18,f-.1,y],.6)}i.box(.6,.4,_,u,f-.1,M,E.n3,.8);for(let y of[-1,1]){let T=u+y*d,P=new se;P.setAttribute("position",new Qt([u,f+.1,S,T,p,S,T,p,x,u,f+.1,S,T,p,x,u,f+.1,x],3)),i.fill(P,E.n2),i.seg([T,p,S,T,p,x,T,p-.35,S,T,p-.35,x],.85),i.box(.1,.35,_,T,p-.17,M,E.n4,.6);let D=[];for(let L=S;L<=x;L+=3)D.push(u,f+.1,L,T,p,L);i.seg(D,.22);let w=u+y*d*.55,R=new ze(.16,.04,_-4);R.translate(w,f+(p-f)*.55-.03,M),i.fill(R,E.r2)}}var D0=[[-26,6],[-23.2,7],[0,7],[2.8,8],[26,8],[28.8,9]],Hl=null;function P_(){return Hl||(Hl=Te(1024,512,(i,t,e)=>{i.clearRect(0,0,t,e),[6,7,8,9].forEach((o,a)=>{let l=a*256;i.fillStyle=ot(E.royal),i.beginPath(),i.roundRect(l+24,24,208,208,28),i.fill(),i.strokeStyle=ot(E.white,.9),i.lineWidth=6,i.beginPath(),i.roundRect(l+40,40,176,176,18),i.stroke(),i.fillStyle=ot(E.white),i.font=`600 120px ${De}`,i.textAlign="center",i.textBaseline="middle",i.fillText(String(o),l+128,122),i.font=`500 26px ${ue}`,i.fillText("CAR",l+128,196)}),i.fillStyle=ot(E.white),i.beginPath(),i.arc(128,384,118,0,Math.PI*2),i.fill(),i.strokeStyle=ot(E.black),i.lineWidth=8,i.beginPath(),i.arc(128,384,110,0,Math.PI*2),i.stroke();for(let o=0;o<60;o++){let a=o/60*Math.PI*2,l=o%5?98:84;i.lineWidth=o%5?3:8,i.beginPath(),i.moveTo(128+Math.sin(a)*l,384-Math.cos(a)*l),i.lineTo(128+Math.sin(a)*104,384-Math.cos(a)*104),i.stroke()}let n=(o,a,l,c)=>{i.strokeStyle=c,i.lineWidth=l,i.lineCap="round",i.beginPath(),i.moveTo(128-Math.sin(o)*14,384+Math.cos(o)*14),i.lineTo(128+Math.sin(o)*a,384-Math.cos(o)*a),i.stroke()};n((10+9/60)/12*Math.PI*2,58,10,ot(E.black)),n(9/60*Math.PI*2,88,7,ot(E.black)),n(32/60*Math.PI*2,92,3,ot(E.royal));let s=256,r=256;i.fillStyle=ot(E.black),i.fillRect(s,r,768,256),i.strokeStyle=ot(E.white,.6),i.lineWidth=4,i.strokeRect(s+8,r+8,752,240),i.fillStyle=ot(E.royal),i.fillRect(s+8,r+8,752,58),i.fillStyle=ot(E.white),i.textBaseline="middle",i.textAlign="left",i.font=`600 34px ${De}`,i.fillText("Bullet Train",s+30,r+38),i.textAlign="right",i.font=`500 26px ${ue}`,i.fillText("TRACK 7",s+740,r+38),i.textAlign="left",i.font=`500 30px ${ue}`,i.fillStyle=ot(E.white,.75),i.fillText("CARS",s+30,r+116),i.fillStyle=ot(E.white),i.font=`600 64px ${De}`,i.fillText("6  \xB7  7  \xB7  8  \xB7  9",s+150,r+118),i.font=`500 26px ${ue}`,i.fillStyle=ot(E.white,.75),i.fillText("ALL SEATS RESERVED  \xB7  STAND BEHIND THE GATES",s+30,r+196)}),Hl)}function I_(i){let t=[],e=[];for(let[s,r,o,a,l,c,h,u,d,f]of i){let p;f==="up"?p=[[s+a/2,r,o+l/2],[s+a/2,r,o-l/2],[s-a/2,r,o-l/2],[s-a/2,r,o+l/2]]:f==="+x"?p=[[s,r-l/2,o+a/2],[s,r-l/2,o-a/2],[s,r+l/2,o-a/2],[s,r+l/2,o+a/2]]:p=[[s,r-l/2,o-a/2],[s,r-l/2,o+a/2],[s,r+l/2,o+a/2],[s,r+l/2,o-a/2]];let S=[[c,h],[u,h],[u,d],[c,d]];for(let x of[0,1,2,0,2,3])t.push(...p[x]),e.push(...S[x])}let n=new se;return n.setAttribute("position",new Qt(t,3)),n.setAttribute("uv",new Qt(e,2)),n.computeBoundingSphere(),new Vt(n,new re({map:P_(),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function Fh(i,t,e,n){let s=t-n*.1;i.box(.5,.06,2.4,s,1.6,e,E.n4,.75),i.box(.06,.45,2.4,s-n*.25,1.9,e,E.n4,.7);for(let r of[-1,1])i.box(.42,.45,.06,s,1.37,e+r*1,E.n3,.7)}function Gl(i,t,e,n){i.box(.75,1.85,1,t,1.15+.925,e,E.n3,.8);let s=t+n*.376;i.seg([s,1.5,e-.42,s,2.85,e-.42,s,2.85,e-.42,s,2.85,e+.2,s,2.85,e+.2,s,1.5,e+.2,s,1.5,e+.2,s,1.5,e-.42],.8);let r=[];for(let o=1.75;o<2.8;o+=.27)r.push(s,o,e-.42,s,o,e+.2);i.seg(r,.35),i.box(.02,.18,.18,s,2.2,e+.32,E.royal,.6),i.box(.02,.12,.5,s,1.3,e-.1,E.black,.6)}function Nh(i,t,e,n){let s=t*2.05,r=1.15,o=1.15+1.25,a=e-56,l=e+58,c=.82,h=D0.map(([M])=>e+M),u=[],d=a;for(let M of h)u.push([d,M-c-.32]),d=M+c+.32;u.push([d,l]);for(let[M,y]of u){if(y-M<.2)continue;i.box(.08,.14,y-M,s,r+.07,(M+y)/2,E.n4,.6),i.box(.12,.05,y-M,s,o,(M+y)/2,E.royal,.85);let T=[];for(let P=M;P<=y+.01;P+=1.6)T.push(s,r+.14,P,s,o,P);i.seg(T,.55),i.seg([s,r+.7,M,s,r+.7,y],.14)}for(let M of h)for(let y of[-1,1]){let T=M+y*(c+.16);i.box(.3,1.3,.32,s+t*.05,r+.65,T,E.n4,.85),i.box(.02,.06,.12,s-t*.1,o-.12,T,E.white,0)}let f=()=>new ee,p=f(),S=f();for(let M of h)for(let[y,T]of[[p,-1],[S,1]]){let P=M+T*c,D=M;y.seg([s,r+.15,P,s,o-.08,P,s,o-.08,P,s,o-.08,D,s,o-.08,D,s,r+.15,D,s,r+.15,D,s,r+.15,P],.75),y.seg([s,r+.6,P+T*-.1,s,r+1,P+T*-.35],.3)}if(!n){for(let M of[p,S])for(let[y,T]of M.lines)T.forEach(P=>i.seg(Array.from(P),y));return null}let x=p.build(),_=S.build();return{groups:[x,_],set(M){let y=c*M;x.position.z=-y,_.position.z=y}}}function L_(i,t,e,n,s){Nh(i,-1,n,!1);let r=e===0?Nh(i,1,n,!0):(Nh(i,1,n,!1),null);for(let[a,l]of D0){let c=(l-6)*.25,h=[c,.5,c+.25,1];t.push([2.95,1.162,n+a,.9,.9,...h,"up"]),t.push([-2.95,1.162,n+a,.9,.9,...h,"up"])}for(let a of[-1,1]){for(let c of[n+18,n-21])if(t.push([a*4.31,4.65,c,2.4,.8,.25,0,1,.5,a<0?"+x":"-x"]),i.box(.08,.86,2.48,a*4.36,4.65,c,E.black,.8),e)i.seg([a*4.36,5.08,c-.9,a*4.36,5.12,c-.9,a*4.36,5.08,c+.9,a*4.36,5.12,c+.9],.6);else for(let h of[-.9,.9])i.box(.08,3.07,.08,a*4.36,2.69,c+h,E.n4,.75);let l=n-7.5;t.push([a*4.31,4.5,l,.62,.62,0,0,.25,.5,a<0?"+x":"-x"]),e?i.seg([a*4.36,4.81,l,a*4.36,5.12,l],.6):i.box(.08,3.04,.08,a*4.36,2.67,l,E.n4,.75)}let o=-1;for(let a of[6.5,-11,26,-32])Fh(i,o*6.7,s+a,1);if(Gl(i,o*8.5,s+15,1),Gl(i,o*8.5,s+16.1,1),e===0){for(let h of[22,38,-14,-30])Fh(i,9.6,h,-1);Gl(i,11.3,-8,-1),Gl(i,11.3,-9.1,-1);let a=s+44,l=-6.6;i.box(3.6,2.7,9,l,1.15+1.35,a,E.n2,.8);let c=[];for(let h=a-4.5;h<=a+4.5;h+=1.5)c.push(l+1.81,1.2,h,l+1.81,3.8,h);i.seg(c,.55),i.box(3.8,.12,9.2,l,3.9,a,E.n4,.8)}else{let a=s+38,l=-5.4;i.box(2.8,2.6,8,l,1.15+1.3,a,E.n2,.8);let c=[];for(let h=a-4;h<=a+4;h+=1.6)c.push(l+1.41,1.2,h,l+1.41,3.75,h);i.seg(c,.55),i.box(3,.12,8.2,l,3.8,a,E.n4,.8)}return r}function N0(i){let t=new gn;t.background=new he(E.bg),t.fog=new ni(E.bg,320,3400),Bh(i);let e=i.length,n=vi(e-1)-1600,s=1200,r=i.map((m,g)=>vi(g)),o=(m,g)=>r.some(v=>Math.abs(m-v)<g),a=i.findIndex(m=>m.id==="work"),l=m=>a>0&&m<r[a-1]+1600&&m>r[a]-2400,c=Te(8,512,(m,g,v)=>{let C=m.createLinearGradient(0,0,0,v);C.addColorStop(0,ot(E.bg)),C.addColorStop(.34,ot(E.bg)),C.addColorStop(.47,ot(E.n3)),C.addColorStop(.5,ot(E.n4)),C.addColorStop(.52,ot(E.bg)),C.addColorStop(1,ot(E.bg)),m.fillStyle=C,m.fillRect(0,0,g,v)}),h=new Vt(new en(5e3,32,32),new re({map:c,side:Ke,fog:!1,depthWrite:!1}));h.renderOrder=-10,t.add(h);let u=new ae,d=new Vt(new jt(9e3,9e3),new re({color:E.navy,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}));d.rotation.x=-Math.PI/2,d.position.y=-.03,u.add(d);let f=m0(),p=new Ve([[-4500,-4500],[4500,-4500],[4500,4500],[-4500,4500]].map(([m,g])=>new Ct(m,g)));p.holes.push(new xi([[f.x0,-f.z0],[f.x0,-f.z1],[f.x1,-f.z1],[f.x1,-f.z0]].map(([m,g])=>new Ct(m,g))));let S=new Vt(new ii(p),d.material);S.rotation.x=-Math.PI/2,S.position.y=-.03,S.visible=!1,u.add(S);let x=!1;{let m=new ee,g=4e3,v=[],C=[];for(let A=-g;A<=g;A+=25)(A%100===0?C:v).push(A,0,-g,A,0,g,-g,0,A,g,0,A);m.seg(v,.07),m.seg(C,.16),u.add(m.build())}t.add(u);let _=new ee,M=s-n,y=(s+n)/2;_.box(3.6,.3,M,0,.15,y,E.n2,0),_.seg([-1.8,.3,s,-1.8,.3,n,1.8,.3,s,1.8,.3,n],.4),_.seg([-.72,.42,s,-.72,.42,n,.72,.42,s,.72,.42,n],.9);let T=[];for(let m=s;m>n;m-=.65)T.push(-1.25,.31,m,1.25,.31,m);_.seg(T,.22);let P=[],D=[];for(let m=s;m>n;m-=50)if(!o(m,125)){P.push(-3.6,0,m,-3.6,7.4,m,-3.6,6.5,m,.6,6.5,m,-3.6,7,m,.2,6.5,m);for(let g=0;g<50;g+=10)P.push(0,5.45,m-g,0,6.5-Math.sin(g/50*Math.PI)*.4,m-g)}_.seg(P,.55),_.seg([0,5.45,s,0,5.45,n],.5);for(let m=s;m>n;m-=4)o(m,125)||D.push(-6.2,0,m,-6.2,1.3,m,6.2,0,m,6.2,1.3,m);_.seg(D,.25);for(let m of[-6.2,6.2])for(let g of[.6,1.3])_.seg([m,g,s,m,g,n],.22);for(let m=0;m<70;m++){let g=260+K(m*3.3)*420,v=K(m*2.3)>.4?-1:1,C=s-K(m*5.1)*M,A=v*(g*1.4+80+K(m*7.7)*1500);o(C,900)&&Math.abs(A)<1500||l(C)&&A<0||Mo(_,A,C,g*1.5,12+K(m*9.1)*34,m*1.37,{rings:4+Math.floor(K(m)*3)})}for(let m=0;m<46;m++){let g=K(m*3.3)>.45?-1:1,v=s-K(m*7.9)*M,C=g*(70+K(m*5.1)*380);if(o(v,520)||l(v)||K(m*1.9)>.55)continue;let A=4+Math.floor(K(m*2.2)*9);for(let O=0;O<A;O++){let F=C+(K(m*9+O)-.5)*90,U=v+(K(m*11+O*3)-.5)*140;if(Math.abs(F)<14)continue;let N=9+K(O*4.7+m)*7,G=5+K(O*3.1+m)*5,V=K(O+m)*3,k=ne(F,U,N,N*.75,V);oe(_,k,0,G,E.n3,{floor:0,op:.55}),nn(_,[k.map(([$,Q])=>[$,G,Q]),k.map(([$,Q])=>[F+($-F)*.15,G+N*.3,U+(Q-U)*.15])],E.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}for(let m=1;m<e;m++){let g=vi(m-1),v=vi(m),C=i[m].id;C==="school"?R_(_,g-380,v+420,m*13.7):C==="work"?C_(_,g,v,m*13.7):C==="contact"?(R0(_,g-vo.out,-1),R0(_,v+vo.back,1)):g-v>2400&&Uh(_,g-600,v+600,m*13.7)}_.seg([-140,.05,s,-140,.05,n,-156,.05,s,-156,.05,n],.35);{let m=[];for(let g=s;g>n;g-=24)m.push(-148,.05,g,-148,.05,g-10);_.seg(m,.2)}for(let m=0;m<160;m++){let g=s-K(m*2.9+.3)*M;o(g,160)||L0(_,K(m*1.3)>.5?-144:-152,g,0,K(m*7.1)>.5?E.n4:E.n3)}t.add(_.build());let w=[],R=null;i.forEach((m,g)=>{let v=vi(g),C=new ae,A=new ee,O=g>0?i[g-1].name:"",F=g<e-1?i[g+1].name:"",U=v+S_;P0(A,-1,v-10,230,7.2,null,g!==0),P0(A,1,v-10,230,g===0?10:6,g===0?f:null,g!==0);let N=new re({map:E_(m.name,g===0?"Start of the line":m.kick.indexOf(m.when)>=0?m.kick:m.when+" \xB7 "+m.kick,O,F)});N.color.setScalar(.92);for(let lt of[U+7.5,U-42,U+36,U-80,U+74]){let nt=new Vt(new jt(2.1,.79),N);nt.rotation.y=Math.PI/2,nt.position.set(-4.27,3.2,lt),C.add(nt),A.box(.06,.87,2.18,-4.31,3.2,lt,E.n4,.8),A.seg([-4.31,1.15,lt-.9,-4.31,3.2-.44,lt-.9,-4.31,1.15,lt+.9,-4.31,3.2-.44,lt+.9],.8)}for(let lt of[U-1.95,U+36,U-42]){let q=new Vt(new jt(3.3,1.24),N);q.rotation.y=-Math.PI/2,q.position.set(4.27,3.15,lt),C.add(q),A.box(.06,1.34,3.42,4.31,3.15,lt,E.n4,.8),A.seg([4.31,1.15,lt-1.5,4.31,2.48,lt-1.5,4.31,1.15,lt+1.5,4.31,2.48,lt+1.5],.8)}let G=new re({map:T_(m.name,g===0?"Bullet Train \xB7 Track 7":"Stop "+g+" \xB7 "+m.when)});if(g!==0)for(let lt of[U-22,U+58]){let q=new Vt(new jt(9,1.12),G);q.rotation.y=Math.PI/2,q.position.set(-1.5,4.75,lt),C.add(q);let nt=new Vt(new jt(9,1.12),G);nt.rotation.y=-Math.PI/2,nt.position.set(1.5,4.75,lt+14),C.add(nt);for(let[bt,_t]of[[-1.53,lt],[1.53,lt+14]])A.box(.05,1.2,9.1,bt,4.75,_t,E.black,.7),A.seg([bt,5.31,_t-3.5,bt,5.85,_t-3.5,bt,5.31,_t+3.5,bt,5.85,_t+3.5],.6)}if(g===0){let it=et=>6.5+23*(.72*Math.sqrt(Math.max(0,1-et*et))+.28*(1-Math.abs(et))),xt=(et,Tt=0)=>[1+et*(34+Tt),6.5+(it(et)-6.5)*(23+Tt)/23],St=new re({color:E.r2,transparent:!0,opacity:.07,side:We,depthWrite:!1}),ft=[];for(let et=104;et>=-124-.01;et-=8.9)ft.push(et);for(let et of ft){let Tt=[],gt=[],Ot=[],vt=[];for(let X=0;X<=48;X++){let Xt=-1+2*X/48,[qt,Gt]=xt(Xt),[wt,xe]=xt(Xt,1.1);Tt.push([qt,Gt,et]),gt.push([wt,xe,et])}for(let X=0;X<48;X++){let Xt=X%2?Tt:gt,qt=X%2?gt:Tt;Ot.push(...Xt[X],...qt[X+1]),vt.push(...Tt[X],...gt[X],...gt[X+1],...Tt[X],...gt[X+1],...Tt[X+1])}A.poly(Tt,.75),A.poly(gt,.6),A.seg(Ot,.3);let Lt=new se;Lt.setAttribute("position",new Qt(vt,3)),A.fill(Lt,E.n4);for(let X of[-1,1]){let Xt=1+X*34.55;A.box(1.1,6.5,1.1,Xt,6.5/2,et,E.n3,.8),A.box(1.6,.5,1.6,Xt,6.5-.1,et,E.n4,.7),A.box(1.5,.4,1.5,Xt,.2,et,E.n4,.6)}}{let et=[],Tt=[],gt=[],Ot=[];for(let Xt=0;Xt<48;Xt++){let qt=-1+2*Xt/48,Gt=-1+2*(Xt+1)/48,[wt,xe]=xt(qt,1.1),[kt,ie]=xt(Gt,1.1);(Math.abs((qt+Gt)/2)<.4?Tt:et).push(wt,xe,-124,kt,ie,-124,kt,ie,104,wt,xe,-124,kt,ie,104,wt,xe,104),(Xt%3?Ot:gt).push(wt,xe,-124,wt,xe,104)}let vt=new se;vt.setAttribute("position",new Qt(et,3)),A.fill(vt,E.n2);let Lt=new se;Lt.setAttribute("position",new Qt(Tt,3)),C.add(new Vt(Lt,St)),A.seg(gt,.32),A.seg(Ot,.12);let[,X]=xt(0,1.1);A.box(4,1.4,228,1,X+.7,-20/2,E.n3,.7);for(let Xt of[-1,1])A.box(.9,1,228,1+Xt*(34+.55),6.5+.4,-20/2,E.n4,.75)}for(let et of[-124,104]){let Tt=[],gt=[];for(let X=0;X<48;X++){let Xt=-1+2*X/48,qt=-1+2*(X+1)/48,[Gt,wt]=xt(Xt),[xe,kt]=xt(qt);wt<11&&kt<11||Tt.push(Gt,Math.max(11,wt),et,xe,Math.max(11,kt),et,xe,11,et,Gt,Math.max(11,wt),et,xe,11,et,Gt,11,et)}let vt=new se;vt.setAttribute("position",new Qt(Tt,3)),C.add(new Vt(vt,St));for(let X=-31;X<34;X+=2.2){let Xt=(X-1)/34,qt=it(Xt);qt>11+.3&&gt.push(X,11,et,X,qt,et)}for(let X of[16,21,26]){let Xt=null;for(let qt=-33;qt<=35;qt+=.25){let Gt=it((qt-1)/34)>X;Gt&&Xt===null&&(Xt=qt),!Gt&&Xt!==null&&(gt.push(Xt,X,et,qt,X,et),Xt=null)}}A.seg(gt,.35),A.box(2*34,1.2,.8,1,11-.6,et,E.n4,.8);let Lt=[];for(let X=-33;X<35;X+=1.2)Lt.push(X,11-1.2,et+.42,X+.6,11,et+.42,X+.6,11,et+.42,X+1.2,11-1.2,et+.42);A.seg(Lt,.4)}for(let et of[-11.8,-27.4,13.9,29.5]){A.box(3.6,.3,340,et,.15,-10,E.n2,0),A.seg([et-.72,.42,160,et-.72,.42,-180,et+.72,.42,160,et+.72,.42,-180],.8);let Tt=[];for(let gt=160;gt>-180;gt-=.65)Tt.push(et-1.25,.31,gt,et+1.25,.31,gt);A.seg(Tt,.16)}for(let[et,Tt]of[[-13.65,-25.55],[15.75,27.65]]){let gt=Math.abs(Tt-et),Ot=(et+Tt)/2;A.box(gt,1.15,230,Ot,.575,-10,E.n3,.75);for(let vt of[et,Tt]){let Lt=[];for(let X=104;X>-124;X-=.6)Lt.push(vt-Math.sign(vt-Ot)*.5,1.16,X,vt-Math.sign(vt-Ot)*.5,1.16,X-.3);A.seg(Lt,.35)}for(let vt=90;vt>-120;vt-=24)A.box(.16,4.4,.16,Ot,3.35,vt,E.n4,.7),A.box(1.4,.12,.3,Ot,5.5,vt,E.n4,.7),A.box(1.2,.03,.22,Ot,5.43,vt,E.r2,0),Fh(A,Ot,vt+6,1)}C0(A,-11.8,66,104,-1),C0(A,29.5,-70,104,1);for(let[et,Tt,gt]of[[3.2,-9,"7"],[12,-9,"8"],[3.2,30,"7"],[12,30,"8"]]){let Ot=Oh(Te(256,256,(vt,Lt,X)=>{vt.fillStyle=ot(E.royal),vt.fillRect(0,0,Lt,X),vt.strokeStyle=ot(E.white),vt.lineWidth=8,vt.strokeRect(10,10,Lt-20,X-20),vt.fillStyle=ot(E.white),vt.font=`700 170px ${De}`,vt.textAlign="center",vt.textBaseline="middle",vt.fillText(gt,Lt/2,X/2+8)},{aniso:16}),1.3,1.3);for(let vt of[-1,1]){let Lt=vt>0?Ot:Ot.clone();Lt.position.set(et+vt*.03,5.2,Tt),Lt.rotation.y=vt*Math.PI/2,C.add(Lt)}A.box(.04,1.36,1.36,et,5.2,Tt,E.black,.8),A.box(.12,3.37,.12,et,2.835,Tt,E.n4,.75),A.box(.4,.1,.4,et,1.2,Tt,E.n3,.6)}for(let[et,Tt,gt]of[[13,"Bullet Train","Track 7"],[-16,"Next: "+(i[1]?i[1].name:""),"Now boarding"]]){let Ot=Oh(Te(1024,256,(vt,Lt,X)=>{vt.fillStyle=ot(E.black),vt.fillRect(0,0,Lt,X),vt.strokeStyle=ot(E.white,.7),vt.lineWidth=4,vt.strokeRect(6,6,Lt-12,X-12),vt.fillStyle=ot(E.white),vt.font=`600 96px ${De}`,vt.textBaseline="middle",vt.fillText(Tt,44,X/2-6),vt.font=`500 44px ${ue}`,vt.fillStyle=ot(E.white,.75),vt.textAlign="right",vt.fillText(gt.toUpperCase(),Lt-44,X/2-2),vt.fillStyle=ot(E.royal),vt.fillRect(6,X-22,Lt-12,16)}),5.6,1.4);Ot.position.set(4.6,5,et),Ot.rotation.y=-Math.PI/2,C.add(Ot);for(let vt of[-2.4,2.4])A.box(.12,3.6,.12,4.62,2.95,et+vt,E.n4,.75),A.box(.4,.1,.4,4.62,1.2,et+vt,E.n3,.6)}}let V=[],k=L_(A,V,g,v,U);k&&(k.groups.forEach(lt=>C.add(lt)),R=k),C.add(I_(V));let $=[],Q=w_(C,A,U,$);Ss[m.id]&&Ss[m.id](A,v,U,Q,C),A._extra&&A._extra.forEach(lt=>C.add(lt)),C.add(A.build()),t.add(C),w.push({g:C,zc:v,pins:$})});let L=Bl(!0);L.group.rotation.y=Math.PI/2,L.group.position.set(Kt.TX,Kt.TY,Kt.TZ),t.add(L.group);let B=new Vt(new ze(f.x1-f.x0,.06,f.z1-f.z0),new re({color:E.n3}));B.position.set((f.x0+f.x1)/2,1.12,(f.z0+f.z1)/2),t.add(B);function b(m){x=!!m,L.group.visible=x,B.visible=!x,d.visible=!x,S.visible=x}b(!1);function I(m,g,v){h.position.copy(v.position),x?(u.position.x=0,u.position.z=0,L.update(m)):(u.position.x=Math.round(v.position.x/100)*100,u.position.z=Math.round(v.position.z/100)*100);for(let C of w)C.g.visible=Math.abs(v.position.z-C.zc)<3600}return{scene:t,update:I,setWell:b,setGate:m=>R&&R.set(m),pins:m=>w[m]?w[m].pins:[]}}var on=(i,t,e)=>i<t?t:i>e?e:i,An=i=>(i=on(i,0,1),i*i*(3-2*i)),Hn=i=>(i=on(i,0,1),i*i*i*(i*(i*6-15)+10));var O0=(i,t,e)=>i+(t-i)*e;var Vl=Math.PI/180;function U0(i,t){let e=i.length,n=[],s=new Array(e).fill(0);for(let r=0;r<e-1;r++)n.push((t[r+1]-t[r])/Math.max(1e-6,i[r+1]-i[r]));for(let r=1;r<e-1;r++)s[r]=n[r-1]*n[r]<=0?0:(n[r-1]+n[r])/2;for(let r=0;r<e-1;r++){if(n[r]===0){s[r]=0,s[r+1]=0;continue}let o=s[r]/n[r],a=s[r+1]/n[r],l=o*o+a*a;if(l>9){let c=3/Math.sqrt(l);s[r]=c*o*n[r],s[r+1]=c*a*n[r]}}return r=>{if(r<=i[0])return t[0];if(r>=i[e-1])return t[e-1];let o=0;for(;o<e-2&&r>i[o+1];)o++;let a=i[o+1]-i[o],l=(r-i[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*s[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*s[o+1]}}var zh=9.2;function F0(i,t,e,n){let s=p0(e),r=n.clone().sub(e),o=new Z(-r.z,r.y,r.x),a=Math.atan2(-o.x,-o.z)/Vl,l=Math.atan2(o.y,Math.hypot(o.x,o.z))/Vl,c=Kt.BZ,h=1.7,u=Kt.RISE+1.62,d=[[0,h,i+40,0,t],[0,h,15,0,1.5],[0,h,zh,0,-4],[0,h,7.6,0,-3],[0,h,2.2,0,-2],[0,h,-3.8,0,0],[0,h,-8.4,0,0],[.42,h,-11.8,-36,0],[2.3,h,c+.18,-80,1.5],[4.6,h,c,-90,-6]];for(let N=6;N<=Kt.E1+.9;N+=.75){let G=on((N-Kt.E0)/(Kt.E1-Kt.E0),0,1),V=N<Kt.E0+1?-6-24*Hn((N-4.6)/1.9):G<.72?-30+38*Hn((N-Kt.E0-1)/2.4):8-8*Hn((G-.72)/.28);d.push([N,Ih(N)+1.66,c,-90,V])}d.push([Kt.TOP-.2,u,c-.05,-91,-.5]),d.push([Kt.TOP+1.5,u,c-.55,-72,-1]),d.push([Kt.TOP+3,u,c-1.85,-40,-1]),d.push([s.x,u,s.z,a,l]);let f=d.map(N=>new Z(N[0],N[1],N[2])),p=new js(f,!1,"centripetal"),S=4e3,x=p.getLengths(S),_=x[S],M=d.map((N,G)=>{let V=G/(d.length-1);return x[Math.round(V*S)]}),y=U0(M,d.map(N=>N[3])),T=U0(M,d.map(N=>N[4])),P=.02,D=Math.ceil(_/P)+1,w=new Float32Array(D),R=new Float32Array(D),L=new Z,B=N=>N.z>.5?5.5:N.x<Kt.E0-2.6?3.9:N.x<Kt.E0-.6?2.6:N.x<=Kt.E1+.4?Kt.RIDE/Math.cos(Math.PI/6):2.9,b=new Float32Array(D);for(let N=0;N<D;N++)p.getPointAt(Math.min(1,N*P/_),L),b[N]=B(L);let I=Math.round(1.6/P),m=0,g=new Float64Array(D+1);for(let N=0;N<D;N++)m+=b[N],g[N+1]=m;for(let N=0;N<D;N++){let G=Math.max(0,N-I),V=Math.min(D,N+I+1);w[N]=(g[V]-g[G])/(V-G)}for(let N=0;N<D;N++){p.getPointAt(Math.min(1,N*P/_),L);let G=Math.abs(L.z-zh);w[N]*=.06+.94*Hn(G/2.6)}for(let N=0;N<D;N++){let G=N*P;w[N]=Math.max(.02,Math.min(w[N],.45+Math.sqrt(2*2.4*G),Math.sqrt(2*1.5*Math.max(0,_-G))))}R[0]=0;for(let N=1;N<D;N++)R[N]=R[N-1]+P*2/(w[N]+w[N-1]);let v=R[D-1],C=v;for(let N=0;N<D;N++)if(p.getPointAt(Math.min(1,N*P/_),L),L.z<=zh){C=R[N];break}let A=_,O=_;for(let N=0;N<D;N++)if(p.getPointAt(Math.min(1,N*P/_),L),A===_&&L.z<Kt.CUT_Z&&L.x<.5&&(A=N*P),O===_&&L.x>Kt.E0){O=N*P;break}let F=new Z,U=new Z;return{T:v,L:_,sCut:A,sEsc:O,tStop:C,at(N){let G;if(N>=v)G=_;else{let $=0,Q=D-1;for(;Q-$>1;){let q=$+Q>>1;R[q]<=N?$=q:Q=q}let lt=(N-R[$])/Math.max(1e-6,R[Q]-R[$]);G=($+lt)*P}G=on(G,0,_),p.getPointAt(G/_,F);let V=y(G)*Vl,k=T(G)*Vl;return U.set(-Math.sin(V)*Math.cos(k),Math.sin(k),-Math.cos(V)*Math.cos(k)),{s:G,pos:F,dir:U,done:N>=v}}}}var Hh=.16,B0=.0747;function D_(i,t,e){let n=Te(1200,560,(o,a,l)=>s(o,a,l,e.stamped),{aniso:16});return n.userData.redraw=()=>{let o=n.userData.ctx;s(o,1200,560,e.stamped),n.needsUpdate=!0},n;function s(o,a,l,c){o.clearRect(0,0,a,l);let h=46;o.fillStyle=ot(E.white),o.beginPath(),o.roundRect(0,0,a,l,h),o.fill(),o.globalCompositeOperation="destination-out";for(let f of[0,a])o.beginPath(),o.arc(f,l*.6,26,0,Math.PI*2),o.fill();o.globalCompositeOperation="source-over",o.strokeStyle=ot(E.royal),o.lineWidth=8,o.beginPath(),o.roundRect(14,14,a-28,l-28,h-12),o.stroke(),o.fillStyle=ot(E.royal),o.fillRect(14,14,26,l-28);let u=84;o.textBaseline="alphabetic",o.font=`600 34px ${ue}`,o.fillStyle=ot(E.royal),o.textAlign="left",o.fillText("BULLET TRAIN",u,92),o.textAlign="right",o.fillText("ONE WAY",a-64,92),o.setLineDash([14,12]),o.strokeStyle=ot(E.navy,.25),o.lineWidth=4,o.beginPath(),o.moveTo(u,122),o.lineTo(a-64,122),o.moveTo(u,448),o.lineTo(a-64,448),o.stroke(),o.setLineDash([]),o.textAlign="left",o.font=`500 28px ${ue}`,o.fillStyle=ot(E.navy,.6),o.fillText("FROM",u,196),o.fillText("TO",700,196),o.fillStyle=ot(E.navy),o.font=`700 70px ${De}`,o.fillText(r(o,i,520),u,282),o.fillText(r(o,t,420),700,282),o.fillStyle=ot(E.royal),o.font=`700 64px ${De}`,o.fillText("\u2192",600,280),o.font=`500 30px ${ue}`,o.fillStyle=ot(E.navy,.7),o.fillText("TRACK 7",u,510),o.textAlign="center",o.fillText("CAR 7",a/2-40,510),o.textAlign="right",o.fillText("SEAT 7A \xB7 WINDOW",a-64,510),o.fillStyle=ot(E.navy,.85);let d=u;for(let f=0;f<46;f++){let p=3+f*7%5*2;if(o.fillRect(d,330,p,80),d+=p+6,d>560)break}c&&(o.save(),o.translate(322,372),o.rotate(-.16),o.strokeStyle=ot(E.royal),o.lineWidth=9,o.beginPath(),o.roundRect(-160,-52,320,104,16),o.stroke(),o.fillStyle=ot(E.royal),o.font=`700 58px ${ue}`,o.textAlign="center",o.textBaseline="middle",o.fillText("BOARDED",0,4),o.restore())}function r(o,a,l){for(;o.measureText(a).width>l&&o.font.match(/(\d+)px/);){let c=+o.font.match(/(\d+)px/)[1]-2;o.font=o.font.replace(/\d+px/,c+"px")}return a}}var So=(i,t,e)=>new Z(i,t,e);function z0(i,t){let e=new gn,n=new ae;n.matrixAutoUpdate=!1,e.add(n);let s=new ae;n.add(s);let r={stamped:!1},o=D_(i,t,r),a=new Ln(new Z(0,0,1),1e6),l=new re({map:o,transparent:!0,side:We,fog:!1,clippingPlanes:[a],toneMapped:!1}),c=new Vt(new jt(Hh,B0),l);s.add(c);let h=new Vt(new jt(Hh+.003,B0+.003),new re({color:E.royal,side:Ke,fog:!1,clippingPlanes:[a]}));h.position.z=-6e-4,s.add(h);let u={p:So(0,0,0),q:new tn},d=new Le,f=new Le,p=new tn,S=So(0,0,0),x=So(1,1,1),_={show:0,showTo:0,showT0:0,from:0,gate:null,stamped:!1};function M(y,T){let P=y.aspect<.9,D=P?.62:.5,w=D*Math.tan(Bn.degToRad(y.fov/2)),R=w*y.aspect;return T.p.set(P?R-.11:Math.min(R*.72,R-.1),-w*(P?.66:.6),-D),T.q.setFromEuler(new Nn(-.1,-.28,-.5)),T}return{scene:e,ticket:c,show(y,T,P){if(T){_.show=_.showTo=y?1:0;return}_.from=_.show,_.showTo=y?1:0,_.showT0=P},gate(y){_.gate=y},stamp(){r.stamped||(r.stamped=!0,o.userData.redraw())},visible(){return _.show>.001||_.showTo>0},update(y,T){let P=Math.min(1,(T-_.showT0)/(_.showTo?1.1:.9)),D=_.showTo?1-Math.pow(1-P,3):P*P;_.show=_.from+(_.showTo-_.from)*D,M(y,u),S.copy(u.p),p.copy(u.q),S.y-=(1-_.show)*.34,S.x+=(1-_.show)*.08,p.multiply(new tn().setFromAxisAngle(So(0,0,1),(1-_.show)*-.35)),a.constant=1e6,a.normal.set(0,0,1);let w=_.gate;if(w){let R=T-w.t0;y.updateMatrixWorld(),f.copy(y.matrixWorld).invert();let L=w.dir.clone().negate(),B=w.up.clone(),b=new Z().crossVectors(B,L).normalize();B.crossVectors(L,b).normalize();let I=new Le().makeBasis(L,b,B),m=new tn().setFromRotationMatrix(I),g=G=>{let k=So(-Hh/2,0,0).clone().applyQuaternion(m);return w.slot.clone().addScaledVector(w.dir,G).sub(k)},v=Wl((R-.9)/.6),C=Wl((R-2.3)/.5),A=-.012+.1*v-.1*C,F=g(A).applyMatrix4(f),U=new tn().setFromRotationMatrix(d.extractRotation(f)).multiply(m),N=Wl(R/.9)*(1-Wl((R-2.8)/.9));S.lerp(F,N),p.slerp(U,N),R>1.9&&this.stamp(),v>0&&C<1&&(a.normal.copy(w.dir).negate(),a.constant=-a.normal.dot(w.slot)+5e-4),R>3.8&&(_.gate=null)}n.matrix.compose(S,p,x).premultiply(y.matrixWorld),n.matrixWorldNeedsUpdate=!0,n.visible=_.show>.001}}}function Wl(i){return i=Math.min(1,Math.max(0,i)),i*i*i*(i*(i*6-15)+10)}var ur=(i,t,e)=>new Z(i,t,e),Kn=(i,t,e)=>i+(t-i)*e;function Gn(i,t,e,n,s,r=.75){let o=new Z(...e).normalize().multiplyScalar(n),a=t.map(d=>ur(...d)),l=a.map(d=>d.clone().sub(o)),c=[],h=a.length;for(let d=1;d<h-1;d++)c.push(a[0],a[d],a[d+1],l[0],l[d+1],l[d]);for(let d=0;d<h;d++){let f=(d+1)%h;c.push(a[d],l[d],a[f],a[f],l[d],l[f])}let u=new se().setFromPoints(c);u.computeVertexNormals(),i.solid(u,s,r,20)}function H0(i,t,e,n){let s=ur(...t),r=ur(...e),o=ur(...n),a=new se,l=r.clone().add(o).sub(s);a.setAttribute("position",new Qt([s.x,s.y,s.z,r.x,r.y,r.z,l.x,l.y,l.z,o.x,o.y,o.z],3)),a.setAttribute("uv",new Qt([0,0,1,0,1,1,0,1],2)),a.setIndex([0,1,2,0,2,3]);let c=new Vt(a,new re({map:i,transparent:!0,depthWrite:!1,toneMapped:!1}));return c.renderOrder=3,c}var bo={x:.92,nearZ:-.5,nearY:-.56,farZ:-1.02,farY:-.36},Jn=(i,t,e=0)=>[i*bo.x,Kn(bo.nearY,bo.farY,t)+e*.93,Kn(bo.nearZ,bo.farZ,t)+e*.37],N_=[0,.93,.37];function G0(){let i=new gn,t=new ae;i.add(t);let e=new ee,n={y:-.24,z:-1.48,x:.98},s={y:.4,z:-.98,x:.84};Gn(e,[[-1.4,-.36,-1.02],[1.4,-.36,-1.02],[1.4,n.y-.02,n.z],[-1.4,n.y-.02,n.z]],[0,1,.2],.05,E.n2,.6);for(let R of[-1,1]){let L=[R*n.x,n.y,n.z],B=[R*(n.x+.2),n.y,n.z+.06],b=[R*s.x,s.y,s.z],I=[R*(s.x+.2),s.y,s.z+.08];Gn(e,[L,B,I,b],[0,.4,1],.08,E.n3,.85),Gn(e,[[R*1.2,-.9,-1.4],[R*1.2,-.9,.5],[R*1.12,.62,.5],[R*1.12,.5,-.95]],[-R,0,0],.04,E.navy,.5),Gn(e,[[R*1.17,-.05,-.92],[R*1.17,-.05,-.12],[R*1.12,.42,-.14],[R*1.12,.42,-.86]],[-R,0,0],.01,E.black,.7),e.seg([R*1.15,.1,-.9,R*1.15,.1,-.13],.25)}Gn(e,[[-1.1,s.y,s.z],[1.1,s.y,s.z],[1.12,.6,-.55],[-1.12,.6,-.55]],[0,-1,.3],.05,E.n2,.6),Gn(e,[[-1.12,.6,-.55],[1.12,.6,-.55],[1.12,.66,.6],[-1.12,.66,.6]],[0,-1,0],.04,E.navy,.4),e.box(.6,.02,.12,0,.585,-.4,E.n3,.5);for(let R=0;R<8;R++)e.seg([-.27+R*.077,.574,-.44,-.27+R*.077,.574,-.36],.3);Gn(e,[[-.82,.36,-.95],[-.1,.36,-.95],[-.1,.25,-1.03],[-.82,.25,-1.03]],[0,.4,1],.015,E.n3,.6),e.box(.74,.03,.03,-.46,.38,-.94,E.n4,.5),Gn(e,[Jn(-1,0),Jn(1,0),Jn(1,1),Jn(-1,1)],N_,.04,E.n2,.7),Gn(e,[[-.92,-.56,-.5],[.92,-.56,-.5],[.92,-1.2,-.42],[-.92,-1.2,-.42]],[0,0,1],.03,E.navy,.5);let r=(R,L)=>[R*.86,Kn(-.36,-.2,L),Kn(-1.02,-1.3,L)];Gn(e,[r(-1,0),r(1,0),r(1,1),r(-1,1)],[0,.87,.49],.03,E.n3,.8),Gn(e,[[-.9,-.19,-1.31],[.9,-.19,-1.31],[.9,-.17,-1.2],[-.9,-.17,-1.2]],[0,1,0],.02,E.n2,.7);for(let R of[-1,1])Gn(e,[[R*.92,-.56,-.5],[R*1.18,-.5,-.5],[R*1.18,-.36,-1.1],[R*.92,-.36,-1.02]],[0,1,.3],.04,E.n3,.6),Gn(e,[[R*.95,-.6,-.2],[R*1.16,-.6,-.2],[R*1.16,-.52,-.5],[R*.95,-.56,-.5]],[0,1,.2],.04,E.n2,.5);let o=(R,L,B,b,I=!1)=>{let[m,g,v]=Jn(R,L,.012);e.box(B,.012,B*.9,m,g,v,b,I?.9:.55)};[-.86,-.8,-.74,-.62,-.56,.56,.62,.68,.8,.86].forEach((R,L)=>o(R,.16,.034,L%3===0?E.royal:E.n4,L%3===0)),[-.3,-.24,-.18,.18,.24,.3].forEach((R,L)=>o(R,.12,.03,L===2||L===3?E.white:E.n4));for(let R=0;R<6;R++){let[L,B,b]=Jn(-.2+R*.08,.36,.01);e.box(.026,.01,.04,L,B,b,E.black,.5),e.seg([L,B,b,L,B+.035,b-.012],.85)}let l=Te(512,640,(R,L,B)=>{R.fillStyle=ot(E.white,.94),R.fillRect(0,0,L,B),R.strokeStyle=ot(E.navy),R.lineWidth=3,R.strokeRect(10,10,L-20,B-20),R.fillStyle=ot(E.navy),R.font=`700 30px ${ue}`,R.fillText("DRIVER TIMETABLE",30,58),R.font=`500 20px ${ue}`,R.fillText("TRAIN 7 \xB7 ROUTE EC",30,90),R.fillRect(30,104,L-60,3),[["CENTRAL","DEP"],["TORONTO","ARR/DEP"],["WATERLOO","ARR/DEP"],["JUNCTION","PICK"],["INTERESTS","x5"],["THE END","ARR"]].forEach(([I,m],g)=>{let v=150+g*70;R.font=`600 26px ${ue}`,R.fillText(I,30,v),R.font=`500 22px ${ue}`,R.fillText(m,L-40-R.measureText(m).width,v),R.fillStyle=ot(E.navy,.25),R.fillRect(30,v+18,L-60,2),R.fillStyle=ot(E.navy)})});t.add(H0(l,Jn(-.11,.42,.03),Jn(.11,.42,.03),[-.11,-.36,-.92])),e.seg([...Jn(-.12,.41,.02),...Jn(.12,.41,.02)],.8);let c=new ae,h=new ae;for(let[R,L,B]of[[c,-.6,"P"],[h,.6,"B"]]){let[b,I,m]=Jn(L,.52,.02),g=new Ve;g.moveTo(-.075,0);for(let A=0;A<=16;A++){let O=Math.PI*(.18+.64*A/16);g.lineTo(Math.cos(O)*-.11,Math.sin(O)*.085)}g.lineTo(.075,0),g.lineTo(-.075,0);let v=new wn(g,{depth:.05,bevelEnabled:!1});v.rotateY(Math.PI/2),v.translate(b-.025,I,m),e.solid(v,E.n4,.7),e.box(.13,.012,.2,b,I+.002,m,E.black,.6);for(let A=0;A<=6;A++){let O=-.62+A*.207,F=.092;e.seg([b-.03,I+Math.cos(O)*F,m+Math.sin(O)*F,b+.03,I+Math.cos(O)*F,m+Math.sin(O)*F],A%3?.35:.8)}R.position.set(b,I+.02,m);let C=new ee;C.solid(new we(.009,.012,.15,10).translate(0,.075,0),E.n3,.7),C.solid(new we(.018,.018,.12,16).rotateZ(Math.PI/2).translate(0,.155,0),B==="P"?E.royal:E.white,.6);for(let A of[-1,1])C.solid(new en(.02,12,8).translate(A*.06,.155,0),B==="P"?E.r2:E.white,0);R.add(C.build(!1)),t.add(R)}let u=[];for(let[R,L]of[[-.8,"BC"],[.8,"MR"]]){let B=ur(...Jn(R,.74,.035)),b=.06,I=Te(256,256,(v,C)=>{v.fillStyle=ot(E.black),v.beginPath(),v.arc(C/2,C/2,C/2-4,0,Math.PI*2),v.fill(),v.strokeStyle=ot(E.white,.9),v.lineWidth=6,v.stroke();for(let A=0;A<=10;A++){let O=Math.PI*.75+A*Math.PI*.15,F=A%5?92:80;v.lineWidth=A%5?3:5,v.beginPath(),v.moveTo(C/2+Math.cos(O)*F,C/2+Math.sin(O)*F),v.lineTo(C/2+Math.cos(O)*108,C/2+Math.sin(O)*108),v.stroke()}v.fillStyle=ot(E.white),v.font=`600 30px ${ue}`,v.textAlign="center",v.fillText(L,C/2,C/2+70)},{aniso:4}),m=new Vt(new gi(b,32),new re({map:I,toneMapped:!1}));m.position.copy(B),m.lookAt(0,0,0),m.renderOrder=3,t.add(m);let g=new Vt(new jt(.004,b*.85).translate(0,b*.42,0),new re({color:E.white,toneMapped:!1}));g.position.copy(B).multiplyScalar(.995),g.lookAt(0,0,0),g.renderOrder=4,t.add(g),u.push(g)}{e.box(.07,.03,.2,1.04,-.43,-.8,E.black,.7),e.box(.05,.05,.05,1.04,-.43+.03,-.8-.08,E.n4,.6);let b=[];for(let I=0;I<=40;I++){let m=I/40,g=m*28;b.push([1.04-.06+Math.cos(g)*.012,-.43-.02-m*.12+Math.sin(g)*.012,-.8+.06+m*.1])}e.poly(b,.45)}e.seg([.15,n.y+.02,n.z+.01,.92,n.y+.035,n.z+.02],.9),e.seg([.15,n.y+.02,n.z+.01,.6,n.y+.06,n.z+.03],.5),e.box(.05,.03,.04,.12,n.y+.01,n.z+.02,E.black,.7),t.add(e.build(!1));{let R=new ee,L=(B,b)=>[Kn(n.x,s.x,b)*B,Kn(n.y,s.y,b),Kn(n.z,s.z,b)];R.poly([L(-1,0),L(1,0),L(1,1),L(-1,1)],.5,!0);for(let[B,b,I]of[[-.7,-.35,.07],[-.55,-.2,.05],[.3,.7,.05]])R.seg([...L(B,.06),...L(b,.9)],I);t.add(R.build(!1))}let d=512,f=300,p=[-.56,0,.56].map(R=>{let L=Te(d,f,C=>{C.fillStyle=ot(E.black),C.fillRect(0,0,d,f)},{aniso:4}),B=.235/.86,b=R/.86,I=r(b-B,.1),m=r(b+B,.1),g=r(b-B,.93),v=C=>[C[0],C[1]+.004,C[2]+.006];return t.add(H0(L,v(I),v(m),v(g))),L}),S=new ae;t.add(S);let x=R=>R.userData.ctx;function _(R,L){R.fillStyle=ot(E.black),R.fillRect(0,0,d,f),R.fillStyle=ot(E.navy),R.fillRect(0,0,d,40),R.fillStyle=ot(E.white,.9),R.font=`600 20px ${ue}`,R.textBaseline="middle",R.fillText(L,14,21),R.strokeStyle=ot(E.white,.25),R.lineWidth=2,R.strokeRect(4,4,d-8,f-8)}let M=-1,y=0;function T(R){{let L=x(p[0]);_(L,"SPEED  km/h");let B=Math.round(R.speed*3.6),b=R.limit;L.fillStyle=ot(E.white),L.font=`600 110px ${ue}`,L.textAlign="right",L.fillText(String(B),330,140),L.textAlign="left",L.font=`500 20px ${ue}`,L.fillStyle=ot(E.white,.6),L.fillText("ATC",360,92),L.fillStyle=ot(E.white),L.font=`600 44px ${ue}`,L.fillText(String(b),360,136);let I=24,m=d-24,g=210;L.strokeStyle=ot(E.white,.4),L.lineWidth=2,L.strokeRect(I,g,m-I,26),L.fillStyle=ot(E.royal),L.fillRect(I+2,g+2,(m-I-4)*ve(B/320,0,1),22),L.fillStyle=ot(E.white),L.fillRect(I+(m-I)*ve(b/320,0,1)-2,g-8,4,42),L.font=`500 16px ${ue}`,L.fillStyle=ot(E.white,.55),[0,100,200,300].forEach(v=>L.fillText(String(v),I+(m-I)*v/320-6,g+50)),p[0].needsUpdate=!0}{let L=x(p[1]);_(L,R.routeTitle||"ROUTE");let B=R.pick,b=R.options||[];L.strokeStyle=ot(E.white,.85),L.lineWidth=4,L.lineCap="round";let I=60,m=190,g=210;L.beginPath(),L.moveTo(I,m),L.lineTo(g,m),L.stroke(),b.length?b.forEach((C,A)=>{let O=(A-(b.length-1)/2)*64,F=B===A;L.strokeStyle=F?ot(E.r2):ot(E.white,B==null?.7:.25),L.lineWidth=F?7:4,L.beginPath(),L.moveTo(g,m),L.bezierCurveTo(g+60,m,g+70,m+O,g+130,m+O),L.lineTo(d-150,m+O),L.stroke(),L.fillStyle=F?ot(E.white):ot(E.white,B==null?.85:.35),L.font=`600 20px ${ue}`,L.fillText(`${A+1} ${C.toUpperCase()}`,d-140,m+O+1)}):(L.beginPath(),L.moveTo(g,m),L.lineTo(d-40,m),L.stroke());let v=I+(g-I)*ve(R.progress||0,0,1);L.fillStyle=ot(E.white),L.fillRect(v-14,m-9,28,18),L.fillStyle=ot(E.royal),L.fillRect(v+8,m-9,6,18),L.fillStyle=ot(E.white,.7),L.font=`500 18px ${ue}`,L.fillText(R.routeNote||"",16,74),p[1].needsUpdate=!0}{let L=x(p[2]);_(L,"STATUS"),[["DOORS","CLOSED"],["PANTOGRAPH","UP"],["POWER",R.notch>0?`P${R.notch}`:"OFF"],["BRAKE",R.brake>0?`B${R.brake}`:"RELEASED"],["SIGNAL",R.signal||"CLEAR"],["NEXT",R.next||"-"]].forEach(([b,I],m)=>{let g=74+m*38;L.fillStyle=ot(E.white,.55),L.font=`500 19px ${ue}`,L.fillText(b,18,g);let v=b==="SIGNAL"&&I!=="CLEAR"||b==="POWER"&&R.notch>0;L.fillStyle=v?ot(E.r2):ot(E.white),L.font=`600 21px ${ue}`,L.textAlign="right",L.fillText(I,d-18,g),L.textAlign="left",L.fillStyle=ot(E.white,.1),L.fillRect(18,g+16,d-36,1)}),p[2].needsUpdate=!0}}let P={speed:0,limit:0,notch:0,brake:5,pick:null,options:[],progress:0,routeTitle:"ROUTE",routeNote:"",signal:"CLEAR",next:""},D=0,w=0;return{scene:i,root:t,state:P,hit(R,L,B){let I=((C,A)=>ur(Kn(n.x,s.x,A)*C,Kn(n.y,s.y,A),Kn(n.z,s.z,A)))(R,L),m=new ee,g=[];for(let C=0;C<7;C++){let A=C*.9+R*7,O=.018+C%3*.008;g.push(I.x,I.y,I.z+.002,I.x+Math.cos(A)*O,I.y+Math.sin(A)*O,I.z+.002-Math.sin(A)*O*.5)}m.seg(g,.9);let v=m.build(!1);v.userData.t0=B,S.add(v)},clearHits(){for(;S.children.length;)S.remove(S.children[0])},update(R){D=Kn(D,-.55+P.notch*.2,.12),w=Kn(w,-.5+P.brake*.17,.12),c.rotation.x=D,h.rotation.x=w,u[0].rotation.z=1.1-P.brake*.32,u[1].rotation.z=-.4+Math.sin(R*.3)*.03;for(let L of S.children){let B=R-L.userData.t0;L.children.forEach(b=>{b.material.opacity=ve(1-(B-1.4)/.8,0,1)*.9}),B>2.4&&(L.visible=!1)}(R-M>.1||R<M||y<3)&&(M=R,y++,T(P))}}}var Si=(i,t,e)=>new Z(i,t,e);var O_=new he(E.bg),k0=new he(E.white);function U_(i){let t=new se;return t.setAttribute("position",new Qt(i,3)),t}function Ze(i,t,e,{op:n=.3,ringOps:s=null,verts:r=[],vop:o=.7,capA:a=!1,capB:l=!0}={}){let c=[],h=t[0].length;for(let d=0;d<t.length-1;d++){let f=t[d],p=t[d+1];for(let S=0;S<h;S++){let x=(S+1)%h;c.push(...f[S],...f[x],...p[S],...f[x],...p[x],...p[S])}}let u=d=>{let f=[0,0,0];for(let p of d)f[0]+=p[0]/h,f[1]+=p[1]/h,f[2]+=p[2]/h;for(let p=0;p<h;p++)c.push(...f,...d[p],...d[(p+1)%h])};a&&u(t[0]),l&&u(t[t.length-1]),e!=null&&i.fill(U_(c),e),t.forEach((d,f)=>{let p=s?s[f]:n;p>0&&i.poly(d,p,!0)});for(let d of r)i.poly(t.map(f=>f[d]),o)}var pe=(i,t,e,n,s,r,o="x")=>{let a=[];for(let l=0;l<r;l++){let c=l/r*Math.PI*2,h=Math.cos(c)*n,u=Math.sin(c)*s;a.push(o==="x"?[i,t+u,e+h]:o==="y"?[i+h,t,e+u]:[i+h,t+u,e])}return a};function Gh(i,t,e,n,s,r,o=.8){let a=new Ve(t.map(([c,h])=>new Ct(c,h))),l=new wn(a,{depth:s,bevelEnabled:!1});e==="xz"?(l.rotateX(Math.PI/2),l.translate(0,n+s/2,0)):l.translate(0,0,n-s/2),i.solid(l,r,o,30)}function W0(i,t,e=4e3){let n=Te(4,256,(r,o,a)=>{let l=r.createLinearGradient(0,0,0,a);l.addColorStop(0,ot(i)),l.addColorStop(.5,ot(t)),l.addColorStop(1,ot(t)),r.fillStyle=l,r.fillRect(0,0,o,a)},{aniso:1}),s=new Vt(new en(e,32,16),new re({map:n,side:Ke,fog:!1,depthWrite:!1}));return s.renderOrder=-10,s}var V0=null,kh=()=>V0||(V0=Te(64,64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(244,246,255,.85)"),e.addColorStop(1,"rgba(244,246,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)},{aniso:1}));function Cn(i,t,e=1,n=!0){let s=new se;s.setAttribute("position",new Je(new Float32Array(i*3),3));let r=new Ks({color:E.white,map:kh(),size:t,transparent:!0,opacity:e,depthWrite:!1,blending:n?ns:es}),o=new kr(s,r);return o.frustumCulled=!1,o}var ss=class{constructor(t,e=O_,n=!0){this.max=t,this.bg=new he(e),this.n=0;let s=new se;s.setAttribute("position",new Je(new Float32Array(t*6),3)),s.setAttribute("color",new Je(new Float32Array(t*6),3)),this.obj=new Li(s,new Rn({vertexColors:!0,fog:n})),this.obj.frustumCulled=!1,this.p=s.attributes.position.array,this.c=s.attributes.color.array,this.tmp=new he}begin(){this.n=0}add(t,e,n,s,r,o,a,l){if(this.n>=this.max)return;let c=this.n*6;this.n++,this.p[c]=t,this.p[c+1]=e,this.p[c+2]=n,this.p[c+3]=r,this.p[c+4]=o,this.p[c+5]=a,this.tmp.copy(this.bg).lerp(k0,ve(s,0,1)),this.c[c]=this.tmp.r,this.c[c+1]=this.tmp.g,this.c[c+2]=this.tmp.b,this.tmp.copy(this.bg).lerp(k0,ve(l,0,1)),this.c[c+3]=this.tmp.r,this.c[c+4]=this.tmp.g,this.c[c+5]=this.tmp.b}end(){let t=this.obj.geometry;t.setDrawRange(0,this.n*2),t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0}};function X0(i,t,e){let n=new gn;return n.background=new he(i),e&&(n.fog=new ni(i,t,e)),n}function q0(){let i=new ee,t=new ae,n=[[7.6,.02,.02,.1],[7,.22,.24,.12],[6,.42,.46,.1],[4.8,.58,.62,.12],[3.4,.84,.7,.1],[1.6,.98,.74,.05],[-1,1,.76,.02],[-3.8,.92,.72,.05],[-6.2,.7,.62,.05],[-7.4,.56,.52,.05]].map(([r,o,a,l])=>pe(r,l,0,o,a,16));Ze(i,n,E.n4,{op:0,ringOps:n.map((r,o)=>o===0||o===n.length-1?.8:o%3===0?.25:0),verts:[0,4,8,12],vop:.85,capB:!1});let s=[[5.4,.02,.02],[4.9,.32,.26],[3.9,.38,.36],[2.8,.3,.3],[2.2,.05,.06]].map(([r,o,a])=>{let l=[];for(let c=0;c<=10;c++){let h=c/10*Math.PI;l.push([r,.56+Math.sin(h)*a,Math.cos(h)*o])}return l});Ze(i,s.map(r=>r.slice(0,10)),E.black,{op:0,ringOps:[0,.6,.6,.6,0],verts:[5],vop:.8});for(let r of[-1,1])i.box(2.4,.66,.42,2.4,-.04,r*.98,E.n3,.8),i.box(.06,.6,.38,3.62,-.04,r*.98,E.black,.9);for(let r of[-1,1]){Gh(i,[[1,.8*r],[-4.6,4.25*r],[-5.7,4.25*r],[-6.1,.8*r]].map(([a,l])=>[a,l]),"xz",-.18,.12,E.n3),i.seg([-5.1,-.06,.8*r,-5.6,-.06,4.2*r],.35),Gh(i,[[3.5,.86*r],[2.2,2.45*r],[1.6,2.45*r],[1.9,.86*r]],"xz",.12,.07,E.n4);let o=[-1.4,-1.6,-4.2,-4.4].map((a,l)=>pe(a,-.12,4.38*r,l===0?.01:.09,l===0?.01:.09,8));Ze(i,o,E.n2,{op:.5,ringOps:[0,.5,.5,.5]}),i.box(1.6,.12,.08,-2.6,-.34,2.4*r,E.n2,.6)}return Gh(i,[[-3.4,.7],[-7.2,.7],[-7.5,3.55],[-6.5,3.55]],"xy",0,.12,E.n4),i.seg([-6.2,.8,0,-6.9,3.4,0],.4),Ze(i,[pe(-7.4,.05,0,.5,.48,16),pe(-8,.05,0,.44,.42,16)],E.black,{op:.8,capB:!1}),t.add(i.build(!1)),t}function Y0(){let i=new ae,t=new ee,e=(r,o,a,l=E.n4,c=.75)=>{let h=Si(...r),u=Si(...o),d=h.distanceTo(u),f=new we(a,a*.9,d,10);f.translate(0,d/2,0);let p=new tn().setFromUnitVectors(Si(0,1,0),u.clone().sub(h).normalize());f.applyQuaternion(p),f.translate(h.x,h.y,h.z),t.solid(f,l,c,40)};for(let r of[-1,1]){let o=r*.13;t.box(.09,.02,1.62,o,.01,.1,E.n2,.85),t.poly([[o-.045,.02,.91],[o-.045,.06,1],[o-.045,.12,1.05]],.85),t.poly([[o+.045,.02,.91],[o+.045,.06,1],[o+.045,.12,1.05]],.85),t.box(.13,.22,.3,o,.13,0,E.black,.8),e([o,.22,.02],[o*.9,.56,.2],.065),e([o*.9,.56,.2],[o*.8,.86,-.06],.08),e([r*.22,1.28,.08],[r*.3,1.02,.3],.05),e([r*.3,1.02,.3],[r*.3,1.04,.52],.045),t.box(.08,.1,.1,r*.3,1.04,.56,E.black,.8),e([r*.32,1.1,.56],[r*.5,.06,-.4],.01,E.white,.9),t.poly(pe(r*.48,.16,-.32,.05,.05,10,"y"),.8,!0)}let n=[[.86,.2,.15,-.06],[1.1,.22,.14,.02],[1.32,.24,.13,.08],[1.38,.16,.1,.1]].map(([r,o,a,l])=>pe(0,r,l,o,a,14,"y"));Ze(t,n,E.royal,{op:0,ringOps:[.6,0,.5,0],verts:[0,7],vop:.5});let s=[];for(let r=0;r<=6;r++){let o=-Math.PI/2+r/6*Math.PI,a=Math.cos(o)*.12+.005;s.push(pe(0,1.55+Math.sin(o)*.13,.14,a,a,16,"y"))}return Ze(t,s,E.n4,{op:0,ringOps:s.map((r,o)=>o===3?.6:0)}),t.box(.2,.06,.06,0,1.56,.25,E.black,.9),t.box(.24,.02,.02,0,1.56,.22,E.r2,.7),i.add(t.build(!0)),i}function Z0(){let i=new ae;i.rotation.y=Math.PI;let t=new ae;i.add(t);let e=p=>p.rotateZ(Math.PI/2);{let p=new ee,S=(x,_,M,y)=>[[x,M,-_*.3],[x,M,_*.3],[x,(M+y)/2,_/2],[x,y,_*.22],[x,y,-_*.22],[x,(M+y)/2,-_/2]];Ze(p,[S(-6.6,2.4,4.6,5.4),S(-4,4.6,4,6.5),S(0,5.2,3.9,7),S(3.6,4.6,4,6.6),S(6.2,2.8,4.3,5.6),S(7.1,1.4,4.6,5.1)],E.n3,{op:0,ringOps:[.85,.4,.55,.4,.6,.9],verts:[0,1,2,3,4,5],vop:.85,capA:!0,capB:!0});for(let x of[-3,-1.2,.6,2.4]){let _=S(x,5.15,3.95,6.98);p.poly([_[2],_[3],_[4],_[5]],.45)}p.box(3.2,.08,1.6,.4,7.02,0,E.royal,.85),p.solid(new en(.85,18,12).scale(1.2,.75,1).translate(6.4,4.05,0),E.n2,.85,40);for(let x of[-.38,.38])p.solid(e(new we(.1,.12,2.2,10)).translate(7.8,3.95,x),E.n2,.85);p.box(.06,.32,1.1,7.13,4.95,0,E.royal,.9),p.seg([-2.6,6.8,0,-2.9,8.6,0,-2.9,8.6,0,-2.3,8.9,0],.8),p.solid(new en(.16,10,8).translate(-2.3,8.9,0),E.royal,.9);for(let x of[-1,1])for(let _ of[4.2,.2,-3.8])p.solid(new we(.5,.6,.7,12).translate(_,4.05,x*2),E.n2,.8);t.add(p.build(!0))}let n=2.8,s=3.1,r=[[4.2,1],[.2,1],[-3.8,1],[4.2,-1],[.2,-1],[-3.8,-1]],o=()=>{let p=new ee;p.solid(new en(.34,12,10),E.n2,.85,40);let S=new ae;return S.add(p.build(!0)),i.add(S),S},a=r.map(([p,S])=>{let x=new ae,_=new ae,M=new ee,y=new ee;M.box(n,.42,.5,n/2,0,0,E.n3,.85),M.box(n*.55,.2,.62,n*.45,.25,0,E.n4,.7),x.add(M.build(!0)),y.box(s,.3,.36,s/2,0,0,E.n3,.85),y.seg([.2,.22,0,s-.4,.22,0],.5),_.add(y.build(!0));let T=new ae,P=new ee;for(let D of[-.55,0,.55])P.box(.95,.14,.18,.4*Math.cos(D),.07,.4*Math.sin(D),E.n2,.85,-D);return P.box(.4,.22,.4,-.15,.14,0,E.n3,.85),T.add(P.build(!0)),i.add(T),i.add(x,_),{up:x,lo:_,ft:T,kneeJ:o(),hip:Si(p,4,S*2),side:S,group:0}});a[0].group=0,a[2].group=0,a[4].group=0,a[1].group=1,a[3].group=1,a[5].group=1;let l=1.9,c=1.8,h=l*c/2,u=Si(0,0,0),d=Si(0,0,0);function f(p,S){t.position.set(0,S,0);for(let x of a){let _=(p/c+x.group*.5)%1,M=x.hip.clone();M.y+=S;let y=x.hip.x-.4,T=x.side*4.4,P,D;if(_<.5){let g=_/.5;P=y-h/2+h*g,D=Math.sin(g*Math.PI)*.9}else{let g=(_-.5)/.5;P=y+h/2-h*g,D=0}let w=Si(P,D+.2,T);d.subVectors(w,M);let R=Math.hypot(d.x,d.z),L=Si(d.x/R,0,d.z/R),B=Math.min(d.length(),n+s-.01),b=Math.acos(ve((n*n+B*B-s*s)/(2*n*B),-1,1)),I=Math.atan2(d.y,R)+b,m=M.clone().addScaledVector(L,Math.cos(I)*n);m.y+=Math.sin(I)*n,m.x+=.9,x.up.position.copy(M),x.up.quaternion.setFromUnitVectors(Si(1,0,0),u.subVectors(m,M).normalize()),x.up.scale.x=m.distanceTo(M)/n,x.lo.position.copy(m),x.lo.quaternion.setFromUnitVectors(Si(1,0,0),u.subVectors(w,m).normalize()),x.lo.scale.x=w.distanceTo(m)/s,x.kneeJ.position.copy(m),x.ft.position.set(w.x,w.y-.2,w.z)}}return{rig:i,body:t,legs:a,step:f,L1:n,SPEED:l,T:c}}var Wt=(i,t,e)=>new Z(i,t,e),ge=(i,t,e)=>{let n=ve((e-i)/(t-i),0,1);return n*n*(3-2*n)},an=(i,t,e)=>i+(t-i)*e,rs=3.5,$0=.3,Xl=.7175;function bi(i){let t=[0];for(let s=1;s<i.length;s++){let[r,o]=i[s-1],[a,l]=i[s];t.push(t[s-1]+(o+l)/2*(a-r))}let e=i[i.length-1][0],n=s=>{let r=1;for(;r<i.length-1&&s>i[r][0];)r++;return r};return{T:e,v(s){if(s<=i[0][0])return i[0][1];if(s>=e)return i[i.length-1][1];let r=n(s),[o,a]=i[r-1],[l,c]=i[r];return an(a,c,(s-o)/(l-o))},s(s){if(s<=i[0][0])return i[0][1]*(s-i[0][0]);if(s>=e)return t[t.length-1]+i[i.length-1][1]*(s-e);let r=n(s),[o,a]=i[r-1],[l,c]=i[r],h=s-o,u=(c-a)/(l-o);return t[r-1]+a*h+.5*u*h*h}}}function os(i,t,e,{x:n=a=>0,masts:s=!0,step:r=2,slabColor:o=E.n2}={}){let a=[],l=[],c=[],h=[],u=[];for(let _=t;_<=e+1e-6;_+=r){let M=n(_),y=n(_+.5)-n(_-.5),T=1/Math.hypot(1,y),P=y*T;a.push([M-1.7*T,.14,-_-1.7*P]),l.push([M+1.7*T,.14,-_+1.7*P]),c.push([M-Xl*T,$0,-_-Xl*P]),h.push([M+Xl*T,$0,-_+Xl*P])}let d=[];for(let _=0;_<a.length-1;_++)d.push(...a[_],...l[_],...a[_+1],...l[_],...l[_+1],...a[_+1]);let f=new se;f.setAttribute("position",new Qt(d,3)),i.fill(f,o),i.poly(a,.35),i.poly(l,.35),i.poly(c,.95),i.poly(h,.95),i.poly(c.map(([_,M,y])=>[_,M-.08,y]),.25),i.poly(h.map(([_,M,y])=>[_,M-.08,y]),.25);for(let _=t;_<=e;_+=.65){let M=n(_);u.push(M-1,.16,-_,M-.45,.16,-_,M+.45,.16,-_,M+1,.16,-_)}for(let _=t;_<=e;_+=5){let M=n(_);u.push(M-1.7,.145,-_,M+1.7,.145,-_)}if(i.seg(u,.2),!s)return;let p=[],S=[],x=[];for(let _=Math.ceil(t/50)*50,M=0;_<=e;_+=50,M++){let y=n(_);for(let T of[-1,1])i.box(.3,7.4,.3,y+T*3.6,3.7,-_,E.n3,.7),i.seg([y+T*3.6,6.9,-_,y,6.6,-_,y+T*3.6,5.9,-_,y+T*.25,5.45,-_],.55);p.push([y+(M%2?.22:-.22),5.4,-_]),S.push([y,6.6,-_])}i.poly(p,.55),i.poly(S,.4);for(let _=0;_<p.length-1;_++)for(let M=1;M<6;M++){let y=M/6,T=p[_],P=p[_+1],D=Math.sin(y*Math.PI)*.5;x.push(an(T[0],P[0],y),5.4,an(T[2],P[2],y),an(S[_][0],S[_+1][0],y),6.6-D,an(T[2],P[2],y))}i.seg(x,.25)}function ci(i,t,e,{x:n=0,hill:s=E.n2,wall:r=34}={}){let l=t-e*.05,c=new Ve;c.moveTo(-r,0),c.lineTo(-4.6,0),c.lineTo(-4.6,2.2);for(let S=24;S>=0;S--){let x=S/24*Math.PI;c.lineTo(Math.cos(x)*4.6,2.2+Math.sin(x)*4.6)}c.lineTo(4.6,0),c.lineTo(r,0),c.lineTo(r*.8,14),c.lineTo(-r*.8,14),c.lineTo(-r,0);let h=new ii(c,20);h.translate(n,0,t),i.fill(h,E.n3);let u=[];for(let S=0;S<=24;S++){let x=S/24*Math.PI;u.push([n+Math.cos(x)*4.6,2.2+Math.sin(x)*4.6,l])}i.poly([[n+4.6,0,l],...u,[n-4.6,0,l]],.9);for(let S=0;S<=12;S++){let x=S/12*Math.PI;i.seg([n+Math.cos(x)*4.6,2.2+Math.sin(x)*4.6,l,n+Math.cos(x)*(4.6+1.1),2.2+Math.sin(x)*(4.6+1.1),l],.5)}i.poly([[n-r,0,l],[n-r*.8,14,l],[n+r*.8,14,l],[n+r,0,l]],.5);let d=new we(4.6,4.6,60,24,1,!0,-Math.PI/2,Math.PI);d.rotateX(Math.PI/2),d.rotateZ(Math.PI/2),d.rotateZ(Math.PI),d.translate(n,2.2,t+e*30),i.fill(d,E.black);let f=new jt(60,2.2);f.rotateY(Math.PI/2);for(let S of[-1,1]){let x=f.clone();x.translate(n+S*4.6,2.2/2,t+e*30),i.fill(x,E.black)}let p=new jt(2*4.6,2*4.6+2.2);p.translate(n,(2*4.6+2.2)/2,t+e*60),i.fill(p,E.black);for(let S=0;S<9;S++){let x=70-S*7.5,_=S*3.2+2,M=[];for(let y=0;y<=40;y++){let T=y/40*Math.PI*2;M.push([n+Math.cos(T)*x*1.3,_,t+e*(x*.9+6)+Math.sin(T)*x*.9])}i.poly(M,.2)}i.solid(new qn(70,30,28,1,!0).scale(1.3,1,.9).translate(n,15,t+e*70),s,0)}function dr(i,t,e,n,s,r,o=10){let a=X0(i,t,e);a.add(W0(n,s,4e3));let l=Fl(o,6e3/(o*5),6e3/(o*5),r),c=new Vt(new jt(6e3,6e3),new re({map:l}));return c.rotation.x=-Math.PI/2,c.position.set(0,-.02,-1500),a.add(c),a}function kn(i,t=1){let e=new Hr(new $s({map:kh(),color:E.white,transparent:!0,opacity:t,depthWrite:!1,blending:ns,fog:!1}));return e.scale.set(i,i,1),e}function F_(){let i=new gn;i.background=new he(E.black),i.fog=new ni(E.black,30,260);let t=new ee,e=900,n=4.6,s=2.2;os(t,-20,e,{masts:!1,slabColor:E.navy});let r=[];for(let c=0;c<=e;c+=5){let h=[];for(let u=0;u<=16;u++){let d=u/16*Math.PI;h.push([Math.cos(d)*n,s+Math.sin(d)*n,-c])}t.poly([[n,0,-c],...h,[-n,0,-c]],c%25?.07:.22)}for(let c of[-1,1])t.poly([[c*n,1,20],[c*n,1,-e]],.3),t.poly([[c*(n-.05),3.4,20],[c*(n-.05),3.4,-e]],.18),o(c);function o(c){t.box(.8,.5,e+20,c*(n-.6),.25,-e/2+10,E.n2,.25)}let a=Cn(Math.ceil(e/25)*2,1.4,.95,!0);{let c=a.geometry.attributes.position.array,h=0;for(let u=0;u<=e;u+=25)for(let d of[-1,1])c[h++]=d*(n-.3),c[h++]=3.9,c[h++]=-u}i.add(t.build(!0),a);let l=bi([[0,72],[4,72]]);return{scene:i,p:l,L:e,x:()=>0,look:()=>[0,0],update(){},dark:!0}}function B_(){let i=dr(726856,120,900,330534,1715320,E.navy),t=150,e=200,n=15,s=t+e,r=new ee,o=[0],a=-1,l=(L,B)=>B===1?0:B===2?L?n:-n:(L-1)*n,c=(L,B,b)=>L<=t||B<0?0:l(B,b)*(1-Math.cos(Math.PI*ve((L-t)/(e-40),0,1)))/2;os(r,-40,t,{});let h=[0,1,2].map(()=>new ee);[0,1,2].forEach(L=>os(h[L],t,s+30,{x:B=>c(B,L,3),masts:L===1})),ci(r,0,1,{wall:40});{let L=-s,B=4.6,b=2.2,I=new Ve;I.moveTo(-120,0),I.lineTo(120,0),I.lineTo(110,34),I.lineTo(-110,34),I.lineTo(-120,0);for(let g of[0,1,2]){let v=l(g,3),C=new xi;C.moveTo(v+B,0),C.lineTo(v+B,b);for(let N=0;N<=24;N++){let G=N/24*Math.PI;C.lineTo(v+Math.cos(G)*B,b+Math.sin(G)*B)}C.lineTo(v-B,0),C.lineTo(v+B,0),I.holes.push(C);let A=[];for(let N=0;N<=24;N++){let G=N/24*Math.PI;A.push([v+Math.cos(G)*B,b+Math.sin(G)*B,L+.05])}r.poly([[v+B,0,L+.05],...A,[v-B,0,L+.05]],.9);let O=new we(B,B,50,24,1,!0,-Math.PI/2,Math.PI);O.rotateX(Math.PI/2),O.rotateZ(Math.PI/2),O.rotateZ(Math.PI),O.translate(v,b,L-25),r.fill(O,E.black);let F=new jt(50,b);F.rotateY(Math.PI/2);for(let N of[-1,1]){let G=F.clone();G.translate(v+N*B,b/2,L-25),r.fill(G,E.black)}let U=new jt(2*B,2*B+b);U.translate(v,(2*B+b)/2,L-50),r.fill(U,E.black)}let m=new ii(I,24);m.translate(0,0,L),r.fill(m,E.n3),r.poly([[-120,0,L+.05],[-110,34,L+.05],[110,34,L+.05],[120,0,L+.05]],.5);for(let g=6;g<34;g+=6)r.seg([-118+g*.3,g,L+.06,118-g*.3,g,L+.06],.12);for(let g=0;g<7;g++){let v=[];for(let C=0;C<=40;C++){let A=C/40*Math.PI;v.push([Math.cos(A)*(130-g*14),34+Math.sin(A)*(14+g*4)*.5+g*3,L-20-g*12])}r.poly(v,.2)}r.solid(new qn(150,70,32,1,!0).scale(1,1,.5).translate(0,35,L-70),E.n2,0)}let u=t-40;r.box(.12,2.2,.12,2.6,1.1,-(u-3),E.n3,.8);let d=-(t-12);r.box(.4,7.6,.4,-5.2,3.8,d,E.n3,.85),r.box(.4,7.6,.4,5.2,3.8,d,E.n3,.85),r.box(11,.5,.5,0,7.5,d,E.n3,.85),r.box(.08,.6,.08,-3.4,6.95,d,E.n2,.6),r.box(.08,.6,.08,3.4,6.95,d,E.n2,.6);for(let L of[-1,1]){r.poly([[L*9,0,30],[L*9,0,-t+20],[L*48,0,-s+20]],.25);for(let B=0;B<26;B++){let b=20-B*13-K(B*3+L)*8,I=L*(16+K(B+L*7)*30)+(b<-t?L*20:0);if(b<-s+30)continue;let m=6+K(B*5)*7;r.solid(new qn(m*.35,m,7).translate(I,m/2+1,b),E.n3,.45),r.seg([I,0,b,I,1,b],.4)}}let f=h.map(L=>L.build(!0));i.add(r.build(!0),...f);let p=Te(1024,256,()=>{}),S=new Vt(new jt(6.4,1.6),new re({map:p,transparent:!0,toneMapped:!1,fog:!1}));S.position.set(0,6.3,d+.3),i.add(S);let x=[-3.4,3.4].map(L=>{let B=new ae,b=new ee;b.box(.8,.9,.3,0,0,0,E.black,.8),B.add(b.build(!1)),B.position.set(L,6.2,d+.2);let I=new Vt(new gi(.26,24),new re({color:E.n3,toneMapped:!1,fog:!1}));I.position.z=.16,B.add(I);let m=new Gr(new se().setFromPoints(Array.from({length:24},(v,C)=>Wt(Math.cos(C/24*Math.PI*2)*.27,Math.sin(C/24*Math.PI*2)*.27,.17))),new Rn({color:E.white,fog:!1}));B.add(m);let g=kn(2.4,0);return g.position.z=.3,B.add(g),i.add(B),{lamp:I,halo:g}}),_=[0,1,2].map(L=>{let B=Te(1024,256,()=>{}),b=new Vt(new jt(12,3),new re({map:B,transparent:!0,toneMapped:!1,fog:!1}));return b.position.set(l(L,3),13,-s+.2),i.add(b),{t:B,m:b}}),M=[];function y(){_.forEach(({t:m,m:g},v)=>{let C=o.indexOf(v);if(g.visible=C>=0,C<0)return;let A=m.userData.ctx,O=1024,F=256,U=a===C;A.clearRect(0,0,O,F),A.fillStyle=U?ot(E.royal):ot(E.bg,.92),A.fillRect(6,6,O-12,F-12),A.strokeStyle=ot(E.white),A.lineWidth=6,A.strokeRect(6,6,O-12,F-12),A.fillStyle=ot(E.white),A.font=`700 120px ${ue}`,A.textBaseline="middle",A.fillText(String(C+1),50,F/2+6),A.fillRect(150,40,4,F-80),A.font=`600 92px ${ue}`,A.fillText(M[C].toUpperCase(),190,F/2+6),m.needsUpdate=!0});let L=p.userData.ctx,B=1024,b=256;L.clearRect(0,0,B,b),L.fillStyle=ot(E.black),L.fillRect(0,0,B,b),L.strokeStyle=ot(E.white,.7),L.lineWidth=6,L.strokeRect(3,3,B-6,b-6);let I=o.length;o.forEach((m,g)=>{let v=B/2+l(m,3)/n*300,C=a===g;L.strokeStyle=C?ot(E.r2):ot(E.white,a<0?.55:.15),L.lineWidth=C?22:12,L.lineCap="round";let A=l(m,3)/n;L.beginPath(),L.moveTo(B/2,b-40),L.quadraticCurveTo(B/2,b/2,v,70),L.stroke(),L.beginPath(),L.moveTo(v-30-A*10,100),L.lineTo(v,58),L.lineTo(v+30-A*10,100),L.stroke(),L.fillStyle=C?ot(E.white):ot(E.white,.6),L.font=`700 44px ${ue}`,L.fillText(String(g+1),v+(A<0?-80:40)+0,120)}),p.needsUpdate=!0}let T=[[0,34],[1,34],[7.6,0]],P=7.6,D=bi(T),w={scene:i,L:s,hold:{at:P,kind:"pick"},get p(){return D},configure(L){M=L.slice();let B=M.length;o=B===1?[1]:B===2?[0,2]:[0,1,2],a=-1,D=bi([[0,34],[1,34],[P,0],[P+.01,0],[P+8.4,50]]),f.forEach((b,I)=>{b.visible=o.includes(I)}),y(),w.dist=D.s(P+8.4),w.dist},choose(L){a=L,y()},x(L){return a<0?0:c(L,o[a],3)},look(L,B){return[-(a<0?0:l(o[a],3))*.55*ge(P,P+3,L)*(1-ge(P+6,P+8,L)),1.5*ge(2,P,L)*(1-ge(P,P+3,L))]},update(L,B,b){let I=a<0;x.forEach(({lamp:m,halo:g})=>{m.material.color.set(I?E.n3:E.r2),g.material.opacity=I?0:.85+Math.sin(b*8)*.05}),I&&_.forEach(({m})=>{m.scale.setScalar(1+Math.sin(b*3)*.015)})},stopS:()=>D.s(P)};function R(){}return w}var Xh={tunnel:F_,junction:B_};function bs(i,t,e,n,s=.8){let r=t.map(c=>Wt(...c)),o=r.map(c=>c.clone().add(Wt(0,-e,0))),a=r.length,l=[];for(let c=1;c<a-1;c++)l.push(r[0],r[c],r[c+1],o[0],o[c+1],o[c]);for(let c=0;c<a;c++){let h=(c+1)%a;l.push(r[c],o[c],r[h],r[h],o[c],o[h])}i.solid(new se().setFromPoints(l),n,s,20)}function K0(i,t,e,n,s=.8){let r=t.map(([c,h])=>Wt(e/2,h,c)),o=t.map(([c,h])=>Wt(-e/2,h,c)),a=r.length,l=[];for(let c=1;c<a-1;c++)l.push(r[0],r[c],r[c+1],o[0],o[c+1],o[c]);for(let c=0;c<a;c++){let h=(c+1)%a;l.push(r[c],o[c],r[h],r[h],o[c],o[h])}i.solid(new se().setFromPoints(l),n,s,20)}function z_(){let i=new ae,t=new ae;i.add(t);let e=new ee,n=4.15,r=[[0,.04,-.35],[.5,.7,-.25],[1.4,1.3,-.12],[2.8,1.72,0],[4.6,1.88,0],[20,1.88,0],[36.5,1.88,0],[40,1.62,.25],[43.5,1.05,.75],[46.6,.32,1.25]].map(([u,d,f])=>pe(0,n+f,u-23.5,d,d*1.04,20,"z"));Ze(e,r,E.n3,{op:0,ringOps:r.map((u,d)=>d===0?0:d===2||d===4||d===7?.35:d===r.length-1?.8:0),verts:[0,5,10,15],vop:.75,capB:!0});for(let u of[-1,1]){e.box(.03,.28,31,u*1.9,n-.05,20.5-23.5,E.royal,0);let d=[];for(let f=5.6;f<37;f+=.53)Math.abs(f-9.5)<.6||Math.abs(f-27)<.6||d.push(u*1.885,n+.42,f-23.5,u*1.885,n+.66,f-23.5);e.seg(d,.55);for(let f of[3.6,9.5,27,38.5])e.poly([[u*1.89,n-.4,f-23.5-.45],[u*1.89,n+1.05,f-23.5-.45],[u*1.89,n+1.05,f-23.5+.45],[u*1.89,n-.4,f-23.5+.45]],.35,!0);for(let f=0;f<3;f++){let p=1.75+f*.42-23.5,S=u*(.55+f*.36);bs(e,[[S,n+1.08-f*.05,p],[S+u*.33,n+1-f*.07,p+.35],[S+u*.33,n+.72-f*.07,p+.42],[S,n+.76-f*.05,p+.06]],.02,E.black,.6)}}for(let u of[-1,1]){let d=n-1.35,f=n-1.35+19*.1;bs(e,[[u*1.6,d,15.8-23.5],[u*19,f,25.6-23.5],[u*19,f,27.4-23.5],[u*7,d+.5,24-23.5],[u*1.6,d,25.4-23.5]],.32,E.n4,.85);for(let M of[.3,.55,.78]){let y=u*an(3,18,M),T=an(24.6,27,M)-23.5,P=an(d,f,M)-.32;e.box(.22,.3,1.8,y,P-.1,T,E.n3,.6)}e.seg([u*7,d+.5+.01,24-23.5,u*18.6,f+.01,27.2-23.5],.4);let p=u*6,S=n-2.5,x=[[11.6,1.16],[12.2,1.2],[14.6,1.18],[16.6,.92],[17.4,.62]].map(([M,y])=>pe(p,S,M-23.5,y,y,20,"z"));Ze(e,x,E.n2,{op:0,ringOps:[.9,.4,0,.4,.8],verts:[0,5,10,15],vop:.5,capB:!0}),e.solid(new gi(1.05,20).translate(p,S,11.62-23.5),E.black,0),e.solid(new qn(.32,.7,12).rotateX(-Math.PI/2).translate(p,S,11.9-23.5),E.n4,.5),bs(e,[[p-.15,S+1.6,13.5-23.5],[p-.15,S+1.6,17.6-23.5],[p-.15,S+.9,16.8-23.5],[p-.15,S+.9,13.2-23.5]].map(([M,y,T])=>[M,y,T]),.01,E.n3,.5);let _=n+.9;bs(e,[[u*.8,_,39.4-23.5],[u*7.5,_+.5,44.6-23.5],[u*7.5,_+.5,45.9-23.5],[u*.8,_,44.8-23.5]],.2,E.n4,.85)}K0(e,[[36.5-23.5,n+1.7],[44.8-23.5,n+13.4],[46.9-23.5,n+13.4],[46.7-23.5,n+1.7]],.3,E.n4,.85),e.seg([0,n+4,43.2-23.5+.02,0,n+12.8,46.2-23.5],.35),t.add(e.build(!0));let o=[],a=(u,d,f,p,S)=>{for(let x of[-1,1])u.solid(new we(p,p,S,16).rotateZ(Math.PI/2).translate(d+x*(S/2+.06),p,f),E.black,.8,40)};for(let u of[-1,1]){let d=new ae;d.position.set(u*3.6,n-1.4,23.2-23.5);let f=new ee;f.box(.26,n-1.4-.9,.26,0,-(n-1.4-.9)/2,0,E.n2,.8);let p=new ee;p.box(.2,.2,2,0,.6,0,E.n2,.7),a(p,0,-.62,.56,.42),a(p,0,.62,.56,.42);let S=p.build(!0);S.position.y=-(n-1.4),d.add(f.build(!0),S),t.add(d),o.push({g:d,s:u,main:!0})}{let u=new ae;u.position.set(0,n-1.7,3.4-23.5);let d=new ee,f=new ee;d.box(.2,n-1.7-.42,.2,0,-(n-1.7-.42)/2,0,E.n2,.8),a(f,0,0,.42,.3);let p=f.build(!0);p.position.y=-(n-1.7),u.add(d.build(!0),p),t.add(u),o.push({g:u,s:0,main:!1})}let l=[-1,1].map(u=>{let d=kn(5,.9);return d.position.set(u*2.6,n-1.3,16.5-23.5),t.add(d),d}),c=[-1,1].map(u=>{let d=kn(3.5,0);return d.position.set(u*19.1,n-1.35+1.9,26.6-23.5),t.add(d),d}),h=kn(2.6,0);return h.position.set(0,n+2,20-23.5),t.add(h),{g:i,body:t,CY:n,pose(u,d){for(let p of o)p.g.rotation[p.main?"z":"x"]=p.main?-p.s*d*1.5:d*1.6;let f=u%1.2<.08;c.forEach(p=>{p.material.opacity=f?1:0}),h.material.opacity=(u+.5)%1<.12?.9:.1,l.forEach(p=>{p.material.opacity=.75+Math.sin(u*30)*.05})}}}function Q0(i){return(t,e=Wt(0,0,0),n=null)=>{let s=0;for(;s<i.length-2&&t>i[s+1][0];)s++;let r=i[Math.max(0,s-1)],o=i[s],a=i[s+1],l=i[Math.min(i.length-1,s+2)],c=ve((t-o[0])/(a[0]-o[0]),0,1),h=a[0]-o[0],u=a[1].clone().sub(r[1]).multiplyScalar(h/Math.max(.001,a[0]-r[0])),d=l[1].clone().sub(o[1]).multiplyScalar(h/Math.max(.001,l[0]-o[0])),f=c*c,p=f*c,S=2*p-3*f+1,x=p-2*f+c,_=-2*p+3*f,M=p-f;if(e.copy(o[1]).multiplyScalar(S).addScaledVector(u,x).addScaledVector(a[1],_).addScaledVector(d,M),t>i[i.length-1][0]){let y=i.length-1;e.copy(i[y][1]).addScaledVector(i[y][1].clone().sub(i[y-1][1]).divideScalar(i[y][0]-i[y-1][0]),t-i[y][0])}if(n){let y=6*f-6*c,T=3*f-4*c+1,P=-6*f+6*c,D=3*f-2*c;n.copy(o[1]).multiplyScalar(y).addScaledVector(u,T).addScaledVector(a[1],P).addScaledVector(d,D).divideScalar(h)}return e}}var J0=new Le,ql=Wt(0,0,0),Vh=Wt(0,0,0),fr=Wt(0,0,0);function Wh(i,t,e){fr.copy(t).normalize().negate(),ql.set(0,1,0).cross(fr).normalize(),Vh.copy(fr).cross(ql),ql.applyAxisAngle(fr,e),Vh.applyAxisAngle(fr,e),J0.makeBasis(ql,Vh,fr),i.quaternion.setFromRotationMatrix(J0)}function zi(i,t){let e=t.x-i.x,n=t.y-i.y,s=t.z-i.z,r=Math.hypot(e,s);return[Math.atan2(-e,-s)*180/Math.PI,Math.atan2(n,r)*180/Math.PI]}function H_(){let i=dr(924501,250,2600,330536,2768790,727630,10),t=new ee,e=1150;os(t,-40,e+40,{}),ci(t,0,1),ci(t,-e,-1);{let q=[];for(let nt=-30;nt>-e+20;nt-=6)q.push(-11,0,nt,-11,2.6,nt);t.seg(q,.35),t.poly([[-11,2.6,-30],[-11,2.6,-e+20]],.45),t.poly([[-11,1.3,-30],[-11,1.3,-e+20]],.2)}let n=-52,s=45,r=-40,o=-3200;t.box(s,.06,r-o,n,.03,(r+o)/2,857664,0),t.poly([[n-s/2,.08,r],[n-s/2,.08,o]],.8),t.poly([[n+s/2,.08,r],[n+s/2,.08,o]],.8);{let q=[];for(let nt=r-90;nt>o;nt-=50)q.push(n,.08,nt,n,.08,nt-30);t.seg(q,.75);for(let nt=0;nt<12;nt++){let bt=n-s/2+3+nt*3.6+(nt>=6?3:0);t.box(1.8,.02,30,bt,.08,r-22,E.white,0)}for(let nt of[r-160,r-310,r-460])for(let bt of[-1,1])for(let _t=0;_t<3;_t++)t.box(1.8,.02,22,n+bt*(6+_t*2.6),.08,nt,de(.35),0)}{let q=Te(256,512,(bt,_t,Rt)=>{bt.clearRect(0,0,_t,Rt),bt.fillStyle=ot(E.white,.85),bt.font=`700 250px ${ue}`,bt.textAlign="center",bt.save(),bt.translate(_t/2,Rt/2),bt.rotate(Math.PI),bt.fillText("27",0,90),bt.restore()}),nt=new Vt(new jt(14,28),new re({map:q,transparent:!0,depthWrite:!1}));nt.rotation.x=-Math.PI/2,nt.position.set(n,.1,r-75),i.add(nt)}let a=Cn(2*64+40,1.3,.85,!0);{let q=a.geometry.attributes.position.array,nt=0;for(let bt=0;bt<64;bt++)for(let _t of[-1,1])q[nt++]=n+_t*(s/2+1),q[nt++]=.5,q[nt++]=r-bt*60;for(let bt=0;bt<40;bt++)q[nt++]=n-s/2+bt%20*2.3,q[nt++]=.4,q[nt++]=r+(bt<20?1:-2)}i.add(a);let l=-160;t.poly([[l-11,.06,-100],[l-11,.06,-2600]],.4),t.poly([[l+11,.06,-100],[l+11,.06,-2600]],.4);{let q=[];for(let nt=-100;nt>-2600;nt-=16)q.push(l,.07,nt,l,.07,nt-8);t.seg(q,.4)}for(let q of[-400,-900,-1500])t.poly([[l+11,.06,q],[n-s/2,.06,q-60]],.35);{t.prism([[-310,-300],[-270,-300],[-270,-1100],[-310,-1100]],0,16,E.n3,.7,5.3,.2);let _t=[];for(let Rt=0;Rt<=16;Rt++){let Nt=Rt/16*Math.PI;_t.push([-290+Math.cos(Nt)*22,16+Math.sin(Nt)*7,-300])}t.poly(_t,.6);for(let Rt=-300;Rt>=-1100;Rt-=40){let Nt=_t.map(([it,xt])=>[it,xt,Rt]);t.poly(Nt,.25)}t.poly([[-268,16,-300],[-268,16,-1100]],.6),t.poly([[-312,16,-300],[-312,16,-1100]],.4),t.poly([[-290,23,-300],[-290,23,-1100]],.5);for(let Rt=3;Rt<15;Rt+=2.6)t.poly([[-290+20.05,Rt,-300],[-290+20.05,Rt,-1100]],.15);for(let Rt=0;Rt<6;Rt++){let Nt=-370-Rt*120;t.box(26,3,3,-256,6,Nt,E.n4,.6),t.box(2,6,2,-246,3,Nt,E.n2,.5);let it=new ee,xt=[];for(let[ft,et]of[[0,.1],[2,1.6],[6,1.9],[30,1.9],[36,.4]])xt.push(pe(0,4,ft-18,et,et,12,"z"));Ze(it,xt,E.n3,{op:0,ringOps:[0,.3,0,0,.6],verts:[0,3,6,9],vop:.5});for(let ft of[-1,1])bs(it,[[ft*1.5,2.8,-6],[ft*16,3.6,2],[ft*16,3.6,3.6],[ft*1.5,2.8,2]],.25,E.n4,.6);K0(it,[[12,5.5],[16.5,13],[18,13],[18,5.5]],.25,E.n4,.6);let St=it.build(!0);St.position.set(-220,0,Nt-4),St.rotation.y=Math.PI/2,i.add(St)}}{Ze(t,[pe(-255,0,-1250,6,6,12,"y"),pe(-255,40,-1250,3.8,3.8,12,"y"),pe(-255,44,-1250,5.5,5.5,12,"y")],E.n3,{op:.4,verts:[0,3,6,9],vop:.5});let bt=[pe(-255,44,-1250,7.2,7.2,12,"y"),pe(-255,47,-1250,8.6,8.6,12,"y"),pe(-255,50,-1250,8,8,12,"y"),pe(-255,51.5,-1250,5,5,12,"y")];Ze(t,bt,E.black,{op:.7,verts:[0,2,4,6,8,10],vop:.6}),t.seg([-255,51.5,-1250,-255,58,-1250],.8)}for(let[q,nt]of[[-300,-1500],[-300,-1620],[-300,-1740]]){let bt=[];for(let Nt=0;Nt<=14;Nt++){let it=Nt/14*Math.PI;bt.push([q+Math.cos(it)*36,Math.sin(it)*16+6,nt])}let _t=new Ve;_t.moveTo(-36,0),bt.forEach(([Nt,it])=>_t.lineTo(Nt-q,it)),_t.lineTo(-36,0);let Rt=new wn(_t,{depth:80,bevelEnabled:!1});Rt.rotateY(Math.PI/2),Rt.translate(q+40,0,nt),t.solid(Rt,E.n3,.4,30)}{let q=n+40,nt=-520;t.seg([q,0,nt,q,7,nt],.7),Ze(t,[pe(q+.2,6.8,nt,.5,.5,10,"x"),pe(q+3.2,6.4,nt+.3,.32,.32,10,"x")],E.white,{op:.4})}for(let q=0;q<8;q++)t.seg([n-9,2,r+30+q*30,n+9,2,r+30+q*30],.4);for(let q=0;q<160;q++){let nt=-1100+K(q)*1500,bt=-1400-K(q*3)*1400,_t=9+K(q*5)*10;t.solid(new qn(_t*.4,_t,6).translate(nt,_t/2,bt),E.n3,.25)}for(let q=0;q<14;q++)t.poly([[30,.05,-100-q*12],[80,.05,-100-q*12]],.2);i.add(t.build(!0));let c=z_();i.add(c.g);let h=bi([[0,46],[19,46],[22.5,62],[40,62]]),u=-24,d=q=>u+h.s(q),f=q=>140+36*q+1.5*q*q,p=q=>{let nt=q-9.2;return nt<=0?0:nt<1?4.5*nt*nt:4.5+9*(nt-1)+1*(nt-1)*(nt-1)},S=q=>ge(8,9.6,q)*10*Math.PI/180,x=(q,nt=Wt(0,0,0))=>nt.set(n,p(q),-f(q)),_=Cn(40,4,.18,!0);i.add(_);let M=new ae,y=q0();y.rotation.y=Math.PI/2,M.add(y),i.add(M);let T=kn(6,.95);T.position.set(0,.05,8.3),M.add(T);let P=kn(3,.9);P.position.set(0,.05,9.6),M.add(P);let D=12.6,w=q=>d(D+q),R=[[0,-12,24,-100],[.5,7,16,18],[1.15,2,20,125],[1.85,-32,40,205],[2.6,-88,84,255],[3.5,-148,145,272],[4.5,-196,214,258],[5.8,-228,300,222],[7.5,-240,410,170]].map(([q,nt,bt,_t])=>[q,Wt(nt,bt,-(w(q)+_t))]),L=Q0(R),B=q=>ge(1,1.9,q)*1.25+ge(4,5.5,q)*.2,b=[1.55,1.8,2.05,2.3,2.55,2.8],I=4,m=b.length*I,g=2.8,v=1.6,C=[],A=Wt(0,0,0),O=Wt(0,0,0);b.forEach((q,nt)=>{L(q,A,O);let bt=O.clone().normalize(),_t=Wt(0,1,0).cross(bt.clone().negate()).normalize(),Rt=Wt(0,-1,0);for(let Nt=0;Nt<I;Nt++){let it=Nt%2?1:-1,xt=34+(Nt>>1)*14,St=O.clone().multiplyScalar(.45).addScaledVector(_t,it*xt).addScaledVector(Rt,22+K(nt*9+Nt)*10);C.push({t0:q,p0:A.clone().addScaledVector(bt,-6),v0:St})}});let F=(q,nt,bt)=>{let _t=(1-Math.exp(-v*nt))/v;return bt.copy(q.p0).addScaledVector(q.v0,_t).add(Wt(0,-2.2*nt*nt,0))},U=Cn(m,7,1,!0);i.add(U);let N=new ss(m*14+40,924501);i.add(N.obj);let G=Wt(0,0,0),V=Wt(0,0,0),k=Wt(0,0,0),$=Wt(0,0,0),Q=Wt(0,0,0),lt=Wt(0,0,0);return{scene:i,p:h,L:e,START:u,x:()=>0,caption:[9.5,22],look(q){Q.set(0,rs,-d(q));let nt=zi(Q,x(q,lt).add(Wt(0,c.CY+2,8))),bt=q-D;L(bt,$);let _t=zi(Q,$),Rt=ge(.6,2.4,q)*(1-ge(D+.4,D+1.4,q)),Nt=ge(D+.4,D+1.4,q)*(1-ge(D+6.2,D+8.2,q)),it=ve(nt[0]*.78,0,36)*Rt+ve(_t[0]*.75,-10,34)*Nt,xt=ve(nt[1]*.7,-3,14)*Rt+ve(_t[1]*.62,0,21)*Nt;return[it,xt]},update(q){x(q,lt),c.g.position.copy(lt),c.g.rotation.set(S(q),0,0),c.pose(q,ge(11,14.5,q));let nt=_.geometry.attributes.position.array,bt=p(q)<3;for(let Nt=0;Nt<40;Nt++){let it=(q*1.4+K(Nt))%1,xt=Nt%2?1:-1;nt[Nt*3]=n+xt*6+(K(Nt*3)-.5)*4*it,nt[Nt*3+1]=bt?1.2+it*2:-50,nt[Nt*3+2]=lt.z+8+it*40}_.geometry.attributes.position.needsUpdate=!0;let _t=q-D;M.visible=_t>-.2&&_t<9,M.visible&&(L(_t,G,k),M.position.copy(G),Wh(M,k,B(_t)),T.material.opacity=.8+Math.sin(q*60)*.15,T.scale.setScalar(5.5+Math.sin(q*47)*.8));let Rt=U.geometry.attributes.position.array;if(N.begin(),C.forEach((Nt,it)=>{let xt=_t-Nt.t0;if(xt<0||xt>g+1.5){Rt[it*3+1]=-500;return}F(Nt,Math.min(xt,g),V),xt<g?(Rt[it*3]=V.x,Rt[it*3+1]=V.y,Rt[it*3+2]=V.z):Rt[it*3+1]=-500;let St=1-ge(g-.3,g+1.5,xt),ft=null;for(let et=0;et<=12;et++){let Tt=Math.max(0,xt-et*.12);F(Nt,Math.min(Tt,g),G);let gt=St*(1-et/12)*.75;if(ft&&N.add(ft.x,ft.y,ft.z,ft.a,G.x,G.y,G.z,gt),ft={x:G.x,y:G.y,z:G.z,a:gt},Tt<=0)break}}),U.geometry.attributes.position.needsUpdate=!0,U.material.size=7,_t>1.6&&_t<5)for(let Nt of[-1,1]){let it=null;for(let xt=0;xt<=10;xt++){let St=_t-xt*.06;L(St,G,k);let ft=k.normalize(),et=Wt(0,1,0).cross(ft.clone().negate()).normalize().applyAxisAngle(ft,-B(St));G.addScaledVector(et,Nt*4.3);let Tt=ge(1.6,2.2,St)*(1-ge(4.2,5,St))*(1-xt/10)*.55;it&&N.add(it.x,it.y,it.z,it.a,G.x,G.y,G.z,Tt),it={x:G.x,y:G.y,z:G.z,a:Tt}}}N.end()}}}function G_(i,t=E.r2){let e=i.clone(!0),n=new re({color:t,transparent:!0,opacity:.5,depthWrite:!1,blending:ns,fog:!1}),s=new Rn({color:E.white,transparent:!0,opacity:.5,depthWrite:!1,fog:!1});return e.traverse(r=>{r.isMesh?r.material=n:r.isLineSegments&&(r.material=s)}),e.userData.set=r=>{n.opacity=r*.45,s.opacity=r*.7,e.visible=r>.01},e}function k_(){let i=dr(792144,120,1100,462128,1714800,792656,6),t=new ee,e=480,n=163,s=-(n+62),r=34,o=23,a=.95,l=new ee,c=new ae,h=new ae;c.position.set(r,0,s),c.rotation.y=a,h.position.set(-r,0,-s),c.add(h),i.add(c);let u=v=>{v.x-=r,v.z-=s;let C=Math.cos(a),A=Math.sin(a),O=v.x*C+v.z*A,F=-v.x*A+v.z*C;return v.x=O+r,v.z=F+s,v};os(t,-40,e+40,{masts:!1}),ci(t,0,1),ci(t,-e,-1);{t.box(2,80,900,-70,40,-300,E.n2,.3);let C=[];for(let A=6;A<80;A+=6)C.push(-70+1.05,A,140,-70+1.05,A,-740);for(let A=140;A>-740;A-=6)C.push(-70+1.05,0,A,-70+1.05,80,A);t.seg(C,.08);for(let A of[22,44]){t.box(14,1.2,600,-62,A,-280,E.n3,.6);for(let O=0;O<26;O++){let F=0-O*22-K(O+A)*8,U=2.4+K(O*3+A)*1.6,N=5+K(O*7+A)*6;t.solid(new we(U,U,N,14).translate(-63,A+.6+N/2,F),O%3?E.n4:E.navy,.6),t.solid(new we(U*1.05,U*1.05,.8,14).translate(-63,A+.6+N+.4,F),E.royal,.5)}}}for(let v=0;v<7;v++){let C=-20+v%2*30,A=-40-v*80;t.seg([C,160,A,C,48,A],.4),Ze(t,[pe(C,48,A,.6,.6,14,"y"),pe(C,42,A,6,6,14,"y")],E.n3,{op:.6,verts:[0,7],vop:.4})}let d=Cn(7,18,.55,!0);{let v=d.geometry.attributes.position.array;for(let C=0;C<7;C++)v[C*3]=-20+C%2*30,v[C*3+1]=41,v[C*3+2]=-40-C*80}i.add(d);{l.box(22,6,46,r,3,s,E.n2,.6),l.box(22,24,40,r,6+24/2,s,E.n3,.85),l.box(22+1.2,1.2,40+1.2,r,30+.6,s,E.n4,.8),l.box(.2,12.4,24.4,o-.12,12.4,s,E.black,.8),l.box(.4,7,24,o-.2,24,s,E.n4,.75),l.box(.3,2.4,12,o-.45,24.2,s,E.black,.6),l.box(.5,.6,16,o-.7,26.4,s,E.white,.6);for(let O=0;O<3;O++)l.solid(new we(1.2,1.2,.7,20).rotateZ(Math.PI/2).translate(o-.35,9+O*3.6,s+16.2),E.n2,.8);for(let O=0;O<3;O++)l.seg([o-.72,9+O*3.6,s+16.2,o-.72,9.9+O*3.6,s+16.2-.4+O*.3],.95);l.solid(new we(2,2,26,16).translate(r+4,43,s-12),E.n2,.6)}let f=Te(512,256,(v,C,A)=>{v.fillStyle=ot(E.black),v.fillRect(0,0,C,A),v.strokeStyle=ot(E.white,.6),v.lineWidth=6,v.strokeRect(4,4,C-8,A-8),v.fillStyle=ot(E.white),v.font=`600 120px ${ue}`,v.textAlign="center",v.fillText("150\xB0C",C/2,150),v.font=`500 34px ${ue}`,v.fillStyle=ot(E.white,.6),v.fillText("MACARONS \xB7 14 MIN",C/2,215)});{let v=new Vt(new jt(9,4.5),new re({map:f,toneMapped:!1}));v.rotation.y=-Math.PI/2,v.position.set(o-.32,20.2,s+16.2),h.add(v)}{let C=s-52;Ze(t,Array.from({length:8},(A,O)=>{let F=O/7*Math.PI/2;return pe(32,12-Math.cos(F)*12,C,3+Math.sin(F)*13,3+Math.sin(F)*13,28,"y")}),E.n4,{op:0,ringOps:[0,0,0,.3,0,0,0,.9],verts:[0,7,14,21],vop:.3,capB:!1});for(let A=0;A<8;A++){let O=A*Math.PI/8,F=[];for(let U=0;U<=16;U++){let N=U/16;F.push([36+Math.cos(O)*Math.sin(N*Math.PI)*3.4,8+N*14,C-4+Math.sin(O)*Math.sin(N*Math.PI)*3.4])}t.poly(F,.75)}t.solid(new we(.9,.9,16,12).translate(36,30,C-4),E.n2,.7)}let p=(v,C,A,O,F)=>{let U=new ee;S(U,F);let N=U.build(!0);N.scale.setScalar(O),N.position.set(v,C,A),i.add(N)};{let C=s-86;for(let A of[4,11,18])t.box(12,.4,30,14,A,C,E.n3,.7);for(let[A,O]of[[-5.6,-14.6],[5.6,-14.6],[-5.6,14.6],[5.6,14.6]])t.box(.5,18.6,.5,14+A,9.3,C+O,E.n2,.7);for(let A of[4.2,11.2,18.2])for(let O=0;O<4;O++)for(let F=0;F<2;F++)p(14-2.8+F*5.6,A,C-10.5+O*7,120,[E.r2,E.n4,E.white,E.royal][(O+F+A)%4|0])}i.add(t.build(!0)),h.add(l.build(!0));function S(v,C){let O=[[.001,.016],[.012,.0155],[.019,.0135],[.0215,.0105],[.022,.009]],F=(U,N)=>{let G=O.map(([V,k])=>pe(0,U+N*(k-.009),0,V,V,22,"y"));Ze(v,(N>0,G.slice().reverse()),C,{op:0,ringOps:G.map((V,k)=>k===G.length-1?.6:k===1?.2:0),capB:!1})};F(.0115,1),F(0,-1),v.solid(new we(.021*1.05,.021*1.02,.0026,22).translate(0,.0103,0),de(.75),.55),v.solid(new we(.021*.9,.021*.9,.0062,22).translate(0,.0062,0),E.white,0),v.solid(new we(.021*1.02,.021*1.05,.0026,22).translate(0,.0021,0),de(.75),.55)}let x=new ae;x.position.set(o-.3,6.2,s),h.add(x);{let v=new ee;v.box(.6,12.4,24.4,-.3,6.2,0,E.n4,.9),v.box(.2,6.6,15,-.65,7,0,E.black,.8);for(let C of[-9,9])v.box(1.4,.5,.5,-1.1,11.3,C,E.n2,.8);v.box(.6,.7,19,-1.9,11.3,0,E.white,.8),v.seg([-.76,4,-7,-.76,10,-3,-.76,4,2,-.76,8,6],.25),x.add(v.build(!0))}let _=kn(26,0);_.position.set(o+4,12,s),h.add(_);let M=kn(14,.5);M.position.set(o-1.2,13.2,s),h.add(M);let y=Cn(120,3.4,.35,!0);h.add(y);let T=new ae;i.add(T);{let v=new ee;S(v,E.r2);let C=v.build(!0);C.scale.setScalar(190),T.add(C);let A=new ee,O=.0278*190,F=1.7;A.solid(new we(F,F,.35,32).translate(0,O+.1,0),E.white,.9),A.poly(pe(0,O+.29,0,F*.84,F*.84,32,"y"),.3,!0),A.solid(new we(F*.82,F*.82,.05,32).translate(0,O+.29,0),de(.95),0);let U=[];for(let G=0;G<9;G++){let V=G/9*Math.PI*2;U.push(Math.cos(V)*.18,O+.33,Math.sin(V)*.18,Math.cos(V)*F*.78,O+.33,Math.sin(V)*F*.78)}A.seg(U,.95),A.poly(pe(0,O+.33,0,.18,.18,12,"y"),.9,!0);let N=A.build(!0);N.rotation.z=.12,T.add(N)}let P=Cn(40,1.2,.9,!0);i.add(P);let D=9,w=[[0,34],[2,34],[D,0],[D+7.5,0],[D+15,48],[60,48]],R=bi(w),L=-24,B=v=>L+R.s(v),b=Wt(0,0,0),I=Wt(0,0,0),m=Wt(-1.5,8.2,-(n+30)),g=(v,C)=>{let A=u(Wt(r-2,8.3,s)),O=u(Wt(o-6,10.5,s));if(v<1.3)return C.copy(A);if(v<2.6)return C.lerpVectors(A,O,ge(1.3,2.6,v));if(v<4.4){let F=ge(2.6,4.4,v);return C.lerpVectors(O,m,F),C.y+=Math.sin(F*Math.PI)*4,C}return C.copy(m),C.y+=Math.sin((v-4.4)*1.6)*.35,C.x+=ge(7.5,11,v)*5,C.y+=ge(7.5,11,v)*6,C};return{scene:i,p:R,L:e,START:L,x:()=>0,hold:{at:D,kind:"action",text:"Open the oven"},caption:[D+1.6,D+13],look(v){b.set(0,rs,-B(v));let C=zi(b,u(Wt(o,14,s))),A=v-D;g(Math.max(0,A),I);let O=zi(b,I),F=ge(2.5,D-.5,v)*(1-ge(D+2.4,D+4.2,v)),U=ge(D+2.4,D+4.2,v)*(1-ge(D+9,D+11.5,v));return[ve(C[0],-24,0)*.8*F+ve(O[0],-20,20)*.7*U,ve(C[1],0,14)*.8*F+ve(O[1],0,24)*.75*U]},update(v,C,A){let O=v-D,F=O<=0?0:ge(0,1.2,O)-Math.sin(ve((O-1.2)/.5,0,1)*Math.PI)*.04;x.rotation.z=F*Math.PI/2*.96,_.material.opacity=ve(F,0,1)*(.85+Math.sin(A*5)*.05),M.material.opacity=(1-ve(F*2,0,1))*(.45+Math.sin(A*2.3)*.08);let U=y.geometry.attributes.position.array;for(let V=0;V<120;V++){let k=(A*.35+K(V))%1;if(O<.6||O>12){U[V*3+1]=-100;continue}U[V*3]=o-2-k*6-K(V*3)*3,U[V*3+1]=17+k*16+Math.sin(k*6+V)*1.2,U[V*3+2]=s-10+K(V*7)*20+Math.sin(k*4+V)*2}y.geometry.attributes.position.needsUpdate=!0,y.material.opacity=.32*ge(.5,1.5,O)*(1-ge(9,12,O)),g(Math.max(0,O),I),T.position.copy(I);let N=ge(2.6,4.4,O);T.rotation.set(.42*N+Math.sin(O*1.3)*.04*N,O>0?(O-2.6)*.5*N:0,-.18*N),T.visible=O>.9;let G=P.geometry.attributes.position.array;for(let V=0;V<40;V++){let k=K(V)*Math.PI*2+A*.4,$=5+K(V*3)*2.5,Q=O>4.2&&O<11;G[V*3]=I.x+Math.cos(k)*$,G[V*3+1]=Q?I.y+Math.sin(k*2+A)*2.2:-100,G[V*3+2]=I.z+Math.sin(k)*$*.4}P.geometry.attributes.position.needsUpdate=!0,P.material.opacity=.5+Math.sin(A*9)*.4}}}function V_(){let i=dr(1056350,140,1500,396332,2834328,1517162,8),t=new ee,e=660;os(t,-40,e+40,{}),ci(t,0,1,{hill:E.n3}),ci(t,-e,-1,{hill:E.n3});for(let b of[-1,1]){let I=[];for(let m=-20;m<=e+20;m+=10)I.push([b*(5.2+Math.sin(m*.05)*.5),.6+Math.sin(m*.11+b)*.3,-m]);t.poly(I,.35)}let n=b=>Math.abs(b)<12?0:(Math.abs(b)-12)*.36;for(let b of[-1,1]){let I=[];for(let g=0;g<12;g++){let v=b*(12+g*12),C=b*(12+(g+1)*12);I.push(v,n(v),60,C,n(C),60,v,n(v),-e-60,C,n(C),60,C,n(C),-e-60,v,n(v),-e-60)}let m=new se;m.setAttribute("position",new Qt(I,3)),t.fill(m,1780854);for(let g=16;g<150;g+=8)t.poly([[b*g,n(b*g)+.05,60],[b*g,n(b*g)+.05,-e-60]],g%24?.07:.16)}let s=(b,I,m)=>{let g=n(b);for(let v=0;v<4;v++){let C=g+m*(.16+v*.2),A=m*(.32-v*.065);t.solid(new qn(A,m*.36,8).translate(b,C+m*.18,I),v%2?E.n2:E.n3,.55),t.poly(pe(b,C+.02,I,A*1.02,A*1.02,8,"y"),.65,!0)}t.box(m*.04,m*.18,m*.04,b,g+m*.09,I,E.black,.4)};for(let b=0;b<230;b++){let I=b%2?1:-1,m=30-K(b*1.3)*(e+120),g=b%3!==0,v=I*(g?7+K(b*2.1)*9:18+K(b*2.7)*90);Math.abs(m+316)<40&&g||s(v,m,(g?7:9)+K(b*3.3)*8)}for(let b=0;b<14;b++){let I=-1.4+b/13*2.8,m=1300+K(b)*500,g=Math.sin(I)*m,v=-Math.cos(I)*m-400,C=320+K(b*3)*420,A=380+K(b*5)*300,O=[[g-A,0,v],[g-A*.35,C*.62,v],[g-A*.08,C,v],[g+A*.22,C*.74,v],[g+A,0,v]],F=[];for(let V=1;V<4;V++)F.push(...O[0],...O[V],...O[V+1]);let U=new se;U.setAttribute("position",new Qt(F,3)),t.fill(U,b%2?E.n3:E.n2),t.poly(O,.6);let N=[[g-A*.35+A*.16,C*.62+C*.38*.3,v+1],[g-A*.08,C,v+1],[g+A*.22-A*.1,C*.74+C*.26*.35,v+1]],G=new se;G.setAttribute("position",new Qt([...N[0],...N[1],...N[2]],3)),t.fill(G,13227007),t.poly(N,.5)}let r=14,o=-298;{t.solid(new se().setFromPoints([Wt(r,2.4,o-3),Wt(r,2.4,o+3),Wt(r+9,n(r+9),o+3),Wt(r,2.4,o-3),Wt(r+9,n(r+9),o+3),Wt(r+9,n(r+9),o-3),Wt(r,0,o-3),Wt(r,2.4,o-3),Wt(r,2.4,o+3),Wt(r,0,o-3),Wt(r,2.4,o+3),Wt(r,0,o+3)]),13227007,.7,10);for(let I of[o-4,o+4])t.seg([r-1,0,I,r-1,2.2,I],.7)}let a=-150,l=b=>26+b*.12,c=[-160,-95,-35,30,95,160];for(let b of c){let I=n(b);t.box(.9,l(b)-I+1,.9,b,(I+l(b))/2,a,E.n3,.8),t.box(1,.5,8,b,l(b)+.8,a,E.n4,.8);for(let m of[-3.5,3.5])t.solid(new we(.5,.5,.3,12).rotateZ(Math.PI/2).translate(b,l(b)+.6,a+m),E.n2,.7)}for(let b of[-3.5,3.5])t.poly([[-160,l(-160)+.2,a+b],[160,l(160)+.2,a+b]],.75);i.add(t.build(!0));let h=[];for(let b=0;b<16;b++){let I=new ee;I.seg([0,0,0,0,-3.2,0],.8),I.box(1.8,.15,.7,0,-3.3,.1,E.n4,.8),I.box(1.8,.9,.12,0,-2.85,.45,E.n4,.7),I.seg([-.9,-3,-.4,.9,-3,-.4],.6);let m=I.build(!0);i.add(m),h.push({o:m,k:b})}let u=Y0();u.scale.setScalar(2.1),i.add(u);let d=Cn(220,1,.85,!0);i.add(d);let f=Cn(700,.35,.85,!0);i.add(f);let p=new ss(120,1056350);i.add(p.obj);let S=[[0,40],[2,40],[8,15],[15.5,15],[21.5,50],[60,50]],x=bi(S),_=-24,M=b=>_+x.s(b),y=10.6,T=-17,P=12.5,D=Wt(70,n(70)+.1,o),w=Wt(r,2.4,o),R=(b,I)=>{let m=b-y;if(m<0){let F=ve(1+m/3.4,0,1);return I.lerpVectors(D,w,F*F)}let g=2.4+P*m-4.9*m*m,v=r+T*m,C=n(v);if(g>C)return I.set(v,g,o-m*2);let A=(P+Math.sqrt(P*P+4*4.9*2.4-0))/9.8,O=r+T*A;return I.set(v,Math.max(C,0)+.02,o-m*2)},L=Wt(0,0,0),B=Wt(0,0,0);return{scene:i,p:x,L:e,START:_,x:()=>0,caption:[y-3,y+7],look(b){L.set(0,rs,-M(b)),R(b,B);let I=zi(L,B.clone().add(Wt(0,1.5,0))),m=ge(y-3.2,y-1.6,b)*(1-ge(y+2.6,y+4.2,b)),g=zi(L,Wt(0,l(0),a)),v=ge(1.5,3.5,b)*(1-ge(5.5,7.5,b));return[ve(I[0],-40,40)*.8*m,ve(I[1],-2,16)*.8*m+ve(g[1],0,14)*.6*v]},update(b,I,m){h.forEach(F=>{let U=(m*.012+F.k/16)%1,N=U<.5,G=N?U*2:(U-.5)*2,V=N?-160+320*G:160-320*G;F.o.position.set(V,l(V)+.2,a+(N?-3.5:3.5))}),R(b,B),u.position.copy(B);let g=b-y,v=g>0&&B.y>n(B.x)+.05;u.rotation.set(0,-Math.PI/2+(g>0?ge(.1,2.1,g)*Math.PI*2:0),v?Math.sin(ve(g/2.2,0,1)*Math.PI)*.35:0,"YXZ");let C=d.geometry.attributes.position.array;for(let F=0;F<220;F++){let U=F<110?y:y+2.55,N=F<110?w:Wt(r+T*2.55,n(r+T*2.55),o-5),G=b-U-K(F)*.15;if(G<0||G>1.6){C[F*3+1]=-100;continue}let V=(F<110?T*.5:T*.7)+(K(F*3)-.5)*10,k=4+K(F*5)*7,$=(K(F*7)-.5)*8;C[F*3]=N.x+V*G,C[F*3+1]=Math.max(N.y+k*G-4.9*G*G,-100),C[F*3+2]=N.z+$*G}d.geometry.attributes.position.needsUpdate=!0;let A=-M(b),O=f.geometry.attributes.position.array;p.begin();for(let F=0;F<700;F++){let U=(K(F)-.5)*60,N=((K(F*3)*30-m*(1.2+K(F*5)))%30+30)%30,G=-110+(K(F*7)*120+I)%120,V=A+G;O[F*3]=U,O[F*3+1]=N,O[F*3+2]=V,F<120&&p.add(U,N,V,0,U,N,V+x.v(b)*.05,.35)}f.geometry.attributes.position.needsUpdate=!0,p.end()}}}function W_(){let i=new ae,t=new ae;i.add(t);let e=new ee,n=(f,p,S,x=E.n3,_=.75)=>{let M=Wt(...f),y=Wt(...p),T=M.distanceTo(y),P=new we(S,S*.88,T,10);P.translate(0,T/2,0),P.applyQuaternion(new tn().setFromUnitVectors(Wt(0,1,0),y.clone().sub(M).normalize())),P.translate(M.x,M.y,M.z),e.solid(P,x,_,40)};n([-.12,.98,0],[-.16,.52,-.14],.085,E.n4),n([-.16,.52,-.14],[-.15,.1,0],.07,E.n4),n([.12,.98,0],[.15,.54,.12],.085,E.n4),n([.15,.54,.12],[.16,.12,.28],.07,E.n4),e.box(.13,.12,.3,-.15,.06,-.06,E.black,.8),e.box(.13,.03,.3,-.15,0,-.06,E.royal,.6),e.box(.13,.12,.3,.16,.08,.24,E.black,.8);let s=[[.92,.17,.12],[1.05,.16,.11],[1.25,.19,.12],[1.42,.22,.13],[1.5,.12,.09]].map(([f,p,S])=>pe(0,f,0,p,S,14,"y"));Ze(e,s,E.n3,{op:0,ringOps:[.5,0,0,.4,0],verts:[0,7],vop:.45}),e.box(.36,.05,.26,0,.98,0,E.black,.7),e.box(.03,.48,.02,0,1.2,-.125,E.royal,0);for(let f of[-1,1]){let p=new ze(.2,.05,.24);p.rotateZ(-f*.45),p.translate(f*.24,1.47,0),e.solid(p,E.r2,.9)}for(let f of[-1,1])n([f*.22,1.42,0],[f*.26,1.2,-.22],.055,E.n4),n([f*.26,1.2,-.22],[f*.18,1.28,-.5],.048,E.n4),e.box(.06,.07,.07,f*.18,1.28,-.52,E.black,.8),e.box(.05,.08,.2,f*.18,1.33,-.6,E.black,.85),e.box(.052,.02,.16,f*.18,1.37,-.6,E.royal,.7),e.box(.04,.1,.04,f*.18,1.25,-.55,E.black,.7);let r=[];for(let f=0;f<=7;f++){let p=-Math.PI/2+f/7*Math.PI,S=Math.cos(p)*.13+.004;r.push(pe(0,1.66+Math.sin(p)*.15,0,S,S*1.08,16,"y"))}Ze(e,r,E.n4,{op:0,ringOps:r.map((f,p)=>p===3?.5:0),verts:[4,12],vop:.35}),e.box(.035,.17,.02,0,1.67,-.135,E.white,0),t.add(e.build(!0));let o=kn(.45,.9);o.position.set(0,1.67,-.16),t.add(o);let a=14,l=new se;l.setAttribute("position",new Je(new Float32Array(a*2*3),3));let c=[];for(let f=0;f<a-1;f++){let p=f*2;c.push(p,p+1,p+2,p+1,p+3,p+2)}l.setIndex(c);let h=new Vt(l,new re({color:E.royal,side:We}));h.frustumCulled=!1,i.add(h);let u=new $i(new se().setAttribute("position",new Je(new Float32Array(a*3),3)),new Rn({color:E.white,transparent:!0,opacity:.8}));u.frustumCulled=!1,i.add(u);let d=[-1,1].map(f=>{let p=kn(1.1,0);return p.position.set(f*.18,1.33,-.75),t.add(p),p});return{g:i,body:t,flashes:d,scarf(f,p){let S=l.attributes.position.array,x=u.geometry.attributes.position.array,_=1.5+ve(p,0,1)*.6;for(let M=0;M<a;M++){let y=M/(a-1),T=.12+y*_,P=Math.sin(f*9-y*6)*.12*y*(.4+p),D=1.5-y*(.5-p*.35)+P*.6,w=.06+Math.sin(f*5-y*4)*.08*y;S[M*6]=w,S[M*6+1]=D+.06,S[M*6+2]=T,S[M*6+3]=w+P*.3,S[M*6+4]=D-.06,S[M*6+5]=T,x[M*3]=w,x[M*3+1]=D+.06,x[M*3+2]=T}l.attributes.position.needsUpdate=!0,u.geometry.attributes.position.needsUpdate=!0}}}function X_(){let i=dr(726086,90,900,264224,1320042,660548,4),t=new ee,e=520;os(t,-40,e+40,{masts:!1}),ci(t,0,1),ci(t,-e,-1);for(let b of[-1,1]){t.box(6,.3,e+80,b*7,.15,-e/2,E.n2,.4);let I=20,m=0;for(;I>-e-20;){let g=16+K(m*3+b)*18,v=18+K(m*5+b)*40,C=b*11,A=b*(25+K(m*7)*10);t.prism([[C,I],[A,I],[A,I-g],[C,I-g]],0,v,m%2?E.n3:E.n2,.7,3.4,.14);let O=[];for(let F=I-2;F>I-g+1;F-=2.2)O.push(C+.02*b,4,F,C+.02*b,v-1,F);t.seg(O,.08),t.box(2.2,.25,g-1,C-b*1.1,4.2,I-g/2,E.royal,.7),I-=g+1.5,m++}}for(let b=-10;b>-e;b-=24){let I=[];for(let m=0;m<=10;m++){let g=m/10;I.push([-11+22*g,14-Math.sin(g*Math.PI)*1.2,b])}t.poly(I,.3)}i.add(t.build(!0));let n=["ARCADE","PLAY","\u6E38\u620F","LEVEL 7","PRESS START","HIGH SCORE","1UP","GG","CONTINUE?","\u5BF9\u6218","COMBO x12","READY"];for(let b=0;b<22;b++){let I=b%2?1:-1,m=-30-b*22-K(b)*8,g=n[b%n.length],v=b%4===1,C=Te(v?192:768,v?640:192,(N,G,V)=>{N.fillStyle=ot(E.black,.9),N.fillRect(0,0,G,V),N.strokeStyle=ot(b%3?E.r2:E.white),N.lineWidth=10,N.strokeRect(8,8,G-16,V-16),N.fillStyle=ot(b%3?E.white:E.r2),N.textAlign="center",N.textBaseline="middle",v?(N.font=`700 92px ${ue}`,[...g.replace(/ .*/,"").slice(0,5)].forEach((k,$,Q)=>N.fillText(k,G/2,V/2+($-(Q.length-1)/2)*110))):(N.font=`700 ${g.length>8?84:110}px ${ue}`,N.fillText(g,G/2,V/2+6))},{aniso:4}),A=v?3:12,O=v?10:3,F=new Vt(new jt(A,O),new re({map:C,toneMapped:!1,fog:!0}));F.position.set(I*10.6,v?12:7.6+b%3*5,m),F.rotation.y=-I*Math.PI/2,i.add(F);let U=kn(v?9:14,.12);U.position.copy(F.position).add(Wt(-I*.5,0,0)),i.add(U)}let s=1.75,r=W_();r.g.scale.setScalar(s),i.add(r.g);let o=kn(3.2,.13);o.position.set(0,1.1,.25),r.body.add(o);let a=[0,1,2,3].map(()=>{let b=G_(r.body);return b.scale.setScalar(s),b.traverse(I=>{I.isSprite&&(I.visible=!1)}),i.add(b),b}),l=new ss(80,726086);i.add(l.obj);let c=Cn(160,.5,.9,!0);i.add(c);let h=new ss(60,726086);i.add(h.obj);let u=[[0,30],[2,30],[6.5,6],[13.8,6],[19,42],[60,42]],d=bi(u),f=-24,p=b=>f+d.s(b),S=5.6,x=b=>-p(b),_=1.7,M=[[S,-5.2,9,.3],[S+.13,3,13,.3],[S+.95,5,25,_],[S+4.75,3.6,15,.3],[S+5.05,2.4,38,.3],[S+5.3,1.2,70,.3]].map(([b,I,m,g])=>[b,I,x(b)-m,g]);{let b=M[2][2],I=new ee;I.box(2.6,_,2.6,5,_/2,b,E.n2,.85),I.box(2.9,.12,2.9,5,_,b,E.royal,.8);let m=Te(512,128,(v,C,A)=>{v.fillStyle=ot(E.black),v.fillRect(0,0,C,A),v.fillStyle=ot(E.white),v.font=`700 64px ${ue}`,v.textAlign="center",v.textBaseline="middle",v.fillText("TOKENS",C/2,A/2+4)}),g=new Vt(new jt(2.2,.55),new re({map:m,toneMapped:!1}));g.position.set(5,_*.62,b+1.31),i.add(g),i.add(I.build(!0))}let y=.11;function T(b,I){if(b<M[0][0])return null;for(let m=M.length-1;m>=0;m--){let[g,v,C]=M[m];if(b>=g){let A=M[m][3];if(m===M.length-1)return b<g+.12?I.set(v,A,C):null;let[O,F,U,N]=M[m+1];if(b>O-y){let V=ge(O-y,O,b);return I.set(an(v,F,V),an(A,N,V),an(C,U,V))}let G=ge(g,g+.35,b);return I.set(v+(m===1?.8*G:0),A,C-(m===1?1.6*G:0))}}return null}let P=S+1.85,D=S+3.9,w=[];for(let b=0,I=P+.12;I<D;I+=.085,b++)w.push({t:I,c:b%3===0,s:b%2?1:-1,u:(K(b*3)-.5)*1.3,v:.18+K(b*5)*.55,done:!1});let R=Wt(0,0,0),L=Wt(0,0,0),B=b=>b<S+1.15?0:b<P?-ge(S+1.15,P-.1,b)*Math.PI:b<D+.2?-Math.PI:-Math.PI-ge(D+.2,D+.6,b)*Math.PI;return{scene:i,p:d,L:e,START:f,x:()=>0,caption:[S+.6,S+7],hits:w,look(b){if(L.set(0,rs,x(b)),!T(b,R))return[0,0];let m=zi(L,R.clone().add(Wt(0,1.2*s,0))),g=ge(S-.2,S+.4,b)*(1-ge(S+5,S+6.2,b));return[ve(m[0],-30,30)*.7*g,ve(m[1],-4,6)*.5*g]},update(b,I,m){let g=T(b,R);r.g.visible=!!g;let v=M.some(([O],F)=>F>0&&b>O-y&&b<O);g&&(r.g.position.copy(R),r.g.rotation.y=B(b),r.body.visible=!v),r.scarf(m,v?1:b>P&&b<D?.25:.5),a.forEach((O,F)=>{O.userData.set(0)}),l.begin();let C=c.geometry.attributes.position.array,A=0;for(M.forEach(([O,F,U,N],G)=>{if(!G)return;let[,V,k,$]=M[G-1],Q=b-(O-y);if(Q<0||Q>.45)return;let lt=1-ge(.02,.4,Q);for(let q=0;q<4;q++){let nt=(q+1)/5,bt=a[q];bt.userData.used===G&&Q>.6||(bt.position.set(an(V,F,nt),an($,N,nt),an(k,U,nt)),bt.rotation.y=B(O-y),bt.userData.set(lt*lt*(.15+nt*.4)))}for(let q of[.6,1.1,1.5])l.add(V,q*s+$,k,0,F,q*s+N,U,lt*.95);for(let q=0;q<40&&A<160;q++,A++){let nt=K(q+G*50);C[A*3]=an(V,F,nt)+(K(q*3)-.5)*.8,C[A*3+1]=an($,N,nt)+.3+K(q*7)*2.2+Q*.8,C[A*3+2]=an(k,U,nt)+(K(q*5)-.5)*.8}});A<160;A++)C[A*3+1]=-100;c.geometry.attributes.position.needsUpdate=!0,l.end(),h.begin(),L.set(0,rs,x(b)),r.flashes.forEach(O=>{O.material.opacity=0});for(let O of w){let F=b-(O.t-.09);if(F<0||F>.09)continue;let U=r.flashes[O.s>0?1:0];U.material.opacity=1,U.scale.setScalar(.9+K(O.t*10)*.6);let N=Wt(O.s*.18,1.33,-.75).multiplyScalar(s).applyAxisAngle(Wt(0,1,0),B(b)).add(R),G=Wt(L.x+O.u*.9,L.y-.2+O.v*.5,L.z-1.3),V=F/.09,k=N.clone().lerp(G,Math.max(0,V-.25)),$=N.clone().lerp(G,V);h.add(k.x,k.y,k.z,.2,$.x,$.y,$.z,1)}h.end()}}}function q_(){let i=new ae,t=new ee;bs(t,[[0,.35,-7.5],[5.2,.1,3.2],[3.2,.1,4.2],[-3.2,.1,4.2],[-5.2,.1,3.2]],.5,E.n3,.85),Ze(t,[pe(0,.4,-6.6,.05,.05,8,"z"),pe(0,.55,-3,.9,.55,8,"z"),pe(0,.55,2.4,1.1,.6,8,"z"),pe(0,.4,4.2,.8,.4,8,"z")],E.n4,{op:0,ringOps:[0,.5,.5,.7],verts:[0,2,6],vop:.6}),Ze(t,[pe(0,.9,-3.2,.05,.05,10,"z"),pe(0,1.15,-2.2,.48,.36,10,"z"),pe(0,1.1,-.6,.5,.36,10,"z"),pe(0,.95,.4,.2,.1,10,"z")],E.black,{op:0,ringOps:[0,.6,.6,0],verts:[2],vop:.6});for(let n of[-1,1]){let s=n*2.6;Ze(t,[pe(s,.3,-1.6,.35,.35,12,"z"),pe(s,.3,-1,.62,.62,12,"z"),pe(s,.3,3.6,.62,.62,12,"z"),pe(s,.3,4.4,.5,.5,12,"z")],E.n2,{op:0,ringOps:[.6,.4,.4,.8],verts:[0,3,6,9],vop:.5}),t.solid(new we(.08,.1,3.2,8).rotateX(Math.PI/2).translate(s,.75,-3),E.n4,.8),t.box(.12,.08,2.6,n*3.9,.16,2.4,E.royal,.5),bs(t,[[n*5,.12,2.7],[n*5.1,1.2,3.6],[n*5.1,1.2,4.1],[n*5,.12,4.1]],.08,E.n4,.7)}i.add(t.build(!0));let e=[-1,1].map(n=>{let s=kn(3.2,.9);return s.position.set(n*2.6,.3,4.7),i.add(s),s});return{g:i,glows:e,guns:[Wt(-2.6,.75,-4.7),Wt(2.6,.75,-4.7)]}}function Y_(){let i=dr(660032,200,2400,132122,1713008,726086,10),t=new ee,e=560;os(t,-40,e+40,{}),ci(t,0,1),ci(t,-e,-1);let n=Cn(900,2.2,.9,!0);{let b=n.geometry.attributes.position.array;for(let I=0;I<900;I++){let m=K(I)*Math.PI*2,g=.06+K(I*3)*1.3,v=3600;b[I*3]=Math.cos(m)*Math.cos(g)*v,b[I*3+1]=Math.sin(g)*v,b[I*3+2]=Math.sin(m)*Math.cos(g)*v-600}n.material.fog=!1}i.add(n);{let b=new ee,I=Wt(900,820,-3e3);b.solid(new en(300,32,20).translate(I.x,I.y,I.z),E.n3,0),b.poly(pe(I.x,I.y,I.z,300,300,64,"z"),.6,!0);for(let g of[430,470,520]){let v=pe(0,0,0,g,g*.22,96,"z").map(([C,A])=>{let F=C*Math.cos(-.3)-A*Math.sin(-.3),U=C*Math.sin(-.3)+A*Math.cos(-.3);return[I.x+F,I.y+U,I.z+120]});b.poly(v,g===470?.55:.3,!0)}let m=b.build(!1);i.add(m)}let s=[];for(let b=0;b<46;b++){let I=-.9+K(b)*1.5,m=700+K(b*3)*900,g=Math.sin(I)*m+120,v=-Math.cos(I)*m-300,C=120+K(b*5)*380,A=b%4;if(A===0){Ze(t,[pe(g,0,v,14,14,10,"y"),pe(g,C*.85,v,6,6,10,"y"),pe(g,C,v,.5,.5,10,"y")],E.n3,{op:0,ringOps:[0,.4,0],verts:[0,5],vop:.6});for(let O of[.35,.55,.72]){let F=C*O;t.solid(new we(22-O*12,18-O*10,5,16).translate(g,F,v),E.n4,.6)}}else if(A===1){let O=34+K(b*7)*20,F=0;for(let U=0;U<4;U++){let N=C/4;t.prism([[g-O,v-O],[g+O,v-O],[g+O,v+O],[g-O,v+O]],F,F+N,U%2?E.n2:E.n3,.55,8,.12),F+=N,O*=.74}}else if(A===2){t.solid(new en(40+K(b)*30,20,10,0,Math.PI*2,0,Math.PI/2).translate(g,0,v),E.n3,0);let O=40+K(b)*30;for(let F=1;F<5;F++)t.poly(pe(g,O*Math.sin(F/5*Math.PI/2),v,O*Math.cos(F/5*Math.PI/2),O*Math.cos(F/5*Math.PI/2),24,"y"),.35,!0);for(let F=0;F<8;F++){let U=[];for(let N=0;N<=8;N++){let G=N/8*Math.PI/2;U.push([g+Math.cos(F*Math.PI/4)*Math.cos(G)*O,Math.sin(G)*O,v+Math.sin(F*Math.PI/4)*Math.cos(G)*O])}t.poly(U,.3)}}else t.prism([[g-18,v-10],[g+18,v-10],[g+12,v+10],[g-12,v+10]],0,C,E.n2,.6,12,.14),t.seg([g,C,v,g,C+60,v],.7);s.push([g,v,C])}for(let b=0;b<16;b++){let I=s[b*2],m=s[b*2+1];if(!I||!m)continue;let g=Math.min(I[2],m[2])*(.3+K(b)*.3);t.poly([[I[0],g,I[1]],[m[0],g,m[1]]],.5),t.poly([[I[0],g+4,I[1]],[m[0],g+4,m[1]]],.3)}for(let b=0;b<70;b++){let I=b%3?-1:1,m=I*(14+K(b*3)*70),g=20-K(b*5)*(e+80),v=.8+K(b)*3.5;t.prism(Array.from({length:6},(C,A)=>[m+Math.cos(A*1.05+b)*v,g+Math.sin(A*1.05+b)*v*.8]),0,v*.7,E.n3,.6)}i.add(t.build(!0));let r=Cn(260,5,.9,!0);r.material.fog=!1,i.add(r);let o=Z0(),a=new ae;a.add(o.rig),o.rig.scale.setScalar(2.1),a.rotation.y=Math.PI/2,i.add(a);let l=q_();l.g.children.forEach(b=>b.scale.setScalar(1.35)),l.guns.forEach(b=>b.multiplyScalar(1.35)),i.add(l.g);let c=new ss(80,660032);i.add(c.obj),c.obj.material.fog=!1;let h=Cn(40,2.6,1,!0);i.add(h);let u=[[0,30],[2,30],[7,9],[17,9],[22,44],[60,44]],d=bi(u),f=-24,p=b=>f+d.s(b),S=-26,x=-(p(0)+230),_=o.SPEED*1.5,M=9.4,y=b=>p(M+b),T=Q0([[0,-4,26,-70],[.6,-1.5,15,12],[1.4,1,12,80],[2.4,2,14,190],[3.4,14,26,300],[4.6,70,70,400],[6.2,160,140,470]].map(([b,I,m,g])=>[b,Wt(I,m,-(y(b)+g))])),P=b=>-ge(2.4,3.8,b)*1.05+Math.sin(b*2.2)*.06,D=[];for(let b=0;b<16;b++)D.push(.9+b*.1);let w=Wt(0,0,0),R=Wt(0,0,0),L=Wt(0,0,0),B=Wt(0,0,0);return{scene:i,p:d,L:e,START:f,x:()=>0,caption:[3.5,15],look(b){L.set(0,rs,-p(b)),B.set(S,8,x+_*b);let I=zi(L,B),m=ge(1.5,3.5,b)*(1-ge(M-.3,M+.8,b))+ge(M+3.6,M+5,b)*(1-ge(M+7.5,M+9,b));T(b-M,w);let g=zi(L,w),v=ge(M+.5,M+1.1,b)*(1-ge(M+3.4,M+4.6,b));return[ve(I[0],0,40)*.75*m+ve(g[0],-25,25)*.6*v,ve(I[1],-2,10)*.6*m+ve(g[1],0,16)*.6*v]},update(b,I,m){a.position.set(S,0,x+_*b),o.step(b,Math.sin(b*(Math.PI*4/o.T))*.07);let g=r.geometry.attributes.position.array;for(let A=0;A<260;A++){let O=s[A*7%s.length],F=s[(A*7+5)%s.length],U=(m*(.02+K(A)*.03)+K(A*3))%1,N=Math.min(O[2],F[2])*(.2+K(A*5)*.4);g[A*3]=an(O[0],F[0],U),g[A*3+1]=N+Math.sin(U*Math.PI)*20,g[A*3+2]=an(O[1],F[1],U)}r.geometry.attributes.position.needsUpdate=!0;let v=b-M;l.g.visible=v>-.2&&v<8,l.g.visible&&(T(v,w,R),l.g.position.copy(w),Wh(l.g,R,P(v)),l.glows.forEach(A=>{A.material.opacity=.8+Math.sin(m*40)*.15})),c.begin();let C=h.geometry.attributes.position.array;D.forEach((A,O)=>{let F=v-A;if(F<0||F>1.2){C[O*3+1]=-500;return}T(A,w,R);let U=R.clone().normalize(),N=l.guns[O%2].clone(),G=new mn;Wh(G,R,P(A)),N.applyQuaternion(G.quaternion).add(w);let V=N.clone().addScaledVector(U,420*F),k=N.clone().addScaledVector(U,Math.max(0,420*F-22));c.add(k.x,k.y,k.z,.15,V.x,V.y,V.z,1),C[O*3]=V.x,C[O*3+1]=V.y,C[O*3+2]=V.z});for(let A=D.length;A<40;A++)C[A*3+1]=-500;c.end(),h.geometry.attributes.position.needsUpdate=!0}}}Object.assign(Xh,{airport:H_,bakery:k_,slopes:V_,arcade:X_,galaxy:Y_});var pr={aviation:"airport",baking:"bakery",skiing:"slopes",starwars:"galaxy",gaming:"arcade"},Z_=3.4,qh=6,$_=.35;function j0({renderer:i,camera:t,world:e,train:n,ui:s,stops:r,interests:o,zStop:a,onArrive:l}){let c=r.length-1,h=c-1,u=G0(),d=new un(60,1,.05,20),f=new gn,p=new nr(-1,1,1,-1,0,1),S=new Vt(new jt(2,2),new re({color:0,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}));f.add(S);let x={},_=V=>x[V]||(x[V]=Xh[V]()),M=o.map(V=>V.id).filter(V=>pr[V]),y=null,T=0,P=!1,D=new Set;function w(){let V=vi(h),k=V-vo.out,$=a(h),Q=$+qh-k+14;return{kind:"depart",world:!0,p:bi([[0,0],[.01,0],[10.4,72],[40,72]]),START:0,end:q=>q>Q,hold:{at:.005,kind:"action",text:"Start the train"},fadeOut:q=>An((q-Q+9)/8),trainZ:q=>$-q,next:"TUNNEL"}}function R(){let V=vi(c),k=V+vo.back,$=a(c),Q=k+22-qh,lt=Q-$,q=64,nt=q*q/(2*lt),bt=q/nt;return{kind:"arrive",world:!0,p:{v:Rt=>Math.max(0,q-nt*Rt),s:Rt=>Rt>=bt?lt:q*Rt-.5*nt*Rt*Rt,T:bt},START:0,end:()=>!1,trainZ:Rt=>Q-Rt,T:bt,stopped:!1,next:"THE END"}}function L(V){let k=_("tunnel");return{kind:"tunnel",sc:k,p:k.p,START:0,end:($,Q)=>Q>2.3,fadeOut:($,Q)=>An((Q-2)/.3),next:V}}function B(){let V=_("junction"),k=M.slice(0,3),$=k.map(Q=>o.find(lt=>lt.id===Q).track);return V.configure($),{kind:"junction",sc:V,p:null,START:-22,opts:k,names:$,end:Q=>Q>V.L+28,fadeOut:Q=>An((Q-V.L-10)/16),hold:{at:V.hold.at,kind:"pick"},next:"JUNCTION"}}function b(V){let k=_(pr[V]),$=o.find(Q=>Q.id===V);return{kind:"scene",id:V,it:$,sc:k,p:k.p,START:k.START,hold:k.hold||null,end:Q=>Q>k.L+28,fadeOut:Q=>An((Q-k.L-10)/16),next:$.track.toUpperCase()}}function I(){return M.length?M.length===1?[L(m(M[0]).toUpperCase()),b(M[0])]:[L("JUNCTION"),B()]:[L("THE END"),R()]}let m=V=>o.find(k=>k.id===V).track,g=[];function v(V){y=V,y.t=0,P=!y.hold,D=new Set,y.p==null&&y.sc&&(y.p=y.sc.p),u.clearHits(),s.prompt(null),s.choice(null),s.icap(null);let k=u.state;y.kind==="junction"?(k.options=y.names,k.pick=null,k.routeTitle="ROUTE \xB7 JUNCTION",k.routeNote="SELECT A TRACK",s.led("Junction ahead: choose a track")):y.kind==="scene"?(k.options=[],k.routeTitle=`ROUTE \xB7 ${y.it.track.toUpperCase()}`,k.routeNote=y.it.h.toUpperCase(),s.led(`${y.it.track} line`)):y.kind==="depart"?(k.options=[],k.routeTitle="ROUTE \xB7 WATERLOO",k.routeNote="DEPARTURE",s.led(`${r[h].name}: departure`)):y.kind==="tunnel"?(k.options=[],s.led(y.next?`Tunnel \xB7 next: ${y.next}`:"Tunnel")):y.kind==="arrive"&&(k.options=[],k.routeTitle="ROUTE \xB7 THE END",k.routeNote="ARRIVING",s.led(`Now arriving: ${r[c].name}`)),k.next=y.next||"";let $=y.p?Math.max(...[0,2,4,8,12,16,20,24].map(Q=>y.p.v(Q))):0;if(k.limit=Math.max(30,Math.ceil($*3.6/10)*10+20),y.sc&&y.sc.scene&&!y.compiled){try{i.compile(y.sc.scene,t)}catch{}y.compiled=!0}}function C(){if(!g.length)if(y.kind==="depart")g=[L("JUNCTION"),B()];else if(y.kind==="junction"){let V=y.opts[y.pick];M=M.filter(k=>k!==V),g=[L(m(V).toUpperCase()),b(V)]}else y.kind==="scene"&&(g=I());g.length&&v(g.shift())}function A(){!y||!y.hold||P||y.hold.kind!=="pick"&&(P=!0,s.prompt(null))}function O(V){!y||y.kind!=="junction"||P||V<0||V>=y.opts.length||(y.pick=V,P=!0,y.sc.choose(V),u.state.pick=V,u.state.routeNote=`ROUTE SET: ${y.names[V].toUpperCase()}`,s.choice(null),s.led(`Route set: ${y.names[V]}`),_(pr[y.opts[V]]),_("tunnel"))}let F=new Nn(0,0,0,"YXZ"),U=0,N=60;function G(V,k,$){if(T+=V,!y)return;let Q=y.hold;Q&&!P&&y.t+V>=Q.at?y.t<Q.at&&(y.t=Q.at,Q.kind==="pick"?s.choice(y.names,O):s.prompt(Q.text,A)):y.t+=V;let lt=y.t,q=y.p,nt=y.START+q.s(lt),bt=q.v(lt),_t=q.v(lt+.25)-bt,Rt=u.state;Rt.speed=bt,Rt.notch=_t>.05?on(Math.round(_t*6),1,5):0,Rt.brake=_t<-.05?on(Math.round(-_t*5),1,4):bt<.3?6:0,Rt.signal=y.kind==="junction"&&!P?"STOP":"CLEAR",Rt.progress=y.kind==="junction"?on((nt+22)/(y.sc.L*.5),0,1):.5,s.speed(bt);let Nt,it=0,xt=[0,0],St=0;if(y.world){Nt=e.scene;let gt=y.trainZ(nt);if(n.group.position.z=gt,n.shell.visible=!1,n.inside.mySeat.visible=!1,n.group.visible=!1,t.position.set(0,Z_,gt+qh),y.kind==="arrive"){let Ot=y.T-lt;xt=[-10*An((3-Ot)/3),4*An((3-Ot)/3)],lt>=y.T&&!y.stopped&&(y.stopped=!0,l())}}else{let gt=y.sc;Nt=gt.scene;let Ot=gt.x(nt),vt=gt.x(nt+.5)-gt.x(nt-.5);if(it=-Math.atan(vt),t.position.set(Ot,rs,-nt),xt=gt.look(lt,nt),xt=[on(xt[0],-24,24),on(xt[1],-8,16)],gt.update(lt,nt,T),gt.hits)for(let Lt of gt.hits)!D.has(Lt)&&lt>=Lt.t&&(D.add(Lt),Lt.c!==!1&&u.hit(Lt.u,Lt.v,T));if(y.kind==="scene"){let[Lt,X]=gt.caption||[0,0];s.icap(lt>Lt&&lt<X?y.it:null)}}y.fadeOut&&(St=Math.max(St,y.fadeOut(nt,lt))),St=Math.max(St,1-An(lt/$_)),y.kind==="depart"&&(St=Math.max(y.fadeOut(nt,lt),1-An(T/.8)));let ft=t.aspect;N=ft<.9?78:ft<1.3?68:58,Math.abs(t.fov-N)>.001&&(t.fov=N,t.updateProjectionMatrix()),d.fov=N,d.aspect=ft,d.updateProjectionMatrix();let et=Bn.degToRad(xt[0]),Tt=Bn.degToRad(xt[1]-1.5);if(F.set(Tt,it+et,0),t.quaternion.setFromEuler(F),F.set(Tt,et,0),d.quaternion.setFromEuler(F),window.__eyeOff){let gt=window.__eyeOff;t.position.x+=gt[0],t.position.y+=gt[1],t.position.z+=gt[2],F.set(Bn.degToRad(gt[3]),Bn.degToRad(gt[4]||0),0),t.quaternion.setFromEuler(F),u.root.visible=!1}t.updateMatrixWorld(!0),y.world&&e.update(k,V,t),i.render(Nt,t),i.autoClear=!1,St>.001&&(S.material.opacity=on(St,0,1),i.render(f,p)),i.clearDepth(),u.update(T),i.render(u.scene,d),i.autoClear=!0,U=bt,y.end(nt,lt)&&C()}return{start(){T=0,M=o.map(V=>V.id).filter(V=>pr[V]),g=[],v(w())},cab:u,frame:G,release:A,choose:O,holding:()=>!!(y&&y.hold&&!P&&y.t>=y.hold.at),holdKind:()=>y&&y.hold?y.hold.kind:null,seg:()=>y,debug(V,k,$){if(T=5,g=[],V==="depart")v(w());else if(V==="arrive")v(R());else if(V==="tunnel")v(L("JUNCTION"));else if(V==="junction")v(B()),$!=null&&$!==""&&(y.t=y.hold.at,O(parseInt($,10)));else{let Q=Object.keys(pr).find(lt=>pr[lt]===V);v(b(Q)),y.hold&&$==="go"&&(y.t=y.hold.at,P=!0)}y.hold&&!P&&k>=y.hold.at?(y.t=y.hold.at,y.hold.kind==="pick"?s.choice(y.names,O):s.prompt(y.hold.text,A)):y.t=k}}}var He=(i,t,e)=>new Z(i,t,e),Vn=i=>vi(i)-Et.DOOR_Z,Yl=He(-.82,2.5,xo+.12),nd=He(-5,2.44,xo-1.6),J_=He(-2,2.4,0),K_=[[0,He(6.2,2.77,Et.DOOR_Z+.4),He(-2,2.4,Et.DOOR_Z)],[.2,He(2.6,2.77,Et.DOOR_Z),He(-6,2.55,Et.DOOR_Z)],[.34,He(1,2.8,Et.DOOR_Z),He(-.4,2.7,Et.DOOR_Z-6)],[.47,He(.15,2.8,50),He(0,2.68,40)],[.64,He(0,2.8,47.2),He(-.2,2.6,38)],[.82,He(-.3,2.7,xo+.5),He(-3.5,2.55,xo-1.8)],[1,Yl.clone(),nd.clone()]],td=He(6.2,2.77,.4),ed=He(-12,2.5,-4.5);function jv({root:i,stops:t,interests:e=[],onExit:n,debug:s}){Bh(t);let r=t.length,o=r-1;v0(t);let a=Q_(i,t),l=z0(t[0].name,t[o].name),c=new Nl({antialias:!0,powerPreference:"high-performance"}),h=Math.min(window.devicePixelRatio||1,2);c.setPixelRatio(h),c.setSize(i.clientWidth,i.clientHeight),c.toneMapping=Yn,c.outputColorSpace=pn,c.localClippingEnabled=!0,c.domElement.className="t3-gl",i.insertBefore(c.domElement,i.firstChild);let u=new un(55,i.clientWidth/i.clientHeight,.12,12e3),d=M0(),f=N0(t),p=w0();f.scene.add(p.group),f.scene.add(u);let S=o-1,x=1/0,_=j0({renderer:c,camera:u,world:f,train:p,ui:a,stops:t,interests:e,zStop:Vn,onArrive:()=>{D=o,a.led(t[o].name),a.route(o,o),a.card(o,null)}}),M="hall",y=0,T=0,P=!1,D=0,w=null,R=!1,L=0,B=0,b=55,I=null,m=0,g=1/0,v=!1,C=!1,A=!1,O=1/0,F=()=>u.aspect<.9?75:60,U=Vn(0)+360;function N(){let j=u.aspect;u.fov=j<.9?68:55,u.updateProjectionMatrix();let tt=Math.atan(Math.tan(Bn.degToRad(u.fov/2))*j),pt=on(($e.BOARD_W/2+.8)/Math.tan(tt)/.66,29,62);B=$e.BOARD_Z+pt,L=Math.min(B+40,37.5),b=u.fov}function G(){let j=u.position.z,tt=Math.atan2($e.BOARD_Y-.4-1.7,j-$e.BOARD_Z)*180/Math.PI;I=F0(j,tt,td,ed),U=Vn(0)+360,V(0),p.shell.visible=!0,p.inside.mySeat.visible=!0,p.group.position.z=U,f.setWell(!0)}function V(j){p.setDoor(j),f.setGate(j)}function k(j,tt=0){M=j,y=tt,a.phase(j)}let $=He(0,0,0),Q=He(0,0,0);function lt(j,tt){let pt=0;for(;pt<j.length-2&&tt>j[pt+1][0];)pt++;let Mt=j[Math.max(0,pt-1)],ct=j[pt],ht=j[pt+1],yt=j[Math.min(j.length-1,pt+2)],Y=on((tt-ct[0])/(ht[0]-ct[0]),0,1),mt=dt=>{let Dt=Mt[dt],At=ct[dt],It=ht[dt],Yt=yt[dt],_e=Y*Y,Pt=_e*Y;return He(.5*(2*At.x+(-Dt.x+It.x)*Y+(2*Dt.x-5*At.x+4*It.x-Yt.x)*_e+(-Dt.x+3*At.x-3*It.x+Yt.x)*Pt),.5*(2*At.y+(-Dt.y+It.y)*Y+(2*Dt.y-5*At.y+4*It.y-Yt.y)*_e+(-Dt.y+3*At.y-3*It.y+Yt.y)*Pt),.5*(2*At.z+(-Dt.z+It.z)*Y+(2*Dt.z-5*At.z+4*It.z-Yt.z)*_e+(-Dt.z+3*At.z-3*It.z+Yt.z)*Pt))};return[mt(1),mt(2)]}function q(j){let tt=on(j/10,50,89),pt=on(tt/16,3.2,5.5),Mt=on(tt/13,4.2,6.8),ct=.5*tt*pt,ht=.5*tt*Mt;if(ct+ht>j){let yt=Math.sqrt(2*j/(pt/tt+Mt/tt));return{D:j,vmax:yt,ta:pt*yt/tt,td:Mt*yt/tt,tc:0,total:(pt+Mt)*yt/tt}}return{D:j,vmax:tt,ta:pt,td:Mt,tc:(j-ct-ht)/tt,total:pt+Mt+(j-ct-ht)/tt}}function nt(j,tt){let{vmax:pt,ta:Mt,td:ct,tc:ht}=j;if(tt<=0)return 0;if(tt<Mt)return .5*pt/Mt*tt*tt;let yt=.5*pt*Mt;if(tt<Mt+ht)return yt+pt*(tt-Mt);let Y=Math.min(tt-Mt-ht,ct);return yt+pt*ht+pt*Y-.5*pt/ct*Y*Y}function bt(j,tt){let{vmax:pt,ta:Mt,td:ct,tc:ht}=j;return tt<=0?0:tt<Mt?pt*tt/Mt:tt<Mt+ht?pt:Math.max(0,pt*(1-(tt-Mt-ht)/ct))}function _t(j){if(w||M!=="ride"||j!==D+1||j>o)return;let tt=Math.abs(Vn(j)-Vn(D)),pt=q(tt);w={from:D,to:j,p:pt,t:0,arriving:!1},a.card(null),a.pins(null),a.route(D,j),a.led(`Next stop: ${t[j].name}`)}function Rt(){let j=t[D];a.led(j.name),a.card(D,D<o?t[D+1]:null,D===S?"Into the driver\u2019s cab \u2192":null),a.route(D,D),a.pins(f.pins(D).length?(j.facts||[]).slice(0,f.pins(D).length):null)}let Nt=performance.now(),it=0,xt=0,St=He(0,0,0),ft=d.gates.slot.clone().add(He(0,0,$e.GATE_Z));function et(j){if(R)return;let tt=Math.min(.05,(j-Nt)/1e3);Nt=j;let pt=P?0:tt;T+=pt,y+=pt;let Mt=d.scene;if(M==="hall")u.position.set(0,1.7,L),Q.set(0,$e.BOARD_Y-.4,$e.BOARD_Z),u.lookAt(Q),y>.4&&!a.flapped&&(d.board.flap(T),a.flapped=!0),y>2&&(G(),k("gate"));else if(M==="gate"){m<I.tStop?m=Math.min(I.tStop,m+pt):T>=g+2.6&&(m+=pt);let ht=m<I.tStop?m-I.tStop:g===1/0?0:T-g,yt=I.at(m),Y=yt.s>=I.sCut;if(!v&&m>=I.tStop-.9&&I.tStop<I.T&&(v=!0,l.show(!0,!1,T),a.prompt("Insert your ticket",()=>Ot())),Y)Mt=f.scene,u.position.copy(f0(yt.pos)),Q.copy(d0(yt.dir)).add(u.position);else{u.position.set(yt.pos.x,yt.pos.y,yt.pos.z+$e.Z0);let dt=Hn((ht+1.4)/1.2)*(1-Hn((ht-2.2)/1));St.copy(ft).sub(u.position).normalize(),Q.copy(yt.dir).lerp(St,(u.aspect<.9?.95:.5)*dt).normalize().add(u.position)}u.lookAt(Q);let mt=Y?O0(b,F(),Hn((yt.s-I.sCut)/Math.max(1,I.sEsc-I.sCut))):b;Math.abs(u.fov-mt)>1e-4&&(u.fov=mt,u.updateProjectionMatrix()),d.gates.open(g===1/0?0:An((ht-1.3)/.7)),p.group.position.z=U,yt.done&&k("platform")}if(M==="platform"||M==="board"){if(Mt=f.scene,M==="platform"){let yt=on((y-2.3)/8.6,0,1);U=Vn(0)+360*Math.pow(1-yt,3);let Y=U;u.position.copy(td);let mt=He(1.2,2.1,70),dt=Hn((y-1.7)/1.6);$.lerpVectors(ed,mt,dt),$.lerp(J_,Hn((22-Y)/34)),u.lookAt($),y>2.3+8.6+.2&&V(An((y-2.3-8.6-.2)/1.2)),y>2.3+8.6+1.5&&!C&&(C=!0,a.prompt("Board the train",()=>vt()))}else{U=Vn(0),V(y<4?1:1-An((y-5.2)/1));let ct=O===1/0?.82*Hn(y/5.2):.82+.18*Hn((T-O)/1.6);y>5.3&&!A&&(A=!0,a.prompt("Take a seat",()=>Lt()));let[ht,yt]=lt(K_,ct);p.shell.visible=ct<.5,p.inside.mySeat.visible=ct<.9,u.position.set(ht.x,ht.y,ht.z+U),u.lookAt(yt.x,yt.y,yt.z+U),T-O>1.8&&(k("ride"),f.setWell(!1),D=0,a.led(`Next stop: ${t[1].name}`),a.rideIn(),gt=P?1/0:T+1.4)}p.group.position.z=U}if(M==="ride"){Mt=f.scene,!w&&D===0&&T>=gt&&(gt=1/0,_t(1));let ct=0;if(w){w.t+=pt;let yt=nt(w.p,w.t);ct=bt(w.p,w.t),U=Vn(w.from)-yt,w.p.total-w.t<5&&!w.arriving&&(w.arriving=!0,a.led(`Now arriving: ${t[w.to].name}`)),w.t>=w.p.total&&(D=w.to,U=Vn(D),w=null,Rt())}p.group.position.z=U,p.shell.visible=!1,p.inside.mySeat.visible=!1,u.position.set(Yl.x,Yl.y,Yl.z+U),$.copy(nd),$.z+=U;let ht=Math.abs(U-Vn(0));$.y+=1.5*An((ht-60)/160)*(1-An((ht-380)/260)),u.lookAt($),a.speed(ct),T>=x&&(x=1/0,k("cab"),a.card(null),a.pins(null),a.route(S,o),a.fade(!1),_.start())}if(M==="cab"){_.frame(pt,T,i),Tt(tt),st=requestAnimationFrame(et);return}if(p.inside.update(T),Mt===d.scene?d.update(T,pt):f.update(T,pt,u),c.render(Mt,u),(M==="hall"||M==="gate"||M==="platform"||M==="board")&&(u.updateMatrixWorld(),l.update(u,T),l.visible()&&(c.autoClear=!1,c.clearDepth(),c.render(l.scene,u),c.autoClear=!0)),M==="ride"&&!w&&a.pinsOn()){let ct=i.clientWidth,ht=i.clientHeight;a.placePins(f.pins(D).map(yt=>(St.copy(yt).project(u),St.z<1&&Math.abs(St.x)<.96&&Math.abs(St.y)<.92?[(St.x+1)/2*ct,(1-St.y)/2*ht]:null)))}Tt(tt),st=requestAnimationFrame(et)}function Tt(j){xt++,!P&&xt>30&&(j>.034?it++:it=Math.max(0,it-1),it>40&&h>1&&(h=Math.max(1,h-.25),c.setPixelRatio(h),it=0))}let gt=1/0;function Ot(){M!=="gate"||g!==1/0||(a.prompt(null),g=T,l.gate({t0:T,slot:ft,dir:He(0,-.14,-1).normalize(),up:He(0,1,0)}))}function vt(){M==="platform"&&(a.prompt(null),l.show(!1,!1,T),k("board"))}function Lt(){M!=="board"||O!==1/0||(a.prompt(null),O=T)}function X(){M!=="ride"||w||x!==1/0||(D===S?(x=T+.7,a.card(null),a.pins(null),a.fade(!0)):D<S&&_t(D+1))}let Xt=0,qt=0;function Gt(j){if(M==="ride"){if(j.preventDefault(),w||performance.now()<qt){Xt=0;return}Xt+=j.deltaY*(j.deltaMode===1?16:1),Xt>60?(Xt=0,qt=performance.now()+900,X()):Xt<0&&(Xt=0)}}i.addEventListener("wheel",Gt,{passive:!1});let wt=null,xe=null;i.addEventListener("touchstart",j=>{let tt=j.touches[0];xe=tt.clientX,wt=tt.clientY},{passive:!0}),i.addEventListener("touchend",j=>{if(xe==null||M!=="ride")return;if(j.target&&j.target.closest&&j.target.closest("button,a,.t3-card")){xe=wt=null;return}let tt=j.changedTouches[0],pt=tt.clientX-xe,Mt=tt.clientY-wt;xe=wt=null,(Math.abs(pt)>Math.abs(Mt)?-pt:-Mt)>50&&X()},{passive:!0});function kt(j){if(j.key==="Escape"){j.preventDefault(),z();return}let tt=j.target&&j.target.closest&&j.target.closest("button,a");M==="ride"?["ArrowRight","ArrowDown","PageDown"," "].includes(j.key)&&!(tt&&j.key===" ")&&(j.preventDefault(),X()):M==="cab"&&/^[1-3]$/.test(j.key)&&(j.preventDefault(),_.choose(parseInt(j.key,10)-1)),(j.key==="Enter"||j.key===" "&&M==="cab")&&!tt&&a.act()&&j.preventDefault()}i.addEventListener("keydown",kt);function ie(){let j=i.clientWidth,tt=i.clientHeight;u.aspect=j/tt,c.setSize(j,tt),M==="hall"||M==="gate"?N():(u.fov=F(),u.updateProjectionMatrix())}window.addEventListener("resize",ie);function W(){Nt=performance.now()}document.addEventListener("visibilitychange",W),a.on({next:X,exit:()=>z(),ledText:j=>p.inside.setLed(j)});function z(){n&&n()}if(N(),u.position.set(0,1.7,L),u.lookAt(0,$e.BOARD_Y,$e.BOARD_Z),a.phase("hall"),s){window.__dbg={world:f,hall:d,train:p,cabRide:_,camera:u},window.__trainInfo=()=>({calls:c.info.render.calls,tris:c.info.render.triangles,lines:c.info.render.lines,pr:c.getPixelRatio()});let[j,tt,pt]=s.split(":"),Mt=parseFloat(tt)||0;P=!0,T=Mt+3;let ct=()=>{u.fov=F(),u.updateProjectionMatrix()},ht=s.split(":")[3];if(j==="hall")k("hall",Math.min(Mt,1.9));else if(j==="gate")G(),k("gate",0),pt==="1"?(m=I.tStop,v=!0,l.show(!0,!0,T),g=T-Mt,l.gate({t0:g,slot:ft,dir:He(0,-.14,-1).normalize(),up:He(0,1,0)}),Mt>2.6&&(m+=Mt-2.6)):(m=Mt,Mt>=I.tStop-.9&&(v=!0,l.show(!0,!0,T),a.prompt("Insert your ticket",()=>Ot())));else if(j==="platform")l.show(!0,!0,T),G(),ct(),k("platform",Mt);else if(j==="board")ct(),k("board",Mt),pt==="1"&&(A=!0,O=T-Mt,y=6);else if(j==="ride"||j==="station"){ct(),k("ride"),a.rideIn();let yt=parseInt(pt||"1",10);if(j==="station")D=yt,U=Vn(yt),Rt();else{D=yt-1;let Y=q(Math.abs(Vn(yt)-Vn(yt-1)));w={from:yt-1,to:yt,p:Y,t:Mt,arriving:!1},a.led(`Next stop: ${t[yt].name}`),a.route(yt-1,yt)}}else j==="cab"&&(ct(),k("cab"),a.route(S,o),_.debug(tt||"depart",parseFloat(pt)||0,ht));d.board.flap(-10),a.flapped=!0}let st=requestAnimationFrame(et);return setTimeout(()=>{try{i.focus({preventScroll:!0})}catch{i.focus()}},50),function(){R=!0,cancelAnimationFrame(st),window.removeEventListener("resize",ie),document.removeEventListener("visibilitychange",W),i.removeEventListener("wheel",Gt),i.removeEventListener("keydown",kt),c.dispose(),c.forceContextLoss&&c.forceContextLoss(),a.destroy()}}function Ie(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n}function Q_(i,t){let e=t.length-1,n={},s=Ie("div","t3-ui");i.appendChild(s);let r=Ie("div","t3-top"),o=Ie("div","t3-led");o.setAttribute("aria-live","polite");let a=Ie("div","t3-ledin");o.appendChild(a);let l=Ie("button","t3-exit","Back to the site");l.type="button",l.addEventListener("click",()=>n.exit()),r.append(o,l),s.appendChild(r);let c=Ie("button","t3-prompt");c.type="button",s.appendChild(c);let h=null;c.addEventListener("click",()=>h&&h());let u=Ie("div","t3-choice");u.setAttribute("role","group"),u.setAttribute("aria-label","Choose a track"),s.appendChild(u);let d=Ie("div","t3-pins");s.appendChild(d);let f=Ie("div","t3-card");s.appendChild(f);let p=Ie("div","t3-route");p.setAttribute("aria-hidden","true");let S=t.map(b=>{let I=Ie("span","t3-stop");return I.innerHTML=`<i></i><span>${b.name}</span>`,p.appendChild(I),I});s.appendChild(p);let x=Ie("div","t3-rhint","Scroll, swipe or press \u2192 for the next stop");s.appendChild(x);let _=Ie("div","t3-spd");_.innerHTML="<b>0</b><span>km/h</span>",s.appendChild(_);let M=Ie("div","t3-icap");M.innerHTML="<span></span><p></p>",s.appendChild(M);let y=Ie("div","t3-fade");s.appendChild(y);let T=[],P=[],D=null,w=null,R=null;function L(b){if(!D||D[b]){T[b]&&T[b].classList.add("pulse");return}D[b]=!0,T[b]&&T[b].classList.add("done"),P[b]&&(P[b].classList.add("open"),P[b].setAttribute("aria-expanded","true"));let I=D.filter(Boolean).length;w&&(w.textContent=I===D.length?"All found":`${I} of ${D.length} found`)}return{flapped:!1,on(b){Object.assign(n,b)},phase(b){i.setAttribute("data-phase",b)},prompt(b,I){if(h=I||null,!b){c.classList.remove("in");return}c.textContent=b,c.classList.add("in"),setTimeout(()=>{try{c.focus({preventScroll:!0})}catch{}},60)},act(){return!h||!c.classList.contains("in")?!1:(h(),!0)},choice(b,I){if(u.innerHTML="",!b){u.classList.remove("in");return}u.appendChild(Ie("p","t3-chead","Junction ahead \xB7 choose a track"));let m=Ie("div","t3-crow");b.forEach((g,v)=>{let C=Ie("button","t3-cbtn");C.type="button",C.innerHTML="<em></em><span></span>",C.firstChild.textContent=`0${v+1}`,C.lastChild.textContent=g,C.addEventListener("click",()=>I(v)),m.appendChild(C)}),u.appendChild(m),u.classList.remove("in"),u.offsetWidth,u.classList.add("in"),setTimeout(()=>{try{m.firstChild.focus({preventScroll:!0})}catch{}},60)},fade(b){y.classList.toggle("in",b)},rideIn(){i.setAttribute("data-phase","ride")},led(b){n.ledText&&n.ledText(b),a.textContent=b,o.classList.remove("in"),o.offsetWidth,o.classList.add("in")},speed(b){_.firstChild.textContent=Math.round(b*3.6),_.classList.toggle("in",b>1)},route(b,I){S.forEach((m,g)=>{m.classList.toggle("here",g===b&&b===I),m.classList.toggle("past",g<Math.min(b,I)||b===I&&g<b),m.classList.toggle("to",g===I&&b!==I)}),p.classList.add("in")},icap(b){let I=b?b.id:null;if(I!==R){if(R=I,!b){M.classList.remove("in");return}M.firstChild.textContent=b.h,M.lastChild.textContent=b.t,M.classList.add("in")}},card(b,I,m){if(b==null){f.classList.remove("in");return}x.style.visibility=I?"":"hidden";let g=t[b],v=g.facts||[];if(f.innerHTML="",f.appendChild(Ie("p","t3-k",g.kick)),f.appendChild(Ie("h2","",g.h||g.name)),P=[],D=v.length?v.map(()=>!1):null,w=null,v.length){let A=Ie("div","t3-fhead");A.appendChild(Ie("span","","Tap the numbers out the window")),w=Ie("b","",`0 of ${v.length} found`),A.appendChild(w),f.appendChild(A);let O=Ie("ol","t3-facts");v.forEach(([F,U,N],G)=>{let V=Ie("li"),k=Ie("button","t3-fact");k.type="button",k.setAttribute("aria-expanded","false"),k.innerHTML=`<em>0${G+1}</em><strong></strong>${U?"<small></small>":""}${N?"<span></span>":""}`,k.querySelector("strong").textContent=F,U&&(k.querySelector("small").textContent=U),N&&(k.querySelector("span").textContent=N),k.addEventListener("click",()=>L(G)),V.appendChild(k),O.appendChild(V),P.push(k)}),f.appendChild(O)}else if(g.chips&&g.chips.length){let A=Ie("div","t3-chips");g.chips.forEach(O=>A.appendChild(Ie("span","",O))),f.appendChild(A)}let C=Ie("div","t3-btns");if(g.go&&g.go[2]){let A=Ie("a","t3-btn ghost",g.go[0]);A.href=g.go[1],A.target="_blank",A.rel="noopener",C.appendChild(A)}if(I){let A=Ie("button","t3-btn solid",m||`Next stop: ${I.name} \u2192`);A.type="button",A.addEventListener("click",()=>n.next()),C.appendChild(A)}else{let A=Ie("button","t3-btn solid","Back to the site");A.type="button",A.addEventListener("click",()=>n.exit()),C.appendChild(A)}f.appendChild(C),f.classList.remove("in"),f.offsetWidth,f.classList.add("in")},pins(b){if(d.innerHTML="",T=[],!b){d.classList.remove("in");return}b.forEach(([I],m)=>{let g=Ie("button","t3-pin",String(m+1));g.type="button",g.setAttribute("aria-label",`Show ${I}`),g.addEventListener("click",()=>L(m)),d.appendChild(g),T.push(g)}),d.classList.add("in")},pinsOn(){return T.length>0},placePins(b){T.forEach((I,m)=>{let g=b[m];if(!g){I.style.visibility="hidden";return}I.style.visibility="",I.style.transform=`translate(${g[0].toFixed(1)}px, ${g[1].toFixed(1)}px)`})},destroy(){s.remove()}}}export{jv as start};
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
