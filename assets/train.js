var Za="187";var Yu=0,Bc=1,Zu=2;var ao=1,$u=2,lr=3,ns=0,Qe=1,Ve=2,_s=0,is=1,ss=2,zc=3,Hc=4,Ju=5;var ys=100,Ku=101,Qu=102,ju=103,tf=104,ef=200,nf=201,sf=202,rf=203,Gc=204,kc=205,of=206,af=207,lf=208,cf=209,hf=210,uf=211,ff=212,df=213,pf=214,ha=0,ua=1,fa=2,Ys=3,da=4,pa=5,ma=6,ga=7,Vc=0,mf=1,gf=2,Yn=0,Wc=1,Xc=2,qc=3,Yc=4,Zc=5,$c=6,Jc=7;var Kc=300,Ms=301,cr=302,$a=303,Ja=304,Zs=1e3,gi=1001,xa=1002,dn=1003,xf=1004;var lo=1005;var wn=1006,Ka=1007;var Ui=1008;var zn=1009,Qc=1010,jc=1011,hr=1012,Qa=1013,ai=1014,li=1015,ci=1016,ja=1017,tl=1018,vs=1020,th=35902,eh=35899,nh=1021,ih=1022,hi=1023,Ni=1026,Fi=1027,sh=1028,el=1029,rs=1030,nl=1031;var il=1033,co=33776,ho=33777,uo=33778,fo=33779,sl=35840,rl=35841,ol=35842,al=35843,ll=36196,cl=37492,hl=37496,ul=37488,fl=37489,po=37490,dl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,yl=37813,Ml=37814,vl=37815,Sl=37816,bl=37817,El=37818,Tl=37819,wl=37820,Al=37821,Rl=36492,Cl=36494,Pl=36495,Il=36283,Ll=36284,mo=36285,Dl=36286;var Nr=2300,_a=2301,la=2302,Ac=2303,Rc=2400,Cc=2401,Pc=2402;var _f=3200;var rh=0,yf=1,Bi="",mn="srgb",Or="srgb-linear",Ur="linear",Ue="srgb";var ca=7680;var Mf=519,vf=512,Sf=513,bf=514,oh=515,Ef=516,Tf=517,ah=518,lh=519,ch=35044;var hh="300 es",Xn=2e3,Fr=2001;function md(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wf(){let i=Br("canvas");return i.style.display="block",i}var hu={},$s=null;function zr(...i){let t="THREE."+i.shift();$s?$s("log",t,...i):console.log(t,...i)}function Af(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=Af(i);let t="THREE."+i.shift();if($s)$s("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=Af(i);let t="THREE."+i.shift();if($s)$s("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pr(...i){let t=i.join(" ");t in hu||(hu[t]=!0,ce(...i))}function Rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cf={[ha]:ha,[fa]:ma,[da]:da,[Ys]:pa,[ua]:ua,[ma]:fa,[ga]:ga,[pa]:Ys},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,Xs=Math.PI/180,Js=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function uh(i,t){return(i%t+t)%t}function xd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _d(i,t,e){return i!==t?(e-i)/(t-i):0}function Ir(i,t,e){return(1-e)*i+e*t}function yd(i,t,e,n){return Ir(i,t,1-Math.exp(-e*n))}function Md(i,t=1){return t-Math.abs(uh(i,t*2)-t)}function vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Sd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ed(i,t){return i+Math.random()*(t-i)}function Td(i){return i*(.5-Math.random())}function wd(i){i!==void 0&&(uu=i);let t=uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ad(i){return i*Xs}function Rd(i){return i*Js}function Cd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Id(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dh(i,t){if(t.constructor===Float32Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ph(i,t){if(t.constructor===Float32Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Hn={DEG2RAD:Xs,RAD2DEG:Js,generateUUID:zi,clamp:Ee,euclideanModulo:uh,mapLinear:xd,inverseLerp:_d,lerp:Ir,damp:yd,pingpong:Md,smoothstep:vd,smootherstep:Sd,randInt:bd,randFloat:Ed,randFloatSpread:Td,seededRandom:wd,degToRad:Ad,radToDeg:Rd,isPowerOfTwo:Cd,ceilPowerOfTwo:Pd,floorPowerOfTwo:fh,setQuaternionFromProperEuler:Id,normalize:ph,denormalize:dh},Mh=class Mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;var It=Mh,nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let y=1-a;if(m<.9995){let M=Math.acos(m),v=Math.sin(M);y=Math.sin(y*M)/v,a=Math.sin(a*M)/v,l=l*y+d*a,c=c*y+f*a,h=h*y+p*a,u=u*y+_*a}else{l=l*y+d*a,c=c*y+f*a,h=h*y+p*a,u=u*y+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vh=class vh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nc.copy(this).projectOnVector(t),this.sub(nc)}reflect(t){return this.sub(nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vh.prototype.isVector3=!0;var $=vh,nc=new $,fu=new nn,Sh=class Sh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],y=s[6],M=s[1],v=s[4],T=s[7],L=s[2],D=s[5],w=s[8];return r[0]=o*_+a*M+l*L,r[3]=o*m+a*v+l*D,r[6]=o*y+a*T+l*w,r[1]=c*_+h*M+u*L,r[4]=c*m+h*v+u*D,r[7]=c*y+h*T+u*w,r[2]=d*_+f*M+p*L,r[5]=d*m+f*v+p*D,r[8]=d*y+f*T+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ic.makeScale(t,e)),this}rotate(t){return Pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return Pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;var ge=Sh,ic=new ge,du=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ld(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var Ce=Ld();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=Br("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dd=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sc(s[o].image)):r.push(sc(s[o]))}else r=sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Nd=0,rc=new $,An=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=wn,o=Ui,a=hi,l=zn,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=zi(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Kc;An.DEFAULT_ANISOTROPY=1;var bh=class bh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],y=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,T=(f+1)/2,L=(y+1)/2,D=(h+d)/4,w=(u+_)/4,R=(p+m)/4;return v>T&&v>L?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=D/n,r=w/n):T>L?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=D/s,r=R/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=w/r,s=R/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bh.prototype.isVector4=!0;var $e=bh,Ma=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ya=class Ya{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,_,m){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=h,y[10]=u,y[14]=d,y[3]=f,y[7]=p,y[11]=_,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ya().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,Ud)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Wi.crossVectors(n,Ln),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Wi.crossVectors(n,Ln)),Wi.normalize(),Po.crossVectors(Ln,Wi),s[0]=Wi.x,s[4]=Po.x,s[8]=Ln.x,s[1]=Wi.y,s[5]=Po.y,s[9]=Ln.y,s[2]=Wi.z,s[6]=Po.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],y=n[14],M=n[3],v=n[7],T=n[11],L=n[15],D=s[0],w=s[4],R=s[8],I=s[12],N=s[1],E=s[5],A=s[9],g=s[13],x=s[2],S=s[6],C=s[10],P=s[14],O=s[3],U=s[7],H=s[11],F=s[15];return r[0]=o*D+a*N+l*x+c*O,r[4]=o*w+a*E+l*S+c*U,r[8]=o*R+a*A+l*C+c*H,r[12]=o*I+a*g+l*P+c*F,r[1]=h*D+u*N+d*x+f*O,r[5]=h*w+u*E+d*S+f*U,r[9]=h*R+u*A+d*C+f*H,r[13]=h*I+u*g+d*P+f*F,r[2]=p*D+_*N+m*x+y*O,r[6]=p*w+_*E+m*S+y*U,r[10]=p*R+_*A+m*C+y*H,r[14]=p*I+_*g+m*P+y*F,r[3]=M*D+v*N+T*x+L*O,r[7]=M*w+v*E+T*S+L*U,r[11]=M*R+v*A+T*C+L*H,r[15]=M*I+v*g+T*P+L*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],y=t[15],M=l*f-c*d,v=a*f-c*u,T=a*d-l*u,L=o*f-c*h,D=o*d-l*h,w=o*u-a*h;return e*(_*M-m*v+y*T)-n*(p*M-m*L+y*D)+s*(p*v-_*L+y*w)-r*(p*T-_*D+m*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],y=t[15],M=e*a-n*o,v=e*l-s*o,T=e*c-r*o,L=n*l-s*a,D=n*c-r*a,w=s*c-r*l,R=h*_-u*p,I=h*m-d*p,N=h*y-f*p,E=u*m-d*_,A=u*y-f*_,g=d*y-f*m,x=M*g-v*A+T*E+L*N-D*I+w*R;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=(a*g-l*A+c*E)*S,t[1]=(s*A-n*g-r*E)*S,t[2]=(_*w-m*D+y*L)*S,t[3]=(d*D-u*w-f*L)*S,t[4]=(l*N-o*g-c*I)*S,t[5]=(e*g-s*N+r*I)*S,t[6]=(m*T-p*w-y*v)*S,t[7]=(h*w-d*T+f*v)*S,t[8]=(o*A-a*N+c*R)*S,t[9]=(n*N-e*A-r*R)*S,t[10]=(p*D-_*T+y*M)*S,t[11]=(u*T-h*D-f*M)*S,t[12]=(a*I-o*E-l*R)*S,t[13]=(e*E-n*I+s*R)*S,t[14]=(_*v-p*L-m*M)*S,t[15]=(h*L-u*v+d*M)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,m=o*u,y=a*u,M=l*c,v=l*h,T=l*u,L=n.x,D=n.y,w=n.z;return s[0]=(1-(_+y))*L,s[1]=(f+T)*L,s[2]=(p-v)*L,s[3]=0,s[4]=(f-T)*D,s[5]=(1-(d+y))*D,s[6]=(m+M)*D,s[7]=0,s[8]=(p+v)*w,s[9]=(m-M)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cs.set(s[0],s[1],s[2]).length(),a=Cs.set(s[4],s[5],s[6]).length(),l=Cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ei.copy(this);let c=1/o,h=1/a,u=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Xn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Fr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Xn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Fr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ya.prototype.isMatrix4=!0;var Le=Ya,Cs=new $,ei=new Le,Od=new $(0,0,0),Ud=new $(1,1,1),Wi=new $,Po=new $,Ln=new $,mu=new Le,gu=new nn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fd=0,xu=new $,Ps=new nn,Ri=new Le,Io=new $,vr=new $,Bd=new $,zd=new nn,_u=new $(1,0,0),yu=new $(0,1,0),Mu=new $(0,0,1),vu={type:"added"},Hd={type:"removed"},Is={type:"childadded",child:null},oc={type:"childremoved",child:null},gn=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new Un,n=new nn,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new ge}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Io.copy(t):Io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(vr,Io,this.up):Ri.lookAt(Io,vr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),Is.child=t,this.dispatchEvent(Is),Is.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,Bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new $(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oe=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gd={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),y=this._getHandJoint(c,_);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=uh(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ac(o,r,t+1/3),this.g=ac(o,r,t),this.b=ac(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return Ce.workingToColorSpace(vn.copy(this),t),Math.round(Ee(vn.r*255,0,255))*65536+Math.round(Ee(vn.g*255,0,255))*256+Math.round(Ee(vn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=mn){Ce.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Lo);let n=Ir(Xi.h,Lo.h,e),s=Ir(Xi.s,Lo.s,e),r=Ir(Xi.l,Lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new he;he.NAMES=Pf;var si=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new he(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xn=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new $,Ci=new $,lc=new $,Pi=new $,Ls=new $,Ds=new $,Su=new $,cc=new $,hc=new $,uc=new $,fc=new $e,dc=new $e,pc=new $e,mi=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Ci.subVectors(n,e),lc.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(Ci),l=ni.dot(lc),c=Ci.dot(Ci),h=Ci.dot(lc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return fc.setScalar(0),dc.setScalar(0),pc.setScalar(0),fc.fromBufferAttribute(t,e),dc.fromBufferAttribute(t,n),pc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fc,r.x),o.addScaledVector(dc,r.y),o.addScaledVector(pc,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Ci.subVectors(t,e),ni.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ni.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Ds.subVectors(r,n),cc.subVectors(t,n);let l=Ls.dot(cc),c=Ds.dot(cc);if(l<=0&&c<=0)return e.copy(n);hc.subVectors(t,s);let h=Ls.dot(hc),u=Ds.dot(hc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ls,o);uc.subVectors(t,r);let f=Ls.dot(uc),p=Ds.dot(uc);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ds,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Su.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Su,a);let y=1/(m+_+d);return o=_*y,a=d*y,e.copy(n).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$i=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),No.subVectors(this.max,Sr),Ns.subVectors(t.a,Sr),Os.subVectors(t.b,Sr),Us.subVectors(t.c,Sr),qi.subVectors(Os,Ns),Yi.subVectors(Us,Os),fs.subVectors(Ns,Us);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-fs.z,fs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,fs.z,0,-fs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-fs.y,fs.x,0];return!mc(e,Ns,Os,Us,No)||(e=[1,0,0,0,1,0,0,0,1],!mc(e,Ns,Os,Us,No))?!1:(Oo.crossVectors(qi,Yi),e=[Oo.x,Oo.y,Oo.z],mc(e,Ns,Os,Us,No))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new $,new $,new $,new $,new $,new $,new $,new $],ii=new $,Do=new $i,Ns=new $,Os=new $,Us=new $,qi=new $,Yi=new $,fs=new $,Sr=new $,No=new $,Oo=new $,ds=new $;function mc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var en=new $,Uo=new It,kd=0,Ze=class extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Nl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ph(t,this.array)}};var kr=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vr=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vd=new $i,br=new $,gc=new $,Ji=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(gc)),this.expandByPoint(br.copy(t.center).sub(gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wd=0,Wn=new Le,xc=new gn,Fs=new $,Dn=new $i,Er=new $i,un=new $,ee=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?Vr:kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Dn.min,Er.min),Dn.expandByPoint(un),un.addVectors(Dn.max,Er.max),Dn.expandByPoint(un)):(Dn.expandByPoint(Er.min),Dn.expandByPoint(Er.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(t,c),un.add(Fs)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new $,l[I]=new $;let h=new $,u=new $,d=new $,f=new It,p=new It,_=new It,m=new $,y=new $;function M(I,N,E){c[I]=c[N]=c[E]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,E),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,N),_.fromBufferAttribute(r,E),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let A=1/(p.x*_.y-_.x*p.y);isFinite(A)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(A),y.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(A),a[I].add(m),a[N].add(m),a[E].add(m),l[I].add(y),l[N].add(y),l[E].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,N=v.length;I<N;++I){let E=v[I],A=E.start,g=E.count;for(let x=A,S=A+g;x<S;x+=3)M(t.getX(x+0),t.getX(x+1),t.getX(x+2))}let T=new $,L=new $,D=new $,w=new $;function R(I){D.fromBufferAttribute(s,I),w.copy(D);let N=a[I];T.copy(N),T.sub(D.multiplyScalar(D.dot(N))).normalize(),L.crossVectors(w,N);let A=L.dot(l[I])<0?-1:1;o.setXYZW(I,T.x,T.y,T.z,A)}for(let I=0,N=n.count;I<N;++I)c[I]&&R(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,u=new $;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let y=0;y<h;y++)d[p++]=c[f++]}return new Ze(d,h,u)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new $,Wr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Nl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ph(t,this.data.array)}},_c=new $,Xd=new $,qd=new ge,Nn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_c.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qd.getNormalMatrix(t),s=this.coplanarPoint(_c).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yd=0,yi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=is,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=kc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},js=class extends yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bs,Tr=new $,zs=new $,Hs=new $,Gs=new It,wr=new It,If=new Le,Fo=new $,Ar=new $,Bo=new $,Eu=new It,yc=new It,Tu=new It,Xr=class extends gn{constructor(t=new js){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sa(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Wr(n,3,0,!1)),Bs.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new It(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),If.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;zo(Fo.set(-.5,-.5,0),Hs,o,zs,s,r),zo(Ar.set(.5,-.5,0),Hs,o,zs,s,r),zo(Bo.set(.5,.5,0),Hs,o,zs,s,r),Eu.set(0,0),yc.set(1,0),Tu.set(1,1);let a=t.ray.intersectTriangle(Fo,Ar,Bo,!1,Tr);if(a===null&&(zo(Ar.set(-.5,.5,0),Hs,o,zs,s,r),yc.set(0,1),a=t.ray.intersectTriangle(Fo,Bo,Ar,!1,Tr),a===null))return;let l=t.ray.origin.distanceTo(Tr);l<t.near||l>t.far||e.push({distance:l,point:Tr.clone(),uv:mi.getInterpolation(Tr,Fo,Ar,Bo,Eu,yc,Tu,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function zo(i,t,e,n,s,r){Gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*Gs.x-s*Gs.y,wr.y=s*Gs.x+r*Gs.y):wr.copy(Gs),i.copy(t),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(If)}var Li=new $,Mc=new $,Ho=new $,Go=new $,tr=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mc.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Go.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ho),a=Go.dot(this.direction),l=-Go.dot(Ho),c=Go.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mc).addScaledVector(Ho,d),f}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,y=n.x-o.x,M=n.y-o.y,v=n.z-o.z,T=Math.abs(l),L=Math.abs(c),D=Math.abs(h),w,R,I,N,E,A,g,x,S,C,P,O;if(T>=L&&T>=D?(I=l,A=u,S=p,O=y,l>=0?(w=c,R=h,N=d,E=f,g=_,x=m,C=M,P=v):(w=h,R=c,N=f,E=d,g=m,x=_,C=v,P=M)):L>=D?(I=c,A=d,S=_,O=M,c>=0?(w=h,R=l,N=f,E=u,g=m,x=p,C=v,P=y):(w=l,R=h,N=u,E=f,g=p,x=m,C=y,P=v)):(I=h,A=f,S=m,O=v,h>=0?(w=l,R=c,N=u,E=d,g=p,x=_,C=y,P=M):(w=c,R=l,N=d,E=u,g=_,x=p,C=M,P=y)),I===0)return null;let U=w/I,H=R/I,F=1/I,G=N-U*A,k=E-H*A,X=g-U*S,J=x-H*S,q=C-U*O,tt=P-H*O,W=q*J-tt*X,nt=G*tt-k*q,bt=X*k-J*G;if(s){if(W<0||nt<0||bt<0)return null}else if((W<0||nt<0||bt<0)&&(W>0||nt>0||bt>0))return null;let ft=W+nt+bt;if(ft===0)return null;let xt=F*(W*A+nt*S+bt*O);return(ft>0?xt<0:xt>0)?null:this.at(xt/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new Le,ps=new tr,ko=new Ji,Au=new $,Vo=new $,Wo=new $,Xo=new $,vc=new $,qo=new $,Ru=new $,Yo=new $,Wt=class extends gn{constructor(t=new ee,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(vc.fromBufferAttribute(u,t),o?qo.addScaledVector(vc,h):qo.addScaledVector(vc.sub(e),h))}e.add(qo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(ko.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ko,Au)===null||ps.origin.distanceToSquared(Au)>(t.far-t.near)**2))&&(wu.copy(r).invert(),ps.copy(t.ray).applyMatrix4(wu),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],y=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,L=v;T<L;T+=3){let D=a.getX(T),w=a.getX(T+1),R=a.getX(T+2);s=Zo(this,y,t,n,c,h,u,D,w,R),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,y=_;m<y;m+=3){let M=a.getX(m),v=a.getX(m+1),T=a.getX(m+2);s=Zo(this,o,t,n,c,h,u,M,v,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],y=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,L=v;T<L;T+=3){let D=T,w=T+1,R=T+2;s=Zo(this,y,t,n,c,h,u,D,w,R),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,y=_;m<y;m+=3){let M=m,v=m+1,T=m+2;s=Zo(this,o,t,n,c,h,u,M,v,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zd(i,t,e,n,s,r,o,a){let l;if(t.side===Qe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ns,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yo);return c<e.near||c>e.far?null:{distance:c,point:Yo.clone(),object:i}}function Zo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Vo),i.getVertexPosition(l,Wo),i.getVertexPosition(c,Xo);let h=Zd(i,t,e,n,Vo,Wo,Xo,Ru);if(h){let u=new $;mi.getBarycoord(Ru,Vo,Wo,Xo,u),s&&(h.uv=mi.getInterpolatedAttribute(s,a,l,c,u,new It)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,l,c,u,new It)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,l,c,u,new $),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new $,materialIndex:0};mi.getNormal(Vo,Wo,Xo,d.normal),h.face=d,h.barycoord=u}return h}var ba=class extends An{constructor(t=null,e=1,n=1,s,r,o,a,l,c=dn,h=dn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=new Ji,$d=new It(.5,.5),$o=new $,gs=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],y=r[11],M=r[12],v=r[13],T=r[14],L=r[15];if(s[0].setComponents(c-o,f-h,y-p,L-M).normalize(),s[1].setComponents(c+o,f+h,y+p,L+M).normalize(),s[2].setComponents(c+a,f+u,y+_,L+v).normalize(),s[3].setComponents(c-a,f-u,y-_,L-v).normalize(),n)s[4].setComponents(l,d,m,T).normalize(),s[5].setComponents(c-l,f-d,y-m,L-T).normalize();else if(s[4].setComponents(c-l,f-d,y-m,L-T).normalize(),e===Xn)s[5].setComponents(c+l,f+d,y+m,L+T).normalize();else if(e===Fr)s[5].setComponents(l,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=$d.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cu=new Le,Ea=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gs),n[s].setFromProjectionMatrix(Cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Sn=class extends yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ta=new $,wa=new $,Pu=new Le,Rr=new tr,Jo=new Ji,Sc=new $,Iu=new $,Ki=class extends gn{constructor(t=new ee,e=new Sn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ta.fromBufferAttribute(e,s-1),wa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ta.distanceTo(wa);t.setAttribute("lineDistance",new Kt(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;Pu.copy(s).invert(),Rr.copy(t.ray).applyMatrix4(Pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let y=h.getX(_),M=h.getX(_+1),v=Ko(this,t,Rr,l,y,M,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),y=Ko(this,t,Rr,l,_,m,p-1);y&&e.push(y)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let y=Ko(this,t,Rr,l,_,_+1,_);y&&e.push(y)}if(this.isLineLoop){let _=Ko(this,t,Rr,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ko(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ta.fromBufferAttribute(a,s),wa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ta,wa,Sc,Iu)>n)return;Sc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sc);if(!(c<t.near||c>t.far))return{distance:c,point:Iu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Lu=new $,Du=new $,ri=class extends Ki{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lu.fromBufferAttribute(e,s),Du.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lu.distanceTo(Du);t.setAttribute("lineDistance",new Kt(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qr=class extends Ki{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},er=class extends yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nu=new Le,Ic=new tr,Qo=new Ji,jo=new $,Yr=class extends gn{constructor(t=new ee,e=new er){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;Nu.copy(s).invert(),Ic.copy(t.ray).applyMatrix4(Nu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);jo.fromBufferAttribute(u,m),Ou(jo,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)jo.fromBufferAttribute(u,p),Ou(jo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ou(i,t,e,n,s,r,o){let a=Ic.distanceSqToPoint(i);if(a<e){let l=new $;Ic.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Zr=class extends An{constructor(t=[],e=Ms,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$r=class extends An{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends An{constructor(t,e,n=ai,s,r,o,a=dn,l=dn,c,h=Ni,u=1){if(h!==Ni&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jr=class extends Oi{constructor(t,e=ai,n=Ms,s,r,o=dn,a=dn,l,c=Ni){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class i extends ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function p(_,m,y,M,v,T,L,D,w,R,I){let N=T/w,E=L/R,A=T/2,g=L/2,x=D/2,S=w+1,C=R+1,P=0,O=0,U=new $;for(let H=0;H<C;H++){let F=H*E-g;for(let G=0;G<S;G++){let k=G*N-A;U[_]=k*M,U[m]=F*v,U[y]=x,c.push(U.x,U.y,U.z),U[_]=0,U[m]=0,U[y]=D>0?1:-1,h.push(U.x,U.y,U.z),u.push(G/w),u.push(1-H/R),P+=1}}for(let H=0;H<R;H++)for(let F=0;F<w;F++){let G=d+F+S*H,k=d+F+S*(H+1),X=d+(F+1)+S*(H+1),J=d+(F+1)+S*H;l.push(G,k,J),l.push(k,X,J),O+=6}a.addGroup(f,O,I),f+=O,d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mi=class i extends ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,h=new It;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class i extends ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=n/2,y=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function M(){let T=new $,L=new $,D=0,w=(e-t)/n;for(let R=0;R<=r;R++){let I=[],N=R/r,E=N*(e-t)+t;for(let A=0;A<=s;A++){let g=A/s,x=g*l+a,S=Math.sin(x),C=Math.cos(x);L.x=E*S,L.y=-N*n+m,L.z=E*C,u.push(L.x,L.y,L.z),T.set(S,w,C).normalize(),d.push(T.x,T.y,T.z),f.push(g,1-N),I.push(p++)}_.push(I)}for(let R=0;R<s;R++)for(let I=0;I<r;I++){let N=_[I][R],E=_[I+1][R],A=_[I+1][R+1],g=_[I][R+1];(t>0||I!==0)&&(h.push(N,E,g),D+=3),(e>0||I!==r-1)&&(h.push(E,A,g),D+=3)}c.addGroup(y,D,0),y+=D}function v(T){let L=p,D=new It,w=new $,R=0,I=T===!0?t:e,N=T===!0?1:-1;for(let A=1;A<=s;A++)u.push(0,m*N,0),d.push(0,N,0),f.push(.5,.5),p++;let E=p;for(let A=0;A<=s;A++){let x=A/s*l+a,S=Math.cos(x),C=Math.sin(x);w.x=I*C,w.y=m*N,w.z=I*S,u.push(w.x,w.y,w.z),d.push(0,N,0),D.x=S*.5+.5,D.y=C*.5*N+.5,f.push(D.x,D.y),p++}for(let A=0;A<s;A++){let g=L+A,x=E+A;T===!0?h.push(x,x+1,g):h.push(x+1,x,g),R+=3}c.addGroup(y,R,T===!0?1:2),y+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qn=class i extends Te{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Aa=class i extends ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new $,T=new $,L=new $;for(let D=0;D<e.length;D+=3)f(e[D+0],v),f(e[D+1],T),f(e[D+2],L),l(v,T,L,M)}function l(M,v,T,L){let D=L+1,w=[];for(let R=0;R<=D;R++){w[R]=[];let I=M.clone().lerp(T,R/D),N=v.clone().lerp(T,R/D),E=D-R;for(let A=0;A<=E;A++)A===0&&R===D?w[R][A]=I:w[R][A]=I.clone().lerp(N,A/E)}for(let R=0;R<D;R++)for(let I=0;I<2*(D-R)-1;I++){let N=Math.floor(I/2);I%2===0?(d(w[R][N+1]),d(w[R+1][N]),d(w[R][N])):(d(w[R][N+1]),d(w[R+1][N+1]),d(w[R+1][N]))}}function c(M){let v=new $;for(let T=0;T<r.length;T+=3)v.x=r[T+0],v.y=r[T+1],v.z=r[T+2],v.normalize().multiplyScalar(M),r[T+0]=v.x,r[T+1]=v.y,r[T+2]=v.z}function h(){let M=new $;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let T=m(M)/2/Math.PI+.5,L=y(M)/Math.PI+.5;o.push(T,1-L)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],T=o[M+2],L=o[M+4],D=Math.max(v,T,L),w=Math.min(v,T,L);D>.9&&w<.1&&(v<.2&&(o[M+0]+=1),T<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){let T=M*3;v.x=t[T+0],v.y=t[T+1],v.z=t[T+2]}function p(){let M=new $,v=new $,T=new $,L=new $,D=new It,w=new It,R=new It;for(let I=0,N=0;I<r.length;I+=9,N+=6){M.set(r[I+0],r[I+1],r[I+2]),v.set(r[I+3],r[I+4],r[I+5]),T.set(r[I+6],r[I+7],r[I+8]),D.set(o[N+0],o[N+1]),w.set(o[N+2],o[N+3]),R.set(o[N+4],o[N+5]),L.copy(M).add(v).add(T).divideScalar(3);let E=m(L);_(D,N+0,M,E),_(w,N+2,v,E),_(R,N+4,T,E)}}function _(M,v,T,L){L<0&&M.x===1&&(o[v]=M.x-1),T.x===0&&T.z===0&&(o[v]=L/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function y(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ta=new $,ea=new $,bc=new $,na=new mi,Qi=class extends ee{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Xs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:m,c:y}=na;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),y.fromBufferAttribute(a,c[2]),na.getNormal(bc),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let v=(M+1)%3,T=u[M],L=u[v],D=na[h[M]],w=na[h[v]],R=`${T}_${L}`,I=`${L}_${T}`,N=d.get(I);N?(bc.dot(N.normal)<=r&&(f.push(D.x,D.y,D.z),f.push(w.x,w.y,w.z)),d.set(I,null)):d.has(R)||d.set(R,{index0:c[M],index1:c[v],normal:bc.clone()})}}for(let p of d.values())if(p){let{index0:_,index1:m}=p;ta.fromBufferAttribute(a,_),ea.fromBufferAttribute(a,m),f.push(ta.x,ta.y,ta.z),f.push(ea.x,ea.y,ea.z)}this.setAttribute("position",new Kt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new It:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,s=[],r=[],o=[],a=new $,l=new Le;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},nr=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ra=class extends nr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Uu=new $,Fu=new $,Ec=new mh,Tc=new mh,wc=new mh,ir=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new $){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Fu.subVectors(s[0],s[1]).add(s[0]),c=Fu);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Uu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Ec.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),Tc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),wc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Tc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ec.calc(l),Tc.calc(l),wc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Jd(i,t){let e=1-i;return e*e*t}function Kd(i,t){return 2*(1-i)*i*t}function Qd(i,t){return i*i*t}function Lr(i,t,e,n){return Jd(i,t)+Kd(i,e)+Qd(i,n)}function jd(i,t){let e=1-i;return e*e*e*t}function tp(i,t){let e=1-i;return 3*e*e*i*t}function ep(i,t){return 3*(1-i)*i*i*t}function np(i,t){return i*i*i*t}function Dr(i,t,e,n,s){return jd(i,t)+tp(i,e)+ep(i,n)+np(i,s)}var Qr=class extends Fn{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dr(t,s.x,r.x,o.x,a.x),Dr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends Fn{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dr(t,s.x,r.x,o.x,a.x),Dr(t,s.y,r.y,o.y,a.y),Dr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jr=class extends Fn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Fn{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends Fn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Lr(t,s.x,r.x,o.x),Lr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Fn{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Lr(t,s.x,r.x,o.x),Lr(t,s.y,r.y,o.y),Lr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bu(a,l.x,c.x,h.x,u.x),Bu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Lc=Object.freeze({__proto__:null,ArcCurve:Ra,CatmullRomCurve3:ir,CubicBezierCurve:Qr,CubicBezierCurve3:Ca,EllipseCurve:nr,LineCurve:jr,LineCurve3:Pa,QuadraticBezierCurve:to,QuadraticBezierCurve3:Ia,SplineCurve:eo}),La=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},vi=class extends La{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jr(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new to(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Qr(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new nr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xe=class extends vi{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vi().fromJSON(s))}return this}};function ip(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=lp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return no(r,o,e,a,l,c,0),o}function Lf(i,t,e,n,s){let r;if(s===yp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=zu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=zu(o/n|0,i[o],i[o+1],r);return r&&sr(r,r.next)&&(so(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(i,t,e,n,s,r,o){if(!i)return;!o&&r&&dp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?rp(i,n,s,r):sp(i)){t.push(l.i,i.i,c.i),so(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=op(xs(i),t),no(i,t,e,n,s,r,2)):o===2&&ap(i,t,e,n,s,r):no(xs(i),t,e,n,s,r,1);break}}}function sp(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Cr(s,a,r,l,o,c,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),y=Dc(f,p,t,e,n),M=Dc(_,m,t,e,n),v=i.prevZ,T=i.nextZ;for(;v&&v.z>=y&&T&&T.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Cr(a,h,l,u,c,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0||(v=v.prevZ,T.x>=f&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Cr(a,h,l,u,c,d,T.x,T.y)&&Ye(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;v&&v.z>=y;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Cr(a,h,l,u,c,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;T&&T.z<=M;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Cr(a,h,l,u,c,d,T.x,T.y)&&Ye(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function op(i,t){let e=i;do{let n=e.prev,s=e.next.next;!sr(n,s)&&Nf(n,e,e.next,s)&&io(n,s)&&io(s,n)&&(t.push(n.i,e.i,s.i),so(e),so(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function ap(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gp(o,a)){let l=Of(o,a);o=xs(o,o.next),l=xs(l,l.next),no(o,t,e,n,s,r,0),no(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function lp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Lf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(mp(c))}s.sort(cp);for(let r=0;r<s.length;r++)e=hp(s[r],e);return e}function cp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hp(i,t){let e=up(i,t);if(!e)return t;let n=Of(e,i);return xs(n,n.next),xs(e,e.next)}function up(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Df(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);io(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&fp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function fp(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function dp(i,t,e,n){let s=i;do s.z===0&&(s.z=Dc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pp(s)}function pp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Dc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Df(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Cr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Df(i,t,e,n,s,r,o,a)}function gp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xp(i,t)&&(io(i,t)&&io(t,i)&&_p(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||sr(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function Nf(i,t,e,n){let s=sa(Ye(i,t,e)),r=sa(Ye(i,t,n)),o=sa(Ye(e,n,i)),a=sa(Ye(e,n,t));return!!(s!==r&&o!==a||s===0&&ia(i,e,t)||r===0&&ia(i,n,t)||o===0&&ia(e,i,n)||a===0&&ia(e,t,n))}function ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sa(i){return i>0?1:i<0?-1:0}function xp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function io(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function _p(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Of(i,t){let e=Nc(i.i,i.x,i.y),n=Nc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zu(i,t,e,n){let s=Nc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function so(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Oc=class{static triangulate(t,e,n=2){return ip(t,e,n)}},xi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Hu(t),Gu(n,t);let o=t.length;e.forEach(Hu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Gu(n,e[l]);let a=Oc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Rn=class i extends ee{constructor(t=new Xe([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Mp,v,T=!1,L,D,w,R;if(y){v=y.getSpacedPoints(h),T=!0,d=!1;let it=y.isCatmullRomCurve3?y.closed:!1;L=y.computeFrenetFrames(h,it),D=new $,w=new $,R=new $}d||(m=0,f=0,p=0,_=0);let I=a.extractPoints(c),N=I.shape,E=I.holes;if(!xi.isClockWise(N)){N=N.reverse();for(let it=0,yt=E.length;it<yt;it++){let pt=E[it];xi.isClockWise(pt)&&(E[it]=pt.reverse())}}function g(it){let pt=10000000000000001e-36,at=it[0];for(let ut=1;ut<=it.length;ut++){let Ot=ut%it.length,vt=it[Ot],Et=vt.x-at.x,Ht=vt.y-at.y,wt=Et*Et+Ht*Ht,Z=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(at.x),Math.abs(at.y)),de=pt*Z*Z;if(wt<=de){it.splice(Ot,1),ut--;continue}at=vt}}g(N),E.forEach(g);let x=E.length,S=N;for(let it=0;it<x;it++){let yt=E[it];N=N.concat(yt)}function C(it,yt,pt){return yt||fe("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(yt,pt)}let P=N.length;function O(it,yt,pt){let at,ut,Ot,vt=it.x-yt.x,Et=it.y-yt.y,Ht=pt.x-it.x,wt=pt.y-it.y,Z=vt*vt+Et*Et,de=vt*wt-Et*Ht;if(Math.abs(de)>Number.EPSILON){let Ct=Math.sqrt(Z),Jt=Math.sqrt(Ht*Ht+wt*wt),Tt=yt.x-Et/Ct,ae=yt.y+vt/Ct,Ut=pt.x-wt/Jt,zt=pt.y+Ht/Jt,V=((Ut-Tt)*wt-(zt-ae)*Ht)/(vt*wt-Et*Ht);at=Tt+vt*V-it.x,ut=ae+Et*V-it.y;let B=at*at+ut*ut;if(B<=2)return new It(at,ut);Ot=Math.sqrt(B/2)}else{let Ct=!1;vt>Number.EPSILON?Ht>Number.EPSILON&&(Ct=!0):vt<-Number.EPSILON?Ht<-Number.EPSILON&&(Ct=!0):Math.sign(Et)===Math.sign(wt)&&(Ct=!0),Ct?(at=-Et,ut=vt,Ot=Math.sqrt(Z)):(at=vt,ut=Et,Ot=Math.sqrt(Z/2))}return new It(at/Ot,ut/Ot)}let U=[];for(let it=0,yt=S.length,pt=yt-1,at=it+1;it<yt;it++,pt++,at++)pt===yt&&(pt=0),at===yt&&(at=0),U[it]=O(S[it],S[pt],S[at]);let H=[],F,G=U.concat();for(let it=0,yt=x;it<yt;it++){let pt=E[it];F=[];for(let at=0,ut=pt.length,Ot=ut-1,vt=at+1;at<ut;at++,Ot++,vt++)Ot===ut&&(Ot=0),vt===ut&&(vt=0),F[at]=O(pt[at],pt[Ot],pt[vt]);H.push(F),G=G.concat(F)}let k;if(m===0)k=xi.triangulateShape(S,E);else{let it=[],yt=[];for(let pt=0;pt<m;pt++){let at=pt/m,ut=f*Math.cos(at*Math.PI/2),Ot=p*Math.sin(at*Math.PI/2)+_;for(let vt=0,Et=S.length;vt<Et;vt++){let Ht=C(S[vt],U[vt],Ot);nt(Ht.x,Ht.y,-ut),at===0&&it.push(Ht)}for(let vt=0,Et=x;vt<Et;vt++){let Ht=E[vt];F=H[vt];let wt=[];for(let Z=0,de=Ht.length;Z<de;Z++){let Ct=C(Ht[Z],F[Z],Ot);nt(Ct.x,Ct.y,-ut),at===0&&wt.push(Ct)}at===0&&yt.push(wt)}}k=xi.triangulateShape(it,yt)}let X=k.length,J=p+_;for(let it=0;it<P;it++){let yt=d?C(N[it],G[it],J):N[it];T?(w.copy(L.normals[0]).multiplyScalar(yt.x),D.copy(L.binormals[0]).multiplyScalar(yt.y),R.copy(v[0]).add(w).add(D),nt(R.x,R.y,R.z)):nt(yt.x,yt.y,0)}for(let it=1;it<=h;it++)for(let yt=0;yt<P;yt++){let pt=d?C(N[yt],G[yt],J):N[yt];T?(w.copy(L.normals[it]).multiplyScalar(pt.x),D.copy(L.binormals[it]).multiplyScalar(pt.y),R.copy(v[it]).add(w).add(D),nt(R.x,R.y,R.z)):nt(pt.x,pt.y,u/h*it)}for(let it=m-1;it>=0;it--){let yt=it/m,pt=f*Math.cos(yt*Math.PI/2),at=p*Math.sin(yt*Math.PI/2)+_;for(let ut=0,Ot=S.length;ut<Ot;ut++){let vt=C(S[ut],U[ut],at);nt(vt.x,vt.y,u+pt)}for(let ut=0,Ot=E.length;ut<Ot;ut++){let vt=E[ut];F=H[ut];for(let Et=0,Ht=vt.length;Et<Ht;Et++){let wt=C(vt[Et],F[Et],at);T?nt(wt.x,wt.y+v[h-1].y,v[h-1].x+pt):nt(wt.x,wt.y,u+pt)}}}q(),tt();function q(){let it=s.length/3;if(d){let yt=0,pt=P*yt;for(let at=0;at<X;at++){let ut=k[at];bt(ut[2]+pt,ut[1]+pt,ut[0]+pt)}yt=h+m*2,pt=P*yt;for(let at=0;at<X;at++){let ut=k[at];bt(ut[0]+pt,ut[1]+pt,ut[2]+pt)}}else{for(let yt=0;yt<X;yt++){let pt=k[yt];bt(pt[2],pt[1],pt[0])}for(let yt=0;yt<X;yt++){let pt=k[yt];bt(pt[0]+P*h,pt[1]+P*h,pt[2]+P*h)}}n.addGroup(it,s.length/3-it,0)}function tt(){let it=s.length/3,yt=0;W(S,yt),yt+=S.length;for(let pt=0,at=E.length;pt<at;pt++){let ut=E[pt];W(ut,yt),yt+=ut.length}n.addGroup(it,s.length/3-it,1)}function W(it,yt){let pt=it.length;for(;--pt>=0;){let at=pt,ut=pt-1;ut<0&&(ut=it.length-1);for(let Ot=0,vt=h+m*2;Ot<vt;Ot++){let Et=P*Ot,Ht=P*(Ot+1),wt=yt+at+Et,Z=yt+ut+Et,de=yt+ut+Ht,Ct=yt+at+Ht;ft(wt,Z,de,Ct)}}}function nt(it,yt,pt){l.push(it),l.push(yt),l.push(pt)}function bt(it,yt,pt){xt(it),xt(yt),xt(pt);let at=s.length/3,ut=M.generateTopUV(n,s,at-3,at-2,at-1);At(ut[0]),At(ut[1]),At(ut[2])}function ft(it,yt,pt,at){xt(it),xt(yt),xt(at),xt(yt),xt(pt),xt(at);let ut=s.length/3,Ot=M.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);At(Ot[0]),At(Ot[1]),At(Ot[3]),At(Ot[1]),At(Ot[2]),At(Ot[3])}function xt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function At(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lc[s.type]().fromJSON(s)),new i(n,t.options)}},Mp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new It(r,o),new It(a,l),new It(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],y=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new It(o,1-l),new It(c,1-u),new It(d,1-p),new It(_,1-y)]:[new It(a,1-l),new It(h,1-u),new It(f,1-p),new It(m,1-y)]}};function vp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var rr=class i extends Aa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Qt=class i extends ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],_=[],m=[];for(let y=0;y<h;y++){let M=y*d-o;for(let v=0;v<c;v++){let T=v*u-r;p.push(T,-M,0),_.push(0,0,1),m.push(v/a),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let M=0;M<a;M++){let v=M+c*y,T=M+c*(y+1),L=M+1+c*(y+1),D=M+1+c*y;f.push(v,T,D),f.push(T,L,D)}this.setIndex(f),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var oi=class i extends ee{constructor(t=new Xe([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;xi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,y=p.length;m<y;m++){let M=p[m];xi.isClockWise(M)===!0&&(p[m]=M.reverse())}let _=xi.triangulateShape(f,p);for(let m=0,y=p.length;m<y;m++){let M=p[m];f=f.concat(M)}for(let m=0,y=f.length;m<y;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,y=_.length;m<y;m++){let M=_[m],v=M[0]+u,T=M[1]+u,L=M[2]+u;n.push(v,T,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Sp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Sp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var sn=class i extends ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new $,d=new $,f=[],p=[],_=[],m=[];for(let y=0;y<=n;y++){let M=[],v=y/n,T=o+v*a,L=t*Math.cos(T),D=Math.sqrt(t*t-L*L),w=0;y===0&&o===0?w=.5/e:y===n&&l===Math.PI&&(w=-.5/e);for(let R=0;R<=e;R++){let I=R/e,N=s+I*r;u.x=-D*Math.cos(N),u.y=L,u.z=D*Math.sin(N),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(I+w,1-v),M.push(c++)}h.push(M)}for(let y=0;y<n;y++)for(let M=0;M<e;M++){let v=h[y][M+1],T=h[y][M],L=h[y+1][M],D=h[y+1][M+1];(y!==0||o>0)&&f.push(v,T,D),(y!==n-1||l<Math.PI)&&f.push(T,L,D)}this.setIndex(f),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ku(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ku(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Uf={clone:Ss,merge:bn},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Da=class extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Na=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oa=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ra(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cc:r=t,a=2*e-n;break;case Pc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:o=t,l=2*n-e;break;case Pc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,y=-d*m+2*d*_-d*p,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,v=(-1-f)*m+(1.5+f)*_+.5*p,T=f*m-f*_;for(let L=0;L!==a;++L)r[L]=y*o[h+L]+M*o[c+L]+v*o[l+L]+T*o[u+L];return r}},Fa=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ba=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],y=f*d+p*2,M=u[y],v=u[y+1],T=t*d+p*2,L=h[T],D=h[T+1],w=Ap(n,e,M,L,s);r[p]=Ff(w,_,v,D,m)}return r}};function Ff(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ap(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ff(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=wp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ra(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Nr:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break;case Ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ra(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ra(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){fe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&gd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ra(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=_a;var ts=class extends Bn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Nr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="color";var Ga=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="number";var ka=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ro=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Bn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Nr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="vector";var Wa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new Wa,Xa=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=new $,aa=new nn,pi=new $,oo=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,aa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,aa,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(oa,aa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,aa,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new $,Xu=new It,qu=new It,fn=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var or=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Vs=-90,Ws=1,ar=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Vs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new fn(Vs,Ws,t,e);r.layers=this.layers,this.add(r);let o=new fn(Vs,Ws,t,e);o.layers=this.layers,this.add(o);let a=new fn(Vs,Ws,t,e);a.layers=this.layers,this.add(a);let l=new fn(Vs,Ws,t,e);l.layers=this.layers,this.add(l);let c=new fn(Vs,Ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},qa=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xh="\\[\\]\\.:\\/",Rp=new RegExp("["+xh+"]","g"),_h="[^"+xh+"]",Cp="[^"+xh.replace("\\.","")+"]",Pp=/((?:WC+[\/:])*)/.source.replace("WC",_h),Ip=/(WCOD+)?/.source.replace("WCOD",Cp),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),Dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),Np=new RegExp("^"+Pp+Ip+Lp+Dp+"$"),Op=["material","materials","bones","map"],Uc=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rp,"")}static parseTrackName(t){let e=Np.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Op.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Uc;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);var Eh=class Eh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Eh.prototype.isMatrix2=!0;var Fc=Eh;function yh(i,t,e,n){let s=Up(n);switch(e){case nh:return i*t;case sh:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case rs:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case ih:return i*t*3/s.components*s.byteLength;case hi:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(t,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case ll:case cl:case ul:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:case po:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Il:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(i){switch(i){case zn:case Qc:return{byteLength:1,components:1};case hr:case jc:case ci:return{byteLength:2,components:1};case ja:case tl:return{byteLength:2,components:4};case ai:case Qa:case li:return{byteLength:4,components:1};case th:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Za}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Za);function o0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Qp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Om=`uniform sampler2D dfgLUT;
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
}`,Um=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform float backgroundBlurriness;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#define LAMBERT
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define MATCAP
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
}`,n1=`#define MATCAP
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
}`,i1=`#define NORMAL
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
}`,s1=`#define NORMAL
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
}`,r1=`#define PHONG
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
}`,o1=`#define PHONG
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
}`,a1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,c1=`#define TOON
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
}`,h1=`#define TOON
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
}`,u1=`uniform float size;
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 color;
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
}`,m1=`uniform float rotation;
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
}`,g1=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Bp,alphahash_pars_fragment:zp,alphamap_fragment:Hp,alphamap_pars_fragment:Gp,alphatest_fragment:kp,alphatest_pars_fragment:Vp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:Yp,begin_vertex:Zp,beginnormal_vertex:$p,bsdfs:Jp,iridescence_fragment:Kp,bumpmap_pars_fragment:Qp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:em,clipping_planes_vertex:nm,color_fragment:im,color_pars_fragment:sm,color_pars_vertex:rm,color_vertex:om,common:am,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:xm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Cm,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:vm,fog_fragment:Sm,fog_pars_fragment:bm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Tm,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Am,lights_pars_begin:Rm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Im,lights_phong_fragment:Lm,lights_phong_pars_fragment:Dm,lights_physical_fragment:Nm,lights_physical_pars_fragment:Om,lights_fragment_begin:Um,lights_fragment_maps:Fm,lights_fragment_end:Bm,lightprobes_pars_fragment:zm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Vm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:$m,morphinstance_vertex:Jm,morphcolor_vertex:Km,morphnormal_vertex:Qm,morphtarget_pars_vertex:jm,morphtarget_vertex:tg,normal_fragment_begin:eg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:fg,premultiplied_alpha_fragment:dg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:Mg,shadowmap_vertex:vg,shadowmask_pars_fragment:Sg,skinbase_vertex:bg,skinning_pars_vertex:Eg,skinning_vertex:Tg,skinnormal_vertex:wg,specularmap_fragment:Ag,specularmap_pars_fragment:Rg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Pg,transmission_fragment:Ig,transmission_pars_fragment:Lg,uv_pars_fragment:Dg,uv_pars_vertex:Ng,uv_vertex:Og,worldpos_vertex:Ug,background_vert:Fg,background_frag:Bg,backgroundCube_vert:zg,backgroundCube_frag:Hg,cube_vert:Gg,cube_frag:kg,depth_vert:Vg,depth_frag:Wg,distance_vert:Xg,distance_frag:qg,equirect_vert:Yg,equirect_frag:Zg,linedashed_vert:$g,linedashed_frag:Jg,meshbasic_vert:Kg,meshbasic_frag:Qg,meshlambert_vert:jg,meshlambert_frag:t1,meshmatcap_vert:e1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:s1,meshphong_vert:r1,meshphong_frag:o1,meshphysical_vert:a1,meshphysical_frag:l1,meshtoon_vert:c1,meshtoon_frag:h1,points_vert:u1,points_frag:f1,shadow_vert:d1,shadow_frag:p1,sprite_vert:m1,sprite_frag:g1},kt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Ei={basic:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:bn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:bn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new he(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:bn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:bn([kt.points,kt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:bn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:bn([kt.common,kt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:bn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:bn([kt.sprite,kt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:bn([kt.common,kt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:bn([kt.lights,kt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Ei.physical={uniforms:bn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Ol={r:0,b:0,g:0},x1=new Le,a0=new ge;a0.set(-1,0,0,0,1,0,0,0,1);function _1(i,t,e,n,s,r){let o=new he(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(M){let v=M.isScene===!0?M.background:null;if(v&&v.isTexture){let T=M.backgroundBlurriness>0;v=t.get(v,T)}return v}function p(M){let v=!1,T=f(M);T===null?m(o,a):T&&T.isColor&&(m(T,1),v=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,v){let T=f(v);T&&T.isCubeTexture?(c===void 0&&(c=new Wt(new He(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Ss(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,D,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x1.makeRotationFromEuler(v.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(a0),c.material.toneMapped=Ce.getTransfer(T.colorSpace)!==Ue,(h!==T||u!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Wt(new Qt(2,2),new Si({name:"BackgroundMaterial",uniforms:Ss(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(T.colorSpace)!==Ue,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,v){M.getRGB(Ol,gh(i)),e.buffers.color.setClear(Ol.r,Ol.g,Ol.b,v,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:p,addToRenderList:_,dispose:y}}function y1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(E,A,g,x,S){let C=!1,P=u(E,x,g,A);r!==P&&(r=P,c(r.object)),C=f(E,x,g,S),C&&p(E,x,g,S),S!==null&&t.update(S,i.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,T(E,A,g,x),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,A,g,x){let S=x.wireframe===!0,C=n[A.id];C===void 0&&(C={},n[A.id]=C);let P=E.isInstancedMesh===!0?E.id:0,O=C[P];O===void 0&&(O={},C[P]=O);let U=O[g.id];U===void 0&&(U={},O[g.id]=U);let H=U[S];return H===void 0&&(H=d(l()),U[S]=H),H}function d(E){let A=[],g=[],x=[];for(let S=0;S<e;S++)A[S]=0,g[S]=0,x[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:g,attributeDivisors:x,object:E,attributes:{},index:null}}function f(E,A,g,x){let S=r.attributes,C=A.attributes,P=0,O=g.getAttributes();for(let U in O)if(O[U].location>=0){let F=S[U],G=C[U];if(G===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(G=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(G=E.instanceColor)),F===void 0||F.attribute!==G||G&&F.data!==G.data)return!0;P++}return r.attributesNum!==P||r.index!==x}function p(E,A,g,x){let S={},C=A.attributes,P=0,O=g.getAttributes();for(let U in O)if(O[U].location>=0){let F=C[U];F===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(F=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(F=E.instanceColor));let G={};G.attribute=F,F&&F.data&&(G.data=F.data),S[U]=G,P++}r.attributes=S,r.attributesNum=P,r.index=x}function _(){let E=r.newAttributes;for(let A=0,g=E.length;A<g;A++)E[A]=0}function m(E){y(E,0)}function y(E,A){let g=r.newAttributes,x=r.enabledAttributes,S=r.attributeDivisors;g[E]=1,x[E]===0&&(i.enableVertexAttribArray(E),x[E]=1),S[E]!==A&&(i.vertexAttribDivisor(E,A),S[E]=A)}function M(){let E=r.newAttributes,A=r.enabledAttributes;for(let g=0,x=A.length;g<x;g++)A[g]!==E[g]&&(i.disableVertexAttribArray(g),A[g]=0)}function v(E,A,g,x,S,C,P){P===!0?i.vertexAttribIPointer(E,A,g,S,C):i.vertexAttribPointer(E,A,g,x,S,C)}function T(E,A,g,x){_();let S=x.attributes,C=g.getAttributes(),P=A.defaultAttributeValues;for(let O in C){let U=C[O];if(U.location>=0){let H=S[O];if(H===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(H=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(H=E.instanceColor)),H!==void 0){let F=H.normalized,G=H.itemSize,k=t.get(H);if(k===void 0)continue;let X=k.buffer,J=k.type,q=k.bytesPerElement,tt=J===i.INT||J===i.UNSIGNED_INT||H.gpuType===Qa;if(H.isInterleavedBufferAttribute){let W=H.data,nt=W.isInterleavedBuffer===!0?W.stride:W.itemSize,bt=H.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let ft=0;ft<U.locationSize;ft++)y(U.location+ft,W.meshPerAttribute);E.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ft=0;ft<U.locationSize;ft++)m(U.location+ft);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ft=0;ft<U.locationSize;ft++)v(U.location+ft,G/U.locationSize,J,F,nt*q,(bt+G/U.locationSize*ft)*q,tt)}else{if(H.isInstancedBufferAttribute){for(let W=0;W<U.locationSize;W++)y(U.location+W,H.meshPerAttribute);E.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let W=0;W<U.locationSize;W++)m(U.location+W);i.bindBuffer(i.ARRAY_BUFFER,X);for(let W=0;W<U.locationSize;W++)v(U.location+W,G/U.locationSize,J,F,G*q,G/U.locationSize*W*q,tt)}}else if(P!==void 0){let F=P[O];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(U.location,F);break;case 3:i.vertexAttrib3fv(U.location,F);break;case 4:i.vertexAttrib4fv(U.location,F);break;default:i.vertexAttrib1fv(U.location,F)}}}}M()}function L(){I();for(let E in n){let A=n[E];for(let g in A){let x=A[g];for(let S in x){let C=x[S];for(let P in C)h(C[P].object),delete C[P];delete x[S]}}delete n[E]}}function D(E){if(n[E.id]===void 0)return;let A=n[E.id];for(let g in A){let x=A[g];for(let S in x){let C=x[S];for(let P in C)h(C[P].object),delete C[P];delete x[S]}}delete n[E.id]}function w(E){for(let A in n){let g=n[A];for(let x in g){let S=g[x];if(S[E.id]===void 0)continue;let C=S[E.id];for(let P in C)h(C[P].object),delete C[P];delete S[E.id]}}}function R(E){for(let A in n){let g=n[A],x=E.isInstancedMesh===!0?E.id:0,S=g[x];if(S!==void 0){for(let C in S){let P=S[C];for(let O in P)h(P[O].object),delete P[O];delete S[C]}delete g[x],Object.keys(g).length===0&&delete n[A]}}}function I(){N(),o=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:N,dispose:L,releaseStatesOfGeometry:D,releaseStatesOfObject:R,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function M1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function v1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==hi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==zn&&w!==li&&!R&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:T,maxSamples:L,samples:D}}function S1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Nn,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,y=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,v=M*4,T=y.clippingState||null;l.value=T,T=h(p,d,v,f);for(let L=0;L!==v;++L)T[L]=e[L];y.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let y=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<y)&&(m=new Float32Array(y));for(let v=0,T=f;v!==_;++v,T+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,T),m[T+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var _o=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:_s});r.uniforms.tEquirect.value=e;let o=new Wt(s,r),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=wn),new ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},zf=256,b1=3,E1=20,l0=256,c0=16,T1=3,w1=new $,A1=new he,Fl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ar(1,10,null),this._boxMesh=new Wt(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=w1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(A1));let m=new ar(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zf,fh(t))}_fromTexture(t,e){t.mapping===Ms||t.mapping===cr?this._setSize(t.image.length===0?zf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hf(t,!1,!1),n=Math.log2(t)-b1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ms||t.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=R1(),this._integrationMaterial=C1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/c0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-T1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(l0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Hf(i,t,e){return new _o(i,{minFilter:Ui,generateMipmaps:t,type:ci,colorSpace:Or,depthBuffer:e})}function yo(i,t,e){return new Si({name:i,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:Qe,blending:_s,depthTest:!1,depthWrite:!1})}function R1(){return yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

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
	`)}function C1(){return yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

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
	`)}function P1(){return yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E1}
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
	`)}function Gf(){return yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(){return yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===$a||f===Ja)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new _o(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===$a||f===Ja,_=f===Ms||f===cr;if(p||_){let m=e.get(d),y=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return n===null&&(n=new Fl(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Fl(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===$a?d.mapping=Ms:f===Ja&&(d.mapping=cr),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function L1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pr("WebGLRenderer: "+n+" extension not supported."),s}}}function D1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,y=0;if(m===void 0)return;let M=_!==null?_.array.length:m.array.length/3-1,v=m.count>=65535?Vr:kr,T=new v(Math.ceil(M/3)*6,1),L=T.array;if(_!==null){let w=_.array;y=_.version;for(let R=0,I=0;R<M;R+=3){let N=w[R+0],E=w[R+1],A=w[R+2];L[I++]=N,L[I++]=E,L[I++]=E,L[I++]=A,L[I++]=A,L[I++]=N}}else{y=m.version;for(let w=0,R=0;w<M;w+=3){let I=w+0,N=w+1,E=w+2;L[R++]=I,L[R++]=N,L[R++]=N,L[R++]=E,L[R++]=E,L[R++]=I}}T.version=y;let D=r.get(p);D&&t.remove(D),r.set(p,T)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function N1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function O1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U1(i,t,e){let n=new WeakMap,s=new $e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let I=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),_===!0&&(v=3);let T=a.attributes.position.count*v,L=1;T>t.maxTextureSize&&(L=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let D=new Float32Array(T*L*4*u),w=new Hr(D,T,L,u);w.type=li,w.needsUpdate=!0;let R=v*4;for(let N=0;N<u;N++){let E=m[N],A=y[N],g=M[N],x=T*L*4*N;for(let S=0;S<E.count;S++){let C=S*R;f===!0&&(s.fromBufferAttribute(E,S),D[x+C+0]=s.x,D[x+C+1]=s.y,D[x+C+2]=s.z,D[x+C+3]=0),p===!0&&(s.fromBufferAttribute(A,S),D[x+C+4]=s.x,D[x+C+5]=s.y,D[x+C+6]=s.z,D[x+C+7]=0),_===!0&&(s.fromBufferAttribute(g,S),D[x+C+8]=s.x,D[x+C+9]=s.y,D[x+C+10]=s.z,D[x+C+11]=g.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new It(T,L)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function F1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var B1={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Yc]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function z1(i,t,e,n,s,r){let o=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ee;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Wt(h,u),f=new or(-1,1,1,-1,0,1),p=null,_=null,m=!1,y,M=null,v=[],T=!1;this.setSize=function(L,D){o.setSize(L,D),a!==null&&a.setSize(L,D),l!==null&&l.setSize(L,D);for(let w=0;w<v.length;w++){let R=v[w];R.setSize&&R.setSize(L,D)}},this.setEffects=function(L){v=L,T=v.length>0&&v[0].isRenderPass===!0;let D=o.width,w=o.height;v.length>0&&a===null&&(a=new On(D,w,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new On(D,w,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&v.some(I=>I.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Oi(D,w),r===!0&&(c.format=Fi,c.type=vs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let I=0;I<v.length;I++){let N=v[I];N.setSize&&N.setSize(D,w),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(L,D){if(m||L.toneMapping===Yn&&v.length===0)return!1;if(M=D,D!==null){let w=D.width,R=D.height;(o.width!==w||o.height!==R)&&this.setSize(w,R)}return T===!1&&L.setRenderTarget(o),y=L.toneMapping,L.toneMapping=Yn,!0},this.hasRenderPass=function(){return T},this.end=function(L,D){L.toneMapping=y,m=!0;let w=o,R=a;for(let I=0;I<v.length;I++){let N=v[I];N.enabled!==!1&&(N.render(L,R,w,D),N.needsSwap!==!1&&(w=R,R=R===a?l:a))}if(p!==L.outputColorSpace||_!==L.toneMapping){p=L.outputColorSpace,_=L.toneMapping,u.defines={},Ce.getTransfer(p)===Ue&&(u.defines.SRGB_TRANSFER="");let I=B1[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,L.setRenderTarget(M),L.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var h0=new An,u0=new Oi(1,1),f0=new Jr(1),d0=new Hr,p0=new va,m0=new Zr,Vf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zl(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function W1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),an(e,n)}}function X1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),an(e,n)}}function q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),an(e,n)}}function Y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function K1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Hl(i){return i.version===0&&(i.compareFunction=lh,i.needsUpdate=!0),i}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hl(u0):r=h0,e.setTexture2D(t||r,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||p0,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hl(f0):r=m0,e.setTextureCube(t||r,s)}function sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||d0,s)}function rx(i){switch(i){case 5126:return H1;case 35664:return G1;case 35665:return k1;case 35666:return V1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return $1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return Q1;case 36295:return j1;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(i,t){i.uniform1fv(this.addr,t)}function ax(i,t){let e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function lx(i,t){let e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function cx(i,t){let e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function hx(i,t){let e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ux(i,t){let e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fx(i,t){let e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dx(i,t){i.uniform1iv(this.addr,t)}function px(i,t){i.uniform2iv(this.addr,t)}function mx(i,t){i.uniform3iv(this.addr,t)}function gx(i,t){i.uniform4iv(this.addr,t)}function xx(i,t){i.uniform1uiv(this.addr,t)}function _x(i,t){i.uniform2uiv(this.addr,t)}function yx(i,t){i.uniform3uiv(this.addr,t)}function Mx(i,t){i.uniform4uiv(this.addr,t)}function vx(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Hl(u0):o=h0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Sx(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||p0,r[o])}function bx(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Hl(f0):o=m0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ex(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||d0,r[o])}function Tx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return yx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Ex}}var Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rx(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tx(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Zf(i,t){i.seq.push(t),i.map[t.id]=t}function wx(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zf(e,c===void 0?new Ah(a,i,t):new Rh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ch(a),Zf(e,u)),e=u}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);wx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ax=37297,Rx=0;function Cx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jf=new ge;function Px(i){Ce._getMatrix(Jf,Ce.workingColorSpace,i);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Ur:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Cx(i.getShaderSource(t),a)}else return r}function Ix(i,t){let e=Px(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[Yc]:"ACESFilmic",[$c]:"AgX",[Jc]:"Neutral",[Zc]:"Custom"};function Dx(i,t){let e=Lx[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new $;function Nx(){Ce.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Ux(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xo(i){return i!==""}function Qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(Bx,zx)}function zx(i,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ph(e)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t0(i){return i.replace(Hx,Gx)}function Gx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function e0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var kx={[ao]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Vx(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[cr]:"ENVMAP_MODE_REFRACTION"};function Xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[Vc]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function Yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qx[i.combine]||"ENVMAP_BLENDING_NONE"}function Zx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Vx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xx(e),u=Yx(e),d=Ox(e),f=Ux(r),p=s.createProgram(),_,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),m.length>0&&(m+=`
`)):(_=[e0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),m=[e0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?be.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Ix("linearToOutputTexel",e.outputColorSpace),Nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),o=Ph(o),o=Qf(o,e),o=jf(o,e),a=Ph(a),a=Qf(a,e),a=jf(a,e),o=t0(o),a=t0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+_+o,v=y+m+a,T=$f(s,s.VERTEX_SHADER,M),L=$f(s,s.FRAGMENT_SHADER,v);s.attachShader(p,T),s.attachShader(p,L),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function D(N){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",A=s.getShaderInfoLog(T)||"",g=s.getShaderInfoLog(L)||"",x=E.trim(),S=A.trim(),C=g.trim(),P=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,L);else{let U=Kf(s,T,"vertex"),H=Kf(s,L,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+x+`
`+U+`
`+H)}else x!==""?ce("WebGLProgram: Program Info Log:",x):(S===""||C==="")&&(O=!1);O&&(N.diagnostics={runnable:P,programLog:x,vertexShader:{log:S,prefix:_},fragmentShader:{log:C,prefix:m}})}s.deleteShader(T),s.deleteShader(L),w=new ur(s,p),R=Fx(s,p)}let w;this.getUniforms=function(){return w===void 0&&D(this),w};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Ax)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=L,this}var $x=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lh(t),e.set(t,n)),n}},Lh=class{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}};function Jx(i){return i===rs||i===po||i===mo}function Kx(i,t,e,n,s,r){let o=new Gr,a=new Ih,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,R,I,N,E,A){let g=N.fog,x=E.geometry,S=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,C=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,P=t.get(w.envMap||S,C),O=d[w.type],U=n.precision;w.precision!==null&&(U=n.getMaxPrecision(w.precision),U!==w.precision&&ce("WebGLProgram.getParameters:",w.precision,"not supported, using",U,"instead."));let H=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,F=H!==void 0?H.length:0,G=0;x.morphAttributes.position!==void 0&&(G=1),x.morphAttributes.normal!==void 0&&(G=2),x.morphAttributes.color!==void 0&&(G=3);let k,X,J,q;if(O){let Gt=Ei[O];k=Gt.vertexShader,X=Gt.fragmentShader}else{k=w.vertexShader,X=w.fragmentShader;let Gt=a.getVertexShaderStage(w),Fe=a.getFragmentShaderStage(w);a.update(w,Gt,Fe),J=Gt.id,q=Fe.id}let tt=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),nt=E.isInstancedMesh===!0,bt=E.isBatchedMesh===!0,ft=!!w.map,xt=!!w.matcap,At=!!P,it=At&&P.isPMREMTexture===!0,yt=!!w.aoMap,pt=!!w.lightMap,at=!!w.bumpMap&&w.wireframe===!1,ut=!!w.normalMap,Ot=!!w.displacementMap,vt=!!w.emissiveMap,Et=!!w.metalnessMap,Ht=!!w.roughnessMap,wt=w.anisotropy>0,Z=w.clearcoat>0,de=w.diffuseRoughness>0,Ct=w.dispersion>0,Jt=w.retroreflectivity>0,Tt=w.iridescence>0,ae=w.sheen>0,Ut=w.transmission>0,zt=wt&&!!w.anisotropyMap,V=Z&&!!w.clearcoatMap,B=Z&&!!w.clearcoatNormalMap,st=Z&&!!w.clearcoatRoughnessMap,et=de&&!!w.diffuseRoughnessMap,Q=Tt&&!!w.iridescenceMap,gt=Tt&&!!w.iridescenceThicknessMap,Mt=ae&&!!w.sheenColorMap,lt=ae&&!!w.sheenRoughnessMap,ht=!!w.specularMap,St=!!w.specularColorMap,Y=!!w.specularIntensityMap,_t=Ut&&!!w.transmissionMap,mt=Ut&&!!w.thicknessMap,Nt=!!w.gradientMap,Pt=!!w.alphaMap,Dt=w.alphaTest>0,qt=!!w.alphaHash,_e=!!w.extensions,Lt=Yn;w.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let le=it?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Se={shaderID:O,shaderType:w.type,shaderName:w.name,vertexShader:k,fragmentShader:X,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:U,batching:bt,batchingColor:bt&&E._colorsTexture!==null,instancing:nt,instancingColor:nt&&E.instanceColor!==null,instancingMorph:nt&&E.morphTexture!==null,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:ft,matcap:xt,envMap:At,envMapMode:At&&P.mapping,envMapPMREM:it,envMapMaxLod:it?le.length-1:null,envMapSize:it?le[0].width:null,aoMap:yt,lightMap:pt,bumpMap:at,normalMap:ut,displacementMap:Ot,emissiveMap:vt,normalMapObjectSpace:ut&&w.normalMapType===yf,normalMapTangentSpace:ut&&w.normalMapType===rh,packedNormalMap:ut&&w.normalMapType===rh&&Jx(w.normalMap.format),metalnessMap:Et,roughnessMap:Ht,anisotropy:wt,anisotropyMap:zt,clearcoat:Z,clearcoatMap:V,clearcoatNormalMap:B,clearcoatRoughnessMap:st,diffuseRoughness:de,diffuseRoughnessMap:et,dispersion:Ct,retroreflection:Jt,iridescence:Tt,iridescenceMap:Q,iridescenceThicknessMap:gt,sheen:ae,sheenColorMap:Mt,sheenRoughnessMap:lt,specularMap:ht,specularColorMap:St,specularIntensityMap:Y,transmission:Ut,transmissionMap:_t,thicknessMap:mt,gradientMap:Nt,opaque:w.transparent===!1&&w.blending===is&&w.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Dt,alphaHash:qt,combine:w.combine,mapUv:ft&&f(w.map.channel),aoMapUv:yt&&f(w.aoMap.channel),lightMapUv:pt&&f(w.lightMap.channel),bumpMapUv:at&&f(w.bumpMap.channel),normalMapUv:ut&&f(w.normalMap.channel),displacementMapUv:Ot&&f(w.displacementMap.channel),emissiveMapUv:vt&&f(w.emissiveMap.channel),metalnessMapUv:Et&&f(w.metalnessMap.channel),roughnessMapUv:Ht&&f(w.roughnessMap.channel),anisotropyMapUv:zt&&f(w.anisotropyMap.channel),clearcoatMapUv:V&&f(w.clearcoatMap.channel),clearcoatNormalMapUv:B&&f(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&f(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(w.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(w.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(w.sheenColorMap.channel),sheenRoughnessMapUv:lt&&f(w.sheenRoughnessMap.channel),specularMapUv:ht&&f(w.specularMap.channel),specularColorMapUv:St&&f(w.specularColorMap.channel),specularIntensityMapUv:Y&&f(w.specularIntensityMap.channel),transmissionMapUv:_t&&f(w.transmissionMap.channel),thicknessMapUv:mt&&f(w.thicknessMap.channel),alphaMapUv:Pt&&f(w.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(ut||wt),vertexNormals:!!x.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!x.attributes.uv&&(ft||Pt),fog:!!g,useFog:w.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||x.attributes.normal===void 0&&ut===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:W,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:G,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:A.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:ft&&w.map.isVideoTexture===!0&&Ce.getTransfer(w.map.colorSpace)===Ue,decodeVideoTextureEmissive:vt&&w.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(w.emissiveMap.colorSpace)===Ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ve,flipSided:w.side===Qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:_e&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&w.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function _(w){let R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)R.push(I),R.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(m(R,w),y(R,w),R.push(i.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function m(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapPMREM),w.push(R.envMapMaxLod),w.push(R.envMapSize),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.diffuseRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.numSunLights),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numSunLightShadows),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.numLightProbeGrids),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function y(w,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),w.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),w.push(o.mask)}function M(w){let R=d[w.type],I;if(R){let N=Ei[R];I=Uf.clone(N.uniforms)}else I=w.uniforms;return I}function v(w,R){let I=h.get(R);return I!==void 0?++I.usedTimes:(I=new Zx(i,R,w,s),c.push(I),h.set(R,I)),I}function T(w){if(--w.usedTimes===0){let R=c.indexOf(w);c[R]=c[c.length-1],c.pop(),h.delete(w.cacheKey),w.destroy()}}function L(w){a.remove(w)}function D(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:v,releaseProgram:T,releaseShaderCache:L,programs:c,dispose:D}}function Qx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function n0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function i0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,m,y){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:y},i[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=o(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=m,M.group=y),t++,M}function l(d,f,p,_,m,y,M){M.reversedDepth===!0&&(m=-m);let v=a(d,f,p,_,m,y);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function c(d,f,p,_,m,y){let M=a(d,f,p,_,m,y);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||jx),n.length>1&&n.sort(f||n0),s.length>1&&s.sort(f||n0)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function t_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new i0,i.set(n,[o])):s>=r.length?(o=new i0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new he};break;case"SpotLight":e={position:new $,direction:new $,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function n_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var i_=0;function s_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r_(i){let t=new e_,e=n_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new $);let s=new $,r=new Le,o=new Le;function a(c){let h=0,u=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,p=0,_=0,m=0,y=0,M=0,v=0,T=0,L=0,D=0,w=0,R=0,I=0,N=0;c.sort(s_);for(let A=0,g=c.length;A<g;A++){let x=c[A],S=x.color,C=x.intensity,P=x.distance,O=null;if(x.shadow&&x.shadow.map&&(x.shadow.map.texture.format===rs?O=x.shadow.map.texture:O=x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)h+=S.r*C,u+=S.g*C,d+=S.b*C;else if(x.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(x.sh.coefficients[U],C);N++}else if(x.isSunLight){let U=t.get(x);if(U.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let H=x.shadow,F=e.get(x);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=F,n.sunShadowMap[p]=O;let G=H.getViewportCount();for(let k=0;k<G;k++)n.sunShadowMatrix[_+k]=H.getMatrix(k),n.sunShadowCascade[_+k]=H._cascadeData[k];_+=G,p++}n.sun[f]=U,f++}else if(x.isDirectionalLight){let U=t.get(x);if(U.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let H=x.shadow,F=e.get(x);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.directionalShadow[m]=F,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=x.shadow.matrix,L++}n.directional[m]=U,m++}else if(x.isSpotLight){let U=t.get(x);U.position.setFromMatrixPosition(x.matrixWorld),U.color.copy(S).multiplyScalar(C),U.distance=P,U.coneCos=Math.cos(x.angle),U.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),U.decay=x.decay,n.spot[M]=U;let H=x.shadow;if(x.map&&(n.spotLightMap[R]=x.map,R++,H.updateMatrices(x),x.castShadow&&I++),n.spotLightMatrix[M]=H.matrix,x.castShadow){let F=e.get(x);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.spotShadow[M]=F,n.spotShadowMap[M]=O,w++}M++}else if(x.isRectAreaLight){let U=t.get(x);U.color.copy(S).multiplyScalar(C),U.halfWidth.set(x.width*.5,0,0),U.halfHeight.set(0,x.height*.5,0),n.rectArea[v]=U,v++}else if(x.isPointLight){let U=t.get(x);if(U.color.copy(x.color).multiplyScalar(x.intensity),U.distance=x.distance,U.decay=x.decay,x.castShadow){let H=x.shadow,F=e.get(x);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,F.shadowCameraNear=H.camera.near,F.shadowCameraFar=H.camera.far,n.pointShadow[y]=F,n.pointShadowMap[y]=O,n.pointShadowMatrix[y]=x.shadow.matrix,D++}n.point[y]=U,y++}else if(x.isHemisphereLight){let U=t.get(x);U.skyColor.copy(x.color).multiplyScalar(C),U.groundColor.copy(x.groundColor).multiplyScalar(C),n.hemi[T]=U,T++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==y||E.spotLength!==M||E.rectAreaLength!==v||E.hemiLength!==T||E.numSunShadows!==p||E.numDirectionalShadows!==L||E.numPointShadows!==D||E.numSpotShadows!==w||E.numSpotMaps!==R||E.numLightProbes!==N)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=v,n.point.length=y,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+R-I,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=N,E.sunLength=f,E.directionalLength=m,E.pointLength=y,E.spotLength=M,E.rectAreaLength=v,E.hemiLength=T,E.numSunShadows=p,E.numDirectionalShadows=L,E.numPointShadows=D,E.numSpotShadows=w,E.numSpotMaps=R,E.numLightProbes=N,n.version=i_++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,y=h.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let T=c[M];if(T.isSunLight){let L=n.sun[u];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(y),u++}else if(T.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(y),d++}else if(T.isSpotLight){let L=n.spot[p];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(y),p++}else if(T.isRectAreaLight){let L=n.rectArea[_];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(y),o.identity(),r.copy(T.matrixWorld),r.premultiply(y),o.extractRotation(r),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),_++}else if(T.isPointLight){let L=n.point[f];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(y),f++}else if(T.isHemisphereLight){let L=n.hemi[m];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(y),m++}}}return{setup:a,setupView:l,state:n}}function s0(i){let t=new r_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function o_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new s0(i),t.set(s,[a])):r>=o.length?(a=new s0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`,c_=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],h_=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],r0=new Le,go=new $,wh=new $;function u_(i,t,e){let n=new gs,s=new It,r=new It,o=new $e,a=new Na,l=new Oa,c={},h=e.maxTextureSize,u={[ns]:Qe,[Qe]:ns,[Ve]:Ve},d=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:a_,fragmentShader:l_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ee;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Wt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let y=this.type;this.render=function(D,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;this.type===$u&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let I=i.getRenderTarget(),N=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),A=i.state;A.setBlending(_s),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let g=y!==this.type;g&&w.traverse(function(x){x.material&&(Array.isArray(x.material)?x.material.forEach(S=>S.needsUpdate=!0):x.material.needsUpdate=!0)});for(let x=0,S=D.length;x<S;x++){let C=D[x],P=C.shadow;if(P===void 0){ce("WebGLShadowMap:",C,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let O=P.getFrameExtents();s.multiply(O),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,P.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=U,P.map===null||g===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===lr){if(C.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new On(s.x,s.y,{format:rs,type:ci,minFilter:wn,magFilter:wn,generateMipmaps:!1}),P.map.texture.name=C.name+".shadowMap",P.map.depthTexture=new Oi(s.x,s.y,li),P.map.depthTexture.name=C.name+".shadowMapDepth",P.map.depthTexture.format=Ni,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=dn,P.map.depthTexture.magFilter=dn}else C.isPointLight?(P.map=new _o(s.x),P.map.depthTexture=new Jr(s.x,ai)):(P.map=new On(s.x,s.y),P.map.depthTexture=new Oi(s.x,s.y,ai)),P.map.depthTexture.name=C.name+".shadowMap",P.map.depthTexture.format=Ni,this.type===ao?(P.map.depthTexture.compareFunction=U?ah:oh,P.map.depthTexture.minFilter=wn,P.map.depthTexture.magFilter=wn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=dn,P.map.depthTexture.magFilter=dn);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let H=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();C.isPointLight!==!0&&P.updateMatrices(C,R);let F=P.camera.layers.mask&4294967294?P.camera.layers:R.layers;for(let G=0;G<H;G++){let k=P.getCamera(G);if(C.isPointLight){let X=P.camera,J=P.matrix,q=C.distance||X.far;q!==X.far&&(X.far=q,X.updateProjectionMatrix()),go.setFromMatrixPosition(C.matrixWorld),X.position.copy(go),wh.copy(X.position),wh.add(c_[G]),X.up.copy(h_[G]),X.lookAt(wh),X.updateMatrixWorld(),J.makeTranslation(-go.x,-go.y,-go.z),r0.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),P._frustum.setFromProjectionMatrix(r0,X.coordinateSystem,X.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,G),i.clear();else{G===0&&(i.setRenderTarget(P.map),i.clear());let X=P.getViewport(G);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),A.viewport(o)}n=P.getFrustum(G),T(w,R,k,C,F,this.type)}P.isPointLightShadow!==!0&&this.type===lr&&M(P,R),P.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(I,N,E)};function M(D,w){let R=t.update(_);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null?D.mapPass=new On(s.x,s.y,{format:rs,type:ci}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),d.uniforms.shadow_pass.value=D.map.depthTexture,d.uniforms.resolution.value.set(D.map.width,D.map.height),d.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(w,null,R,d,_,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value.set(D.map.width,D.map.height),f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(w,null,R,f,_,null)}function v(D,w,R,I){let N=null,E=R.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(E!==void 0)N=E;else if(N=R.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let A=N.uuid,g=w.uuid,x=c[A];x===void 0&&(x={},c[A]=x);let S=x[g];S===void 0&&(S=N.clone(),x[g]=S,w.addEventListener("dispose",L)),N=S}if(N.visible=w.visible,N.wireframe=w.wireframe,I===lr?N.side=w.shadowSide!==null?w.shadowSide:w.side:N.side=w.shadowSide!==null?w.shadowSide:u[w.side],N.alphaMap=w.alphaMap,N.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,N.map=w.map,N.clipShadows=w.clipShadows,N.clippingPlanes=w.clippingPlanes,N.clipIntersection=w.clipIntersection,N.displacementMap=w.displacementMap,N.displacementScale=w.displacementScale,N.displacementBias=w.displacementBias,N.wireframeLinewidth=w.wireframeLinewidth,N.linewidth=w.linewidth,R.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let A=i.properties.get(N);A.light=R}return N}function T(D,w,R,I,N,E){if(D.visible===!1)return;if(D.layers.test(N)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&E===lr)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,D.matrixWorld);let x=t.update(D),S=D.material;if(Array.isArray(S)){let C=x.groups;for(let P=0,O=C.length;P<O;P++){let U=C[P],H=S[U.materialIndex];if(H&&H.visible){let F=v(D,H,I,E);D.onBeforeShadow(i,D,w,R,x,F,U),i.renderBufferDirect(R,null,x,F,D,U),D.onAfterShadow(i,D,w,R,x,F,U)}}}else if(S.visible){let C=v(D,S,I,E);D.onBeforeShadow(i,D,w,R,x,C,null),i.renderBufferDirect(R,null,x,C,D,null),D.onAfterShadow(i,D,w,R,x,C,null)}}let g=D.children;for(let x=0,S=g.length;x<S;x++)T(g[x],w,R,I,N,E)}function L(D){D.target.removeEventListener("dispose",L);for(let R in c){let I=c[R],N=D.target.uuid;N in I&&(I[N].dispose(),delete I[N])}}}function f_(i,t){function e(){let Y=!1,_t=new $e,mt=null,Nt=new $e(0,0,0,0);return{setMask:function(Pt){mt!==Pt&&!Y&&(i.colorMask(Pt,Pt,Pt,Pt),mt=Pt)},setLocked:function(Pt){Y=Pt},setClear:function(Pt,Dt,qt,_e,Lt){Lt===!0&&(Pt*=_e,Dt*=_e,qt*=_e),_t.set(Pt,Dt,qt,_e),Nt.equals(_t)===!1&&(i.clearColor(Pt,Dt,qt,_e),Nt.copy(_t))},reset:function(){Y=!1,mt=null,Nt.set(-1,0,0,0)}}}function n(){let Y=!1,_t=!1,mt=null,Nt=null,Pt=null;return{setReversed:function(Dt){if(_t!==Dt){let qt=t.get("EXT_clip_control");Dt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),_t=Dt;let _e=Pt;Pt=null,this.setClear(_e)}},getReversed:function(){return _t},setTest:function(Dt){Dt?W(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(Dt){mt!==Dt&&!Y&&(i.depthMask(Dt),mt=Dt)},setFunc:function(Dt){if(_t&&(Dt=Cf[Dt]),Nt!==Dt){switch(Dt){case ha:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case fa:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=Dt}},setLocked:function(Dt){Y=Dt},setClear:function(Dt){Pt!==Dt&&(Pt=Dt,_t&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){Y=!1,mt=null,Nt=null,Pt=null,_t=!1}}}function s(){let Y=!1,_t=null,mt=null,Nt=null,Pt=null,Dt=null,qt=null,_e=null,Lt=null;return{setTest:function(le){Y||(le?W(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(le){_t!==le&&!Y&&(i.stencilMask(le),_t=le)},setFunc:function(le,Se,Gt){(mt!==le||Nt!==Se||Pt!==Gt)&&(i.stencilFunc(le,Se,Gt),mt=le,Nt=Se,Pt=Gt)},setOp:function(le,Se,Gt){(Dt!==le||qt!==Se||_e!==Gt)&&(i.stencilOp(le,Se,Gt),Dt=le,qt=Se,_e=Gt)},setLocked:function(le){Y=le},setClear:function(le){Lt!==le&&(i.clearStencil(le),Lt=le)},reset:function(){Y=!1,_t=null,mt=null,Nt=null,Pt=null,Dt=null,qt=null,_e=null,Lt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,y=null,M=null,v=null,T=null,L=null,D=null,w=null,R=new he(0,0,0),I=0,N=!1,E=null,A=null,g=null,x=null,S=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),P=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),P=O>=2);let H=null,F={},G=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),X=new $e().fromArray(G),J=new $e().fromArray(k);function q(Y,_t,mt,Nt){let Pt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(Y,Dt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<mt;qt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(_t+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Dt}let tt={};tt[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(Ys),at(!1),ut(Bc),W(i.CULL_FACE),yt(_s);function W(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function nt(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function bt(Y,_t){return d[Y]!==_t?(i.bindFramebuffer(Y,_t),d[Y]=_t,Y===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_t),Y===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function ft(Y,_t){let mt=p,Nt=!1;if(Y){mt=f.get(_t),mt===void 0&&(mt=[],f.set(_t,mt));let Pt=Y.textures;if(mt.length!==Pt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,qt=Pt.length;Dt<qt;Dt++)mt[Dt]=i.COLOR_ATTACHMENT0+Dt;mt.length=Pt.length,Nt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(mt)}function xt(Y){return _!==Y?(i.useProgram(Y),_=Y,!0):!1}let At={[ys]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};At[ju]=i.MIN,At[tf]=i.MAX;let it={[ef]:i.ZERO,[nf]:i.ONE,[sf]:i.SRC_COLOR,[Gc]:i.SRC_ALPHA,[hf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[of]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[ff]:i.ONE_MINUS_CONSTANT_COLOR,[df]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(Y,_t,mt,Nt,Pt,Dt,qt,_e,Lt,le){if(Y===_s){m===!0&&(nt(i.BLEND),m=!1);return}if(m===!1&&(W(i.BLEND),m=!0),Y!==Ju){if(Y!==y||le!==N){if((M!==ys||L!==ys)&&(i.blendEquation(i.FUNC_ADD),M=ys,L=ys),le)switch(Y){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.ONE,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",Y);break}else switch(Y){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zc:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",Y);break}v=null,T=null,D=null,w=null,R.set(0,0,0),I=0,y=Y,N=le}return}Pt=Pt||_t,Dt=Dt||mt,qt=qt||Nt,(_t!==M||Pt!==L)&&(i.blendEquationSeparate(At[_t],At[Pt]),M=_t,L=Pt),(mt!==v||Nt!==T||Dt!==D||qt!==w)&&(i.blendFuncSeparate(it[mt],it[Nt],it[Dt],it[qt]),v=mt,T=Nt,D=Dt,w=qt),(_e.equals(R)===!1||Lt!==I)&&(i.blendColor(_e.r,_e.g,_e.b,Lt),R.copy(_e),I=Lt),y=Y,N=!1}function pt(Y,_t){Y.side===Ve?nt(i.CULL_FACE):W(i.CULL_FACE);let mt=Y.side===Qe;_t&&(mt=!mt),at(mt),Y.blending===is&&Y.transparent===!1?yt(_s):yt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Nt=Y.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),vt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(Y){E!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),E=Y)}function ut(Y){Y!==Yu?(W(i.CULL_FACE),Y!==A&&(Y===Bc?i.cullFace(i.BACK):Y===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),A=Y}function Ot(Y){Y!==g&&(P&&i.lineWidth(Y),g=Y)}function vt(Y,_t,mt){Y?(W(i.POLYGON_OFFSET_FILL),(x!==_t||S!==mt)&&(x=_t,S=mt,o.getReversed()&&(_t=-_t,mt=-mt),i.polygonOffset(_t,mt))):nt(i.POLYGON_OFFSET_FILL)}function Et(Y){Y?W(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Ht(Y){Y===void 0&&(Y=i.TEXTURE0+C-1),H!==Y&&(i.activeTexture(Y),H=Y)}function wt(Y,_t,mt){mt===void 0&&(H===null?mt=i.TEXTURE0+C-1:mt=H);let Nt=F[mt];Nt===void 0&&(Nt={type:void 0,texture:void 0},F[mt]=Nt),(Nt.type!==Y||Nt.texture!==_t)&&(H!==mt&&(i.activeTexture(mt),H=mt),i.bindTexture(Y,_t||tt[Y]),Nt.type=Y,Nt.texture=_t)}function Z(){let Y=F[H];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function Jt(){try{i.texSubImage2D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function zt(){try{i.texStorage2D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function V(){try{i.texStorage3D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function B(){try{i.texImage2D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function st(){try{i.texImage3D(...arguments)}catch(Y){fe("WebGLState:",Y)}}function et(Y){return u[Y]!==void 0?u[Y]:i.getParameter(Y)}function Q(Y,_t){u[Y]!==_t&&(i.pixelStorei(Y,_t),u[Y]=_t)}function gt(Y){X.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),X.copy(Y))}function Mt(Y){J.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),J.copy(Y))}function lt(Y,_t){let mt=c.get(_t);mt===void 0&&(mt=new WeakMap,c.set(_t,mt));let Nt=mt.get(Y);Nt===void 0&&(Nt=i.getUniformBlockIndex(_t,Y.name),i.uniformBlockBinding(_t,Nt,Nt),mt.set(Y,Nt))}function ht(Y,_t,mt){let Pt=c.get(_t).get(Y);l[Pt]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,mt),l[Pt]=mt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,F={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,y=null,M=null,v=null,T=null,L=null,D=null,w=null,R=new he(0,0,0),I=0,N=!1,E=null,A=null,g=null,x=null,S=null,X.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:nt,bindFramebuffer:bt,drawBuffers:ft,useProgram:xt,setBlending:yt,setMaterial:pt,setFlipSided:at,setCullFace:ut,setLineWidth:Ot,setPolygonOffset:vt,setScissorTest:Et,activeTexture:Ht,bindTexture:wt,unbindTexture:Z,compressedTexImage2D:de,compressedTexImage3D:Ct,texImage2D:B,texImage3D:st,pixelStorei:Q,getParameter:et,updateUBOMapping:lt,uniformBlockBinding:ht,texStorage2D:zt,texStorage3D:V,texSubImage2D:Jt,texSubImage3D:Tt,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ut,scissor:gt,viewport:Mt,reset:St}}function d_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(V=>p.delete(V)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(V,B){return m?new OffscreenCanvas(V,B):Br("canvas")}function M(V,B,st){let et=1,Q=zt(V);if((Q.width>st||Q.height>st)&&(et=st/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let gt=Math.floor(et*Q.width),Mt=Math.floor(et*Q.height);d===void 0&&(d=y(gt,Mt));let lt=B?y(gt,Mt):d;return lt.width=gt,lt.height=Mt,lt.getContext("2d").drawImage(V,0,0,gt,Mt),ce("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+gt+"x"+Mt+")."),lt}else return"data"in V&&ce("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),V;return V}function v(V){return V.generateMipmaps}function T(V){i.generateMipmap(V)}function L(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(V,B,st,et,Q,gt=!1){if(V!==null){if(i[V]!==void 0)return i[V];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Mt;et&&(Mt=t.get("EXT_texture_norm16"),Mt||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=B;if(B===i.RED&&(st===i.FLOAT&&(lt=i.R32F),st===i.HALF_FLOAT&&(lt=i.R16F),st===i.UNSIGNED_BYTE&&(lt=i.R8),st===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.R16_EXT),st===i.SHORT&&Mt&&(lt=Mt.R16_SNORM_EXT)),B===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(lt=i.R8UI),st===i.UNSIGNED_SHORT&&(lt=i.R16UI),st===i.UNSIGNED_INT&&(lt=i.R32UI),st===i.BYTE&&(lt=i.R8I),st===i.SHORT&&(lt=i.R16I),st===i.INT&&(lt=i.R32I)),B===i.RG&&(st===i.FLOAT&&(lt=i.RG32F),st===i.HALF_FLOAT&&(lt=i.RG16F),st===i.UNSIGNED_BYTE&&(lt=i.RG8),st===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.RG16_EXT),st===i.SHORT&&Mt&&(lt=Mt.RG16_SNORM_EXT)),B===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(lt=i.RG8UI),st===i.UNSIGNED_SHORT&&(lt=i.RG16UI),st===i.UNSIGNED_INT&&(lt=i.RG32UI),st===i.BYTE&&(lt=i.RG8I),st===i.SHORT&&(lt=i.RG16I),st===i.INT&&(lt=i.RG32I)),B===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),st===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),st===i.UNSIGNED_INT&&(lt=i.RGB32UI),st===i.BYTE&&(lt=i.RGB8I),st===i.SHORT&&(lt=i.RGB16I),st===i.INT&&(lt=i.RGB32I)),B===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),st===i.UNSIGNED_INT&&(lt=i.RGBA32UI),st===i.BYTE&&(lt=i.RGBA8I),st===i.SHORT&&(lt=i.RGBA16I),st===i.INT&&(lt=i.RGBA32I)),B===i.RGB&&(st===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.RGB16_EXT),st===i.SHORT&&Mt&&(lt=Mt.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),B===i.RGBA){let ht=gt?Ur:Ce.getTransfer(Q);st===i.FLOAT&&(lt=i.RGBA32F),st===i.HALF_FLOAT&&(lt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(lt=ht===Ue?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.RGBA16_EXT),st===i.SHORT&&Mt&&(lt=Mt.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function w(V,B){let st;return V?B===null||B===ai||B===vs?st=i.DEPTH24_STENCIL8:B===li?st=i.DEPTH32F_STENCIL8:B===hr&&(st=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===ai||B===vs?st=i.DEPTH_COMPONENT24:B===li?st=i.DEPTH_COMPONENT32F:B===hr&&(st=i.DEPTH_COMPONENT16),st}function R(V,B){return v(V)===!0||V.isFramebufferTexture&&V.minFilter!==dn&&V.minFilter!==wn?Math.log2(Math.max(B.width,B.height))+1:V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?B.mipmaps.length:1}function I(V){let B=new WeakRef(V);n.get(V).__ref=B,p.add(B),_.register(V,B,B)}function N(V){let B=n.get(V).__ref;B!==void 0&&(p.delete(B),_.unregister(B))}function E(V){g(V.target)}function A(V){x(V.target)}function g(V){V.removeEventListener("dispose",E),N(V),C(V),V.isVideoTexture&&h.delete(V),V.isHTMLTexture&&u.delete(V)}function x(V){V.removeEventListener("dispose",A),N(V),O(V)}function S(){for(let V of p){let B=V.deref();B!==void 0&&(B.isRenderTarget===!0?x(B):g(B))}p.clear(),u.clear()}function C(V){let B=n.get(V);if(B.__webglInit===void 0)return;let st=V.source,et=f.get(st);if(et){let Q=et[B.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&P(V),Object.keys(et).length===0&&f.delete(st)}n.remove(V)}function P(V){let B=n.get(V);i.deleteTexture(B.__webglTexture);let st=V.source,et=f.get(st);delete et[B.__cacheKey],o.memory.textures--}function O(V){let B=n.get(V);B.__depthDisposeCallback&&B.__depthDisposeCallback();let st=V.depthTexture;if(st&&st.renderTarget===V&&g(st),V.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(B.__webglFramebuffer[Q]))for(let gt=0;gt<B.__webglFramebuffer[Q].length;gt++)i.deleteFramebuffer(B.__webglFramebuffer[Q][gt]);else i.deleteFramebuffer(B.__webglFramebuffer[Q]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[Q])}else{if(Array.isArray(B.__webglFramebuffer))for(let Q=0;Q<B.__webglFramebuffer.length;Q++)i.deleteFramebuffer(B.__webglFramebuffer[Q]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let Q=0;Q<B.__webglColorRenderbuffer.length;Q++)B.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[Q]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let et=V.textures;for(let Q=0,gt=et.length;Q<gt;Q++){let Mt=n.get(et[Q]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(et[Q])}n.remove(V)}let U=0;function H(){U=0}function F(){return U}function G(V){U=V}function k(){let V=U;return V>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,V}function X(V){let B=[];return B.push(V.wrapS),B.push(V.wrapT),B.push(V.wrapR||0),B.push(V.magFilter),B.push(V.minFilter),B.push(V.anisotropy),B.push(V.internalFormat),B.push(V.format),B.push(V.type),B.push(V.generateMipmaps),B.push(V.mipmapsAutoUpdate),B.push(V.premultiplyAlpha),B.push(V.flipY),B.push(V.unpackAlignment),B.push(V.colorSpace),B.join()}function J(V,B){let st=n.get(V);if(V.isVideoTexture&&ae(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&st.__version!==V.version){let et=V.image;if(et===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(st,V,B);return}}else V.isExternalTexture&&(st.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+B)}function q(V,B){let st=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&st.__version!==V.version){pt(st,V,B);return}else V.isExternalTexture&&(st.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+B)}function tt(V,B){let st=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&st.__version!==V.version){pt(st,V,B);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+B)}function W(V,B){let st=n.get(V);if(V.version>0&&st.__version!==V.version){at(st,V,B);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+B)}let nt={[Zs]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},bt={[dn]:i.NEAREST,[xf]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},ft={[vf]:i.NEVER,[lh]:i.ALWAYS,[Sf]:i.LESS,[oh]:i.LEQUAL,[bf]:i.EQUAL,[ah]:i.GEQUAL,[Ef]:i.GREATER,[Tf]:i.NOTEQUAL};function xt(V,B){if(B.type===li&&t.has("OES_texture_float_linear")===!1&&(B.magFilter===wn||B.magFilter===Ka||B.magFilter===lo||B.magFilter===Ui||B.minFilter===wn||B.minFilter===Ka||B.minFilter===lo||B.minFilter===Ui)&&ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,nt[B.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,nt[B.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,nt[B.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,bt[B.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,bt[B.minFilter]),B.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,ft[B.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===dn||B.minFilter!==lo&&B.minFilter!==Ui||B.type===li&&t.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(V,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function At(V,B){let st=!1;V.__webglInit===void 0&&(V.__webglInit=!0,B.addEventListener("dispose",E),I(B));let et=B.source,Q=f.get(et);Q===void 0&&(Q={},f.set(et,Q));let gt=X(B);if(gt!==V.__cacheKey){Q[gt]===void 0&&(Q[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,st=!0),Q[gt].usedTimes++;let Mt=Q[V.__cacheKey];Mt!==void 0&&(Q[V.__cacheKey].usedTimes--,Mt.usedTimes===0&&P(B)),V.__cacheKey=gt,V.__webglTexture=Q[gt].texture}return st}function it(V,B,st){return Math.floor(Math.floor(V/st)/B)}function yt(V,B,st,et){let gt=V.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,B.width,B.height,st,et,B.data);else{gt.sort((Y,_t)=>Y.start-_t.start);let Mt=0;for(let Y=1;Y<gt.length;Y++){let _t=gt[Mt],mt=gt[Y],Nt=_t.start+_t.count,Pt=it(mt.start,B.width,4),Dt=it(_t.start,B.width,4);mt.start<=Nt+1&&Pt===Dt&&it(mt.start+mt.count-1,B.width,4)===Pt?_t.count=Math.max(_t.count,mt.start+mt.count-_t.start):(++Mt,gt[Mt]=mt)}gt.length=Mt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,B.width);for(let Y=0,_t=gt.length;Y<_t;Y++){let mt=gt[Y],Nt=Math.floor(mt.start/4),Pt=Math.ceil(mt.count/4),Dt=Nt%B.width,qt=Math.floor(Nt/B.width),_e=Pt,Lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,Dt,qt,_e,Lt,st,et,B.data)}V.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function pt(V,B,st){let et=i.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),B.isData3DTexture&&(et=i.TEXTURE_3D);let Q=At(V,B),gt=B.source;e.bindTexture(et,V.__webglTexture,i.TEXTURE0+st);let Mt=n.get(gt);if(gt.version!==Mt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let Lt=Ce.getPrimaries(Ce.workingColorSpace),le=B.colorSpace===Bi?null:Ce.getPrimaries(B.colorSpace),Se=B.colorSpace===Bi||Lt===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}e.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment);let ht=M(B.image,!1,s.maxTextureSize);ht=Ut(B,ht);let St=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),_t=D(B.internalFormat,St,Y,B.normalized,B.colorSpace,B.isVideoTexture);xt(et,B);let mt,Nt=B.mipmaps,Pt=B.isVideoTexture!==!0,Dt=Mt.__version===void 0||Q===!0,qt=gt.dataReady,_e=R(B,ht);if(B.isDepthTexture)_t=w(B.format===Fi,B.type),Dt&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,_t,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,_t,ht.width,ht.height,0,St,Y,null));else if(B.isDataTexture)if(Nt.length>0){Pt&&Dt&&e.texStorage2D(i.TEXTURE_2D,_e,_t,Nt[0].width,Nt[0].height);for(let Lt=0,le=Nt.length;Lt<le;Lt++)mt=Nt[Lt],Pt?qt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,mt.width,mt.height,St,Y,mt.data):e.texImage2D(i.TEXTURE_2D,Lt,_t,mt.width,mt.height,0,St,Y,mt.data);B.generateMipmaps=!1}else Pt?(Dt&&e.texStorage2D(i.TEXTURE_2D,_e,_t,ht.width,ht.height),qt&&yt(B,ht,St,Y)):e.texImage2D(i.TEXTURE_2D,0,_t,ht.width,ht.height,0,St,Y,ht.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){Pt&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,_t,Nt[0].width,Nt[0].height,ht.depth);for(let Lt=0,le=Nt.length;Lt<le;Lt++)if(mt=Nt[Lt],B.format!==hi)if(St!==null)if(Pt){if(qt)if(B.layerUpdates.size>0){let Se=yh(mt.width,mt.height,B.format,B.type);for(let Gt of B.layerUpdates){let Fe=mt.data.subarray(Gt*Se/mt.data.BYTES_PER_ELEMENT,(Gt+1)*Se/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,Gt,mt.width,mt.height,1,St,Fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,mt.width,mt.height,ht.depth,St,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Lt,_t,mt.width,mt.height,ht.depth,0,mt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,mt.width,mt.height,ht.depth,St,Y,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Lt,_t,mt.width,mt.height,ht.depth,0,St,Y,mt.data);B.layerUpdates.size>0&&B.clearLayerUpdates()}else{Pt&&Dt&&e.texStorage2D(i.TEXTURE_2D,_e,_t,Nt[0].width,Nt[0].height);for(let Lt=0,le=Nt.length;Lt<le;Lt++)mt=Nt[Lt],B.format!==hi?St!==null?Pt?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Lt,0,0,mt.width,mt.height,St,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Lt,_t,mt.width,mt.height,0,mt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?qt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,mt.width,mt.height,St,Y,mt.data):e.texImage2D(i.TEXTURE_2D,Lt,_t,mt.width,mt.height,0,St,Y,mt.data)}else if(B.isDataArrayTexture)if(Pt){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,_t,ht.width,ht.height,ht.depth),qt)if(B.layerUpdates.size>0){let Lt=yh(ht.width,ht.height,B.format,B.type);for(let le of B.layerUpdates){let Se=ht.data.subarray(le*Lt/ht.data.BYTES_PER_ELEMENT,(le+1)*Lt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,ht.width,ht.height,1,St,Y,Se)}B.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,St,Y,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,ht.width,ht.height,ht.depth,0,St,Y,ht.data);else if(B.isData3DTexture)Pt?(Dt&&e.texStorage3D(i.TEXTURE_3D,_e,_t,ht.width,ht.height,ht.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,St,Y,ht.data)):e.texImage3D(i.TEXTURE_3D,0,_t,ht.width,ht.height,ht.depth,0,St,Y,ht.data);else if(B.isFramebufferTexture){if(Dt)if(Pt)e.texStorage2D(i.TEXTURE_2D,_e,_t,ht.width,ht.height);else{let Lt=ht.width,le=ht.height;for(let Se=0;Se<_e;Se++)e.texImage2D(i.TEXTURE_2D,Se,_t,Lt,le,0,St,Y,null),Lt>>=1,le>>=1}}else if(B.isHTMLTexture){if("texElementImage2D"in i){let Lt=i.canvas;if(Lt.hasAttribute("layoutsubtree")||Lt.setAttribute("layoutsubtree","true"),ht.parentNode!==Lt){Lt.appendChild(ht),u.add(B),Lt.onpaint=le=>{let Se=le.changedElements;for(let Gt of u)Se.includes(Gt.image)&&(Gt.needsUpdate=!0)},Lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let Se=i.RGBA,Gt=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Se,Gt,Fe,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Pt&&Dt){let Lt=zt(Nt[0]);e.texStorage2D(i.TEXTURE_2D,_e,_t,Lt.width,Lt.height)}for(let Lt=0,le=Nt.length;Lt<le;Lt++)mt=Nt[Lt],Pt?qt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,St,Y,mt):e.texImage2D(i.TEXTURE_2D,Lt,_t,St,Y,mt);B.generateMipmaps=!1}else if(Pt){if(Dt){let Lt=zt(ht);e.texStorage2D(i.TEXTURE_2D,_e,_t,Lt.width,Lt.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Y,ht)}else e.texImage2D(i.TEXTURE_2D,0,_t,St,Y,ht);v(B)&&B.mipmapsAutoUpdate===!0&&T(et),Mt.__version=gt.version,B.onUpdate&&B.onUpdate(B)}V.__version=B.version}function at(V,B,st){if(B.image.length!==6)return;let et=At(V,B),Q=B.source;e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+st);let gt=n.get(Q);if(Q.version!==gt.__version||et===!0){e.activeTexture(i.TEXTURE0+st);let Mt=Ce.getPrimaries(Ce.workingColorSpace),lt=B.colorSpace===Bi?null:Ce.getPrimaries(B.colorSpace),ht=B.colorSpace===Bi||Mt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let St=B.isCompressedTexture||B.image[0].isCompressedTexture,Y=B.image[0]&&B.image[0].isDataTexture,_t=[];for(let Gt=0;Gt<6;Gt++)!St&&!Y?_t[Gt]=M(B.image[Gt],!0,s.maxCubemapSize):_t[Gt]=Y?B.image[Gt].image:B.image[Gt],_t[Gt]=Ut(B,_t[Gt]);let mt=_t[0],Nt=r.convert(B.format,B.colorSpace),Pt=r.convert(B.type),Dt=D(B.internalFormat,Nt,Pt,B.normalized,B.colorSpace),qt=B.isVideoTexture!==!0,_e=gt.__version===void 0||et===!0,Lt=Q.dataReady,le=R(B,mt);xt(i.TEXTURE_CUBE_MAP,B);let Se;if(B.isDepthTexture){if(Dt=w(B.format===Fi,B.type),_e)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,mt.width,mt.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Dt,mt.width,mt.height,0,Nt,Pt,null)}else if(St){qt&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Dt,mt.width,mt.height);for(let Gt=0;Gt<6;Gt++){Se=_t[Gt].mipmaps;for(let Fe=0;Fe<Se.length;Fe++){let cn=Se[Fe];B.format!==hi?Nt!==null?qt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Fe,0,0,cn.width,cn.height,Nt,cn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Fe,Dt,cn.width,cn.height,0,cn.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Fe,0,0,cn.width,cn.height,Nt,Pt,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Fe,Dt,cn.width,cn.height,0,Nt,Pt,cn.data)}}}else{if(Se=B.mipmaps,qt&&_e){Se.length>0&&le++;let Gt=zt(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Dt,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(Y){qt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,_t[Gt].width,_t[Gt].height,Nt,Pt,_t[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Dt,_t[Gt].width,_t[Gt].height,0,Nt,Pt,_t[Gt].data);for(let Fe=0;Fe<Se.length;Fe++){let ki=Se[Fe].image[Gt].image;qt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Fe+1,0,0,ki.width,ki.height,Nt,Pt,ki.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Fe+1,Dt,ki.width,ki.height,0,Nt,Pt,ki.data)}}else{qt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Nt,Pt,_t[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Dt,Nt,Pt,_t[Gt]);for(let Fe=0;Fe<Se.length;Fe++){let cn=Se[Fe];qt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Fe+1,0,0,Nt,Pt,cn.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Fe+1,Dt,Nt,Pt,cn.image[Gt])}}}v(B)&&B.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),gt.__version=Q.version,B.onUpdate&&B.onUpdate(B)}V.__version=B.version}function ut(V,B,st,et,Q,gt){let Mt=r.convert(st.format,st.colorSpace),lt=r.convert(st.type),ht=D(st.internalFormat,Mt,lt,st.normalized,st.colorSpace),St=n.get(B),Y=n.get(st);if(Y.__renderTarget=B,!St.__hasExternalTextures){let _t=Math.max(1,B.width>>gt),mt=Math.max(1,B.height>>gt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,gt,ht,_t,mt,B.depth,0,Mt,lt,null):e.texImage2D(Q,gt,ht,_t,mt,0,Mt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,V),Tt(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,Y.__webglTexture,0,Jt(B)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,Y.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(V,B,st){if(i.bindRenderbuffer(i.RENDERBUFFER,V),B.depthBuffer){let et=B.depthTexture,Q=et&&et.isDepthTexture?et.type:null,gt=w(B.stencilBuffer,Q),Mt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(B),gt,B.width,B.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(B),gt,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,gt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,V)}else{let et=B.textures;for(let Q=0;Q<et.length;Q++){let gt=et[Q],Mt=r.convert(gt.format,gt.colorSpace),lt=r.convert(gt.type),ht=D(gt.internalFormat,Mt,lt,gt.normalized,gt.colorSpace);Tt(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(B),ht,B.width,B.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(B),ht,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,ht,B.width,B.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(V,B,st){let et=B.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,V),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(B.depthTexture);Q.__renderTarget=B;let gt=et?B.depthTexture.image[0]:B.depthTexture.image;(!Q.__webglTexture||gt.width!==B.width||gt.height!==B.height)&&(gt.width=B.width,gt.height=B.height,B.depthTexture.needsUpdate=!0),et?W(B.depthTexture,0):J(B.depthTexture,0);let Mt=Q.__webglTexture,lt=Jt(B),ht=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,St=B.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(B.depthTexture.format===Ni)Tt(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,ht,Mt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,St,ht,Mt,0);else if(B.depthTexture.format===Fi)Tt(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,ht,Mt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,St,ht,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(V){let B=n.get(V),st=V.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==V.depthTexture){let et=V.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),et){let Q=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),B.__depthDisposeCallback=Q}B.__boundDepthTexture=et}if(V.depthTexture&&!B.__autoAllocateDepthBuffer)if(st)for(let et=0;et<6;et++)vt(B.__webglFramebuffer[et],V,et);else V.texture.mipmaps.length>0?vt(B.__webglFramebuffer[0],V,0):vt(B.__webglFramebuffer,V,0);else if(st){B.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[et]),B.__webglDepthbuffer[et]===void 0)B.__webglDepthbuffer[et]=i.createRenderbuffer(),Ot(B.__webglDepthbuffer[et],V,!1);else{let Q=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=B.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,gt)}}else if(V.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=i.createRenderbuffer(),Ot(B.__webglDepthbuffer,V,!1);else{let Q=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=B.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(V,B,st){let et=n.get(V);B!==void 0&&ut(et.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&Et(V)}function wt(V){let B=V.texture,st=n.get(V),et=n.get(B);V.addEventListener("dispose",A),I(V);let Q=V.textures,gt=V.isWebGLCubeRenderTarget===!0,Mt=Q.length>1;if(Mt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=B.version,o.memory.textures++),gt){st.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(B.mipmaps.length>0){st.__webglFramebuffer[lt]=[];for(let ht=0;ht<B.mipmaps.length;ht++)st.__webglFramebuffer[lt][ht]=i.createFramebuffer()}else st.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(B.mipmaps.length>0){st.__webglFramebuffer=[];for(let lt=0;lt<B.mipmaps.length;lt++)st.__webglFramebuffer[lt]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let lt=0,ht=Q.length;lt<ht;lt++){let St=n.get(Q[lt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&Tt(V)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let lt=0;lt<Q.length;lt++){let ht=Q[lt];st.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[lt]);let St=r.convert(ht.format,ht.colorSpace),Y=r.convert(ht.type),_t=D(ht.internalFormat,St,Y,ht.normalized,ht.colorSpace,V.isXRRenderTarget===!0),mt=Jt(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,_t,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,st.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(st.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),xt(i.TEXTURE_CUBE_MAP,B);for(let lt=0;lt<6;lt++)if(B.mipmaps.length>0)for(let ht=0;ht<B.mipmaps.length;ht++)ut(st.__webglFramebuffer[lt][ht],V,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ht);else ut(st.__webglFramebuffer[lt],V,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);v(B)?T(i.TEXTURE_CUBE_MAP):B.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let lt=0,ht=Q.length;lt<ht;lt++){let St=Q[lt],Y=n.get(St),_t=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(_t=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,Y.__webglTexture),xt(_t,St),ut(st.__webglFramebuffer,V,St,i.COLOR_ATTACHMENT0+lt,_t,0),v(St)&&T(_t)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(lt=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,et.__webglTexture),xt(lt,B),B.mipmaps.length>0)for(let ht=0;ht<B.mipmaps.length;ht++)ut(st.__webglFramebuffer[ht],V,B,i.COLOR_ATTACHMENT0,lt,ht);else ut(st.__webglFramebuffer,V,B,i.COLOR_ATTACHMENT0,lt,0);v(B)?T(lt):B.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),e.unbindTexture()}V.depthBuffer&&Et(V)}function Z(V){let B=V.textures;for(let st=0,et=B.length;st<et;st++){let Q=B[st];if(v(Q)&&Q.mipmapsAutoUpdate===!0){let gt=L(V),Mt=n.get(Q).__webglTexture;e.bindTexture(gt,Mt),T(gt),e.unbindTexture()}}}let de=[];function Ct(V){if(V.samples>0){if(Tt(V)===!1){let B=V.textures,st=V.width,et=V.height,Q=i.COLOR_BUFFER_BIT,gt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(V),lt=B.length>1;if(lt)for(let St=0;St<B.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let St=0;St<B.length;St++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[St]);let Y=n.get(B[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,st,et,0,0,st,et,Q,i.NEAREST),l===!0&&(de.length=0,de.push(i.COLOR_ATTACHMENT0+St),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&de.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let St=0;St<B.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[St]);let Y=n.get(B[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&l){let B=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[B])}}}function Jt(V){return Math.min(s.maxSamples,V.samples)}function Tt(V){let B=n.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function ae(V){let B=o.render.frame;h.get(V)!==B&&(h.set(V,B),V.update())}function Ut(V,B){let st=V.colorSpace,et=V.format,Q=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||st!==Or&&st!==Bi&&(Ce.getTransfer(st)===Ue?(et!==hi||Q!==zn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",st)),B}function zt(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=H,this.getTextureUnits=F,this.setTextureUnits=G,this.setTexture2D=J,this.setTexture2DArray=q,this.setTexture3D=tt,this.setTextureCube=W,this.rebindTextures=Ht,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Tt,this.dispose=S}function p_(i,t){function e(n,s=Bi){let r,o=Ce.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return i.BYTE;if(n===jc)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===hi)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===sh)return i.RED;if(n===el)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===po||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ul)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===yl||n===Ml||n===vl||n===Sl||n===bl||n===El||n===Tl||n===wl||n===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Ll||n===mo||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Si({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Dh,y={},M=e.getContextAttributes(),v=null,T=null,L=[],D=[],w=new It,R=null,I=null,N=new fn;N.viewport=new $e;let E=new fn;E.viewport=new $e;let A=[N,E],g=new qa,x=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=L[X];return J===void 0&&(J=new Qs,L[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=L[X];return J===void 0&&(J=new Qs,L[X]=J),J.getGripSpace()},this.getHand=function(X){let J=L[X];return J===void 0&&(J=new Qs,L[X]=J),J.getHandSpace()};function C(X){let J=D.indexOf(X.inputSource);if(J===-1)return;let q=L[J];q!==void 0&&(q.update(X.inputSource,X.frame,c||o),q.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",O);for(let X=0;X<L.length;X++){let J=D[X];J!==null&&(D[X]=null,L[X].disconnect(J))}x=null,S=null,m.reset();for(let X in y)delete y[X];if(t.setRenderTarget(v),f=null,d=null,u=null,s=null,T=null,k.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",P),s.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,tt=null,W=null;M.depth&&(W=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=M.stencil?Fi:Ni,tt=M.stencil?vs:ai);let nt={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new On(d.textureWidth,d.textureHeight,{format:hi,type:zn,depthTexture:new Oi(d.textureWidth,d.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new On(f.framebufferWidth,f.framebufferHeight,{format:hi,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),k.setContext(s),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(X){for(let J=0;J<X.removed.length;J++){let q=X.removed[J],tt=D.indexOf(q);tt>=0&&(D[tt]=null,L[tt].disconnect(q))}for(let J=0;J<X.added.length;J++){let q=X.added[J],tt=D.indexOf(q);if(tt===-1){for(let nt=0;nt<L.length;nt++)if(nt>=D.length){D.push(q),tt=nt;break}else if(D[nt]===null){D[nt]=q,tt=nt;break}if(tt===-1)break}let W=L[tt];W&&W.connect(q)}}function U(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let J=X.near,q=X.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(q=m.depthFar)),g.near=E.near=N.near=J,g.far=E.far=N.far=q,(x!==g.near||S!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),x=g.near,S=g.far),g.layers.mask=X.layers.mask|6,N.layers.mask=g.layers.mask&-5,E.layers.mask=g.layers.mask&-3;let tt=X.parent,W=g.cameras;U(g,tt);for(let nt=0;nt<W.length;nt++)U(W[nt],tt);g.projectionMatrix.copy(N.projectionMatrix),g.projectionMatrixInverse.copy(N.projectionMatrixInverse),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),H(X,g,tt)};function H(X,J,q){q===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(q.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Js*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(g)},this.getCameraTexture=function(X){return y[X]};let F=null;function G(X,J){if(h=J.getViewerPose(c||o),p=J,h!==null){let q=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let tt=!1;q.length!==g.cameras.length&&(g.cameras.length=0,tt=!0);for(let ft=0;ft<q.length;ft++){let xt=q[ft],At=null;if(f!==null)At=f.getViewport(xt);else{let yt=u.getViewSubImage(d,xt);At=yt.viewport,ft===0&&(t.setRenderTargetTextures(T,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(T))}let it=A[ft];it===void 0&&(it=new fn,it.layers.enable(ft),it.viewport=new $e,A[ft]=it),it.matrix.fromArray(xt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(xt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(At.x,At.y,At.width,At.height),ft===0&&(g.matrix.copy(it.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),tt===!0&&g.cameras.push(it)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ft=u.getDepthInformation(q[0]);ft&&ft.isValid&&ft.texture&&m.init(ft,s.renderState)}if(W&&W.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let ft=0;ft<q.length;ft++){let xt=q[ft].camera;if(xt){let At=y[xt];At||(At=new Kr,y[xt]=At);let it=u.getCameraImage(xt);At.sourceTexture=it}}}}for(let q=0;q<L.length;q++){let tt=D[q],W=L[q];tt!==null&&W!==void 0&&W.update(tt,J,c||o)}F&&F(X,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let k=new o0;k.setAnimationLoop(G),this.setAnimationLoop=function(X){F=X},this.dispose=function(){}}},x_=new Le,g0=new ge;g0.set(-1,0,0,0,1,0,0,0,1);function __(i,t){function e(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function n(m,y){y.color.getRGB(m.fogColor.value,gh(i)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function s(m,y,M,v,T){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(m,y):y.isMeshLambertMaterial?(r(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(m,y),u(m,y)):y.isMeshPhongMaterial?(r(m,y),h(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(m,y),d(m,y),y.isMeshPhysicalMaterial&&f(m,y,T)):y.isMeshMatcapMaterial?(r(m,y),p(m,y)):y.isMeshDepthMaterial?r(m,y):y.isMeshDistanceMaterial?(r(m,y),_(m,y)):y.isMeshNormalMaterial?r(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&a(m,y)):y.isPointsMaterial?l(m,y,M,v):y.isSpriteMaterial?c(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,e(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===Qe&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,e(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===Qe&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,e(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,e(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let M=t.get(y),v=M.envMap,T=M.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(T)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(g0),m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform))}function a(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function l(m,y,M,v){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*M,m.scale.value=v*.5,y.map&&(m.map.value=y.map,e(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function c(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function h(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function u(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function d(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function f(m,y,M){m.ior.value=y.ior,y.diffuseRoughness>0&&(m.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Qe&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.retroreflectivity>0&&(m.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,y){y.matcap&&(m.matcap.value=y.matcap)}function _(m,y){let M=t.get(y).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y_(i,t,e,n){let s={},r={};function o(M,v){let T=v.program;n.uniformBlockBinding(M,T,s[M.id])}function a(M,v){let T=s[M.id];T===void 0&&(p(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",m));let L=v.program;n.updateUBOMapping(M,L);let D=t.render.frame;r[M.id]!==D&&(c(M),r[M.id]=D)}function l(M){let v=i.createBuffer(),T=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,L),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(M){let v=s[M.id],T=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let D=0,w=T.length;D<w;D++){let R=T[D];if(Array.isArray(R))for(let I=0,N=R.length;I<N;I++)h(R[I],D,I,L);else h(R,D,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,v,T,L){if(d(M,v,T,L)===!0){let D=M.__offset,w=M.value;if(Array.isArray(w)){let R=0;for(let I=0;I<w.length;I++){let N=w[I],E=_(N,!0);u(N,M.__data,R),R+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(w,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,M.__data)}}function u(M,v,T){typeof M=="number"||typeof M=="boolean"?v[T]=M:M.isMatrix3?(v[T]=M.elements[0],v[T+1]=M.elements[1],v[T+2]=M.elements[2],v[T+3]=0,v[T+4]=M.elements[3],v[T+5]=M.elements[4],v[T+6]=M.elements[5],v[T+7]=0,v[T+8]=M.elements[6],v[T+9]=M.elements[7],v[T+10]=M.elements[8],v[T+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-T),T):M.toArray(v,T)}function d(M,v,T,L){let D=M.value,w=v+"_"+T;if(Array.isArray(D)){L[w]===void 0&&(L[w]=[]);let R=L[w],I=!1;for(let N=0;N<D.length;N++)f(D[N],R,N)===!0&&(I=!0);return I}return f(D,L,w)}function f(M,v,T){if(v[T]===void 0)return typeof M=="number"||typeof M=="boolean"?v[T]=M:ArrayBuffer.isView(M)?v[T]=M.slice():v[T]=M.clone(),!0;{let L=v[T];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return v[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(L.equals(M)===!1)return L.copy(M),!0}}return!1}function p(M){let v=M.uniforms,T=0,L=16;for(let w=0,R=v.length;w<R;w++){let I=Array.isArray(v[w])?v[w]:[v[w]];for(let N=0,E=I.length;N<E;N++){let A=I[N],g=Array.isArray(A.value)?A.value:[A.value],x=Array.isArray(v[w])||Array.isArray(A.value),S=T;for(let P=0,O=g.length;P<O;P++){let U=g[P],H=_(U,x),F=T%L,G=F%H.boundary,k=F+G;T+=G,k!==0&&L-k<H.storage&&(T+=L-k),P===0&&(S=T),T+=H.storage}let C=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new C((T-S)/Float32Array.BYTES_PER_ELEMENT),A.__offset=S}}let D=T%L;return D>0&&(T+=L-D),M.__size=T,M.__cache={},this}function _(M,v){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(M){let v=M.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function y(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:y}}var M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function v_(){return bi===null&&(bi=new ba(M_,16,16,rs,ci),bi.name="DFG_LUT",bi.minFilter=wn,bi.magFilter=wn,bi.wrapS=gi,bi.wrapT=gi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Bl=class{constructor(t={}){let{canvas:e=wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=zn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([il,nl,el]),y=new Set([zn,ai,hr,vs,ja,tl]),M=new Uint32Array(4),v=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},L=null,D=null,w=[],R=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,E=!1,A=null,g=null,x=null,S=null;this._outputColorSpace=mn;let C=0,P=0,O=null,U=-1,H=null,F=new $e,G=new $e,k=null,X=new he(0),J=0,q=e.width,tt=e.height,W=1,nt=null,bt=null,ft=new $e(0,0,q,tt),xt=new $e(0,0,q,tt),At=!1,it=new gs,yt=new Ea,pt=!1,at=!1,ut=new Le,Ot=new $,vt=new $e,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function wt(){return O===null?W:1}let Z=n;function de(z,K){return e.getContext(z,K)}let Ct,Jt,Tt,ae,Ut,zt,V,B,st,et,Q,gt,Mt,lt,ht,St,Y,_t,mt,Nt,Pt,Dt,qt;try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Za}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Se,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),Z===null){let K="webgl2";if(Z=de(K,z),Z===null)throw de(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(z){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),fe("WebGLRenderer: "+z.message),z}function _e(){Ct=new L1(Z),Ct.init(),Pt=new p_(Z,Ct),Jt=new v1(Z,Ct,t,Pt),Tt=new f_(Z,Ct),Jt.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),g=Z.createFramebuffer(),x=Z.createFramebuffer(),S=Z.createFramebuffer(),ae=new O1(Z),Ut=new Qx,zt=new d_(Z,Ct,Tt,Ut,Jt,Pt,ae),V=new I1(N),B=new Fp(Z),Dt=new y1(Z,B),st=new D1(Z,B,ae,Dt),et=new F1(Z,st,B,Dt,ae),_t=new U1(Z,Jt,zt),ht=new S1(Ut),Q=new Kx(N,V,Ct,Jt,Dt,ht),gt=new __(N,Ut),Mt=new t_,lt=new o_(Ct),Y=new _1(N,V,Tt,et,p,l),St=new u_(N,et,Jt),qt=new y_(Z,ae,Jt,Tt),mt=new M1(Z,Ct,ae),Nt=new N1(Z,Ct,ae),ae.programs=Q.programs,N.capabilities=Jt,N.extensions=Ct,N.properties=Ut,N.renderLists=Mt,N.shadowMap=St,N.state=Tt,N.info=ae}_!==zn&&(I=new z1(_,e.width,e.height,a,s,r));let Lt=new Nh(N,Z);this.xr=Lt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let z=Ct.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Ct.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(z){z!==void 0&&(W=z,this.setSize(q,tt,!1))},this.getSize=function(z){return z.set(q,tt)},this.setSize=function(z,K,dt=!0){if(Lt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}q=z,tt=K,e.width=Math.floor(z*W),e.height=Math.floor(K*W),dt===!0&&(e.style.width=z+"px",e.style.height=K+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,z,K)},this.getDrawingBufferSize=function(z){return z.set(q*W,tt*W).floor()},this.setDrawingBufferSize=function(z,K,dt){q=z,tt=K,W=dt,e.width=Math.floor(z*dt),e.height=Math.floor(K*dt),this.setViewport(0,0,z,K)},this.setEffects=function(z){if(_===zn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let K=0;K<z.length;K++)if(z[K].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(F)},this.getViewport=function(z){return z.copy(ft)},this.setViewport=function(z,K,dt,rt){z.isVector4?ft.set(z.x,z.y,z.z,z.w):ft.set(z,K,dt,rt),Tt.viewport(F.copy(ft).multiplyScalar(wt()).round())},this.getScissor=function(z){return z.copy(xt)},this.setScissor=function(z,K,dt,rt){z.isVector4?xt.set(z.x,z.y,z.z,z.w):xt.set(z,K,dt,rt),Tt.scissor(G.copy(xt).multiplyScalar(wt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(z){Tt.setScissorTest(At=z)},this.setOpaqueSort=function(z){nt=z},this.setTransparentSort=function(z){bt=z},this.getClearColor=function(z){return z.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(z=!0,K=!0,dt=!0){let rt=0;if(z){let ct=!1;if(O!==null){let Bt=O.texture.format;ct=m.has(Bt)}if(ct){let Bt=O.texture.type,Yt=y.has(Bt),Ft=Y.getClearColor(),Vt=Y.getClearAlpha(),jt=Ft.r,Me=Ft.g,Ae=Ft.b;Yt?(M[0]=jt,M[1]=Me,M[2]=Ae,M[3]=Vt,Z.clearBufferuiv(Z.COLOR,0,M)):(v[0]=jt,v[1]=Me,v[2]=Ae,v[3]=Vt,Z.clearBufferiv(Z.COLOR,0,v))}else rt|=Z.COLOR_BUFFER_BIT}K&&(rt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(rt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&Z.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),A=z},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),Y.dispose(),Mt.dispose(),lt.dispose(),zt.dispose(),Ut.dispose(),V.dispose(),et.dispose(),st.dispose(),Dt.dispose(),qt.dispose(),Q.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",tu),Lt.removeEventListener("sessionend",eu),cs.stop()};function le(z){z.preventDefault(),zr("WebGLRenderer: Context Lost."),E=!0}function Se(){zr("WebGLRenderer: Context Restored."),E=!1;let z=ae.autoReset,K=St.enabled,dt=St.autoUpdate,rt=St.needsUpdate,ct=St.type;_e(),ae.autoReset=z,St.enabled=K,St.autoUpdate=dt,St.needsUpdate=rt,St.type=ct}function Gt(z){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Fe(z){let K=z.target;K.removeEventListener("dispose",Fe),cn(K)}function cn(z){ki(z),Ut.remove(z)}function ki(z){let K=Ut.get(z).programs;K!==void 0&&(K.forEach(function(dt){Q.releaseProgram(dt)}),z.isShaderMaterial&&Q.releaseShaderCache(z))}this.renderBufferDirect=function(z,K,dt,rt,ct,Bt){K===null&&(K=Et);let Yt=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,Ft=fd(z,K,dt,rt,ct);Tt.setMaterial(rt,Yt);let Vt=dt.index,jt=1;if(rt.wireframe===!0){if(Vt=st.getWireframeAttribute(dt),Vt===void 0)return;jt=2}let Me=dt.drawRange,Ae=dt.attributes.position,Zt=Me.start*jt,Re=(Me.start+Me.count)*jt;Bt!==null&&(Zt=Math.max(Zt,Bt.start*jt),Re=Math.min(Re,(Bt.start+Bt.count)*jt)),Vt!==null?(Zt=Math.max(Zt,0),Re=Math.min(Re,Vt.count)):Ae!=null&&(Zt=Math.max(Zt,0),Re=Math.min(Re,Ae.count));let tn=Re-Zt;if(tn<0||tn===1/0)return;Dt.setup(ct,rt,Ft,dt,Vt);let ke,ze=mt;if(Vt!==null&&(ke=B.get(Vt),ze=Nt,ze.setIndex(ke)),ct.isMesh)rt.wireframe===!0?(Tt.setLineWidth(rt.wireframeLinewidth*wt()),ze.setMode(Z.LINES)):ze.setMode(Z.TRIANGLES);else if(ct.isLine){let _n=rt.linewidth;_n===void 0&&(_n=1),Tt.setLineWidth(_n*wt()),ct.isLineSegments?ze.setMode(Z.LINES):ct.isLineLoop?ze.setMode(Z.LINE_LOOP):ze.setMode(Z.LINE_STRIP)}else ct.isPoints?ze.setMode(Z.POINTS):ct.isSprite&&ze.setMode(Z.TRIANGLES);if(ct.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))ze.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let _n=ct._multiDrawStarts,$t=ct._multiDrawCounts,En=ct._multiDrawCount,Oe=Vt?B.get(Vt).bytesPerElement:1,hs=Ut.get(rt).currentProgram.getUniforms();for(let yn=0;yn<En;yn++)hs.setValue(Z,"_gl_DrawID",yn),ze.render(_n[yn]/Oe,$t[yn])}else if(ct.isInstancedMesh)ze.renderInstances(Zt,tn,ct.count);else if(dt.isInstancedBufferGeometry){let _n=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,$t=Math.min(dt.instanceCount,_n);ze.renderInstances(Zt,tn,$t)}else ze.render(Zt,tn)};function jh(z,K,dt,rt){A!==null&&z.isNodeMaterial&&A.setObject(rt,z),pt===!0&&ht.setState(z,dt,!1),z.transparent===!0&&z.side===Ve&&z.forceSinglePass===!1?(z.side=Qe,z.needsUpdate=!0,Mr(z,K,rt),z.side=ns,z.needsUpdate=!0,Mr(z,K,rt),z.side=Ve):Mr(z,K,rt)}this.compile=function(z,K,dt=null){dt===null&&(dt=z),A!==null&&A.renderStart(z,K,dt),D=lt.get(dt),D.init(K),R.push(D),dt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(K.layers)&&(D.pushLight(ct),ct.castShadow&&D.pushShadow(ct))}),z!==dt&&z.traverseVisible(function(ct){ct.isLight&&ct.layers.test(K.layers)&&(D.pushLight(ct),ct.castShadow&&D.pushShadow(ct))}),D.setupLights(),A!==null&&A.updateLights(D.state.lightsArray),at=this.localClippingEnabled,pt=ht.init(this.clippingPlanes,at),pt===!0&&ht.setGlobalState(this.clippingPlanes,K),A!==null&&St.render(D.state.shadowsArray,dt,K);let rt=new Set;return z.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Bt=ct.material;if(Bt)if(Array.isArray(Bt))for(let Yt=0;Yt<Bt.length;Yt++){let Ft=Bt[Yt];jh(Ft,dt,K,ct),rt.add(Ft)}else jh(Bt,dt,K,ct),rt.add(Bt)}),D=R.pop(),A!==null&&A.renderEnd(),rt},this.compileAsync=function(z,K,dt=null){let rt=this.compile(z,K,dt);return new Promise(ct=>{function Bt(){if(rt.forEach(function(Yt){let Vt=Ut.get(Yt).currentProgram;(Vt===void 0||Vt.isReady())&&rt.delete(Yt)}),rt.size===0){ct(z);return}setTimeout(Bt,10)}Ct.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let tc=null;function hd(z){tc&&tc(z)}function tu(){cs.stop()}function eu(){cs.start()}let cs=new o0;cs.setAnimationLoop(hd),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(z){tc=z,Lt.setAnimationLoop(z),z===null?cs.stop():cs.start()},Lt.addEventListener("sessionstart",tu),Lt.addEventListener("sessionend",eu),this.render=function(z,K){if(K!==void 0&&K.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;A!==null&&A.renderStart(z,K);let dt=Lt.enabled===!0&&Lt.isPresenting===!0,rt=I!==null&&(O===null||dt)&&I.begin(N,O);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(K),K=Lt.getCamera()),z.isScene===!0&&z.onBeforeRender(N,z,K,O),D=lt.get(z,R.length),D.init(K),D.state.textureUnits=zt.getTextureUnits(),R.push(D),ut.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?yt.setFromArrayCamera(K):it.setFromProjectionMatrix(ut,Xn,K.reversedDepth),at=this.localClippingEnabled,pt=ht.init(this.clippingPlanes,at),L=Mt.get(z,w.length),L.init(),w.push(L),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){let Yt=N.xr.getDepthSensingMesh();Yt!==null&&ec(Yt,K,-1/0,N.sortObjects)}ec(z,K,0,N.sortObjects),L.finish(),A!==null&&A.updateLights(D.state.lightsArray),N.sortObjects===!0&&L.sort(nt,bt),Ht=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,Ht&&Y.addToRenderList(L,z),this.info.autoReset===!0&&this.info.reset(),pt===!0&&ht.beginShadows();let ct=D.state.shadowsArray;if(St.render(ct,z,K),pt===!0&&ht.endShadows(),(rt&&I.hasRenderPass())===!1){let Yt=L.opaque,Ft=L.transmissive;if(D.setupLights(),K.isArrayCamera){let Vt=K.cameras;if(Ft.length>0)for(let jt=0,Me=Vt.length;jt<Me;jt++){let Ae=Vt[jt];iu(Yt,Ft,z,Ae)}Ht&&Y.render(z);for(let jt=0,Me=Vt.length;jt<Me;jt++){let Ae=Vt[jt];nu(L,z,Ae,Ae.viewport)}}else Ft.length>0&&iu(Yt,Ft,z,K),Ht&&Y.render(z),nu(L,z,K)}O!==null&&P===0&&(zt.updateMultisampleRenderTarget(O),zt.updateRenderTargetMipmap(O)),rt&&I.end(N),z.isScene===!0&&z.onAfterRender(N,z,K),Dt.resetDefaultState(),U=-1,H=null,R.pop(),R.length>0?(D=R[R.length-1],zt.setTextureUnits(D.state.textureUnits),pt===!0&&ht.setGlobalState(N.clippingPlanes,D.state.camera)):D=null,w.pop(),w.length>0?L=w[w.length-1]:L=null,A!==null&&A.renderEnd()};function ec(z,K,dt,rt){if(z.visible===!1)return;if(z.layers.test(K.layers)){if(z.isGroup)dt=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(K);else if(z.isLight)D.pushLight(z),z.castShadow&&D.pushShadow(z);else if(z.isSprite){let Yt=K.isArrayCamera?yt:it;if(!z.frustumCulled||z.intersectsFrustum(Yt)){rt&&vt.setFromMatrixPosition(z.matrixWorld).applyMatrix4(ut);let Ft=et.update(z),Vt=z.material;Vt.visible&&L.push(z,Ft,Vt,dt,vt.z,null,K)}}else if(z.isMesh||z.isLine||z.isPoints){let Yt=K.isArrayCamera?yt:it;if(!z.frustumCulled||z.intersectsFrustum(Yt)){let Ft=et.update(z),Vt=z.material;if(rt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),vt.copy(z.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),vt.copy(Ft.boundingSphere.center)),vt.applyMatrix4(z.matrixWorld).applyMatrix4(ut)),Array.isArray(Vt)){let jt=Ft.groups;for(let Me=0,Ae=jt.length;Me<Ae;Me++){let Zt=jt[Me],Re=Vt[Zt.materialIndex];Re&&Re.visible&&L.push(z,Ft,Re,dt,vt.z,Zt,K)}}else Vt.visible&&L.push(z,Ft,Vt,dt,vt.z,null,K)}}}let Bt=z.children;for(let Yt=0,Ft=Bt.length;Yt<Ft;Yt++)ec(Bt[Yt],K,dt,rt)}function nu(z,K,dt,rt){let{opaque:ct,transmissive:Bt,transparent:Yt}=z;D.setupLightsView(dt),pt===!0&&ht.setGlobalState(N.clippingPlanes,dt),rt&&Tt.viewport(F.copy(rt)),ct.length>0&&Ro(ct,K,dt),Bt.length>0&&Ro(Bt,K,dt),Yt.length>0&&Ro(Yt,K,dt),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function iu(z,K,dt,rt){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[rt.id]===void 0){let Zt=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[rt.id]=new On(1,1,{generateMipmaps:!0,type:Zt?ci:zn,minFilter:Ui,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let Bt=D.state.transmissionRenderTarget[rt.id],Yt=rt.viewport||F;Bt.setSize(Yt.z*N.transmissionResolutionScale,Yt.w*N.transmissionResolutionScale);let Ft=N.getRenderTarget(),Vt=N.getActiveCubeFace(),jt=N.getActiveMipmapLevel();N.setRenderTarget(Bt),N.getClearColor(X),J=N.getClearAlpha(),J<1&&N.setClearColor(16777215,.5),N.clear(),Ht&&Y.render(dt);let Me=N.toneMapping;N.toneMapping=Yn;let Ae=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),D.setupLightsView(rt),pt===!0&&ht.setGlobalState(N.clippingPlanes,rt),Ro(z,dt,rt),zt.updateMultisampleRenderTarget(Bt),zt.updateRenderTargetMipmap(Bt),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Re=0,tn=K.length;Re<tn;Re++){let ke=K[Re],{object:ze,geometry:_n,material:$t,group:En}=ke;if($t.side===Ve&&ze.layers.test(rt.layers)){let Oe=$t.side;$t.side=Qe,$t.needsUpdate=!0,su(ze,dt,rt,_n,$t,En),$t.side=Oe,$t.needsUpdate=!0,Zt=!0}}Zt===!0&&(zt.updateMultisampleRenderTarget(Bt),zt.updateRenderTargetMipmap(Bt))}N.setRenderTarget(Ft,Vt,jt),N.setClearColor(X,J),Ae!==void 0&&(rt.viewport=Ae),N.toneMapping=Me}function Ro(z,K,dt){let rt=K.isScene===!0?K.overrideMaterial:null;for(let ct=0,Bt=z.length;ct<Bt;ct++){let Yt=z[ct],{object:Ft,geometry:Vt,group:jt}=Yt,Me=Yt.material;Me.allowOverride===!0&&rt!==null&&(Me=rt),Ft.layers.test(dt.layers)&&su(Ft,K,dt,Vt,Me,jt)}}function su(z,K,dt,rt,ct,Bt){A!==null&&ct.isNodeMaterial&&A.setObject(z,ct),z.onBeforeRender(N,K,dt,rt,ct,Bt),z.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ct.onBeforeRender(N,K,dt,rt,z,Bt),ct.transparent===!0&&ct.side===Ve&&ct.forceSinglePass===!1?(ct.side=Qe,ct.needsUpdate=!0,N.renderBufferDirect(dt,K,rt,ct,z,Bt),ct.side=ns,ct.needsUpdate=!0,N.renderBufferDirect(dt,K,rt,ct,z,Bt),ct.side=Ve):N.renderBufferDirect(dt,K,rt,ct,z,Bt),z.onAfterRender(N,K,dt,rt,ct,Bt)}function ru(z){let K=0;for(let dt of z)dt.texture!==null&&K++;return K}function Mr(z,K,dt){K.isScene!==!0&&(K=Et);let rt=Ut.get(z),ct=D.state.lights,Bt=D.state.shadowsArray,Yt=ct.state.version,Ft=Q.getParameters(z,ct.state,Bt,K,dt,D.state.lightProbeGridArray),Vt=Q.getProgramCacheKey(Ft),jt=rt.programs;rt.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?K.environment:null,rt.fog=K.fog;let Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;rt.envMap=V.get(z.envMap||rt.environment,Me),rt.envMapRotation=rt.environment!==null&&z.envMap===null?K.environmentRotation:z.envMapRotation,jt===void 0&&(z.addEventListener("dispose",Fe),jt=new Map,rt.programs=jt,rt.programVariants=new Map);let Ae=jt.get(Vt);if(Ae!==void 0){if(rt.currentProgram===Ae&&rt.lightsStateVersion===Yt)return au(z,Ft),Ae}else Ft.uniforms=Q.getUniforms(z),A!==null&&z.isNodeMaterial&&A.build(z,dt,Ft),z.onBeforeCompile(Ft,N),Ae=Q.acquireProgram(Ft,Vt),jt.set(Vt,Ae),rt.uniforms=Ft.uniforms;let Zt=rt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Zt.clippingPlanes=ht.uniform),au(z,Ft),rt.needsLights=pd(z),rt.lightsStateVersion=Yt,rt.needsLights&&(Zt.ambientLightColor.value=ct.state.ambient,Zt.lightProbe.value=ct.state.probe,Zt.sunLights.value=ct.state.sun,Zt.sunLightShadows.value=ct.state.sunShadow,Zt.directionalLights.value=ct.state.directional,Zt.directionalLightShadows.value=ct.state.directionalShadow,Zt.spotLights.value=ct.state.spot,Zt.spotLightShadows.value=ct.state.spotShadow,Zt.rectAreaLights.value=ct.state.rectArea,Zt.ltc_1.value=ct.state.rectAreaLTC1,Zt.ltc_2.value=ct.state.rectAreaLTC2,Zt.pointLights.value=ct.state.point,Zt.pointLightShadows.value=ct.state.pointShadow,Zt.hemisphereLights.value=ct.state.hemi,Zt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Zt.sunShadowCascade.value=ct.state.sunShadowCascade,Zt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Zt.spotLightMatrix.value=ct.state.spotLightMatrix,Zt.spotLightMap.value=ct.state.spotLightMap,Zt.pointShadowMatrix.value=ct.state.pointShadowMatrix),rt.numLightProbeGrids=ru(D.state.lightProbeGridArray),rt.currentProgram=Ae,rt.uniformsList=null,Ae}function ud(z,K,dt,rt,ct){let Bt=Ut.get(z),Yt=Bt.currentProgram.id+","+rt+","+ct,Ft=Bt.programVariants.get(Yt);return Ft===void 0?(Ft=Mr(z,K,dt),Bt.programVariants.set(Yt,Ft)):(Bt.currentProgram=Ft,Bt.uniformsList=null,Bt.outputColorSpace=rt,Bt.toneMapping=ct),Ft}function ou(z){if(z.uniformsList===null){let K=z.currentProgram.getUniforms();z.uniformsList=ur.seqWithValue(K.seq,z.uniforms)}return z.uniformsList}function au(z,K){let dt=Ut.get(z);dt.outputColorSpace=K.outputColorSpace,dt.batching=K.batching,dt.batchingColor=K.batchingColor,dt.instancing=K.instancing,dt.instancingColor=K.instancingColor,dt.instancingMorph=K.instancingMorph,dt.skinning=K.skinning,dt.morphTargets=K.morphTargets,dt.morphNormals=K.morphNormals,dt.morphColors=K.morphColors,dt.morphTargetsCount=K.morphTargetsCount,dt.numClippingPlanes=K.numClippingPlanes,dt.numIntersection=K.numClipIntersection,dt.vertexAlphas=K.vertexAlphas,dt.vertexTangents=K.vertexTangents,dt.toneMapping=K.toneMapping}function fd(z,K,dt,rt,ct){K.isScene!==!0&&(K=Et),zt.resetTextureUnits();let Bt=K.fog,Yt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?K.environment:null,Ft=O===null?N.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ce.workingColorSpace,Vt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,jt=V.get(rt.envMap||Yt,Vt),Me=rt.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,Ae=!!dt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Zt=!!dt.morphAttributes.position,Re=!!dt.morphAttributes.normal,tn=!!dt.morphAttributes.color,ke=Yn;rt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ke=N.toneMapping);let ze=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,_n=ze!==void 0?ze.length:0,$t=Ut.get(rt),En=D.state.lights;if(pt===!0&&(at===!0||z!==H)){let qe=z===H&&rt.id===U;ht.setState(rt,z,qe)}let Oe=!1,hs=!1;rt.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==En.state.version||ct.isBatchedMesh&&$t.batching===!1||!ct.isBatchedMesh&&$t.batching===!0||ct.isBatchedMesh&&$t.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&$t.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&$t.instancing===!1||!ct.isInstancedMesh&&$t.instancing===!0||ct.isSkinnedMesh&&$t.skinning===!1||!ct.isSkinnedMesh&&$t.skinning===!0||ct.isInstancedMesh&&$t.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&$t.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&$t.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&$t.instancingMorph===!1&&ct.morphTexture!==null||$t.envMap!==jt||rt.fog===!0&&$t.fog!==Bt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ht.numPlanes||$t.numIntersection!==ht.numIntersection)||$t.vertexAlphas!==Me||$t.vertexTangents!==Ae||$t.morphTargets!==Zt||$t.morphNormals!==Re||$t.morphColors!==tn||$t.morphTargetsCount!==_n||$t.numLightProbeGrids!==ru(D.state.lightProbeGridArray)?Oe=!0:($t.outputColorSpace!==Ft||$t.toneMapping!==ke)&&(hs=!0):(Oe=!0,$t.__version=rt.version);let yn=$t.currentProgram;(Oe===!0||hs===!0)&&(yn=hs===!0?ud(rt,K,ct,Ft,ke):Mr(rt,K,ct),A&&rt.isNodeMaterial&&A.onUpdateProgram(rt,yn,$t));let Co=!1,Vi=!1,us=!1,Ie=yn.getUniforms(),pn=$t.uniforms;if(Tt.useProgram(yn.program)&&(Co=!0,Vi=!0,us=!0),rt.id!==U&&(U=rt.id,Vi=!0),Co||H!==z){Tt.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Ie.setValue(Z,"projectionMatrix",z.projectionMatrix),Ie.setValue(Z,"viewMatrix",z.matrixWorldInverse);let hn=Ie.map.cameraPosition;hn!==void 0&&hn.setValue(Z,Ot.setFromMatrixPosition(z.matrixWorld)),Jt.logarithmicDepthBuffer&&Ie.setValue(Z,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ie.setValue(Z,"isOrthographic",z.isOrthographicCamera===!0),H!==z&&(H=z,Vi=!0,us=!0)}if($t.needsLights&&(En.state.sunShadowMap.length>0&&Ie.setValue(Z,"sunShadowMap",En.state.sunShadowMap,zt),En.state.directionalShadowMap.length>0&&Ie.setValue(Z,"directionalShadowMap",En.state.directionalShadowMap,zt),En.state.spotShadowMap.length>0&&Ie.setValue(Z,"spotShadowMap",En.state.spotShadowMap,zt),En.state.pointShadowMap.length>0&&Ie.setValue(Z,"pointShadowMap",En.state.pointShadowMap,zt)),ct.isSkinnedMesh){Ie.setOptional(Z,ct,"bindMatrix"),Ie.setOptional(Z,ct,"bindMatrixInverse");let qe=ct.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Ie.setValue(Z,"boneTexture",qe.boneTexture,zt))}ct.isBatchedMesh&&(Ie.setOptional(Z,ct,"batchingTexture"),Ie.setValue(Z,"batchingTexture",ct._matricesTexture,zt),Ie.setOptional(Z,ct,"batchingIdTexture"),Ie.setValue(Z,"batchingIdTexture",ct._indirectTexture,zt),Ie.setOptional(Z,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Ie.setValue(Z,"batchingColorTexture",ct._colorsTexture,zt));let ti=dt.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&_t.update(ct,dt,yn),(Vi||$t.receiveShadow!==ct.receiveShadow)&&($t.receiveShadow=ct.receiveShadow,Ie.setValue(Z,"receiveShadow",ct.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&K.environment!==null&&(pn.envMapIntensity.value=K.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=v_()),Vi){if(Ie.setValue(Z,"toneMappingExposure",N.toneMappingExposure),$t.needsLights&&dd(pn,us),Bt&&rt.fog===!0&&gt.refreshFogUniforms(pn,Bt),gt.refreshMaterialUniforms(pn,rt,W,tt,D.state.transmissionRenderTarget[z.id]),$t.needsLights&&$t.numLightProbeGrids>0){let qe=T,hn=0;for(let Ai of D.state.lightProbeGridArray)Ai.texture!==null&&(qe.textures[hn]=Ai.texture,qe.min[hn]=Ai.boundingBox.min,qe.max[hn]=Ai.boundingBox.max,qe.resolution[hn]=Ai.resolution,hn++);for(let Ai in qe)qe[Ai].length=hn;pn.probesSH.value=qe.textures,pn.probesMin.value=qe.min,pn.probesMax.value=qe.max,pn.probesResolution.value=qe.resolution}ur.upload(Z,ou($t),pn,zt)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(ur.upload(Z,ou($t),pn,zt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ie.setValue(Z,"center",ct.center),Ie.setValue(Z,"modelViewMatrix",ct.modelViewMatrix),Ie.setValue(Z,"normalMatrix",ct.normalMatrix),Ie.setValue(Z,"modelMatrix",ct.matrixWorld),rt.uniformsGroups!==void 0){let qe=rt.uniformsGroups;for(let hn=0,Ai=qe.length;hn<Ai;hn++){let cu=qe[hn];qt.update(cu,yn),qt.bind(cu,yn)}}return yn}function dd(z,K){z.ambientLightColor.needsUpdate=K,z.lightProbe.needsUpdate=K,z.sunLights.needsUpdate=K,z.sunLightShadows.needsUpdate=K,z.directionalLights.needsUpdate=K,z.directionalLightShadows.needsUpdate=K,z.pointLights.needsUpdate=K,z.pointLightShadows.needsUpdate=K,z.spotLights.needsUpdate=K,z.spotLightShadows.needsUpdate=K,z.rectAreaLights.needsUpdate=K,z.hemisphereLights.needsUpdate=K}function pd(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(z,K,dt){let rt=Ut.get(z);rt.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Ut.get(z.texture).__webglTexture=K,Ut.get(z.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:dt,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,K){let dt=Ut.get(z);dt.__webglFramebuffer=K,dt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(z,K=0,dt=0){O=z,C=K,P=dt;let rt=null,ct=!1,Bt=!1;if(z){let Ft=Ut.get(z);if(Ft.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(Z.FRAMEBUFFER,Ft.__webglFramebuffer),F.copy(z.viewport),G.copy(z.scissor),k=z.scissorTest,Tt.viewport(F),Tt.scissor(G),Tt.setScissorTest(k),U=-1;return}else if(Ft.__webglFramebuffer===void 0)zt.setupRenderTarget(z);else if(Ft.__hasExternalTextures)zt.rebindTextures(z,Ut.get(z.texture).__webglTexture,Ut.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Me=z.depthTexture;if(Ft.__boundDepthTexture!==Me){if(Me!==null&&Ut.has(Me)&&(z.width!==Me.image.width||z.height!==Me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(z)}}let Vt=z.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Bt=!0);let jt=Ut.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(jt[K])?rt=jt[K][dt]:rt=jt[K],ct=!0):z.samples>0&&zt.useMultisampledRTT(z)===!1?rt=Ut.get(z).__webglMultisampledFramebuffer:Array.isArray(jt)?rt=jt[dt]:rt=jt,F.copy(z.viewport),G.copy(z.scissor),k=z.scissorTest}else F.copy(ft).multiplyScalar(W).floor(),G.copy(xt).multiplyScalar(W).floor(),k=At;if(dt!==0&&(rt=g),Tt.bindFramebuffer(Z.FRAMEBUFFER,rt)&&Tt.drawBuffers(z,rt),Tt.viewport(F),Tt.scissor(G),Tt.setScissorTest(k),ct){let Ft=Ut.get(z.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ft.__webglTexture,dt)}else if(Bt){let Ft=K;for(let Vt=0;Vt<z.textures.length;Vt++){let jt=Ut.get(z.textures[Vt]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Vt,jt.__webglTexture,dt,Ft)}}else if(z!==null&&dt!==0){let Ft=Ut.get(z.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ft.__webglTexture,dt)}U=-1};function lu(z){let K=Ut.get(z);return(K.__readFormat!==z.format||K.__readType!==z.type)&&(K.__readFormat=z.format,K.__readType=z.type,K.__formatReadable=Jt.textureFormatReadable(z.format),K.__typeReadable=Jt.textureTypeReadable(z.type)),K}this.readRenderTargetPixels=function(z,K,dt,rt,ct,Bt,Yt,Ft=0){if(!(z&&z.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ut.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Yt!==void 0&&(Vt=Vt[Yt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt){Tt.bindFramebuffer(Z.FRAMEBUFFER,Vt);try{let jt=z.textures[Ft],Me=jt.format,Ae=jt.type;z.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ft);let Zt=lu(jt);if(Zt.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=z.width-rt&&dt>=0&&dt<=z.height-ct&&Z.readPixels(K,dt,rt,ct,Pt.convert(Me),Pt.convert(Ae),Bt)}finally{let jt=O!==null?Ut.get(O).__webglFramebuffer:null;Tt.bindFramebuffer(Z.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(z,K,dt,rt,ct,Bt,Yt,Ft=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Ut.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Yt!==void 0&&(Vt=Vt[Yt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt)if(K>=0&&K<=z.width-rt&&dt>=0&&dt<=z.height-ct){Tt.bindFramebuffer(Z.FRAMEBUFFER,Vt);let jt=z.textures[Ft],Me=jt.format,Ae=jt.type;z.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ft);let Zt=lu(jt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Re),Z.bufferData(Z.PIXEL_PACK_BUFFER,Bt.byteLength,Z.STREAM_READ),Z.readPixels(K,dt,rt,ct,Pt.convert(Me),Pt.convert(Ae),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let tn=O!==null?Ut.get(O).__webglFramebuffer:null;Tt.bindFramebuffer(Z.FRAMEBUFFER,tn);let ke=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Rf(Z,ke,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Re),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Bt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Re),Z.deleteSync(ke),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,K=null,dt=0){let rt=Math.pow(2,-dt),ct=Math.floor(z.image.width*rt),Bt=Math.floor(z.image.height*rt),Yt=K!==null?K.x:0,Ft=K!==null?K.y:0;zt.setTexture2D(z,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,dt,0,0,Yt,Ft,ct,Bt),Tt.unbindTexture()},this.copyTextureToTexture=function(z,K,dt=null,rt=null,ct=0,Bt=0){let Yt,Ft,Vt,jt,Me,Ae,Zt,Re,tn,ke=z.isCompressedTexture?z.mipmaps[Bt]:z.image;if(dt!==null)Yt=dt.max.x-dt.min.x,Ft=dt.max.y-dt.min.y,Vt=dt.isBox3?dt.max.z-dt.min.z:1,jt=dt.min.x,Me=dt.min.y,Ae=dt.isBox3?dt.min.z:0;else{let Ie=Math.pow(2,-ct);Yt=Math.floor(ke.width*Ie),Ft=Math.floor(ke.height*Ie),z.isDataArrayTexture?Vt=ke.depth:z.isData3DTexture?Vt=Math.floor(ke.depth*Ie):Vt=1,jt=0,Me=0,Ae=0}rt!==null?(Zt=rt.x,Re=rt.y,tn=rt.z):(Zt=0,Re=0,tn=0);let ze=Pt.convert(K.format),_n=Pt.convert(K.type),$t;K.isData3DTexture?(zt.setTexture3D(K,0),$t=Z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(zt.setTexture2DArray(K,0),$t=Z.TEXTURE_2D_ARRAY):(zt.setTexture2D(K,0),$t=Z.TEXTURE_2D),Tt.activeTexture(Z.TEXTURE0),Tt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,K.flipY),Tt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Tt.pixelStorei(Z.UNPACK_ALIGNMENT,K.unpackAlignment);let En=Tt.getParameter(Z.UNPACK_ROW_LENGTH),Oe=Tt.getParameter(Z.UNPACK_IMAGE_HEIGHT),hs=Tt.getParameter(Z.UNPACK_SKIP_PIXELS),yn=Tt.getParameter(Z.UNPACK_SKIP_ROWS),Co=Tt.getParameter(Z.UNPACK_SKIP_IMAGES);Tt.pixelStorei(Z.UNPACK_ROW_LENGTH,ke.width),Tt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ke.height),Tt.pixelStorei(Z.UNPACK_SKIP_PIXELS,jt),Tt.pixelStorei(Z.UNPACK_SKIP_ROWS,Me),Tt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ae);let Vi=z.isDataArrayTexture||z.isData3DTexture,us=K.isDataArrayTexture||K.isData3DTexture;if(z.isDepthTexture){let Ie=Ut.get(z),pn=Ut.get(K),ti=Ut.get(Ie.__renderTarget),qe=Ut.get(pn.__renderTarget);Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,ti.__webglFramebuffer),Tt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let hn=0;hn<Vt;hn++)Vi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ut.get(z).__webglTexture,ct,Ae+hn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ut.get(K).__webglTexture,Bt,tn+hn)),Z.blitFramebuffer(jt,Me,jt+Yt,Me+Ft,Zt,Re,Zt+Yt,Re+Ft,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ct!==0||z.isRenderTargetTexture||Ut.has(z)){let Ie=Ut.get(z),pn=Ut.get(K);Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,x),Tt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,S);for(let ti=0;ti<Vt;ti++)Vi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ie.__webglTexture,ct,Ae+ti):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ie.__webglTexture,ct),us?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,pn.__webglTexture,Bt,tn+ti):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,pn.__webglTexture,Bt),ct!==0?Z.blitFramebuffer(jt,Me,jt+Yt,Me+Ft,Zt,Re,Zt+Yt,Re+Ft,Z.COLOR_BUFFER_BIT,Z.NEAREST):us?Z.copyTexSubImage3D($t,Bt,Zt,Re,tn+ti,jt,Me,Yt,Ft):Z.copyTexSubImage2D($t,Bt,Zt,Re,jt,Me,Yt,Ft);Tt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else us?z.isDataTexture||z.isData3DTexture?Z.texSubImage3D($t,Bt,Zt,Re,tn,Yt,Ft,Vt,ze,_n,ke.data):K.isCompressedArrayTexture?Z.compressedTexSubImage3D($t,Bt,Zt,Re,tn,Yt,Ft,Vt,ze,ke.data):Z.texSubImage3D($t,Bt,Zt,Re,tn,Yt,Ft,Vt,ze,_n,ke):z.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Bt,Zt,Re,Yt,Ft,ze,_n,ke.data):z.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Bt,Zt,Re,ke.width,ke.height,ze,ke.data):Z.texSubImage2D(Z.TEXTURE_2D,Bt,Zt,Re,Yt,Ft,ze,_n,ke);Tt.pixelStorei(Z.UNPACK_ROW_LENGTH,En),Tt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Oe),Tt.pixelStorei(Z.UNPACK_SKIP_PIXELS,hs),Tt.pixelStorei(Z.UNPACK_SKIP_ROWS,yn),Tt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Co),Bt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&Z.generateMipmap($t),Tt.unbindTexture()},this.initRenderTarget=function(z){Ut.get(z).__webglFramebuffer===void 0&&zt.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?zt.setTextureCube(z,0):z.isData3DTexture?zt.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?zt.setTexture2DArray(z,0):zt.setTexture2D(z,0),Tt.unbindTexture()},this.resetState=function(){C=0,P=0,O=null,Tt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var b={bg:462899,navy:661056,n2:990546,n3:1253722,n4:1715576,royal:1983704,r2:3365104,white:16054015,black:329485},De='"Familjen Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif',ue='"IBM Plex Mono", ui-monospace, Menlo, monospace',ve=(i,t,e)=>Math.min(e,Math.max(t,i)),j=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function pe(i){return new he(b.navy).lerp(new he(b.royal),ve(i,0,1)).getHex()}var ne=class{constructor(){this.fills=new Map,this.lines=new Map}_fill(t,e){let s=(t.index?t.toNonIndexed():t).attributes.position.array;this.fills.has(e)||this.fills.set(e,[]),this.fills.get(e).push(s)}_lines(t,e){this.lines.has(e)||this.lines.set(e,[]),this.lines.get(e).push(t)}solid(t,e,n=.85,s=28){return e!=null&&this._fill(t,e),n>0&&this._lines(new Qi(t,s).attributes.position.array,n),this}fill(t,e){return this._fill(t,e),this}edges(t,e=.85,n=28){return this._lines(new Qi(t,n).attributes.position.array,e),this}box(t,e,n,s,r,o,a,l=.85,c=0){let h=new He(t,e,n);return c&&h.rotateY(c),h.translate(s,r,o),this.solid(h,a,l)}seg(t,e=.6){return this._lines(new Float32Array(t),e),this}poly(t,e=.6,n=!1){let s=[];for(let r=0;r<t.length-1;r++)s.push(...t[r],...t[r+1]);return n&&t.length>2&&s.push(...t[t.length-1],...t[0]),this.seg(s,e)}prism(t,e,n,s,r=.85,o=0,a=.22){let l=new Xe(t.map(([h,u])=>new It(h,-u))),c=new Rn(l,{depth:n-e,bevelEnabled:!1,curveSegments:12});if(c.rotateX(-Math.PI/2),c.translate(0,e,0),this.solid(c,s,r,30),o>0)for(let h=e+o;h<n-.5;h+=o){let u=t.map(([d,f])=>[d,h,f]);this.poly(u,a,!0)}return this}build(t=!0){let e=new oe;for(let[n,s]of this.fills){let r=s.reduce((h,u)=>h+u.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new ee;l.setAttribute("position",new Ze(o,3)),l.computeBoundingSphere();let c=new se({color:n,fog:t,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,side:Ve});e.add(new Wt(l,c))}for(let[n,s]of this.lines){let r=s.reduce((h,u)=>h+u.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new ee;l.setAttribute("position",new Ze(o,3)),l.computeBoundingSphere();let c=new Sn({color:b.white,transparent:n<1,opacity:n,fog:t,depthWrite:!1});e.add(new ri(l,c))}return e}};function we(i,t,e,{repeat:n,aniso:s=8}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new $r(r);return a.colorSpace=mn,a.anisotropy=s,x0.push(()=>{o.clearRect(0,0,i,t),e(o,i,t),a.needsUpdate=!0}),n&&(a.wrapS=a.wrapT=Zs,a.repeat.set(n[0],n[1])),a.userData={canvas:r,ctx:o},a}var x0=[];typeof document<"u"&&document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{for(let i of x0.splice(0))i()});var ot=(i,t=1)=>`rgba(${i>>16&255},${i>>8&255},${i&255},${t})`;function Gl(i,t,e,n=b.navy){return we(512,512,(s,r,o)=>{s.fillStyle=ot(n),s.fillRect(0,0,r,o);let a=5,l=r/a;s.strokeStyle="rgba(244,246,255,.10)",s.lineWidth=2;for(let c=1;c<a;c++)s.beginPath(),s.moveTo(c*l,0),s.lineTo(c*l,o),s.moveTo(0,c*l),s.lineTo(r,c*l),s.stroke();s.strokeStyle="rgba(244,246,255,.26)",s.lineWidth=3,s.beginPath(),s.moveTo(1.5,0),s.lineTo(1.5,o),s.moveTo(0,1.5),s.lineTo(r,1.5),s.stroke()},{repeat:[t,e],aniso:16})}var te={HW:1.8,H:3,AZ:-12,END:-16.3,BZ:-13.4,BZD:-14.9,E0:7,RISE:6.15,SLOPE:Math.tan(Math.PI/6),CUT_Z:-6,TX:22.8,TY:-5,TZ:0};te.E1=te.E0+te.RISE/te.SLOPE;te.TOP=te.E1+2;te.TZ=9+te.E1;te.WELL0=te.E0+(te.TY*-1-2.6)/te.SLOPE;var _0=i=>new $(i.z+te.TX,i.y+te.TY,-i.x+te.TZ),y0=i=>new $(i.z,i.y,-i.x),M0=i=>new $(te.TZ-i.z,i.y-te.TY,i.x-te.TX);function v0(){return{x0:te.END+te.TX,x1:te.AZ+te.TX,z0:te.TZ-te.TOP,z1:te.TZ-te.WELL0}}function bs(i){let e=n=>n>11?n:.55*Math.log1p(Math.exp(n/.55));return te.SLOPE*(e(i-te.E0)-e(i-te.E1))}function Oh(i,t,e){let n=we(Math.round(i*300),Math.round(t*300),e,{aniso:8});return new Wt(new Qt(i,t),new se({map:n,fog:!1}))}function Uh(i,t,e){return(n,s,r)=>{n.fillStyle=ot(b.royal),n.fillRect(0,0,s,r),n.strokeStyle=ot(b.white,.9),n.lineWidth=Math.max(3,r*.025),n.strokeRect(r*.05,r*.05,s-r*.1,r-r*.1),n.fillStyle=ot(b.white),n.textBaseline="middle";let o=e==="right"?s-r*.44:r*.62,a=r/2,l=r*.28;n.beginPath(),e==="right"?(n.moveTo(o-l,a-l*.36),n.lineTo(o,a-l*.36),n.lineTo(o,a-l*.8),n.lineTo(o+l*.9,a),n.lineTo(o,a+l*.8),n.lineTo(o,a+l*.36),n.lineTo(o-l,a+l*.36)):(n.moveTo(o-l*.36,a+l),n.lineTo(o-l*.36,a),n.lineTo(o-l*.8,a),n.lineTo(o,a-l*.9),n.lineTo(o+l*.8,a),n.lineTo(o+l*.36,a),n.lineTo(o+l*.36,a+l)),n.closePath(),n.fill();let c=e==="right"?r*.32:r*1.15,h=e==="right"?o-l-r*.16-c:s-r*.2-c,u=r*.36;for(n.font=`600 ${Math.round(u)}px ${De}`;n.measureText(i).width>h&&u>r*.2;)u-=2,n.font=`600 ${Math.round(u)}px ${De}`;n.textAlign="left",n.fillText(i,c,r*.42),n.font=`500 ${Math.round(r*.16)}px ${ue}`,n.fillStyle=ot(b.white,.78),n.fillText(t.toUpperCase(),c,r*.76)}}function kl(i){let{HW:t,H:e,AZ:n,END:s,BZ:r,BZD:o,E0:a,E1:l,TOP:c,RISE:h,SLOPE:u}=te,d=new oe,f=new ne,p=i?c+.05:8.2,_=b.n2,m=b.n3,y=b.navy,M=s,v=n,T=(M+v)/2,L=v-M;f.box(2*t+.2,.1,-s+.2,0,-.05,s/2+.1-.1,y,0);{let F=i?a+.1:p;f.box(F-t+.1,.1,L+.2,(t+F)/2,-.05,T,y,0)}let D=[];for(let F=0;F>=s;F-=1.2)D.push(-t,.012,F,t,.012,F);for(let F=-t+1.2;F<t;F+=1.2)D.push(F,.012,0,F,.012,s);for(let F=t;F<=Math.min(p,a);F+=1.2)D.push(F,.012,M,F,.012,v);for(let F of[M+1.2,M+2.4,M+3.6])D.push(t,.012,F,Math.min(p,a),.012,F);f.seg(D,.12),f.box(.3,.03,11.4,0,.03,-5.7,b.royal,0);let w=[],R=[[0,0],[0,-11.4],[.15,-12.4],[.7,-13.1],[1.6,r],[Math.min(p,a-.4),r]];for(let F of[-.15,.15])for(let G=0;G<R.length-1;G++){let[k,X]=R[G],[J,q]=R[G+1],tt=J-k,W=q-X,nt=Math.hypot(tt,W),bt=-W/nt*F,ft=tt/nt*F;w.push(k+bt,.048,X+ft,J+bt,.048,q+ft)}f.seg(w,.55);{let F=R.slice(1);for(let G=0;G<F.length-1;G++){let[k,X]=F[G],[J,q]=F[G+1],tt=(k+J)/2,W=(X+q)/2,nt=Math.hypot(J-k,q-X),bt=Math.atan2(J-k,q-X),ft=new He(.3,.03,nt+.02);ft.rotateY(bt),ft.translate(tt,.03,W),f.fill(ft,b.royal)}}{let F=[];for(let G=-.4;G>-11.2;G-=.6)for(let k of[-.08,.08])F.push(k-.03,.05,G,k+.03,.05,G);for(let G=1.9;G<Math.min(p,a-.5);G+=.6)for(let k of[r-.08,r+.08])F.push(G,.05,k-.03,G,.05,k+.03);f.seg(F,.6)}let I=(F,G,k,X,J,q)=>{let tt=Math.hypot(k-F,X-G),W=new He(tt+.2,q-J,.1);W.rotateY(-Math.atan2(X-G,k-F)),W.translate((F+k)/2,(J+q)/2,(G+X)/2),f.fill(W,_)},N=.05;I(-t-N,0,-t-N,s-.05,-.1,e+.1),I(t+N,0,t+N,n-N,-.1,e+.1),I(-t-.1,s-N,p,s-N,-.1,i?h-.01:e+.1),I(t,n+N,p,n+N,-.1,i?h-.01:e+.1),i?(I(-t-.1,N,t+.1,N,-.1,e+.1),I(p,M-.1,p,v+.1,-.1,h)):I(p,M,p,v,-.1,e+.1);let E=[],A=[],g=(F,G,k,X,J)=>{let q=Math.hypot(k-F,X-G),tt=(k-F)/q,W=(X-G)/q,nt=J[0]*.002,bt=J[1]*.002;for(let xt of[.12,1,2.62])E.push(F+nt,xt,G+bt,k+nt,xt,X+bt);for(let xt=1.2;xt<q-.1;xt+=2.4)E.push(F+tt*xt+nt,.12,G+W*xt+bt,F+tt*xt+nt,2.62,G+W*xt+bt);let ft=new He(q,.14,.01);ft.rotateY(-Math.atan2(X-G,k-F)),ft.translate((F+k)/2+J[0]*.006,2.74,(G+X)/2+J[1]*.006),A.push(ft)};g(-t,-.05,-t,s,[1,0]),g(t,-.05,t,n,[-1,0]),g(-t,s,Math.min(p,a-.6),s,[0,1]),g(t,n,Math.min(p,a-.6),n,[0,-1]),f.seg(E,.26);for(let F of A)f.fill(F,b.royal);let x=[];for(let[F,G,k]of[[-t+.003,-3.4,1],[-t+.003,-8.2,1],[t-.003,-5.8,-1]]){let X=[F,1.15,G-.55],J=[F,2.35,G-.55],q=[F,2.35,G+.55],tt=[F,1.15,G+.55];x.push(...X,...J,...J,...q,...q,...tt,...tt,...X);let W=.06;x.push(F,1.15+W,G-.55+W,F,2.35-W,G-.55+W,F,2.35-W,G-.55+W,F,2.35-W,G+.55-W,F,2.35-W,G+.55-W,F,1.15+W,G+.55-W,F,1.15+W,G+.55-W,F,1.15+W,G-.55+W)}f.seg(x,.6),f.box(2*t+.3,.1,-s+.3,0,e+.05,s/2,m,0);let S=i?a+.4/u+.02:p;f.box(S-t+.1,.1,L+.2,(t+S)/2,e+.05,T,m,0);let C=[];for(let F=-1.2;F>s;F-=2.4)C.push(-t,e-.003,F,t,e-.003,F);for(let F=t+1.2;F<S;F+=2.4)C.push(F,e-.003,M,F,e-.003,v);f.seg(C,.15);for(let F of[-.65,.65])f.box(.12,.04,-s-1.6,F,e-.02,s/2-.2,pe(.78),.9);for(let F of[r+.65,o-.65])f.box(S-t-1,.04,.12,(t+.6+S)/2,e-.02,F,pe(.78),.9);let P=Oh(2.6,.5,Uh("Track 7","Bullet Train \xB7 Platform","up"));P.position.set(0,2.55,-4.17),d.add(P);for(let F of[-.9,.9])f.box(.04,e-2.83,.04,F,(e+2.83)/2,-4.23,b.n4,.85),f.box(.16,.03,.16,F,e-.03,-4.23,b.n3,.7);f.box(2.66,.56,.04,0,2.55,-4.23,b.black,.8);let O=Oh(2.4,1,Uh("Track 7","Bullet Train","right"));O.position.set(-.1,1.85,s+.06),d.add(O),f.box(2.48,1.08,.04,-.1,1.85,s+.025,b.black,.8);let U=null;if(i){let F=Math.atan(u),G=(l-a)/Math.cos(F),k=(a+l)/2,X=h/2,J=(Ct,Jt,Tt,ae,Ut,zt)=>{let V=new He(G+.4,Jt,Ct);V.rotateZ(F),V.translate(k+Math.sin(F)*ae,X-Math.cos(F)*ae,Tt),f.solid(V,Ut,zt)};J(L,.2,T,.5,b.n2,.55),f.box(a-t+.02,.04,L,(t+a)/2,.02,T,y,0),f.box(c-l+.05,.12,L,(l+c)/2,h-.06,T,b.n3,.6);let q=(Ct,Jt)=>bs(Ct)+Jt,tt=1.1;for(let Ct of[r,o]){J(1.04,.3,Ct,.42,b.n3,.5);for(let Ut of[-1,1])J(.09,.1,Ct+Ut*.62,.02,b.n4,.6);J(.24,.16,Ct+(Ct===r?-.74:.74),.04,b.n3,.5),J(.8,.16,Ct+(Ct===r?1:-1),.04,b.n3,.5),f.box(1,.04,1.1,a-tt-.9,.02,Ct,b.n3,.6),f.box(1,.04,1.1,l+tt+.9,h+.005,Ct,b.n3,.6),f.box(.36,.05,1.04,a-tt-.2,.03,Ct,b.n4,.8),f.box(.36,.05,1.04,l+tt+.2,h+.01,Ct,b.n4,.8);{let Ut=[],zt=[];for(let V=-11;V<=11;V++){let B=Ct+V*.045;Ut.push(a-tt-1.4,.045,B,a-tt-.4,.045,B,l+tt+.4,h+.03,B,l+tt+1.4,h+.03,B),zt.push(a-tt-.02,.055,B,a-tt+.06,.02,B,l+tt+.02,h+.035,B,l+tt-.06,h,B)}f.seg(Ut,.22),f.seg(zt,.7)}{let Ut=[];for(let zt of[a-tt-.38,l+tt+.38]){let V=zt<a?.056:h+.036;Ut.push(zt,V,Ct-.52,zt,V,Ct+.52)}f.seg(Ut,.95)}for(let Ut of[-1,1]){let zt=[];for(let V=a-tt;V<=l+tt;V+=.25)zt.push([V,q(V,.1),Ct+Ut*.565]);f.poly(zt,.45)}for(let[Ut,zt]of[[a-tt-1.45,0],[l+tt+1.45,h]])for(let V of[-1,1])f.box(.12,.08,.1,Ut+(Ut<a?.25:-.25),zt+.62,Ct+V*.62,b.royal,.9),f.seg([Ut,zt+.4,Ct+V*.62,Ut,zt+.47,Ct+V*.62],.7);for(let Ut of[-1,1])J(.03,.02,Ct+Ut*.7,-.09,b.royal,0);for(let Ut of[-1,1]){let zt=Ct+Ut*.62,V=[],B=[];for(let Q=a-tt-1.3;Q<=l+tt+1.3;Q+=.25)V.push([Q,q(Q,.98),zt]),B.push([Q,q(Q,.12),zt]);f.poly(V,.95),f.poly(V.map(([Q,gt,Mt])=>[Q,gt-.06,Mt]),.5),f.poly(B,.6);for(let[Q,gt]of[[a-tt-1.3,-1],[l+tt+1.3,1]]){let Mt=[];for(let lt=0;lt<=10;lt++){let ht=lt/10*Math.PI;Mt.push([Q+gt*Math.sin(ht)*.32,q(Q,.98)-.43+Math.cos(ht)*.43,zt])}f.poly(Mt,.95)}let st=[];for(let Q=a-tt-.8;Q<=l+tt+.9;Q+=1.2)st.push(Q,q(Q,.12),zt,Q,q(Q,.92),zt);f.seg(st,.28);let et=[];for(let Q=a+.6;Q<=l;Q+=2.4)et.push(Q,q(Q,.3),zt,Q+.5,q(Q+.5,.8),zt);f.seg(et,.18)}let Jt=[],Tt=a-tt-1.9,ae=Ct===r;for(let Ut of[0,1]){let zt=Tt-Ut*.5,V=ae?zt+.25:zt-.25,B=ae?zt-.15:zt+.15;Jt.push(B,.05,Ct-.2,V,.05,Ct,V,.05,Ct,B,.05,Ct+.2)}f.seg(Jt,.8)}let W=te.WELL0,nt=S,bt=e,ft=(W-nt)/Math.cos(F);{let Ct=new He(ft+.1,.1,L+.2);Ct.rotateZ(F),Ct.translate((nt+W)/2,(bt+h-1.15)/2+.05,T),f.fill(Ct,m)}f.seg([W,h-1.15,M,W,h-1.15,v,W,h-1.15,M,W,h+.01,M,W,h-1.15,v,W,h+.01,v],.7);{let Ct=new He(.1,1.25,L+.2);Ct.translate(W,h-.57,T),f.fill(Ct,b.n3)}for(let Ct of[r+.65,o-.65]){let Jt=new He(ft-.6,.04,.12);Jt.rotateZ(F),Jt.translate((nt+W)/2-.05,(bt+h-1.15)/2-.02,Ct),f.solid(Jt,pe(.78),.9)}for(let Ct of[M+.004,v-.004]){let Jt=[];for(let Tt=a-.6;Tt<=c;Tt+=.5)Jt.push([Tt,Math.min(h-.05,q(Tt,2.2)),Ct]);f.poly(Jt,.3)}let xt=h,At=1.1;for(let Ct of[M+.05,v-.05]){f.seg([W,xt+At,Ct,l-.3,xt+At,Ct,W,xt+.08,Ct,l-.3,xt+.08,Ct],.85);let Jt=[];for(let ae=W;ae<=l-.29;ae+=1.25)Jt.push(ae,xt,Ct,ae,xt+At,Ct);f.seg(Jt,.5);let Tt=[];for(let ae=W+.4;ae<l-.8;ae+=2.5)Tt.push(ae,xt+.3,Ct,ae+.35,xt+.85,Ct);f.seg(Tt,.2)}f.seg([W-.05,xt+At,M,W-.05,xt+At,v,W-.05,xt+.08,M,W-.05,xt+.08,v,W-.05,xt,T,W-.05,xt+At,T],.85);let it=Oh(1.8,.42,Uh("Track 7","Platform","up"));it.position.set(a-1.1,2.62,r),it.rotation.y=-Math.PI/2,d.add(it),f.box(.03,.48,1.86,a-1.08,2.62,r,b.black,.8);for(let Ct of[-.6,.6])f.box(.04,e-2.86,.04,a-1.08,(e+2.86)/2,r+Ct,b.n4,.85),f.box(.16,.03,.16,a-1.08,e-.03,r+Ct,b.n3,.7);let yt=.4,pt=.5,at=a-tt,ut=l+tt,Ot=ut-at,vt=Math.ceil(Ot/yt)+1,Et=(Ct,Jt)=>{let Tt=new ee;Tt.setAttribute("position",new Ze(new Float32Array(Ct*3),3)),Tt.setDrawRange(0,0);let ae=Jt!=null?new Wt(Tt,new se({color:Jt,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,side:Ve})):new ri(Tt,new Sn({color:b.white,transparent:!0,opacity:0,depthWrite:!1}));return ae.frustumCulled=!1,d.add(ae),ae},Ht=Et(vt*2*6,b.n2),wt=Et(vt*2*6,b.n3),Z=Et(vt*2*30*2,null),de=Et(vt*2*8*2,null);Z.material.opacity=.3,de.material.opacity=.9,U={tread:Ht,riser:wt,cleat:Z,edge:de,d:yt,rz:pt,XA:at,XB:ut,SPAN:Ot,NS:vt}}let H=F=>{let G=U,k=G.tread.geometry.attributes.position.array,X=G.riser.geometry.attributes.position.array,J=G.cleat.geometry.attributes.position.array,q=G.edge.geometry.attributes.position.array,tt=0,W=0,nt=0,bt=0,ft=(xt,At,it,yt,pt)=>(xt[At]=it,xt[At+1]=yt,xt[At+2]=pt,At+3);for(let[xt,At]of[[r,1],[o,-1]]){let it=(At*F*te.RIDE%G.d+G.d)%G.d;for(let yt=0;yt<G.NS;yt++){let pt=G.XA+it+(yt-1)*G.d,at=pt+G.d;if(pt<G.XA-.001||at>G.XB+.001)continue;let ut=bs(at)+.012,Ot=bs(pt)+.012,vt=xt-G.rz,Et=xt+G.rz;if(tt=ft(k,tt,pt,ut,vt),tt=ft(k,tt,at,ut,vt),tt=ft(k,tt,at,ut,Et),tt=ft(k,tt,pt,ut,vt),tt=ft(k,tt,at,ut,Et),tt=ft(k,tt,pt,ut,Et),ut-Ot>.004){W=ft(X,W,pt,Ot,vt),W=ft(X,W,pt,ut,vt),W=ft(X,W,pt,ut,Et),W=ft(X,W,pt,Ot,vt),W=ft(X,W,pt,ut,Et),W=ft(X,W,pt,Ot,Et);for(let Ht=1;Ht<10;Ht++){let wt=vt+Ht/10*(Et-vt);nt=ft(J,nt,pt+.001,Ot,wt),nt=ft(J,nt,pt+.001,ut,wt)}}for(let Ht=1;Ht<20;Ht++){let wt=vt+.04+Ht/20*(Et-vt-.08);nt=ft(J,nt,pt+.05,ut+.002,wt),nt=ft(J,nt,at-.01,ut+.002,wt)}bt=ft(q,bt,pt,ut+.003,vt),bt=ft(q,bt,pt,ut+.003,Et),bt=ft(q,bt,pt+.04,ut+.003,vt+.02),bt=ft(q,bt,pt+.04,ut+.003,Et-.02);for(let Ht of[vt+.02,Et-.02])bt=ft(q,bt,pt,ut+.003,Ht),bt=ft(q,bt,at,ut+.003,Ht)}}for(let[xt,At]of[[G.tread,tt],[G.riser,W],[G.cleat,nt],[G.edge,bt]])xt.geometry.setDrawRange(0,At/3),xt.geometry.attributes.position.needsUpdate=!0};return U&&H(0),d.add(f.build()),{group:d,update(F){U&&H(F)}}}te.RIDE=2.9;var Ke={W:24,H:13,Z0:-40,Z1:40,BOARD_Z:-39.2,BOARD_Y:8,BOARD_W:22,BOARD_H:8.4,GATE_Z:-32};function w0(){let i=new xn;i.background=new he(b.bg),i.fog=new si(b.bg,90,230);let{W:t,H:e,Z0:n,Z1:s}=Ke,r=s-n,o=new ne,a=(g,x,S)=>g+(x-g)*S,l=[],c=[],h=new se({color:pe(.7),transparent:!0,opacity:.1,side:Ve,depthWrite:!1}),u=17,d=new Wt(new Qt(2*t,r),new se({map:Gl(1,2*t/6,r/6,b.navy)}));d.rotation.x=-Math.PI/2,i.add(d);{let g=(S,C,P,O,U)=>o.poly([[S,.01,C],[P,.01,C],[P,.01,O],[S,.01,O]],U,!0);g(-t+.6,n+.6,t-.6,s-.6,.45),g(-t+1.4,n+1.4,t-1.4,s-1.4,.3);let x=[];for(let S=-t+1.4;S<=t-1.4;S+=1.2)x.push(S,.011,n+.6,S,.011,n+1.4,S,.011,s-1.4,S,.011,s-.6);for(let S=n+1.4;S<=s-1.4;S+=1.2)x.push(-t+.6,.011,S,-t+1.4,.011,S,t-1.4,.011,S,t-.6,.011,S);o.seg(x,.18)}for(let g of[-1,1]){let x=g*t,S=new Qt(r,u);S.rotateY(-g*Math.PI/2),S.translate(x,u/2,0),o.fill(S,b.n2);let C=[];for(let P=.6;P<5.4;P+=.6)C.push(x-g*.01,P,n,x-g*.01,P,s);o.seg(C,.12);for(let P=n;P<=s+.01;P+=8)o.box(.45,u,1.1,x-g*.22,u/2,P,b.n3,.75),o.box(.65,.5,1.4,x-g*.3,.25,P,b.n4,.6),o.box(.6,.4,1.35,x-g*.3,12.2,P,b.n3,.5);for(let P=n+4;P<s;P+=8){let O=x-g*.03,U=P-3,H=P+3,F=new Qt(6,4.2);F.rotateY(-g*Math.PI/2),F.translate(O,2.1,P),o.fill(F,pe(.32)),o.poly([[O,0,U],[O,4.2,U],[O,4.2,H],[O,0,H]],.8),o.seg([O,3.3,U,O,3.3,H,O,0,P-1,O,3.3,P-1,O,0,P+1,O,3.3,P+1,O,0,P+2,O,3.3,P+2,O,0,P-2,O,3.3,P-2],.4),o.box(.25,.7,6.2,x-g*.15,4.75,P,b.n4,.75);for(let[G,k]of[[6.4,10.6],[13,16]])for(let X of[-1.75,1.75]){let J=P+X,q=new Qt(2.4,k-G);q.rotateY(-g*Math.PI/2),q.translate(O,(G+k)/2,J),o.fill(q,pe(.38)),o.poly([[O,G,J-1.2],[O,k,J-1.2],[O,k,J+1.2],[O,G,J+1.2]],.7,!0),o.seg([O,G,J,O,k,J,O,G+(k-G)*.68,J-1.2,O,G+(k-G)*.68,J+1.2],.35),o.box(.3,.12,2.7,x-g*.12,G-.06,J,b.n4,.6)}}o.box(1.2,.8,r,x-g*.55,u-.4,0,b.n3,.85),o.box(.6,.3,r,x-g*.3,u-1,0,b.n4,.6)}for(let g of[n,s]){let x=g<0?1:-1,S=g+x*.03,C=new Xe;if(C.moveTo(-t,0),g===n){let O=te.HW,U=te.H;C.lineTo(-O,0),C.lineTo(-O,U),C.lineTo(O,U),C.lineTo(O,0)}C.lineTo(t,0),C.lineTo(t,u),C.lineTo(-t,u),C.lineTo(-t,0);let P=new oi(C);P.translate(0,0,g),o.fill(P,b.n2);for(let O=-t;O<=t+.01;O+=8){if(g===n&&Math.abs(O)<te.HW+1.2){o.box(1.1,u-te.H-.6,.45,O,(u+te.H+.6)/2,g+x*.22,b.n3,.75);continue}o.box(1.1,u,.45,O,u/2,g+x*.22,b.n3,.75)}o.box(2*t,.8,1.2,0,u-.4,g+x*.55,b.n3,.85);for(let O=-t+4;O<t;O+=8)for(let[U,H]of[[13,16]])for(let F of[-1.75,1.75]){let G=O+F,k=new Qt(2.4,H-U);k.translate(G,(U+H)/2,S),o.fill(k,pe(.38)),o.poly([[G-1.2,U,S],[G-1.2,H,S],[G+1.2,H,S],[G+1.2,U,S]],.7,!0),o.seg([G,U,S,G,H,S],.35)}if(g===s)for(let O of[-8,0,8]){let U=new Qt(5.6,9.5);U.translate(O,4.75,S),o.fill(U,pe(.34)),o.poly([[O-2.8,0,S],[O-2.8,9.5,S],[O+2.8,9.5,S],[O+2.8,0,S]],.85);let H=[];for(let G of[-1.4,0,1.4])H.push(O+G,3.2,S,O+G,9.5,S);H.push(O-2.8,3.2,S,O+2.8,3.2,S,O-2.8,6.4,S,O+2.8,6.4,S),o.seg(H,.4);let F=[];for(let G=0;G<=24;G++){let k=Math.PI+G/24*Math.PI;F.push([O+Math.cos(k)*1.3,.01,S+x*(-Math.sin(k)*1.3)])}o.poly(F,.6),o.seg([O,0,S-x*0,O,2.8,S,O-1.3,2.8,S,O+1.3,2.8,S],.5)}else{let O=[];for(let U=.6;U<5.4;U+=.6)for(let H of[-1,1])O.push(H*t,U,S,H*(te.HW+.3),U,S);o.seg(O,.12)}}let f=[-12,0,12],p=u+.2,_=3.6,m=g=>p+1.6+_*(1-Math.abs(g/(r/2)));for(let g of f)for(let x of[-.45,.45]){let S=g+x,C=[],P=[],O=[];C.push(S,p,n,S,p,s);for(let U=n;U<s-.01;U+=4)P.push(S,m(U),U,S,m(U+4),U+4);for(let U=n,H=0;U<s-.01;U+=4,H++)O.push(S,p,U,S,m(U),U),O.push(S,H%2?p:m(U),U,S,H%2?m(U+4):p,U+4);O.push(S,p,s,S,m(s),s),o.seg(C,.95),o.seg(P,.95),o.seg(O,.6),o.box(.32,.5,r,S,p,0,b.n4,0);for(let U=n;U<s-.01;U+=4){let H=m(U),F=m(U+4),G=new He(.32,.45,Math.hypot(4,F-H));G.rotateX(-Math.atan2(F-H,4)),G.translate(S,(H+F)/2,U+2),o.solid(G,b.n4,0)}}for(let g of f){let x=[];for(let S=n;S<s;S+=1)x.push(g-.45,p,S,g+.45,p,S+1,g-.45,m(S),S,g+.45,m(S+1),S+1);o.seg(x,.22)}for(let g of f)for(let x of[n,s])o.box(2.2,1.6,1.4,g,u-.8,x+(x<0?.7:-.7),b.n3,.8);let y=6.2,M=16,v=[[-t,-12],[-12,0],[0,12],[12,t]],T=(g,x)=>Math.abs(Math.abs(g)-t)<.01?u+.4:m(x)+.2,L=(g,x,S,C)=>{let P=a(g,x,S),O=a(T(g,C),T(x,C),S),U=Math.cosh(2.2*(2*S-1)),H=Math.cosh(2.2);return[P,O+y*(H-U)/(H-1),C]};for(let[g,x]of v){let S=[];for(let H=n;H<s-.01;H+=2)for(let F=0;F<M;F++){let G=L(g,x,F/M,H),k=L(g,x,(F+1)/M,H),X=L(g,x,(F+1)/M,H+2),J=L(g,x,F/M,H+2);S.push(...G,...k,...X,...G,...X,...J)}let C=new ee;C.setAttribute("position",new Kt(S,3)),o.fill(C,pe(.22));let P=[],O=[],U=[];for(let H=n;H<=s+.01;H+=4)for(let F=0;F<M;F++)P.push(...L(g,x,F/M,H),...L(g,x,(F+1)/M,H));for(let H=1;H<M;H+=2)for(let F=n;F<s-.01;F+=2)O.push(...L(g,x,H/M,F),...L(g,x,H/M,F+2));for(let H=n;H<s-.01;H+=2)for(let F=0;F<M;F+=2)U.push(...L(g,x,F/M,H),...L(g,x,(F+2)/M,H+2)),U.push(...L(g,x,(F+2)/M,H),...L(g,x,F/M,H+2));o.seg(P,.55),o.seg(O,.3),o.seg(U,.16);for(let H of[n,s]){let F=[];for(let J=0;J<=M;J++)F.push(L(g,x,J/M,H));let G=[];F.forEach((J,q)=>{q%2===0&&G.push(J[0],u,H,...J)}),o.seg(G,.3);let k=[];for(let J=0;J<M;J++)k.push(F[J][0],u,H,...F[J],...F[J+1],F[J][0],u,H,...F[J+1],F[J+1][0],u,H);let X=new ee;X.setAttribute("position",new Kt(k,3)),o.fill(X,pe(.28))}}let D=[[-10.5,-12],[10.5,-12],[-10.5,12],[10.5,12]];for(let[g,x]of D){let P=new Qt(5.2,13);P.rotateX(-Math.PI/2),P.translate(g,.012,x),o.fill(P,b.black),o.poly([[g-2.6,.02,x-6.5],[g+2.6,.02,x-6.5],[g+2.6,.02,x+6.5],[g-2.6,.02,x+6.5]],.9,!0),o.poly([[g-2.6-.9,.012,x-6.5-.9],[g+2.6+.9,.012,x-6.5-.9],[g+2.6+.9,.012,x+6.5+.9],[g-2.6-.9,.012,x+6.5+.9]],.3,!0);let O=x<0?1:-1,U=x+O*6.5,H=[[g-2.6,x-O*6.5],[g-2.6,U],null,[g+2.6,x-O*6.5],[g+2.6,U],null,[g-2.6,x-O*6.5],[g+2.6,x-O*6.5]];for(let F=0;F<H.length-1;F++){let G=H[F],k=H[F+1];if(!G||!k)continue;let X=Math.hypot(k[0]-G[0],k[1]-G[1]),J=new Qt(X,1.05);J.rotateY(-Math.atan2(k[1]-G[1],k[0]-G[0])),J.translate((G[0]+k[0])/2,.55,(G[1]+k[1])/2),l.push(new Wt(J,h)),o.seg([G[0],1.1,G[1],k[0],1.1,k[1],G[0],.05,G[1],k[0],.05,k[1]],.85);let q=[];for(let tt=0;tt<=Math.round(X/1.5);tt++){let W=tt/Math.round(X/1.5);q.push(a(G[0],k[0],W),.05,a(G[1],k[1],W),a(G[0],k[0],W),1.1,a(G[1],k[1],W))}o.seg(q,.45)}for(let[F,G]of[[-1.5,0],[0,1],[1.5,0]]){let k=[];for(let J=0;J<22;J++){let q=U-O*(.4+J*.42),tt=-J*.3;k.push(g+F-(G?.9:.5),tt,q,g+F+(G?.9:.5),tt,q)}o.seg(k,.5);for(let J of G?[-.95,.95]:[-.6,.6])o.seg([g+F+J,.9,U,g+F+J,.9-22*.3,U-O*22*.42],.7)}{let F=U+O*.4,G=3.6,k=2.6+.2,X=4.4,J=-O*.05,q=`Tracks ${x<0?g<0?"3 \xB7 4":"9 \xB7 10":g<0?"1 \xB7 2":"11 \xB7 12"}`;for(let tt of[0,1])l.push(b0(q,"Platforms \xB7 \u7AD9\u53F0 \xB7 Quais",g,G,F+J*2*tt,(x<0?0:Math.PI)+tt*Math.PI,3));o.box(3.1,1,.06,g,G,F+J,b.black,.8);for(let tt of[-1,1])o.box(.16,X,.16,g+tt*k,X/2,F+J,b.n4,.8),o.box(.36,.04,.36,g+tt*k,.02,F+J,b.n3,.6),o.box(.04,X-G-.5,.04,g+tt*1.1,(X+G+.5)/2,F+J,b.n4,.8);o.box(2*k+.16,.22,.16,g,X+.11,F+J,b.n4,.8)}}{o.seg([-.3,11.2+1.7,2,-.3,p,2,.3,11.2+1.7,2,.3,p,2],.6),o.box(3,3,3,0,11.2,2,b.n3,.85),o.box(3.2,.25,3.2,0,11.2+1.6,2,b.n4,.7),o.box(3.2,.25,3.2,0,11.2-1.6,2,b.n4,.7),o.solid(new sn(.35,12,8).translate(0,11.2-1.95,2),b.n4,.6);for(let[S,C,P]of[[0,0,1.52],[Math.PI,0,-1.52],[Math.PI/2,1.52,0],[-Math.PI/2,-1.52,0]]){let O=T0();O.group.scale.setScalar(1.05),O.group.rotation.y=S,O.group.position.set(C,11.2,2+P),i.add(O.group),c.push(O)}}for(let g of f){let x=new He(.22,.05,r-2);x.translate(g,p-.3,0),o.fill(x,b.royal)}{let g=n+.16,x=te.HW,S=te.H;o.poly([[-x,0,g+.13],[-x,S,g+.13],[x,S,g+.13],[x,0,g+.13]],.95),o.poly([[-x-.3,0,g+.13],[-x-.3,S+.3,g+.13],[x+.3,S+.3,g+.13],[x+.3,0,g+.13]],.5),o.box(2*x+.6,.3,.24,0,S+.15,g,b.n4,.6);for(let C of[-1,1])o.box(.3,S,.24,C*(x+.15),S/2,g,b.n4,.6)}for(let g=n+10;g<=s-12;g+=8){let x=t-4.6;o.box(1,1.1,6.2,x,.55,g,b.n4,.8),o.box(1.2,.08,6.4,x,1.14,g,b.n3,.8);let S=[];for(let C=-3;C<=3;C++)S.push(x-.1,1.18,g+C*.9,x-.1,2.5,g+C*.9);o.seg(S,.45),o.seg([x-.1,2.5,g-2.7,x-.1,2.5,g+2.7,x-.1,1.9,g-2.7,x-.1,1.9,g+2.7],.6),o.box(.06,.5,4.2,x-.1,2.85,g,b.royal,.8)}for(let g=n+14;g<=s-10;g+=8.5)for(let x of[-1,1])S_(o,-t+5.6+x*.42,g,x);for(let g=n+18.25;g<=s-10;g+=17)S0(o,-t+5.6,g,1.2,j(g));for(let g of[n+9,n+25,n+41,n+57])for(let x of[-1,1])S0(o,x*(t-5.2),g+4.5*x*0,.7,j(g*x),!0);{for(let S of[3.2,2.7,1.2]){let C=[];for(let P=0;P<=64;P++){let O=P/64*Math.PI*2;C.push([Math.cos(O)*S,.012,6+Math.sin(O)*S])}o.poly(C,S>3?.5:.35)}let x=[];for(let S=0;S<16;S++){let C=S/16*Math.PI*2,P=S%4?1.9:2.7;x.push(0,.012,6,Math.cos(C)*P,.012,6+Math.sin(C)*P)}o.seg(x,.3)}b_(o,t-9.5,22);let w=new oe;Vl(o,w,t-6.6,n+13.2,-1,0),Vl(o,w,t-6.6,n+14.45,-1,1),Vl(o,w,t-6.6,n+15.7,-1,2),E0(o,w,t-6.7,n+18.2,-1),E0(o,w,-t+6.7,n+12.6,1),Vl(o,w,-t+6.6,n+15.2,1,1);{let g=[];for(let x=s-6;x>Ke.GATE_Z+2.2;x-=.5)g.push(-.3,.013,x,.3,.013,x);o.seg(g,.2),o.seg([-.3,.013,s-6,-.3,.013,Ke.GATE_Z+2.2,.3,.013,s-6,.3,.013,Ke.GATE_Z+2.2],.45)}for(let[g,x,S,C,P]of[[-t+.08,n+26,"Waiting area","\u5019\u8F66\u533A \xB7 Salle d\u2019attente",Math.PI/2],[t-.08,n+26,"Tickets","\u552E\u7968 \xB7 Billets",-Math.PI/2],[-t+.08,s-10,"Exit","\u51FA\u53E3 \xB7 Sortie",Math.PI/2],[t-.08,s-10,"Information","\u95EE\u8BAF \xB7 Renseignements",-Math.PI/2]])w.add(b0(S,C,g,3.6,x,P,3.4)),o.box(.06,3.4*.3+.1,3.5,g+Math.sign(g)*.05,3.6,x,b.black,.8);for(let g of l)w.add(g);i.add(w),i.add(o.build());let R=kl(!1);R.group.position.z=n,i.add(R.group);let I=E_();I.group.position.set(0,Ke.BOARD_Y,Ke.BOARD_Z+.6),i.add(I.group);let N=T0();N.group.position.set(0,Ke.BOARD_Y+Ke.BOARD_H/2+2,Ke.BOARD_Z+.6),i.add(N.group);let E=T_(t);E.group.position.z=Ke.GATE_Z,i.add(E.group);function A(g){I.update(g),N.update();for(let x of c)x.update()}return{scene:i,board:I,gates:E,update:A}}function S_(i,t,e,n){i.box(.5,.07,4.6,t,.46-.035,e,b.n4,.8),i.box(.07,.46,4.6,t-n*.26,.46+.3,e,b.n4,.8);for(let o of[-4.6/2+.12,0,4.6/2-.12])i.box(.06,.46-.07,.06,t+n*.16,(.46-.07)/2,e+o,b.n3,.6),i.box(.06,.46+.53,.06,t-n*.25,(.46+.53)/2,e+o,b.n3,.6),i.box(.5,.015,.12,t,.008,e+o,b.n3,.6);for(let o of[-4.6/2+.05,4.6/2-.05])i.box(.42,.05,.05,t,.46+.22,e+o,b.n3,.6);for(let o of[-4.6/2+.05,4.6/2-.05])i.box(.04,.22,.04,t+n*.14,.46+.11,e+o,b.n3,.5)}function S0(i,t,e,n,s,r=!1){let o=.9*n,a=.75*n;i.box(o,a,o,t,a/2,e,b.n4,.8),i.box(o+.08,.06,o+.08,t,a,e,b.n3,.7);let l=[],c=r?2.6:1.1*n+.6,h=r?14:11;r&&i.seg([t,a,e,t,c-.4,e],.6);for(let d=0;d<h;d++){let f=d/h*Math.PI*2+s*6,p=(r?1.05:.7*n)*(.75+.25*j(s+d)),_=r?c-.4:a+.05,m=_+(r?.5:.5+.5*j(s*3+d)),y=t+Math.cos(f)*p,M=e+Math.sin(f)*p,v=m-(r?.7:.15)*j(d+s),T=t+Math.cos(f)*p*.55,L=e+Math.sin(f)*p*.55,D=m+.18,w=-Math.sin(f)*.13,R=Math.cos(f)*.13;l.push(t,_,e,T+w,D,L+R,y,v,M,t,_,e,y,v,M,T-w,D,L-R),i.poly([[t,_,e],[T+w,D,L+R],[y,v,M],[T-w,D,L-R],[t,_,e]],.55),i.seg([t,_,e,y,v,M],.3)}let u=new ee;u.setAttribute("position",new Kt(l,3)),i.fill(u,pe(.55))}function b0(i,t,e,n,s,r,o){let a=o*.3,l=new Wt(new Qt(o,a),new se({map:we(1024,Math.round(1024*a/o),(c,h,u)=>{c.fillStyle=ot(b.royal),c.fillRect(0,0,h,u),c.strokeStyle=ot(b.white,.9),c.lineWidth=6,c.strokeRect(10,10,h-20,u-20),c.fillStyle=ot(b.white),c.textBaseline="middle",c.font=`600 ${Math.round(u*.34)}px ${De}`,c.fillText(i,44,u*.38),c.font=`500 ${Math.round(u*.17)}px ${ue}`,c.fillStyle=ot(b.white,.8),c.fillText(t,46,u*.72)})}));return l.position.set(e,n,s),l.rotation.y=r,l}function Vl(i,t,e,n,s,r){i.box(.8,1.95,1.15,e,1.95/2,n,b.n4,.85),i.box(.8+.04,.08,1.15+.04,e,1.95+.04,n,b.n3,.7);let c=new Wt(new Qt(1.15-.08,1.95-.1),new se({map:we(256,432,(h,u,d)=>{h.fillStyle=ot(b.navy),h.fillRect(0,0,u,d),h.fillStyle=ot(r===1?b.royal:b.n4),h.fillRect(8,8,u-16,40),h.fillStyle=ot(b.white),h.font=`600 22px ${De}`,h.textBaseline="middle",h.fillText(r===1?"Drinks \u996E\u6599":r===2?"Tea \xB7 Coffee":"Water \u6C34",18,29),h.fillStyle=ot(b.n2),h.fillRect(12,58,u-24,250),h.strokeStyle=ot(b.white,.6),h.lineWidth=2,h.strokeRect(12,58,u-24,250);for(let f=0;f<4;f++)for(let p=0;p<5;p++){let _=22+p*45,m=66+f*61,y=(f+p+r)%3;h.fillStyle=ot(f%2?b.r2:b.white,.85),h.beginPath(),h.roundRect(_+8,m+14-y*4,20,34+y*4,6),h.fill(),h.fillStyle=ot(b.navy),h.fillRect(_+12,m+8-y*4,12,8),h.fillStyle=ot(b.white,.9),h.fillRect(_+10,m+50,16,5)}h.fillStyle=ot(b.black),h.fillRect(u-70,326,46,70),h.strokeStyle=ot(b.white,.5),h.strokeRect(u-70,326,46,70),h.fillStyle=ot(b.white,.8),h.fillRect(u-58,340,22,4),h.fillStyle=ot(b.black),h.fillRect(16,372,130,44),h.strokeRect(16,372,130,44)})}));c.position.set(e+s*(.8/2+.005),1.95/2,n),c.rotation.y=s*Math.PI/2,t.add(c)}function E0(i,t,e,n,s){[["Cans","\u7F50","circle"],["Bottles","\u74F6","circle"],["Paper","\u7EB8","slot"],["Other","\u5176\u4ED6","square"]].forEach(([c,h,u],d)=>{let f=n+(d-1.5)*.5;i.box(.5,.95,.46,e,.95/2,f,d%2?b.n4:b.n3,.8),i.box(.5+.02,.05,.46+.02,e,.95+.025,f,b.n2,.7);let p=e+s*(.5/2+.006);if(u==="circle"){let m=[];for(let y=0;y<=20;y++){let M=y/20*Math.PI*2;m.push([p,.95-.22+Math.sin(M)*.09,f+Math.cos(M)*.09])}i.poly(m,.85)}else u==="slot"?i.poly([[p,.95-.2,f-.15],[p,.95-.2,f+.15],[p,.95-.25,f+.15],[p,.95-.25,f-.15],[p,.95-.2,f-.15]],.85):i.poly([[p,.95-.14,f-.11],[p,.95-.14,f+.11],[p,.95-.33,f+.11],[p,.95-.33,f-.11],[p,.95-.14,f-.11]],.85);let _=new Wt(new Qt(.46-.04,.22),new se({map:we(256,120,(m,y,M)=>{m.fillStyle=ot(d===3?b.n4:b.royal),m.fillRect(0,0,y,M),m.fillStyle=ot(b.white),m.textBaseline="middle",m.textAlign="center",m.font=`600 40px ${De}`,m.fillText(c,y/2,M*.36),m.font=`500 32px ${De}`,m.fillStyle=ot(b.white,.85),m.fillText(h,y/2,M*.78)})}));_.position.set(p+s*.001,.95-.55,f),_.rotation.y=s*Math.PI/2,t.add(_)}),i.box(.5+.1,.08,4*(.46+.04)+.1,e,.04,n,b.n2,.6)}function b_(i,t,e){let n=(s,r)=>{let o=[];for(let a=0;a<8;a++){let l=a/8*Math.PI*2+Math.PI/8;o.push([t+Math.cos(l)*s,r,e+Math.sin(l)*s])}return o};i.prism(n(1.5,0).map(([s,,r])=>[s,r]),0,1.05,b.n4,.8,0),i.prism(n(1.6,0).map(([s,,r])=>[s,r]),1.05,1.15,b.n3,.8,0);for(let s of n(1.45,0))i.seg([s[0],1.15,s[2],s[0],2.6,s[2]],.5);i.prism(n(1.7,0).map(([s,,r])=>[s,r]),2.6,2.9,b.n3,.8,0),i.prism(n(.7,0).map(([s,,r])=>[s,r]),2.9,3.6,b.n4,.8,0),i.poly(n(.71,3.25),.7,!0)}var Fh=[];function A0(i){Fh=i}function E_(){let n=Math.max(4,Math.min(6,Fh.length-1)),s=622/n,r=-1,o=-1,a=we(2048,820,()=>{o=-1},{aniso:16}),l=a.userData.ctx,c=new oe,{BOARD_W:h,BOARD_H:u}=Ke,d=new ne;d.box(h+.6,u+.6,.5,0,0,-.3,b.black,.9);for(let I of[-h/2+1,h/2-1])d.seg([I,u/2+.3,-.3,I,u/2+3.4,-.3],.5);c.add(d.build());let f=new Wt(new Qt(h,u),new se({map:a}));f.position.z=.01,c.add(f);let p="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",_=["ON TIME","ON TIME","DELAYED","CANCELLED"],m=[],y=(I,N)=>{let E=_.filter(A=>A!==I.status);I.status=E[Math.floor(Math.random()*E.length)],I.flap=N,I.next=N+4+Math.random()*6};function M(I){let N=Fh.slice(1,n+1);for(;m.length<N.length;){let E={status:"ON TIME",flap:-1,next:0};m.push(E)}return N.forEach((E,A)=>{let g=m[A];if(g.st=E,E.id==="contact"){g.status="BOARDING";return}g.next||(g.status=_[Math.floor(Math.random()*_.length)],g.next=I+2+Math.random()*6)}),N}function v(I,N,E,A){if(I<0)return E;let g=A-I-N*.06,x="";for(let S=0;S<E.length;S++){let C=S*.035+.25;g>C||E[S]===" "?x+=E[S]:x+=g<0?" ":p[Math.floor(j(S*31+Math.floor(A*30)+N)*p.length)]}return x}let T=ot(b.white),L="rgba(244,246,255,.62)";function D(I,N,E,A,g){let x=E;for(l.font=`${N} ${x}px ${A}`;l.measureText(I).width>g&&x>26;)x-=2,l.font=`${N} ${x}px ${A}`}let w={contact:"7"};function R(I){let N=M(I);l.fillStyle=ot(b.black),l.fillRect(0,0,2048,820),l.fillStyle=ot(b.royal),l.fillRect(0,0,2048,128),l.fillStyle=T,l.font=`600 64px ${De}`,l.textBaseline="middle",l.textAlign="left",l.fillText("Departures",48,128/2+2);let E=new Date,A=String(E.getHours()).padStart(2,"0"),g=String(E.getMinutes()).padStart(2,"0");l.font=`600 58px ${ue}`,l.fillStyle=T,l.textAlign="right",l.fillText(`${A}:${g}`,2e3,128/2+4),l.textAlign="left";let x=[60,300,1488,1988],S=192;l.font=`500 30px ${ue}`,l.fillStyle=L,l.fillText("TIME",x[0],162),l.fillText("DESTINATION",x[1],162),l.fillText("TRACK",x[2],162),l.textAlign="right",l.fillText("STATUS",x[3],162),l.textAlign="left";let C=E.getHours()*60+E.getMinutes();N.forEach((P,O)=>{let U=m[O],H=S+O*s,F=H+s/2+2;O%2&&(l.fillStyle=ot(b.navy,.9),l.fillRect(24,H+3,2e3,s-6)),P.id==="contact"&&(l.fillStyle=ot(b.royal,.55),l.fillRect(24,H+3,2e3,s-6),l.fillStyle=T,l.fillRect(24,H+3,8,s-6));let G=C+2+O*7,k=`${String(Math.floor(G/60)%24).padStart(2,"0")}:${String(G%60).padStart(2,"0")}`;l.font=`500 44px ${ue}`,l.fillStyle=T,l.fillText(v(r,O,k,I),x[0],F),D(P.name,600,60,De,x[2]-x[1]-60),l.fillText(v(r,O,P.name,I),x[1],F),l.font=`600 48px ${ue}`,l.fillText(v(r,O,w[P.id]||String([5,6,8,9,4][O%5]),I),x[2]+30,F);let X=Math.max(r,U.flap);l.font=`600 40px ${ue}`,l.textAlign="right",l.fillStyle=U.status==="BOARDING"?T:U.status==="CANCELLED"?"rgba(244,246,255,.5)":U.status==="DELAYED"?ot(b.r2):L;let J=v(X,O,U.status,I);if(l.fillText(J,x[3],F),U.status==="BOARDING"){let q=l.measureText("BOARDING").width;Math.floor(I*1.6)%2&&(l.fillStyle=T,l.fillRect(x[3]-q-34,F-8,16,16))}l.textAlign="left",l.fillStyle="rgba(244,246,255,.1)",l.fillRect(24,H+s-2,2e3,2)}),a.needsUpdate=!0}return{group:c,face:f,flap(I){r=I,o=-1},update(I){let N=r>=0&&I-r<2.4;for(let A of m)A.st&&A.st.id!=="contact"&&A.next&&I>A.next&&y(A,I),A.flap>=0&&I-A.flap<1&&(N=!0);let E=N?-2:Math.floor(I*1.6)*1e3+Math.floor(Date.now()/3e4);(N||E!==o)&&(R(I),o=E)}}}function T0(){let i=new oe,t=new ne,e=(l,c)=>{let h=[];for(let u=0;u<=64;u++){let d=u/64*Math.PI*2;h.push([Math.cos(d)*l,Math.sin(d)*l,.02])}t.poly(h,c)},n=new Mi(1.3,64);t.fill(n,b.navy),e(1.3,.95),e(1.12,.4);for(let l=0;l<12;l++){let c=l/12*Math.PI*2,h=l%3?1:.88;t.seg([Math.sin(c)*h,Math.cos(c)*h,.02,Math.sin(c)*1.1,Math.cos(c)*1.1,.02],.9)}i.add(t.build(!1));let s=new se({color:b.white}),r=new Wt(new Qt(.08,.6),s);r.geometry.translate(0,.26,0),r.position.z=.04,i.add(r);let o=new Wt(new Qt(.05,.92),s);o.geometry.translate(0,.42,0),o.position.z=.05,i.add(o);let a=new Wt(new Qt(.02,1),new se({color:b.r2}));return a.geometry.translate(0,.38,0),a.position.z=.06,i.add(a),{group:i,update(){let l=new Date,c=l.getSeconds(),h=l.getMinutes()+c/60,u=l.getHours()%12+h/60;a.rotation.z=-c/60*Math.PI*2,o.rotation.z=-h/60*Math.PI*2,r.rotation.z=-u/12*Math.PI*2}}}function T_(i=13){let t=new oe,e=new ne,n=[-4.55,-3.25,-1.95,-.65,.65,1.95,3.25,4.55];for(let c of n)if(e.box(.26,1.05,1.7,c,.525,0,b.n3,.9),e.box(.28,.06,1.72,c,1.08,0,b.black,.6),e.seg([c,1.115,-.7,c,1.115,.7],.9),c>-4.5){let h=c-.02;e.box(.2,.09,.22,h,1.155,.6,b.n4,.95),e.box(.11,.016,.006,h,1.168,.712,b.black,.9),e.box(.11,.008,.004,h,1.19,.712,b.royal,0),e.seg([h-.03,1.204,.74,h,1.204,.7,h,1.204,.7,h+.03,1.204,.74],.9)}for(let c of[-1,1]){let u=i-.4,d=u-4.7;e.box(d,1.1,.05,c*(4.7+d/2),.55,0,pe(.3),.6),e.seg([c*4.7,1.12,0,c*u,1.12,0],.8);let f=[];for(let p=4.7;p<=u;p+=1.5)f.push(c*p,0,0,c*p,1.12,0);e.seg(f,.45)}for(let c=0;c<n.length-1;c++){let h=(n[c]+n[c+1])/2;e.poly([[h-.25,.01,2.2],[h,.01,1.7],[h+.25,.01,2.2]],.5)}t.add(e.build());let s=[],r=new se({color:pe(.55),transparent:!0,opacity:.55,side:Ve,depthWrite:!1}),o=new Sn({color:b.white,transparent:!0,opacity:.85}),a=new Qt(.46,.75),l=new Qi(a);for(let c=0;c<n.length-1;c++)for(let h of[0,1]){let u=new oe;u.position.set(h?n[c+1]-.13:n[c]+.13,.85,0);let d=new Wt(a,r);d.position.x=h?-.23:.23,u.add(d);let f=new ri(l,o);f.position.x=d.position.x,u.add(f),t.add(u),s.push({pivot:u,side:h,lane:c})}return{group:t,slot:new $(.63,1.168,.716),open(c){for(let h of s)h.lane===3&&(h.pivot.rotation.y=(h.side?1:-1)*c*1.45)}}}var Rt={LEN:104,NOSE:17,A:1.7,CY:2.35,B:1.85,N:4,DOOR_Z:50.6,DOOR_W:1.1,DOOR_Y0:1.2,DOOR_Y1:3.3,FLOOR:1.2,ROW0:28.5,PITCH:1.22,ROWS:17,SEAT_ROW:13,CAR:[26,52]},So=Rt.ROW0+Rt.SEAT_ROW*Rt.PITCH;function vo(i){let t=Math.min(ve(i/Rt.NOSE,0,1),ve((Rt.LEN-i)/Rt.NOSE,0,1)),e=Rt.A*(.16+.84*Math.pow(t,.45)),n=1.22+(Rt.CY+Rt.B-1.22)*(1-Math.pow(1-t,2.3)),s=Rt.CY-Rt.B+.6*Math.pow(1-t,1.6);return{hw:e,cy:(n+s)/2,hh:(n-s)/2}}function R0(i){let t=(i-Rt.CY)/Rt.B;return Math.sign(t)*Math.asin(Math.pow(Math.abs(t),Rt.N/2))}function C0(i,t){return Math.sign(i)*Math.pow(Math.abs(i),t)}function Mo(i,t,e=0){let n=vo(i);return[(n.hw+e)*C0(Math.cos(t),2/Rt.N),n.cy+(n.hh+e)*C0(Math.sin(t),2/Rt.N),i]}function Be(i,t,e=.004){let n=vo(i),s=(t-n.cy)/n.hh;return Math.abs(s)>=.999?null:[(n.hw+e)*Math.pow(1-Math.pow(Math.abs(s),Rt.N),1/Rt.N),t,i]}function P0(i,t,e){let n=[],s=[],r=[],o=t.length;for(let l of i)for(let c of t){let h=Mo(l,c);n.push(...h),s.push(l/Rt.LEN,(h[1]-.5)/3.7)}for(let l=0;l<i.length-1;l++)for(let c=0;c<o-1;c++){if(e&&!e(i[l],i[l+1],t[c],t[c+1]))continue;let h=l*o+c,u=h+1,d=h+o,f=d+1;r.push(h,u,d,u,f,d)}let a=new ee;return a.setAttribute("position",new Kt(n,3)),a.setAttribute("uv",new Kt(s,2)),a.setIndex(r),a}var Hi=[[0,26],[26,52],[52,78],[78,Rt.LEN]];function I0(){let i=[];for(let[t,e]of Hi){let n=Math.max(t+3.2,Rt.NOSE-1),s=Math.min(e-3.2,Rt.LEN-Rt.NOSE+1);for(let r=n;r<s;r+=Rt.PITCH)i.push(r)}return i}function dr(){let i=[];for(let[t,e]of Hi)t>1&&i.push(t+1.4),e<Rt.LEN-1&&i.push(e-1.4);return i}function w_(){let e=s=>s/Rt.LEN*4096,n=s=>512-(s-.5)/3.7*512;return we(4096,512,s=>{s.fillStyle=ot(b.n3),s.fillRect(0,0,4096,512),s.fillStyle=ot(b.navy),s.fillRect(0,n(.95),4096,512-n(.95)),s.fillStyle=ot(b.royal),s.fillRect(0,n(1.78),4096,n(1.5)-n(1.78));for(let r of dr())s.fillStyle=ot(b.n4),s.fillRect(e(r-.55),n(3.3),e(1.1),n(1.2)-n(3.3));for(let[r,o]of[[7.2,13.4],[Rt.LEN-13.4,Rt.LEN-7.2]]){s.fillStyle=ot(b.black),s.beginPath();let a=r<50,l=a?r:o,c=a?o:r;s.moveTo(e(l),n(3.02)),s.quadraticCurveTo(e((l+c)/2),n(3.5),e(c),n(4.3)),s.lineTo(e(c),n(4.4)),s.lineTo(e(l),n(4.4)),s.closePath(),s.fill()}s.fillStyle=ot(b.white),s.fillRect(e(1.2),n(1.62),e(2.6),n(1.38)-n(1.62)),s.fillRect(e(Rt.LEN-3.8),n(1.62),e(2.6),n(1.38)-n(1.62)),s.font=`600 44px ${De}`,s.textBaseline="middle",s.fillStyle=ot(b.white);for(let r of[18.5,70.5])s.save(),s.scale(1,1.6),s.fillText("BULLET TRAIN",e(r),n(1.2)/1.6),s.restore()},{aniso:16})}function L0(){let i=new oe,t=[];for(let g=0;g<Rt.NOSE;g+=.3)t.push(g);for(let g=Rt.NOSE;g<=Rt.LEN-Rt.NOSE;g+=1)t.push(g);for(let g=Rt.LEN-Rt.NOSE+.3;g<Rt.LEN;g+=.3)t.push(g);t.push(Rt.LEN);let e=Rt.DOOR_Z-Rt.DOOR_W/2,n=Rt.DOOR_Z+Rt.DOOR_W/2,s=dr();for(let g of s)t.push(g-Rt.DOOR_W/2,g+Rt.DOOR_W/2);t.sort((g,x)=>g-x);let r=R0(Rt.DOOR_Y0),o=R0(Rt.DOOR_Y1),a=[];for(let g=0;g<=64;g++)a.push(-Math.PI+g/64*Math.PI*2);a.push(r,o),a.sort((g,x)=>g-x);let l=(g,x)=>s.some(S=>g>=S-Rt.DOOR_W/2-1e-6&&x<=S+Rt.DOOR_W/2+1e-6),c=(g,x,S,C)=>!(l(g,x)&&S>=r-1e-6&&C<=o+1e-6),h=new se({map:w_(),polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});i.add(new Wt(P0(t,a,c),h));for(let g of[0,Rt.LEN]){let x=vo(g),S=new Wt(new sn(1,20,12),new se({color:b.n3}));S.scale.set(x.hw,x.hh,.25),S.position.set(0,x.cy,g),i.add(S)}let u=new ne,d=(g,x,S=.006)=>{let C=[];for(let P=0;P<=48;P++)C.push(Mo(g,-Math.PI+P/48*Math.PI*2,S));u.poly(C,x)};for(let g=.6;g<Rt.NOSE;g+=1.2)d(g,.4),d(Rt.LEN-g,.4);for(let[g]of Hi.slice(1))d(g-.18,.75),d(g+.18,.75);let f=[];for(let g=.15;g<=Rt.LEN-.15;g+=.5)f.push(g);for(let g of[Math.PI/2,1.05,Math.PI-1.05,0,Math.PI,-.7,-Math.PI+.7])u.poly(f.map(x=>Mo(x,g,.006)),g===Math.PI/2?.7:.4);for(let g of[.95,1.5,1.78,2.05,2.95])for(let x of[-1,1]){let S=[];for(let C of f){let P=Be(C,g);P?S.push([x*P[0],P[1],P[2]]):S.length&&(S.length>1&&u.poly(S,g===2.05||g===2.95?.22:.6),S=[])}S.length>1&&u.poly(S,g===2.05||g===2.95?.22:.6)}let p=(g,x,S,C,P,O)=>{let U=[];for(let H=0;H<=4;H++){let F=Be(g+(x-g)*H/4,S);F&&U.push([P*F[0],S,F[2]])}for(let H=0;H<=4;H++){let F=S+(C-S)*H/4,G=Be(x,F);G&&U.push([P*G[0],F,x])}for(let H=0;H<=4;H++){let F=Be(x-(x-g)*H/4,C);F&&U.push([P*F[0],C,F[2]])}for(let H=0;H<=4;H++){let F=C-(C-S)*H/4,G=Be(g,F);G&&U.push([P*G[0],F,g])}U.length>2&&u.poly(U,O,!0)},_=[],m=(g,x,S,C,P)=>{let H=[];for(let F=0;F<=3;F++){let G=[];for(let k=0;k<=2;k++){let X=g+(x-g)*F/3,J=S+(C-S)*k/2,q=Be(X,J,.012);G.push(q?[P*q[0],J,X]:null)}H.push(G)}for(let F=0;F<3;F++)for(let G=0;G<2;G++){let k=H[F][G],X=H[F+1][G],J=H[F][G+1],q=H[F+1][G+1];k&&X&&J&&q&&_.push(...k,...X,...J,...X,...q,...J)}};for(let g of I0())for(let x of[-1,1])p(g-.31,g+.31,2.05,2.95,x,.75),m(g-.3,g+.3,2.06,2.94,x);for(let g of dr())for(let x of[-1,1])x>0||(p(g-.2,g+.2,2.3,2.95,x,.6),m(g-.19,g+.19,2.31,2.94,x));{let g=new ee;g.setAttribute("position",new Kt(_,3)),u.fill(g,pe(.28))}for(let g of I0())for(let x of[-1,1]){let S=Be(g-.18,2.85,.02),C=Be(g+.05,2.2,.02);S&&C&&u.seg([x*S[0],2.85,g-.18,x*C[0],2.2,g+.05],.22)}for(let[g]of Hi.slice(1))for(let x=-2;x<=2;x++)d(g+x*.07,.3,-.03);for(let g of dr())for(let x of[-1,1])x>0||p(g-.55,g+.55,1.2,3.3,x,.8);for(let g of[-1,1])for(let[x,S]of[[7.2,13.4],[Rt.LEN-7.2,Rt.LEN-13.4]]){let C=[];for(let P=0;P<=10;P++){let O=x+(S-x)*P/10,U=3.02+(4.3-3.02)*Math.pow(P/10,1.6),H=Be(O,U,.01);H&&C.push([g*H[0],U,O])}u.poly(C,.85)}u.box(2.6,.5,Rt.LEN-18,0,.62,Rt.LEN/2,b.black,.5);for(let g of[[6,22],[30,48],[56,74],[82,98]])for(let x of g){u.box(2.3,.4,2.6,0,.5,x,b.black,.7);for(let S of[-.85,.85])for(let C of[-1,1]){let P=[];for(let O=0;O<=20;O++){let U=O/20*Math.PI*2;P.push([C*1.2,.43+Math.sin(U)*.43,x+S+Math.cos(U)*.43])}u.poly(P,.7)}}let y=Rt.CY+Rt.B-.05;u.box(1.6,.3,3.4,0,y+.1,64,b.n4,.8);{let S=[0,y+.95,62.9];u.seg([-.38,y+.28,65.5,...S,.38,y+.28,65.5,...S,-.38,y+.28,65.5,.38,y+.28,65.5],.85),u.seg([...S,0,5.52-.12,64.6,S[0],S[1]-.06,S[2]+.1,0,y+.32,66.2],.85),u.box(1.4,.05,.1,0,5.52,64.6,b.n4,.95),u.seg([-.7,5.52,64.6,-.92,5.52-.08,64.6,-.92,5.52-.08,64.6,-1.02,5.52-.26,64.6,.7,5.52,64.6,.92,5.52-.08,64.6,.92,5.52-.08,64.6,1.02,5.52-.26,64.6,-.45,5.52-.03,64.6,0,5.52-.12,64.6,.45,5.52-.03,64.6,0,5.52-.12,64.6],.85),u.box(1.9,.42,.06,0,y+.3,66.4,b.n4,.7),u.box(1.9,.42,.06,0,y+.3,62.6,b.n4,.7)}let M=(g,x,S,C,P,O)=>p(g,x,S,C,P,O);for(let g of[-1,1]){for(let[S,C]of[[2.4,4],[Rt.LEN-4,Rt.LEN-2.4]]){let P=[];for(let U=0;U<=16;U++){let H=U/16*Math.PI*2,F=(S+C)/2+Math.cos(H)*(C-S)/2,G=1.62+Math.sin(H)*.09,k=Be(F,G,.01);k&&P.push([g*k[0],G,F])}P.length>4&&u.poly(P,.95,!0);let O=[];for(let U=0;U<=8;U++){let H=S+.2+(C-S-.4)*U/8,F=Be(H,1.62,.012);F&&O.push([g*F[0],1.62,H])}O.length>1&&u.poly(O,.6)}let x=[];for(let S=Rt.NOSE-4;S<=Rt.LEN-Rt.NOSE+4;S+=.5){let C=Be(S,1.86,.006);C&&x.push([g*C[0],1.86,S])}u.poly(x,.45);for(let[S,C]of Hi)for(let P=S+6.5;P<C-3;P+=6.5)if(!(P<Rt.NOSE||P>Rt.LEN-Rt.NOSE))for(let[O,U]of[[.98,1.48],[1.8,2.02],[2.98,3.5]]){let H=Be(P,O),F=Be(P,U);H&&F&&u.seg([g*H[0],O,P,g*F[0],U,P],.3)}for(let[S,C]of[[23.6,28.4],[49.6,54.4],[75.6,80.4]])M(S,C,.62,.92,g,.35);for(let S=10;S<Rt.LEN-10;S+=2.2){let C=Be(S,.62),P=Be(S,.92);C&&P&&!Hi.some(([O])=>Math.abs(S-O)<1.6)&&u.seg([g*C[0],.62,S,g*P[0],.92,S],.18)}for(let S of dr()){let C=S+.64,P=Be(C,2,.01),O=Be(C,2.32,.01);P&&O&&u.seg([g*P[0],2,C,g*O[0],2.32,C],.8)}}for(let g of[21.5,38,72,82.5]){let x=vo(g).cy+vo(g).hh;u.box(1.3,.32,4.6,0,x+.12,g,b.n4,.75),u.seg([-.5,x+.29,g-2,.5,x+.29,g-2,-.5,x+.29,g+2,.5,x+.29,g+2],.4)}for(let g of[-1.2,1.2]){let x=[];for(let S=0;S<=6;S++)x.push(.45,y+.25+S*.05,64+g,.55,y+.25+S*.05,64+g);u.seg(x,.5)}for(let g of[[6,22],[30,48],[56,74],[82,98]])for(let x of g)for(let S of[-1,1]){let C=S*1.27;u.seg([C,.36,x-1.45,C,.36,x+1.45,C,.74,x-1.2,C,.74,x+1.2,C,.36,x-1.45,C,.74,x-1.2,C,.36,x+1.45,C,.74,x+1.2],.75);for(let P of[-.85,.85]){u.box(.18,.2,.32,C,.43,x+P,b.n3,.6);let O=[];for(let U=0;U<6;U++)O.push(C,.74+U*.04,x+P-.12,C,.76+U*.04,x+P+.12);u.seg(O,.5)}}let v=u.build();i.add(v);let T=[];for(let g=0;g<=12;g++)T.push(r+(o-r)*g/12);let L=new se({color:b.n4,side:Ve,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),D=[],w=new ne;for(let g of s){let x=g-Rt.DOOR_W/2,S=g+Rt.DOOR_W/2,C=new oe;C.add(new Wt(P0([x,g,S],T,null),L));let P=new ne,O=[];for(let W=0;W<=12;W++)O.push(Mo(x,T[W],.008));for(let W=12;W>=0;W--)O.push(Mo(S,T[W],.008));P.poly(O,.95,!0);let U=[Be(g-.2,2.3),Be(g+.2,2.3),Be(g+.2,2.95),Be(g-.2,2.95)];P.poly(U,.8,!0);let H=Be(g+.4,2,.012),F=Be(g+.4,2.32,.012);if(P.seg([H[0],2,g+.4,F[0],2.32,g+.4],.8),C.add(P.build()),i.add(C),D.push(C),g>Rt.CAR[0]&&g<Rt.CAR[1])continue;let G=-.9,k=1.62,X=Rt.FLOOR,J=Rt.DOOR_Y1+.15,q=g-1.05,tt=g+1.05;w.box(.06,J-X,tt-q,G,(X+J)/2,g,pe(.3),.6);for(let W of[q,tt])w.box(k-G,J-X,.06,(G+k)/2,(X+J)/2,W,pe(.24),.6);w.box(k-G,.06,tt-q,(G+k)/2,X,g,b.navy,.5),w.box(k-G,.06,tt-q,(G+k)/2,J,g,pe(.16),.5),w.box(.04,.05,.9,G+.04,2.95,g,pe(.75),0),w.seg([G+.04,1.3,g-.6,G+.04,2.6,g-.6,G+.04,1.3,g+.6,G+.04,2.6,g+.6],.4)}i.add(w.build());function R(g){let x=ve(g/.25,0,1)*.07,S=ve((g-.25)/.75,0,1);for(let C of D)C.position.set(x,0,S*(Rt.DOOR_W+.05))}let I=g=>we(256,256,(x,S,C)=>{x.clearRect(0,0,S,C),x.fillStyle=ot(b.white),x.font=`700 200px ${De}`,x.textAlign="center",x.textBaseline="middle",x.fillText(String(g),S/2,C/2+10)},{aniso:16});Hi.forEach(([g],x)=>{let S=new se({map:I(x+6),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),C=Math.max(g+3.8,Rt.NOSE+1.5);for(let P of[-1,1]){let U=Be(C,3.45,.02),H=Be(C,3.45+.1,.02);if(!U||!H)continue;let F=Math.atan2(U[0]-H[0],.1),G=new Wt(new Qt(.5,.5),S);G.position.set(P*U[0],3.45,C),G.rotation.order="YXZ",G.rotation.y=P*Math.PI/2,G.rotation.x=-F,i.add(G)}});let N=g=>we(256,256,(x,S,C)=>{x.clearRect(0,0,S,C),x.fillStyle=ot(b.royal),x.beginPath(),x.roundRect(8,8,S-16,C-16,28),x.fill(),x.strokeStyle=ot(b.white),x.lineWidth=8,x.stroke(),x.fillStyle=ot(b.white),x.font=`700 170px ${De}`,x.textAlign="center",x.textBaseline="middle",x.fillText(String(g),S/2,C/2+10)},{aniso:16}),E=Hi.map((g,x)=>new se({map:N(x+6),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));for(let g of dr()){let x=Hi.findIndex(([H,F])=>g>=H&&g<F);if(x<0)continue;let S=3.62,C=Be(g,S,.03),P=Be(g,S+.1,.03);if(!C||!P)continue;let O=Math.atan2(C[0]-P[0],.1),U=new Wt(new Qt(.34,.34),E[x]);U.position.set(C[0],S,g),U.rotation.order="YXZ",U.rotation.y=Math.PI/2,U.rotation.x=-O,i.add(U)}let A=A_();return i.add(A.group),{group:i,setDoor:R,inside:A,shell:v}}function ui(i,t,e,n){n=Math.min(n,i/2-.001,t/2-.001);let s=-i/2,r=-t/2,o=i/2,a=t/2,l=new Xe;l.moveTo(s+n,r),l.lineTo(o-n,r),l.quadraticCurveTo(o,r,o,r+n),l.lineTo(o,a-n),l.quadraticCurveTo(o,a,o-n,a),l.lineTo(s+n,a),l.quadraticCurveTo(s,a,s,a-n),l.lineTo(s,r+n),l.quadraticCurveTo(s,r,s+n,r);let c=new Rn(l,{depth:e,bevelEnabled:!1,curveSegments:6});return c.translate(0,0,-e/2),c}function A_(){let i=new oe,[t,e]=Rt.CAR,n=Rt.FLOOR,s=1.52,r=28,o=49.2,a=new ne;a.box(2*s,.1,e-t,0,n-.05,(t+e)/2,b.navy,.5);for(let E=t+.5;E<e;E+=1.04)a.seg([-.32,n+.002,E,.32,n+.002,E],.12);a.seg([-.33,n+.003,t,-.33,n+.003,e,.33,n+.003,t,.33,n+.003,e],.35);let l=1.96,c=3.02,h=.46,u=[];for(let E=0;E<Rt.ROWS;E++)u.push(Rt.ROW0+E*Rt.PITCH-.12);let d=pe(.3),f=pe(.2);for(let E of[-1,1]){a.box(.08,l-n,o-r,E*s,(n+l)/2,(r+o)/2,f,.6),a.box(.08,3.22-c,o-r,E*s,(c+3.22)/2,(r+o)/2,d,.6);let A=r;for(let g of u){let x=g-h;x>A&&a.box(.08,c-l,x-A,E*s,(l+c)/2,(A+x)/2,d,.7),A=g+h,a.box(.2,.04,2*h+.1,E*(s-.08),l-.03,g,b.n4,.6)}a.box(.08,c-l,o-A,E*s,(l+c)/2,(A+o)/2,d,.7);for(let g of u){let x=E*(s-.05),S=g-h,C=g+h;a.box(.1,.05,2*h+.1,x,c-.025,g,b.navy,.95),a.box(.1,.05,2*h+.1,x,l+.025,g,b.navy,.95),a.box(.1,c-l,.05,x,(l+c)/2,S+.025,b.navy,.95),a.box(.1,c-l,.05,x,(l+c)/2,C-.025,b.navy,.95);let P=E*(s+.01);a.seg([P,l+.25,S+.12,P,l+.55,S+.32,P,l+.2,S+.3,P,l+.42,S+.45],.16)}for(let[g,x]of[[t,r],[o,e]])if(E>0){let S=g===o?Rt.DOOR_Z:t+1.4,C=S-Rt.DOOR_W/2,P=S+Rt.DOOR_W/2;a.box(.08,3.22-n,C-g,E*s,(n+3.22)/2,(g+C)/2,f,.6),a.box(.08,3.22-n,x-P,E*s,(n+3.22)/2,(P+x)/2,f,.6),a.box(.08,3.22-Rt.DOOR_Y1,P-C,E*s,(Rt.DOOR_Y1+3.22)/2,S,f,.6);for(let O of[C,P])a.box(.3,Rt.DOOR_Y1-n,.04,E*(s+.12),(n+Rt.DOOR_Y1)/2,O,b.n4,.7);a.box(.3,.04,P-C,E*(s+.12),n,S,b.n4,.7),a.box(.3,.04,P-C,E*(s+.12),Rt.DOOR_Y1,S,b.n4,.7)}else a.box(.08,3.22-n,x-g,E*s,(n+3.22)/2,(g+x)/2,f,.6)}for(let E of[r,o,t+.05,e-.05])a.box(s-.45,3.6-n,.08,-(s+.45)/2,(n+3.6)/2,E,d,.7),a.box(s-.45,3.6-n,.08,(s+.45)/2,(n+3.6)/2,E,d,.7),a.box(.9,3.6-3.32,.08,0,3.46,E,d,.7);for(let E of[-1,1]){let A=E*.58,g=E*1.4,x=o+.045;a.poly([[A,n+.12,x],[g,n+.12,x],[g,3.36,x],[A,3.36,x]],.5,!0),a.poly([[A+E*.08,n+.22,x],[g-E*.08,n+.22,x],[g-E*.08,2.3,x],[A+E*.08,2.3,x]],.25,!0),a.box(Math.abs(g-A)-.04,.05,.03,(A+g)/2,1.02+n*0,x,b.navy,.6)}a.seg([-.45,n,o+.045,-.45,3.32,o+.045,.45,n,o+.045,.45,3.32,o+.045,-.45,3.32,o+.045,.45,3.32,o+.045],.8);{let E=we(512,256,(g,x,S)=>{g.fillStyle=ot(b.royal),g.fillRect(0,0,x,S),g.strokeStyle=ot(b.white),g.lineWidth=6,g.strokeRect(8,8,x-16,S-16),g.fillStyle=ot(b.white),g.textBaseline="middle",g.font=`700 150px ${De}`,g.fillText("7",40,S/2+6),g.font=`600 44px ${De}`,g.fillText("Car 7",170,S/2-28),g.font=`500 32px ${ue}`,g.fillStyle=ot(b.white,.8),g.fillText("SEATS 1\u201317",170,S/2+30)},{aniso:8}),A=new Wt(new Qt(.44,.22),new se({map:E,fog:!1}));A.position.set(.9,2.78,o+.05),i.add(A)}let p=3.09,_=Math.asin(s/p),m=new Qt(e-t,2*_,1,12),y=m.attributes.position;for(let E=0;E<y.count;E++){let A=y.getX(E)+(t+e)/2,g=Math.PI/2+y.getY(E);y.setXYZ(E,Math.cos(g)*p,3.62-p+Math.sin(g)*p,A)}a.fill(m,pe(.16));for(let E of[-.62,.62])a.box(.1,.03,o-r-.6,E,3.47,(r+o)/2,pe(.75),.9);let M=[-1.16,-.61,.61,1.16],v=new ne,T=(E,A,g,x,S=0)=>(S&&E.rotateX(S),E.translate(A,g,x),E);for(let E=0;E<Rt.ROWS;E++){let A=Rt.ROW0+E*Rt.PITCH;for(let g of M){let x=E===Rt.SEAT_ROW&&g===-1.16,S=x?v:a;a.solid(T(ui(.48,.13,.52,.05),g,n+.45,A),b.n4,.55),a.solid(T(ui(.44,.03,.46,.04),g,n+.525,A-.01),pe(.42),0);let C=ui(.47,.84,.14,.1);C.translate(0,.42,0),S.solid(T(C,g,n+.42,A+.3,.2),pe(.5),.6);let P=ui(.43,.26,.06,.08);P.translate(0,.72,-.08),S.solid(T(P,g,n+.42,A+.3,.2),pe(.56),.45);let O=ui(.34,.2,.01,.05);O.translate(0,.72,-.115),S.solid(T(O,g,n+.42,A+.3,.2),b.white,0);let U=ui(.22,.035,.035,.015);U.translate(0,.8,.09),S.solid(T(U,g,n+.42,A+.3,.2),b.n4,.6);let H=ui(.36,.26,.014,.04);H.translate(0,.5,.077),S.solid(T(H,g,n+.42,A+.3,.2),b.n4,.55);let F=ui(.06,.02,.01,.008);F.translate(0,.6,.086),S.solid(T(F,g,n+.42,A+.3,.2),b.r2,0);let G=ui(.36,.16,.012,.03);G.translate(0,.2,.077),S.solid(T(G,g,n+.42,A+.3,.2),null,.35),a.box(.34,.34,.26,g,n+.2,A+.05,b.navy,.35);let k=ui(.36,.03,.18,.02);a.solid(T(k,g,n+.1,A-.32,-.35),b.n4,.4)}for(let g of[-1.42,-.885,-.35,.35,.885,1.42]){let x=ui(.5,.07,.07,.03);x.rotateY(Math.PI/2),a.solid(T(x,g,n+.66,A+.02),b.black,.45),a.box(.05,.16,.05,g,n+.55,A+.18,b.navy,.3)}}{let E=new Qt(.66,o-r);E.rotateX(-Math.PI/2),E.translate(0,n+.004,(r+o)/2),a.fill(E,b.n3);let A=[];for(let g=r;g<o-.3;g+=.3)A.push(-.3,n+.006,g,0,n+.006,g+.15,0,n+.006,g+.15,.3,n+.006,g+.3,.3,n+.006,g,0,n+.006,g+.15,0,n+.006,g+.15,-.3,n+.006,g+.3);a.seg(A,.08)}for(let E of[-1,1]){let A=E*s,g=E*(s-.46);for(let S=r+.6;S<o;S+=2.44)a.seg([A,2.98,S,g,3.12,S,A,3.12,S,g,3.12,S],.5);a.seg([g,3.14,r+.3,g,3.14,o-.3,g,3.07,r+.3,g,3.07,o-.3],.75),a.box(.46,.025,o-r-.6,E*(s-.23),3.105,(r+o)/2,pe(.26),0);for(let S=0;S<Rt.ROWS;S++){let C=Rt.ROW0+S*Rt.PITCH;for(let P of[.2,.34])a.box(.07,.015,.07,E*(s-P),3.09,C-.1,b.r2,0)}let x=new He(.05,.02,o-r-.8);x.translate(E*(s-.5),3.28,(r+o)/2),a.fill(x,b.r2)}a.seg([-.07,3.615,r+.3,-.07,3.615,o-.3,.07,3.615,r+.3,.07,3.615,o-.3],.4);for(let E=0;E<Rt.ROWS;E+=2){let A=Rt.ROW0+E*Rt.PITCH;a.box(.36,.01,.18,-.3,3.6,A,pe(.8),0),a.box(.36,.01,.18,.3,3.6,A,pe(.8),0)}for(let E of[-1,1])for(let A=0;A<Rt.ROWS;A++){let g=Rt.ROW0+A*Rt.PITCH-.12,x=E*(s-.07);a.box(.06,.07,2*h,x,c-.06,g,b.n4,.5);let S=E>0?{2:.32,7:.55,11:.2}[A]:{3:.4,6:.25}[A];if(S){let C=new Qt(2*h-.1,S);C.rotateY(-E*Math.PI/2),C.translate(x,c-.09-S/2,g),a.solid(C,pe(.4),.5),a.box(.05,.03,.12,x,c-.09-S,g,b.n4,.6)}}i.add(a.build(!1));let L=v.build(!1);i.add(L);let D=we(1024,96,()=>{},{aniso:8}),w=new se({map:D,fog:!1});for(let[E,A]of[[r+.06,0],[o-.06,Math.PI]]){let g=new Wt(new Qt(1.5,.15),w);g.position.set(0,3.16,E),g.rotation.y=A,i.add(g)}let R="",I=-1;function N(E){let A=D.userData.ctx,g=1024,x=96;A.fillStyle=ot(b.black),A.fillRect(0,0,g,x),A.font=`600 58px ${De}`,A.textBaseline="middle",A.fillStyle=ot(b.white);let S=A.measureText(R).width+160,C=g-E*160%(S+g);A.fillText(R,C,x/2+2),D.needsUpdate=!0}return{group:i,mySeat:L,setLed(E){R=E},update(E){let A=Math.floor(E*30);R&&A!==I&&(I=A,N(E))}}}var Pe={CW:5.55,MW:7,MAST:4.3,BEAM:8.35,TOP:9.9,FEED:9.2,MAX:80},je=(i,t,e)=>i+(t-i)*e;function pr(i,t){let e=t.slice().sort((_,m)=>m.z-_.z),n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=new Map,u={l:[],r:[]},d=()=>{for(let _ of["l","r"])u[_].length&&(f(u[_]),u[_]=[])};function f(_){for(let m=0;m<_.length-1;m++){let y=_[m],M=_[m+1],v=y[2]-M[2];if(v>Pe.MAX)continue;let T=.55*(v/50)**2;for(let L=0;L<6;L++){let D=L/6,w=(L+1)/6;for(let R of[0,1]){let I=y[1]-R*1.6,N=M[1]-R*1.6;c.push(je(y[0],M[0],D),je(I,N,D)-4*T*D*(1-D),je(y[2],M[2],D),je(y[0],M[0],w),je(I,N,w)-4*T*w*(1-w),je(y[2],M[2],w))}}}}for(let _ of e){let m=_.z,y=_.type==="tunnel",M=_.top!=null?_.top:_.type==="portal"?Pe.BEAM:_.type==="beam"?7.8:y?6.75:8;if(_.type==="portal"){for(let[R,I,N]of[[_.xl,-1,"l"],[_.xr,1,"r"]]){i.box(.34,Pe.TOP,.3,R,Pe.TOP/2,m,b.n3,.75),a.push(R-.17,.4,m+.16,R-.17,Pe.TOP,m+.16,R+.17,.4,m+.16,R+.17,Pe.TOP,m+.16),i.box(.95,.42,.95,R,.21,m,b.n4,.5);let E=R+I*1.15;a.push(R,Pe.TOP-.15,m,E,Pe.TOP-.15,m,R,Pe.TOP-.75,m,E,Pe.TOP-.15,m),i.box(.13,.55,.13,E,Pe.TOP-.45,m,b.n4,.85),a.push(R,Pe.FEED-1.6,m,R+I*.75,Pe.FEED-1.6,m),i.box(.11,.32,.11,R+I*.75,Pe.FEED-1.75,m,b.n4,.8),u[N].push([E,Pe.FEED,m])}let v=_.xl-.2,T=_.xr+.2,L=M,D=M+.7,w=Math.max(4,Math.round((T-v)/.7));for(let R of[-.2,.2]){a.push(v,L,m+R,T,L,m+R,v,D,m+R,T,D,m+R);for(let I=0;I<w;I++){let N=je(v,T,I/w),E=je(v,T,(I+1)/w);a.push(N,I%2?D:L,m+R,E,I%2?L:D,m+R)}}for(let R=0;R<=w;R+=2){let I=je(v,T,R/w);a.push(I,L,m-.2,I,L,m+.2,I,D,m-.2,I,D,m+.2)}i.box(T-v,.08,.5,(v+T)/2,L+.02,m,b.n4,0)}else if(d(),_.type==="beam"){for(let v of[_.xl,_.xr])i.box(.26,M+.35-_.post0,.26,v,(M+.35+_.post0)/2,m,b.n3,.75);i.box(_.xr-_.xl+.5,.35,.3,(_.xl+_.xr)/2,M+.17,m,b.n4,.8)}for(let[v,T,L]of _.tracks){let D=h.get(v);D||h.set(v,D=[]);let w=(D.length%2?1:-1)*.2,R=T+w,I=y?6.3:Pe.MW;if(D.push({z:m,x:R,mw:I,stitch:!y}),L)continue;o.push(R,M,m,R,I+.05,m),M-I>.7&&i.box(.13,.42,.13,R,I+.36,m,b.n4,.85);let N=T-Math.sign(w)*.85,E=Pe.CW+.48;o.push(N,M,m,N,E-.08,m,N,E,m,R,E,m,N+Math.sign(w)*.1,E-.02,m,R,Pe.CW+.03,m),i.box(.12,.36,.12,N,Math.min(M-.22,E+.4),m,b.n4,.85)}}d();let p=(_,m,y)=>je(_.mw,m.mw,y)-4*.32*((_.z-m.z)/50)**2*y*(1-y);for(let _ of h.values()){for(let m=0;m<_.length-1;m++){let y=_[m],M=_[m+1],v=y.z-M.z;if(v>Pe.MAX||v<=0)continue;n.push(y.x,Pe.CW,y.z,M.x,Pe.CW,M.z);let T=Math.max(2,Math.round(v/5));for(let L=0;L<T;L++){let D=L/T,w=(L+1)/T;s.push(je(y.x,M.x,D),p(y,M,D),je(y.z,M.z,D),je(y.x,M.x,w),p(y,M,w),je(y.z,M.z,w))}for(let L=1;L<T;L++){let D=L/T;if(Math.min(D,1-D)*v<3.2&&(y.stitch||M.stitch)&&v>20)continue;let R=je(y.x,M.x,D);r.push(R,Pe.CW,je(y.z,M.z,D),R,p(y,M,D),je(y.z,M.z,D))}}for(let m=1;m<_.length-1;m++){let y=_[m-1],M=_[m],v=_[m+1];if(!M.stitch||y.z-M.z>Pe.MAX||M.z-v.z>Pe.MAX||y.z-M.z<20||M.z-v.z<20)continue;let T=1-6/(y.z-M.z),L=6/(M.z-v.z),D=[je(y.x,M.x,T),p(y,M,T),M.z+6],w=[je(M.x,v.x,L),p(M,v,L),M.z-6],R=[M.x,M.mw-.32,M.z];l.push(...D,...R,...R,...w);for(let I of[2.6,-2.6]){let N=Math.abs(I)/6,E=I>0?D:w,A=je(M.x,E[0],N);r.push(A,Pe.CW,M.z+I,A,je(R[1],E[1],N),M.z+I)}}}i.seg(n,.7),i.seg(s,.45),i.seg(r,.24),i.seg(l,.3),i.seg(o,.6),i.seg(a,.5),i.seg(c,.32)}function Wl(i,t,e=50){let n=Math.max(1,Math.ceil((i-t)/e)),s=[];for(let r=1;r<n;r++)s.push(i-(i-t)*r/n);return s}var D0=(i,t,e)=>i+(t-i)*e,R_={work:1700,school:3400,contact:2600},Es={out:640,back:1150},Ts={L:1e3,POS:[0]};function Wh(i){Ts.POS=[0];for(let t=1;t<i.length;t++)Ts.POS.push(Ts.POS[t-1]+(R_[i[t].id]||Ts.L))}var $n=i=>-(Ts.POS[i]!=null?Ts.POS[i]:i*Ts.L),C_=-5.54,P_=-.82;function B0(i){let t=new ee;return t.setAttribute("position",new Kt(i,3)),t}function rn(i,t,e,{op:n=.3,verts:s=[],vop:r=.7,ringOps:o=null,capTop:a=!0,capBottom:l=!1}={}){let c=[],h=t[0].length;for(let d=0;d<t.length-1;d++){let f=t[d],p=t[d+1];for(let _=0;_<h;_++){let m=(_+1)%h;c.push(...f[_],...f[m],...p[_],...f[m],...p[m],...p[_])}}let u=d=>{let f=[0,0,0];for(let p of d)f[0]+=p[0]/h,f[1]+=p[1]/h,f[2]+=p[2]/h;for(let p=0;p<h;p++)c.push(...f,...d[p],...d[(p+1)%h])};a&&u(t[t.length-1]),l&&u(t[0]),e!=null&&i.fill(B0(c),e),t.forEach((d,f)=>{let p=o?o[f]:n;p>0&&i.poly(d,p,!0)});for(let d of s)i.poly(t.map(f=>f[d]),r)}var Yl=(i,t,e,n,s=40,r=0)=>{let o=[];for(let a=0;a<s;a++){let l=r+a/s*Math.PI*2;o.push([i+Math.cos(l)*e,n,t+Math.sin(l)*e])}return o};function Gn(i,t,e,n,s,r={}){let o=r.n||40;rn(i,n.map(([a,l])=>Yl(t,e,Math.max(a,.01),l,o)),s,r)}function ie(i,t,e,n,s=0){let r=Math.cos(s),o=Math.sin(s);return[[-e/2,-n/2],[e/2,-n/2],[e/2,n/2],[-e/2,n/2]].map(([a,l])=>[i+a*r+l*o,t-a*o+l*r])}function Jn(i,t,e,n,s,r=0){let o=Math.cos(r),a=Math.sin(r),l=e/2,c=n/2;return[[-l+s,-c],[l-s,-c],[l,-c+s],[l,c-s],[l-s,c],[-l+s,c],[-l,c-s],[-l,-c+s]].map(([h,u])=>[i+h*o+u*a,t-h*a+u*o])}function re(i,t,e,n,s,{floor:r=4,floorOp:o=.13,mull:a=0,mullOp:l=.1,op:c=.8,roof:h=!0}={}){if(i.prism(t,e,n,s,c,r,o),h&&r>0&&n-e>12){let u=0,d=0;for(let[y,M]of t)u+=y/t.length,d+=M/t.length;let f=t.map(([y,M])=>[u+(y-u)*.9,n+1.1,d+(M-d)*.9]);i.poly(f,Math.min(.5,c*.5),!0);let p=.34+j(u*.37+d*.11)*.14,_=3+j(u+d)*3,m=t.map(([y,M])=>[u+(y-u)*p+(y-u)*.08,d+(M-d)*p]);if(i.prism(m,n,n+_,b.n3,c*.8,0),n-e>110){let y=8+j(u*.9)*14;i.seg([u,n+_,d,u,n+_+y,d,u-2,n+_+y*.6,d,u+2,n+_+y*.6,d],.6)}}if(a>0)for(let u=0;u<t.length;u++){let[d,f]=t[u],[p,_]=t[(u+1)%t.length],m=Math.hypot(p-d,_-f),y=Math.floor(m/a),M=[];for(let v=1;v<y;v++){let T=v/y,L=d+(p-d)*T,D=f+(_-f)*T;M.push(L,e,D,L,n,D)}M.length&&i.seg(M,l)}}var ye=(i,t,e)=>{let n=Hn.degToRad(e);return[P_-t*Math.cos(n),i-t*Math.sin(n)]};function To(i,t,e,n,s,r,{rings:o=9,color:a=b.n2,op:l=.28}={}){let h=[];for(let d=0;d<56;d++){let f=d/56*Math.PI*2;h.push(1+.16*Math.sin(f*2+r)+.09*Math.sin(f*3+r*2.3)+.05*Math.sin(f*5+r*4.1))}let u=[];for(let d=0;d<=o;d++){let f=d/o,p=s*f,_=n*Math.pow(1-f,.62)*(d===o?.04:1)+.5,m=Math.sin(r+f*2)*n*.08*f,y=Math.cos(r*1.7+f*2)*n*.08*f;u.push(h.map((M,v)=>{let T=v/56*Math.PI*2;return[t+m+Math.cos(T)*_*M,p,e+y+Math.sin(T)*_*M]}))}rn(i,u,a,{op:l,ringOps:u.map((d,f)=>f===0?.45:f===o?0:l)})}function I_(i,t,e,n){return we(1024,384,(s,r,o)=>{s.fillStyle=ot(b.white),s.fillRect(0,0,r,o),s.fillStyle=ot(b.royal),s.fillRect(0,0,r,14),s.fillStyle=ot(b.navy),s.textAlign="center",s.textBaseline="middle";let a=120;for(s.font=`600 ${a}px ${De}`;s.measureText(i).width>r-120&&a>60;)a-=4,s.font=`600 ${a}px ${De}`;s.fillText(i,r/2,126),s.font=`500 32px ${ue}`,s.fillStyle=ot(b.navy,.62),s.fillText(t.toUpperCase(),r/2,210),s.fillStyle=ot(b.royal),s.fillRect(0,262,r,122),s.fillStyle=ot(b.white),s.font=`500 40px ${De}`,s.textAlign="left",s.fillText(e?"\u2190  "+e:"",34,323),s.textAlign="right",s.font=`600 44px ${De}`,s.fillText(n?"Next stop: "+n+"  \u2192":"Last stop",r-34,323)},{aniso:16})}function L_(i,t){return we(2048,256,(e,n,s)=>{e.fillStyle=ot(b.navy),e.fillRect(0,0,n,s),e.strokeStyle=ot(b.white,.6),e.lineWidth=3,e.strokeRect(6,6,n-12,s-12),e.fillStyle=ot(b.royal),e.fillRect(6,s-30,n-12,24),e.fillStyle=ot(b.white),e.font=`600 140px ${De}`,e.textBaseline="middle",e.fillText(i,70,s/2-10),e.font=`500 48px ${ue}`,e.fillStyle=ot(b.white,.7),e.textAlign="right",e.fillText(t.toUpperCase(),n-70,s/2-8)})}function Hh(i,t,e,n=!0){return new Wt(new Qt(t,e),new se({map:i,fog:n,transparent:!0}))}function D_(i,t,e,n){let s=function(o,a,l,c,{pin:h=!1}={}){h&&n.push(new $(a,l>60?l*.5:l*.8,c))};return s.pin=(r,o,a)=>n.push(new $(r,o,a)),s}var ws={unionDowntown(i,t,e,n){let[s,r]=ye(e,900,40),o=(_,m)=>{let y=[];for(let M=0;M<3;M++){let v=Math.PI/2+M*2*Math.PI/3,T=[Math.cos(v),Math.sin(v)],L=[-Math.sin(v),Math.cos(v)],D=m/Math.sin(Math.PI/3),w=v+Math.PI/3;y.push([_*T[0]-m*L[0],_*T[1]-m*L[1]],[_*T[0]+m*L[0],_*T[1]+m*L[1]],[D*Math.cos(w),D*Math.sin(w)])}return y},a=[];for(let _=0;_<=14;_++){let m=_/14*334,y=1-m/334,M=9+25*Math.pow(y,1.7),v=4.6+3*y;a.push(o(M,v).map(([T,L])=>[s+T,m,r+L]))}rn(i,a,b.n4,{op:.16,verts:[0,1,3,4,6,7],vop:.85,ringOps:a.map((_,m)=>m===0?.7:.16),capTop:!1}),Gn(i,s,r,[[9,330],[17,333],[22.5,338],[23,343],[21,349],[16,353],[8,356]],b.n3,{op:.75}),i.poly(Yl(s,r,23.1,340.5,40),.9,!0),Gn(i,s,r,[[6.6,356],[6.2,444],[9,446],[9,452],[5,454]],b.n4,{op:.5}),Gn(i,s,r,[[3.4,454],[2.6,500],[1.6,530],[.7,553]],b.n3,{op:.4,n:10,verts:[0,5],vop:.7}),n("CN TOWER \xB7 553 M",s,553,r,{lift:.04});let[l,c]=ye(e,1e3,22),h=102,u=[];for(let _=0;_<=10;_++){let m=_/10*Math.PI/2,y=h*Math.cos(m)*(_===10?.02:1),M=32+54*Math.sin(m);u.push(Yl(l,c,y,M,64))}Gn(i,l,c,[[h+2,0],[h+2,22],[h,32]],b.n3,{op:.7,n:64,capTop:!1}),rn(i,u,b.n2,{op:0,ringOps:u.map((_,m)=>m===0?.8:0)});for(let _ of[-.62,-.18,.28]){let m=[];for(let y=0;y<=30;y++){let M=-1+2*y/30,v=Math.sqrt(Math.max(0,1-_*_-M*M*(1-_*_))),T=_*h,L=Math.sqrt(Math.max(0,h*h-T*T)),D=M*L,w=Math.sqrt(Math.max(0,h*h-T*T-D*D));m.push([l+T,32+54*w/h,c+D])}i.poly(m,.6)}for(let _=0;_<24;_++){let m=_/24*Math.PI*2,y=[];for(let M=0;M<=10;M++){let v=M/10*Math.PI/2;y.push([l+Math.cos(m)*h*Math.cos(v),32+54*Math.sin(v),c+Math.sin(m)*h*Math.cos(v)])}i.poly(y,.14)}for(let _=0;_<48;_++){let m=_/48*Math.PI*2;i.seg([l+Math.cos(m)*(h+2.1),0,c+Math.sin(m)*(h+2.1),l+Math.cos(m)*(h+2.1),22,c+Math.sin(m)*(h+2.1)],.25)}n("ROGERS CENTRE",l,86,c,{lift:.05});let[d,f]=ye(e,300,40);re(i,ie(d,f,80,46),0,62,b.n2,{floor:4.3,mull:5}),re(i,ie(d,f,40,30),62,104,b.n2,{floor:4.3,mull:4});let p=[];for(let[_,m,y]of[[40,30,104],[26,16,118],[6,4,124]])p.push(ie(d,f,_,m).map(([M,v])=>[M,y,v]));rn(i,p,b.n4,{op:.8,verts:[0,1,2,3],vop:.8}),n("ROYAL YORK \xB7 124 M",d,124,f,{lift:.08}),Eo(i,e,21,22,[520,1400],[46,78],[70,300]),N_(i,e,n)},waterloo(i,t,e,n){let[s,r]=ye(e,420,30);for(let d of[0,9]){let f=[];for(let p=0;p<=80;p++){let _=p/80*Math.PI*2;f.push([s+Math.cos(_)*(330+d),.2,r+Math.sin(_)*(260+d)])}i.poly(f,.5)}let[o,a]=ye(e,260,22);re(i,ie(o,a,46,46),0,8,b.n3,{floor:0}),re(i,ie(o,a,36,36),8,46,b.n4,{floor:3.8,floorOp:.2,mull:2.4,mullOp:.22}),i.box(38,2,38,o,47,a,b.n3,.8),n("DANA PORTER LIBRARY",o,48,a,{lift:.12,pin:!0});let[l,c]=ye(e,170,4);re(i,ie(l,c,70,34,.12),0,14,b.n3,{floor:4.5,mull:3,mullOp:.14}),re(i,ie(l-6,c-26,30,18,.12),0,18,b.n2,{floor:4.5}),n("HAGEY HALL \xB7 AFM",l,14,c,{lift:.14,pin:!0});let[h,u]=ye(e,430,35);re(i,ie(h,u,150,90,.3),0,16,b.n2,{floor:5,mull:6});for(let d=0;d<8;d++){let f=-60+d*17,p=h+Math.cos(.3)*f,_=u-Math.sin(.3)*f;Gn(i,p,_,[[3,16],[3,24],[3.6,25]],b.n4,{op:.6,n:12})}n("DAVIS CENTRE",h,25,u,{lift:.08,pin:!0});{let[d,f]=ye(e,260,-13);re(i,ie(d,f,80,44),0,11,b.n3,{floor:5.5,mull:4}),i.box(30,11.4,6,d+25,5.7,f,pe(.4),.8),n("STUDENT LIFE CENTRE",d,11,f,{lift:.14,pin:!0})}mr(i,e,46,[110,520],[-40,-22],61),mr(i,e,30,[470,700],[-10,70],63)},zc(i,t,e,n){bo(i,e,13,{off:40,len:700,cross:[-330,70,300]});let[s,r]=ye(e,120,8);re(i,ie(s,r,34,70),0,15,b.n4,{floor:3.8,floorOp:.3,mull:1.6,mullOp:.1}),i.box(36,.8,72,s,15.4,r,b.n3,.8),i.box(4,4.2,10,s+18.5,2.1,r+8,b.royal,.8);for(let o=0;o<9;o++){let a=s+30,l=r-32+o*8;i.seg([a-6,.1,l,a+6,.1,l],.35)}i.poly(ie(s+30,r,14,72).map(([o,a])=>[o,.1,a]),.45,!0),n("Z&C CPA",s,16,r,{lift:.16}),n.pin(s+14,12,r-20),n.pin(s+14,7,r+18),n.pin(s+17,3,r+8),n.pin(s+14,10,r);{let[o,a]=ye(e,210,-18);re(i,ie(o,a,26,110,.05),0,7,b.n3,{floor:0});for(let l=0;l<11;l++)i.box(.4,.8,8,o+13.2,5.4,a-50+l*10,l%3?b.n4:b.royal,.7)}{let[o,a]=ye(e,260,30);re(i,Jn(o,a,46,30,6),0,9,b.n2,{floor:4.2,mull:3})}N0(i,e,31,30,[300,620],[-30,20]);for(let[o,a,l,c]of[[46,520,30,44],[58,640,26,62],[66,760,30,80]]){let[h,u]=ye(e,a,o);re(i,Jn(h,u,l,l*.8,4),0,c,b.n2,{floor:3.1,mull:3.5})}mr(i,e,60,[60,480],[-40,60],7);{let[o,a]=ye(e,900,40);n("RICHMOND HILL",o,30,a,{lift:.05})}},ridc(i,t,e,n){bo(i,e,17,{off:40,len:760});let[s,r]=ye(e,160,10);re(i,ie(s,r,46,80),0,9,b.n4,{floor:4.5,floorOp:.3,mull:2,mullOp:.18}),re(i,ie(s-4,r,32,64),9,52,b.n3,{floor:3.6,floorOp:.16,mull:2.4,mullOp:.12}),i.box(34,1.2,66,s-4,52.6,r,b.n4,.8),n.pin(s+12,46,r-18),n.pin(s+12,30,r+14),n.pin(s+23,6,r+22),n.pin(s+12,18,r-6);{let[o,a]=ye(e,240,-20);re(i,ie(o,a,18,40),0,14,b.n2,{floor:0}),rn(i,[ie(o,a,18,40).map(([c,h])=>[c,14,h]),ie(o,a,2,40).map(([c,h])=>[c,22,h])],b.n3,{op:.6,verts:[0,1,2,3],vop:.7});let l=a+24;re(i,ie(o,l,9,9),0,26,b.n2,{floor:0}),rn(i,[ie(o,l,9,9).map(([c,h])=>[c,26,h]),ie(o,l,.4,.4).map(([c,h])=>[c,52,h])],b.n4,{op:.7,verts:[0,1,2,3],vop:.8})}{let[o,a]=ye(e,330,24);i.poly(ie(o,a,140,110,.4).map(([l,c])=>[l,.1,c]),.4,!0),i.seg([o-60,.12,a-40,o+60,.12,a+40,o-50,.12,a+45,o+55,.12,a-35],.3)}mr(i,e,40,[270,400],[12,36],23);for(let o=0;o<9;o++){let[a,l]=ye(e,420+j(o*2.7)*380,-30+o*9+j(o)*4),c=70+j(o*4.1)*90,h=18+j(o*1.3)*8,u=o%3===0?Jn(a,l,h,h,4):o%3===1?ie(a,l,h,h*.7,.3):null;u?re(i,u,0,c,o%2?b.n3:b.n2,{floor:3,floorOp:.1,mull:2.8,op:.65}):Gn(i,a,l,[[h*.55,0],[h*.55,c],[h*.4,c+6]],b.n3,{op:.6,n:24,ringOps:[.6,.6,.6]})}{let[o,a]=ye(e,900,30);n("TORONTO",o,0,a,{lift:.3})}},brookfield(i,t,e,n){bo(i,e,29,{off:40,len:760,cross:[-200,60,280]});let[s,r]=ye(e,760,18),[o,a]=ye(e,700,32),l=(v,T,L,D,w,R)=>{re(i,Jn(v,T,L,D,4),0,w,b.n4,{floor:w/(R?53:49),floorOp:.13,mull:3,mullOp:.12}),re(i,Jn(v,T,L-6,D-6,3),w,w+6,b.n3,{floor:0}),re(i,Jn(v,T,L-14,D-14,2),w+6,w+12,b.n3,{floor:0})};l(s,r,46,40,249,!0),l(o,a,40,36,195,!1),n("TD CANADA TRUST TOWER \xB7 261 M",s,261,r,{lift:.04,pin:!0}),n("BAY WELLINGTON TOWER \xB7 207 M",o,207,a,{lift:.05,pin:!0});let c=(s+o)/2,h=(r+a)/2,u=o-s,d=a-r,f=Math.hypot(u,d),p=u/f,_=d/f,m=-_,y=p,M=[];for(let v=0;v<=26;v++){let T=-f/2+20+v*((f-40)/26),L=[];for(let D=0;D<=14;D++){let w=-1+2*D/14,R=27*(1-w*w*.55)-0,I=c+p*T+m*w*7,N=h+_*T+y*w*7;L.push([I,D===0||D===14?0:R,N])}M.push(L),i.poly(L,.7)}rn(i,M.map(v=>v.slice(1,14)),pe(.32),{op:0,capTop:!1}),n("ALLEN LAMBERT GALLERIA",c,27,h,{lift:.09,pin:!0});for(let[v,T,L,D]of[[2,360,36,223],[-12,420,34,179],[54,700,40,239]]){let[w,R]=ye(e,T,v);re(i,ie(w,R,L,L*.6),0,D,b.black,{floor:D/56,floorOp:.1,mull:3,mullOp:.08,op:.65})}{let[v,T]=ye(e,360,2);n("TD CENTRE",v,223,T,{lift:.05,pin:!0})}Eo(i,e,51,12,[900,1500],[60,85],[60,200])},hk(i,t,e,n){let[s,r]=ye(e,900,30);i.box(2330,.4,2600,-1235,.2,r,pe(.28),0);let o=[];for(let c=0;c<90;c++){let h=-60-j(c*3.1)*1500,u=r-1300+j(c*7.3)*2600,d=8+j(c)*30;o.push(h,.5,u-d/2,h,.5,u+d/2)}i.seg(o,.3),i.seg([-70,.5,r-1300,-70,.5,r+1300],.6);{let[c,h]=ye(e,420,12);n("TOLO HARBOUR",c,0,h,{lift:.06})}let[a,l]=ye(e,1900,24);To(i,a,l,620,702,2.1,{rings:14,color:b.n3,op:.45}),To(i,a+200,l+700,480,678,5.3,{rings:13,color:b.n3,op:.45}),n("MA ON SHAN \xB7 702 M",a,702,l,{lift:.03});for(let c=0;c<16;c++){let[h,u]=ye(e,520+j(c*4.3)*200,-4+c*2.6);re(i,ie(h,u,20,20),0,110+j(c)*60,b.n3,{floor:3,floorOp:.08,mull:4})}To(i,560,e-120,380,180,.7,{rings:9});for(let c=0;c<12;c++){let h=120+j(c*2.2)*160,u=-1.6+j(c*5.1)*1.5,d=560+Math.cos(u)*h*.85,f=e-120+Math.sin(u)*h*.85,p=180*Math.pow(Math.max(0,1-h*.85/390),1.2);re(i,ie(d,f,30,18,u),p-2,p+18+j(c)*20,b.n4,{floor:3.6,mull:3})}n("CUHK",560,180,e-120,{lift:.1})},gta(i,t,e,n){bo(i,e,11,{off:40,len:760,cross:[-260,70,300]});for(let o=0;o<14;o++){let[a,l]=ye(e,560+j(o*3.3)*160,6+o*2.4),c=90+j(o*5.1)*70,h=22+j(o)*10;re(i,o%3?ie(a,l,h,h*.8,j(o*2)*.6):Jn(a,l,h,h,4),0,c,o%2?b.n3:b.n4,{floor:3,floorOp:.1,mull:3.2,mullOp:.08,op:.7})}{let[o,a]=ye(e,600,22);n("NORTH YORK CENTRE",o,160,a,{lift:.05,pin:!0})}Eo(i,e,41,12,[1200,1700],[-9,4],[30,110]);{let[o,a]=ye(e,1400,-3);n("MARKHAM",o,80,a,{lift:.04,pin:!0})}let[s,r]=ye(e,190,-14);for(let o=0;o<12;o++){let a=r-60+o*10.4,l=7+o%3*3;re(i,ie(s,a,14,9.6),0,l,o%2?b.n3:b.n2,{floor:3.4,floorOp:.2,mull:2.4,mullOp:.2}),i.box(.4,.5,9,s+7.2,3.6,a,b.royal,.7)}n("NEWMARKET \xB7 MAIN ST",s,13,r,{lift:.12,pin:!0}),N0(i,e,7,34,[90,420],[14,46]),mr(i,e,70,[70,460],[-20,60],19);{let[o,a]=ye(e,320,34);n("AURORA",o,10,a,{lift:.1,pin:!0})}},contact(i,t,e,n,s){let[r,o]=ye(e,130,13),a=Hh(we(2048,512,(l,c,h)=>{l.clearRect(0,0,c,h),l.fillStyle=ot(b.white),l.font=`600 300px ${De}`,l.textBaseline="middle",l.textAlign="center",l.fillText("Let's chat.",c/2,h/2)}),60,15);a.position.set(r,24,o),a.scale.setScalar(.62),a.rotation.y=Math.PI/2-.24,s.add(a);{let l=Math.PI/2-.24,c=Math.cos(l),h=-Math.sin(l),u=Math.sin(l),d=Math.cos(l),f=r-u*1.5,p=o-d*1.5;i.box(46,.8,2.4,f,18,p,b.n4,.8,l),i.box(40,10.6,.5,f,18.4+5.3,p,b.n2,.8,l);for(let _ of[-19,-7,7,19])i.box(.7,17.6,.7,f+c*_,8.8,p+h*_,b.n3,.6,l)}i.box(3.4,1.4,1.2,0,1,e-120,b.royal,.9),Eo(i,e,71,16,[400,1100],[0,70],[40,160])}};ws.home=function(t,e,n){Eo(t,n,7,18,[620,1500],[-10,70],[40,150]);for(let o=0;o<7;o++){let[a,l]=ye(n,190+o*55,-4+o*9),c=24+j(o*4.1)*22,h=.25*j(o);re(t,ie(a,l,40,14,h),0,c,o%2?b.n3:b.n2,{floor:3,floorOp:.14,mull:4,mullOp:.1,op:.7})}let[s,r]=ye(n,300,26);for(let o=0;o<6;o++){let a=o/6*Math.PI*2;t.seg([s+Math.cos(a)*6,0,r+Math.sin(a)*6,s+Math.cos(a)*4,28,r+Math.sin(a)*4],.5)}Gn(t,s,r,[[4.2,28],[7.5,31],[7.5,38],[5,41],[.4,43]],b.n4,{op:.6,n:24}),mr(t,n,40,[110,420],[-30,60],17)};ws.work=function(t,e,n,s){let[r,o]=ye(n,520,4),[a,l]=ye(n,560,15),c=(T,L,D,w,R)=>{re(t,Jn(T,L,D,w,4),0,R,b.n4,{floor:4.6,floorOp:.13,mull:3,mullOp:.12}),re(t,Jn(T,L,D-6,w-6,3),R,R+6,b.n3,{floor:0}),re(t,Jn(T,L,D-14,w-14,2),R+6,R+12,b.n3,{floor:0})};c(r,o,46,40,249),c(a,l,40,36,195);let h=(r+a)/2,u=(o+l)/2,d=a-r,f=l-o,p=Math.hypot(d,f),_=d/p,m=f/p,y=-m,M=_,v=[];for(let T=0;T<=20;T++){let L=-p/2+22+T*((p-44)/20),D=[];for(let w=0;w<=14;w++){let R=-1+2*w/14,I=27*(1-R*R*.55),N=h+_*L+y*R*7,E=u+m*L+M*R*7;D.push([N,w===0||w===14?0:I,E])}v.push(D),t.poly(D,.7)}rn(t,v.map(T=>T.slice(1,14)),pe(.32),{op:0,capTop:!1}),s("BROOKFIELD PLACE",r,261,o,{lift:.04,pin:!0}),ws.unionDowntown(t,e,n,s);{let[T,L]=ye(n,1250,6);re(t,ie(T,L,34,34,.3),0,170,b.n4,{floor:4,floorOp:.1,mull:3,op:.65}),s("TORONTO",T,170,L,{lift:.04,pin:!0})}{let[T,L]=ye(n,2300,-2);re(t,ie(T,L,60,40),0,40,b.n3,{floor:4,mull:5,op:.6}),s("RICHMOND HILL \u2192",T,40,L,{lift:.035,pin:!0})}bo(t,n,29,{off:40,len:760,cross:[-200,60,280]})};ws.school=ws.waterloo;function z0(i,t,e,n=0,s=b.n4){let r=Math.cos(n),o=Math.sin(n),a=(u,d)=>[t+u*r+d*o,e-u*o+d*r];i.box(1.8,.7,4.4,t,.65,e,s,.7,n);let l=[[-.78,-1.1],[.78,-1.1],[.78,.9],[-.78,.9]].map(([u,d])=>a(u,d)),c=[[-.66,-.6],[.66,-.6],[.66,.55],[-.66,.55]].map(([u,d])=>a(u,d));rn(i,[l.map(([u,d])=>[u,1,d]),c.map(([u,d])=>[u,1.48,d])],b.n3,{op:.6,verts:[0,1,2,3],vop:.6});let h=[];for(let[u,d]of[[-.92,-1.4],[.92,-1.4],[-.92,1.4],[.92,1.4]]){let[f,p]=a(u,d);h.push(f,.05,p,f,.6,p)}i.seg(h,.5)}function bo(i,t,e,{off:n=40,len:s=700,cross:r=[-180,40,260],lanes:o=2}={}){let a=-n,l=o*3.5,c=t-s/2,h=t+s/2,u=[];for(let p of[0,2*l])u.push(a-p,.06,c,a-p,.06,h);for(let p of[-3,2*l+3])u.push(a-p,.06,c,a-p,.06,h);i.seg(u,.45);let d=[];for(let p=c;p<h;p+=9)for(let _=1;_<2*o;_++)_!==o&&d.push(a-_*3.5,.06,p,a-_*3.5,.06,p+4);i.seg(d,.22),i.seg([a-l+.12,.06,c,a-l+.12,.06,h,a-l-.12,.06,c,a-l-.12,.06,h],.55);for(let p of r){let _=t+p;i.seg([a+3,.06,_-l,-1600,.06,_-l,a+3,.06,_+l,-1600,.06,_+l],.4);let m=[];for(let M=a-2*l-12;M>-1600;M-=10)m.push(M,.06,_,M-5,.06,_);i.seg(m,.2);let y=[];for(let M=-l+.6;M<l;M+=1.1)y.push(a-2*l-1,.06,_+M,a-2*l-5,.06,_+M);i.seg(y,.4)}let f=[];for(let p=c+6;p<h;p+=32)for(let[_,m]of[[a+1.5,-1],[a-2*l-1.5,1]])f.push(_,0,p,_,8,p,_,8,p,_+m*2.2,8.3,p);i.seg(f,.55);for(let p=0;p<Math.round(s/28);p++){let _=Math.floor(j(e+p*3.7)*2*o),m=c+j(e+p*5.3)*s;if(r.some(M=>Math.abs(m-t-M)<l+3))continue;let y=a-(_+.5)*3.5;z0(i,y,m,0,j(e+p)>.5?b.n4:b.n2)}}function N0(i,t,e,n,[s,r],[o,a]){for(let l=0;l<n;l++){let[c,h]=ye(t,s+j(e+l*3.1)*(r-s),o+j(e+l*4.7)*(a-o)),u=9+j(e+l)*5,d=5+j(e+l*2.3)*3,f=Math.round(j(e+l*6.1))*Math.PI/2,p=ie(c,h,u,u*.75,f);re(i,p,0,d,b.n3,{floor:0,op:.55}),rn(i,[p.map(([_,m])=>[_,d,m]),p.map(([_,m])=>[c+(_-c)*.15,d+u*.3,h+(m-h)*.15])],b.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}function Eo(i,t,e,n,[s,r],[o,a],[l,c]){for(let h=0;h<n;h++){let u=s+j(e+h*3.1)*(r-s),d=o+j(e+h*5.7)*(a-o),f=l+Math.pow(j(e+h*7.3),1.6)*(c-l),[p,_]=ye(t,u,d),m=24+j(e+h)*22,y=Math.floor(j(e+h*9.1)*6),M=j(e+h*2)*.5,v=[b.n3,b.n2,b.n4][h%3],T={floor:4,floorOp:.09,mull:4,mullOp:.07,op:.6};if(y===0)re(i,Jn(p,_,m,m*.8,5,M),0,f,v,T);else if(y===1)re(i,ie(p,_,m*1.3,m,M),0,f*.45,v,T),re(i,ie(p,_,m,m*.75,M),f*.45,f*.8,v,T),re(i,ie(p,_,m*.6,m*.5,M),f*.8,f,v,T);else if(y===2){Gn(i,p,_,[[m*.5,0],[m*.5,f],[m*.36,f+5]],v,{op:.55,n:28,ringOps:[.6,.6,.6]});let L=[];for(let D=4;D<f;D+=4)L.push(Yl(p,_,m*.5+.05,D,28));L.forEach(D=>i.poly(D,.08,!0))}else if(y===3)re(i,ie(p,_,m*1.8,m*1.4,M),0,14,b.n4,{...T,floor:4.6,floorOp:.2}),re(i,ie(p,_,m,m*.45,M),14,f,v,T);else if(y===4){let L=ie(p,_,m,m*.7,M);re(i,L,0,f,v,{...T,roof:!1}),rn(i,[L.map(([D,w])=>[D,f,w]),L.map(([D,w],R)=>[D,f+(R<2?18:2),w])],b.n4,{op:.6,verts:[0,1,2,3],vop:.7})}else{re(i,ie(p,_,m*1.6,m*.8,M),0,10,b.n4,T);for(let L of[-1,1]){let[D,w]=[p+L*m*.45*Math.cos(M),_-L*m*.45*Math.sin(M)];re(i,ie(D,w,m*.5,m*.5,M),10,f*(L>0?1:.86),v,T)}}}}function N_(i,t,e){{let[n,s]=ye(t,640,48);re(i,ie(n,s,46,46,.2),0,260,b.n2,{floor:4.4,mull:3,op:.7});let r=[];for(let o=0;o<4;o++)r.push(ie(n,s,46-o*9,46-o*9,.2).map(([a,l])=>[a,260+o*8,l]));rn(i,r,b.n3,{op:.6,verts:[0,1,2,3],vop:.7}),e("SCOTIA PLAZA \xB7 275 M",n,275,s,{lift:.04})}{let[n,s]=ye(t,760,56);re(i,ie(n,s,50,50,.2),0,298,b.n4,{floor:4,floorOp:.12,mull:2.4,op:.7}),e("FIRST CANADIAN PLACE \xB7 298 M",n,298,s,{lift:.04})}{let[n,s]=ye(t,380,36),r=(o,a,l,c)=>[0,1,2].map(h=>[o+Math.cos(c+h*2.094)*l,a+Math.sin(c+h*2.094)*l]);re(i,r(n,s,34,.3),0,180,b.royal,{floor:4.5,floorOp:.2,mull:3,op:.55}),re(i,r(n+40,s+30,26,2.4),0,112,b.royal,{floor:4.5,floorOp:.2,mull:3,op:.55}),e("ROYAL BANK PLAZA",n,180,s,{lift:.06})}{let[n,s]=ye(t,640,-18);for(let[r,o]of[[0,240],[80,200]]){let a=ie(n,s+r,40,30,.1);re(i,a,0,o,b.n3,{floor:4,mull:2.6,op:.65,roof:!1}),rn(i,[a.map(([l,c])=>[l,o,c]),a.map(([l,c],h)=>[l,o+(h===0||h===3?14:0),c])],b.n4,{op:.7,verts:[0,1,2,3],vop:.7})}e("CIBC SQUARE",n,254,s,{lift:.05})}}function Gh(i,t,e,n){let s=[],r=[],o=[[],[],[]];for(let a of[-1,1])for(let l=t;l>e;){let c=140+j(n+l*.01)*160,h=a*(30+j(n+l)*30);for(let u=0;u<6;u++){let d=110+j(n+l*.3+u)*180,f=h,p=h+a*d,_=l,m=l-c,y=j(n+u*7+l)>.5;if(o[Math.floor(j(n+u*2.9+l*.17)*3)].push(f,.02,_,p,.02,_,p,.02,m,f,.02,_,p,.02,m,f,.02,m),r.push(f,.06,_,p,.06,_,p,.06,_,p,.06,m,p,.06,m,f,.06,m,f,.06,m,f,.06,_),y)for(let M=_-6;M>m;M-=9)s.push(f,.05,M,p,.05,M);else for(let M=9;M<d;M+=9)s.push(f+a*M,.05,_,f+a*M,.05,m);if(j(n+u*3.3+l*.7)>.8){let M=(f+p)/2,v=(_+m)/2,T=ie(M,v,14,24);re(i,T,0,7,b.n3,{floor:0,op:.6}),rn(i,[T.map(([L,D])=>[L,7,D]),ie(M,v,.6,24).map(([L,D])=>[L,12,D])],b.n2,{op:.5,verts:[0,1,2,3],vop:.6}),Gn(i,M+13,v,[[3.2,0],[3.2,16],[2.6,18.4],[.3,19.6]],b.n4,{op:.5,n:16,ringOps:[.6,.4,.5,0]})}if(h=p+a*8,Math.abs(h)>1100)break}l-=c+8}i.seg(s,.17),i.seg(r,.34),o.forEach((a,l)=>{a.length&&i.fill(B0(a),pe([.06,.12,.18][l]))})}function Bh(i,t,e,n,s,r=0){let o=t*.37+e*.11;if(r===0){let a=new qn(s,n*.86,8,1,!0);a.translate(t,n*.14+n*.43,e),i.fill(a,b.n2);let l=[t,0,e,t,n,e];for(let c=n*.16;c<n*.97;c+=.55+n*.035){let h=1-(c-n*.14)/(n*.86),u=s*h*(.85+j(o+c)*.3);for(let d=0;d<6;d++){let f=d*1.047+c;l.push(t,c,e,t+Math.cos(f)*u*1.02,c-u*.35,e+Math.sin(f)*u*1.02)}}i.seg(l,.3)}else{i.seg([t,0,e,t,n*.45,e,t,n*.45,e,t-s*.4,n*.7,e,t,n*.45,e,t+s*.35,n*.68,e+s*.2],.4);{let a=new Te(s*.07,s*.11,n*.66,7,1);a.translate(t,n*.33,e),i.fill(a,b.n2)}for(let a=0;a<5;a++){let l=a*1.3+o,c=a===0?0:s*.45,h=s*(a===0?.75:.5+j(o+a)*.2),u=new rr(h,1);u.scale(1,.85,1),u.translate(t+Math.cos(l)*c,n*(.68+(a===0?.06:j(o+a*3)*.14)),e+Math.sin(l)*c),i.fill(u,a%2?b.n3:b.n4)}}}var kh=[];function O_(i,t,e,n){let s=t-e,r=a=>t-a*s,o=(a,l)=>[r(a),r(l)];Gh(i,...o(.12,.36),n),Gh(i,...o(.66,.84),n+5);for(let a=0;a<70;a++){let l=j(n+a*2.3),c=r(l<.5?.14+l*.4:.66+(l-.5)*.34),h=j(n+a*5.1)>.5?1:-1,u=h*(40+j(n+a*7.7)*160),d=new Te(.8,.8,1.4,14);d.rotateZ(Math.PI/2),d.translate(u,.8,c),i.solid(d,b.n4,.55,40)}{let l=[];for(let c=r(.1);c>r(.4);c-=140){let h=[[-4,-4],[4,-4],[4,4],[-4,4]];for(let[u,d]of h)i.seg([85+u,0,c+d,85+u*.15,34,c+d*.15],.45);for(let u of[12,22])i.poly(h.map(([d,f])=>{let p=1-u/40;return[85+d*p,u,c+f*p]}),.3,!0);i.seg([74,26,c,96,26,c,77,31,c,93,31,c,85,34,c,85,38,c],.5);for(let[u,d]of[[-11,26],[11,26],[-8,31],[8,31]])for(let f=0;f<10;f++){let p=f/10,_=(f+1)/10;l.push(85+u,d-3*Math.sin(p*Math.PI),c-p*140,85+u,d-3*Math.sin(_*Math.PI),c-_*140)}}i.seg(l,.22)}for(let[a,l]of[[.12,.36],[.66,.84]]){for(let c=r(a)-120,h=0;c>r(l);c-=230+j(n+c*.03)*160,h++){let u=h%2?-1:1,d=u*(34+j(n+h)*30),f=u*(260+j(n+h*2.2)*300);for(let p=d;Math.abs(p)<Math.abs(f);p+=u*(9+j(n+p*.7)*8)){let _=9+j(n+p+c)*7;Bh(i,p,c+(j(p)-.5)*4,_,_*.34,j(n+p*1.3)>.85?0:1)}}for(let c=0;c<5;c++){let h=r(a+(c+.5)/5*(l-a)),u=(c%2?-1:1)*(200+j(n+c*4.4)*320);for(let d=0;d<26;d++){let f=11+j(n+c*50+d)*8;Bh(i,u+(j(n+d*3.1+c)-.5)*90,h+(j(n+d*5.3+c)-.5)*120,f,f*.36,j(n+d*7+c)>.8?0:1)}}}for(let[a,l,c]of[[.38,.47,150],[.85,.93,120]])for(let h=0;h<c;h++){let u=h%2?1:-1,d=u*(24+Math.pow(j(n+h*3.7),1.8)*230),f=r(a+j(n+h*1.9)*(l-a)),p=10+j(n+h)*9;Bh(i,d,f,p,p*(j(n+h*9.3)>.45?.36:.19),j(n+h*9.3)>.45?1:0)}{let a=r(.52),l=46,c=[],h=[],u=v=>a+Math.sin(v*.004)*60+Math.sin(v*.011)*18;for(let v=-1600;v<1600;v+=20){let T=u(v),L=u(v+20);h.push(v,.04,T-l/2,v+20,.04,L-l/2,v+20,.04,L+l/2,v,.04,T-l/2,v+20,.04,L+l/2,v,.04,T+l/2),c.push(v,.06,T-l/2,v+20,.06,L-l/2,v,.06,T+l/2,v+20,.06,L+l/2)}let d=new ee;d.setAttribute("position",new Kt(h,3)),i.fill(d,pe(.45)),i.seg(c,.6);let f=[];for(let v=0;v<120;v++){let T=-1200+j(n+v*4.4)*2400,L=u(T)+(j(n+v*8.8)-.5)*l*.8;f.push(T,.05,L,T+6+j(v)*10,.05,L)}i.seg(f,.3);let p=a+60,_=a-60,m=8.4,y=12,M=(p-_)/y;kh.push({z0:p,z1:_,dz:M,bays:y,H:m});for(let v of[-2.6,2.6]){i.seg([v,.3,p,v,.3,_,v,m,p-M,v,m,_+M],.85);let T=[];for(let L=0;L<y;L++){let D=p-L*M,w=D-M,R=I=>I===0||I===y?.3:m;T.push(v,.3,D,v,R(L),D),T.push(v,L<y/2?.3:R(L),D,v,L<y/2?R(L+1):.3,w)}i.seg(T,.6),i.box(.3,.9,p-_,v,-.15,a,b.n4,.7)}for(let v=1;v<y;v++)i.seg([-2.6,m,p-v*M,2.6,m,p-v*M],.4);for(let v of[a+18,a-18])i.box(3,7,4,0,-3.6,v,b.n3,.6)}{let a=r(.58),l=r(.64);for(let h=0;h<60;h++){let u=j(n+h*6.6)>.35?-1:1,d=u*(30+j(n+h*2.2)*260),f=a+(l-a)*j(n+h*4.4),p=8+j(h)*6,_=4.5+j(h*3)*3.5,m=Math.round(j(h*5))*Math.PI/2,y=ie(d,f,p,p*.75,m);re(i,y,0,_,b.n3,{floor:0,op:.55}),rn(i,[y.map(([M,v])=>[M,_,v]),y.map(([M,v])=>[d+(M-d)*.12,_+p*.32,f+(v-f)*.12])],b.n2,{op:.4,verts:[0,1,2,3],vop:.5})}let c=(a+l)/2;i.seg([-24,.06,a,-24,.06,l,-36,.06,a,-36,.06,l],.4);{let u=c+20;re(i,ie(-70,u,14,26),0,11,b.n4,{floor:0,op:.7}),rn(i,[ie(-70,u,14,26).map(([d,f])=>[d,11,f]),ie(-70,u,.6,26).map(([d,f])=>[d,18,f])],b.n3,{op:.6,verts:[0,1,2,3],vop:.6}),re(i,ie(-70,u-16,7,7),0,20,b.n4,{floor:0,op:.7}),rn(i,[ie(-70,u-16,7,7).map(([d,f])=>[d,20,f]),ie(-70,u-16,.3,.3).map(([d,f])=>[d,36,f])],b.n3,{op:.7,verts:[0,1,2,3],vop:.8})}{let u=c-30;for(let d=0;d<4;d++)Gn(i,26,u-d*9,[[4.2,0],[4.2,30],[3.6,32]],b.n4,{op:.55,n:18,ringOps:[.6,.5,.5]});re(i,ie(36,u-13,8,40),0,40,b.n3,{floor:0,op:.7})}{let u=c-60;for(let d=0;d<4;d++){let f=d/4*Math.PI*2+.6;i.seg([-150+Math.cos(f)*5,0,u+Math.sin(f)*5,-150+Math.cos(f)*3,24,u+Math.sin(f)*3],.5)}Gn(i,-150,u,[[3,24],[7,26],[7,31],[.4,34]],b.n4,{op:.6,n:24})}}for(let a=0;a<9;a++){let l=-330-j(n+a*3.1)*260,c=r(.64+a*.024),h=70+j(n+a)*14,u=j(n+a*7.7)*2.1;Gn(i,l,c,[[2.2,0],[1.2,h]],b.n3,{op:.5,n:10,ringOps:[.5,.5]}),i.box(3.2,3,9,l,h+1.2,c+1.5,b.n4,.7);let d=[];for(let f=0;f<3;f++){let p=u+f*2.094;d.push(l+.2,h+1.2,c-3.2,l+.2+0,h+1.2+Math.sin(p)*40,c-3.2+Math.cos(p)*40)}i.seg(d,.8),i.solid(new sn(1.1,10,8).translate(l,h+1.2,c-3.4),b.n4,.6)}{let a=r(.495),l=22,c=8.5,h=900;i.box(h,1.2,l,0,c,a,b.n3,.85),i.box(h,1.1,.4,0,c+1.15,a+l/2-.2,b.n4,.7),i.box(h,1.1,.4,0,c+1.15,a-l/2+.2,b.n4,.7);for(let d of[-8,8,-60,60,-120,120,-190,190])for(let f of[-6,6])i.box(1.4,c,1.4,d,c/2,a+f,b.n4,.75);let u=[];for(let d=-h/2;d<h/2;d+=9)for(let f of[-3.5,0,3.5])u.push(d,c+.62,a+f,d+4,c+.62,a+f);i.seg(u,.35);for(let d=0;d<26;d++){let f=-h/2+20+j(n+d*9.1)*(h-40),p=[-7,-3.5,3.5,7][d%4],_=d%5===0,m=_?14:4.4;i.box(m,_?3.6:.75,_?2.5:1.8,f,c+.6+(_?1.8:.38),a+p,b.n4,.75),_||i.box(2.2,.5,1.5,f-.2,c+1.25,a+p,b.n3,.6)}i.seg([-40,c+.6,a-11,-40,c+7,a-11,-40,c+7,a-11,-40,c+7,a+11,-40,c+.6,a+11,-40,c+7,a+11],.7),i.box(.3,2.4,9,-40,c+5.6,a+4,b.royal,.8)}for(let[a,l]of[[.12,.36],[.66,.84]])for(let c of[-1,1]){let h=[],u=[],d=c*15,f=r(a),p=r(l);for(let _=f;_>p;_-=6)h.push(d,0,_,d,1.3,_);u.push(d,1.15,f,d,1.15,p,d,.65,f,d,.65,p),i.seg(h,.45),i.seg(u,.4)}{let l=r(.75),c=[];for(let d=0;d<=48;d++){let f=d/48*Math.PI*2,p=1+.18*Math.sin(f*3+1)+.1*Math.sin(f*7);c.push([420+Math.cos(f)*260*p,.04,l+Math.sin(f)*120*p])}let h=[];for(let d=0;d<48;d++)h.push(420,.03,l,...c[d],...c[d+1]);let u=new ee;u.setAttribute("position",new Kt(h,3)),i.fill(u,pe(.45)),i.poly(c,.55),i.box(3,.4,30,220,.3,l,b.n4,.6)}}function U_(i,t,e,n){let s=t-140,r=e+130;for(let o of[-1,1])for(let a=s;a>r;){let l=22+j(n+a*.13+o)*34,c=16+j(n+a*.7)*16,h=3.4*Math.floor(6+j(n+a*.31+o*3)*7),u=o*((o<0?128:52)+c/2+j(n+a*.53)*(o<0?40:14)),d=a-l/2;re(i,ie(u,d,c,l),0,h,j(n+a)>.5?b.n3:b.n2,{floor:3.4,floorOp:.16,mull:2.6,mullOp:.12,op:.7}),i.box(c+.6,.8,l+.6,u,h+.4,d,b.n4,.5),a-=l+4+j(n+a*.9)*10}for(let o=t-450;o>e+450;){let a=18+j(n+o*.41)*40,l=12+j(n+o*.23)*14,c=4.5+j(n+o*.67)*5;if(j(n+o*.19)>.35){let h=-(34+l/2+j(n+o*.83)*20),u=o-a/2;re(i,ie(h,u,l,a),0,c,b.n2,{floor:0,mull:6,mullOp:.1,op:.6}),i.seg([h-l/2,c,u,h+l/2,c+1.6,u,h+l/2,c+1.6,u,h+l/2,c,u],.35)}o-=a+14+j(n+o*.37)*40}{let o=[];for(let a=t-450;a>e+450;a-=6)o.push(-14,1.6,a,-14,1.6,a-6,-14,0,a,-14,1.6,a);i.seg(o,.25)}for(let o=0;o<90;o++){let a=o%3===0?1:-1,l=s-j(n+o*4.1)*(s-r),c=a*(120+Math.pow(j(n+o*2.7),.8)*560),h=3.1*Math.floor(40+j(n+o*6.3)*26),u=22+j(n+o*1.7)*10,d=u*(.8+j(o)*.4),f=(j(n+o*8.3)-.5)*.3;re(i,ie(c,l,u*2.2,d*2,f),0,15,b.n4,{floor:5,floorOp:.2,mull:4,mullOp:.14,op:.65});let p=o%4,_=p===1?Jn(c,l,u,d,5,f):ie(c,l,u,d,f);if(re(i,_,15,h,[b.n3,b.n2,b.n4][o%3],{floor:3.1,floorOp:.11,mull:p===2?1.6:3.2,mullOp:.09,op:.62}),p===3){let m=ie(c,l,u*.7,d*.7,f);re(i,m,h,h+14,b.n2,{floor:0,op:.55})}}{let a=(t+e)/2-900,l=d=>{let f=new Te(2.2,9,330,3,1,!1,d);return f.translate(-1350,165,a),f},c=new Te(4.2,7.5,440,12,1);c.translate(-1350,220,a),i.solid(c,b.n3,.75,40);for(let d=0;d<3;d++){let f=new Te(1.5,6,300,6,1);f.translate(-1350+Math.cos(d*2.094)*9,150,a+Math.sin(d*2.094)*9),i.solid(f,b.n3,.7,40)}let h=(d,f,p,_)=>{let m=new Te(d,f,p,24,1);m.translate(-1350,_,a),i.solid(m,b.n4,.8,30)};h(18,13,6,336),h(21,18,8,343),h(17,21,6,350),h(12,17,5,355.5),h(7,9,6,447);let u=new Te(.8,3.2,110,8,1);u.translate(-1350,498,a),i.solid(u,b.n4,.75,40)}{let c=t+400,h=e-400,u=c-h,d=(c+h)/2;i.box(26,1.4,u,-95,10.5,d,b.n3,.85);for(let _ of[-26/2+.25,26/2-.25])i.box(.5,1.1,u,-95+_,10.5+1.25,d,b.n4,.7);for(let _=c;_>h;_-=32){for(let m of[-7,7])i.box(1.8,10.5-.7,1.8,-95+m,(10.5-.7)/2,_,b.n4,.7);i.box(22,1.2,2.2,-95,10.5-1.1,_,b.n4,.6)}let f=[];for(let _=c;_>h;_-=9)for(let m of[-8.4,-4.2,4.2,8.4])f.push(-95+m,10.5+.72,_,-95+m,10.5+.72,_-4);i.seg(f,.3),i.seg([-95-.3,10.5+.72,c,-95-.3,10.5+.72,h,-95+.3,10.5+.72,c,-95+.3,10.5+.72,h],.6);let p=[];for(let _=c;_>h;_-=40)p.push(-95,10.5+.7,_,-95,10.5+12,_,-98,10.5+12,_,-92,10.5+12,_);i.seg(p,.45);for(let _=0;_<140;_++){let m=c-j(n+_*3.9)*u,y=[-10.5,-6.3,-2.1,2.1,6.3,10.5][_%6],M=_%7===0,v=M?15:4.5;i.box(1.9,M?3.6:1.4,v,-95+y,10.5+.7+(M?1.8:.7),m,M?b.n2:b.n4,.55)}}{let a=t+1600,l=e-2200,c=[-1700,.03,a,-7e3,.03,a,-7e3,.03,l,-1700,.03,a,-7e3,.03,l,-1700,.03,l],h=new ee;h.setAttribute("position",new Kt(c,3)),i.fill(h,pe(.34));let u=[],d=-1700,f=a;for(let m=a;m>l;m-=60){let y=-1700+Math.sin(m*.004)*40+Math.sin(m*.017)*12;u.push(d,.05,f,y,.05,m),d=y,f=m}i.seg(u,.7);let p=[];for(let m=0;m<700;m++){let y=Math.pow(j(n+m*1.3),1.4),M=-1740-y*4200,v=a-j(n+m*7.7)*(a-l),T=8+y*70;p.push(M,.05,v,M,.05,v-T)}i.seg(p,.14);let _=[];for(let m=t-200;m>t-1500;m-=30)_.push(-1960,.6,m,-1960,.6,m-30);i.seg(_,.6);for(let m=0;m<6;m++)i.box(60,1.2,4,-1730,.6,t-300-m*40,b.n4,.6);for(let m=0;m<16;m++){let y=-2e3-j(n+m*5.5)*1600,M=t-j(n+m*9.2)*(t-e+600),v=10+j(m)*6;i.seg([y,.3,M,y,v,M],.6),i.poly([[y,v,M],[y,1.4,M],[y,1.4,M+v*.5]],.6,!0),i.box(1.6,.6,v*.55,y,.4,M+v*.2,b.n4,.6)}}}function O0(i,t,e){let r=[];for(let u=0;u<=24;u++){let d=u/24*Math.PI;r.push([Math.cos(d)*4.6,2.2+Math.sin(d)*4.6,t])}let o=new Xe;o.moveTo(-60,0),o.lineTo(-4.6,0),r.forEach(([u,d])=>o.lineTo(u,d)),o.lineTo(4.6,0),o.lineTo(60,0),o.lineTo(60,30),o.lineTo(-60,30),o.lineTo(-60,0);let a=new Xe;a.moveTo(-60,0),a.lineTo(-4.6,0),a.lineTo(-4.6,2.2);for(let u=24;u>=0;u--){let d=u/24*Math.PI;a.lineTo(Math.cos(d)*4.6,2.2+Math.sin(d)*4.6)}a.lineTo(4.6,0),a.lineTo(60,0),a.lineTo(60,26),a.lineTo(-60,26),a.lineTo(-60,0);let l=new oi(a,20);l.translate(0,0,t),i.fill(l,b.n3),i.poly([[-4.6,0,t],[-4.6,2.2,t],...r.slice().reverse(),[4.6,2.2,t],[4.6,0,t]].map(u=>[u[0],u[1],t+e*.05]),.9);for(let u=0;u<=12;u++){let d=u/12*Math.PI;i.seg([Math.cos(d)*4.6,2.2+Math.sin(d)*4.6,t+e*.05,Math.cos(d)*(4.6+1.1),2.2+Math.sin(d)*(4.6+1.1),t+e*.05],.5)}i.box(15,1.2,1.4,0,2.2+4.6+2,t+e*.4,b.n4,.8);let c=new Te(4.6,4.6,40,24,1,!0,-Math.PI/2,Math.PI);c.rotateX(Math.PI/2),c.rotateZ(Math.PI/2),c.rotateZ(Math.PI),c.translate(0,2.2,t-e*20),i.fill(c,b.black);let h=new Qt(2*4.6,2*4.6+2.2);h.translate(0,(2*4.6+2.2)/2-.5,t-e*40),i.fill(h,b.black),To(i,0,t-e*90,110,34,t*.01,{rings:9,color:b.n2,op:.3})}function U0(i,t,e,n,s){let r=(d,f)=>{let p=1.69*f,_=1.85*(.4+.6*f),m=1+_,y=[];for(let M=0;M<14;M++){let v=M/14*Math.PI*2,T=Math.cos(v),L=Math.sin(v);y.push([t+p*Math.sign(T)*Math.pow(Math.abs(T),.5),Math.max(1.05,m+_*Math.sign(L)*Math.pow(Math.abs(L),.5)),d])}return y},o=[],a=[];for(let d=0;d<=8;d++){let f=d/8;o.push(e+s*15*f),a.push(.08+.92*Math.sin(f*Math.PI/2))}o.push(e+s*(n-15)),a.push(1);for(let d=1;d<=8;d++){let f=1-d/8;o.push(e+s*(n-15*f)),a.push(.08+.92*Math.sin(f*Math.PI/2))}let c=o.map((d,f)=>r(d,a[f]));rn(i,c,b.n4,{op:0,ringOps:c.map((d,f)=>f===0||f===c.length-1?.6:f%4===0?.25:0),verts:[0,3,7,11],vop:.6});let h=e+s*15,u=e+s*(n-15);for(let d of[-1,1]){i.seg([t+d*1.7,2.75,h,t+d*1.7,2.75,u,t+d*1.7,2.25,h,t+d*1.7,2.25,u],.5),i.box(.04,.16,Math.abs(u-h),t+d*1.71,1.75,(h+u)/2,b.royal,0);for(let f=0;f<n-2*15;f+=26){let p=h+s*f;i.seg([t+d*1.71,1.2,p,t+d*1.71,3.3,p],.45)}}}function mr(i,t,e,[n,s],[r,o],a){for(let l=0;l<e;l++){let[c,h]=ye(t,n+j(a+l*1.7)*(s-n),r+j(a+l*4.9)*(o-r)),u=7+j(a+l)*6,d=2.6+j(a+l*3)*1.6;Gn(i,c,h,[[.2,0],[.2,u*.35],[d,u*.45],[d*.9,u*.75],[.2,u]],b.n3,{op:.22,n:10,ringOps:[0,0,.5,.25,0]})}}function F0(i,t,e,n,s,r=null,o=!0){let a=t*(1.85+s/2),l=t*1.85,c=t*(1.85+s);if(!r)i.box(s,1.15,n,a,.575,e,b.n3,.75);else{let v=new Xe([[l,e-n/2],[c,e-n/2],[c,e+n/2],[l,e+n/2]].map(([L,D])=>new It(L,-D)));v.holes.push(new vi([[r.x0,r.z0],[r.x0,r.z1],[r.x1,r.z1],[r.x1,r.z0]].map(([L,D])=>new It(L,-D))));let T=new Rn(v,{depth:1.15,bevelEnabled:!1});T.rotateX(-Math.PI/2),i.solid(T,b.n3,.75,30)}let h=[];for(let v=e-n/2;v<=e+n/2;v+=2.4)r&&v>r.z0-.01&&v<r.z1+.01?h.push(l,1.152,v,Math.min(l,c)===l?r.x0:r.x1,1.152,v,r.x1,1.152,v,c,1.152,v):h.push(l,1.152,v,c,1.152,v);if(i.seg(h,.12),i.box(.32,.02,n,t*2.35,1.165,e,b.royal,0),i.seg([t*2.19,1.18,e-n/2,t*2.19,1.18,e+n/2,t*2.51,1.18,e-n/2,t*2.51,1.18,e+n/2],.7),!o)return;let u=a,d=s/2+.5,f=5,p=5.9,_=e-n/2+6,m=e+n/2-6,y=m-_,M=(_+m)/2;for(let v=_+6;v<=m-5.9;v+=12){i.box(.34,f-1.15,.34,u,(f+1.15)/2,v,b.n4,.75),i.box(.6,.16,.6,u,1.23,v,b.n3,.6);for(let T of[-1,1])i.seg([u,f-1.1,v,u+T*d*.6,f+(p-f)*.6-.05,v,u,f-1.1,v,u+T*.18,f-.1,v],.6)}i.box(.6,.4,y,u,f-.1,M,b.n3,.8);for(let v of[-1,1]){let T=u+v*d,L=new ee;L.setAttribute("position",new Kt([u,f+.1,_,T,p,_,T,p,m,u,f+.1,_,T,p,m,u,f+.1,m],3)),i.fill(L,b.n2),i.seg([T,p,_,T,p,m,T,p-.35,_,T,p-.35,m],.85),i.box(.1,.35,y,T,p-.17,M,b.n4,.6);let D=[];for(let I=_;I<=m;I+=3)D.push(u,f+.1,I,T,p,I);i.seg(D,.22);let w=u+v*d*.55,R=new He(.16,.04,y-4);R.translate(w,f+(p-f)*.55-.03,M),i.fill(R,b.r2)}}var H0=[[-26,6],[-23.2,7],[0,7],[2.8,8],[26,8],[28.8,9]],Xl=null;function F_(){return Xl||(Xl=we(1024,512,(i,t,e)=>{i.clearRect(0,0,t,e),[6,7,8,9].forEach((o,a)=>{let l=a*256;i.fillStyle=ot(b.royal),i.beginPath(),i.roundRect(l+24,24,208,208,28),i.fill(),i.strokeStyle=ot(b.white,.9),i.lineWidth=6,i.beginPath(),i.roundRect(l+40,40,176,176,18),i.stroke(),i.fillStyle=ot(b.white),i.font=`600 120px ${De}`,i.textAlign="center",i.textBaseline="middle",i.fillText(String(o),l+128,122),i.font=`500 26px ${ue}`,i.fillText("CAR",l+128,196)}),i.fillStyle=ot(b.white),i.beginPath(),i.arc(128,384,118,0,Math.PI*2),i.fill(),i.strokeStyle=ot(b.black),i.lineWidth=8,i.beginPath(),i.arc(128,384,110,0,Math.PI*2),i.stroke();for(let o=0;o<60;o++){let a=o/60*Math.PI*2,l=o%5?98:84;i.lineWidth=o%5?3:8,i.beginPath(),i.moveTo(128+Math.sin(a)*l,384-Math.cos(a)*l),i.lineTo(128+Math.sin(a)*104,384-Math.cos(a)*104),i.stroke()}let n=(o,a,l,c)=>{i.strokeStyle=c,i.lineWidth=l,i.lineCap="round",i.beginPath(),i.moveTo(128-Math.sin(o)*14,384+Math.cos(o)*14),i.lineTo(128+Math.sin(o)*a,384-Math.cos(o)*a),i.stroke()};n((10+9/60)/12*Math.PI*2,58,10,ot(b.black)),n(9/60*Math.PI*2,88,7,ot(b.black)),n(32/60*Math.PI*2,92,3,ot(b.royal));let s=256,r=256;i.fillStyle=ot(b.black),i.fillRect(s,r,768,256),i.strokeStyle=ot(b.white,.6),i.lineWidth=4,i.strokeRect(s+8,r+8,752,240),i.fillStyle=ot(b.royal),i.fillRect(s+8,r+8,752,58),i.fillStyle=ot(b.white),i.textBaseline="middle",i.textAlign="left",i.font=`600 34px ${De}`,i.fillText("Bullet Train",s+30,r+38),i.textAlign="right",i.font=`500 26px ${ue}`,i.fillText("TRACK 7",s+740,r+38),i.textAlign="left",i.font=`500 30px ${ue}`,i.fillStyle=ot(b.white,.75),i.fillText("CARS",s+30,r+116),i.fillStyle=ot(b.white),i.font=`600 64px ${De}`,i.fillText("6  \xB7  7  \xB7  8  \xB7  9",s+150,r+118),i.font=`500 26px ${ue}`,i.fillStyle=ot(b.white,.75),i.fillText("ALL SEATS RESERVED  \xB7  STAND BEHIND THE GATES",s+30,r+196)}),Xl)}function B_(i){let t=[],e=[];for(let[s,r,o,a,l,c,h,u,d,f]of i){let p;f==="up"?p=[[s+a/2,r,o+l/2],[s+a/2,r,o-l/2],[s-a/2,r,o-l/2],[s-a/2,r,o+l/2]]:f==="+x"?p=[[s,r-l/2,o+a/2],[s,r-l/2,o-a/2],[s,r+l/2,o-a/2],[s,r+l/2,o+a/2]]:p=[[s,r-l/2,o-a/2],[s,r-l/2,o+a/2],[s,r+l/2,o+a/2],[s,r+l/2,o-a/2]];let _=[[c,h],[u,h],[u,d],[c,d]];for(let m of[0,1,2,0,2,3])t.push(...p[m]),e.push(..._[m])}let n=new ee;return n.setAttribute("position",new Kt(t,3)),n.setAttribute("uv",new Kt(e,2)),n.computeBoundingSphere(),new Wt(n,new se({map:F_(),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function Vh(i,t,e,n){let s=t-n*.1;i.box(.5,.06,2.4,s,1.6,e,b.n4,.75),i.box(.06,.45,2.4,s-n*.25,1.9,e,b.n4,.7);for(let r of[-1,1])i.box(.42,.45,.06,s,1.37,e+r*1,b.n3,.7)}function ql(i,t,e,n){i.box(.75,1.85,1,t,1.15+.925,e,b.n3,.8);let s=t+n*.376;i.seg([s,1.5,e-.42,s,2.85,e-.42,s,2.85,e-.42,s,2.85,e+.2,s,2.85,e+.2,s,1.5,e+.2,s,1.5,e+.2,s,1.5,e-.42],.8);let r=[];for(let o=1.75;o<2.8;o+=.27)r.push(s,o,e-.42,s,o,e+.2);i.seg(r,.35),i.box(.02,.18,.18,s,2.2,e+.32,b.royal,.6),i.box(.02,.12,.5,s,1.3,e-.1,b.black,.6)}function zh(i,t,e,n){let s=t*2.05,r=1.15,o=1.15+1.25,a=e-56,l=e+58,c=.82,h=H0.map(([M])=>e+M),u=[],d=a;for(let M of h)u.push([d,M-c-.32]),d=M+c+.32;u.push([d,l]);for(let[M,v]of u){if(v-M<.2)continue;i.box(.08,.14,v-M,s,r+.07,(M+v)/2,b.n4,.6),i.box(.12,.05,v-M,s,o,(M+v)/2,b.royal,.85);let T=[];for(let L=M;L<=v+.01;L+=1.6)T.push(s,r+.14,L,s,o,L);i.seg(T,.55),i.seg([s,r+.7,M,s,r+.7,v],.14)}for(let M of h)for(let v of[-1,1]){let T=M+v*(c+.16);i.box(.3,1.3,.32,s+t*.05,r+.65,T,b.n4,.85),i.box(.02,.06,.12,s-t*.1,o-.12,T,b.white,0)}let f=()=>new ne,p=f(),_=f();for(let M of h)for(let[v,T]of[[p,-1],[_,1]]){let L=M+T*c,D=M;v.seg([s,r+.15,L,s,o-.08,L,s,o-.08,L,s,o-.08,D,s,o-.08,D,s,r+.15,D,s,r+.15,D,s,r+.15,L],.75),v.seg([s,r+.6,L+T*-.1,s,r+1,L+T*-.35],.3)}if(!n){for(let M of[p,_])for(let[v,T]of M.lines)T.forEach(L=>i.seg(Array.from(L),v));return null}let m=p.build(),y=_.build();return{groups:[m,y],set(M){let v=c*M;m.position.z=-v,y.position.z=v}}}function z_(i,t,e,n,s){zh(i,-1,n,!1);let r=e===0?zh(i,1,n,!0):(zh(i,1,n,!1),null);for(let[a,l]of H0){let c=(l-6)*.25,h=[c,.5,c+.25,1];t.push([2.95,1.162,n+a,.9,.9,...h,"up"]),t.push([-2.95,1.162,n+a,.9,.9,...h,"up"])}for(let a of[-1,1]){for(let c of[n+18,n-21])if(t.push([a*4.31,4.65,c,2.4,.8,.25,0,1,.5,a<0?"+x":"-x"]),i.box(.08,.86,2.48,a*4.36,4.65,c,b.black,.8),e)i.seg([a*4.36,5.08,c-.9,a*4.36,5.12,c-.9,a*4.36,5.08,c+.9,a*4.36,5.12,c+.9],.6);else for(let h of[-.9,.9])i.box(.08,3.07,.08,a*4.36,2.69,c+h,b.n4,.75);let l=n-12.5;t.push([a*4.31,4.5,l,.62,.62,0,0,.25,.5,a<0?"+x":"-x"]),e?i.box(.05,.33,.05,a*4.36,4.97,l,b.n4,.75):i.box(.08,3.04,.08,a*4.36,2.67,l,b.n4,.75)}let o=-1;for(let a of[6.5,-11,26,-32])Vh(i,o*6.7,s+a,1);if(ql(i,o*8.5,s+15,1),ql(i,o*8.5,s+16.1,1),e===0){for(let h of[22,38,-14,-30])Vh(i,9.6,h,-1);ql(i,11.3,-8,-1),ql(i,11.3,-9.1,-1);let a=s+44,l=-6.6;i.box(3.6,2.7,9,l,1.15+1.35,a,b.n2,.8);let c=[];for(let h=a-4.5;h<=a+4.5;h+=1.5)c.push(l+1.81,1.2,h,l+1.81,3.8,h);i.seg(c,.55),i.box(3.8,.12,9.2,l,3.9,a,b.n4,.8)}else{let a=s+38,l=-5.4;i.box(2.8,2.6,8,l,1.15+1.3,a,b.n2,.8);let c=[];for(let h=a-4;h<=a+4;h+=1.6)c.push(l+1.41,1.2,h,l+1.41,3.75,h);i.seg(c,.55),i.box(3,.12,8.2,l,3.8,a,b.n4,.8)}return r}function G0(i){let t=new xn;t.background=new he(b.bg),t.fog=new si(b.bg,320,3400),Wh(i),kh.length=0;let e=i.length,n=$n(e-1)-1600,s=1200,r=i.map((A,g)=>$n(g)),o=(A,g)=>r.some(x=>Math.abs(A-x)<g),a=i.findIndex(A=>A.id==="work"),l=A=>a>0&&A<r[a-1]+1600&&A>r[a]-2400,c=we(8,512,(A,g,x)=>{let S=A.createLinearGradient(0,0,0,x);S.addColorStop(0,ot(b.bg)),S.addColorStop(.34,ot(b.bg)),S.addColorStop(.47,ot(b.n3)),S.addColorStop(.5,ot(b.n4)),S.addColorStop(.52,ot(b.bg)),S.addColorStop(1,ot(b.bg)),A.fillStyle=S,A.fillRect(0,0,g,x)}),h=new Wt(new sn(5e3,32,32),new se({map:c,side:Qe,fog:!1,depthWrite:!1}));h.renderOrder=-10,t.add(h);let u=new oe,d=new Wt(new Qt(9e3,9e3),new se({color:b.navy,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}));d.rotation.x=-Math.PI/2,d.position.y=-.03,u.add(d);let f=v0(),p=new Xe([[-4500,-4500],[4500,-4500],[4500,4500],[-4500,4500]].map(([A,g])=>new It(A,g)));p.holes.push(new vi([[f.x0,-f.z0],[f.x0,-f.z1],[f.x1,-f.z1],[f.x1,-f.z0]].map(([A,g])=>new It(A,g))));let _=new Wt(new oi(p),d.material);_.rotation.x=-Math.PI/2,_.position.y=-.03,_.visible=!1,u.add(_);let m=!1;{let A=new ne,g=4e3,x=[],S=[];for(let C=-g;C<=g;C+=25)(C%100===0?S:x).push(C,0,-g,C,0,g,-g,0,C,g,0,C);A.seg(x,.07),A.seg(S,.16),u.add(A.build())}t.add(u);let y=new ne,M=s-n,v=(s+n)/2;y.box(3.6,.3,M,0,.15,v,b.n2,0),y.seg([-1.8,.3,s,-1.8,.3,n,1.8,.3,s,1.8,.3,n],.4),y.seg([-.72,.42,s,-.72,.42,n,.72,.42,s,.72,.42,n],.9);let T=[];for(let A=s;A>n;A-=.65)T.push(-1.25,.31,A,1.25,.31,A);y.seg(T,.22);let L=[];for(let A=s;A>n;A-=4)o(A,125)||L.push(-6.2,0,A,-6.2,1.3,A,6.2,0,A,6.2,1.3,A);y.seg(L,.25);for(let A of[-6.2,6.2])for(let g of[.6,1.3])y.seg([A,g,s,A,g,n],.22);for(let A=0;A<70;A++){let g=260+j(A*3.3)*420,x=j(A*2.3)>.4?-1:1,S=s-j(A*5.1)*M,C=x*(g*1.4+80+j(A*7.7)*1500);o(S,900)&&Math.abs(C)<1500||l(S)&&C<0||To(y,C,S,g*1.5,12+j(A*9.1)*34,A*1.37,{rings:4+Math.floor(j(A)*3)})}for(let A=0;A<46;A++){let g=j(A*3.3)>.45?-1:1,x=s-j(A*7.9)*M,S=g*(70+j(A*5.1)*380);if(o(x,520)||l(x)||j(A*1.9)>.55)continue;let C=4+Math.floor(j(A*2.2)*9);for(let P=0;P<C;P++){let O=S+(j(A*9+P)-.5)*90,U=x+(j(A*11+P*3)-.5)*140;if(Math.abs(O)<14)continue;let H=9+j(P*4.7+A)*7,F=5+j(P*3.1+A)*5,G=j(P+A)*3,k=ie(O,U,H,H*.75,G);re(y,k,0,F,b.n3,{floor:0,op:.55}),rn(y,[k.map(([X,J])=>[X,F,J]),k.map(([X,J])=>[O+(X-O)*.15,F+H*.3,U+(J-U)*.15])],b.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}for(let A=1;A<e;A++){let g=$n(A-1),x=$n(A),S=i[A].id;S==="school"?O_(y,g-380,x+420,A*13.7):S==="work"?U_(y,g,x,A*13.7):S==="contact"?(O0(y,g-Es.out,-1),O0(y,x+Es.back,1)):g-x>2400&&Gh(y,g-600,x+600,A*13.7)}{let A=[],g=[],x=[["m",0]],S=O=>({z:O,type:"portal",xl:-Pe.MAST,xr:Pe.MAST,tracks:x});r.forEach((O,U)=>{if(U===0)for(let G=104;G>=-124;G-=17.8)g.push({z:G,type:"hang",top:7.6,tracks:[["m",0],["s5",-11.8],["s6",-27.4],["s8",13.9],["s9",29.5]],shed:!0});else for(let G=0;G<=16;G+=2)g.push({z:O-113+12*G,type:"beam",xl:-(1.85+3.6),xr:1.85+3,post0:5.15,top:7.8,tracks:x});let H=U===0?-109.6:O-113,F=U===0?101:O+91;g.push(S(H-18)),U>0&&g.push(S(F+17))});for(let O of kh){for(let U=1;U<O.bays;U+=3)g.push({z:O.z0-U*O.dz,type:"hang",top:O.H,tracks:x});g.push(S(O.z0+9),S(O.z1-9))}let C=[];for(let O=1;O<e;O++)if(i[O].id==="contact"){let U=$n(O-1)-Es.out,H=$n(O)+Es.back;C.push([U,H]),g.push(S(U+14),S(H-14),{z:U-10,type:"tunnel",tracks:x},{z:H+10,type:"tunnel",tracks:x})}let P=O=>C.some(([U,H])=>O<U&&O>H);g.push(S(s-10),S(n+10)),g.sort((O,U)=>U.z-O.z);for(let O=0;O<g.length&&(A.push(g[O]),O!==g.length-1);O++){let U=g[O].z,H=g[O+1].z;if(!(U-H<30||g[O].type==="beam"&&g[O+1].type==="beam"||g[O].shed&&g[O+1].shed))for(let G of Wl(U-0,H,50))A.push(P(G)?{z:G,type:"tunnel",tracks:x}:S(G))}for(let O of g)if(O.shed){let G=[];for(let k of[-.25,.25]){G.push(-32.5,7.6,O.z+k,34.5,7.6,O.z+k,-32.5,8.4,O.z+k,34.5,8.4,O.z+k);for(let X=0;X<96;X++)G.push(D0(-32.5,34.5,X/96),X%2?8.4:7.6,O.z+k,D0(-32.5,34.5,(X+1)/96),X%2?7.6:8.4,O.z+k)}y.seg(G,.4),y.box(34.5- -32.5,.06,.55,(-32.5+34.5)/2,7.62,O.z,b.n4,0)}pr(y,A)}y.seg([-140,.05,s,-140,.05,n,-156,.05,s,-156,.05,n],.35);{let A=[];for(let g=s;g>n;g-=24)A.push(-148,.05,g,-148,.05,g-10);y.seg(A,.2)}for(let A=0;A<160;A++){let g=s-j(A*2.9+.3)*M;o(g,160)||z0(y,j(A*1.3)>.5?-144:-152,g,0,j(A*7.1)>.5?b.n4:b.n3)}t.add(y.build());let D=[],w=null;i.forEach((A,g)=>{let x=$n(g),S=new oe,C=new ne,P=g>0?i[g-1].name:"",O=g<e-1?i[g+1].name:"",U=x+C_;F0(C,-1,x-10,230,7.2,null,g!==0),F0(C,1,x-10,230,g===0?10:6,g===0?f:null,g!==0);let H=new se({map:I_(A.name,g===0?"Start of the line":A.kick.indexOf(A.when)>=0?A.kick:A.when+" \xB7 "+A.kick,P,O)});H.color.setScalar(.92);for(let q of[U+7.5,U-42,U+36,U-80,U+74]){let W=new Wt(new Qt(2.1,.79),H);W.rotation.y=Math.PI/2,W.position.set(-4.27,3.2,q),S.add(W),C.box(.06,.87,2.18,-4.31,3.2,q,b.n4,.8);for(let nt of[-.9,.9])C.box(.08,3.2-.44-1.15,.08,-4.31,(3.2-.44+1.15)/2,q+nt,b.n4,.8),C.box(.24,.04,.24,-4.31,1.17,q+nt,b.n3,.6)}for(let q of[U-1.95,U+36,U-42]){let tt=new Wt(new Qt(3.3,1.24),H);tt.rotation.y=-Math.PI/2,tt.position.set(4.27,3.15,q),S.add(tt),C.box(.06,1.34,3.42,4.31,3.15,q,b.n4,.8);for(let W of[-1.5,1.5])C.box(.08,2.48-1.15,.08,4.31,(2.48+1.15)/2,q+W,b.n4,.8),C.box(.24,.04,.24,4.31,1.17,q+W,b.n3,.6)}let F=new se({map:L_(A.name,g===0?"Bullet Train \xB7 Track 7":"Stop "+g+" \xB7 "+A.when)});if(g!==0)for(let q of[U-22,U+58]){let tt=new Wt(new Qt(9,1.12),F);tt.rotation.y=Math.PI/2,tt.position.set(-1.5,4.75,q),S.add(tt);let W=new Wt(new Qt(9,1.12),F);W.rotation.y=-Math.PI/2,W.position.set(1.5,4.75,q+14),S.add(W);for(let[nt,bt]of[[-1.53,q],[1.53,q+14]]){C.box(.05,1.2,9.1,nt,4.75,bt,b.black,.7);for(let ft of[-3.5,3.5])C.box(.05,.54,.05,nt,5.58,bt+ft,b.n4,.8)}}if(g===0){let At=at=>6.5+23*(.72*Math.sqrt(Math.max(0,1-at*at))+.28*(1-Math.abs(at))),it=(at,ut=0)=>[1+at*(34+ut),6.5+(At(at)-6.5)*(23+ut)/23],yt=new se({color:b.r2,transparent:!0,opacity:.07,side:Ve,depthWrite:!1}),pt=[];for(let at=104;at>=-124-.01;at-=8.9)pt.push(at);for(let at of pt){let ut=[],Ot=[],vt=[],Et=[];for(let wt=0;wt<=48;wt++){let Z=-1+2*wt/48,[de,Ct]=it(Z),[Jt,Tt]=it(Z,1.1);ut.push([de,Ct,at]),Ot.push([Jt,Tt,at])}for(let wt=0;wt<48;wt++){let Z=wt%2?ut:Ot,de=wt%2?Ot:ut;vt.push(...Z[wt],...de[wt+1]),Et.push(...ut[wt],...Ot[wt],...Ot[wt+1],...ut[wt],...Ot[wt+1],...ut[wt+1])}C.poly(ut,.75),C.poly(Ot,.6),C.seg(vt,.3);let Ht=new ee;Ht.setAttribute("position",new Kt(Et,3)),C.fill(Ht,b.n4);for(let wt of[-1,1]){let Z=1+wt*34.55;C.box(1.1,6.5,1.1,Z,6.5/2,at,b.n3,.8),C.box(1.6,.5,1.6,Z,6.5-.1,at,b.n4,.7),C.box(1.5,.4,1.5,Z,.2,at,b.n4,.6)}}{let at=[],ut=[],Ot=[],vt=[];for(let Z=0;Z<48;Z++){let de=-1+2*Z/48,Ct=-1+2*(Z+1)/48,[Jt,Tt]=it(de,1.1),[ae,Ut]=it(Ct,1.1);(Math.abs((de+Ct)/2)<.4?ut:at).push(Jt,Tt,-124,ae,Ut,-124,ae,Ut,104,Jt,Tt,-124,ae,Ut,104,Jt,Tt,104),(Z%3?vt:Ot).push(Jt,Tt,-124,Jt,Tt,104)}let Et=new ee;Et.setAttribute("position",new Kt(at,3)),C.fill(Et,b.n2);let Ht=new ee;Ht.setAttribute("position",new Kt(ut,3)),S.add(new Wt(Ht,yt)),C.seg(Ot,.32),C.seg(vt,.12);let[,wt]=it(0,1.1);C.box(4,1.4,228,1,wt+.7,-20/2,b.n3,.7);for(let Z of[-1,1])C.box(.9,1,228,1+Z*(34+.55),6.5+.4,-20/2,b.n4,.75)}for(let at of[-124,104]){let ut=[],Ot=[];for(let wt=0;wt<48;wt++){let Z=-1+2*wt/48,de=-1+2*(wt+1)/48,[Ct,Jt]=it(Z),[Tt,ae]=it(de);Jt<11&&ae<11||ut.push(Ct,Math.max(11,Jt),at,Tt,Math.max(11,ae),at,Tt,11,at,Ct,Math.max(11,Jt),at,Tt,11,at,Ct,11,at)}let Et=new ee;Et.setAttribute("position",new Kt(ut,3)),S.add(new Wt(Et,yt));for(let wt=-31;wt<34;wt+=2.2){let Z=(wt-1)/34,de=At(Z);de>11+.3&&Ot.push(wt,11,at,wt,de,at)}for(let wt of[16,21,26]){let Z=null;for(let de=-33;de<=35;de+=.25){let Ct=At((de-1)/34)>wt;Ct&&Z===null&&(Z=de),!Ct&&Z!==null&&(Ot.push(Z,wt,at,de,wt,at),Z=null)}}C.seg(Ot,.35),C.box(2*34,1.2,.8,1,11-.6,at,b.n4,.8);let Ht=[];for(let wt=-33;wt<35;wt+=1.2)Ht.push(wt,11-1.2,at+.42,wt+.6,11,at+.42,wt+.6,11,at+.42,wt+1.2,11-1.2,at+.42);C.seg(Ht,.4)}for(let at of[-11.8,-27.4,13.9,29.5]){C.box(3.6,.3,340,at,.15,-10,b.n2,0),C.seg([at-.72,.42,160,at-.72,.42,-180,at+.72,.42,160,at+.72,.42,-180],.8);let ut=[];for(let Ot=160;Ot>-180;Ot-=.65)ut.push(at-1.25,.31,Ot,at+1.25,.31,Ot);C.seg(ut,.16)}for(let[at,ut]of[[-13.65,-25.55],[15.75,27.65]]){let Ot=Math.abs(ut-at),vt=(at+ut)/2;C.box(Ot,1.15,230,vt,.575,-10,b.n3,.75);for(let Et of[at,ut]){let Ht=[];for(let wt=104;wt>-124;wt-=.6)Ht.push(Et-Math.sign(Et-vt)*.5,1.16,wt,Et-Math.sign(Et-vt)*.5,1.16,wt-.3);C.seg(Ht,.35)}for(let Et=90;Et>-120;Et-=24)C.box(.16,4.4,.16,vt,3.35,Et,b.n4,.7),C.box(1.4,.12,.3,vt,5.5,Et,b.n4,.7),C.box(1.2,.03,.22,vt,5.43,Et,b.r2,0),Vh(C,vt,Et+6,1)}U0(C,-11.8,66,104,-1),U0(C,29.5,-70,104,1);for(let[at,ut,Ot]of[[3.2,-9,"7"],[12,-9,"8"],[3.2,30,"7"],[12,30,"8"]]){let vt=Hh(we(256,256,(Et,Ht,wt)=>{Et.fillStyle=ot(b.royal),Et.fillRect(0,0,Ht,wt),Et.strokeStyle=ot(b.white),Et.lineWidth=8,Et.strokeRect(10,10,Ht-20,wt-20),Et.fillStyle=ot(b.white),Et.font=`700 170px ${De}`,Et.textAlign="center",Et.textBaseline="middle",Et.fillText(Ot,Ht/2,wt/2+8)},{aniso:16}),1.3,1.3);for(let Et of[-1,1]){let Ht=Et>0?vt:vt.clone();Ht.position.set(at+Et*.03,5.2,ut),Ht.rotation.y=Et*Math.PI/2,S.add(Ht)}C.box(.04,1.36,1.36,at,5.2,ut,b.black,.8),C.box(.12,3.37,.12,at,2.835,ut,b.n4,.75),C.box(.4,.1,.4,at,1.2,ut,b.n3,.6)}for(let[at,ut,Ot]of[[13,"Bullet Train","Track 7"],[-16,"Next: "+(i[1]?i[1].name:""),"Now boarding"]]){let vt=Hh(we(1024,256,(Et,Ht,wt)=>{Et.fillStyle=ot(b.black),Et.fillRect(0,0,Ht,wt),Et.strokeStyle=ot(b.white,.7),Et.lineWidth=4,Et.strokeRect(6,6,Ht-12,wt-12),Et.fillStyle=ot(b.white),Et.font=`600 96px ${De}`,Et.textBaseline="middle",Et.fillText(ut,44,wt/2-6),Et.font=`500 44px ${ue}`,Et.fillStyle=ot(b.white,.75),Et.textAlign="right",Et.fillText(Ot.toUpperCase(),Ht-44,wt/2-2),Et.fillStyle=ot(b.royal),Et.fillRect(6,wt-22,Ht-12,16)}),5.6,1.4);vt.position.set(4.6,5,at),vt.rotation.y=-Math.PI/2,S.add(vt);for(let Et of[-2.4,2.4])C.box(.12,3.6,.12,4.62,2.95,at+Et,b.n4,.75),C.box(.4,.1,.4,4.62,1.2,at+Et,b.n3,.6)}}let G=[],k=z_(C,G,g,x,U);k&&(k.groups.forEach(q=>S.add(q)),w=k),S.add(B_(G));let X=[],J=D_(S,C,U,X);ws[A.id]&&ws[A.id](C,x,U,J,S),C._extra&&C._extra.forEach(q=>S.add(q)),S.add(C.build()),t.add(S),D.push({g:S,zc:x,pins:X})});let R=kl(!0);R.group.rotation.y=Math.PI/2,R.group.position.set(te.TX,te.TY,te.TZ),t.add(R.group);let I=new Wt(new He(f.x1-f.x0,.06,f.z1-f.z0),new se({color:b.n3}));I.position.set((f.x0+f.x1)/2,1.12,(f.z0+f.z1)/2),t.add(I);function N(A){m=!!A,R.group.visible=m,I.visible=!m,d.visible=!m,_.visible=m}N(!1);function E(A,g,x){h.position.copy(x.position),m?(u.position.x=0,u.position.z=0,R.update(A)):(u.position.x=Math.round(x.position.x/100)*100,u.position.z=Math.round(x.position.z/100)*100);for(let S of D)S.g.visible=Math.abs(x.position.z-S.zc)<3600}return{scene:t,update:E,setWell:N,setGate:A=>w&&w.set(A),pins:A=>D[A]?D[A].pins:[]}}var ln=(i,t,e)=>i<t?t:i>e?e:i,Cn=i=>(i=ln(i,0,1),i*i*(3-2*i)),fi=i=>(i=ln(i,0,1),i*i*i*(i*(i*6-15)+10));var k0=(i,t,e)=>i+(t-i)*e;function Zl(i,t,e,n=24){let s=e.near,r=e.far,o=i.autoClear;if(r<=n*2){i.render(t,e);return}e.near=n,e.updateProjectionMatrix(),i.render(t,e),i.autoClear=!1,i.clearDepth();let a=t.background;t.background=null,e.near=s,e.far=n*1.02,e.updateProjectionMatrix(),i.render(t,e),t.background=a,e.far=r,e.updateProjectionMatrix(),i.autoClear=o}var $l=Math.PI/180;function V0(i,t){let e=i.length,n=[],s=new Array(e).fill(0);for(let r=0;r<e-1;r++)n.push((t[r+1]-t[r])/Math.max(1e-6,i[r+1]-i[r]));for(let r=1;r<e-1;r++)s[r]=n[r-1]*n[r]<=0?0:(n[r-1]+n[r])/2;for(let r=0;r<e-1;r++){if(n[r]===0){s[r]=0,s[r+1]=0;continue}let o=s[r]/n[r],a=s[r+1]/n[r],l=o*o+a*a;if(l>9){let c=3/Math.sqrt(l);s[r]=c*o*n[r],s[r+1]=c*a*n[r]}}return r=>{if(r<=i[0])return t[0];if(r>=i[e-1])return t[e-1];let o=0;for(;o<e-2&&r>i[o+1];)o++;let a=i[o+1]-i[o],l=(r-i[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*s[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*s[o+1]}}var Xh=9.2;function W0(i,t,e,n){let s=M0(e),r=n.clone().sub(e),o=new $(-r.z,r.y,r.x),a=Math.atan2(-o.x,-o.z)/$l,l=Math.atan2(o.y,Math.hypot(o.x,o.z))/$l,c=te.BZ,h=1.7,u=te.RISE+1.62,d=[[0,h,i+40,0,t],[0,h,15,0,1.5],[0,h,Xh,0,-4],[0,h,7.6,0,-3],[0,h,2.2,0,-2],[0,h,-3.8,0,0],[0,h,-8.4,0,0],[.42,h,-11.8,-36,0],[2.3,h,c+.12,-84,-4]],f=1.1,p=te.E0-f,_=te.E1+f,m=q=>fi(ln(q,0,1)),y=q=>q<p-.4?-6-28*m((q-3)/(p-3.4)):q<p+2.6?-34+6*m((q-p)/2.6):q<te.E1-1.6?-28+34*m((q-p-2.6)/2.6):q<_-.4?6-28*m((q-te.E1+1.6)/(_-.4-te.E1+1.6)):-22;for(let q=3;q<=_+.3;q+=.5)d.push([q,bs(q)+1.66,c,-90,y(q)]);d.push([te.TOP-.2,u,c-.05,-91,-.5]),d.push([te.TOP+1.5,u,c-.55,-72,-1]),d.push([te.TOP+3,u,c-1.85,-40,-1]),d.push([s.x,u,s.z,a,l]);let M=d.map(q=>new $(q[0],q[1],q[2])),v=new ir(M,!1,"centripetal"),T=4e3,L=v.getLengths(T),D=L[T],w=d.map((q,tt)=>{let W=tt/(d.length-1);return L[Math.round(W*T)]}),R=V0(w,d.map(q=>q[3])),I=V0(w,d.map(q=>q[4])),N=.02,E=Math.ceil(D/N)+1,A=new Float32Array(E),g=new Float32Array(E),x=new $,S=q=>q.z>.5?5.5:q.x<1.6?3.9:q.x<p?1.4:q.x<=_?te.RIDE*Math.hypot(1,(bs(q.x+.05)-bs(q.x-.05))/.1):2.9,C=new Float32Array(E);for(let q=0;q<E;q++)v.getPointAt(Math.min(1,q*N/D),x),C[q]=S(x);let P=Math.round(.8/N),O=0,U=new Float64Array(E+1);for(let q=0;q<E;q++)O+=C[q],U[q+1]=O;for(let q=0;q<E;q++){let tt=Math.max(0,q-P),W=Math.min(E,q+P+1);A[q]=(U[W]-U[tt])/(W-tt)}for(let q=0;q<E;q++){v.getPointAt(Math.min(1,q*N/D),x);let tt=Math.abs(x.z-Xh);A[q]*=.06+.94*fi(tt/2.6)}for(let q=0;q<E;q++){let tt=q*N;A[q]=Math.max(.02,Math.min(A[q],.45+Math.sqrt(2*2.4*tt),Math.sqrt(2*1.5*Math.max(0,D-tt))))}g[0]=0;for(let q=1;q<E;q++)g[q]=g[q-1]+N*2/(A[q]+A[q-1]);let H=g[E-1],F=H;for(let q=0;q<E;q++)if(v.getPointAt(Math.min(1,q*N/D),x),x.z<=Xh){F=g[q];break}let G=D,k=D;for(let q=0;q<E;q++)if(v.getPointAt(Math.min(1,q*N/D),x),G===D&&x.z<te.CUT_Z&&x.x<.5&&(G=q*N),k===D&&x.x>te.E0){k=q*N;break}let X=new $,J=new $;return{T:H,L:D,sCut:G,sEsc:k,tStop:F,at(q){let tt;if(q>=H)tt=D;else{let bt=0,ft=E-1;for(;ft-bt>1;){let At=bt+ft>>1;g[At]<=q?bt=At:ft=At}let xt=(q-g[bt])/Math.max(1e-6,g[ft]-g[bt]);tt=(bt+xt)*N}tt=ln(tt,0,D),v.getPointAt(tt/D,X);let W=R(tt)*$l,nt=I(tt)*$l;return J.set(-Math.sin(W)*Math.cos(nt),Math.sin(nt),-Math.cos(W)*Math.cos(nt)),{s:tt,pos:X,dir:J,done:q>=H}}}}var qh=.16,X0=.0747;function H_(i,t,e){let n=we(1200,560,(o,a,l)=>s(o,a,l,e.stamped),{aniso:16});return n.userData.redraw=()=>{let o=n.userData.ctx;s(o,1200,560,e.stamped),n.needsUpdate=!0},n;function s(o,a,l,c){o.clearRect(0,0,a,l);let h=46;o.fillStyle=ot(b.white),o.beginPath(),o.roundRect(0,0,a,l,h),o.fill(),o.globalCompositeOperation="destination-out";for(let f of[0,a])o.beginPath(),o.arc(f,l*.6,26,0,Math.PI*2),o.fill();o.globalCompositeOperation="source-over",o.strokeStyle=ot(b.royal),o.lineWidth=8,o.beginPath(),o.roundRect(14,14,a-28,l-28,h-12),o.stroke(),o.fillStyle=ot(b.royal),o.fillRect(14,14,26,l-28);let u=84;o.textBaseline="alphabetic",o.font=`600 34px ${ue}`,o.fillStyle=ot(b.royal),o.textAlign="left",o.fillText("BULLET TRAIN",u,92),o.textAlign="right",o.fillText("ONE WAY",a-64,92),o.setLineDash([14,12]),o.strokeStyle=ot(b.navy,.25),o.lineWidth=4,o.beginPath(),o.moveTo(u,122),o.lineTo(a-64,122),o.moveTo(u,448),o.lineTo(a-64,448),o.stroke(),o.setLineDash([]),o.textAlign="left",o.font=`500 28px ${ue}`,o.fillStyle=ot(b.navy,.6),o.fillText("FROM",u,196),o.fillText("TO",700,196),o.fillStyle=ot(b.navy),o.font=`700 70px ${De}`,o.fillText(r(o,i,520),u,282),o.fillText(r(o,t,420),700,282),o.fillStyle=ot(b.royal),o.font=`700 64px ${De}`,o.fillText("\u2192",600,280),o.font=`500 30px ${ue}`,o.fillStyle=ot(b.navy,.7),o.fillText("TRACK 7",u,510),o.textAlign="center",o.fillText("CAR 7",a/2-40,510),o.textAlign="right",o.fillText("SEAT 7A \xB7 WINDOW",a-64,510),o.fillStyle=ot(b.navy,.85);let d=u;for(let f=0;f<46;f++){let p=3+f*7%5*2;if(o.fillRect(d,330,p,80),d+=p+6,d>560)break}c&&(o.save(),o.translate(322,372),o.rotate(-.16),o.strokeStyle=ot(b.royal),o.lineWidth=9,o.beginPath(),o.roundRect(-160,-52,320,104,16),o.stroke(),o.fillStyle=ot(b.royal),o.font=`700 58px ${ue}`,o.textAlign="center",o.textBaseline="middle",o.fillText("BOARDED",0,4),o.restore())}function r(o,a,l){for(;o.measureText(a).width>l&&o.font.match(/(\d+)px/);){let c=+o.font.match(/(\d+)px/)[1]-2;o.font=o.font.replace(/\d+px/,c+"px")}return a}}var wo=(i,t,e)=>new $(i,t,e);function q0(i,t){let e=new xn,n=new oe;n.matrixAutoUpdate=!1,e.add(n);let s=new oe;n.add(s);let r={stamped:!1},o=H_(i,t,r),a=new Nn(new $(0,0,1),1e6),l=new se({map:o,transparent:!0,side:Ve,fog:!1,clippingPlanes:[a],toneMapped:!1}),c=new Wt(new Qt(qh,X0),l);s.add(c);let h=new Wt(new Qt(qh+.003,X0+.003),new se({color:b.royal,side:Qe,fog:!1,clippingPlanes:[a]}));h.position.z=-6e-4,s.add(h);let u={p:wo(0,0,0),q:new nn},d=new Le,f=new Le,p=new nn,_=wo(0,0,0),m=wo(1,1,1),y={show:0,showTo:0,showT0:0,from:0,gate:null,stamped:!1};function M(v,T){let L=v.aspect<.9,D=L?.62:.5,w=D*Math.tan(Hn.degToRad(v.fov/2)),R=w*v.aspect;return T.p.set(L?R-.11:Math.min(R*.72,R-.1),-w*(L?.66:.6),-D),T.q.setFromEuler(new Un(-.1,-.28,-.5)),T}return{scene:e,ticket:c,show(v,T,L){if(T){y.show=y.showTo=v?1:0;return}y.from=y.show,y.showTo=v?1:0,y.showT0=L},gate(v){y.gate=v},stamp(){r.stamped||(r.stamped=!0,o.userData.redraw())},visible(){return y.show>.001||y.showTo>0},update(v,T){let L=Math.min(1,(T-y.showT0)/(y.showTo?1.1:.9)),D=y.showTo?1-Math.pow(1-L,3):L*L;y.show=y.from+(y.showTo-y.from)*D,M(v,u),_.copy(u.p),p.copy(u.q),_.y-=(1-y.show)*.34,_.x+=(1-y.show)*.08,p.multiply(new nn().setFromAxisAngle(wo(0,0,1),(1-y.show)*-.35)),a.constant=1e6,a.normal.set(0,0,1);let w=y.gate;if(w){let R=T-w.t0;v.updateMatrixWorld(),f.copy(v.matrixWorld).invert();let I=w.dir.clone().negate(),N=w.up.clone(),E=new $().crossVectors(N,I).normalize();N.crossVectors(I,E).normalize();let A=new Le().makeBasis(I,E,N),g=new nn().setFromRotationMatrix(A),x=G=>{let X=wo(-qh/2,0,0).clone().applyQuaternion(g);return w.slot.clone().addScaledVector(w.dir,G).sub(X)},S=Jl((R-.9)/.6),C=Jl((R-2.3)/.5),P=-.012+.1*S-.1*C,U=x(P).applyMatrix4(f),H=new nn().setFromRotationMatrix(d.extractRotation(f)).multiply(g),F=Jl(R/.9)*(1-Jl((R-2.8)/.9));_.lerp(U,F),p.slerp(H,F),R>1.9&&this.stamp(),S>0&&C<1&&(a.normal.copy(w.dir).negate(),a.constant=-a.normal.dot(w.slot)+5e-4),R>3.8&&(y.gate=null)}n.matrix.compose(_,p,m).premultiply(v.matrixWorld),n.matrixWorldNeedsUpdate=!0,n.visible=y.show>.001}}}function Jl(i){return i=Math.min(1,Math.max(0,i)),i*i*i*(i*(i*6-15)+10)}var gr=(i,t,e)=>new $(i,t,e),jn=(i,t,e)=>i+(t-i)*e;function Kn(i,t,e,n,s,r=.75){let o=new $(...e).normalize().multiplyScalar(n),a=t.map(d=>gr(...d)),l=a.map(d=>d.clone().sub(o)),c=[],h=a.length;for(let d=1;d<h-1;d++)c.push(a[0],a[d],a[d+1],l[0],l[d+1],l[d]);for(let d=0;d<h;d++){let f=(d+1)%h;c.push(a[d],l[d],a[f],a[f],l[d],l[f])}let u=new ee().setFromPoints(c);u.computeVertexNormals(),i.solid(u,s,r,20)}function Y0(i,t,e,n){let s=gr(...t),r=gr(...e),o=gr(...n),a=new ee,l=r.clone().add(o).sub(s);a.setAttribute("position",new Kt([s.x,s.y,s.z,r.x,r.y,r.z,l.x,l.y,l.z,o.x,o.y,o.z],3)),a.setAttribute("uv",new Kt([0,0,1,0,1,1,0,1],2)),a.setIndex([0,1,2,0,2,3]);let c=new Wt(a,new se({map:i,transparent:!0,depthWrite:!1,toneMapped:!1}));return c.renderOrder=3,c}var Ao={x:.92,nearZ:-.5,nearY:-.56,farZ:-1.02,farY:-.36},Qn=(i,t,e=0)=>[i*Ao.x,jn(Ao.nearY,Ao.farY,t)+e*.93,jn(Ao.nearZ,Ao.farZ,t)+e*.37],G_=[0,.93,.37];function Z0(){let i=new xn,t=new oe;i.add(t);let e=new ne,n={y:-.24,z:-1.48,x:.98},s={y:.4,z:-.98,x:.84};Kn(e,[[-1.4,-.36,-1.02],[1.4,-.36,-1.02],[1.4,n.y-.02,n.z],[-1.4,n.y-.02,n.z]],[0,1,.2],.05,b.n2,.6);for(let R of[-1,1]){let I=[R*n.x,n.y,n.z],N=[R*(n.x+.2),n.y,n.z+.06],E=[R*s.x,s.y,s.z],A=[R*(s.x+.2),s.y,s.z+.08];Kn(e,[I,N,A,E],[0,.4,1],.08,b.n3,.85);let g=S=>R*(1.2-.08*(S+.9)/1.5),x=S=>Kn(e,S.map(([C,P])=>[g(P),P,C]),[-R,0,0],.04,b.navy,.5);x([[-1.4,-.9],[.5,-.9],[.5,-.05],[-1.127,-.05]]),x([[-.976,.42],[.5,.42],[.5,.62],[-.95,.5]]),x([[-1.127,-.05],[-.92,-.05],[-.92,.42],[-.976,.42]]),x([[-.12,-.05],[.5,-.05],[.5,.42],[-.12,.42]]);{let S=P=>g(P)-R*.03,C=[];for(let[P,O]of[[[-.92,-.05],[-.12,-.05]],[[-.12,-.05],[-.12,.42]],[[-.12,.42],[-.92,.42]],[[-.92,.42],[-.92,-.05]],[[-.52,-.05],[-.52,.42]]])C.push(S(P[1]),P[1],P[0],S(O[1]),O[1],O[0]);e.seg(C,.8),e.box(.03,.47,.025,S(.185),.185,-.52,b.n4,.6)}e.seg([R*1.15,.1,-.9,R*1.15,.1,-.13],.25)}Kn(e,[[-1.1,s.y,s.z],[1.1,s.y,s.z],[1.12,.6,-.55],[-1.12,.6,-.55]],[0,-1,.3],.05,b.n2,.6),Kn(e,[[-1.12,.6,-.55],[1.12,.6,-.55],[1.12,.66,.6],[-1.12,.66,.6]],[0,-1,0],.04,b.navy,.4),e.box(.6,.02,.12,0,.585,-.4,b.n3,.5);for(let R=0;R<8;R++)e.seg([-.27+R*.077,.574,-.44,-.27+R*.077,.574,-.36],.3);Kn(e,[[-.82,.36,-.95],[-.1,.36,-.95],[-.1,.25,-1.03],[-.82,.25,-1.03]],[0,.4,1],.015,b.n3,.6),e.box(.74,.03,.03,-.46,.38,-.94,b.n4,.5),Kn(e,[Qn(-1,0),Qn(1,0),Qn(1,1),Qn(-1,1)],G_,.04,b.n2,.7),Kn(e,[[-.92,-.56,-.5],[.92,-.56,-.5],[.92,-1.2,-.42],[-.92,-1.2,-.42]],[0,0,1],.03,b.navy,.5);let r=(R,I)=>[R*.86,jn(-.36,-.2,I),jn(-1.02,-1.3,I)];Kn(e,[r(-1,0),r(1,0),r(1,1),r(-1,1)],[0,.87,.49],.03,b.n3,.8),Kn(e,[[-.9,-.19,-1.31],[.9,-.19,-1.31],[.9,-.17,-1.2],[-.9,-.17,-1.2]],[0,1,0],.02,b.n2,.7);for(let R of[-1,1])Kn(e,[[R*.92,-.56,-.5],[R*1.18,-.5,-.5],[R*1.18,-.36,-1.1],[R*.92,-.36,-1.02]],[0,1,.3],.04,b.n3,.6),Kn(e,[[R*.95,-.6,-.2],[R*1.16,-.6,-.2],[R*1.16,-.52,-.5],[R*.95,-.56,-.5]],[0,1,.2],.04,b.n2,.5);let o=(R,I,N,E,A=!1)=>{let[g,x,S]=Qn(R,I,.012);e.box(N,.012,N*.9,g,x,S,E,A?.9:.55)};[-.86,-.8,-.74,-.62,-.56,.56,.62,.68,.8,.86].forEach((R,I)=>o(R,.16,.034,I%3===0?b.royal:b.n4,I%3===0)),[-.3,-.24,-.18,.18,.24,.3].forEach((R,I)=>o(R,.12,.03,I===2||I===3?b.white:b.n4));for(let R=0;R<6;R++){let[I,N,E]=Qn(-.2+R*.08,.36,.01);e.box(.026,.01,.04,I,N,E,b.black,.5),e.seg([I,N,E,I,N+.035,E-.012],.85)}let l=we(512,640,(R,I,N)=>{R.fillStyle=ot(b.white,.94),R.fillRect(0,0,I,N),R.strokeStyle=ot(b.navy),R.lineWidth=3,R.strokeRect(10,10,I-20,N-20),R.fillStyle=ot(b.navy),R.font=`700 30px ${ue}`,R.fillText("DRIVER TIMETABLE",30,58),R.font=`500 20px ${ue}`,R.fillText("TRAIN 7 \xB7 ROUTE EC",30,90),R.fillRect(30,104,I-60,3),[["CENTRAL","DEP"],["TORONTO","ARR/DEP"],["WATERLOO","ARR/DEP"],["JUNCTION","PICK"],["INTERESTS","x5"],["THE END","ARR"]].forEach(([A,g],x)=>{let S=150+x*70;R.font=`600 26px ${ue}`,R.fillText(A,30,S),R.font=`500 22px ${ue}`,R.fillText(g,I-40-R.measureText(g).width,S),R.fillStyle=ot(b.navy,.25),R.fillRect(30,S+18,I-60,2),R.fillStyle=ot(b.navy)})});t.add(Y0(l,Qn(-.11,.42,.03),Qn(.11,.42,.03),[-.11,-.36,-.92])),e.seg([...Qn(-.12,.41,.02),...Qn(.12,.41,.02)],.8);let c=new oe,h=new oe;for(let[R,I,N]of[[c,-.6,"P"],[h,.6,"B"]]){let[E,A,g]=Qn(I,.52,.02),x=new Xe;x.moveTo(-.075,0);for(let P=0;P<=16;P++){let O=Math.PI*(.18+.64*P/16);x.lineTo(Math.cos(O)*-.11,Math.sin(O)*.085)}x.lineTo(.075,0),x.lineTo(-.075,0);let S=new Rn(x,{depth:.05,bevelEnabled:!1});S.rotateY(Math.PI/2),S.translate(E-.025,A,g),e.solid(S,b.n4,.7),e.box(.13,.012,.2,E,A+.002,g,b.black,.6);for(let P=0;P<=6;P++){let O=-.62+P*.207,U=.092;e.seg([E-.03,A+Math.cos(O)*U,g+Math.sin(O)*U,E+.03,A+Math.cos(O)*U,g+Math.sin(O)*U],P%3?.35:.8)}R.position.set(E,A+.02,g);let C=new ne;C.solid(new Te(.009,.012,.15,10).translate(0,.075,0),b.n3,.7),C.solid(new Te(.018,.018,.12,16).rotateZ(Math.PI/2).translate(0,.155,0),N==="P"?b.royal:b.white,.6);for(let P of[-1,1])C.solid(new sn(.02,12,8).translate(P*.06,.155,0),N==="P"?b.r2:b.white,0);R.add(C.build(!1)),t.add(R)}let u=[];for(let[R,I]of[[-.8,"BC"],[.8,"MR"]]){let N=gr(...Qn(R,.74,.035)),E=.06,A=we(256,256,(S,C)=>{S.fillStyle=ot(b.black),S.beginPath(),S.arc(C/2,C/2,C/2-4,0,Math.PI*2),S.fill(),S.strokeStyle=ot(b.white,.9),S.lineWidth=6,S.stroke();for(let P=0;P<=10;P++){let O=Math.PI*.75+P*Math.PI*.15,U=P%5?92:80;S.lineWidth=P%5?3:5,S.beginPath(),S.moveTo(C/2+Math.cos(O)*U,C/2+Math.sin(O)*U),S.lineTo(C/2+Math.cos(O)*108,C/2+Math.sin(O)*108),S.stroke()}S.fillStyle=ot(b.white),S.font=`600 30px ${ue}`,S.textAlign="center",S.fillText(I,C/2,C/2+70)},{aniso:4}),g=new Wt(new Mi(E,32),new se({map:A,toneMapped:!1}));g.position.copy(N),g.lookAt(0,0,0),g.renderOrder=3,t.add(g);let x=new Wt(new Qt(.004,E*.85).translate(0,E*.42,0),new se({color:b.white,toneMapped:!1}));x.position.copy(N).multiplyScalar(.995),x.lookAt(0,0,0),x.renderOrder=4,t.add(x),u.push(x)}{e.box(.07,.03,.2,1.04,-.43,-.8,b.black,.7),e.box(.05,.05,.05,1.04,-.43+.03,-.8-.08,b.n4,.6);let E=[];for(let A=0;A<=40;A++){let g=A/40,x=g*28;E.push([1.04-.06+Math.cos(x)*.012,-.43-.02-g*.12+Math.sin(x)*.012,-.8+.06+g*.1])}e.poly(E,.45)}e.seg([.15,n.y+.02,n.z+.01,.92,n.y+.035,n.z+.02],.9),e.seg([.15,n.y+.02,n.z+.01,.6,n.y+.06,n.z+.03],.5),e.box(.05,.03,.04,.12,n.y+.01,n.z+.02,b.black,.7),t.add(e.build(!1));{let R=new ne,I=(N,E)=>[jn(n.x,s.x,E)*N,jn(n.y,s.y,E),jn(n.z,s.z,E)];R.poly([I(-1,0),I(1,0),I(1,1),I(-1,1)],.5,!0);for(let[N,E,A]of[[-.7,-.35,.07],[-.55,-.2,.05],[.3,.7,.05]])R.seg([...I(N,.06),...I(E,.9)],A);t.add(R.build(!1))}let d=512,f=300,p=[-.56,0,.56].map(R=>{let I=we(d,f,C=>{C.fillStyle=ot(b.black),C.fillRect(0,0,d,f)},{aniso:4}),N=.235/.86,E=R/.86,A=r(E-N,.1),g=r(E+N,.1),x=r(E-N,.93),S=C=>[C[0],C[1]+.004,C[2]+.006];return t.add(Y0(I,S(A),S(g),S(x))),I}),_=new oe;t.add(_);let m=R=>R.userData.ctx;function y(R,I){R.fillStyle=ot(b.black),R.fillRect(0,0,d,f),R.fillStyle=ot(b.navy),R.fillRect(0,0,d,40),R.fillStyle=ot(b.white,.9),R.font=`600 20px ${ue}`,R.textBaseline="middle",R.fillText(I,14,21),R.strokeStyle=ot(b.white,.25),R.lineWidth=2,R.strokeRect(4,4,d-8,f-8)}let M=-1,v=0;function T(R){{let I=m(p[0]);y(I,"SPEED  km/h");let N=Math.round(R.speed*3.6),E=R.limit;I.fillStyle=ot(b.white),I.font=`600 110px ${ue}`,I.textAlign="right",I.fillText(String(N),330,140),I.textAlign="left",I.font=`500 20px ${ue}`,I.fillStyle=ot(b.white,.6),I.fillText("ATC",360,92),I.fillStyle=ot(b.white),I.font=`600 44px ${ue}`,I.fillText(String(E),360,136);let A=24,g=d-24,x=210;I.strokeStyle=ot(b.white,.4),I.lineWidth=2,I.strokeRect(A,x,g-A,26),I.fillStyle=ot(b.royal),I.fillRect(A+2,x+2,(g-A-4)*ve(N/320,0,1),22),I.fillStyle=ot(b.white),I.fillRect(A+(g-A)*ve(E/320,0,1)-2,x-8,4,42),I.font=`500 16px ${ue}`,I.fillStyle=ot(b.white,.55),[0,100,200,300].forEach(S=>I.fillText(String(S),A+(g-A)*S/320-6,x+50)),p[0].needsUpdate=!0}{let I=m(p[1]);y(I,R.routeTitle||"ROUTE");let N=R.pick,E=R.options||[];I.strokeStyle=ot(b.white,.85),I.lineWidth=4,I.lineCap="round";let A=60,g=190,x=210;I.beginPath(),I.moveTo(A,g),I.lineTo(x,g),I.stroke(),E.length?E.forEach((C,P)=>{let O=(P-(E.length-1)/2)*64,U=N===P;I.strokeStyle=U?ot(b.r2):ot(b.white,N==null?.7:.25),I.lineWidth=U?7:4,I.beginPath(),I.moveTo(x,g),I.bezierCurveTo(x+60,g,x+70,g+O,x+130,g+O),I.lineTo(d-150,g+O),I.stroke(),I.fillStyle=U?ot(b.white):ot(b.white,N==null?.85:.35),I.font=`600 20px ${ue}`,I.fillText(`${P+1} ${C.toUpperCase()}`,d-140,g+O+1)}):(I.beginPath(),I.moveTo(x,g),I.lineTo(d-40,g),I.stroke());let S=A+(x-A)*ve(R.progress||0,0,1);I.fillStyle=ot(b.white),I.fillRect(S-14,g-9,28,18),I.fillStyle=ot(b.royal),I.fillRect(S+8,g-9,6,18),I.fillStyle=ot(b.white,.7),I.font=`500 18px ${ue}`,I.fillText(R.routeNote||"",16,74),p[1].needsUpdate=!0}{let I=m(p[2]);y(I,"STATUS"),[["DOORS","CLOSED"],["PANTOGRAPH","UP"],["POWER",R.notch>0?`P${R.notch}`:"OFF"],["BRAKE",R.brake>0?`B${R.brake}`:"RELEASED"],["SIGNAL",R.signal||"CLEAR"],["NEXT",R.next||"-"]].forEach(([E,A],g)=>{let x=74+g*38;I.fillStyle=ot(b.white,.55),I.font=`500 19px ${ue}`,I.fillText(E,18,x);let S=E==="SIGNAL"&&A!=="CLEAR"||E==="POWER"&&R.notch>0;I.fillStyle=S?ot(b.r2):ot(b.white),I.font=`600 21px ${ue}`,I.textAlign="right",I.fillText(A,d-18,x),I.textAlign="left",I.fillStyle=ot(b.white,.1),I.fillRect(18,x+16,d-36,1)}),p[2].needsUpdate=!0}}let L={speed:0,limit:0,notch:0,brake:5,pick:null,options:[],progress:0,routeTitle:"ROUTE",routeNote:"",signal:"CLEAR",next:""},D=0,w=0;return{scene:i,root:t,state:L,hit(R,I,N){let A=((C,P)=>gr(jn(n.x,s.x,P)*C,jn(n.y,s.y,P),jn(n.z,s.z,P)))(R,I),g=new ne,x=[];for(let C=0;C<7;C++){let P=C*.9+R*7,O=.018+C%3*.008;x.push(A.x,A.y,A.z+.002,A.x+Math.cos(P)*O,A.y+Math.sin(P)*O,A.z+.002-Math.sin(P)*O*.5)}g.seg(x,.9);let S=g.build(!1);S.userData.t0=N,_.add(S)},clearHits(){for(;_.children.length;)_.remove(_.children[0])},update(R){D=jn(D,-.55+L.notch*.2,.12),w=jn(w,-.5+L.brake*.17,.12),c.rotation.x=D,h.rotation.x=w,u[0].rotation.z=1.1-L.brake*.32,u[1].rotation.z=-.4+Math.sin(R*.3)*.03;for(let I of _.children){let N=R-I.userData.t0;I.children.forEach(E=>{E.material.opacity=ve(1-(N-1.4)/.8,0,1)*.9}),N>2.4&&(I.visible=!1)}(R-M>.1||R<M||v<3)&&(M=R,v++,T(L))}}}var Ti=(i,t,e)=>new $(i,t,e);var k_=new he(b.bg),$0=new he(b.white);function V_(i){let t=new ee;return t.setAttribute("position",new Kt(i,3)),t}function Je(i,t,e,{op:n=.3,ringOps:s=null,verts:r=[],vop:o=.7,capA:a=!1,capB:l=!0}={}){let c=[],h=t[0].length;for(let d=0;d<t.length-1;d++){let f=t[d],p=t[d+1];for(let _=0;_<h;_++){let m=(_+1)%h;c.push(...f[_],...f[m],...p[_],...f[m],...p[m],...p[_])}}let u=d=>{let f=[0,0,0];for(let p of d)f[0]+=p[0]/h,f[1]+=p[1]/h,f[2]+=p[2]/h;for(let p=0;p<h;p++)c.push(...f,...d[p],...d[(p+1)%h])};a&&u(t[0]),l&&u(t[t.length-1]),e!=null&&i.fill(V_(c),e),t.forEach((d,f)=>{let p=s?s[f]:n;p>0&&i.poly(d,p,!0)});for(let d of r)i.poly(t.map(f=>f[d]),o)}var me=(i,t,e,n,s,r,o="x")=>{let a=[];for(let l=0;l<r;l++){let c=l/r*Math.PI*2,h=Math.cos(c)*n,u=Math.sin(c)*s;a.push(o==="x"?[i,t+u,e+h]:o==="y"?[i+h,t,e+u]:[i+h,t+u,e])}return a};function Yh(i,t,e,n,s,r,o=.8){let a=new Xe(t.map(([c,h])=>new It(c,h))),l=new Rn(a,{depth:s,bevelEnabled:!1});e==="xz"?(l.rotateX(Math.PI/2),l.translate(0,n+s/2,0)):l.translate(0,0,n-s/2),i.solid(l,r,o,30)}function K0(i,t,e=4e3){let n=we(4,256,(r,o,a)=>{let l=r.createLinearGradient(0,0,0,a);l.addColorStop(0,ot(i)),l.addColorStop(.5,ot(t)),l.addColorStop(1,ot(t)),r.fillStyle=l,r.fillRect(0,0,o,a)},{aniso:1}),s=new Wt(new sn(e,32,16),new se({map:n,side:Qe,fog:!1,depthWrite:!1}));return s.renderOrder=-10,s}var J0=null,Zh=()=>J0||(J0=we(64,64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(244,246,255,.85)"),e.addColorStop(1,"rgba(244,246,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)},{aniso:1}));function In(i,t,e=1,n=!0){let s=new ee;s.setAttribute("position",new Ze(new Float32Array(i*3),3));let r=new er({color:b.white,map:Zh(),size:t,transparent:!0,opacity:e,depthWrite:!1,blending:n?ss:is}),o=new Yr(s,r);return o.frustumCulled=!1,o}var os=class{constructor(t,e=k_,n=!0){this.max=t,this.bg=new he(e),this.n=0;let s=new ee;s.setAttribute("position",new Ze(new Float32Array(t*6),3)),s.setAttribute("color",new Ze(new Float32Array(t*6),3)),this.obj=new ri(s,new Sn({vertexColors:!0,fog:n})),this.obj.frustumCulled=!1,this.p=s.attributes.position.array,this.c=s.attributes.color.array,this.tmp=new he}begin(){this.n=0}add(t,e,n,s,r,o,a,l){if(this.n>=this.max)return;let c=this.n*6;this.n++,this.p[c]=t,this.p[c+1]=e,this.p[c+2]=n,this.p[c+3]=r,this.p[c+4]=o,this.p[c+5]=a,this.tmp.copy(this.bg).lerp($0,ve(s,0,1)),this.c[c]=this.tmp.r,this.c[c+1]=this.tmp.g,this.c[c+2]=this.tmp.b,this.tmp.copy(this.bg).lerp($0,ve(l,0,1)),this.c[c+3]=this.tmp.r,this.c[c+4]=this.tmp.g,this.c[c+5]=this.tmp.b}end(){let t=this.obj.geometry;t.setDrawRange(0,this.n*2),t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0}};function Q0(i,t,e){let n=new xn;return n.background=new he(i),e&&(n.fog=new si(i,t,e)),n}function j0(){let i=new ne,t=new oe,n=[[7.6,.02,.02,.1],[7,.22,.24,.12],[6,.42,.46,.1],[4.8,.58,.62,.12],[3.4,.84,.7,.1],[1.6,.98,.74,.05],[-1,1,.76,.02],[-3.8,.92,.72,.05],[-6.2,.7,.62,.05],[-7.4,.56,.52,.05]].map(([r,o,a,l])=>me(r,l,0,o,a,16));Je(i,n,b.n4,{op:0,ringOps:n.map((r,o)=>o===0||o===n.length-1?.8:o%3===0?.25:0),verts:[0,4,8,12],vop:.85,capB:!1});let s=[[5.4,.02,.02],[4.9,.32,.26],[3.9,.38,.36],[2.8,.3,.3],[2.2,.05,.06]].map(([r,o,a])=>{let l=[];for(let c=0;c<=10;c++){let h=c/10*Math.PI;l.push([r,.56+Math.sin(h)*a,Math.cos(h)*o])}return l});Je(i,s.map(r=>r.slice(0,10)),b.black,{op:0,ringOps:[0,.6,.6,.6,0],verts:[5],vop:.8});for(let r of[-1,1])i.box(2.4,.66,.42,2.4,-.04,r*.98,b.n3,.8),i.box(.06,.6,.38,3.62,-.04,r*.98,b.black,.9);for(let r of[-1,1]){Yh(i,[[1,.8*r],[-4.6,4.25*r],[-5.7,4.25*r],[-6.1,.8*r]].map(([a,l])=>[a,l]),"xz",-.18,.12,b.n3),i.seg([-5.1,-.06,.8*r,-5.6,-.06,4.2*r],.35),Yh(i,[[3.5,.86*r],[2.2,2.45*r],[1.6,2.45*r],[1.9,.86*r]],"xz",.12,.07,b.n4);let o=[-1.4,-1.6,-4.2,-4.4].map((a,l)=>me(a,-.12,4.38*r,l===0?.01:.09,l===0?.01:.09,8));Je(i,o,b.n2,{op:.5,ringOps:[0,.5,.5,.5]}),i.box(1.6,.12,.08,-2.6,-.34,2.4*r,b.n2,.6)}return Yh(i,[[-3.4,.7],[-7.2,.7],[-7.5,3.55],[-6.5,3.55]],"xy",0,.12,b.n4),i.seg([-6.2,.8,0,-6.9,3.4,0],.4),Je(i,[me(-7.4,.05,0,.5,.48,16),me(-8,.05,0,.44,.42,16)],b.black,{op:.8,capB:!1}),t.add(i.build(!1)),t}function td(){let i=new oe,t=new ne,e=(r,o,a,l=b.n4,c=.75)=>{let h=Ti(...r),u=Ti(...o),d=h.distanceTo(u),f=new Te(a,a*.9,d,10);f.translate(0,d/2,0);let p=new nn().setFromUnitVectors(Ti(0,1,0),u.clone().sub(h).normalize());f.applyQuaternion(p),f.translate(h.x,h.y,h.z),t.solid(f,l,c,40)};for(let r of[-1,1]){let o=r*.13;t.box(.09,.02,1.62,o,.01,.1,b.n2,.85),t.poly([[o-.045,.02,.91],[o-.045,.06,1],[o-.045,.12,1.05]],.85),t.poly([[o+.045,.02,.91],[o+.045,.06,1],[o+.045,.12,1.05]],.85),t.box(.13,.22,.3,o,.13,0,b.black,.8),e([o,.22,.02],[o*.9,.56,.2],.065),e([o*.9,.56,.2],[o*.8,.86,-.06],.08),e([r*.22,1.28,.08],[r*.3,1.02,.3],.05),e([r*.3,1.02,.3],[r*.3,1.04,.52],.045),t.box(.08,.1,.1,r*.3,1.04,.56,b.black,.8),e([r*.32,1.1,.56],[r*.5,.06,-.4],.01,b.white,.9),t.poly(me(r*.48,.16,-.32,.05,.05,10,"y"),.8,!0)}let n=[[.86,.2,.15,-.06],[1.1,.22,.14,.02],[1.32,.24,.13,.08],[1.38,.16,.1,.1]].map(([r,o,a,l])=>me(0,r,l,o,a,14,"y"));Je(t,n,b.royal,{op:0,ringOps:[.6,0,.5,0],verts:[0,7],vop:.5});let s=[];for(let r=0;r<=6;r++){let o=-Math.PI/2+r/6*Math.PI,a=Math.cos(o)*.12+.005;s.push(me(0,1.55+Math.sin(o)*.13,.14,a,a,16,"y"))}return Je(t,s,b.n4,{op:0,ringOps:s.map((r,o)=>o===3?.6:0)}),t.box(.2,.06,.06,0,1.56,.25,b.black,.9),t.box(.24,.02,.02,0,1.56,.22,b.r2,.7),i.add(t.build(!0)),i}function ed(){let i=new oe;i.rotation.y=Math.PI;let t=new oe;i.add(t);let e=p=>p.rotateZ(Math.PI/2);{let p=new ne,_=(m,y,M,v)=>[[m,M,-y*.3],[m,M,y*.3],[m,(M+v)/2,y/2],[m,v,y*.22],[m,v,-y*.22],[m,(M+v)/2,-y/2]];Je(p,[_(-6.6,2.4,4.6,5.4),_(-4,4.6,4,6.5),_(0,5.2,3.9,7),_(3.6,4.6,4,6.6),_(6.2,2.8,4.3,5.6),_(7.1,1.4,4.6,5.1)],b.n3,{op:0,ringOps:[.85,.4,.55,.4,.6,.9],verts:[0,1,2,3,4,5],vop:.85,capA:!0,capB:!0});for(let m of[-3,-1.2,.6,2.4]){let y=_(m,5.15,3.95,6.98);p.poly([y[2],y[3],y[4],y[5]],.45)}p.box(3.2,.08,1.6,.4,7.02,0,b.royal,.85),p.solid(new sn(.85,18,12).scale(1.2,.75,1).translate(6.4,4.05,0),b.n2,.85,40);for(let m of[-.38,.38])p.solid(e(new Te(.1,.12,2.2,10)).translate(7.8,3.95,m),b.n2,.85);p.box(.06,.32,1.1,7.13,4.95,0,b.royal,.9),p.seg([-2.6,6.8,0,-2.9,8.6,0,-2.9,8.6,0,-2.3,8.9,0],.8),p.solid(new sn(.16,10,8).translate(-2.3,8.9,0),b.royal,.9);for(let m of[-1,1])for(let y of[4.2,.2,-3.8])p.solid(new Te(.5,.6,.7,12).translate(y,4.05,m*2),b.n2,.8);t.add(p.build(!0))}let n=2.8,s=3.1,r=[[4.2,1],[.2,1],[-3.8,1],[4.2,-1],[.2,-1],[-3.8,-1]],o=()=>{let p=new ne;p.solid(new sn(.34,12,10),b.n2,.85,40);let _=new oe;return _.add(p.build(!0)),i.add(_),_},a=r.map(([p,_])=>{let m=new oe,y=new oe,M=new ne,v=new ne;M.box(n,.42,.5,n/2,0,0,b.n3,.85),M.box(n*.55,.2,.62,n*.45,.25,0,b.n4,.7),m.add(M.build(!0)),v.box(s,.3,.36,s/2,0,0,b.n3,.85),v.seg([.2,.22,0,s-.4,.22,0],.5),y.add(v.build(!0));let T=new oe,L=new ne;for(let D of[-.55,0,.55])L.box(.95,.14,.18,.4*Math.cos(D),.07,.4*Math.sin(D),b.n2,.85,-D);return L.box(.4,.22,.4,-.15,.14,0,b.n3,.85),T.add(L.build(!0)),i.add(T),i.add(m,y),{up:m,lo:y,ft:T,kneeJ:o(),hip:Ti(p,4,_*2),side:_,group:0}});a[0].group=0,a[2].group=0,a[4].group=0,a[1].group=1,a[3].group=1,a[5].group=1;let l=1.9,c=1.8,h=l*c/2,u=Ti(0,0,0),d=Ti(0,0,0);function f(p,_){t.position.set(0,_,0);for(let m of a){let y=(p/c+m.group*.5)%1,M=m.hip.clone();M.y+=_;let v=m.hip.x-.4,T=m.side*4.4,L,D;if(y<.5){let x=y/.5;L=v-h/2+h*x,D=Math.sin(x*Math.PI)*.9}else{let x=(y-.5)/.5;L=v+h/2-h*x,D=0}let w=Ti(L,D+.2,T);d.subVectors(w,M);let R=Math.hypot(d.x,d.z),I=Ti(d.x/R,0,d.z/R),N=Math.min(d.length(),n+s-.01),E=Math.acos(ve((n*n+N*N-s*s)/(2*n*N),-1,1)),A=Math.atan2(d.y,R)+E,g=M.clone().addScaledVector(I,Math.cos(A)*n);g.y+=Math.sin(A)*n,g.x+=.9,m.up.position.copy(M),m.up.quaternion.setFromUnitVectors(Ti(1,0,0),u.subVectors(g,M).normalize()),m.up.scale.x=g.distanceTo(M)/n,m.lo.position.copy(g),m.lo.quaternion.setFromUnitVectors(Ti(1,0,0),u.subVectors(w,g).normalize()),m.lo.scale.x=w.distanceTo(g)/s,m.kneeJ.position.copy(g),m.ft.position.set(w.x,w.y-.2,w.z)}}return{rig:i,body:t,legs:a,step:f,L1:n,SPEED:l,T:c}}var Xt=(i,t,e)=>new $(i,t,e),xe=(i,t,e)=>{let n=ve((e-i)/(t-i),0,1);return n*n*(3-2*n)},Pn=(i,t,e)=>i+(t-i)*e,as=3.5,nd=.3,Kl=.7175;function wi(i){let t=[0];for(let s=1;s<i.length;s++){let[r,o]=i[s-1],[a,l]=i[s];t.push(t[s-1]+(o+l)/2*(a-r))}let e=i[i.length-1][0],n=s=>{let r=1;for(;r<i.length-1&&s>i[r][0];)r++;return r};return{T:e,v(s){if(s<=i[0][0])return i[0][1];if(s>=e)return i[i.length-1][1];let r=n(s),[o,a]=i[r-1],[l,c]=i[r];return Pn(a,c,(s-o)/(l-o))},s(s){if(s<=i[0][0])return i[0][1]*(s-i[0][0]);if(s>=e)return t[t.length-1]+i[i.length-1][1]*(s-e);let r=n(s),[o,a]=i[r-1],[l,c]=i[r],h=s-o,u=(c-a)/(l-o);return t[r-1]+a*h+.5*u*h*h}}}function ls(i,t,e,{x:n=a=>0,masts:s=!0,step:r=2,slabColor:o=b.n2}={}){let a=[],l=[],c=[],h=[],u=[];for(let _=t;_<=e+1e-6;_+=r){let m=n(_),y=n(_+.5)-n(_-.5),M=1/Math.hypot(1,y),v=y*M;a.push([m-1.7*M,.14,-_-1.7*v]),l.push([m+1.7*M,.14,-_+1.7*v]),c.push([m-Kl*M,nd,-_-Kl*v]),h.push([m+Kl*M,nd,-_+Kl*v])}let d=[];for(let _=0;_<a.length-1;_++)d.push(...a[_],...l[_],...a[_+1],...l[_],...l[_+1],...a[_+1]);let f=new ee;f.setAttribute("position",new Kt(d,3)),i.fill(f,o),i.poly(a,.35),i.poly(l,.35),i.poly(c,.95),i.poly(h,.95),i.poly(c.map(([_,m,y])=>[_,m-.08,y]),.25),i.poly(h.map(([_,m,y])=>[_,m-.08,y]),.25);for(let _=t;_<=e;_+=.65){let m=n(_);u.push(m-1,.16,-_,m-.45,.16,-_,m+.45,.16,-_,m+1,.16,-_)}for(let _=t;_<=e;_+=5){let m=n(_);u.push(m-1.7,.145,-_,m+1.7,.145,-_)}if(i.seg(u,.2),!s)return;let p=[{z:-(t+15),type:"tunnel",tracks:[["m",n(t+15)]]},{z:-(e-15),type:"tunnel",tracks:[["m",n(e-15)]]}];for(let _ of[-(t+52),...Wl(-(t+52),-(e-52),50),-(e-52)]){let m=n(-_);p.push({z:_,type:"portal",xl:m-Pe.MAST,xr:m+Pe.MAST,tracks:[["m",m]]})}pr(i,p)}function di(i,t,e,{x:n=0,hill:s=b.n2,wall:r=34}={}){let l=t-e*.05,c=new Xe;c.moveTo(-r,0),c.lineTo(-4.6,0),c.lineTo(-4.6,2.2);for(let _=24;_>=0;_--){let m=_/24*Math.PI;c.lineTo(Math.cos(m)*4.6,2.2+Math.sin(m)*4.6)}c.lineTo(4.6,0),c.lineTo(r,0),c.lineTo(r*.8,14),c.lineTo(-r*.8,14),c.lineTo(-r,0);let h=new oi(c,20);h.translate(n,0,t),i.fill(h,b.n3);let u=[];for(let _=0;_<=24;_++){let m=_/24*Math.PI;u.push([n+Math.cos(m)*4.6,2.2+Math.sin(m)*4.6,l])}i.poly([[n+4.6,0,l],...u,[n-4.6,0,l]],.9);for(let _=0;_<=12;_++){let m=_/12*Math.PI;i.seg([n+Math.cos(m)*4.6,2.2+Math.sin(m)*4.6,l,n+Math.cos(m)*(4.6+1.1),2.2+Math.sin(m)*(4.6+1.1),l],.5)}i.poly([[n-r,0,l],[n-r*.8,14,l],[n+r*.8,14,l],[n+r,0,l]],.5);let d=new Te(4.6,4.6,60,24,1,!0,-Math.PI/2,Math.PI);d.rotateX(Math.PI/2),d.rotateZ(Math.PI/2),d.rotateZ(Math.PI),d.translate(n,2.2,t+e*30),i.fill(d,b.black);let f=new Qt(60,2.2);f.rotateY(Math.PI/2);for(let _ of[-1,1]){let m=f.clone();m.translate(n+_*4.6,2.2/2,t+e*30),i.fill(m,b.black)}let p=new Qt(2*4.6,2*4.6+2.2);p.translate(n,(2*4.6+2.2)/2,t+e*60),i.fill(p,b.black);for(let _=0;_<9;_++){let m=70-_*7.5,y=_*3.2+2,M=[];for(let v=0;v<=40;v++){let T=v/40*Math.PI*2;M.push([n+Math.cos(T)*m*1.3,y,t+e*(m*.9+6)+Math.sin(T)*m*.9])}i.poly(M,.2)}i.solid(new qn(70,30,28,1,!0).scale(1.3,1,.9).translate(n,15,t+e*70),s,0)}function _r(i,t,e,n,s,r,o=10){let a=Q0(i,t,e);a.add(K0(n,s,4e3));let l=Gl(o,6e3/(o*5),6e3/(o*5),r),c=new Wt(new Qt(6e3,6e3),new se({map:l}));return c.rotation.x=-Math.PI/2,c.position.set(0,-.02,-1500),a.add(c),a}function kn(i,t=1){let e=new Xr(new js({map:Zh(),color:b.white,transparent:!0,opacity:t,depthWrite:!1,blending:ss,fog:!1}));return e.scale.set(i,i,1),e}function W_(){let i=new xn;i.background=new he(b.black),i.fog=new si(b.black,30,260);let t=new ne,e=900,n=4.6,s=2.2;ls(t,-20,e,{masts:!1,slabColor:b.navy});let r=[];for(let c=0;c<=e;c+=5){let h=[];for(let u=0;u<=16;u++){let d=u/16*Math.PI;h.push([Math.cos(d)*n,s+Math.sin(d)*n,-c])}t.poly([[n,0,-c],...h,[-n,0,-c]],c%25?.07:.22)}for(let c of[-1,1])t.poly([[c*n,1,20],[c*n,1,-e]],.3),t.poly([[c*(n-.05),3.4,20],[c*(n-.05),3.4,-e]],.18),o(c);function o(c){t.box(.8,.5,e+20,c*(n-.6),.25,-e/2+10,b.n2,.25)}let a=In(Math.ceil(e/25)*2,1.4,.95,!0);{let c=a.geometry.attributes.position.array,h=0;for(let u=0;u<=e;u+=25)for(let d of[-1,1])c[h++]=d*(n-.3),c[h++]=3.9,c[h++]=-u}i.add(t.build(!0),a);let l=wi([[0,72],[4,72]]);return{scene:i,p:l,L:e,x:()=>0,look:()=>[0,0],update(){},dark:!0}}function X_(){let i=_r(726856,120,900,330534,1715320,b.navy),t=150,e=200,n=15,s=t+e,r=new ne,o=[0],a=-1,l=(I,N)=>N===1?0:N===2?I?n:-n:(I-1)*n,c=(I,N,E)=>I<=t||N<0?0:l(N,E)*(1-Math.cos(Math.PI*ve((I-t)/(e-40),0,1)))/2;ls(r,-40,t,{masts:!1});let h=[0,1,2].map(()=>new ne);[0,1,2].forEach(I=>ls(h[I],t,s+30,{x:N=>c(N,I,3),masts:!1}));{let I=n+Pe.MAST,N=[-25,12,56,100,144],E=[188,232,276,320];pr(r,[...N.map(A=>A<0?{z:-A,type:"tunnel",tracks:[["m",0]]}:{z:-A,type:"portal",xl:-Pe.MAST,xr:Pe.MAST,tracks:[["m",0]]}),...E.map(A=>({z:-A,type:"portal",xl:-I,xr:I,tracks:[]}))]),[0,1,2].forEach(A=>pr(h[A],[{z:-144,type:"none",tracks:[["b",0,!0]]},...E.map(g=>({z:-g,type:"hang",top:Pe.BEAM,tracks:[["b",c(g,A,3)]]})),{z:-(s+15),type:"tunnel",tracks:[["b",c(s+15,A,3)]]}]))}di(r,0,1,{wall:40});{let I=-s,N=4.6,E=2.2,A=new Xe;A.moveTo(-120,0),A.lineTo(120,0),A.lineTo(110,34),A.lineTo(-110,34),A.lineTo(-120,0);for(let x of[0,1,2]){let S=l(x,3),C=new vi;C.moveTo(S+N,0),C.lineTo(S+N,E);for(let F=0;F<=24;F++){let G=F/24*Math.PI;C.lineTo(S+Math.cos(G)*N,E+Math.sin(G)*N)}C.lineTo(S-N,0),C.lineTo(S+N,0),A.holes.push(C);let P=[];for(let F=0;F<=24;F++){let G=F/24*Math.PI;P.push([S+Math.cos(G)*N,E+Math.sin(G)*N,I+.05])}r.poly([[S+N,0,I+.05],...P,[S-N,0,I+.05]],.9);let O=new Te(N,N,50,24,1,!0,-Math.PI/2,Math.PI);O.rotateX(Math.PI/2),O.rotateZ(Math.PI/2),O.rotateZ(Math.PI),O.translate(S,E,I-25),r.fill(O,b.black);let U=new Qt(50,E);U.rotateY(Math.PI/2);for(let F of[-1,1]){let G=U.clone();G.translate(S+F*N,E/2,I-25),r.fill(G,b.black)}let H=new Qt(2*N,2*N+E);H.translate(S,(2*N+E)/2,I-50),r.fill(H,b.black)}let g=new oi(A,24);g.translate(0,0,I),r.fill(g,b.n3),r.poly([[-120,0,I+.05],[-110,34,I+.05],[110,34,I+.05],[120,0,I+.05]],.5);for(let x=6;x<34;x+=6)r.seg([-118+x*.3,x,I+.06,118-x*.3,x,I+.06],.12);for(let x=0;x<7;x++){let S=[];for(let C=0;C<=40;C++){let P=C/40*Math.PI;S.push([Math.cos(P)*(130-x*14),34+Math.sin(P)*(14+x*4)*.5+x*3,I-20-x*12])}r.poly(S,.2)}r.solid(new qn(150,70,32,1,!0).scale(1,1,.5).translate(0,35,I-70),b.n2,0)}let u=t-40;r.box(.12,2.2,.12,2.6,1.1,-(u-3),b.n3,.8);let d=-(t-12);r.box(.4,7.6,.4,-5.2,3.8,d,b.n3,.85),r.box(.4,7.6,.4,5.2,3.8,d,b.n3,.85),r.box(11,.5,.5,0,7.5,d,b.n3,.85),r.box(.08,.6,.08,-3.4,6.95,d,b.n2,.6),r.box(.08,.6,.08,3.4,6.95,d,b.n2,.6);for(let I of[-1,1]){r.poly([[I*9,0,30],[I*9,0,-t+20],[I*48,0,-s+20]],.25);for(let N=0;N<26;N++){let E=20-N*13-j(N*3+I)*8,A=I*(16+j(N+I*7)*30)+(E<-t?I*20:0);if(E<-s+30)continue;let g=6+j(N*5)*7;r.solid(new qn(g*.35,g,7).translate(A,g/2+1,E),b.n3,.45),r.seg([A,0,E,A,1,E],.4)}}let f=h.map(I=>I.build(!0));i.add(r.build(!0),...f);let p=we(1024,256,()=>{}),_=new Wt(new Qt(6.4,1.6),new se({map:p,transparent:!0,toneMapped:!1,fog:!1}));_.position.set(0,6.3,d+.3),i.add(_);let m=[-3.4,3.4].map(I=>{let N=new oe,E=new ne;E.box(.8,.9,.3,0,0,0,b.black,.8),N.add(E.build(!1)),N.position.set(I,6.2,d+.2);let A=new Wt(new Mi(.26,24),new se({color:b.n3,toneMapped:!1,fog:!1}));A.position.z=.16,N.add(A);let g=new qr(new ee().setFromPoints(Array.from({length:24},(S,C)=>Xt(Math.cos(C/24*Math.PI*2)*.27,Math.sin(C/24*Math.PI*2)*.27,.17))),new Sn({color:b.white,fog:!1}));N.add(g);let x=kn(2.4,0);return x.position.z=.3,N.add(x),i.add(N),{lamp:A,halo:x}}),y=[0,1,2].map(I=>{let N=we(1024,256,()=>{}),E=new Wt(new Qt(12,3),new se({map:N,transparent:!0,toneMapped:!1,fog:!1}));return E.position.set(l(I,3),13,-s+.2),i.add(E),{t:N,m:E}}),M=[];function v(){y.forEach(({t:g,m:x},S)=>{let C=o.indexOf(S);if(x.visible=C>=0,C<0)return;let P=g.userData.ctx,O=1024,U=256,H=a===C;P.clearRect(0,0,O,U),P.fillStyle=H?ot(b.royal):ot(b.bg,.92),P.fillRect(6,6,O-12,U-12),P.strokeStyle=ot(b.white),P.lineWidth=6,P.strokeRect(6,6,O-12,U-12),P.fillStyle=ot(b.white),P.font=`700 120px ${ue}`,P.textBaseline="middle",P.fillText(String(C+1),50,U/2+6),P.fillRect(150,40,4,U-80),P.font=`600 92px ${ue}`,P.fillText(M[C].toUpperCase(),190,U/2+6),g.needsUpdate=!0});let I=p.userData.ctx,N=1024,E=256;I.clearRect(0,0,N,E),I.fillStyle=ot(b.black),I.fillRect(0,0,N,E),I.strokeStyle=ot(b.white,.7),I.lineWidth=6,I.strokeRect(3,3,N-6,E-6);let A=o.length;o.forEach((g,x)=>{let S=N/2+l(g,3)/n*300,C=a===x;I.strokeStyle=C?ot(b.r2):ot(b.white,a<0?.55:.15),I.lineWidth=C?22:12,I.lineCap="round";let P=l(g,3)/n;I.beginPath(),I.moveTo(N/2,E-40),I.quadraticCurveTo(N/2,E/2,S,70),I.stroke(),I.beginPath(),I.moveTo(S-30-P*10,100),I.lineTo(S,58),I.lineTo(S+30-P*10,100),I.stroke(),I.fillStyle=C?ot(b.white):ot(b.white,.6),I.font=`700 44px ${ue}`,I.fillText(String(x+1),S+(P<0?-80:40)+0,120)}),p.needsUpdate=!0}let T=[[0,34],[1,34],[7.6,0]],L=7.6,D=wi(T),w={scene:i,L:s,hold:{at:L,kind:"pick"},get p(){return D},configure(I){M=I.slice();let N=M.length;o=N===1?[1]:N===2?[0,2]:[0,1,2],a=-1,D=wi([[0,34],[1,34],[L,0],[L+.01,0],[L+8.4,50]]),f.forEach((E,A)=>{E.visible=o.includes(A)}),v(),w.dist=D.s(L+8.4),w.dist},choose(I){a=I,v()},x(I){return a<0?0:c(I,o[a],3)},look(I,N){return[-(a<0?0:l(o[a],3))*.55*xe(L,L+3,I)*(1-xe(L+6,L+8,I)),1.5*xe(2,L,I)*(1-xe(L,L+3,I))]},update(I,N,E){let A=a<0;m.forEach(({lamp:g,halo:x})=>{g.material.color.set(A?b.n3:b.r2),x.material.opacity=A?0:.85+Math.sin(E*8)*.05}),A&&y.forEach(({m:g})=>{g.scale.setScalar(1+Math.sin(E*3)*.015)})},stopS:()=>D.s(L)};function R(){}return w}var Kh={tunnel:W_,junction:X_};function As(i,t,e,n,s=.8){let r=t.map(c=>Xt(...c)),o=r.map(c=>c.clone().add(Xt(0,-e,0))),a=r.length,l=[];for(let c=1;c<a-1;c++)l.push(r[0],r[c],r[c+1],o[0],o[c+1],o[c]);for(let c=0;c<a;c++){let h=(c+1)%a;l.push(r[c],o[c],r[h],r[h],o[c],o[h])}i.solid(new ee().setFromPoints(l),n,s,20)}function sd(i,t,e,n,s=.8){let r=t.map(([c,h])=>Xt(e/2,h,c)),o=t.map(([c,h])=>Xt(-e/2,h,c)),a=r.length,l=[];for(let c=1;c<a-1;c++)l.push(r[0],r[c],r[c+1],o[0],o[c+1],o[c]);for(let c=0;c<a;c++){let h=(c+1)%a;l.push(r[c],o[c],r[h],r[h],o[c],o[h])}i.solid(new ee().setFromPoints(l),n,s,20)}function q_(){let i=new oe,t=new oe;i.add(t);let e=new ne,n=4.15,r=[[0,.04,-.35],[.5,.7,-.25],[1.4,1.3,-.12],[2.8,1.72,0],[4.6,1.88,0],[20,1.88,0],[36.5,1.88,0],[40,1.62,.25],[43.5,1.05,.75],[46.6,.32,1.25]].map(([u,d,f])=>me(0,n+f,u-23.5,d,d*1.04,20,"z"));Je(e,r,b.n3,{op:0,ringOps:r.map((u,d)=>d===0?0:d===2||d===4||d===7?.35:d===r.length-1?.8:0),verts:[0,5,10,15],vop:.75,capB:!0});for(let u of[-1,1]){e.box(.03,.28,31,u*1.9,n-.05,20.5-23.5,b.royal,0);let d=[];for(let f=5.6;f<37;f+=.53)Math.abs(f-9.5)<.6||Math.abs(f-27)<.6||d.push(u*1.885,n+.42,f-23.5,u*1.885,n+.66,f-23.5);e.seg(d,.55);for(let f of[3.6,9.5,27,38.5])e.poly([[u*1.89,n-.4,f-23.5-.45],[u*1.89,n+1.05,f-23.5-.45],[u*1.89,n+1.05,f-23.5+.45],[u*1.89,n-.4,f-23.5+.45]],.35,!0);for(let f=0;f<3;f++){let p=1.75+f*.42-23.5,_=u*(.55+f*.36);As(e,[[_,n+1.08-f*.05,p],[_+u*.33,n+1-f*.07,p+.35],[_+u*.33,n+.72-f*.07,p+.42],[_,n+.76-f*.05,p+.06]],.02,b.black,.6)}}for(let u of[-1,1]){let d=n-1.35,f=n-1.35+19*.1;As(e,[[u*1.6,d,15.8-23.5],[u*19,f,25.6-23.5],[u*19,f,27.4-23.5],[u*7,d+.5,24-23.5],[u*1.6,d,25.4-23.5]],.32,b.n4,.85);for(let M of[.3,.55,.78]){let v=u*Pn(3,18,M),T=Pn(24.6,27,M)-23.5,L=Pn(d,f,M)-.32;e.box(.22,.3,1.8,v,L-.1,T,b.n3,.6)}e.seg([u*7,d+.5+.01,24-23.5,u*18.6,f+.01,27.2-23.5],.4);let p=u*6,_=n-2.5,m=[[11.6,1.16],[12.2,1.2],[14.6,1.18],[16.6,.92],[17.4,.62]].map(([M,v])=>me(p,_,M-23.5,v,v,20,"z"));Je(e,m,b.n2,{op:0,ringOps:[.9,.4,0,.4,.8],verts:[0,5,10,15],vop:.5,capB:!0}),e.solid(new Mi(1.05,20).translate(p,_,11.62-23.5),b.black,0),e.solid(new qn(.32,.7,12).rotateX(-Math.PI/2).translate(p,_,11.9-23.5),b.n4,.5),As(e,[[p-.15,_+1.6,13.5-23.5],[p-.15,_+1.6,17.6-23.5],[p-.15,_+.9,16.8-23.5],[p-.15,_+.9,13.2-23.5]].map(([M,v,T])=>[M,v,T]),.01,b.n3,.5);let y=n+.9;As(e,[[u*.8,y,39.4-23.5],[u*7.5,y+.5,44.6-23.5],[u*7.5,y+.5,45.9-23.5],[u*.8,y,44.8-23.5]],.2,b.n4,.85)}sd(e,[[36.5-23.5,n+1.7],[44.8-23.5,n+13.4],[46.9-23.5,n+13.4],[46.7-23.5,n+1.7]],.3,b.n4,.85),e.seg([0,n+4,43.2-23.5+.02,0,n+12.8,46.2-23.5],.35),t.add(e.build(!0));let o=[],a=(u,d,f,p,_)=>{for(let m of[-1,1])u.solid(new Te(p,p,_,16).rotateZ(Math.PI/2).translate(d+m*(_/2+.06),p,f),b.black,.8,40)};for(let u of[-1,1]){let d=new oe;d.position.set(u*3.6,n-1.4,23.2-23.5);let f=new ne;f.box(.26,n-1.4-.9,.26,0,-(n-1.4-.9)/2,0,b.n2,.8);let p=new ne;p.box(.2,.2,2,0,.6,0,b.n2,.7),a(p,0,-.62,.56,.42),a(p,0,.62,.56,.42);let _=p.build(!0);_.position.y=-(n-1.4),d.add(f.build(!0),_),t.add(d),o.push({g:d,s:u,main:!0})}{let u=new oe;u.position.set(0,n-1.7,3.4-23.5);let d=new ne,f=new ne;d.box(.2,n-1.7-.42,.2,0,-(n-1.7-.42)/2,0,b.n2,.8),a(f,0,0,.42,.3);let p=f.build(!0);p.position.y=-(n-1.7),u.add(d.build(!0),p),t.add(u),o.push({g:u,s:0,main:!1})}let l=[-1,1].map(u=>{let d=kn(5,.9);return d.position.set(u*2.6,n-1.3,16.5-23.5),t.add(d),d}),c=[-1,1].map(u=>{let d=kn(3.5,0);return d.position.set(u*19.1,n-1.35+1.9,26.6-23.5),t.add(d),d}),h=kn(2.6,0);return h.position.set(0,n+2,20-23.5),t.add(h),{g:i,body:t,CY:n,pose(u,d){for(let p of o)p.g.rotation[p.main?"z":"x"]=p.main?-p.s*d*1.5:d*1.6;let f=u%1.2<.08;c.forEach(p=>{p.material.opacity=f?1:0}),h.material.opacity=(u+.5)%1<.12?.9:.1,l.forEach(p=>{p.material.opacity=.75+Math.sin(u*30)*.05})}}}function rd(i){return(t,e=Xt(0,0,0),n=null)=>{let s=0;for(;s<i.length-2&&t>i[s+1][0];)s++;let r=i[Math.max(0,s-1)],o=i[s],a=i[s+1],l=i[Math.min(i.length-1,s+2)],c=ve((t-o[0])/(a[0]-o[0]),0,1),h=a[0]-o[0],u=a[1].clone().sub(r[1]).multiplyScalar(h/Math.max(.001,a[0]-r[0])),d=l[1].clone().sub(o[1]).multiplyScalar(h/Math.max(.001,l[0]-o[0])),f=c*c,p=f*c,_=2*p-3*f+1,m=p-2*f+c,y=-2*p+3*f,M=p-f;if(e.copy(o[1]).multiplyScalar(_).addScaledVector(u,m).addScaledVector(a[1],y).addScaledVector(d,M),t>i[i.length-1][0]){let v=i.length-1;e.copy(i[v][1]).addScaledVector(i[v][1].clone().sub(i[v-1][1]).divideScalar(i[v][0]-i[v-1][0]),t-i[v][0])}if(n){let v=6*f-6*c,T=3*f-4*c+1,L=-6*f+6*c,D=3*f-2*c;n.copy(o[1]).multiplyScalar(v).addScaledVector(u,T).addScaledVector(a[1],L).addScaledVector(d,D).divideScalar(h)}return e}}var id=new Le,Ql=Xt(0,0,0),$h=Xt(0,0,0),xr=Xt(0,0,0);function Jh(i,t,e){xr.copy(t).normalize().negate(),Ql.set(0,1,0).cross(xr).normalize(),$h.copy(xr).cross(Ql),Ql.applyAxisAngle(xr,e),$h.applyAxisAngle(xr,e),id.makeBasis(Ql,$h,xr),i.quaternion.setFromRotationMatrix(id)}function Gi(i,t){let e=t.x-i.x,n=t.y-i.y,s=t.z-i.z,r=Math.hypot(e,s);return[Math.atan2(-e,-s)*180/Math.PI,Math.atan2(n,r)*180/Math.PI]}function Y_(){let i=_r(924501,250,2600,330536,2768790,727630,10),t=new ne,e=1150;ls(t,-40,e+40,{}),di(t,0,1),di(t,-e,-1);{let W=[];for(let nt=-30;nt>-e+20;nt-=6)W.push(-11,0,nt,-11,2.6,nt);t.seg(W,.35),t.poly([[-11,2.6,-30],[-11,2.6,-e+20]],.45),t.poly([[-11,1.3,-30],[-11,1.3,-e+20]],.2)}let n=-52,s=45,r=-40,o=-3200;t.box(s,.06,r-o,n,.03,(r+o)/2,857664,0),t.poly([[n-s/2,.08,r],[n-s/2,.08,o]],.8),t.poly([[n+s/2,.08,r],[n+s/2,.08,o]],.8);{let W=[];for(let nt=r-90;nt>o;nt-=50)W.push(n,.08,nt,n,.08,nt-30);t.seg(W,.75);for(let nt=0;nt<12;nt++){let bt=n-s/2+3+nt*3.6+(nt>=6?3:0);t.box(1.8,.02,30,bt,.08,r-22,b.white,0)}for(let nt of[r-160,r-310,r-460])for(let bt of[-1,1])for(let ft=0;ft<3;ft++)t.box(1.8,.02,22,n+bt*(6+ft*2.6),.08,nt,pe(.35),0)}{let W=we(256,512,(bt,ft,xt)=>{bt.clearRect(0,0,ft,xt),bt.fillStyle=ot(b.white,.85),bt.font=`700 250px ${ue}`,bt.textAlign="center",bt.save(),bt.translate(ft/2,xt/2),bt.rotate(Math.PI),bt.fillText("27",0,90),bt.restore()}),nt=new Wt(new Qt(14,28),new se({map:W,transparent:!0,depthWrite:!1}));nt.rotation.x=-Math.PI/2,nt.position.set(n,.1,r-75),i.add(nt)}let a=In(2*64+40,1.3,.85,!0);{let W=a.geometry.attributes.position.array,nt=0;for(let bt=0;bt<64;bt++)for(let ft of[-1,1])W[nt++]=n+ft*(s/2+1),W[nt++]=.5,W[nt++]=r-bt*60;for(let bt=0;bt<40;bt++)W[nt++]=n-s/2+bt%20*2.3,W[nt++]=.4,W[nt++]=r+(bt<20?1:-2)}i.add(a);let l=-160;t.poly([[l-11,.06,-100],[l-11,.06,-2600]],.4),t.poly([[l+11,.06,-100],[l+11,.06,-2600]],.4);{let W=[];for(let nt=-100;nt>-2600;nt-=16)W.push(l,.07,nt,l,.07,nt-8);t.seg(W,.4)}for(let W of[-400,-900,-1500])t.poly([[l+11,.06,W],[n-s/2,.06,W-60]],.35);{t.prism([[-310,-300],[-270,-300],[-270,-1100],[-310,-1100]],0,16,b.n3,.7,5.3,.2);let ft=[];for(let xt=0;xt<=16;xt++){let At=xt/16*Math.PI;ft.push([-290+Math.cos(At)*22,16+Math.sin(At)*7,-300])}t.poly(ft,.6);for(let xt=-300;xt>=-1100;xt-=40){let At=ft.map(([it,yt])=>[it,yt,xt]);t.poly(At,.25)}t.poly([[-268,16,-300],[-268,16,-1100]],.6),t.poly([[-312,16,-300],[-312,16,-1100]],.4),t.poly([[-290,23,-300],[-290,23,-1100]],.5);for(let xt=3;xt<15;xt+=2.6)t.poly([[-290+20.05,xt,-300],[-290+20.05,xt,-1100]],.15);for(let xt=0;xt<6;xt++){let At=-370-xt*120;t.box(26,3,3,-256,6,At,b.n4,.6),t.box(2,6,2,-246,3,At,b.n2,.5);let it=new ne,yt=[];for(let[at,ut]of[[0,.1],[2,1.6],[6,1.9],[30,1.9],[36,.4]])yt.push(me(0,4,at-18,ut,ut,12,"z"));Je(it,yt,b.n3,{op:0,ringOps:[0,.3,0,0,.6],verts:[0,3,6,9],vop:.5});for(let at of[-1,1])As(it,[[at*1.5,2.8,-6],[at*16,3.6,2],[at*16,3.6,3.6],[at*1.5,2.8,2]],.25,b.n4,.6);sd(it,[[12,5.5],[16.5,13],[18,13],[18,5.5]],.25,b.n4,.6);let pt=it.build(!0);pt.position.set(-220,0,At-4),pt.rotation.y=Math.PI/2,i.add(pt)}}{Je(t,[me(-255,0,-1250,6,6,12,"y"),me(-255,40,-1250,3.8,3.8,12,"y"),me(-255,44,-1250,5.5,5.5,12,"y")],b.n3,{op:.4,verts:[0,3,6,9],vop:.5});let bt=[me(-255,44,-1250,7.2,7.2,12,"y"),me(-255,47,-1250,8.6,8.6,12,"y"),me(-255,50,-1250,8,8,12,"y"),me(-255,51.5,-1250,5,5,12,"y")];Je(t,bt,b.black,{op:.7,verts:[0,2,4,6,8,10],vop:.6}),t.seg([-255,51.5,-1250,-255,58,-1250],.8)}for(let[W,nt]of[[-300,-1500],[-300,-1620],[-300,-1740]]){let bt=[];for(let At=0;At<=14;At++){let it=At/14*Math.PI;bt.push([W+Math.cos(it)*36,Math.sin(it)*16+6,nt])}let ft=new Xe;ft.moveTo(-36,0),bt.forEach(([At,it])=>ft.lineTo(At-W,it)),ft.lineTo(-36,0);let xt=new Rn(ft,{depth:80,bevelEnabled:!1});xt.rotateY(Math.PI/2),xt.translate(W+40,0,nt),t.solid(xt,b.n3,.4,30)}{let W=n+40,nt=-520;t.seg([W,0,nt,W,7,nt],.7),Je(t,[me(W+.2,6.8,nt,.5,.5,10,"x"),me(W+3.2,6.4,nt+.3,.32,.32,10,"x")],b.white,{op:.4})}for(let W=0;W<8;W++)t.seg([n-9,2,r+30+W*30,n+9,2,r+30+W*30],.4);for(let W=0;W<160;W++){let nt=-1100+j(W)*1500,bt=-1400-j(W*3)*1400,ft=9+j(W*5)*10;t.solid(new qn(ft*.4,ft,6).translate(nt,ft/2,bt),b.n3,.25)}for(let W=0;W<14;W++)t.poly([[30,.05,-100-W*12],[80,.05,-100-W*12]],.2);i.add(t.build(!0));let c=q_();i.add(c.g);let h=wi([[0,46],[19,46],[22.5,62],[40,62]]),u=-24,d=W=>u+h.s(W),f=W=>140+36*W+1.5*W*W,p=W=>{let nt=W-9.2;return nt<=0?0:nt<1?4.5*nt*nt:4.5+9*(nt-1)+1*(nt-1)*(nt-1)},_=W=>xe(8,9.6,W)*10*Math.PI/180,m=(W,nt=Xt(0,0,0))=>nt.set(n,p(W),-f(W)),y=In(40,4,.18,!0);i.add(y);let M=new oe,v=j0();v.rotation.y=Math.PI/2,M.add(v),i.add(M);let T=kn(6,.95);T.position.set(0,.05,8.3),M.add(T);let L=kn(3,.9);L.position.set(0,.05,9.6),M.add(L);let D=12.6,w=W=>d(D+W),R=[[0,-12,24,-100],[.5,7,16,18],[1.15,2,20,125],[1.85,-32,40,205],[2.6,-88,84,255],[3.5,-148,145,272],[4.5,-196,214,258],[5.8,-228,300,222],[7.5,-240,410,170]].map(([W,nt,bt,ft])=>[W,Xt(nt,bt,-(w(W)+ft))]),I=rd(R),N=W=>xe(1,1.9,W)*1.25+xe(4,5.5,W)*.2,E=[1.55,1.8,2.05,2.3,2.55,2.8],A=4,g=E.length*A,x=2.8,S=1.6,C=[],P=Xt(0,0,0),O=Xt(0,0,0);E.forEach((W,nt)=>{I(W,P,O);let bt=O.clone().normalize(),ft=Xt(0,1,0).cross(bt.clone().negate()).normalize(),xt=Xt(0,-1,0);for(let At=0;At<A;At++){let it=At%2?1:-1,yt=34+(At>>1)*14,pt=O.clone().multiplyScalar(.45).addScaledVector(ft,it*yt).addScaledVector(xt,22+j(nt*9+At)*10);C.push({t0:W,p0:P.clone().addScaledVector(bt,-6),v0:pt})}});let U=(W,nt,bt)=>{let ft=(1-Math.exp(-S*nt))/S;return bt.copy(W.p0).addScaledVector(W.v0,ft).add(Xt(0,-2.2*nt*nt,0))},H=In(g,7,1,!0);i.add(H);let F=new os(g*14+40,924501);i.add(F.obj);let G=Xt(0,0,0),k=Xt(0,0,0),X=Xt(0,0,0),J=Xt(0,0,0),q=Xt(0,0,0),tt=Xt(0,0,0);return{scene:i,p:h,L:e,START:u,x:()=>0,caption:[9.5,22],look(W){q.set(0,as,-d(W));let nt=Gi(q,m(W,tt).add(Xt(0,c.CY+2,8))),bt=W-D;I(bt,J);let ft=Gi(q,J),xt=xe(.6,2.4,W)*(1-xe(D+.4,D+1.4,W)),At=xe(D+.4,D+1.4,W)*(1-xe(D+6.2,D+8.2,W)),it=ve(nt[0]*.78,0,36)*xt+ve(ft[0]*.75,-10,34)*At,yt=ve(nt[1]*.7,-3,14)*xt+ve(ft[1]*.62,0,21)*At;return[it,yt]},update(W){m(W,tt),c.g.position.copy(tt),c.g.rotation.set(_(W),0,0),c.pose(W,xe(11,14.5,W));let nt=y.geometry.attributes.position.array,bt=p(W)<3;for(let At=0;At<40;At++){let it=(W*1.4+j(At))%1,yt=At%2?1:-1;nt[At*3]=n+yt*6+(j(At*3)-.5)*4*it,nt[At*3+1]=bt?1.2+it*2:-50,nt[At*3+2]=tt.z+8+it*40}y.geometry.attributes.position.needsUpdate=!0;let ft=W-D;M.visible=ft>-.2&&ft<9,M.visible&&(I(ft,G,X),M.position.copy(G),Jh(M,X,N(ft)),T.material.opacity=.8+Math.sin(W*60)*.15,T.scale.setScalar(5.5+Math.sin(W*47)*.8));let xt=H.geometry.attributes.position.array;if(F.begin(),C.forEach((At,it)=>{let yt=ft-At.t0;if(yt<0||yt>x+1.5){xt[it*3+1]=-500;return}U(At,Math.min(yt,x),k),yt<x?(xt[it*3]=k.x,xt[it*3+1]=k.y,xt[it*3+2]=k.z):xt[it*3+1]=-500;let pt=1-xe(x-.3,x+1.5,yt),at=null;for(let ut=0;ut<=12;ut++){let Ot=Math.max(0,yt-ut*.12);U(At,Math.min(Ot,x),G);let vt=pt*(1-ut/12)*.75;if(at&&F.add(at.x,at.y,at.z,at.a,G.x,G.y,G.z,vt),at={x:G.x,y:G.y,z:G.z,a:vt},Ot<=0)break}}),H.geometry.attributes.position.needsUpdate=!0,H.material.size=7,ft>1.6&&ft<5)for(let At of[-1,1]){let it=null;for(let yt=0;yt<=10;yt++){let pt=ft-yt*.06;I(pt,G,X);let at=X.normalize(),ut=Xt(0,1,0).cross(at.clone().negate()).normalize().applyAxisAngle(at,-N(pt));G.addScaledVector(ut,At*4.3);let Ot=xe(1.6,2.2,pt)*(1-xe(4.2,5,pt))*(1-yt/10)*.55;it&&F.add(it.x,it.y,it.z,it.a,G.x,G.y,G.z,Ot),it={x:G.x,y:G.y,z:G.z,a:Ot}}}F.end()}}}function Z_(i,t=b.r2){let e=i.clone(!0),n=new se({color:t,transparent:!0,opacity:.5,depthWrite:!1,blending:ss,fog:!1}),s=new Sn({color:b.white,transparent:!0,opacity:.5,depthWrite:!1,fog:!1});return e.traverse(r=>{r.isMesh?r.material=n:r.isLineSegments&&(r.material=s)}),e.userData.set=r=>{n.opacity=r*.45,s.opacity=r*.7,e.visible=r>.01},e}function $_(){let i=_r(792144,120,1100,462128,1714800,792656,6),t=new ne,e=480,n=163,s=-(n+62),r=34,o=23,a=.95,l=new ne,c=new oe,h=new oe;c.position.set(r,0,s),c.rotation.y=a,h.position.set(-r,0,-s),c.add(h),i.add(c);let u=S=>{S.x-=r,S.z-=s;let C=Math.cos(a),P=Math.sin(a),O=S.x*C+S.z*P,U=-S.x*P+S.z*C;return S.x=O+r,S.z=U+s,S};ls(t,-40,e+40,{masts:!1}),di(t,0,1),di(t,-e,-1);{t.box(2,80,900,-70,40,-300,b.n2,.3);let C=[];for(let P=6;P<80;P+=6)C.push(-70+1.05,P,140,-70+1.05,P,-740);for(let P=140;P>-740;P-=6)C.push(-70+1.05,0,P,-70+1.05,80,P);t.seg(C,.08);for(let P of[22,44]){t.box(14,1.2,600,-62,P,-280,b.n3,.6);for(let O=0;O<26;O++){let U=0-O*22-j(O+P)*8,H=2.4+j(O*3+P)*1.6,F=5+j(O*7+P)*6;t.solid(new Te(H,H,F,14).translate(-63,P+.6+F/2,U),O%3?b.n4:b.navy,.6),t.solid(new Te(H*1.05,H*1.05,.8,14).translate(-63,P+.6+F+.4,U),b.royal,.5)}}}for(let S=0;S<7;S++){let C=-20+S%2*30,P=-40-S*80;t.seg([C,160,P,C,48,P],.4),Je(t,[me(C,48,P,.6,.6,14,"y"),me(C,42,P,6,6,14,"y")],b.n3,{op:.6,verts:[0,7],vop:.4})}let d=In(7,18,.55,!0);{let S=d.geometry.attributes.position.array;for(let C=0;C<7;C++)S[C*3]=-20+C%2*30,S[C*3+1]=41,S[C*3+2]=-40-C*80}i.add(d);{l.box(22,6,46,r,3,s,b.n2,.6),l.box(22,24,40,r,6+24/2,s,b.n3,.85),l.box(22+1.2,1.2,40+1.2,r,30+.6,s,b.n4,.8),l.box(.2,12.4,24.4,o-.12,12.4,s,b.black,.8),l.box(.4,7,24,o-.2,24,s,b.n4,.75),l.box(.3,2.4,12,o-.45,24.2,s,b.black,.6),l.box(.5,.6,16,o-.7,26.4,s,b.white,.6);for(let O=0;O<3;O++)l.solid(new Te(1.2,1.2,.7,20).rotateZ(Math.PI/2).translate(o-.35,9+O*3.6,s+16.2),b.n2,.8);for(let O=0;O<3;O++)l.seg([o-.72,9+O*3.6,s+16.2,o-.72,9.9+O*3.6,s+16.2-.4+O*.3],.95);l.solid(new Te(2,2,26,16).translate(r+4,43,s-12),b.n2,.6)}let f=we(512,256,(S,C,P)=>{S.fillStyle=ot(b.black),S.fillRect(0,0,C,P),S.strokeStyle=ot(b.white,.6),S.lineWidth=6,S.strokeRect(4,4,C-8,P-8),S.fillStyle=ot(b.white),S.font=`600 120px ${ue}`,S.textAlign="center",S.fillText("150\xB0C",C/2,150),S.font=`500 34px ${ue}`,S.fillStyle=ot(b.white,.6),S.fillText("MACARONS \xB7 14 MIN",C/2,215)});{let S=new Wt(new Qt(9,4.5),new se({map:f,toneMapped:!1}));S.rotation.y=-Math.PI/2,S.position.set(o-.32,20.2,s+16.2),h.add(S)}{let C=s-52;Je(t,Array.from({length:8},(P,O)=>{let U=O/7*Math.PI/2;return me(32,12-Math.cos(U)*12,C,3+Math.sin(U)*13,3+Math.sin(U)*13,28,"y")}),b.n4,{op:0,ringOps:[0,0,0,.3,0,0,0,.9],verts:[0,7,14,21],vop:.3,capB:!1});for(let P=0;P<8;P++){let O=P*Math.PI/8,U=[];for(let H=0;H<=16;H++){let F=H/16;U.push([36+Math.cos(O)*Math.sin(F*Math.PI)*3.4,8+F*14,C-4+Math.sin(O)*Math.sin(F*Math.PI)*3.4])}t.poly(U,.75)}t.solid(new Te(.9,.9,16,12).translate(36,30,C-4),b.n2,.7)}let p=(S,C,P,O,U)=>{let H=new ne;_(H,U);let F=H.build(!0);F.scale.setScalar(O),F.position.set(S,C,P),i.add(F)};{let C=s-86;for(let P of[4,11,18])t.box(12,.4,30,14,P,C,b.n3,.7);for(let[P,O]of[[-5.6,-14.6],[5.6,-14.6],[-5.6,14.6],[5.6,14.6]])t.box(.5,18.6,.5,14+P,9.3,C+O,b.n2,.7);for(let P of[4.2,11.2,18.2])for(let O=0;O<4;O++)for(let U=0;U<2;U++)p(14-2.8+U*5.6,P,C-10.5+O*7,120,[b.r2,b.n4,b.white,b.royal][(O+U+P)%4|0])}i.add(t.build(!0)),h.add(l.build(!0));function _(S,C){let O=[[.001,.016],[.012,.0155],[.019,.0135],[.0215,.0105],[.022,.009]],U=(H,F)=>{let G=O.map(([k,X])=>me(0,H+F*(X-.009),0,k,k,22,"y"));Je(S,(F>0,G.slice().reverse()),C,{op:0,ringOps:G.map((k,X)=>X===G.length-1?.6:X===1?.2:0),capB:!1})};U(.0115,1),U(0,-1),S.solid(new Te(.021*1.05,.021*1.02,.0026,22).translate(0,.0103,0),pe(.75),.55),S.solid(new Te(.021*.9,.021*.9,.0062,22).translate(0,.0062,0),b.white,0),S.solid(new Te(.021*1.02,.021*1.05,.0026,22).translate(0,.0021,0),pe(.75),.55)}let m=new oe;m.position.set(o-.3,6.2,s),h.add(m);{let S=new ne;S.box(.6,12.4,24.4,-.3,6.2,0,b.n4,.9),S.box(.2,6.6,15,-.65,7,0,b.black,.8);for(let C of[-9,9])S.box(1.4,.5,.5,-1.1,11.3,C,b.n2,.8);S.box(.6,.7,19,-1.9,11.3,0,b.white,.8),S.seg([-.76,4,-7,-.76,10,-3,-.76,4,2,-.76,8,6],.25),m.add(S.build(!0))}let y=kn(26,0);y.position.set(o+4,12,s),h.add(y);let M=kn(14,.5);M.position.set(o-1.2,13.2,s),h.add(M);let v=In(120,3.4,.35,!0);h.add(v);let T=new oe;i.add(T);{let S=new ne;_(S,b.r2);let C=S.build(!0);C.scale.setScalar(190),T.add(C);let P=new ne,O=.0278*190,U=1.7;P.solid(new Te(U,U,.35,32).translate(0,O+.1,0),b.white,.9),P.poly(me(0,O+.29,0,U*.84,U*.84,32,"y"),.3,!0),P.solid(new Te(U*.82,U*.82,.05,32).translate(0,O+.29,0),pe(.95),0);let H=[];for(let G=0;G<9;G++){let k=G/9*Math.PI*2;H.push(Math.cos(k)*.18,O+.33,Math.sin(k)*.18,Math.cos(k)*U*.78,O+.33,Math.sin(k)*U*.78)}P.seg(H,.95),P.poly(me(0,O+.33,0,.18,.18,12,"y"),.9,!0);let F=P.build(!0);F.rotation.z=.12,T.add(F)}let L=In(40,1.2,.9,!0);i.add(L);let D=9,w=[[0,34],[2,34],[D,0],[D+7.5,0],[D+15,48],[60,48]],R=wi(w),I=-24,N=S=>I+R.s(S),E=Xt(0,0,0),A=Xt(0,0,0),g=Xt(-1.5,8.2,-(n+30)),x=(S,C)=>{let P=u(Xt(r-2,8.3,s)),O=u(Xt(o-6,10.5,s));if(S<1.3)return C.copy(P);if(S<2.6)return C.lerpVectors(P,O,xe(1.3,2.6,S));if(S<4.4){let U=xe(2.6,4.4,S);return C.lerpVectors(O,g,U),C.y+=Math.sin(U*Math.PI)*4,C}return C.copy(g),C.y+=Math.sin((S-4.4)*1.6)*.35,C.x+=xe(7.5,11,S)*5,C.y+=xe(7.5,11,S)*6,C};return{scene:i,p:R,L:e,START:I,x:()=>0,hold:{at:D,kind:"action",text:"Open the oven"},caption:[D+1.6,D+13],look(S){E.set(0,as,-N(S));let C=Gi(E,u(Xt(o,14,s))),P=S-D;x(Math.max(0,P),A);let O=Gi(E,A),U=xe(2.5,D-.5,S)*(1-xe(D+2.4,D+4.2,S)),H=xe(D+2.4,D+4.2,S)*(1-xe(D+9,D+11.5,S));return[ve(C[0],-24,0)*.8*U+ve(O[0],-20,20)*.7*H,ve(C[1],0,14)*.8*U+ve(O[1],0,24)*.75*H]},update(S,C,P){let O=S-D,U=O<=0?0:xe(0,1.2,O)-Math.sin(ve((O-1.2)/.5,0,1)*Math.PI)*.04;m.rotation.z=U*Math.PI/2*.96,y.material.opacity=ve(U,0,1)*(.85+Math.sin(P*5)*.05),M.material.opacity=(1-ve(U*2,0,1))*(.45+Math.sin(P*2.3)*.08);let H=v.geometry.attributes.position.array;for(let k=0;k<120;k++){let X=(P*.35+j(k))%1;if(O<.6||O>12){H[k*3+1]=-100;continue}H[k*3]=o-2-X*6-j(k*3)*3,H[k*3+1]=17+X*16+Math.sin(X*6+k)*1.2,H[k*3+2]=s-10+j(k*7)*20+Math.sin(X*4+k)*2}v.geometry.attributes.position.needsUpdate=!0,v.material.opacity=.32*xe(.5,1.5,O)*(1-xe(9,12,O)),x(Math.max(0,O),A),T.position.copy(A);let F=xe(2.6,4.4,O);T.rotation.set(.42*F+Math.sin(O*1.3)*.04*F,O>0?(O-2.6)*.5*F:0,-.18*F),T.visible=O>.9;let G=L.geometry.attributes.position.array;for(let k=0;k<40;k++){let X=j(k)*Math.PI*2+P*.4,J=5+j(k*3)*2.5,q=O>4.2&&O<11;G[k*3]=A.x+Math.cos(X)*J,G[k*3+1]=q?A.y+Math.sin(X*2+P)*2.2:-100,G[k*3+2]=A.z+Math.sin(X)*J*.4}L.geometry.attributes.position.needsUpdate=!0,L.material.opacity=.5+Math.sin(P*9)*.4}}}function J_(){let i=_r(1056350,140,1500,396332,2834328,1517162,8),t=new ne,e=660;ls(t,-40,e+40,{}),di(t,0,1,{hill:b.n3}),di(t,-e,-1,{hill:b.n3});for(let E of[-1,1]){let A=[];for(let g=-20;g<=e+20;g+=10)A.push([E*(5.2+Math.sin(g*.05)*.5),.6+Math.sin(g*.11+E)*.3,-g]);t.poly(A,.35)}let n=E=>Math.abs(E)<12?0:(Math.abs(E)-12)*.36;for(let E of[-1,1]){let A=[];for(let x=0;x<12;x++){let S=E*(12+x*12),C=E*(12+(x+1)*12);A.push(S,n(S),60,C,n(C),60,S,n(S),-e-60,C,n(C),60,C,n(C),-e-60,S,n(S),-e-60)}let g=new ee;g.setAttribute("position",new Kt(A,3)),t.fill(g,1780854);for(let x=16;x<150;x+=8)t.poly([[E*x,n(E*x)+.05,60],[E*x,n(E*x)+.05,-e-60]],x%24?.07:.16)}let s=(E,A,g)=>{let x=n(E);for(let S=0;S<4;S++){let C=x+g*(.16+S*.2),P=g*(.32-S*.065);t.solid(new qn(P,g*.36,8).translate(E,C+g*.18,A),S%2?b.n2:b.n3,.55),t.poly(me(E,C+.02,A,P*1.02,P*1.02,8,"y"),.65,!0)}t.box(g*.04,g*.18,g*.04,E,x+g*.09,A,b.black,.4)};for(let E=0;E<230;E++){let A=E%2?1:-1,g=30-j(E*1.3)*(e+120),x=E%3!==0,S=A*(x?7+j(E*2.1)*9:18+j(E*2.7)*90);Math.abs(g+316)<40&&x||s(S,g,(x?7:9)+j(E*3.3)*8)}for(let E=0;E<14;E++){let A=-1.4+E/13*2.8,g=1300+j(E)*500,x=Math.sin(A)*g,S=-Math.cos(A)*g-400,C=320+j(E*3)*420,P=380+j(E*5)*300,O=[[x-P,0,S],[x-P*.35,C*.62,S],[x-P*.08,C,S],[x+P*.22,C*.74,S],[x+P,0,S]],U=[];for(let k=1;k<4;k++)U.push(...O[0],...O[k],...O[k+1]);let H=new ee;H.setAttribute("position",new Kt(U,3)),t.fill(H,E%2?b.n3:b.n2),t.poly(O,.6);let F=[[x-P*.35+P*.16,C*.62+C*.38*.3,S+1],[x-P*.08,C,S+1],[x+P*.22-P*.1,C*.74+C*.26*.35,S+1]],G=new ee;G.setAttribute("position",new Kt([...F[0],...F[1],...F[2]],3)),t.fill(G,13227007),t.poly(F,.5)}let r=14,o=-298;{t.solid(new ee().setFromPoints([Xt(r,2.4,o-3),Xt(r,2.4,o+3),Xt(r+9,n(r+9),o+3),Xt(r,2.4,o-3),Xt(r+9,n(r+9),o+3),Xt(r+9,n(r+9),o-3),Xt(r,0,o-3),Xt(r,2.4,o-3),Xt(r,2.4,o+3),Xt(r,0,o-3),Xt(r,2.4,o+3),Xt(r,0,o+3)]),13227007,.7,10);for(let A of[o-4,o+4])t.seg([r-1,0,A,r-1,2.2,A],.7)}let a=-150,l=E=>26+E*.12,c=[-160,-95,-35,30,95,160];for(let E of c){let A=n(E);t.box(.9,l(E)-A+1,.9,E,(A+l(E))/2,a,b.n3,.8),t.box(1,.5,8,E,l(E)+.8,a,b.n4,.8);for(let g of[-3.5,3.5])t.solid(new Te(.5,.5,.3,12).rotateZ(Math.PI/2).translate(E,l(E)+.6,a+g),b.n2,.7)}for(let E of[-3.5,3.5])t.poly([[-160,l(-160)+.2,a+E],[160,l(160)+.2,a+E]],.75);i.add(t.build(!0));let h=[];for(let E=0;E<16;E++){let A=new ne;A.seg([0,0,0,0,-3.2,0],.8),A.box(1.8,.15,.7,0,-3.3,.1,b.n4,.8),A.box(1.8,.9,.12,0,-2.85,.45,b.n4,.7),A.seg([-.9,-3,-.4,.9,-3,-.4],.6);let g=A.build(!0);i.add(g),h.push({o:g,k:E})}let u=td();u.scale.setScalar(2.1),i.add(u);let d=In(220,1,.85,!0);i.add(d);let f=In(700,.35,.85,!0);i.add(f);let p=new os(120,1056350);i.add(p.obj);let _=[[0,40],[2,40],[8,15],[15.5,15],[21.5,50],[60,50]],m=wi(_),y=-24,M=E=>y+m.s(E),v=10.6,T=-17,L=12.5,D=Xt(70,n(70)+.1,o),w=Xt(r,2.4,o),R=(E,A)=>{let g=E-v;if(g<0){let U=ve(1+g/3.4,0,1);return A.lerpVectors(D,w,U*U)}let x=2.4+L*g-4.9*g*g,S=r+T*g,C=n(S);if(x>C)return A.set(S,x,o-g*2);let P=(L+Math.sqrt(L*L+4*4.9*2.4-0))/9.8,O=r+T*P;return A.set(S,Math.max(C,0)+.02,o-g*2)},I=Xt(0,0,0),N=Xt(0,0,0);return{scene:i,p:m,L:e,START:y,x:()=>0,caption:[v-3,v+7],look(E){I.set(0,as,-M(E)),R(E,N);let A=Gi(I,N.clone().add(Xt(0,1.5,0))),g=xe(v-3.2,v-1.6,E)*(1-xe(v+2.6,v+4.2,E)),x=Gi(I,Xt(0,l(0),a)),S=xe(1.5,3.5,E)*(1-xe(5.5,7.5,E));return[ve(A[0],-40,40)*.8*g,ve(A[1],-2,16)*.8*g+ve(x[1],0,14)*.6*S]},update(E,A,g){h.forEach(U=>{let H=(g*.012+U.k/16)%1,F=H<.5,G=F?H*2:(H-.5)*2,k=F?-160+320*G:160-320*G;U.o.position.set(k,l(k)+.2,a+(F?-3.5:3.5))}),R(E,N),u.position.copy(N);let x=E-v,S=x>0&&N.y>n(N.x)+.05;u.rotation.set(0,-Math.PI/2+(x>0?xe(.1,2.1,x)*Math.PI*2:0),S?Math.sin(ve(x/2.2,0,1)*Math.PI)*.35:0,"YXZ");let C=d.geometry.attributes.position.array;for(let U=0;U<220;U++){let H=U<110?v:v+2.55,F=U<110?w:Xt(r+T*2.55,n(r+T*2.55),o-5),G=E-H-j(U)*.15;if(G<0||G>1.6){C[U*3+1]=-100;continue}let k=(U<110?T*.5:T*.7)+(j(U*3)-.5)*10,X=4+j(U*5)*7,J=(j(U*7)-.5)*8;C[U*3]=F.x+k*G,C[U*3+1]=Math.max(F.y+X*G-4.9*G*G,-100),C[U*3+2]=F.z+J*G}d.geometry.attributes.position.needsUpdate=!0;let P=-M(E),O=f.geometry.attributes.position.array;p.begin();for(let U=0;U<700;U++){let H=(j(U)-.5)*60,F=((j(U*3)*30-g*(1.2+j(U*5)))%30+30)%30,G=-110+(j(U*7)*120+A)%120,k=P+G;O[U*3]=H,O[U*3+1]=F,O[U*3+2]=k,U<120&&p.add(H,F,k,0,H,F,k+m.v(E)*.05,.35)}f.geometry.attributes.position.needsUpdate=!0,p.end()}}}function K_(){let i=new oe,t=new oe;i.add(t);let e=new ne,n=(f,p,_,m=b.n3,y=.75)=>{let M=Xt(...f),v=Xt(...p),T=M.distanceTo(v),L=new Te(_,_*.88,T,10);L.translate(0,T/2,0),L.applyQuaternion(new nn().setFromUnitVectors(Xt(0,1,0),v.clone().sub(M).normalize())),L.translate(M.x,M.y,M.z),e.solid(L,m,y,40)};n([-.12,.98,0],[-.16,.52,-.14],.085,b.n4),n([-.16,.52,-.14],[-.15,.1,0],.07,b.n4),n([.12,.98,0],[.15,.54,.12],.085,b.n4),n([.15,.54,.12],[.16,.12,.28],.07,b.n4),e.box(.13,.12,.3,-.15,.06,-.06,b.black,.8),e.box(.13,.03,.3,-.15,0,-.06,b.royal,.6),e.box(.13,.12,.3,.16,.08,.24,b.black,.8);let s=[[.92,.17,.12],[1.05,.16,.11],[1.25,.19,.12],[1.42,.22,.13],[1.5,.12,.09]].map(([f,p,_])=>me(0,f,0,p,_,14,"y"));Je(e,s,b.n3,{op:0,ringOps:[.5,0,0,.4,0],verts:[0,7],vop:.45}),e.box(.36,.05,.26,0,.98,0,b.black,.7),e.box(.03,.48,.02,0,1.2,-.125,b.royal,0);for(let f of[-1,1]){let p=new He(.2,.05,.24);p.rotateZ(-f*.45),p.translate(f*.24,1.47,0),e.solid(p,b.r2,.9)}for(let f of[-1,1])n([f*.22,1.42,0],[f*.26,1.2,-.22],.055,b.n4),n([f*.26,1.2,-.22],[f*.18,1.28,-.5],.048,b.n4),e.box(.06,.07,.07,f*.18,1.28,-.52,b.black,.8),e.box(.05,.08,.2,f*.18,1.33,-.6,b.black,.85),e.box(.052,.02,.16,f*.18,1.37,-.6,b.royal,.7),e.box(.04,.1,.04,f*.18,1.25,-.55,b.black,.7);let r=[];for(let f=0;f<=7;f++){let p=-Math.PI/2+f/7*Math.PI,_=Math.cos(p)*.13+.004;r.push(me(0,1.66+Math.sin(p)*.15,0,_,_*1.08,16,"y"))}Je(e,r,b.n4,{op:0,ringOps:r.map((f,p)=>p===3?.5:0),verts:[4,12],vop:.35}),e.box(.035,.17,.02,0,1.67,-.135,b.white,0),t.add(e.build(!0));let o=kn(.45,.9);o.position.set(0,1.67,-.16),t.add(o);let a=14,l=new ee;l.setAttribute("position",new Ze(new Float32Array(a*2*3),3));let c=[];for(let f=0;f<a-1;f++){let p=f*2;c.push(p,p+1,p+2,p+1,p+3,p+2)}l.setIndex(c);let h=new Wt(l,new se({color:b.royal,side:Ve}));h.frustumCulled=!1,i.add(h);let u=new Ki(new ee().setAttribute("position",new Ze(new Float32Array(a*3),3)),new Sn({color:b.white,transparent:!0,opacity:.8}));u.frustumCulled=!1,i.add(u);let d=[-1,1].map(f=>{let p=kn(1.1,0);return p.position.set(f*.18,1.33,-.75),t.add(p),p});return{g:i,body:t,flashes:d,scarf(f,p){let _=l.attributes.position.array,m=u.geometry.attributes.position.array,y=1.5+ve(p,0,1)*.6;for(let M=0;M<a;M++){let v=M/(a-1),T=.12+v*y,L=Math.sin(f*9-v*6)*.12*v*(.4+p),D=1.5-v*(.5-p*.35)+L*.6,w=.06+Math.sin(f*5-v*4)*.08*v;_[M*6]=w,_[M*6+1]=D+.06,_[M*6+2]=T,_[M*6+3]=w+L*.3,_[M*6+4]=D-.06,_[M*6+5]=T,m[M*3]=w,m[M*3+1]=D+.06,m[M*3+2]=T}l.attributes.position.needsUpdate=!0,u.geometry.attributes.position.needsUpdate=!0}}}function Q_(){let i=_r(726086,90,900,264224,1320042,660548,4),t=new ne,e=520;ls(t,-40,e+40,{masts:!1}),di(t,0,1),di(t,-e,-1);for(let E of[-1,1]){t.box(6,.3,e+80,E*7,.15,-e/2,b.n2,.4);let A=20,g=0;for(;A>-e-20;){let x=16+j(g*3+E)*18,S=18+j(g*5+E)*40,C=E*11,P=E*(25+j(g*7)*10);t.prism([[C,A],[P,A],[P,A-x],[C,A-x]],0,S,g%2?b.n3:b.n2,.7,3.4,.14);let O=[];for(let U=A-2;U>A-x+1;U-=2.2)O.push(C+.02*E,4,U,C+.02*E,S-1,U);t.seg(O,.08),t.box(2.2,.25,x-1,C-E*1.1,4.2,A-x/2,b.royal,.7),A-=x+1.5,g++}}for(let E=-10;E>-e;E-=24){let A=[];for(let g=0;g<=10;g++){let x=g/10;A.push([-11+22*x,14-Math.sin(x*Math.PI)*1.2,E])}t.poly(A,.3)}i.add(t.build(!0));let n=["ARCADE","PLAY","\u6E38\u620F","LEVEL 7","PRESS START","HIGH SCORE","1UP","GG","CONTINUE?","\u5BF9\u6218","COMBO x12","READY"];for(let E=0;E<22;E++){let A=E%2?1:-1,g=-30-E*22-j(E)*8,x=n[E%n.length],S=E%4===1,C=we(S?192:768,S?640:192,(F,G,k)=>{F.fillStyle=ot(b.black,.9),F.fillRect(0,0,G,k),F.strokeStyle=ot(E%3?b.r2:b.white),F.lineWidth=10,F.strokeRect(8,8,G-16,k-16),F.fillStyle=ot(E%3?b.white:b.r2),F.textAlign="center",F.textBaseline="middle",S?(F.font=`700 92px ${ue}`,[...x.replace(/ .*/,"").slice(0,5)].forEach((X,J,q)=>F.fillText(X,G/2,k/2+(J-(q.length-1)/2)*110))):(F.font=`700 ${x.length>8?84:110}px ${ue}`,F.fillText(x,G/2,k/2+6))},{aniso:4}),P=S?3:12,O=S?10:3,U=new Wt(new Qt(P,O),new se({map:C,toneMapped:!1,fog:!0}));U.position.set(A*10.6,S?12:7.6+E%3*5,g),U.rotation.y=-A*Math.PI/2,i.add(U);let H=kn(S?9:14,.12);H.position.copy(U.position).add(Xt(-A*.5,0,0)),i.add(H)}let s=1.75,r=K_();r.g.scale.setScalar(s),i.add(r.g);let o=kn(3.2,.13);o.position.set(0,1.1,.25),r.body.add(o);let a=[0,1,2,3].map(()=>{let E=Z_(r.body);return E.scale.setScalar(s),E.traverse(A=>{A.isSprite&&(A.visible=!1)}),i.add(E),E}),l=new os(80,726086);i.add(l.obj);let c=In(160,.5,.9,!0);i.add(c);let h=new os(60,726086);i.add(h.obj);let u=[[0,30],[2,30],[6.5,6],[13.8,6],[19,42],[60,42]],d=wi(u),f=-24,p=E=>f+d.s(E),_=5.6,m=E=>-p(E),y=1.7,M=[[_,-5.2,9,.3],[_+.13,3,13,.3],[_+.95,5,25,y],[_+4.75,3.6,15,.3],[_+5.05,2.4,38,.3],[_+5.3,1.2,70,.3]].map(([E,A,g,x])=>[E,A,m(E)-g,x]);{let E=M[2][2],A=new ne;A.box(2.6,y,2.6,5,y/2,E,b.n2,.85),A.box(2.9,.12,2.9,5,y,E,b.royal,.8);let g=we(512,128,(S,C,P)=>{S.fillStyle=ot(b.black),S.fillRect(0,0,C,P),S.fillStyle=ot(b.white),S.font=`700 64px ${ue}`,S.textAlign="center",S.textBaseline="middle",S.fillText("TOKENS",C/2,P/2+4)}),x=new Wt(new Qt(2.2,.55),new se({map:g,toneMapped:!1}));x.position.set(5,y*.62,E+1.31),i.add(x),i.add(A.build(!0))}let v=.11;function T(E,A){if(E<M[0][0])return null;for(let g=M.length-1;g>=0;g--){let[x,S,C]=M[g];if(E>=x){let P=M[g][3];if(g===M.length-1)return E<x+.12?A.set(S,P,C):null;let[O,U,H,F]=M[g+1];if(E>O-v){let k=xe(O-v,O,E);return A.set(Pn(S,U,k),Pn(P,F,k),Pn(C,H,k))}let G=xe(x,x+.35,E);return A.set(S+(g===1?.8*G:0),P,C-(g===1?1.6*G:0))}}return null}let L=_+1.85,D=_+3.9,w=[];for(let E=0,A=L+.12;A<D;A+=.085,E++)w.push({t:A,c:E%3===0,s:E%2?1:-1,u:(j(E*3)-.5)*1.3,v:.18+j(E*5)*.55,done:!1});let R=Xt(0,0,0),I=Xt(0,0,0),N=E=>E<_+1.15?0:E<L?-xe(_+1.15,L-.1,E)*Math.PI:E<D+.2?-Math.PI:-Math.PI-xe(D+.2,D+.6,E)*Math.PI;return{scene:i,p:d,L:e,START:f,x:()=>0,caption:[_+.6,_+7],hits:w,look(E){if(I.set(0,as,m(E)),!T(E,R))return[0,0];let g=Gi(I,R.clone().add(Xt(0,1.2*s,0))),x=xe(_-.2,_+.4,E)*(1-xe(_+5,_+6.2,E));return[ve(g[0],-30,30)*.7*x,ve(g[1],-4,6)*.5*x]},update(E,A,g){let x=T(E,R);r.g.visible=!!x;let S=M.some(([O],U)=>U>0&&E>O-v&&E<O);x&&(r.g.position.copy(R),r.g.rotation.y=N(E),r.body.visible=!S),r.scarf(g,S?1:E>L&&E<D?.25:.5),a.forEach((O,U)=>{O.userData.set(0)}),l.begin();let C=c.geometry.attributes.position.array,P=0;for(M.forEach(([O,U,H,F],G)=>{if(!G)return;let[,k,X,J]=M[G-1],q=E-(O-v);if(q<0||q>.45)return;let tt=1-xe(.02,.4,q);for(let W=0;W<4;W++){let nt=(W+1)/5,bt=a[W];bt.userData.used===G&&q>.6||(bt.position.set(Pn(k,U,nt),Pn(J,F,nt),Pn(X,H,nt)),bt.rotation.y=N(O-v),bt.userData.set(tt*tt*(.15+nt*.4)))}for(let W of[.6,1.1,1.5])l.add(k,W*s+J,X,0,U,W*s+F,H,tt*.95);for(let W=0;W<40&&P<160;W++,P++){let nt=j(W+G*50);C[P*3]=Pn(k,U,nt)+(j(W*3)-.5)*.8,C[P*3+1]=Pn(J,F,nt)+.3+j(W*7)*2.2+q*.8,C[P*3+2]=Pn(X,H,nt)+(j(W*5)-.5)*.8}});P<160;P++)C[P*3+1]=-100;c.geometry.attributes.position.needsUpdate=!0,l.end(),h.begin(),I.set(0,as,m(E)),r.flashes.forEach(O=>{O.material.opacity=0});for(let O of w){let U=E-(O.t-.09);if(U<0||U>.09)continue;let H=r.flashes[O.s>0?1:0];H.material.opacity=1,H.scale.setScalar(.9+j(O.t*10)*.6);let F=Xt(O.s*.18,1.33,-.75).multiplyScalar(s).applyAxisAngle(Xt(0,1,0),N(E)).add(R),G=Xt(I.x+O.u*.9,I.y-.2+O.v*.5,I.z-1.3),k=U/.09,X=F.clone().lerp(G,Math.max(0,k-.25)),J=F.clone().lerp(G,k);h.add(X.x,X.y,X.z,.2,J.x,J.y,J.z,1)}h.end()}}}function j_(){let i=new oe,t=new ne;As(t,[[0,.35,-7.5],[5.2,.1,3.2],[3.2,.1,4.2],[-3.2,.1,4.2],[-5.2,.1,3.2]],.5,b.n3,.85),Je(t,[me(0,.4,-6.6,.05,.05,8,"z"),me(0,.55,-3,.9,.55,8,"z"),me(0,.55,2.4,1.1,.6,8,"z"),me(0,.4,4.2,.8,.4,8,"z")],b.n4,{op:0,ringOps:[0,.5,.5,.7],verts:[0,2,6],vop:.6}),Je(t,[me(0,.9,-3.2,.05,.05,10,"z"),me(0,1.15,-2.2,.48,.36,10,"z"),me(0,1.1,-.6,.5,.36,10,"z"),me(0,.95,.4,.2,.1,10,"z")],b.black,{op:0,ringOps:[0,.6,.6,0],verts:[2],vop:.6});for(let n of[-1,1]){let s=n*2.6;Je(t,[me(s,.3,-1.6,.35,.35,12,"z"),me(s,.3,-1,.62,.62,12,"z"),me(s,.3,3.6,.62,.62,12,"z"),me(s,.3,4.4,.5,.5,12,"z")],b.n2,{op:0,ringOps:[.6,.4,.4,.8],verts:[0,3,6,9],vop:.5}),t.solid(new Te(.08,.1,3.2,8).rotateX(Math.PI/2).translate(s,.75,-3),b.n4,.8),t.box(.12,.08,2.6,n*3.9,.16,2.4,b.royal,.5),As(t,[[n*5,.12,2.7],[n*5.1,1.2,3.6],[n*5.1,1.2,4.1],[n*5,.12,4.1]],.08,b.n4,.7)}i.add(t.build(!0));let e=[-1,1].map(n=>{let s=kn(3.2,.9);return s.position.set(n*2.6,.3,4.7),i.add(s),s});return{g:i,glows:e,guns:[Xt(-2.6,.75,-4.7),Xt(2.6,.75,-4.7)]}}function ty(){let i=_r(660032,200,2400,132122,1713008,726086,10),t=new ne,e=560;ls(t,-40,e+40,{}),di(t,0,1),di(t,-e,-1);let n=In(900,2.2,.9,!0);{let E=n.geometry.attributes.position.array;for(let A=0;A<900;A++){let g=j(A)*Math.PI*2,x=.06+j(A*3)*1.3,S=3600;E[A*3]=Math.cos(g)*Math.cos(x)*S,E[A*3+1]=Math.sin(x)*S,E[A*3+2]=Math.sin(g)*Math.cos(x)*S-600}n.material.fog=!1}i.add(n);{let E=new ne,A=Xt(900,820,-3e3);E.solid(new sn(300,32,20).translate(A.x,A.y,A.z),b.n3,0),E.poly(me(A.x,A.y,A.z,300,300,64,"z"),.6,!0);for(let x of[430,470,520]){let S=me(0,0,0,x,x*.22,96,"z").map(([C,P])=>{let U=C*Math.cos(-.3)-P*Math.sin(-.3),H=C*Math.sin(-.3)+P*Math.cos(-.3);return[A.x+U,A.y+H,A.z+120]});E.poly(S,x===470?.55:.3,!0)}let g=E.build(!1);i.add(g)}let s=[];for(let E=0;E<46;E++){let A=-.9+j(E)*1.5,g=700+j(E*3)*900,x=Math.sin(A)*g+120,S=-Math.cos(A)*g-300,C=120+j(E*5)*380,P=E%4;if(P===0){Je(t,[me(x,0,S,14,14,10,"y"),me(x,C*.85,S,6,6,10,"y"),me(x,C,S,.5,.5,10,"y")],b.n3,{op:0,ringOps:[0,.4,0],verts:[0,5],vop:.6});for(let O of[.35,.55,.72]){let U=C*O;t.solid(new Te(22-O*12,18-O*10,5,16).translate(x,U,S),b.n4,.6)}}else if(P===1){let O=34+j(E*7)*20,U=0;for(let H=0;H<4;H++){let F=C/4;t.prism([[x-O,S-O],[x+O,S-O],[x+O,S+O],[x-O,S+O]],U,U+F,H%2?b.n2:b.n3,.55,8,.12),U+=F,O*=.74}}else if(P===2){t.solid(new sn(40+j(E)*30,20,10,0,Math.PI*2,0,Math.PI/2).translate(x,0,S),b.n3,0);let O=40+j(E)*30;for(let U=1;U<5;U++)t.poly(me(x,O*Math.sin(U/5*Math.PI/2),S,O*Math.cos(U/5*Math.PI/2),O*Math.cos(U/5*Math.PI/2),24,"y"),.35,!0);for(let U=0;U<8;U++){let H=[];for(let F=0;F<=8;F++){let G=F/8*Math.PI/2;H.push([x+Math.cos(U*Math.PI/4)*Math.cos(G)*O,Math.sin(G)*O,S+Math.sin(U*Math.PI/4)*Math.cos(G)*O])}t.poly(H,.3)}}else t.prism([[x-18,S-10],[x+18,S-10],[x+12,S+10],[x-12,S+10]],0,C,b.n2,.6,12,.14),t.seg([x,C,S,x,C+60,S],.7);s.push([x,S,C])}for(let E=0;E<16;E++){let A=s[E*2],g=s[E*2+1];if(!A||!g)continue;let x=Math.min(A[2],g[2])*(.3+j(E)*.3);t.poly([[A[0],x,A[1]],[g[0],x,g[1]]],.5),t.poly([[A[0],x+4,A[1]],[g[0],x+4,g[1]]],.3)}for(let E=0;E<70;E++){let A=E%3?-1:1,g=A*(14+j(E*3)*70),x=20-j(E*5)*(e+80),S=.8+j(E)*3.5;t.prism(Array.from({length:6},(C,P)=>[g+Math.cos(P*1.05+E)*S,x+Math.sin(P*1.05+E)*S*.8]),0,S*.7,b.n3,.6)}i.add(t.build(!0));let r=In(260,5,.9,!0);r.material.fog=!1,i.add(r);let o=ed(),a=new oe;a.add(o.rig),o.rig.scale.setScalar(2.1),a.rotation.y=Math.PI/2,i.add(a);let l=j_();l.g.children.forEach(E=>E.scale.setScalar(1.35)),l.guns.forEach(E=>E.multiplyScalar(1.35)),i.add(l.g);let c=new os(80,660032);i.add(c.obj),c.obj.material.fog=!1;let h=In(40,2.6,1,!0);i.add(h);let u=[[0,30],[2,30],[7,9],[17,9],[22,44],[60,44]],d=wi(u),f=-24,p=E=>f+d.s(E),_=-26,m=-(p(0)+230),y=o.SPEED*1.5,M=9.4,v=E=>p(M+E),T=rd([[0,-4,26,-70],[.6,-1.5,15,12],[1.4,1,12,80],[2.4,2,14,190],[3.4,14,26,300],[4.6,70,70,400],[6.2,160,140,470]].map(([E,A,g,x])=>[E,Xt(A,g,-(v(E)+x))])),L=E=>-xe(2.4,3.8,E)*1.05+Math.sin(E*2.2)*.06,D=[];for(let E=0;E<16;E++)D.push(.9+E*.1);let w=Xt(0,0,0),R=Xt(0,0,0),I=Xt(0,0,0),N=Xt(0,0,0);return{scene:i,p:d,L:e,START:f,x:()=>0,caption:[3.5,15],look(E){I.set(0,as,-p(E)),N.set(_,8,m+y*E);let A=Gi(I,N),g=xe(1.5,3.5,E)*(1-xe(M-.3,M+.8,E))+xe(M+3.6,M+5,E)*(1-xe(M+7.5,M+9,E));T(E-M,w);let x=Gi(I,w),S=xe(M+.5,M+1.1,E)*(1-xe(M+3.4,M+4.6,E));return[ve(A[0],0,40)*.75*g+ve(x[0],-25,25)*.6*S,ve(A[1],-2,10)*.6*g+ve(x[1],0,16)*.6*S]},update(E,A,g){a.position.set(_,0,m+y*E),o.step(E,Math.sin(E*(Math.PI*4/o.T))*.07);let x=r.geometry.attributes.position.array;for(let P=0;P<260;P++){let O=s[P*7%s.length],U=s[(P*7+5)%s.length],H=(g*(.02+j(P)*.03)+j(P*3))%1,F=Math.min(O[2],U[2])*(.2+j(P*5)*.4);x[P*3]=Pn(O[0],U[0],H),x[P*3+1]=F+Math.sin(H*Math.PI)*20,x[P*3+2]=Pn(O[1],U[1],H)}r.geometry.attributes.position.needsUpdate=!0;let S=E-M;l.g.visible=S>-.2&&S<8,l.g.visible&&(T(S,w,R),l.g.position.copy(w),Jh(l.g,R,L(S)),l.glows.forEach(P=>{P.material.opacity=.8+Math.sin(g*40)*.15})),c.begin();let C=h.geometry.attributes.position.array;D.forEach((P,O)=>{let U=S-P;if(U<0||U>1.2){C[O*3+1]=-500;return}T(P,w,R);let H=R.clone().normalize(),F=l.guns[O%2].clone(),G=new gn;Jh(G,R,L(P)),F.applyQuaternion(G.quaternion).add(w);let k=F.clone().addScaledVector(H,420*U),X=F.clone().addScaledVector(H,Math.max(0,420*U-22));c.add(X.x,X.y,X.z,.15,k.x,k.y,k.z,1),C[O*3]=k.x,C[O*3+1]=k.y,C[O*3+2]=k.z});for(let P=D.length;P<40;P++)C[P*3+1]=-500;c.end(),h.geometry.attributes.position.needsUpdate=!0}}}Object.assign(Kh,{airport:Y_,bakery:$_,slopes:J_,arcade:Q_,galaxy:ty});var yr={aviation:"airport",baking:"bakery",skiing:"slopes",starwars:"galaxy",gaming:"arcade"},ey=3.4,Qh=6,ny=.35;function od({renderer:i,camera:t,world:e,train:n,ui:s,stops:r,interests:o,zStop:a,onArrive:l}){let c=r.length-1,h=c-1,u=Z0(),d=new fn(60,1,.05,20),f=new xn,p=new or(-1,1,1,-1,0,1),_=new Wt(new Qt(2,2),new se({color:0,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}));f.add(_);let m={},y=k=>m[k]||(m[k]=Kh[k]()),M=o.map(k=>k.id).filter(k=>yr[k]),v=null,T=0,L=!1,D=new Set;function w(){let k=$n(h),X=k-Es.out,J=a(h),q=J+Qh-X+14;return{kind:"depart",world:!0,p:wi([[0,0],[.01,0],[10.4,72],[40,72]]),START:0,end:W=>W>q,hold:{at:.005,kind:"action",text:"Start the train"},fadeOut:W=>Cn((W-q+9)/8),trainZ:W=>J-W,next:"TUNNEL"}}function R(){let k=$n(c),X=k+Es.back,J=a(c),q=X+22-Qh,tt=q-J,W=64,nt=W*W/(2*tt),bt=W/nt;return{kind:"arrive",world:!0,p:{v:xt=>Math.max(0,W-nt*xt),s:xt=>xt>=bt?tt:W*xt-.5*nt*xt*xt,T:bt},START:0,end:()=>!1,trainZ:xt=>q-xt,T:bt,stopped:!1,next:"THE END"}}function I(k){let X=y("tunnel");return{kind:"tunnel",sc:X,p:X.p,START:0,end:(J,q)=>q>2.3,fadeOut:(J,q)=>Cn((q-2)/.3),next:k}}function N(){let k=y("junction"),X=M.slice(0,3),J=X.map(q=>o.find(tt=>tt.id===q).track);return k.configure(J),{kind:"junction",sc:k,p:null,START:-22,opts:X,names:J,end:q=>q>k.L+28,fadeOut:q=>Cn((q-k.L-10)/16),hold:{at:k.hold.at,kind:"pick"},next:"JUNCTION"}}function E(k){let X=y(yr[k]),J=o.find(q=>q.id===k);return{kind:"scene",id:k,it:J,sc:X,p:X.p,START:X.START,hold:X.hold||null,end:q=>q>X.L+28,fadeOut:q=>Cn((q-X.L-10)/16),next:J.track.toUpperCase()}}function A(){if(!M.length)return[I("THE END"),R()];if(M.length===1){let k=M[0];return M=[],[I(g(k).toUpperCase()),E(k)]}return[I("JUNCTION"),N()]}let g=k=>o.find(X=>X.id===k).track,x=[];function S(k){v=k,v.t=0,L=!v.hold,D=new Set,v.p==null&&v.sc&&(v.p=v.sc.p),u.clearHits(),s.prompt(null),s.choice(null),s.icap(null);let X=u.state;v.kind==="junction"?(X.options=v.names,X.pick=null,X.routeTitle="ROUTE \xB7 JUNCTION",X.routeNote="SELECT A TRACK",s.led("Junction ahead: choose a track")):v.kind==="scene"?(X.options=[],X.routeTitle=`ROUTE \xB7 ${v.it.track.toUpperCase()}`,X.routeNote=v.it.h.toUpperCase(),s.led(`${v.it.track} line`)):v.kind==="depart"?(X.options=[],X.routeTitle="ROUTE \xB7 WATERLOO",X.routeNote="DEPARTURE",s.led(`${r[h].name}: departure`)):v.kind==="tunnel"?(X.options=[],s.led(v.next?`Tunnel \xB7 next: ${v.next}`:"Tunnel")):v.kind==="arrive"&&(X.options=[],X.routeTitle="ROUTE \xB7 THE END",X.routeNote="ARRIVING",s.led(`Now arriving: ${r[c].name}`)),X.next=v.next||"";let J=v.p?Math.max(...[0,2,4,8,12,16,20,24].map(q=>v.p.v(q))):0;if(X.limit=Math.max(30,Math.ceil(J*3.6/10)*10+20),v.sc&&v.sc.scene&&!v.compiled){try{i.compile(v.sc.scene,t)}catch{}v.compiled=!0}}function C(){if(!x.length)if(v.kind==="depart")x=[I("JUNCTION"),N()];else if(v.kind==="junction"){let k=v.opts[v.pick];M=M.filter(X=>X!==k),x=[I(g(k).toUpperCase()),E(k)]}else v.kind==="scene"&&(x=A());x.length&&S(x.shift())}function P(){!v||!v.hold||L||v.hold.kind!=="pick"&&(L=!0,s.prompt(null))}function O(k){!v||v.kind!=="junction"||L||k<0||k>=v.opts.length||(v.pick=k,L=!0,v.sc.choose(k),u.state.pick=k,u.state.routeNote=`ROUTE SET: ${v.names[k].toUpperCase()}`,s.choice(null),s.led(`Route set: ${v.names[k]}`),y(yr[v.opts[k]]),y("tunnel"))}let U=new Un(0,0,0,"YXZ"),H=0,F=60;function G(k,X,J){if(T+=k,!v)return;let q=v.hold;q&&!L&&v.t+k>=q.at?v.t<q.at&&(v.t=q.at,q.kind==="pick"?s.choice(v.names,O):s.prompt(q.text,P)):v.t+=k;let tt=v.t,W=v.p,nt=v.START+W.s(tt),bt=W.v(tt),ft=W.v(tt+.25)-bt,xt=u.state;xt.speed=bt,xt.notch=ft>.05?ln(Math.round(ft*6),1,5):0,xt.brake=ft<-.05?ln(Math.round(-ft*5),1,4):bt<.3?6:0,xt.signal=v.kind==="junction"&&!L?"STOP":"CLEAR",xt.progress=v.kind==="junction"?ln((nt+22)/(v.sc.L*.5),0,1):.5,s.speed(bt);let At,it=0,yt=[0,0],pt=0;if(v.world){At=e.scene;let vt=v.trainZ(nt);if(n.group.position.z=vt,n.shell.visible=!1,n.inside.mySeat.visible=!1,n.group.visible=!1,t.position.set(0,ey,vt+Qh),v.kind==="arrive"){let Et=v.T-tt;yt=[-10*Cn((3-Et)/3),4*Cn((3-Et)/3)],tt>=v.T&&!v.stopped&&(v.stopped=!0,l())}}else{let vt=v.sc;At=vt.scene;let Et=vt.x(nt),Ht=vt.x(nt+.5)-vt.x(nt-.5);if(it=-Math.atan(Ht),t.position.set(Et,as,-nt),yt=vt.look(tt,nt),yt=[ln(yt[0],-24,24),ln(yt[1],-8,16)],vt.update(tt,nt,T),vt.hits)for(let wt of vt.hits)!D.has(wt)&&tt>=wt.t&&(D.add(wt),wt.c!==!1&&u.hit(wt.u,wt.v,T));if(v.kind==="scene"){let[wt,Z]=vt.caption||[0,0];s.icap(tt>wt&&tt<Z?v.it:null)}}v.fadeOut&&(pt=Math.max(pt,v.fadeOut(nt,tt))),pt=Math.max(pt,1-Cn(tt/ny)),v.kind==="depart"&&(pt=Math.max(v.fadeOut(nt,tt),1-Cn(T/.8)));let at=t.aspect;F=at<.9?78:at<1.3?68:58,Math.abs(t.fov-F)>.001&&(t.fov=F,t.updateProjectionMatrix()),d.fov=F,d.aspect=at,d.updateProjectionMatrix();let ut=Hn.degToRad(yt[0]),Ot=Hn.degToRad(yt[1]-1.5);if(U.set(Ot,it+ut,0),t.quaternion.setFromEuler(U),U.set(Ot,ut,0),d.quaternion.setFromEuler(U),window.__eyeOff){let vt=window.__eyeOff;t.position.x+=vt[0],t.position.y+=vt[1],t.position.z+=vt[2],U.set(Hn.degToRad(vt[3]),Hn.degToRad(vt[4]||0),0),t.quaternion.setFromEuler(U),u.root.visible=!1}t.updateMatrixWorld(!0),v.world&&e.update(X,k,t),Zl(i,At,t),i.autoClear=!1,pt>.001&&(_.material.opacity=ln(pt,0,1),i.render(f,p)),i.clearDepth(),u.update(T),i.render(u.scene,d),i.autoClear=!0,H=bt,v.end(nt,tt)&&C()}return{start(){T=0,M=o.map(k=>k.id).filter(k=>yr[k]),x=[],S(w())},cab:u,frame:G,release:P,choose:O,holding:()=>!!(v&&v.hold&&!L&&v.t>=v.hold.at),holdKind:()=>v&&v.hold?v.hold.kind:null,seg:()=>v,debug(k,X,J){if(T=5,x=[],k==="depart")S(w());else if(k==="arrive")S(R());else if(k==="tunnel")S(I("JUNCTION"));else if(k==="junction")S(N()),J!=null&&J!==""&&(v.t=v.hold.at,O(parseInt(J,10)));else{let q=Object.keys(yr).find(tt=>yr[tt]===k);S(E(q)),v.hold&&J==="go"&&(v.t=v.hold.at,L=!0)}v.hold&&!L&&X>=v.hold.at?(v.t=v.hold.at,v.hold.kind==="pick"?s.choice(v.names,O):s.prompt(v.hold.text,P)):v.t=X}}}var Ge=(i,t,e)=>new $(i,t,e),Vn=i=>$n(i)-Rt.DOOR_Z,jl=Ge(-.82,2.5,So+.12),cd=Ge(-5,2.44,So-1.6),iy=Ge(-2,2.4,0),sy=[[0,Ge(6.2,2.77,Rt.DOOR_Z+.4),Ge(-2,2.4,Rt.DOOR_Z)],[.2,Ge(2.6,2.77,Rt.DOOR_Z),Ge(-6,2.55,Rt.DOOR_Z)],[.34,Ge(1,2.8,Rt.DOOR_Z),Ge(-.4,2.7,Rt.DOOR_Z-6)],[.47,Ge(.15,2.8,50),Ge(0,2.68,40)],[.64,Ge(0,2.8,47.2),Ge(-.2,2.6,38)],[.82,Ge(-.3,2.7,So+.5),Ge(-3.5,2.55,So-1.8)],[1,jl.clone(),cd.clone()]],ad=Ge(6.2,2.77,.4),ld=Ge(-12,2.5,-4.5);function hS({root:i,stops:t,interests:e=[],onExit:n,debug:s}){Wh(t);let r=t.length,o=r-1;A0(t);let a=ry(i,t),l=q0(t[0].name,t[o].name),c=new Bl({antialias:!0,powerPreference:"high-performance"}),h=Math.min(window.devicePixelRatio||1,2);c.setPixelRatio(h),c.setSize(i.clientWidth,i.clientHeight),c.toneMapping=Yn,c.outputColorSpace=mn,c.localClippingEnabled=!0,c.domElement.className="t3-gl",i.insertBefore(c.domElement,i.firstChild);let u=new fn(55,i.clientWidth/i.clientHeight,.12,12e3),d=w0(),f=G0(t),p=L0();f.scene.add(p.group),f.scene.add(u);let _=o-1,m=1/0,y=od({renderer:c,camera:u,world:f,train:p,ui:a,stops:t,interests:e,zStop:Vn,onArrive:()=>{D=o,a.led(t[o].name),a.route(o,o),a.card(o,null)}}),M="hall",v=0,T=0,L=!1,D=0,w=null,R=!1,I=0,N=0,E=55,A=null,g=0,x=1/0,S=!1,C=!1,P=!1,O=1/0,U=()=>u.aspect<.9?75:60,H=Vn(0)+360;function F(){let et=u.aspect;u.fov=et<.9?68:55,u.updateProjectionMatrix();let Q=Math.atan(Math.tan(Hn.degToRad(u.fov/2))*et),gt=ln((Ke.BOARD_W/2+.8)/Math.tan(Q)/.66,29,62);N=Ke.BOARD_Z+gt,I=Math.min(N+40,37.5),E=u.fov}function G(){let et=u.position.z,Q=Math.atan2(Ke.BOARD_Y-.4-1.7,et-Ke.BOARD_Z)*180/Math.PI;A=W0(et,Q,ad,ld),H=Vn(0)+360,k(0),p.shell.visible=!0,p.inside.mySeat.visible=!0,p.group.position.z=H,f.setWell(!0)}function k(et){p.setDoor(et),f.setGate(et)}function X(et,Q=0){M=et,v=Q,a.phase(et)}let J=Ge(0,0,0),q=Ge(0,0,0);function tt(et,Q){let gt=0;for(;gt<et.length-2&&Q>et[gt+1][0];)gt++;let Mt=et[Math.max(0,gt-1)],lt=et[gt],ht=et[gt+1],St=et[Math.min(et.length-1,gt+2)],Y=ln((Q-lt[0])/(ht[0]-lt[0]),0,1),_t=mt=>{let Nt=Mt[mt],Pt=lt[mt],Dt=ht[mt],qt=St[mt],_e=Y*Y,Lt=_e*Y;return Ge(.5*(2*Pt.x+(-Nt.x+Dt.x)*Y+(2*Nt.x-5*Pt.x+4*Dt.x-qt.x)*_e+(-Nt.x+3*Pt.x-3*Dt.x+qt.x)*Lt),.5*(2*Pt.y+(-Nt.y+Dt.y)*Y+(2*Nt.y-5*Pt.y+4*Dt.y-qt.y)*_e+(-Nt.y+3*Pt.y-3*Dt.y+qt.y)*Lt),.5*(2*Pt.z+(-Nt.z+Dt.z)*Y+(2*Nt.z-5*Pt.z+4*Dt.z-qt.z)*_e+(-Nt.z+3*Pt.z-3*Dt.z+qt.z)*Lt))};return[_t(1),_t(2)]}function W(et){let Q=ln(et/10,50,89),gt=ln(Q/16,3.2,5.5),Mt=ln(Q/13,4.2,6.8),lt=.5*Q*gt,ht=.5*Q*Mt;if(lt+ht>et){let St=Math.sqrt(2*et/(gt/Q+Mt/Q));return{D:et,vmax:St,ta:gt*St/Q,td:Mt*St/Q,tc:0,total:(gt+Mt)*St/Q}}return{D:et,vmax:Q,ta:gt,td:Mt,tc:(et-lt-ht)/Q,total:gt+Mt+(et-lt-ht)/Q}}function nt(et,Q){let{vmax:gt,ta:Mt,td:lt,tc:ht}=et;if(Q<=0)return 0;if(Q<Mt)return .5*gt/Mt*Q*Q;let St=.5*gt*Mt;if(Q<Mt+ht)return St+gt*(Q-Mt);let Y=Math.min(Q-Mt-ht,lt);return St+gt*ht+gt*Y-.5*gt/lt*Y*Y}function bt(et,Q){let{vmax:gt,ta:Mt,td:lt,tc:ht}=et;return Q<=0?0:Q<Mt?gt*Q/Mt:Q<Mt+ht?gt:Math.max(0,gt*(1-(Q-Mt-ht)/lt))}function ft(et){if(w||M!=="ride"||et!==D+1||et>o)return;let Q=Math.abs(Vn(et)-Vn(D)),gt=W(Q);w={from:D,to:et,p:gt,t:0,arriving:!1},a.card(null),a.pins(null),a.route(D,et),a.led(`Next stop: ${t[et].name}`)}function xt(){let et=t[D];a.led(et.name),a.card(D,D<o?t[D+1]:null,D===_?"Into the driver\u2019s cab \u2192":null),a.route(D,D),a.pins(f.pins(D).length?(et.facts||[]).slice(0,f.pins(D).length):null)}let At=performance.now(),it=0,yt=0,pt=Ge(0,0,0),at=d.gates.slot.clone().add(Ge(0,0,Ke.GATE_Z));function ut(et){if(R)return;let Q=Math.min(.05,(et-At)/1e3);At=et;let gt=L?0:Q;T+=gt,v+=gt;let Mt=d.scene;if(M==="hall")u.position.set(0,1.7,I),q.set(0,Ke.BOARD_Y-.4,Ke.BOARD_Z),u.lookAt(q),v>.4&&!a.flapped&&(d.board.flap(T),a.flapped=!0),v>2&&(G(),X("gate"));else if(M==="gate"){g<A.tStop?g=Math.min(A.tStop,g+gt):T>=x+2.6&&(g+=gt);let ht=g<A.tStop?g-A.tStop:x===1/0?0:T-x,St=A.at(g),Y=St.s>=A.sCut;if(!S&&g>=A.tStop-.9&&A.tStop<A.T&&(S=!0,l.show(!0,!1,T),a.prompt("Insert your ticket",()=>Et())),Y)Mt=f.scene,u.position.copy(_0(St.pos)),q.copy(y0(St.dir)).add(u.position);else{u.position.set(St.pos.x,St.pos.y,St.pos.z+Ke.Z0);let mt=fi((ht+1.4)/1.2)*(1-fi((ht-2.2)/1));pt.copy(at).sub(u.position).normalize(),q.copy(St.dir).lerp(pt,(u.aspect<.9?.95:.5)*mt).normalize().add(u.position)}u.lookAt(q);let _t=Y?k0(E,U(),fi((St.s-A.sCut)/Math.max(1,A.sEsc-A.sCut))):E;Math.abs(u.fov-_t)>1e-4&&(u.fov=_t,u.updateProjectionMatrix()),d.gates.open(x===1/0?0:Cn((ht-1.3)/.7)),p.group.position.z=H,St.done&&X("platform")}if(M==="platform"||M==="board"){if(Mt=f.scene,M==="platform"){let St=ln((v-2.3)/8.6,0,1);H=Vn(0)+360*Math.pow(1-St,3);let Y=H;u.position.copy(ad);let _t=Ge(1.2,2.1,70),mt=fi((v-1.7)/1.6);J.lerpVectors(ld,_t,mt),J.lerp(iy,fi((22-Y)/34)),u.lookAt(J),v>2.3+8.6+.2&&k(Cn((v-2.3-8.6-.2)/1.2)),v>2.3+8.6+1.5&&!C&&(C=!0,a.prompt("Board the train",()=>Ht()))}else{H=Vn(0),k(v<4?1:1-Cn((v-5.2)/1));let lt=O===1/0?.82*fi(v/5.2):.82+.18*fi((T-O)/1.6);v>5.3&&!P&&(P=!0,a.prompt("Take a seat",()=>wt()));let[ht,St]=tt(sy,lt);p.shell.visible=lt<.5,p.inside.mySeat.visible=lt<.9,u.position.set(ht.x,ht.y,ht.z+H),u.lookAt(St.x,St.y,St.z+H),T-O>1.8&&(X("ride"),f.setWell(!1),D=0,a.led(`Next stop: ${t[1].name}`),a.rideIn(),vt=L?1/0:T+1.4)}p.group.position.z=H}if(M==="ride"){Mt=f.scene,!w&&D===0&&T>=vt&&(vt=1/0,ft(1));let lt=0;if(w){w.t+=gt;let St=nt(w.p,w.t);lt=bt(w.p,w.t),H=Vn(w.from)-St,w.p.total-w.t<5&&!w.arriving&&(w.arriving=!0,a.led(`Now arriving: ${t[w.to].name}`)),w.t>=w.p.total&&(D=w.to,H=Vn(D),w=null,xt())}p.group.position.z=H,p.shell.visible=!1,p.inside.mySeat.visible=!1,u.position.set(jl.x,jl.y,jl.z+H),J.copy(cd),J.z+=H;let ht=Math.abs(H-Vn(0));J.y+=1.5*Cn((ht-60)/160)*(1-Cn((ht-380)/260)),u.lookAt(J),a.speed(lt),T>=m&&(m=1/0,X("cab"),a.card(null),a.pins(null),a.route(_,o),a.fade(!1),y.start())}if(M==="cab"){y.frame(gt,T,i),Ot(Q),st=requestAnimationFrame(ut);return}if(p.inside.update(T),Mt===d.scene?d.update(T,gt):f.update(T,gt,u),Zl(c,Mt,u),(M==="hall"||M==="gate"||M==="platform"||M==="board")&&(u.updateMatrixWorld(),l.update(u,T),l.visible()&&(c.autoClear=!1,c.clearDepth(),c.render(l.scene,u),c.autoClear=!0)),M==="ride"&&!w&&a.pinsOn()){let lt=i.clientWidth,ht=i.clientHeight;a.placePins(f.pins(D).map(St=>(pt.copy(St).project(u),pt.z<1&&Math.abs(pt.x)<.96&&Math.abs(pt.y)<.92?[(pt.x+1)/2*lt,(1-pt.y)/2*ht]:null)))}Ot(Q),st=requestAnimationFrame(ut)}function Ot(et){yt++,!L&&yt>30&&(et>.034?it++:it=Math.max(0,it-1),it>40&&h>1&&(h=Math.max(1,h-.25),c.setPixelRatio(h),it=0))}let vt=1/0;function Et(){M!=="gate"||x!==1/0||(a.prompt(null),x=T,l.gate({t0:T,slot:at,dir:Ge(0,-.14,-1).normalize(),up:Ge(0,1,0)}))}function Ht(){M==="platform"&&(a.prompt(null),l.show(!1,!1,T),X("board"))}function wt(){M!=="board"||O!==1/0||(a.prompt(null),O=T)}function Z(){M!=="ride"||w||m!==1/0||(D===_?(m=T+.7,a.card(null),a.pins(null),a.fade(!0)):D<_&&ft(D+1))}let de=0,Ct=0;function Jt(et){if(M==="ride"){if(et.preventDefault(),w||performance.now()<Ct){de=0;return}de+=et.deltaY*(et.deltaMode===1?16:1),de>60?(de=0,Ct=performance.now()+900,Z()):de<0&&(de=0)}}i.addEventListener("wheel",Jt,{passive:!1});let Tt=null,ae=null;i.addEventListener("touchstart",et=>{let Q=et.touches[0];ae=Q.clientX,Tt=Q.clientY},{passive:!0}),i.addEventListener("touchend",et=>{if(ae==null||M!=="ride")return;if(et.target&&et.target.closest&&et.target.closest("button,a,.t3-card")){ae=Tt=null;return}let Q=et.changedTouches[0],gt=Q.clientX-ae,Mt=Q.clientY-Tt;ae=Tt=null,(Math.abs(gt)>Math.abs(Mt)?-gt:-Mt)>50&&Z()},{passive:!0});function Ut(et){if(et.key==="Escape"){et.preventDefault(),B();return}let Q=et.target&&et.target.closest&&et.target.closest("button,a");M==="ride"?["ArrowRight","ArrowDown","PageDown"," "].includes(et.key)&&!(Q&&et.key===" ")&&(et.preventDefault(),Z()):M==="cab"&&/^[1-3]$/.test(et.key)&&(et.preventDefault(),y.choose(parseInt(et.key,10)-1)),(et.key==="Enter"||et.key===" "&&M==="cab")&&!Q&&a.act()&&et.preventDefault()}i.addEventListener("keydown",Ut);function zt(){let et=i.clientWidth,Q=i.clientHeight;u.aspect=et/Q,c.setSize(et,Q),M==="hall"||M==="gate"?F():(u.fov=U(),u.updateProjectionMatrix())}window.addEventListener("resize",zt);function V(){At=performance.now()}document.addEventListener("visibilitychange",V),a.on({next:Z,exit:()=>B(),ledText:et=>p.inside.setLed(et)});function B(){n&&n()}if(F(),u.position.set(0,1.7,I),u.lookAt(0,Ke.BOARD_Y,Ke.BOARD_Z),a.phase("hall"),s){window.__dbg={world:f,hall:d,train:p,cabRide:y,camera:u},window.__trainInfo=()=>({calls:c.info.render.calls,tris:c.info.render.triangles,lines:c.info.render.lines,pr:c.getPixelRatio()});let[et,Q,gt]=s.split(":"),Mt=parseFloat(Q)||0;L=!0,T=Mt+3;let lt=()=>{u.fov=U(),u.updateProjectionMatrix()},ht=s.split(":")[3];if(et==="hall")X("hall",Math.min(Mt,1.9));else if(et==="gate")G(),X("gate",0),gt==="1"?(g=A.tStop,S=!0,l.show(!0,!0,T),x=T-Mt,l.gate({t0:x,slot:at,dir:Ge(0,-.14,-1).normalize(),up:Ge(0,1,0)}),Mt>2.6&&(g+=Mt-2.6)):(g=Mt,Mt>=A.tStop-.9&&(S=!0,l.show(!0,!0,T),a.prompt("Insert your ticket",()=>Et())));else if(et==="platform")l.show(!0,!0,T),G(),lt(),X("platform",Mt);else if(et==="board")lt(),X("board",Mt),gt==="1"&&(P=!0,O=T-Mt,v=6);else if(et==="ride"||et==="station"){lt(),X("ride"),a.rideIn();let St=parseInt(gt||"1",10);if(et==="station")D=St,H=Vn(St),xt();else{D=St-1;let Y=W(Math.abs(Vn(St)-Vn(St-1)));w={from:St-1,to:St,p:Y,t:Mt,arriving:!1},a.led(`Next stop: ${t[St].name}`),a.route(St-1,St)}}else et==="cab"&&(lt(),X("cab"),a.route(_,o),y.debug(Q||"depart",parseFloat(gt)||0,ht));d.board.flap(-10),a.flapped=!0}let st=requestAnimationFrame(ut);return setTimeout(()=>{try{i.focus({preventScroll:!0})}catch{i.focus()}},50),function(){R=!0,cancelAnimationFrame(st),window.removeEventListener("resize",zt),document.removeEventListener("visibilitychange",V),i.removeEventListener("wheel",Jt),i.removeEventListener("keydown",Ut),c.dispose(),c.forceContextLoss&&c.forceContextLoss(),a.destroy()}}function Ne(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n}function ry(i,t){let e=t.length-1,n={},s=Ne("div","t3-ui");i.appendChild(s);let r=Ne("div","t3-top"),o=Ne("div","t3-led");o.setAttribute("aria-live","polite");let a=Ne("div","t3-ledin");o.appendChild(a);let l=Ne("button","t3-exit","Back to the site");l.type="button",l.addEventListener("click",()=>n.exit()),r.append(o,l),s.appendChild(r);let c=Ne("button","t3-prompt");c.type="button",s.appendChild(c);let h=null;c.addEventListener("click",()=>h&&h());let u=Ne("div","t3-choice");u.setAttribute("role","group"),u.setAttribute("aria-label","Choose a track"),s.appendChild(u);let d=Ne("div","t3-pins");s.appendChild(d);let f=Ne("div","t3-card");s.appendChild(f);let p=Ne("div","t3-route");p.setAttribute("aria-hidden","true");let _=t.map(N=>{let E=Ne("span","t3-stop");return E.innerHTML=`<i></i><span>${N.name}</span>`,p.appendChild(E),E});s.appendChild(p);let m=Ne("div","t3-spd");m.innerHTML="<b>0</b><span>km/h</span>",s.appendChild(m);let y=Ne("div","t3-icap");y.innerHTML="<span></span><p></p>",s.appendChild(y);let M=Ne("div","t3-fade");s.appendChild(M);let v=[],T=[],L=null,D=null,w=null;function R(N){if(!L||L[N]){v[N]&&v[N].classList.add("pulse");return}L[N]=!0,v[N]&&v[N].classList.add("done"),T[N]&&(T[N].classList.add("open"),T[N].setAttribute("aria-expanded","true"));let E=L.filter(Boolean).length;D&&(D.textContent=E===L.length?"All found":`${E} of ${L.length} found`)}return{flapped:!1,on(N){Object.assign(n,N)},phase(N){i.setAttribute("data-phase",N)},prompt(N,E){if(h=E||null,!N){c.classList.remove("in");return}c.textContent=N,c.classList.add("in"),setTimeout(()=>{try{c.focus({preventScroll:!0})}catch{}},60)},act(){return!h||!c.classList.contains("in")?!1:(h(),!0)},choice(N,E){if(u.innerHTML="",!N){u.classList.remove("in");return}u.appendChild(Ne("p","t3-chead","Junction ahead \xB7 choose a track"));let A=Ne("div","t3-crow");N.forEach((g,x)=>{let S=Ne("button","t3-cbtn");S.type="button",S.innerHTML="<em></em><span></span>",S.firstChild.textContent=`0${x+1}`,S.lastChild.textContent=g,S.addEventListener("click",()=>E(x)),A.appendChild(S)}),u.appendChild(A),u.classList.remove("in"),u.offsetWidth,u.classList.add("in"),setTimeout(()=>{try{A.firstChild.focus({preventScroll:!0})}catch{}},60)},fade(N){M.classList.toggle("in",N)},rideIn(){i.setAttribute("data-phase","ride")},led(N){n.ledText&&n.ledText(N),a.textContent=N,o.classList.remove("in"),o.offsetWidth,o.classList.add("in")},speed(N){m.firstChild.textContent=Math.round(N*3.6),m.classList.toggle("in",N>1)},route(N,E){_.forEach((A,g)=>{A.classList.toggle("here",g===N&&N===E),A.classList.toggle("past",g<Math.min(N,E)||N===E&&g<N),A.classList.toggle("to",g===E&&N!==E)}),p.classList.add("in")},icap(N){let E=N?N.id:null;if(E!==w){if(w=E,!N){y.classList.remove("in");return}y.firstChild.textContent=N.h,y.lastChild.textContent=N.t,y.classList.add("in")}},card(N,E,A){if(N==null){f.classList.remove("in");return}let g=t[N],x=g.facts||[];if(f.innerHTML="",f.appendChild(Ne("p","t3-k",g.kick)),f.appendChild(Ne("h2","",g.h||g.name)),T=[],L=x.length?x.map(()=>!1):null,D=null,x.length){let C=Ne("div","t3-fhead");C.appendChild(Ne("span","",matchMedia("(max-width:760px)").matches?"Tap a number to open it":"Tap the numbers out the window")),D=Ne("b","",`0 of ${x.length} found`),C.appendChild(D),f.appendChild(C);let P=Ne("ol","t3-facts");x.forEach(([O,U,H],F)=>{let G=Ne("li"),k=Ne("button","t3-fact");k.type="button",k.setAttribute("aria-expanded","false"),k.innerHTML=`<em>0${F+1}</em><strong></strong>${U?"<small></small>":""}${H?"<span></span>":""}`,k.querySelector("strong").textContent=O,U&&(k.querySelector("small").textContent=U),H&&(k.querySelector("span").textContent=H),k.addEventListener("click",()=>R(F)),G.appendChild(k),P.appendChild(G),T.push(k)}),f.appendChild(P)}else if(g.chips&&g.chips.length){let C=Ne("div","t3-chips");g.chips.forEach(P=>C.appendChild(Ne("span","",P))),f.appendChild(C)}let S=Ne("div","t3-btns");if(g.go&&g.go[2]){let C=Ne("a","t3-btn ghost",g.go[0]);C.href=g.go[1],C.target="_blank",C.rel="noopener",S.appendChild(C)}if(E){let C=Ne("button","t3-btn solid",A||`Next stop: ${E.name} \u2192`);C.type="button",C.addEventListener("click",()=>n.next()),S.appendChild(C)}else{let C=Ne("button","t3-btn solid","Back to the site");C.type="button",C.addEventListener("click",()=>n.exit()),S.appendChild(C)}f.appendChild(S),f.classList.remove("in"),f.offsetWidth,f.classList.add("in")},pins(N){if(d.innerHTML="",v=[],!N){d.classList.remove("in");return}N.forEach(([E],A)=>{let g=Ne("button","t3-pin",String(A+1));g.type="button",g.setAttribute("aria-label",`Show ${E}`),g.addEventListener("click",()=>R(A)),d.appendChild(g),v.push(g)}),d.classList.add("in")},pinsOn(){return v.length>0},placePins(N){v.forEach((E,A)=>{let g=N[A];if(!g){E.style.visibility="hidden";return}E.style.visibility="",E.style.transform=`translate(${g[0].toFixed(1)}px, ${g[1].toFixed(1)}px)`})},destroy(){s.remove()}}}export{hS as start};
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
