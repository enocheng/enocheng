var ba="187";var _u=0,uc=1,yu=2;var Or=1,vu=2,Bs=3,Fi=0,Ve=1,qe=2,Qi=0,Bi=1,Ur=2,fc=3,dc=4,Mu=5;var ji=100,Su=101,bu=102,Eu=103,Tu=104,wu=200,Au=201,Ru=202,Cu=203,pc=204,mc=205,Pu=206,Iu=207,Lu=208,Du=209,Nu=210,Ou=211,Uu=212,Fu=213,Bu=214,Bo=0,zo=1,Ho=2,Es=3,Go=4,ko=5,Vo=6,Wo=7,gc=0,zu=1,Hu=2,On=0,xc=1,_c=2,yc=3,vc=4,Mc=5,Sc=6,bc=7;var Ec=300,ts=301,zs=302,Ea=303,Ta=304,Ts=1e3,Zn=1001,Xo=1002,tn=1003,Gu=1004;var Fr=1005;var pn=1006,wa=1007;var mi=1008;var Tn=1009,Tc=1010,wc=1011,Hs=1012,Aa=1013,Vn=1014,Wn=1015,wn=1016,Ra=1017,Ca=1018,es=1020,Ac=35902,Rc=35899,Cc=1021,Pc=1022,Xn=1023,ui=1026,gi=1027,Ic=1028,Pa=1029,zi=1030,Ia=1031;var La=1033,Br=33776,zr=33777,Hr=33778,Gr=33779,Da=35840,Na=35841,Oa=35842,Ua=35843,Fa=36196,Ba=37492,za=37496,Ha=37488,Ga=37489,kr=37490,ka=37491,Va=37808,Wa=37809,Xa=37810,qa=37811,Ya=37812,Za=37813,$a=37814,Ja=37815,Ka=37816,Qa=37817,ja=37818,tl=37819,el=37820,nl=37821,il=36492,sl=36494,rl=36495,ol=36283,al=36284,Vr=36285,ll=36286;var ar=2300,qo=2301,Uo=2302,tc=2303,ec=2400,nc=2401,ic=2402;var ku=3200;var Lc=0,Vu=1,xi="",sn="srgb",lr="srgb-linear",cr="linear",Te="srgb";var Fo=7680;var Wu=519,Xu=512,qu=513,Yu=514,Dc=515,Zu=516,$u=517,Nc=518,Oc=519,Uc=35044;var Fc="300 es",Ln=2e3,hr=2001;function Ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ju(){let i=ur("canvas");return i.style.display="block",i}var Oh={},ws=null;function fr(...i){let t="THREE."+i.shift();ws?ws("log",t,...i):console.log(t,...i)}function Ku(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Ku(i);let t="THREE."+i.shift();if(ws)ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Ku(i);let t="THREE."+i.shift();if(ws)ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ir(...i){let t=i.join(" ");t in Oh||(Oh[t]=!0,Kt(...i))}function Qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ju={[Bo]:Bo,[Ho]:Vo,[Go]:Go,[Es]:ko,[zo]:zo,[Vo]:Ho,[Wo]:Wo,[ko]:Es},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,Ss=Math.PI/180,As=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function Bc(i,t){return(i%t+t)%t}function Cd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pd(i,t,e){return i!==t?(e-i)/(t-i):0}function sr(i,t,e){return(1-e)*i+e*t}function Id(i,t,e,n){return sr(i,t,1-Math.exp(-e*n))}function Ld(i,t=1){return t-Math.abs(Bc(i,t*2)-t)}function Dd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Od(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ud(i,t){return i+Math.random()*(t-i)}function Fd(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(Uh=i);let t=Uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zd(i){return i*Ss}function Hd(i){return i*As}function Gd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function kd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*p,a*h,a*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hc(i,t){if(t.constructor===Float32Array)return i;let e=cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gc(i,t){if(t.constructor===Float32Array)return i;let e=cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var An={DEG2RAD:Ss,RAD2DEG:As,generateUUID:_i,clamp:pe,euclideanModulo:Bc,mapLinear:Cd,inverseLerp:Pd,lerp:sr,damp:Id,pingpong:Ld,smoothstep:Dd,smootherstep:Nd,randInt:Od,randFloat:Ud,randFloatSpread:Fd,seededRandom:Bd,degToRad:zd,radToDeg:Hd,isPowerOfTwo:Gd,ceilPowerOfTwo:kd,floorPowerOfTwo:zc,setQuaternionFromProperEuler:Vd,normalize:Gc,denormalize:Hc},Yc=class Yc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yc.prototype.isVector2=!0;var vt=Yc,en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],M=r[o+3];if(f!==M||l!==u||c!==p||h!==m){let x=l*u+c*p+h*m+f*M;x<0&&(u=-u,p=-p,m=-m,M=-M,x=-x);let d=1-a;if(x<.9995){let v=Math.acos(x),y=Math.sin(v);d=Math.sin(d*v)/y,a=Math.sin(a*v)/y,l=l*d+u*a,c=c*d+p*a,h=h*d+m*a,f=f*d+M*a}else{l=l*d+u*a,c=c*d+p*a,h=h*d+m*a,f=f*d+M*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-a*p,t[e+2]=c*m+h*p+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zc=class Zc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zc.prototype.isVector3=!0;var G=Zc,Cl=new G,Fh=new en,$c=class $c{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],M=s[0],x=s[3],d=s[6],v=s[1],y=s[4],_=s[7],b=s[2],S=s[5],g=s[8];return r[0]=o*M+a*v+l*b,r[3]=o*x+a*y+l*S,r[6]=o*d+a*_+l*g,r[1]=c*M+h*v+f*b,r[4]=c*x+h*y+f*S,r[7]=c*d+h*_+f*g,r[2]=u*M+p*v+m*b,r[5]=u*x+p*y+m*S,r[8]=u*d+p*_+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,m=e*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(t,e)),this}rotate(t){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-t)),this}translate(t,e){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$c.prototype.isMatrix3=!0;var se=$c,Pl=new se,Bh=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var ye=Wd();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,Yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=ur("canvas")),rs.width=t.width,rs.height=t.height;let s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xd=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Il(s[o].image)):r.push(Il(s[o]))}else r=Il(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var qd=0,Ll=new G,mn=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=pn,o=mi,a=Xn,l=Tn,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=_i(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Ec;mn.DEFAULT_ANISOTROPY=1;var Jc=class Jc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],M=l[2],x=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(m+x)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(p+1)/2,b=(d+1)/2,S=(h+u)/4,g=(f+M)/4,E=(m+x)/4;return y>_&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=g/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=E/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-m)*(x-m)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(f-M)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jc.prototype.isVector4=!0;var He=Jc,Zo=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Zo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $o=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sa=class Sa{constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,m,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,m,M,x)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,m,M,x){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=M,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,m=a*h,M=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-M*c,e[9]=-a*l,e[2]=M-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,M=c*f;e[0]=u+M*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=M+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,M=c*f;e[0]=u-M*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,m=a*h,M=a*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+M,e[1]=l*f,e[5]=M*c+u,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,m=a*l,M=a*c;e[0]=l*h,e[4]=M-u*f,e[8]=m*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-M*f}else if(t.order==="XZY"){let u=o*l,p=o*c,m=a*l,M=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+M,e[5]=o*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,Zd)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ei.crossVectors(n,yn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ei.crossVectors(n,yn)),Ei.normalize(),io.crossVectors(yn,Ei),s[0]=Ei.x,s[4]=io.x,s[8]=yn.x,s[1]=Ei.y,s[5]=io.y,s[9]=yn.y,s[2]=Ei.z,s[6]=io.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],M=n[6],x=n[10],d=n[14],v=n[3],y=n[7],_=n[11],b=n[15],S=s[0],g=s[4],E=s[8],I=s[12],w=s[1],T=s[5],C=s[9],R=s[13],A=s[2],D=s[6],F=s[10],B=s[14],q=s[3],k=s[7],z=s[11],O=s[15];return r[0]=o*S+a*w+l*A+c*q,r[4]=o*g+a*T+l*D+c*k,r[8]=o*E+a*C+l*F+c*z,r[12]=o*I+a*R+l*B+c*O,r[1]=h*S+f*w+u*A+p*q,r[5]=h*g+f*T+u*D+p*k,r[9]=h*E+f*C+u*F+p*z,r[13]=h*I+f*R+u*B+p*O,r[2]=m*S+M*w+x*A+d*q,r[6]=m*g+M*T+x*D+d*k,r[10]=m*E+M*C+x*F+d*z,r[14]=m*I+M*R+x*B+d*O,r[3]=v*S+y*w+_*A+b*q,r[7]=v*g+y*T+_*D+b*k,r[11]=v*E+y*C+_*F+b*z,r[15]=v*I+y*R+_*B+b*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],M=t[7],x=t[11],d=t[15],v=l*p-c*u,y=a*p-c*f,_=a*u-l*f,b=o*p-c*h,S=o*u-l*h,g=o*f-a*h;return e*(M*v-x*y+d*_)-n*(m*v-x*b+d*S)+s*(m*y-M*b+d*g)-r*(m*_-M*S+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],M=t[13],x=t[14],d=t[15],v=e*a-n*o,y=e*l-s*o,_=e*c-r*o,b=n*l-s*a,S=n*c-r*a,g=s*c-r*l,E=h*M-f*m,I=h*x-u*m,w=h*d-p*m,T=f*x-u*M,C=f*d-p*M,R=u*d-p*x,A=v*R-y*C+_*T+b*w-S*I+g*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/A;return t[0]=(a*R-l*C+c*T)*D,t[1]=(s*C-n*R-r*T)*D,t[2]=(M*g-x*S+d*b)*D,t[3]=(u*S-f*g-p*b)*D,t[4]=(l*w-o*R-c*I)*D,t[5]=(e*R-s*w+r*I)*D,t[6]=(x*_-m*g-d*y)*D,t[7]=(h*g-u*_+p*y)*D,t[8]=(o*C-a*w+c*E)*D,t[9]=(n*w-e*C-r*E)*D,t[10]=(m*S-M*_+d*v)*D,t[11]=(f*_-h*S-p*v)*D,t[12]=(a*I-o*T-l*E)*D,t[13]=(e*T-n*I+s*E)*D,t[14]=(M*y-m*b-x*v)*D,t[15]=(h*b-f*y+u*v)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,m=r*f,M=o*h,x=o*f,d=a*f,v=l*c,y=l*h,_=l*f,b=n.x,S=n.y,g=n.z;return s[0]=(1-(M+d))*b,s[1]=(p+_)*b,s[2]=(m-y)*b,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(u+d))*S,s[6]=(x+v)*S,s[7]=0,s[8]=(m+y)*g,s[9]=(x-v)*g,s[10]=(1-(u+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=os.set(s[0],s[1],s[2]).length(),a=os.set(s[4],s[5],s[6]).length(),l=os.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zn.copy(this);let c=1/o,h=1/a,f=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,e.setFromRotationMatrix(zn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,M;if(l)m=r/(o-r),M=o*r/(o-r);else if(a===Ln)m=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===hr)m=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,M;if(l)m=1/(o-r),M=o/(o-r);else if(a===Ln)m=-2/(o-r),M=-(o+r)/(o-r);else if(a===hr)m=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Sa.prototype.isMatrix4=!0;var we=Sa,os=new G,zn=new we,Yd=new G(0,0,0),Zd=new G(1,1,1),Ei=new G,io=new G,yn=new G,Hh=new we,Gh=new en,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$d=0,kh=new G,as=new en,ri=new we,so=new G,Zs=new G,Jd=new G,Kd=new en,Vh=new G(1,0,0),Wh=new G(0,1,0),Xh=new G(0,0,1),qh={type:"added"},Qd={type:"removed"},ls={type:"childadded",child:null},Dl={type:"childremoved",child:null},xn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Sn,n=new en,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new se}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Wh,t)}rotateZ(t){return this.rotateOnAxis(Xh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Wh,t)}translateZ(t){return this.translateOnAxis(Xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Zs,so,this.up):ri.lookAt(so,Zs,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),as.setFromRotationMatrix(ri),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qh),ls.child=t,this.dispatchEvent(ls),ls.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),Dl.child=t,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qh),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xn.DEFAULT_UP=new G(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ae=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),d=this._getHandJoint(c,M);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Nl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Bc(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nl(o,r,t+1/3),this.g=Nl(o,r,t),this.b=Nl(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ye.workingToColorSpace(cn.copy(this),t),Math.round(pe(cn.r*255,0,255))*65536+Math.round(pe(cn.g*255,0,255))*256+Math.round(pe(cn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=sn){ye.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(ro);let n=sr(Ti.h,ro.h,e),s=sr(Ti.s,ro.s,e),r=sr(Ti.l,ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new jt;jt.NAMES=tf;var fi=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kn=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new G,oi=new G,Ol=new G,ai=new G,cs=new G,hs=new G,Yh=new G,Ul=new G,Fl=new G,Bl=new G,zl=new He,Hl=new He,Gl=new He,Yn=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),oi.subVectors(n,e),Ol.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(oi),l=Hn.dot(Ol),c=oi.dot(oi),h=oi.dot(Ol),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return zl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),zl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,n),Gl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zl,r.x),o.addScaledVector(Hl,r.y),o.addScaledVector(Gl,r.z),o}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),oi.subVectors(t,e),Hn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Hn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;cs.subVectors(s,n),hs.subVectors(r,n),Ul.subVectors(t,n);let l=cs.dot(Ul),c=hs.dot(Ul);if(l<=0&&c<=0)return e.copy(n);Fl.subVectors(t,s);let h=cs.dot(Fl),f=hs.dot(Fl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(cs,o);Bl.subVectors(t,r);let p=cs.dot(Bl),m=hs.dot(Bl);if(m>=0&&p<=m)return e.copy(r);let M=p*c-l*m;if(M<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(hs,a);let x=h*m-p*f;if(x<=0&&f-h>=0&&p-m>=0)return Yh.subVectors(r,s),a=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(Yh,a);let d=1/(x+M+u);return o=M*d,a=u*d,e.copy(n).addScaledVector(cs,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),ao.subVectors(this.max,$s),us.subVectors(t.a,$s),fs.subVectors(t.b,$s),ds.subVectors(t.c,$s),wi.subVectors(fs,us),Ai.subVectors(ds,fs),qi.subVectors(us,ds);let e=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-qi.z,qi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,qi.z,0,-qi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-qi.y,qi.x,0];return!kl(e,us,fs,ds,ao)||(e=[1,0,0,0,1,0,0,0,1],!kl(e,us,fs,ds,ao))?!1:(lo.crossVectors(wi,Ai),e=[lo.x,lo.y,lo.z],kl(e,us,fs,ds,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new G,new G,new G,new G,new G,new G,new G,new G],Gn=new G,oo=new Ci,us=new G,fs=new G,ds=new G,wi=new G,Ai=new G,qi=new G,$s=new G,ao=new G,lo=new G,Yi=new G;function kl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xe=new G,co=new vt,tp=0,je=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?cl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gc(t,this.array)}};var mr=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gr=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},ep=new Ci,Js=new G,Vl=new G,Pi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Vl)),this.expandByPoint(Js.copy(t.center).sub(Vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},np=0,In=new we,Wl=new xn,ps=new G,vn=new Ci,Ks=new Ci,Qe=new G,Me=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(vn.min,Ks.min),vn.expandByPoint(Qe),Qe.addVectors(vn.max,Ks.max),vn.expandByPoint(Qe)):(vn.expandByPoint(Ks.min),vn.expandByPoint(Ks.max))}vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(ps.fromBufferAttribute(t,c),Qe.add(ps)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new G,l[I]=new G;let h=new G,f=new G,u=new G,p=new vt,m=new vt,M=new vt,x=new G,d=new G;function v(I,w,T){c[I]=c[w]=c[T]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,w),M.fromBufferAttribute(r,T),f.sub(h),u.sub(h),m.sub(p),M.sub(p);let C=1/(m.x*M.y-M.x*m.y);isFinite(C)&&(x.copy(f).multiplyScalar(M.y).addScaledVector(u,-m.y).multiplyScalar(C),d.copy(u).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(C),a[I].add(x),a[w].add(x),a[T].add(x),l[I].add(d),l[w].add(d),l[T].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,w=y.length;I<w;++I){let T=y[I],C=T.start,R=T.count;for(let A=C,D=C+R;A<D;A+=3)v(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let _=new G,b=new G,S=new G,g=new G;function E(I){S.fromBufferAttribute(s,I),g.copy(S);let w=a[I];_.copy(w),_.sub(S.multiplyScalar(S.dot(w))).normalize(),b.crossVectors(g,w);let C=b.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,C)}for(let I=0,w=n.count;I<w;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),M=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let M=0,x=l.length;M<x;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*h;for(let d=0;d<h;d++)u[m++]=c[p++]}return new je(u,h,f)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uc,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_i()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var dn=new G,xr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?cl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gc(t,this.data.array)}},Xl=new G,ip=new G,sp=new se,Mn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xl.subVectors(n,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sp.getNormalMatrix(t),s=this.coplanarPoint(Xl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rp=0,Kn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Bi,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ps=class extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ms,Qs=new G,gs=new G,xs=new G,_s=new vt,js=new vt,ef=new we,ho=new G,tr=new G,uo=new G,$h=new vt,ql=new vt,Jh=new vt,_r=class extends xn{constructor(t=new Ps){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jo(e,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new xr(n,3,0,!1)),ms.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=ms,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),ef.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;fo(ho.set(-.5,-.5,0),xs,o,gs,s,r),fo(tr.set(.5,-.5,0),xs,o,gs,s,r),fo(uo.set(.5,.5,0),xs,o,gs,s,r),$h.set(0,0),ql.set(1,0),Jh.set(1,1);let a=t.ray.intersectTriangle(ho,tr,uo,!1,Qs);if(a===null&&(fo(tr.set(-.5,.5,0),xs,o,gs,s,r),ql.set(0,1),a=t.ray.intersectTriangle(ho,uo,tr,!1,Qs),a===null))return;let l=t.ray.origin.distanceTo(Qs);l<t.near||l>t.far||e.push({distance:l,point:Qs.clone(),uv:Yn.getInterpolation(Qs,ho,tr,uo,$h,ql,Jh,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function fo(i,t,e,n,s,r){_s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(js.x=r*_s.x-s*_s.y,js.y=s*_s.x+r*_s.y):js.copy(_s),i.copy(t),i.x+=js.x,i.y+=js.y,i.applyMatrix4(ef)}var ci=new G,Yl=new G,po=new G,mo=new G,Is=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yl.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),mo.copy(this.origin).sub(Yl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(po),a=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),h=Math.abs(1-o*o),f,u,p,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let M=1/h;f*=M,u*=M,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yl).addScaledVector(po,u),p}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,m=e.x-o.x,M=e.y-o.y,x=e.z-o.z,d=n.x-o.x,v=n.y-o.y,y=n.z-o.z,_=Math.abs(l),b=Math.abs(c),S=Math.abs(h),g,E,I,w,T,C,R,A,D,F,B,q;if(_>=b&&_>=S?(I=l,C=f,D=m,q=d,l>=0?(g=c,E=h,w=u,T=p,R=M,A=x,F=v,B=y):(g=h,E=c,w=p,T=u,R=x,A=M,F=y,B=v)):b>=S?(I=c,C=u,D=M,q=v,c>=0?(g=h,E=l,w=p,T=f,R=x,A=m,F=y,B=d):(g=l,E=h,w=f,T=p,R=m,A=x,F=d,B=y)):(I=h,C=p,D=x,q=y,h>=0?(g=l,E=c,w=f,T=u,R=m,A=M,F=d,B=v):(g=c,E=l,w=u,T=f,R=M,A=m,F=v,B=d)),I===0)return null;let k=g/I,z=E/I,O=1/I,$=w-k*C,ct=T-z*C,Y=R-k*D,nt=A-z*D,ot=F-k*q,ft=B-z*q,st=ot*nt-ft*Y,St=$*ft-ct*ot,Ut=Y*ct-nt*$;if(s){if(st<0||St<0||Ut<0)return null}else if((st<0||St<0||Ut<0)&&(st>0||St>0||Ut>0))return null;let Rt=st+St+Ut;if(Rt===0)return null;let wt=O*(st*C+St*D+Ut*q);return(Rt>0?wt<0:wt>0)?null:this.at(wt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kh=new we,Zi=new Is,go=new Pi,Qh=new G,xo=new G,_o=new G,yo=new G,Zl=new G,vo=new G,jh=new G,Mo=new G,te=class extends xn{constructor(t=new Me,e=new ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Zl.fromBufferAttribute(f,t),o?vo.addScaledVector(Zl,h):vo.addScaledVector(Zl.sub(e),h))}e.add(vo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(go.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(go,Qh)===null||Zi.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=u.length;m<M;m++){let x=u[m],d=o[x.materialIndex],v=Math.max(x.start,p.start),y=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let _=v,b=y;_<b;_+=3){let S=a.getX(_),g=a.getX(_+1),E=a.getX(_+2);s=So(this,d,t,n,c,h,f,S,g,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let x=m,d=M;x<d;x+=3){let v=a.getX(x),y=a.getX(x+1),_=a.getX(x+2);s=So(this,o,t,n,c,h,f,v,y,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=u.length;m<M;m++){let x=u[m],d=o[x.materialIndex],v=Math.max(x.start,p.start),y=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let _=v,b=y;_<b;_+=3){let S=_,g=_+1,E=_+2;s=So(this,d,t,n,c,h,f,S,g,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let x=m,d=M;x<d;x+=3){let v=x,y=x+1,_=x+2;s=So(this,o,t,n,c,h,f,v,y,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function op(i,t,e,n,s,r,o,a){let l;if(t.side===Ve?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Fi,a),l===null)return null;Mo.copy(a),Mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mo);return c<e.near||c>e.far?null:{distance:c,point:Mo.clone(),object:i}}function So(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,xo),i.getVertexPosition(l,_o),i.getVertexPosition(c,yo);let h=op(i,t,e,n,xo,_o,yo,jh);if(h){let f=new G;Yn.getBarycoord(jh,xo,_o,yo,f),s&&(h.uv=Yn.getInterpolatedAttribute(s,a,l,c,f,new vt)),r&&(h.uv1=Yn.getInterpolatedAttribute(r,a,l,c,f,new vt)),o&&(h.normal=Yn.getInterpolatedAttribute(o,a,l,c,f,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new G,materialIndex:0};Yn.getNormal(xo,_o,yo,u.normal),h.face=u,h.barycoord=f}return h}var Ko=class extends mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=tn,h=tn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=new Pi,ap=new vt(.5,.5),bo=new G,Ji=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],m=r[8],M=r[9],x=r[10],d=r[11],v=r[12],y=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,p-h,d-m,b-v).normalize(),s[1].setComponents(c+o,p+h,d+m,b+v).normalize(),s[2].setComponents(c+a,p+f,d+M,b+y).normalize(),s[3].setComponents(c-a,p-f,d-M,b-y).normalize(),n)s[4].setComponents(l,u,x,_).normalize(),s[5].setComponents(c-l,p-u,d-x,b-_).normalize();else if(s[4].setComponents(c-l,p-u,d-x,b-_).normalize(),e===Ln)s[5].setComponents(c+l,p+u,d+x,b+_).normalize();else if(e===hr)s[5].setComponents(l,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=ap.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tu=new we,Qo=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(tu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Dn=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jo=new G,ta=new G,eu=new we,er=new Is,Eo=new Pi,$l=new G,nu=new G,Ls=class extends xn{constructor(t=new Me,e=new Dn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)jo.fromBufferAttribute(e,s-1),ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=jo.distanceTo(ta);t.setAttribute("lineDistance",new le(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;eu.copy(s).invert(),er.copy(t.ray).applyMatrix4(eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let M=p,x=m-1;M<x;M+=c){let d=h.getX(M),v=h.getX(M+1),y=To(this,t,er,l,d,v,M);y&&e.push(y)}if(this.isLineLoop){let M=h.getX(m-1),x=h.getX(p),d=To(this,t,er,l,M,x,m-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let M=p,x=m-1;M<x;M+=c){let d=To(this,t,er,l,M,M+1,M);d&&e.push(d)}if(this.isLineLoop){let M=To(this,t,er,l,m-1,p,m-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function To(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(jo.fromBufferAttribute(a,s),ta.fromBufferAttribute(a,r),e.distanceSqToSegment(jo,ta,$l,nu)>n)return;$l.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($l);if(!(c<t.near||c>t.far))return{distance:c,point:nu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var iu=new G,su=new G,Qn=class extends Ls{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)iu.fromBufferAttribute(e,s),su.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+iu.distanceTo(su);t.setAttribute("lineDistance",new le(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ds=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ru=new we,sc=new Is,wo=new Pi,Ao=new G,yr=class extends xn{constructor(t=new Me,e=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;ru.copy(s).invert(),sc.copy(t.ray).applyMatrix4(ru);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=u,M=p;m<M;m++){let x=c.getX(m);Ao.fromBufferAttribute(f,x),ou(Ao,x,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=u,M=p;m<M;m++)Ao.fromBufferAttribute(f,m),ou(Ao,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ou(i,t,e,n,s,r,o){let a=sc.distanceSqToPoint(i);if(a<e){let l=new G;sc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vr=class extends mn{constructor(t=[],e=ts,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mr=class extends mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends mn{constructor(t,e,n=Vn,s,r,o,a=tn,l=tn,c,h=ui,f=1){if(h!==ui&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Sr=class extends di{constructor(t,e=Vn,n=ts,s,r,o=tn,a=tn,l,c=ui){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},br=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ue=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2));function m(M,x,d,v,y,_,b,S,g,E,I){let w=_/g,T=b/E,C=_/2,R=b/2,A=S/2,D=g+1,F=E+1,B=0,q=0,k=new G;for(let z=0;z<F;z++){let O=z*T-R;for(let $=0;$<D;$++){let ct=$*w-C;k[M]=ct*v,k[x]=O*y,k[d]=A,c.push(k.x,k.y,k.z),k[M]=0,k[x]=0,k[d]=S>0?1:-1,h.push(k.x,k.y,k.z),f.push($/g),f.push(1-z/E),B+=1}}for(let z=0;z<E;z++)for(let O=0;O<g;O++){let $=u+O+D*z,ct=u+O+D*(z+1),Y=u+(O+1)+D*(z+1),nt=u+(O+1)+D*z;l.push($,ct,nt),l.push(ct,Y,nt),q+=6}a.addGroup(p,q,I),p+=q,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Er=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rn=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,M=[],x=n/2,d=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(p,2));function v(){let _=new G,b=new G,S=0,g=(e-t)/n;for(let E=0;E<=r;E++){let I=[],w=E/r,T=w*(e-t)+t;for(let C=0;C<=s;C++){let R=C/s,A=R*l+a,D=Math.sin(A),F=Math.cos(A);b.x=T*D,b.y=-w*n+x,b.z=T*F,f.push(b.x,b.y,b.z),_.set(D,g,F).normalize(),u.push(_.x,_.y,_.z),p.push(R,1-w),I.push(m++)}M.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){let w=M[I][E],T=M[I+1][E],C=M[I+1][E+1],R=M[I][E+1];(t>0||I!==0)&&(h.push(w,T,R),S+=3),(e>0||I!==r-1)&&(h.push(T,C,R),S+=3)}c.addGroup(d,S,0),d+=S}function y(_){let b=m,S=new vt,g=new G,E=0,I=_===!0?t:e,w=_===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,x*w,0),u.push(0,w,0),p.push(.5,.5),m++;let T=m;for(let C=0;C<=s;C++){let A=C/s*l+a,D=Math.cos(A),F=Math.sin(A);g.x=I*F,g.y=x*w,g.z=I*D,f.push(g.x,g.y,g.z),u.push(0,w,0),S.x=D*.5+.5,S.y=F*.5*w+.5,p.push(S.x,S.y),m++}for(let C=0;C<s;C++){let R=b+C,A=T+C;_===!0?h.push(A,A+1,R):h.push(A+1,A,R),E+=3}c.addGroup(d,E,_===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ea=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new G,_=new G,b=new G;for(let S=0;S<e.length;S+=3)p(e[S+0],y),p(e[S+1],_),p(e[S+2],b),l(y,_,b,v)}function l(v,y,_,b){let S=b+1,g=[];for(let E=0;E<=S;E++){g[E]=[];let I=v.clone().lerp(_,E/S),w=y.clone().lerp(_,E/S),T=S-E;for(let C=0;C<=T;C++)C===0&&E===S?g[E][C]=I:g[E][C]=I.clone().lerp(w,C/T)}for(let E=0;E<S;E++)for(let I=0;I<2*(S-E)-1;I++){let w=Math.floor(I/2);I%2===0?(u(g[E][w+1]),u(g[E+1][w]),u(g[E][w])):(u(g[E][w+1]),u(g[E+1][w+1]),u(g[E+1][w]))}}function c(v){let y=new G;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new G;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=x(v)/2/Math.PI+.5,b=d(v)/Math.PI+.5;o.push(_,1-b)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],b=o[v+4],S=Math.max(y,_,b),g=Math.min(y,_,b);S>.9&&g<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){let v=new G,y=new G,_=new G,b=new G,S=new vt,g=new vt,E=new vt;for(let I=0,w=0;I<r.length;I+=9,w+=6){v.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),S.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),b.copy(v).add(y).add(_).divideScalar(3);let T=x(b);M(S,w+0,v,T),M(g,w+2,y,T),M(E,w+4,_,T)}}function M(v,y,_,b){b<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=b/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ro=new G,Co=new G,Jl=new G,Po=new Yn,Ii=class extends Me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Ss*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,p=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:M,b:x,c:d}=Po;if(M.fromBufferAttribute(a,c[0]),x.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Po.getNormal(Jl),f[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,f[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let y=(v+1)%3,_=f[v],b=f[y],S=Po[h[v]],g=Po[h[y]],E=`${_}_${b}`,I=`${b}_${_}`,w=u.get(I);w?(Jl.dot(w.normal)<=r&&(p.push(S.x,S.y,S.z),p.push(g.x,g.y,g.z)),u.set(I,null)):u.has(E)||u.set(E,{index0:c[v],index1:c[y],normal:Jl.clone()})}}for(let m of u.values())if(m){let{index0:M,index1:x}=m;Ro.fromBufferAttribute(a,M),Co.fromBufferAttribute(a,x),p.push(Ro.x,Ro.y,Ro.z),p.push(Co.x,Co.y,Co.z)}this.setAttribute("position",new le(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],o=[],a=new G,l=new we;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(pe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ns=class extends bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},na=class extends Ns{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var au=new G,lu=new G,Kl=new kc,Ql=new kc,jl=new kc,Os=class extends bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(lu.subVectors(s[0],s[1]).add(s[0]),c=lu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(au.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=au),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p);M<1e-4&&(M=1),m<1e-4&&(m=M),x<1e-4&&(x=M),Kl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,M,x),Ql.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,M,x),jl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,M,x)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ql.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),jl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Kl.calc(l),Ql.calc(l),jl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function lp(i,t){let e=1-i;return e*e*t}function cp(i,t){return 2*(1-i)*i*t}function hp(i,t){return i*i*t}function rr(i,t,e,n){return lp(i,t)+cp(i,e)+hp(i,n)}function up(i,t){let e=1-i;return e*e*e*t}function fp(i,t){let e=1-i;return 3*e*e*i*t}function dp(i,t){return 3*(1-i)*i*i*t}function pp(i,t){return i*i*i*t}function or(i,t,e,n,s){return up(i,t)+fp(i,e)+dp(i,n)+pp(i,s)}var Tr=class extends bn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends bn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y),or(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends bn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends bn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends bn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends bn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y),rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(cu(a,l.x,c.x,h.x,f.x),cu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:na,CatmullRomCurve3:Os,CubicBezierCurve:Tr,CubicBezierCurve3:ia,EllipseCurve:Ns,LineCurve:wr,LineCurve3:sa,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:ra,SplineCurve:Rr}),oa=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Li=class extends oa{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wr(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ar(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Tr(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Rr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ns(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_n=class extends Li{constructor(t){super(t),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Li().fromJSON(s))}return this}};function mp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=nf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=vp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let p=i[u],m=i[u+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Cr(r,o,e,a,l,c,0),o}function nf(i,t,e,n,s){let r;if(s===Ip(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=hu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=hu(o/n|0,i[o],i[o+1],r);return r&&Us(r,r.next)&&(Ir(r),r=r.next),r}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Us(e,e.next)||ze(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Tp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?xp(i,n,s,r):gp(i)){t.push(l.i,i.i,c.i),Ir(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=_p(Ki(i),t),Cr(i,t,e,n,s,r,2)):o===2&&yp(i,t,e,n,s,r):Cr(Ki(i),t,e,n,s,r,1);break}}}function gp(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&nr(s,a,r,l,o,c,m.x,m.y)&&ze(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),m=Math.min(h,f,u),M=Math.max(a,l,c),x=Math.max(h,f,u),d=oc(p,m,t,e,n),v=oc(M,x,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=p&&y.x<=M&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&nr(a,h,l,f,c,u,y.x,y.y)&&ze(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=M&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&nr(a,h,l,f,c,u,_.x,_.y)&&ze(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=M&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&nr(a,h,l,f,c,u,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=M&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&nr(a,h,l,f,c,u,_.x,_.y)&&ze(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function _p(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Us(n,s)&&rf(n,e,e.next,s)&&Pr(n,s)&&Pr(s,n)&&(t.push(n.i,e.i,s.i),Ir(e),Ir(e.next),e=i=s),e=e.next}while(e!==i);return Ki(e)}function yp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rp(o,a)){let l=of(o,a);o=Ki(o,o.next),l=Ki(l,l.next),Cr(o,t,e,n,s,r,0),Cr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=nf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ap(c))}s.sort(Mp);for(let r=0;r<s.length;r++)e=Sp(s[r],e);return e}function Mp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Sp(i,t){let e=bp(i,t);if(!e)return t;let n=of(e,i);return Ki(n,n.next),Ki(e,e.next)}function bp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Us(i,e))return e;do{if(Us(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Pr(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Ep(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Ep(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function Tp(i,t,e,n){let s=i;do s.z===0&&(s.z=oc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wp(s)}function wp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function oc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ap(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function sf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function nr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&sf(i,t,e,n,s,r,o,a)}function Rp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cp(i,t)&&(Pr(i,t)&&Pr(t,i)&&Pp(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||Us(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Us(i,t){return i.x===t.x&&i.y===t.y}function rf(i,t,e,n){let s=Lo(ze(i,t,e)),r=Lo(ze(i,t,n)),o=Lo(ze(e,n,i)),a=Lo(ze(e,n,t));return!!(s!==r&&o!==a||s===0&&Io(i,e,t)||r===0&&Io(i,n,t)||o===0&&Io(e,i,n)||a===0&&Io(e,t,n))}function Io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lo(i){return i>0?1:i<0?-1:0}function Cp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Pr(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function Pp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function of(i,t){let e=ac(i.i,i.x,i.y),n=ac(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hu(i,t,e,n){let s=ac(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ip(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lc=class{static triangulate(t,e,n=2){return mp(t,e,n)}},$n=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];uu(t),fu(n,t);let o=t.length;e.forEach(uu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,fu(n,e[l]);let a=lc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pi=class i extends Me{constructor(t=new _n([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Lp,y,_=!1,b,S,g,E;if(d){y=d.getSpacedPoints(h),_=!0,u=!1;let rt=d.isCatmullRomCurve3?d.closed:!1;b=d.computeFrenetFrames(h,rt),S=new G,g=new G,E=new G}u||(x=0,p=0,m=0,M=0);let I=a.extractPoints(c),w=I.shape,T=I.holes;if(!$n.isClockWise(w)){w=w.reverse();for(let rt=0,Tt=T.length;rt<Tt;rt++){let bt=T[rt];$n.isClockWise(bt)&&(T[rt]=bt.reverse())}}function R(rt){let bt=10000000000000001e-36,ht=rt[0];for(let dt=1;dt<=rt.length;dt++){let Ft=dt%rt.length,Ct=rt[Ft],Vt=Ct.x-ht.x,Bt=Ct.y-ht.y,Xt=Vt*Vt+Bt*Bt,V=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(ht.x),Math.abs(ht.y)),ge=bt*V*V;if(Xt<=ge){rt.splice(Ft,1),dt--;continue}ht=Ct}}R(w),T.forEach(R);let A=T.length,D=w;for(let rt=0;rt<A;rt++){let Tt=T[rt];w=w.concat(Tt)}function F(rt,Tt,bt){return Tt||ee("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(Tt,bt)}let B=w.length;function q(rt,Tt,bt){let ht,dt,Ft,Ct=rt.x-Tt.x,Vt=rt.y-Tt.y,Bt=bt.x-rt.x,Xt=bt.y-rt.y,V=Ct*Ct+Vt*Vt,ge=Ct*Xt-Vt*Bt;if(Math.abs(ge)>Number.EPSILON){let ne=Math.sqrt(V),$t=Math.sqrt(Bt*Bt+Xt*Xt),Et=Tt.x-Vt/ne,Ee=Tt.y+Ct/ne,qt=bt.x-Xt/$t,Jt=bt.y+Bt/$t,U=((qt-Et)*Xt-(Jt-Ee)*Bt)/(Ct*Xt-Vt*Bt);ht=Et+Ct*U-rt.x,dt=Ee+Vt*U-rt.y;let P=ht*ht+dt*dt;if(P<=2)return new vt(ht,dt);Ft=Math.sqrt(P/2)}else{let ne=!1;Ct>Number.EPSILON?Bt>Number.EPSILON&&(ne=!0):Ct<-Number.EPSILON?Bt<-Number.EPSILON&&(ne=!0):Math.sign(Vt)===Math.sign(Xt)&&(ne=!0),ne?(ht=-Vt,dt=Ct,Ft=Math.sqrt(V)):(ht=Ct,dt=Vt,Ft=Math.sqrt(V/2))}return new vt(ht/Ft,dt/Ft)}let k=[];for(let rt=0,Tt=D.length,bt=Tt-1,ht=rt+1;rt<Tt;rt++,bt++,ht++)bt===Tt&&(bt=0),ht===Tt&&(ht=0),k[rt]=q(D[rt],D[bt],D[ht]);let z=[],O,$=k.concat();for(let rt=0,Tt=A;rt<Tt;rt++){let bt=T[rt];O=[];for(let ht=0,dt=bt.length,Ft=dt-1,Ct=ht+1;ht<dt;ht++,Ft++,Ct++)Ft===dt&&(Ft=0),Ct===dt&&(Ct=0),O[ht]=q(bt[ht],bt[Ft],bt[Ct]);z.push(O),$=$.concat(O)}let ct;if(x===0)ct=$n.triangulateShape(D,T);else{let rt=[],Tt=[];for(let bt=0;bt<x;bt++){let ht=bt/x,dt=p*Math.cos(ht*Math.PI/2),Ft=m*Math.sin(ht*Math.PI/2)+M;for(let Ct=0,Vt=D.length;Ct<Vt;Ct++){let Bt=F(D[Ct],k[Ct],Ft);St(Bt.x,Bt.y,-dt),ht===0&&rt.push(Bt)}for(let Ct=0,Vt=A;Ct<Vt;Ct++){let Bt=T[Ct];O=z[Ct];let Xt=[];for(let V=0,ge=Bt.length;V<ge;V++){let ne=F(Bt[V],O[V],Ft);St(ne.x,ne.y,-dt),ht===0&&Xt.push(ne)}ht===0&&Tt.push(Xt)}}ct=$n.triangulateShape(rt,Tt)}let Y=ct.length,nt=m+M;for(let rt=0;rt<B;rt++){let Tt=u?F(w[rt],$[rt],nt):w[rt];_?(g.copy(b.normals[0]).multiplyScalar(Tt.x),S.copy(b.binormals[0]).multiplyScalar(Tt.y),E.copy(y[0]).add(g).add(S),St(E.x,E.y,E.z)):St(Tt.x,Tt.y,0)}for(let rt=1;rt<=h;rt++)for(let Tt=0;Tt<B;Tt++){let bt=u?F(w[Tt],$[Tt],nt):w[Tt];_?(g.copy(b.normals[rt]).multiplyScalar(bt.x),S.copy(b.binormals[rt]).multiplyScalar(bt.y),E.copy(y[rt]).add(g).add(S),St(E.x,E.y,E.z)):St(bt.x,bt.y,f/h*rt)}for(let rt=x-1;rt>=0;rt--){let Tt=rt/x,bt=p*Math.cos(Tt*Math.PI/2),ht=m*Math.sin(Tt*Math.PI/2)+M;for(let dt=0,Ft=D.length;dt<Ft;dt++){let Ct=F(D[dt],k[dt],ht);St(Ct.x,Ct.y,f+bt)}for(let dt=0,Ft=T.length;dt<Ft;dt++){let Ct=T[dt];O=z[dt];for(let Vt=0,Bt=Ct.length;Vt<Bt;Vt++){let Xt=F(Ct[Vt],O[Vt],ht);_?St(Xt.x,Xt.y+y[h-1].y,y[h-1].x+bt):St(Xt.x,Xt.y,f+bt)}}}ot(),ft();function ot(){let rt=s.length/3;if(u){let Tt=0,bt=B*Tt;for(let ht=0;ht<Y;ht++){let dt=ct[ht];Ut(dt[2]+bt,dt[1]+bt,dt[0]+bt)}Tt=h+x*2,bt=B*Tt;for(let ht=0;ht<Y;ht++){let dt=ct[ht];Ut(dt[0]+bt,dt[1]+bt,dt[2]+bt)}}else{for(let Tt=0;Tt<Y;Tt++){let bt=ct[Tt];Ut(bt[2],bt[1],bt[0])}for(let Tt=0;Tt<Y;Tt++){let bt=ct[Tt];Ut(bt[0]+B*h,bt[1]+B*h,bt[2]+B*h)}}n.addGroup(rt,s.length/3-rt,0)}function ft(){let rt=s.length/3,Tt=0;st(D,Tt),Tt+=D.length;for(let bt=0,ht=T.length;bt<ht;bt++){let dt=T[bt];st(dt,Tt),Tt+=dt.length}n.addGroup(rt,s.length/3-rt,1)}function st(rt,Tt){let bt=rt.length;for(;--bt>=0;){let ht=bt,dt=bt-1;dt<0&&(dt=rt.length-1);for(let Ft=0,Ct=h+x*2;Ft<Ct;Ft++){let Vt=B*Ft,Bt=B*(Ft+1),Xt=Tt+ht+Vt,V=Tt+dt+Vt,ge=Tt+dt+Bt,ne=Tt+ht+Bt;Rt(Xt,V,ge,ne)}}}function St(rt,Tt,bt){l.push(rt),l.push(Tt),l.push(bt)}function Ut(rt,Tt,bt){wt(rt),wt(Tt),wt(bt);let ht=s.length/3,dt=v.generateTopUV(n,s,ht-3,ht-2,ht-1);kt(dt[0]),kt(dt[1]),kt(dt[2])}function Rt(rt,Tt,bt,ht){wt(rt),wt(Tt),wt(ht),wt(Tt),wt(bt),wt(ht);let dt=s.length/3,Ft=v.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);kt(Ft[0]),kt(Ft[1]),kt(Ft[3]),kt(Ft[1]),kt(Ft[2]),kt(Ft[3])}function wt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function kt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rc[s.type]().fromJSON(s)),new i(n,t.options)}},Lp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],m=t[s*3+2],M=t[r*3],x=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-f),new vt(u,1-m),new vt(M,1-d)]:[new vt(a,1-l),new vt(h,1-f),new vt(p,1-m),new vt(x,1-d)]}};function Dp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Lr=class i extends ea{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var me=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],m=[],M=[],x=[];for(let d=0;d<h;d++){let v=d*u-o;for(let y=0;y<c;y++){let _=y*f-r;m.push(_,-v,0),M.push(0,0,1),x.push(y/a),x.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let y=v+c*d,_=v+c*(d+1),b=v+1+c*(d+1),S=v+1+c*d;p.push(y,_,S),p.push(_,b,S)}this.setIndex(p),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(M,3)),this.setAttribute("uv",new le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Di=class i extends Me{constructor(t=new _n([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(r,3)),this.setAttribute("uv",new le(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,m=u.holes;$n.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,d=m.length;x<d;x++){let v=m[x];$n.isClockWise(v)===!0&&(m[x]=v.reverse())}let M=$n.triangulateShape(p,m);for(let x=0,d=m.length;x<d;x++){let v=m[x];p=p.concat(v)}for(let x=0,d=p.length;x<d;x++){let v=p[x];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let x=0,d=M.length;x<d;x++){let v=M[x],y=v[0]+f,_=v[1]+f,b=v[2]+f;n.push(y,_,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Np(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Np(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Nn=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new G,u=new G,p=[],m=[],M=[],x=[];for(let d=0;d<=n;d++){let v=[],y=d/n,_=o+y*a,b=t*Math.cos(_),S=Math.sqrt(t*t-b*b),g=0;d===0&&o===0?g=.5/e:d===n&&l===Math.PI&&(g=-.5/e);for(let E=0;E<=e;E++){let I=E/e,w=s+I*r;f.x=-S*Math.cos(w),f.y=b,f.z=S*Math.sin(w),m.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),x.push(I+g,1-y),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let y=h[d][v+1],_=h[d][v],b=h[d+1][v],S=h[d+1][v+1];(d!==0||o>0)&&p.push(y,_,S),(d!==n-1||l<Math.PI)&&p.push(_,b,S)}this.setIndex(p),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(M,3)),this.setAttribute("uv",new le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(du(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(du(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Op(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var af={clone:ns,merge:hn},Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},aa=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var la=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ca=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Do(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ha=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ec,endingEnd:ec}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nc:r=t,a=2*e-n;break;case ic:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nc:o=t,l=2*n-e;break;case ic:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),M=m*m,x=M*m,d=-u*x+2*u*M-u*m,v=(1+u)*x+(-1.5-2*u)*M+(-.5+u)*m+1,y=(-1-p)*x+(1.5+p)*M+.5*m,_=p*x-p*M;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+v*o[c+b]+y*o[l+b]+_*o[f+b];return r}},ua=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},fa=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},da=class extends Ni{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),M=1-m;for(let x=0;x!==a;++x)r[x]=o[c+x]*M+o[l+x]*m;return r}let u=a*2,p=t-1;for(let m=0;m!==a;++m){let M=o[c+m],x=o[l+m],d=p*u+m*2,v=f[d],y=f[d+1],_=t*u+m*2,b=h[_],S=h[_+1],g=zp(n,e,v,b,s);r[m]=lf(g,M,y,S,x)}return r}};function lf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Bp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function zp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=lf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Bp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Do(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break;case tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Do(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Do(this.settings)&&(mu(this.settings.inTangents,t),mu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Rd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let M=e[f+m];if(M!==e[u+m]||M!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Do(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=qo;var Oi=class extends En{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ar;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};pa.prototype.ValueTypeName="color";var ma=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="number";var ga=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)en.slerpFlat(r,0,o,c-a,o,c,l);return r}},Dr=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends En{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ar;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};xa.prototype.ValueTypeName="vector";var _a=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cf=new _a,ya=class{constructor(t){this.manager=t!==void 0?t:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=new G,Oo=new en,qn=new G,Nr=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(No,Oo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Oo,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(No,Oo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Oo,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ri=new G,gu=new vt,xu=new vt,Ge=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=As*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,gu,xu),e.subVectors(xu,gu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var va=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var vs=-90,Ms=1,Fs=class extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(vs,Ms,t,e);s.layers=this.layers,this.add(s);let r=new Ge(vs,Ms,t,e);r.layers=this.layers,this.add(r);let o=new Ge(vs,Ms,t,e);o.layers=this.layers,this.add(o);let a=new Ge(vs,Ms,t,e);a.layers=this.layers,this.add(a);let l=new Ge(vs,Ms,t,e);l.layers=this.layers,this.add(l);let c=new Ge(vs,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ma=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wc="\\[\\]\\.:\\/",Hp=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",Gp="[^"+Wc.replace("\\.","")+"]",kp=/((?:WC+[\/:])*)/.source.replace("WC",Xc),Vp=/(WCOD+)?/.source.replace("WCOD",Gp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),Xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),qp=new RegExp("^"+kp+Vp+Wp+Xp+"$"),Yp=["material","materials","bones","map"],cc=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hp,"")}static parseTrackName(t){let e=qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=cc;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);var Kc=class Kc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Kc.prototype.isMatrix2=!0;var hc=Kc;function qc(i,t,e,n){let s=Zp(n);switch(e){case Cc:return i*t;case Ic:return i*t/s.components*s.byteLength;case Pa:return i*t/s.components*s.byteLength;case zi:return i*t*2/s.components*s.byteLength;case Ia:return i*t*2/s.components*s.byteLength;case Pc:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case La:return i*t*4/s.components*s.byteLength;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:case Ua:return Math.max(i,16)*Math.max(t,8)/4;case Da:case Oa:return Math.max(i,8)*Math.max(t,8)/2;case Fa:case Ba:case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case kr:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case il:case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ol:case al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vr:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zp(i){switch(i){case Tn:case Tc:return{byteLength:1,components:1};case Hs:case wc:case wn:return{byteLength:2,components:1};case Ra:case Ca:return{byteLength:2,components:4};case Vn:case Aa:case Wn:return{byteLength:4,components:1};case Ac:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ba}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ba);function If(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $p(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){let m=f[u],M=f[p];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++u,f[u]=M)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){let M=f[p];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,v0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,G0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,Y0=`uniform sampler2D dfgLUT;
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
}`,Z0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform float backgroundBlurriness;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,Sg=`#define TOON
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
}`,bg=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,wg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Jp,alphahash_pars_fragment:Kp,alphamap_fragment:Qp,alphamap_pars_fragment:jp,alphatest_fragment:t0,alphatest_pars_fragment:e0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:o0,beginnormal_vertex:a0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:_0,common:y0,defaultnormal_vertex:v0,displacementmap_pars_vertex:M0,displacementmap_vertex:S0,emissivemap_fragment:b0,emissivemap_pars_fragment:E0,colorspace_fragment:T0,colorspace_pars_fragment:w0,envmap_fragment:A0,envmap_common_pars_fragment:R0,envmap_pars_fragment:C0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:G0,envmap_vertex:I0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:N0,fog_pars_fragment:O0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:F0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:z0,lights_pars_begin:H0,lights_toon_fragment:k0,lights_toon_pars_fragment:V0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:Z0,lights_fragment_maps:$0,lights_fragment_end:J0,lightprobes_pars_fragment:K0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:om,metalnessmap_pars_fragment:am,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:um,morphtarget_vertex:fm,normal_fragment_begin:dm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:xm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:Sm,opaque_fragment:bm,packing:Em,premultiplied_alpha_fragment:Tm,project_vertex:wm,dithering_fragment:Am,dithering_pars_fragment:Rm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Lm,shadowmap_vertex:Dm,shadowmask_pars_fragment:Nm,skinbase_vertex:Om,skinning_pars_vertex:Um,skinning_vertex:Fm,skinnormal_vertex:Bm,specularmap_fragment:zm,specularmap_pars_fragment:Hm,tonemapping_fragment:Gm,tonemapping_pars_fragment:km,transmission_fragment:Vm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:qm,uv_vertex:Ym,worldpos_vertex:Zm,background_vert:$m,background_frag:Jm,backgroundCube_vert:Km,backgroundCube_frag:Qm,cube_vert:jm,cube_frag:tg,depth_vert:eg,depth_frag:ng,distance_vert:ig,distance_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:_g,meshphysical_vert:yg,meshphysical_frag:vg,meshtoon_vert:Mg,meshtoon_frag:Sg,points_vert:bg,points_frag:Eg,shadow_vert:Tg,shadow_frag:wg,sprite_vert:Ag,sprite_frag:Rg},Nt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ei={basic:{uniforms:hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:hn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:hn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:hn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:hn([Nt.points,Nt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:hn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:hn([Nt.common,Nt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:hn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:hn([Nt.sprite,Nt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:hn([Nt.common,Nt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:hn([Nt.lights,Nt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ei.physical={uniforms:hn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var hl={r:0,b:0,g:0},Cg=new we,Lf=new se;Lf.set(-1,0,0,0,1,0,0,0,1);function Pg(i,t,e,n,s,r){let o=new jt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let _=v.backgroundBlurriness>0;y=t.get(y,_)}return y}function m(v){let y=!1,_=p(v);_===null?x(o,a):_&&_.isColor&&(x(_,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(v,y){let _=p(y);_&&_.isCubeTexture?(c===void 0&&(c=new te(new Ue(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:ns(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lf),c.material.toneMapped=ye.getTransfer(_.colorSpace)!==Te,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new te(new me(2,2),new jn({name:"BackgroundMaterial",uniforms:ns(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ye.getTransfer(_.colorSpace)!==Te,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function x(v,y){v.getRGB(hl,Vc(i)),e.buffers.color.setClear(hl.r,hl.g,hl.b,y,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,x(o,a)},render:m,addToRenderList:M,dispose:d}}function Ig(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(T,C,R,A,D){let F=!1,B=f(T,A,R,C);r!==B&&(r=B,c(r.object)),F=p(T,A,R,D),F&&m(T,A,R,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(T,C,R,A),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function f(T,C,R,A){let D=A.wireframe===!0,F=n[C.id];F===void 0&&(F={},n[C.id]=F);let B=T.isInstancedMesh===!0?T.id:0,q=F[B];q===void 0&&(q={},F[B]=q);let k=q[R.id];k===void 0&&(k={},q[R.id]=k);let z=k[D];return z===void 0&&(z=u(l()),k[D]=z),z}function u(T){let C=[],R=[],A=[];for(let D=0;D<e;D++)C[D]=0,R[D]=0,A[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:A,object:T,attributes:{},index:null}}function p(T,C,R,A){let D=r.attributes,F=C.attributes,B=0,q=R.getAttributes();for(let k in q)if(q[k].location>=0){let O=D[k],$=F[k];if($===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),O===void 0||O.attribute!==$||$&&O.data!==$.data)return!0;B++}return r.attributesNum!==B||r.index!==A}function m(T,C,R,A){let D={},F=C.attributes,B=0,q=R.getAttributes();for(let k in q)if(q[k].location>=0){let O=F[k];O===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(O=T.instanceColor));let $={};$.attribute=O,O&&O.data&&($.data=O.data),D[k]=$,B++}r.attributes=D,r.attributesNum=B,r.index=A}function M(){let T=r.newAttributes;for(let C=0,R=T.length;C<R;C++)T[C]=0}function x(T){d(T,0)}function d(T,C){let R=r.newAttributes,A=r.enabledAttributes,D=r.attributeDivisors;R[T]=1,A[T]===0&&(i.enableVertexAttribArray(T),A[T]=1),D[T]!==C&&(i.vertexAttribDivisor(T,C),D[T]=C)}function v(){let T=r.newAttributes,C=r.enabledAttributes;for(let R=0,A=C.length;R<A;R++)C[R]!==T[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function y(T,C,R,A,D,F,B){B===!0?i.vertexAttribIPointer(T,C,R,D,F):i.vertexAttribPointer(T,C,R,A,D,F)}function _(T,C,R,A){M();let D=A.attributes,F=R.getAttributes(),B=C.defaultAttributeValues;for(let q in F){let k=F[q];if(k.location>=0){let z=D[q];if(z===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(z=T.instanceColor)),z!==void 0){let O=z.normalized,$=z.itemSize,ct=t.get(z);if(ct===void 0)continue;let Y=ct.buffer,nt=ct.type,ot=ct.bytesPerElement,ft=nt===i.INT||nt===i.UNSIGNED_INT||z.gpuType===Aa;if(z.isInterleavedBufferAttribute){let st=z.data,St=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Ut=z.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Rt=0;Rt<k.locationSize;Rt++)d(k.location+Rt,st.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Rt=0;Rt<k.locationSize;Rt++)x(k.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Rt=0;Rt<k.locationSize;Rt++)y(k.location+Rt,$/k.locationSize,nt,O,St*ot,(Ut+$/k.locationSize*Rt)*ot,ft)}else{if(z.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)d(k.location+st,z.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let st=0;st<k.locationSize;st++)x(k.location+st);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let st=0;st<k.locationSize;st++)y(k.location+st,$/k.locationSize,nt,O,$*ot,$/k.locationSize*st*ot,ft)}}else if(B!==void 0){let O=B[q];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(k.location,O);break;case 3:i.vertexAttrib3fv(k.location,O);break;case 4:i.vertexAttrib4fv(k.location,O);break;default:i.vertexAttrib1fv(k.location,O)}}}}v()}function b(){I();for(let T in n){let C=n[T];for(let R in C){let A=C[R];for(let D in A){let F=A[D];for(let B in F)h(F[B].object),delete F[B];delete A[D]}}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let C=n[T.id];for(let R in C){let A=C[R];for(let D in A){let F=A[D];for(let B in F)h(F[B].object),delete F[B];delete A[D]}}delete n[T.id]}function g(T){for(let C in n){let R=n[C];for(let A in R){let D=R[A];if(D[T.id]===void 0)continue;let F=D[T.id];for(let B in F)h(F[B].object),delete F[B];delete D[T.id]}}}function E(T){for(let C in n){let R=n[C],A=T.isInstancedMesh===!0?T.id:0,D=R[A];if(D!==void 0){for(let F in D){let B=D[F];for(let q in B)h(B[q].object),delete B[q];delete D[F]}delete R[A],Object.keys(R).length===0&&delete n[C]}}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:x,disableUnusedAttributes:v}}function Lg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Xn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let E=g===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Tn&&g!==Wn&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:b,samples:S}}function Ng(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,M=f.clipIntersection,x=f.clipShadows,d=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let v=r?0:n,y=v*4,_=d.clippingState||null;l.value=_,_=h(m,u,y,p);for(let b=0;b!==y;++b)_[b]=e[b];d.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let M=f!==null?f.length:0,x=null;if(M!==0){if(x=l.value,m!==!0||x===null){let d=p+M*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<d)&&(x=new Float32Array(d));for(let y=0,_=p;y!==M;++y,_+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}var qr=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Qi});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=pn),new Fs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},hf=256,Og=3,Ug=20,Df=256,Nf=16,Fg=3,Bg=new G,zg=new jt,fl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new te(new Ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Bg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(zg));let x=new Fs(n,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hf,zc(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===zs?this._setSize(t.image.length===0?hf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=uf(t,!1,!1),n=Math.log2(t)-Og;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ts||t.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ff()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hg(),this._integrationMaterial=Gg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Df*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function uf(i,t,e){return new qr(i,{minFilter:mi,generateMipmaps:t,type:wn,colorSpace:lr,depthBuffer:e})}function Yr(i,t,e){return new jn({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Ve,blending:Qi,depthTest:!1,depthWrite:!1})}function Hg(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function Gg(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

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
	`)}function kg(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ug}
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
	`)}function ff(){return Yr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function df(){return Yr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ea||p===Ta)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let M=new qr(m.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===Ea||p===Ta,M=p===ts||p===zs;if(m||M){let x=e.get(u),d=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new fl(i)),x=m?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let v=u.image;return m&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new fl(i)),x=m?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,p){return p===Ea?u.mapping=ts:p===Ta&&(u.mapping=zs),u}function l(u){let p=0,m=6;for(let M=0;M<m;M++)u[M]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Wg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ir("WebGLRenderer: "+n+" extension not supported."),s}}}function Xg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(m){let M=m.attributes;for(let x in M)t.update(M[x],i.ARRAY_BUFFER)}function f(m){let M=m.index,x=m.attributes.position,d=0;if(x===void 0)return;let v=M!==null?M.array.length:x.array.length/3-1,y=x.count>=65535?gr:mr,_=new y(Math.ceil(v/3)*6,1),b=_.array;if(M!==null){let g=M.array;d=M.version;for(let E=0,I=0;E<v;E+=3){let w=g[E+0],T=g[E+1],C=g[E+2];b[I++]=w,b[I++]=T,b[I++]=T,b[I++]=C,b[I++]=C,b[I++]=w}}else{d=x.version;for(let g=0,E=0;g<v;g+=3){let I=g+0,w=g+1,T=g+2;b[E++]=I,b[E++]=w,b[E++]=w,b[E++]=T,b[E++]=T,b[E++]=I}}_.version=d;let S=r.get(m);S&&t.remove(S),r.set(m,_)}function u(m){let M=r.get(m);if(M){let x=m.index;x!==null&&M.version<x.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function qg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let M=0;for(let x=0;x<p;x++)M+=u[x];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zg(i,t,e){let n=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let I=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),M===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*b*4*f),g=new dr(S,_,b,f);g.type=Wn,g.needsUpdate=!0;let E=y*4;for(let w=0;w<f;w++){let T=x[w],C=d[w],R=v[w],A=_*b*4*w;for(let D=0;D<T.count;D++){let F=D*E;p===!0&&(s.fromBufferAttribute(T,D),S[A+F+0]=s.x,S[A+F+1]=s.y,S[A+F+2]=s.z,S[A+F+3]=0),m===!0&&(s.fromBufferAttribute(C,D),S[A+F+4]=s.x,S[A+F+5]=s.y,S[A+F+6]=s.z,S[A+F+7]=0),M===!0&&(s.fromBufferAttribute(R,D),S[A+F+8]=s.x,S[A+F+9]=s.y,S[A+F+10]=s.z,S[A+F+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new vt(_,b)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $g(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Jg={[xc]:"LINEAR_TONE_MAPPING",[_c]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[Sc]:"AGX_TONE_MAPPING",[bc]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function Kg(i,t,e,n,s,r){let o=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let f=new aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new te(h,f),p=new va(-1,1,1,-1,0,1),m=null,M=null,x=!1,d,v=null,y=[],_=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let g=0;g<y.length;g++){let E=y[g];E.setSize&&E.setSize(b,S)}},this.setEffects=function(b){y=b,_=y.length>0&&y[0].isRenderPass===!0;let S=o.width,g=o.height;y.length>0&&a===null&&(a=new gn(S,g,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(S,g,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&y.some(I=>I.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new di(S,g),r===!0&&(c.format=gi,c.type=es)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let I=0;I<y.length;I++){let w=y[I];w.setSize&&w.setSize(S,g),E&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(b,S){if(x||b.toneMapping===On&&y.length===0)return!1;if(v=S,S!==null){let g=S.width,E=S.height;(o.width!==g||o.height!==E)&&this.setSize(g,E)}return _===!1&&b.setRenderTarget(o),d=b.toneMapping,b.toneMapping=On,!0},this.hasRenderPass=function(){return _},this.end=function(b,S){b.toneMapping=d,x=!0;let g=o,E=a;for(let I=0;I<y.length;I++){let w=y[I];w.enabled!==!1&&(w.render(b,E,g,S),w.needsSwap!==!1&&(g=E,E=E===a?l:a))}if(m!==b.outputColorSpace||M!==b.toneMapping){m=b.outputColorSpace,M=b.toneMapping,f.defines={},ye.getTransfer(m)===Te&&(f.defines.SRGB_TRANSFER="");let I=Jg[M];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(v),b.render(u,p),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Of=new mn,Uf=new di(1,1),Ff=new Sr(1),Bf=new dr,zf=new $o,Hf=new vr,pf=[],mf=[],gf=new Float32Array(16),xf=new Float32Array(9),_f=new Float32Array(4);function ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pl(i,t){let e=mf[t];e===void 0&&(e=new Int32Array(t),mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;_f.set(n),i.uniformMatrix2fv(this.addr,!1,_f),Ze(e,n)}}function ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;xf.set(n),i.uniformMatrix3fv(this.addr,!1,xf),Ze(e,n)}}function sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),Ze(e,n)}}function rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function ml(i){return i.version===0&&(i.compareFunction=Oc,i.needsUpdate=!0),i}function dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ml(Uf):r=Of,e.setTexture2D(t||r,s)}function px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ml(Ff):r=Hf,e.setTextureCube(t||r,s)}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bf,s)}function xx(i){switch(i){case 5126:return Qg;case 35664:return jg;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function _x(i,t){i.uniform1fv(this.addr,t)}function yx(i,t){let e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function vx(i,t){let e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function Mx(i,t){let e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function Sx(i,t){let e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bx(i,t){let e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ex(i,t){let e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tx(i,t){i.uniform1iv(this.addr,t)}function wx(i,t){i.uniform2iv(this.addr,t)}function Ax(i,t){i.uniform3iv(this.addr,t)}function Rx(i,t){i.uniform4iv(this.addr,t)}function Cx(i,t){i.uniform1uiv(this.addr,t)}function Px(i,t){i.uniform2uiv(this.addr,t)}function Ix(i,t){i.uniform3uiv(this.addr,t)}function Lx(i,t){i.uniform4uiv(this.addr,t)}function Dx(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ml(Uf):o=Of;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Nx(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zf,r[o])}function Ox(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ml(Ff):o=Hf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ux(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bf,r[o])}function Fx(i){switch(i){case 5126:return _x;case 35664:return yx;case 35665:return vx;case 35666:return Mx;case 35674:return Sx;case 35675:return bx;case 35676:return Ex;case 5124:case 35670:return Tx;case 35667:case 35671:return wx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Ux}}var th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xx(e.type)}},eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fx(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function yf(i,t){i.seq.push(t),i.map[t.id]=t}function Bx(i,t,e){let n=i.name,s=n.length;for(Qc.lastIndex=0;;){let r=Qc.exec(n),o=Qc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yf(e,c===void 0?new th(a,i,t):new eh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new nh(a),yf(e,f)),e=f}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Bx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zx=37297,Hx=0;function Gx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mf=new se;function kx(i){ye._getMatrix(Mf,ye.workingColorSpace,i);let t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case cr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Gx(i.getShaderSource(t),a)}else return r}function Vx(i,t){let e=kx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wx={[xc]:"Linear",[_c]:"Reinhard",[yc]:"Cineon",[vc]:"ACESFilmic",[Sc]:"AgX",[bc]:"Neutral",[Mc]:"Custom"};function Xx(i,t){let e=Wx[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ul=new G;function qx(){ye.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),t=ul.y.toFixed(4),e=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Zx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $x(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xr(i){return i!==""}function bf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ef(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(Jx,Kx)}function Kx(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ih(e)}var Qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(Qx,jx)}function jx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var t_={[Or]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function e_(i){return t_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n_={[zs]:"ENVMAP_MODE_REFRACTION"};function i_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s_={[gc]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function r_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":s_[i.combine]||"ENVMAP_BLENDING_NONE"}function o_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=e_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i_(e),f=r_(e),u=Yx(e),p=Zx(r),m=s.createProgram(),M,x,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xr).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xr).join(`
`),x.length>0&&(x+=`
`)):(M=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),x=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?fe.tonemapping_pars_fragment:"",e.toneMapping!==On?Xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Vx("linearToOutputTexel",e.outputColorSpace),qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),o=ih(o),o=bf(o,e),o=Ef(o,e),a=ih(a),a=bf(a,e),a=Ef(a,e),o=Tf(o),a=Tf(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=d+M+o,y=d+x+a,_=vf(s,s.VERTEX_SHADER,v),b=vf(s,s.FRAGMENT_SHADER,y);s.attachShader(m,_),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(w){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(_)||"",R=s.getShaderInfoLog(b)||"",A=T.trim(),D=C.trim(),F=R.trim(),B=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,b);else{let k=Sf(s,_,"vertex"),z=Sf(s,b,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+A+`
`+k+`
`+z)}else A!==""?Kt("WebGLProgram: Program Info Log:",A):(D===""||F==="")&&(q=!1);q&&(w.diagnostics={runnable:B,programLog:A,vertexShader:{log:D,prefix:M},fragmentShader:{log:F,prefix:x}})}s.deleteShader(_),s.deleteShader(b),g=new Gs(s,m),E=$x(s,m)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,zx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=b,this}var a_=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rh(t),e.set(t,n)),n}},rh=class{constructor(t){this.id=a_++,this.code=t,this.usedTimes=0}};function l_(i){return i===zi||i===kr||i===Vr}function c_(i,t,e,n,s,r){let o=new pr,a=new sh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,E,I,w,T,C){let R=w.fog,A=T.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||D,F),q=u[g.type],k=n.precision;g.precision!==null&&(k=n.getMaxPrecision(g.precision),k!==g.precision&&Kt("WebGLProgram.getParameters:",g.precision,"not supported, using",k,"instead."));let z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,O=z!==void 0?z.length:0,$=0;A.morphAttributes.position!==void 0&&($=1),A.morphAttributes.normal!==void 0&&($=2),A.morphAttributes.color!==void 0&&($=3);let ct,Y,nt,ot;if(q){let Dt=ei[q];ct=Dt.vertexShader,Y=Dt.fragmentShader}else{ct=g.vertexShader,Y=g.fragmentShader;let Dt=a.getVertexShaderStage(g),Ae=a.getFragmentShaderStage(g);a.update(g,Dt,Ae),nt=Dt.id,ot=Ae.id}let ft=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),St=T.isInstancedMesh===!0,Ut=T.isBatchedMesh===!0,Rt=!!g.map,wt=!!g.matcap,kt=!!B,rt=kt&&B.isPMREMTexture===!0,Tt=!!g.aoMap,bt=!!g.lightMap,ht=!!g.bumpMap&&g.wireframe===!1,dt=!!g.normalMap,Ft=!!g.displacementMap,Ct=!!g.emissiveMap,Vt=!!g.metalnessMap,Bt=!!g.roughnessMap,Xt=g.anisotropy>0,V=g.clearcoat>0,ge=g.diffuseRoughness>0,ne=g.dispersion>0,$t=g.retroreflectivity>0,Et=g.iridescence>0,Ee=g.sheen>0,qt=g.transmission>0,Jt=Xt&&!!g.anisotropyMap,U=V&&!!g.clearcoatMap,P=V&&!!g.clearcoatNormalMap,Q=V&&!!g.clearcoatRoughnessMap,yt=ge&&!!g.diffuseRoughnessMap,lt=Et&&!!g.iridescenceMap,At=Et&&!!g.iridescenceThicknessMap,Z=Ee&&!!g.sheenColorMap,X=Ee&&!!g.sheenRoughnessMap,J=!!g.specularMap,at=!!g.specularColorMap,H=!!g.specularIntensityMap,K=qt&&!!g.transmissionMap,tt=qt&&!!g.thicknessMap,ut=!!g.gradientMap,pt=!!g.alphaMap,gt=g.alphaTest>0,Lt=!!g.alphaHash,Qt=!!g.extensions,mt=On;g.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Wt=rt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ie={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:ct,fragmentShader:Y,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:ot,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:k,batching:Ut,batchingColor:Ut&&T._colorsTexture!==null,instancing:St,instancingColor:St&&T.instanceColor!==null,instancingMorph:St&&T.morphTexture!==null,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:wt,envMap:kt,envMapMode:kt&&B.mapping,envMapPMREM:rt,envMapMaxLod:rt?Wt.length-1:null,envMapSize:rt?Wt[0].width:null,aoMap:Tt,lightMap:bt,bumpMap:ht,normalMap:dt,displacementMap:Ft,emissiveMap:Ct,normalMapObjectSpace:dt&&g.normalMapType===Vu,normalMapTangentSpace:dt&&g.normalMapType===Lc,packedNormalMap:dt&&g.normalMapType===Lc&&l_(g.normalMap.format),metalnessMap:Vt,roughnessMap:Bt,anisotropy:Xt,anisotropyMap:Jt,clearcoat:V,clearcoatMap:U,clearcoatNormalMap:P,clearcoatRoughnessMap:Q,diffuseRoughness:ge,diffuseRoughnessMap:yt,dispersion:ne,retroreflection:$t,iridescence:Et,iridescenceMap:lt,iridescenceThicknessMap:At,sheen:Ee,sheenColorMap:Z,sheenRoughnessMap:X,specularMap:J,specularColorMap:at,specularIntensityMap:H,transmission:qt,transmissionMap:K,thicknessMap:tt,gradientMap:ut,opaque:g.transparent===!1&&g.blending===Bi&&g.alphaToCoverage===!1,alphaMap:pt,alphaTest:gt,alphaHash:Lt,combine:g.combine,mapUv:Rt&&p(g.map.channel),aoMapUv:Tt&&p(g.aoMap.channel),lightMapUv:bt&&p(g.lightMap.channel),bumpMapUv:ht&&p(g.bumpMap.channel),normalMapUv:dt&&p(g.normalMap.channel),displacementMapUv:Ft&&p(g.displacementMap.channel),emissiveMapUv:Ct&&p(g.emissiveMap.channel),metalnessMapUv:Vt&&p(g.metalnessMap.channel),roughnessMapUv:Bt&&p(g.roughnessMap.channel),anisotropyMapUv:Jt&&p(g.anisotropyMap.channel),clearcoatMapUv:U&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:P&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:At&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Z&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(g.sheenRoughnessMap.channel),specularMapUv:J&&p(g.specularMap.channel),specularColorMapUv:at&&p(g.specularColorMap.channel),specularIntensityMapUv:H&&p(g.specularIntensityMap.channel),transmissionMapUv:K&&p(g.transmissionMap.channel),thicknessMapUv:tt&&p(g.thicknessMap.channel),alphaMapUv:pt&&p(g.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(dt||Xt),vertexNormals:!!A.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!A.attributes.uv&&(Rt||pt),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||A.attributes.normal===void 0&&dt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:$,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:C.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&ye.getTransfer(g.map.colorSpace)===Te,decodeVideoTextureEmissive:Ct&&g.emissiveMap.isVideoTexture===!0&&ye.getTransfer(g.emissiveMap.colorSpace)===Te,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===qe,flipSided:g.side===Ve,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&g.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function M(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)E.push(I),E.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(x(E,g),d(E,g),E.push(i.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function x(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function d(g,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let E=u[g.type],I;if(E){let w=ei[E];I=af.clone(w.uniforms)}else I=g.uniforms;return I}function y(g,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new o_(i,E,g,s),c.push(I),h.set(E,I)),I}function _(g){if(--g.usedTimes===0){let E=c.indexOf(g);c[E]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:S}}function h_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function u_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Af(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,M,x,d){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:x,group:d},i[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=m,v.materialVariant=o(u),v.groupOrder=M,v.renderOrder=u.renderOrder,v.z=x,v.group=d),t++,v}function l(u,p,m,M,x,d,v){v.reversedDepth===!0&&(x=-x);let y=a(u,p,m,M,x,d);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(u,p,m,M,x,d){let v=a(u,p,m,M,x,d);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||u_),n.length>1&&n.sort(p||Af),s.length>1&&s.sort(p||Af)}function f(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function f_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Rf,i.set(n,[o])):s>=r.length?(o=new Rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function d_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new jt};break;case"SpotLight":e={position:new G,direction:new G,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function p_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var m_=0;function g_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x_(i){let t=new d_,e=p_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new we,o=new we;function a(c){let h=0,f=0,u=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let p=0,m=0,M=0,x=0,d=0,v=0,y=0,_=0,b=0,S=0,g=0,E=0,I=0,w=0;c.sort(g_);for(let C=0,R=c.length;C<R;C++){let A=c[C],D=A.color,F=A.intensity,B=A.distance,q=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===zi?q=A.shadow.map.texture:q=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=D.r*F,f+=D.g*F,u+=D.b*F;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],F);w++}else if(A.isSunLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,O=e.get(A);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=O,n.sunShadowMap[m]=q;let $=z.getViewportCount();for(let ct=0;ct<$;ct++)n.sunShadowMatrix[M+ct]=z.getMatrix(ct),n.sunShadowCascade[M+ct]=z._cascadeData[ct];M+=$,m++}n.sun[p]=k,p++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,O=e.get(A);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.directionalShadow[x]=O,n.directionalShadowMap[x]=q,n.directionalShadowMatrix[x]=A.shadow.matrix,b++}n.directional[x]=k,x++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(D).multiplyScalar(F),k.distance=B,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[v]=k;let z=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,z.updateMatrices(A),A.castShadow&&I++),n.spotLightMatrix[v]=z.matrix,A.castShadow){let O=e.get(A);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=q,g++}v++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(D).multiplyScalar(F),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[y]=k,y++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let z=A.shadow,O=e.get(A);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,n.pointShadow[d]=O,n.pointShadowMap[d]=q,n.pointShadowMatrix[d]=A.shadow.matrix,S++}n.point[d]=k,d++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(F),k.groundColor.copy(A.groundColor).multiplyScalar(F),n.hemi[_]=k,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==p||T.directionalLength!==x||T.pointLength!==d||T.spotLength!==v||T.rectAreaLength!==y||T.hemiLength!==_||T.numSunShadows!==m||T.numDirectionalShadows!==b||T.numPointShadows!==S||T.numSpotShadows!==g||T.numSpotMaps!==E||T.numLightProbes!==w)&&(n.sun.length=p,n.directional.length=x,n.spot.length=v,n.rectArea.length=y,n.point.length=d,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=w,T.sunLength=p,T.directionalLength=x,T.pointLength=d,T.spotLength=v,T.rectAreaLength=y,T.hemiLength=_,T.numSunShadows=m,T.numDirectionalShadows=b,T.numPointShadows=S,T.numSpotShadows=g,T.numSpotMaps=E,T.numLightProbes=w,n.version=m_++)}function l(c,h){let f=0,u=0,p=0,m=0,M=0,x=0,d=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let _=c[v];if(_.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(d),f++}else if(_.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),u++}else if(_.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),m++}else if(_.isRectAreaLight){let b=n.rectArea[M];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),o.identity(),r.copy(_.matrixWorld),r.premultiply(d),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),M++}else if(_.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(d),x++}}}return{setup:a,setupView:l,state:n}}function Cf(i){let t=new x_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function __(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cf(i),t.set(s,[a])):r>=o.length?(a=new Cf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`,M_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],S_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Pf=new we,Wr=new G,jc=new G;function b_(i,t,e){let n=new Ji,s=new vt,r=new vt,o=new He,a=new la,l=new ca,c={},h=e.maxTextureSize,f={[Fi]:Ve,[Ve]:Fi,[qe]:qe},u=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:y_,fragmentShader:v_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new te(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let d=this.type;this.render=function(S,g,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===vu&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let I=i.getRenderTarget(),w=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Qi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=d!==this.type;R&&g.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(D=>D.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,D=S.length;A<D;A++){let F=S[A],B=F.shadow;if(B===void 0){Kt("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||R===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Bs){if(F.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new gn(s.x,s.y,{format:zi,type:wn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new di(s.x,s.y,Wn),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=ui,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=tn,B.map.depthTexture.magFilter=tn}else F.isPointLight?(B.map=new qr(s.x),B.map.depthTexture=new Sr(s.x,Vn)):(B.map=new gn(s.x,s.y),B.map.depthTexture=new di(s.x,s.y,Vn)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=ui,this.type===Or?(B.map.depthTexture.compareFunction=k?Nc:Dc,B.map.depthTexture.minFilter=pn,B.map.depthTexture.magFilter=pn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=tn,B.map.depthTexture.magFilter=tn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();F.isPointLight!==!0&&B.updateMatrices(F,E);let O=B.camera.layers.mask&4294967294?B.camera.layers:E.layers;for(let $=0;$<z;$++){let ct=B.getCamera($);if(F.isPointLight){let Y=B.camera,nt=B.matrix,ot=F.distance||Y.far;ot!==Y.far&&(Y.far=ot,Y.updateProjectionMatrix()),Wr.setFromMatrixPosition(F.matrixWorld),Y.position.copy(Wr),jc.copy(Y.position),jc.add(M_[$]),Y.up.copy(S_[$]),Y.lookAt(jc),Y.updateMatrixWorld(),nt.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Pf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Pf,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,$),i.clear();else{$===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport($);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),C.viewport(o)}n=B.getFrustum($),_(g,E,ct,F,O,this.type)}B.isPointLightShadow!==!0&&this.type===Bs&&v(B,E),B.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(I,w,T)};function v(S,g){let E=t.update(M);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new gn(s.x,s.y,{format:zi,type:wn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,E,u,M,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,E,p,M,null)}function y(S,g,E,I){let w=null,T=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)w=T;else if(w=E.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let C=w.uuid,R=g.uuid,A=c[C];A===void 0&&(A={},c[C]=A);let D=A[R];D===void 0&&(D=w.clone(),A[R]=D,g.addEventListener("dispose",b)),w=D}if(w.visible=g.visible,w.wireframe=g.wireframe,I===Bs?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:f[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=i.properties.get(w);C.light=E}return w}function _(S,g,E,I,w,T){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===Bs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let A=t.update(S),D=S.material;if(Array.isArray(D)){let F=A.groups;for(let B=0,q=F.length;B<q;B++){let k=F[B],z=D[k.materialIndex];if(z&&z.visible){let O=y(S,z,I,T);S.onBeforeShadow(i,S,g,E,A,O,k),i.renderBufferDirect(E,null,A,O,S,k),S.onAfterShadow(i,S,g,E,A,O,k)}}}else if(D.visible){let F=y(S,D,I,T);S.onBeforeShadow(i,S,g,E,A,F,null),i.renderBufferDirect(E,null,A,F,S,null),S.onAfterShadow(i,S,g,E,A,F,null)}}let R=S.children;for(let A=0,D=R.length;A<D;A++)_(R[A],g,E,I,w,T)}function b(S){S.target.removeEventListener("dispose",b);for(let E in c){let I=c[E],w=S.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function E_(i,t){function e(){let H=!1,K=new He,tt=null,ut=new He(0,0,0,0);return{setMask:function(pt){tt!==pt&&!H&&(i.colorMask(pt,pt,pt,pt),tt=pt)},setLocked:function(pt){H=pt},setClear:function(pt,gt,Lt,Qt,mt){mt===!0&&(pt*=Qt,gt*=Qt,Lt*=Qt),K.set(pt,gt,Lt,Qt),ut.equals(K)===!1&&(i.clearColor(pt,gt,Lt,Qt),ut.copy(K))},reset:function(){H=!1,tt=null,ut.set(-1,0,0,0)}}}function n(){let H=!1,K=!1,tt=null,ut=null,pt=null;return{setReversed:function(gt){if(K!==gt){let Lt=t.get("EXT_clip_control");gt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),K=gt;let Qt=pt;pt=null,this.setClear(Qt)}},getReversed:function(){return K},setTest:function(gt){gt?st(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(gt){tt!==gt&&!H&&(i.depthMask(gt),tt=gt)},setFunc:function(gt){if(K&&(gt=ju[gt]),ut!==gt){switch(gt){case Bo:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Ho:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Vo:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=gt}},setLocked:function(gt){H=gt},setClear:function(gt){pt!==gt&&(pt=gt,K&&(gt=1-gt),i.clearDepth(gt))},reset:function(){H=!1,tt=null,ut=null,pt=null,K=!1}}}function s(){let H=!1,K=null,tt=null,ut=null,pt=null,gt=null,Lt=null,Qt=null,mt=null;return{setTest:function(Wt){H||(Wt?st(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(Wt){K!==Wt&&!H&&(i.stencilMask(Wt),K=Wt)},setFunc:function(Wt,ie,Dt){(tt!==Wt||ut!==ie||pt!==Dt)&&(i.stencilFunc(Wt,ie,Dt),tt=Wt,ut=ie,pt=Dt)},setOp:function(Wt,ie,Dt){(gt!==Wt||Lt!==ie||Qt!==Dt)&&(i.stencilOp(Wt,ie,Dt),gt=Wt,Lt=ie,Qt=Dt)},setLocked:function(Wt){H=Wt},setClear:function(Wt){mt!==Wt&&(i.clearStencil(Wt),mt=Wt)},reset:function(){H=!1,K=null,tt=null,ut=null,pt=null,gt=null,Lt=null,Qt=null,mt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],M=null,x=!1,d=null,v=null,y=null,_=null,b=null,S=null,g=null,E=new jt(0,0,0),I=0,w=!1,T=null,C=null,R=null,A=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=q>=2);let z=null,O={},$=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Y=new He().fromArray($),nt=new He().fromArray(ct);function ot(H,K,tt,ut){let pt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(H,gt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<tt;Lt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(K+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return gt}let ft={};ft[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Es),ht(!1),dt(uc),st(i.CULL_FACE),Tt(Qi);function st(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function St(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Ut(H,K){return u[H]!==K?(i.bindFramebuffer(H,K),u[H]=K,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=K),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Rt(H,K){let tt=m,ut=!1;if(H){tt=p.get(K),tt===void 0&&(tt=[],p.set(K,tt));let pt=H.textures;if(tt.length!==pt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Lt=pt.length;gt<Lt;gt++)tt[gt]=i.COLOR_ATTACHMENT0+gt;tt.length=pt.length,ut=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,ut=!0);ut&&i.drawBuffers(tt)}function wt(H){return M!==H?(i.useProgram(H),M=H,!0):!1}let kt={[ji]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};kt[Eu]=i.MIN,kt[Tu]=i.MAX;let rt={[wu]:i.ZERO,[Au]:i.ONE,[Ru]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[Nu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[mc]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Ou]:i.CONSTANT_COLOR,[Uu]:i.ONE_MINUS_CONSTANT_COLOR,[Fu]:i.CONSTANT_ALPHA,[Bu]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(H,K,tt,ut,pt,gt,Lt,Qt,mt,Wt){if(H===Qi){x===!0&&(St(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),H!==Mu){if(H!==d||Wt!==w){if((v!==ji||b!==ji)&&(i.blendEquation(i.FUNC_ADD),v=ji,b=ji),Wt)switch(H){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ur:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",H);break}else switch(H){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",H);break}y=null,_=null,S=null,g=null,E.set(0,0,0),I=0,d=H,w=Wt}return}pt=pt||K,gt=gt||tt,Lt=Lt||ut,(K!==v||pt!==b)&&(i.blendEquationSeparate(kt[K],kt[pt]),v=K,b=pt),(tt!==y||ut!==_||gt!==S||Lt!==g)&&(i.blendFuncSeparate(rt[tt],rt[ut],rt[gt],rt[Lt]),y=tt,_=ut,S=gt,g=Lt),(Qt.equals(E)===!1||mt!==I)&&(i.blendColor(Qt.r,Qt.g,Qt.b,mt),E.copy(Qt),I=mt),d=H,w=!1}function bt(H,K){H.side===qe?St(i.CULL_FACE):st(i.CULL_FACE);let tt=H.side===Ve;K&&(tt=!tt),ht(tt),H.blending===Bi&&H.transparent===!1?Tt(Qi):Tt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let ut=H.stencilWrite;a.setTest(ut),ut&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ct(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(H){T!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),T=H)}function dt(H){H!==_u?(st(i.CULL_FACE),H!==C&&(H===uc?i.cullFace(i.BACK):H===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),C=H}function Ft(H){H!==R&&(B&&i.lineWidth(H),R=H)}function Ct(H,K,tt){H?(st(i.POLYGON_OFFSET_FILL),(A!==K||D!==tt)&&(A=K,D=tt,o.getReversed()&&(K=-K,tt=-tt),i.polygonOffset(K,tt))):St(i.POLYGON_OFFSET_FILL)}function Vt(H){H?st(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function Bt(H){H===void 0&&(H=i.TEXTURE0+F-1),z!==H&&(i.activeTexture(H),z=H)}function Xt(H,K,tt){tt===void 0&&(z===null?tt=i.TEXTURE0+F-1:tt=z);let ut=O[tt];ut===void 0&&(ut={type:void 0,texture:void 0},O[tt]=ut),(ut.type!==H||ut.texture!==K)&&(z!==tt&&(i.activeTexture(tt),z=tt),i.bindTexture(H,K||ft[H]),ut.type=H,ut.texture=K)}function V(){let H=O[z];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function $t(){try{i.texSubImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function Et(){try{i.texSubImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function Jt(){try{i.texStorage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function U(){try{i.texStorage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function P(){try{i.texImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function Q(){try{i.texImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function yt(H){return f[H]!==void 0?f[H]:i.getParameter(H)}function lt(H,K){f[H]!==K&&(i.pixelStorei(H,K),f[H]=K)}function At(H){Y.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Y.copy(H))}function Z(H){nt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),nt.copy(H))}function X(H,K){let tt=c.get(K);tt===void 0&&(tt=new WeakMap,c.set(K,tt));let ut=tt.get(H);ut===void 0&&(ut=i.getUniformBlockIndex(K,H.name),i.uniformBlockBinding(K,ut,ut),tt.set(H,ut))}function J(H,K,tt){let pt=c.get(K).get(H);l[pt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,tt),l[pt]=tt)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},z=null,O={},u={},l={},p=new WeakMap,m=[],M=null,x=!1,d=null,v=null,y=null,_=null,b=null,S=null,g=null,E=new jt(0,0,0),I=0,w=!1,T=null,C=null,R=null,A=null,D=null,Y.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:St,bindFramebuffer:Ut,drawBuffers:Rt,useProgram:wt,setBlending:Tt,setMaterial:bt,setFlipSided:ht,setCullFace:dt,setLineWidth:Ft,setPolygonOffset:Ct,setScissorTest:Vt,activeTexture:Bt,bindTexture:Xt,unbindTexture:V,compressedTexImage2D:ge,compressedTexImage3D:ne,texImage2D:P,texImage3D:Q,pixelStorei:lt,getParameter:yt,updateUBOMapping:X,uniformBlockBinding:J,texStorage2D:Jt,texStorage3D:U,texSubImage2D:$t,texSubImage3D:Et,compressedTexSubImage2D:Ee,compressedTexSubImage3D:qt,scissor:At,viewport:Z,reset:at}}function T_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,M=new FinalizationRegistry(U=>m.delete(U)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(U,P){return x?new OffscreenCanvas(U,P):ur("canvas")}function v(U,P,Q){let yt=1,lt=Jt(U);if((lt.width>Q||lt.height>Q)&&(yt=Q/Math.max(lt.width,lt.height)),yt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let At=Math.floor(yt*lt.width),Z=Math.floor(yt*lt.height);u===void 0&&(u=d(At,Z));let X=P?d(At,Z):u;return X.width=At,X.height=Z,X.getContext("2d").drawImage(U,0,0,At,Z),Kt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+At+"x"+Z+")."),X}else return"data"in U&&Kt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),U;return U}function y(U){return U.generateMipmaps}function _(U){i.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(U,P,Q,yt,lt,At=!1){if(U!==null){if(i[U]!==void 0)return i[U];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Z;yt&&(Z=t.get("EXT_texture_norm16"),Z||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=P;if(P===i.RED&&(Q===i.FLOAT&&(X=i.R32F),Q===i.HALF_FLOAT&&(X=i.R16F),Q===i.UNSIGNED_BYTE&&(X=i.R8),Q===i.UNSIGNED_SHORT&&Z&&(X=Z.R16_EXT),Q===i.SHORT&&Z&&(X=Z.R16_SNORM_EXT)),P===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(X=i.R8UI),Q===i.UNSIGNED_SHORT&&(X=i.R16UI),Q===i.UNSIGNED_INT&&(X=i.R32UI),Q===i.BYTE&&(X=i.R8I),Q===i.SHORT&&(X=i.R16I),Q===i.INT&&(X=i.R32I)),P===i.RG&&(Q===i.FLOAT&&(X=i.RG32F),Q===i.HALF_FLOAT&&(X=i.RG16F),Q===i.UNSIGNED_BYTE&&(X=i.RG8),Q===i.UNSIGNED_SHORT&&Z&&(X=Z.RG16_EXT),Q===i.SHORT&&Z&&(X=Z.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(X=i.RG8UI),Q===i.UNSIGNED_SHORT&&(X=i.RG16UI),Q===i.UNSIGNED_INT&&(X=i.RG32UI),Q===i.BYTE&&(X=i.RG8I),Q===i.SHORT&&(X=i.RG16I),Q===i.INT&&(X=i.RG32I)),P===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(X=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(X=i.RGB16UI),Q===i.UNSIGNED_INT&&(X=i.RGB32UI),Q===i.BYTE&&(X=i.RGB8I),Q===i.SHORT&&(X=i.RGB16I),Q===i.INT&&(X=i.RGB32I)),P===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),Q===i.UNSIGNED_INT&&(X=i.RGBA32UI),Q===i.BYTE&&(X=i.RGBA8I),Q===i.SHORT&&(X=i.RGBA16I),Q===i.INT&&(X=i.RGBA32I)),P===i.RGB&&(Q===i.UNSIGNED_SHORT&&Z&&(X=Z.RGB16_EXT),Q===i.SHORT&&Z&&(X=Z.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),P===i.RGBA){let J=At?cr:ye.getTransfer(lt);Q===i.FLOAT&&(X=i.RGBA32F),Q===i.HALF_FLOAT&&(X=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(X=J===Te?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Z&&(X=Z.RGBA16_EXT),Q===i.SHORT&&Z&&(X=Z.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function g(U,P){let Q;return U?P===null||P===Vn||P===es?Q=i.DEPTH24_STENCIL8:P===Wn?Q=i.DEPTH32F_STENCIL8:P===Hs&&(Q=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Vn||P===es?Q=i.DEPTH_COMPONENT24:P===Wn?Q=i.DEPTH_COMPONENT32F:P===Hs&&(Q=i.DEPTH_COMPONENT16),Q}function E(U,P){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==tn&&U.minFilter!==pn?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function I(U){let P=new WeakRef(U);n.get(U).__ref=P,m.add(P),M.register(U,P,P)}function w(U){let P=n.get(U).__ref;P!==void 0&&(m.delete(P),M.unregister(P))}function T(U){R(U.target)}function C(U){A(U.target)}function R(U){U.removeEventListener("dispose",T),w(U),F(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function A(U){U.removeEventListener("dispose",C),w(U),q(U)}function D(){for(let U of m){let P=U.deref();P!==void 0&&(P.isRenderTarget===!0?A(P):R(P))}m.clear(),f.clear()}function F(U){let P=n.get(U);if(P.__webglInit===void 0)return;let Q=U.source,yt=p.get(Q);if(yt){let lt=yt[P.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&B(U),Object.keys(yt).length===0&&p.delete(Q)}n.remove(U)}function B(U){let P=n.get(U);i.deleteTexture(P.__webglTexture);let Q=U.source,yt=p.get(Q);delete yt[P.__cacheKey],o.memory.textures--}function q(U){let P=n.get(U);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Q=U.depthTexture;if(Q&&Q.renderTarget===U&&R(Q),U.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(P.__webglFramebuffer[lt]))for(let At=0;At<P.__webglFramebuffer[lt].length;At++)i.deleteFramebuffer(P.__webglFramebuffer[lt][At]);else i.deleteFramebuffer(P.__webglFramebuffer[lt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[lt])}else{if(Array.isArray(P.__webglFramebuffer))for(let lt=0;lt<P.__webglFramebuffer.length;lt++)i.deleteFramebuffer(P.__webglFramebuffer[lt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let lt=0;lt<P.__webglColorRenderbuffer.length;lt++)P.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[lt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let yt=U.textures;for(let lt=0,At=yt.length;lt<At;lt++){let Z=n.get(yt[lt]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(yt[lt])}n.remove(U)}let k=0;function z(){k=0}function O(){return k}function $(U){k=U}function ct(){let U=k;return U>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,U}function Y(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.mipmapsAutoUpdate),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function nt(U,P){let Q=n.get(U);if(U.isVideoTexture&&Ee(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){let yt=U.image;if(yt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(Q,U,P);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+P)}function ot(U,P){let Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){bt(Q,U,P);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+P)}function ft(U,P){let Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){bt(Q,U,P);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+P)}function st(U,P){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){ht(Q,U,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+P)}let St={[Ts]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},Ut={[tn]:i.NEAREST,[Gu]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},Rt={[Xu]:i.NEVER,[Oc]:i.ALWAYS,[qu]:i.LESS,[Dc]:i.LEQUAL,[Yu]:i.EQUAL,[Nc]:i.GEQUAL,[Zu]:i.GREATER,[$u]:i.NOTEQUAL};function wt(U,P){if(P.type===Wn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===pn||P.magFilter===wa||P.magFilter===Fr||P.magFilter===mi||P.minFilter===pn||P.minFilter===wa||P.minFilter===Fr||P.minFilter===mi)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,St[P.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,St[P.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,St[P.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Ut[P.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Ut[P.minFilter]),P.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Rt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===tn||P.minFilter!==Fr&&P.minFilter!==mi||P.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function kt(U,P){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",T),I(P));let yt=P.source,lt=p.get(yt);lt===void 0&&(lt={},p.set(yt,lt));let At=Y(P);if(At!==U.__cacheKey){lt[At]===void 0&&(lt[At]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),lt[At].usedTimes++;let Z=lt[U.__cacheKey];Z!==void 0&&(lt[U.__cacheKey].usedTimes--,Z.usedTimes===0&&B(P)),U.__cacheKey=At,U.__webglTexture=lt[At].texture}return Q}function rt(U,P,Q){return Math.floor(Math.floor(U/Q)/P)}function Tt(U,P,Q,yt){let At=U.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,Q,yt,P.data);else{At.sort((H,K)=>H.start-K.start);let Z=0;for(let H=1;H<At.length;H++){let K=At[Z],tt=At[H],ut=K.start+K.count,pt=rt(tt.start,P.width,4),gt=rt(K.start,P.width,4);tt.start<=ut+1&&pt===gt&&rt(tt.start+tt.count-1,P.width,4)===pt?K.count=Math.max(K.count,tt.start+tt.count-K.start):(++Z,At[Z]=tt)}At.length=Z+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let H=0,K=At.length;H<K;H++){let tt=At[H],ut=Math.floor(tt.start/4),pt=Math.ceil(tt.count/4),gt=ut%P.width,Lt=Math.floor(ut/P.width),Qt=pt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Lt,Qt,mt,Q,yt,P.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function bt(U,P,Q){let yt=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(yt=i.TEXTURE_3D);let lt=kt(U,P),At=P.source;e.bindTexture(yt,U.__webglTexture,i.TEXTURE0+Q);let Z=n.get(At);if(At.version!==Z.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let mt=ye.getPrimaries(ye.workingColorSpace),Wt=P.colorSpace===xi?null:ye.getPrimaries(P.colorSpace),ie=P.colorSpace===xi||mt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let J=v(P.image,!1,s.maxTextureSize);J=qt(P,J);let at=r.convert(P.format,P.colorSpace),H=r.convert(P.type),K=S(P.internalFormat,at,H,P.normalized,P.colorSpace,P.isVideoTexture);wt(yt,P);let tt,ut=P.mipmaps,pt=P.isVideoTexture!==!0,gt=Z.__version===void 0||lt===!0,Lt=At.dataReady,Qt=E(P,J);if(P.isDepthTexture)K=g(P.format===gi,P.type),gt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,K,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,at,H,null));else if(P.isDataTexture)if(ut.length>0){pt&&gt&&e.texStorage2D(i.TEXTURE_2D,Qt,K,ut[0].width,ut[0].height);for(let mt=0,Wt=ut.length;mt<Wt;mt++)tt=ut[mt],pt?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,tt.width,tt.height,at,H,tt.data):e.texImage2D(i.TEXTURE_2D,mt,K,tt.width,tt.height,0,at,H,tt.data);P.generateMipmaps=!1}else pt?(gt&&e.texStorage2D(i.TEXTURE_2D,Qt,K,J.width,J.height),Lt&&Tt(P,J,at,H)):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,at,H,J.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){pt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,K,ut[0].width,ut[0].height,J.depth);for(let mt=0,Wt=ut.length;mt<Wt;mt++)if(tt=ut[mt],P.format!==Xn)if(at!==null)if(pt){if(Lt)if(P.layerUpdates.size>0){let ie=qc(tt.width,tt.height,P.format,P.type);for(let Dt of P.layerUpdates){let Ae=tt.data.subarray(Dt*ie/tt.data.BYTES_PER_ELEMENT,(Dt+1)*ie/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Dt,tt.width,tt.height,1,at,Ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,tt.width,tt.height,J.depth,at,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,K,tt.width,tt.height,J.depth,0,tt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,tt.width,tt.height,J.depth,at,H,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,K,tt.width,tt.height,J.depth,0,at,H,tt.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{pt&&gt&&e.texStorage2D(i.TEXTURE_2D,Qt,K,ut[0].width,ut[0].height);for(let mt=0,Wt=ut.length;mt<Wt;mt++)tt=ut[mt],P.format!==Xn?at!==null?pt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,tt.width,tt.height,at,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,K,tt.width,tt.height,0,tt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,tt.width,tt.height,at,H,tt.data):e.texImage2D(i.TEXTURE_2D,mt,K,tt.width,tt.height,0,at,H,tt.data)}else if(P.isDataArrayTexture)if(pt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,K,J.width,J.height,J.depth),Lt)if(P.layerUpdates.size>0){let mt=qc(J.width,J.height,P.format,P.type);for(let Wt of P.layerUpdates){let ie=J.data.subarray(Wt*mt/J.data.BYTES_PER_ELEMENT,(Wt+1)*mt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,J.width,J.height,1,at,H,ie)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,at,H,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,at,H,J.data);else if(P.isData3DTexture)pt?(gt&&e.texStorage3D(i.TEXTURE_3D,Qt,K,J.width,J.height,J.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,at,H,J.data)):e.texImage3D(i.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,at,H,J.data);else if(P.isFramebufferTexture){if(gt)if(pt)e.texStorage2D(i.TEXTURE_2D,Qt,K,J.width,J.height);else{let mt=J.width,Wt=J.height;for(let ie=0;ie<Qt;ie++)e.texImage2D(i.TEXTURE_2D,ie,K,mt,Wt,0,at,H,null),mt>>=1,Wt>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let mt=i.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),J.parentNode!==mt){mt.appendChild(J),f.add(P),mt.onpaint=Wt=>{let ie=Wt.changedElements;for(let Dt of f)ie.includes(Dt.image)&&(Dt.needsUpdate=!0)},mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let ie=i.RGBA,Dt=i.RGBA,Ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Dt,Ae,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(pt&&gt){let mt=Jt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Qt,K,mt.width,mt.height)}for(let mt=0,Wt=ut.length;mt<Wt;mt++)tt=ut[mt],pt?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,at,H,tt):e.texImage2D(i.TEXTURE_2D,mt,K,at,H,tt);P.generateMipmaps=!1}else if(pt){if(gt){let mt=Jt(J);e.texStorage2D(i.TEXTURE_2D,Qt,K,mt.width,mt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,H,J)}else e.texImage2D(i.TEXTURE_2D,0,K,at,H,J);y(P)&&P.mipmapsAutoUpdate===!0&&_(yt),Z.__version=At.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function ht(U,P,Q){if(P.image.length!==6)return;let yt=kt(U,P),lt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Q);let At=n.get(lt);if(lt.version!==At.__version||yt===!0){e.activeTexture(i.TEXTURE0+Q);let Z=ye.getPrimaries(ye.workingColorSpace),X=P.colorSpace===xi?null:ye.getPrimaries(P.colorSpace),J=P.colorSpace===xi||Z===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let at=P.isCompressedTexture||P.image[0].isCompressedTexture,H=P.image[0]&&P.image[0].isDataTexture,K=[];for(let Dt=0;Dt<6;Dt++)!at&&!H?K[Dt]=v(P.image[Dt],!0,s.maxCubemapSize):K[Dt]=H?P.image[Dt].image:P.image[Dt],K[Dt]=qt(P,K[Dt]);let tt=K[0],ut=r.convert(P.format,P.colorSpace),pt=r.convert(P.type),gt=S(P.internalFormat,ut,pt,P.normalized,P.colorSpace),Lt=P.isVideoTexture!==!0,Qt=At.__version===void 0||yt===!0,mt=lt.dataReady,Wt=E(P,tt);wt(i.TEXTURE_CUBE_MAP,P);let ie;if(P.isDepthTexture){if(gt=g(P.format===gi,P.type),Qt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,tt.width,tt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,gt,tt.width,tt.height,0,ut,pt,null)}else if(at){Lt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,tt.width,tt.height);for(let Dt=0;Dt<6;Dt++){ie=K[Dt].mipmaps;for(let Ae=0;Ae<ie.length;Ae++){let Je=ie[Ae];P.format!==Xn?ut!==null?Lt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae,0,0,Je.width,Je.height,ut,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae,gt,Je.width,Je.height,0,Je.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae,0,0,Je.width,Je.height,ut,pt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae,gt,Je.width,Je.height,0,ut,pt,Je.data)}}}else{if(ie=P.mipmaps,Lt&&Qt){ie.length>0&&Wt++;let Dt=Jt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(H){Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,K[Dt].width,K[Dt].height,ut,pt,K[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,gt,K[Dt].width,K[Dt].height,0,ut,pt,K[Dt].data);for(let Ae=0;Ae<ie.length;Ae++){let Si=ie[Ae].image[Dt].image;Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae+1,0,0,Si.width,Si.height,ut,pt,Si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae+1,gt,Si.width,Si.height,0,ut,pt,Si.data)}}else{Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,ut,pt,K[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,gt,ut,pt,K[Dt]);for(let Ae=0;Ae<ie.length;Ae++){let Je=ie[Ae];Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae+1,0,0,ut,pt,Je.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae+1,gt,ut,pt,Je.image[Dt])}}}y(P)&&P.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),At.__version=lt.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function dt(U,P,Q,yt,lt,At){let Z=r.convert(Q.format,Q.colorSpace),X=r.convert(Q.type),J=S(Q.internalFormat,Z,X,Q.normalized,Q.colorSpace),at=n.get(P),H=n.get(Q);if(H.__renderTarget=P,!at.__hasExternalTextures){let K=Math.max(1,P.width>>At),tt=Math.max(1,P.height>>At);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,At,J,K,tt,P.depth,0,Z,X,null):e.texImage2D(lt,At,J,K,tt,0,Z,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,lt,H.__webglTexture,0,$t(P)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,lt,H.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(U,P,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),P.depthBuffer){let yt=P.depthTexture,lt=yt&&yt.isDepthTexture?yt.type:null,At=g(P.stencilBuffer,lt),Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(P),At,P.width,P.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(P),At,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,At,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,U)}else{let yt=P.textures;for(let lt=0;lt<yt.length;lt++){let At=yt[lt],Z=r.convert(At.format,At.colorSpace),X=r.convert(At.type),J=S(At.internalFormat,Z,X,At.normalized,At.colorSpace);Et(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(P),J,P.width,P.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(P),J,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,J,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(U,P,Q){let yt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(P.depthTexture);lt.__renderTarget=P;let At=yt?P.depthTexture.image[0]:P.depthTexture.image;(!lt.__webglTexture||At.width!==P.width||At.height!==P.height)&&(At.width=P.width,At.height=P.height,P.depthTexture.needsUpdate=!0),yt?st(P.depthTexture,0):nt(P.depthTexture,0);let Z=lt.__webglTexture,X=$t(P),J=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,at=P.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===ui)Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,J,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,at,J,Z,0);else if(P.depthTexture.format===gi)Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,J,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,at,J,Z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(U){let P=n.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){let yt=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),yt){let lt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,yt.removeEventListener("dispose",lt)};yt.addEventListener("dispose",lt),P.__depthDisposeCallback=lt}P.__boundDepthTexture=yt}if(U.depthTexture&&!P.__autoAllocateDepthBuffer)if(Q)for(let yt=0;yt<6;yt++)Ct(P.__webglFramebuffer[yt],U,yt);else U.texture.mipmaps.length>0?Ct(P.__webglFramebuffer[0],U,0):Ct(P.__webglFramebuffer,U,0);else if(Q){P.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[yt]),P.__webglDepthbuffer[yt]===void 0)P.__webglDepthbuffer[yt]=i.createRenderbuffer(),Ft(P.__webglDepthbuffer[yt],U,!1);else{let lt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=P.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,At)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Ft(P.__webglDepthbuffer,U,!1);else{let lt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(U,P,Q){let yt=n.get(U);P!==void 0&&dt(yt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Vt(U)}function Xt(U){let P=U.texture,Q=n.get(U),yt=n.get(P);U.addEventListener("dispose",C),I(U);let lt=U.textures,At=U.isWebGLCubeRenderTarget===!0,Z=lt.length>1;if(Z||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=P.version,o.memory.textures++),At){Q.__webglFramebuffer=[];for(let X=0;X<6;X++)if(P.mipmaps.length>0){Q.__webglFramebuffer[X]=[];for(let J=0;J<P.mipmaps.length;J++)Q.__webglFramebuffer[X][J]=i.createFramebuffer()}else Q.__webglFramebuffer[X]=i.createFramebuffer()}else{if(P.mipmaps.length>0){Q.__webglFramebuffer=[];for(let X=0;X<P.mipmaps.length;X++)Q.__webglFramebuffer[X]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Z)for(let X=0,J=lt.length;X<J;X++){let at=n.get(lt[X]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Et(U)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let X=0;X<lt.length;X++){let J=lt[X];Q.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[X]);let at=r.convert(J.format,J.colorSpace),H=r.convert(J.type),K=S(J.internalFormat,at,H,J.normalized,J.colorSpace,U.isXRRenderTarget===!0),tt=$t(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,K,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,Q.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),wt(i.TEXTURE_CUBE_MAP,P);for(let X=0;X<6;X++)if(P.mipmaps.length>0)for(let J=0;J<P.mipmaps.length;J++)dt(Q.__webglFramebuffer[X][J],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,J);else dt(Q.__webglFramebuffer[X],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);y(P)?_(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(Z){for(let X=0,J=lt.length;X<J;X++){let at=lt[X],H=n.get(at),K=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(K=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,H.__webglTexture),wt(K,at),dt(Q.__webglFramebuffer,U,at,i.COLOR_ATTACHMENT0+X,K,0),y(at)&&_(K)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(X=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,yt.__webglTexture),wt(X,P),P.mipmaps.length>0)for(let J=0;J<P.mipmaps.length;J++)dt(Q.__webglFramebuffer[J],U,P,i.COLOR_ATTACHMENT0,X,J);else dt(Q.__webglFramebuffer,U,P,i.COLOR_ATTACHMENT0,X,0);y(P)?_(X):P.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Vt(U)}function V(U){let P=U.textures;for(let Q=0,yt=P.length;Q<yt;Q++){let lt=P[Q];if(y(lt)&&lt.mipmapsAutoUpdate===!0){let At=b(U),Z=n.get(lt).__webglTexture;e.bindTexture(At,Z),_(At),e.unbindTexture()}}}let ge=[];function ne(U){if(U.samples>0){if(Et(U)===!1){let P=U.textures,Q=U.width,yt=U.height,lt=i.COLOR_BUFFER_BIT,At=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=n.get(U),X=P.length>1;if(X)for(let at=0;at<P.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let at=0;at<P.length;at++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Z.__webglColorRenderbuffer[at]);let H=n.get(P[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,Q,yt,0,0,Q,yt,lt,i.NEAREST),l===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+at),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ge.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let at=0;at<P.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Z.__webglColorRenderbuffer[at]);let H=n.get(P[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,H,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let P=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function $t(U){return Math.min(s.maxSamples,U.samples)}function Et(U){let P=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ee(U){let P=o.render.frame;h.get(U)!==P&&(h.set(U,P),U.update())}function qt(U,P){let Q=U.colorSpace,yt=U.format,lt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==lr&&Q!==xi&&(ye.getTransfer(Q)===Te?(yt!==Xn||lt!==Tn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Q)),P}function Jt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=z,this.getTextureUnits=O,this.setTextureUnits=$,this.setTexture2D=nt,this.setTexture2DArray=ot,this.setTexture3D=ft,this.setTextureCube=st,this.rebindTextures=Bt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Et,this.dispose=D}function w_(i,t){function e(n,s=xi){let r,o=ye.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return i.BYTE;if(n===wc)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Aa)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Cc)return i.ALPHA;if(n===Pc)return i.RGB;if(n===Xn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Pa)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===Ia)return i.RG_INTEGER;if(n===La)return i.RGBA_INTEGER;if(n===Br||n===zr||n===Hr||n===Gr)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Na||n===Oa||n===Ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Ba||n===za||n===Ha||n===Ga||n===kr||n===ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Ba)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ha)return r.COMPRESSED_R11_EAC;if(n===Ga)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return r.COMPRESSED_RG11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===$a||n===Ja||n===Ka||n===Qa||n===ja||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Va)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ya)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===il||n===sl||n===rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===il)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===al||n===Vr||n===ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:A_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,M=typeof XRWebGLBinding<"u",x=new oh,d={},v=e.getContextAttributes(),y=null,_=null,b=[],S=[],g=new vt,E=null,I=null,w=new Ge;w.viewport=new He;let T=new Ge;T.viewport=new He;let C=[w,T],R=new Ma,A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=b[Y];return nt===void 0&&(nt=new Cs,b[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=b[Y];return nt===void 0&&(nt=new Cs,b[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=b[Y];return nt===void 0&&(nt=new Cs,b[Y]=nt),nt.getHandSpace()};function F(Y){let nt=S.indexOf(Y.inputSource);if(nt===-1)return;let ot=b[nt];ot!==void 0&&(ot.update(Y.inputSource,Y.frame,c||o),ot.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<b.length;Y++){let nt=S[Y];nt!==null&&(S[Y]=null,b[Y].disconnect(nt))}A=null,D=null,x.reset();for(let Y in d)delete d[Y];if(t.setRenderTarget(y),p=null,u=null,f=null,s=null,_=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(g.width,g.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,ft=null,st=null;v.depth&&(st=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?gi:ui,ft=v.stencil?es:Vn);let St={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new gn(u.textureWidth,u.textureHeight,{format:Xn,type:Tn,depthTexture:new di(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new gn(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(Y){for(let nt=0;nt<Y.removed.length;nt++){let ot=Y.removed[nt],ft=S.indexOf(ot);ft>=0&&(S[ft]=null,b[ft].disconnect(ot))}for(let nt=0;nt<Y.added.length;nt++){let ot=Y.added[nt],ft=S.indexOf(ot);if(ft===-1){for(let St=0;St<b.length;St++)if(St>=S.length){S.push(ot),ft=St;break}else if(S[St]===null){S[St]=ot,ft=St;break}if(ft===-1)break}let st=b[ft];st&&st.connect(ot)}}function k(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,ot=Y.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),R.near=T.near=w.near=nt,R.far=T.far=w.far=ot,(A!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),A=R.near,D=R.far),R.layers.mask=Y.layers.mask|6,w.layers.mask=R.layers.mask&-5,T.layers.mask=R.layers.mask&-3;let ft=Y.parent,st=R.cameras;k(R,ft);for(let St=0;St<st.length;St++)k(st[St],ft);R.projectionMatrix.copy(w.projectionMatrix),R.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),z(Y,R,ft)};function z(Y,nt,ot){ot===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(ot.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=As*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(Y){return d[Y]};let O=null;function $(Y,nt){if(h=nt.getViewerPose(c||o),m=nt,h!==null){let ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let ft=!1;ot.length!==R.cameras.length&&(R.cameras.length=0,ft=!0);for(let Rt=0;Rt<ot.length;Rt++){let wt=ot[Rt],kt=null;if(p!==null)kt=p.getViewport(wt);else{let Tt=f.getViewSubImage(u,wt);kt=Tt.viewport,Rt===0&&(t.setRenderTargetTextures(_,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(_))}let rt=C[Rt];rt===void 0&&(rt=new Ge,rt.layers.enable(Rt),rt.viewport=new He,C[Rt]=rt),rt.matrix.fromArray(wt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(wt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(kt.x,kt.y,kt.width,kt.height),Rt===0&&(R.matrix.copy(rt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ft===!0&&R.cameras.push(rt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Rt=f.getDepthInformation(ot[0]);Rt&&Rt.isValid&&Rt.texture&&x.init(Rt,s.renderState)}if(st&&st.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Rt=0;Rt<ot.length;Rt++){let wt=ot[Rt].camera;if(wt){let kt=d[wt];kt||(kt=new br,d[wt]=kt);let rt=f.getCameraImage(wt);kt.sourceTexture=rt}}}}for(let ot=0;ot<b.length;ot++){let ft=S[ot],st=b[ot];ft!==null&&st!==void 0&&st.update(ft,nt,c||o)}O&&O(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let ct=new If;ct.setAnimationLoop($),this.setAnimationLoop=function(Y){O=Y},this.dispose=function(){}}},C_=new we,Gf=new se;Gf.set(-1,0,0,0,1,0,0,0,1);function P_(i,t){function e(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,Vc(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function s(x,d,v,y,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(x,d):d.isMeshLambertMaterial?(r(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(x,d),f(x,d)):d.isMeshPhongMaterial?(r(x,d),h(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(x,d),u(x,d),d.isMeshPhysicalMaterial&&p(x,d,_)):d.isMeshMatcapMaterial?(r(x,d),m(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),M(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(o(x,d),d.isLineDashedMaterial&&a(x,d)):d.isPointsMaterial?l(x,d,v,y):d.isSpriteMaterial?c(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,e(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===Ve&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,e(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===Ve&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,e(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,e(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,_=v.envMapRotation;y&&(x.envMap.value=y,x.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Gf),x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,x.aoMapTransform))}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform))}function a(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function l(x,d,v,y){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*v,x.scale.value=y*.5,d.map&&(x.map.value=d.map,e(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function c(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function h(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function f(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function u(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function p(x,d,v){x.ior.value=d.ior,d.diffuseRoughness>0&&(x.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ve&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.retroreflectivity>0&&(x.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,d){d.matcap&&(x.matcap.value=d.matcap)}function M(x,d){let v=t.get(d).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I_(i,t,e,n){let s={},r={};function o(v,y){let _=y.program;n.uniformBlockBinding(v,_,s[v.id])}function a(v,y){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",x));let b=y.program;n.updateUBOMapping(v,b);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let y=i.createBuffer(),_=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],_=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,g=_.length;S<g;S++){let E=_[S];if(Array.isArray(E))for(let I=0,w=E.length;I<w;I++)h(E[I],S,I,b);else h(E,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,_,b){if(u(v,y,_,b)===!0){let S=v.__offset,g=v.value;if(Array.isArray(g)){let E=0;for(let I=0;I<g.length;I++){let w=g[I],T=M(w,!0);f(w,v.__data,E),E+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function u(v,y,_,b){let S=v.value,g=y+"_"+_;if(Array.isArray(S)){b[g]===void 0&&(b[g]=[]);let E=b[g],I=!1;for(let w=0;w<S.length;w++)p(S[w],E,w)===!0&&(I=!0);return I}return p(S,b,g)}function p(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let b=y[_];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function m(v){let y=v.uniforms,_=0,b=16;for(let g=0,E=y.length;g<E;g++){let I=Array.isArray(y[g])?y[g]:[y[g]];for(let w=0,T=I.length;w<T;w++){let C=I[w],R=Array.isArray(C.value)?C.value:[C.value],A=Array.isArray(y[g])||Array.isArray(C.value),D=_;for(let B=0,q=R.length;B<q;B++){let k=R[B],z=M(k,A),O=_%b,$=O%z.boundary,ct=O+$;_+=$,ct!==0&&b-ct<z.storage&&(_+=b-ct),B===0&&(D=_),_+=z.storage}let F=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new F((_-D)/Float32Array.BYTES_PER_ELEMENT),C.__offset=D}}let S=_%b;return S>0&&(_+=b-S),v.__size=_,v.__cache={},this}function M(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(v){let y=v.target;y.removeEventListener("dispose",x),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:d}}var L_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function D_(){return ti===null&&(ti=new Ko(L_,16,16,zi,wn),ti.name="DFG_LUT",ti.minFilter=pn,ti.magFilter=pn,ti.wrapS=Zn,ti.wrapT=Zn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var dl=class{constructor(t={}){let{canvas:e=Ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Tn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let M=p,x=new Set([La,Ia,Pa]),d=new Set([Tn,Vn,Hs,es,Ra,Ca]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,S=null,g=[],E=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1,C=null,R=null,A=null,D=null;this._outputColorSpace=sn;let F=0,B=0,q=null,k=-1,z=null,O=new He,$=new He,ct=null,Y=new jt(0),nt=0,ot=e.width,ft=e.height,st=1,St=null,Ut=null,Rt=new He(0,0,ot,ft),wt=new He(0,0,ot,ft),kt=!1,rt=new Ji,Tt=new Qo,bt=!1,ht=!1,dt=new we,Ft=new G,Ct=new He,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Xt(){return q===null?st:1}let V=n;function ge(N,W){return e.getContext(N,W)}let ne,$t,Et,Ee,qt,Jt,U,P,Q,yt,lt,At,Z,X,J,at,H,K,tt,ut,pt,gt,Lt;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ba}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),V===null){let W="webgl2";if(V=ge(W,N),V===null)throw ge(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(N){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ee("WebGLRenderer: "+N.message),N}function Qt(){ne=new Wg(V),ne.init(),pt=new w_(V,ne),$t=new Dg(V,ne,t,pt),Et=new E_(V,ne),$t.reversedDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),R=V.createFramebuffer(),A=V.createFramebuffer(),D=V.createFramebuffer(),Ee=new Yg(V),qt=new h_,Jt=new T_(V,ne,Et,qt,$t,pt,Ee),U=new Vg(w),P=new $p(V),gt=new Ig(V,P),Q=new Xg(V,P,Ee,gt),yt=new $g(V,Q,P,gt,Ee),K=new Zg(V,$t,Jt),J=new Ng(qt),lt=new c_(w,U,ne,$t,gt,J),At=new P_(w,qt),Z=new f_,X=new __(ne),H=new Pg(w,U,Et,yt,m,l),at=new b_(w,yt,$t),Lt=new I_(V,Ee,$t,Et),tt=new Lg(V,ne,Ee),ut=new qg(V,ne,Ee),Ee.programs=lt.programs,w.capabilities=$t,w.extensions=ne,w.properties=qt,w.renderLists=Z,w.shadowMap=at,w.state=Et,w.info=Ee}M!==Tn&&(I=new Kg(M,e.width,e.height,a,s,r));let mt=new ah(w,V);this.xr=mt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let N=ne.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ne.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(N){N!==void 0&&(st=N,this.setSize(ot,ft,!1))},this.getSize=function(N){return N.set(ot,ft)},this.setSize=function(N,W,it=!0){if(mt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=N,ft=W,e.width=Math.floor(N*st),e.height=Math.floor(W*st),it===!0&&(e.style.width=N+"px",e.style.height=W+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,N,W)},this.getDrawingBufferSize=function(N){return N.set(ot*st,ft*st).floor()},this.setDrawingBufferSize=function(N,W,it){ot=N,ft=W,st=it,e.width=Math.floor(N*it),e.height=Math.floor(W*it),this.setViewport(0,0,N,W)},this.setEffects=function(N){if(M===Tn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let W=0;W<N.length;W++)if(N[W].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(O)},this.getViewport=function(N){return N.copy(Rt)},this.setViewport=function(N,W,it,j){N.isVector4?Rt.set(N.x,N.y,N.z,N.w):Rt.set(N,W,it,j),Et.viewport(O.copy(Rt).multiplyScalar(Xt()).round())},this.getScissor=function(N){return N.copy(wt)},this.setScissor=function(N,W,it,j){N.isVector4?wt.set(N.x,N.y,N.z,N.w):wt.set(N,W,it,j),Et.scissor($.copy(wt).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(N){Et.setScissorTest(kt=N)},this.setOpaqueSort=function(N){St=N},this.setTransparentSort=function(N){Ut=N},this.getClearColor=function(N){return N.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(N=!0,W=!0,it=!0){let j=0;if(N){let et=!1;if(q!==null){let It=q.texture.format;et=x.has(It)}if(et){let It=q.texture.type,zt=d.has(It),Pt=H.getClearColor(),Ot=H.getClearAlpha(),Yt=Pt.r,oe=Pt.g,xe=Pt.b;zt?(v[0]=Yt,v[1]=oe,v[2]=xe,v[3]=Ot,V.clearBufferuiv(V.COLOR,0,v)):(y[0]=Yt,y[1]=oe,y[2]=xe,y[3]=Ot,V.clearBufferiv(V.COLOR,0,y))}else j|=V.COLOR_BUFFER_BIT}W&&(j|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),C=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),H.dispose(),Z.dispose(),X.dispose(),Jt.dispose(),qt.dispose(),U.dispose(),yt.dispose(),Q.dispose(),gt.dispose(),Lt.dispose(),lt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Th),mt.removeEventListener("sessionend",wh),Vi.stop()};function Wt(N){N.preventDefault(),fr("WebGLRenderer: Context Lost."),T=!0}function ie(){fr("WebGLRenderer: Context Restored."),T=!1;let N=Ee.autoReset,W=at.enabled,it=at.autoUpdate,j=at.needsUpdate,et=at.type;Qt(),Ee.autoReset=N,at.enabled=W,at.autoUpdate=it,at.needsUpdate=j,at.type=et}function Dt(N){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Ae(N){let W=N.target;W.removeEventListener("dispose",Ae),Je(W)}function Je(N){Si(N),qt.remove(N)}function Si(N){let W=qt.get(N).programs;W!==void 0&&(W.forEach(function(it){lt.releaseProgram(it)}),N.isShaderMaterial&&lt.releaseShaderCache(N))}this.renderBufferDirect=function(N,W,it,j,et,It){W===null&&(W=Vt);let zt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Pt=Ed(N,W,it,j,et);Et.setMaterial(j,zt);let Ot=it.index,Yt=1;if(j.wireframe===!0){if(Ot=Q.getWireframeAttribute(it),Ot===void 0)return;Yt=2}let oe=it.drawRange,xe=it.attributes.position,Ht=oe.start*Yt,_e=(oe.start+oe.count)*Yt;It!==null&&(Ht=Math.max(Ht,It.start*Yt),_e=Math.min(_e,(It.start+It.count)*Yt)),Ot!==null?(Ht=Math.max(Ht,0),_e=Math.min(_e,Ot.count)):xe!=null&&(Ht=Math.max(Ht,0),_e=Math.min(_e,xe.count));let We=_e-Ht;if(We<0||We===1/0)return;gt.setup(et,j,Pt,it,Ot);let Le,Pe=tt;if(Ot!==null&&(Le=P.get(Ot),Pe=ut,Pe.setIndex(Le)),et.isMesh)j.wireframe===!0?(Et.setLineWidth(j.wireframeLinewidth*Xt()),Pe.setMode(V.LINES)):Pe.setMode(V.TRIANGLES);else if(et.isLine){let on=j.linewidth;on===void 0&&(on=1),Et.setLineWidth(on*Xt()),et.isLineSegments?Pe.setMode(V.LINES):et.isLineLoop?Pe.setMode(V.LINE_LOOP):Pe.setMode(V.LINE_STRIP)}else et.isPoints?Pe.setMode(V.POINTS):et.isSprite&&Pe.setMode(V.TRIANGLES);if(et.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Pe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let on=et._multiDrawStarts,Gt=et._multiDrawCounts,fn=et._multiDrawCount,be=Ot?P.get(Ot).bytesPerElement:1,Wi=qt.get(j).currentProgram.getUniforms();for(let an=0;an<fn;an++)Wi.setValue(V,"_gl_DrawID",an),Pe.render(on[an]/be,Gt[an])}else if(et.isInstancedMesh)Pe.renderInstances(Ht,We,et.count);else if(it.isInstancedBufferGeometry){let on=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Gt=Math.min(it.instanceCount,on);Pe.renderInstances(Ht,We,Gt)}else Pe.render(Ht,We)};function Eh(N,W,it,j){C!==null&&N.isNodeMaterial&&C.setObject(j,N),bt===!0&&J.setState(N,it,!1),N.transparent===!0&&N.side===qe&&N.forceSinglePass===!1?(N.side=Ve,N.needsUpdate=!0,Ys(N,W,j),N.side=Fi,N.needsUpdate=!0,Ys(N,W,j),N.side=qe):Ys(N,W,j)}this.compile=function(N,W,it=null){it===null&&(it=N),C!==null&&C.renderStart(N,W,it),S=X.get(it),S.init(W),E.push(S),it.traverseVisible(function(et){et.isLight&&et.layers.test(W.layers)&&(S.pushLight(et),et.castShadow&&S.pushShadow(et))}),N!==it&&N.traverseVisible(function(et){et.isLight&&et.layers.test(W.layers)&&(S.pushLight(et),et.castShadow&&S.pushShadow(et))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),ht=this.localClippingEnabled,bt=J.init(this.clippingPlanes,ht),bt===!0&&J.setGlobalState(this.clippingPlanes,W),C!==null&&at.render(S.state.shadowsArray,it,W);let j=new Set;return N.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let It=et.material;if(It)if(Array.isArray(It))for(let zt=0;zt<It.length;zt++){let Pt=It[zt];Eh(Pt,it,W,et),j.add(Pt)}else Eh(It,it,W,et),j.add(It)}),S=E.pop(),C!==null&&C.renderEnd(),j},this.compileAsync=function(N,W,it=null){let j=this.compile(N,W,it);return new Promise(et=>{function It(){if(j.forEach(function(zt){let Ot=qt.get(zt).currentProgram;(Ot===void 0||Ot.isReady())&&j.delete(zt)}),j.size===0){et(N);return}setTimeout(It,10)}ne.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Al=null;function Sd(N){Al&&Al(N)}function Th(){Vi.stop()}function wh(){Vi.start()}let Vi=new If;Vi.setAnimationLoop(Sd),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(N){Al=N,mt.setAnimationLoop(N),N===null?Vi.stop():Vi.start()},mt.addEventListener("sessionstart",Th),mt.addEventListener("sessionend",wh),this.render=function(N,W){if(W!==void 0&&W.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C!==null&&C.renderStart(N,W);let it=mt.enabled===!0&&mt.isPresenting===!0,j=I!==null&&(q===null||it)&&I.begin(w,q);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),N.isScene===!0&&N.onBeforeRender(w,N,W,q),S=X.get(N,E.length),S.init(W),S.state.textureUnits=Jt.getTextureUnits(),E.push(S),dt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Tt.setFromArrayCamera(W):rt.setFromProjectionMatrix(dt,Ln,W.reversedDepth),ht=this.localClippingEnabled,bt=J.init(this.clippingPlanes,ht),b=Z.get(N,g.length),b.init(),g.push(b),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let zt=w.xr.getDepthSensingMesh();zt!==null&&Rl(zt,W,-1/0,w.sortObjects)}Rl(N,W,0,w.sortObjects),b.finish(),C!==null&&C.updateLights(S.state.lightsArray),w.sortObjects===!0&&b.sort(St,Ut),Bt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Bt&&H.addToRenderList(b,N),this.info.autoReset===!0&&this.info.reset(),bt===!0&&J.beginShadows();let et=S.state.shadowsArray;if(at.render(et,N,W),bt===!0&&J.endShadows(),(j&&I.hasRenderPass())===!1){let zt=b.opaque,Pt=b.transmissive;if(S.setupLights(),W.isArrayCamera){let Ot=W.cameras;if(Pt.length>0)for(let Yt=0,oe=Ot.length;Yt<oe;Yt++){let xe=Ot[Yt];Rh(zt,Pt,N,xe)}Bt&&H.render(N);for(let Yt=0,oe=Ot.length;Yt<oe;Yt++){let xe=Ot[Yt];Ah(b,N,xe,xe.viewport)}}else Pt.length>0&&Rh(zt,Pt,N,W),Bt&&H.render(N),Ah(b,N,W)}q!==null&&B===0&&(Jt.updateMultisampleRenderTarget(q),Jt.updateRenderTargetMipmap(q)),j&&I.end(w),N.isScene===!0&&N.onAfterRender(w,N,W),gt.resetDefaultState(),k=-1,z=null,E.pop(),E.length>0?(S=E[E.length-1],Jt.setTextureUnits(S.state.textureUnits),bt===!0&&J.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,C!==null&&C.renderEnd()};function Rl(N,W,it,j){if(N.visible===!1)return;if(N.layers.test(W.layers)){if(N.isGroup)it=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(W);else if(N.isLight)S.pushLight(N),N.castShadow&&S.pushShadow(N);else if(N.isSprite){let zt=W.isArrayCamera?Tt:rt;if(!N.frustumCulled||N.intersectsFrustum(zt)){j&&Ct.setFromMatrixPosition(N.matrixWorld).applyMatrix4(dt);let Pt=yt.update(N),Ot=N.material;Ot.visible&&b.push(N,Pt,Ot,it,Ct.z,null,W)}}else if(N.isMesh||N.isLine||N.isPoints){let zt=W.isArrayCamera?Tt:rt;if(!N.frustumCulled||N.intersectsFrustum(zt)){let Pt=yt.update(N),Ot=N.material;if(j&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ct.copy(N.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Ct.copy(Pt.boundingSphere.center)),Ct.applyMatrix4(N.matrixWorld).applyMatrix4(dt)),Array.isArray(Ot)){let Yt=Pt.groups;for(let oe=0,xe=Yt.length;oe<xe;oe++){let Ht=Yt[oe],_e=Ot[Ht.materialIndex];_e&&_e.visible&&b.push(N,Pt,_e,it,Ct.z,Ht,W)}}else Ot.visible&&b.push(N,Pt,Ot,it,Ct.z,null,W)}}}let It=N.children;for(let zt=0,Pt=It.length;zt<Pt;zt++)Rl(It[zt],W,it,j)}function Ah(N,W,it,j){let{opaque:et,transmissive:It,transparent:zt}=N;S.setupLightsView(it),bt===!0&&J.setGlobalState(w.clippingPlanes,it),j&&Et.viewport(O.copy(j)),et.length>0&&eo(et,W,it),It.length>0&&eo(It,W,it),zt.length>0&&eo(zt,W,it),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Rh(N,W,it,j){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let Ht=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new gn(1,1,{generateMipmaps:!0,type:Ht?wn:Tn,minFilter:mi,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let It=S.state.transmissionRenderTarget[j.id],zt=j.viewport||O;It.setSize(zt.z*w.transmissionResolutionScale,zt.w*w.transmissionResolutionScale);let Pt=w.getRenderTarget(),Ot=w.getActiveCubeFace(),Yt=w.getActiveMipmapLevel();w.setRenderTarget(It),w.getClearColor(Y),nt=w.getClearAlpha(),nt<1&&w.setClearColor(16777215,.5),w.clear(),Bt&&H.render(it);let oe=w.toneMapping;w.toneMapping=On;let xe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),bt===!0&&J.setGlobalState(w.clippingPlanes,j),eo(N,it,j),Jt.updateMultisampleRenderTarget(It),Jt.updateRenderTargetMipmap(It),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let _e=0,We=W.length;_e<We;_e++){let Le=W[_e],{object:Pe,geometry:on,material:Gt,group:fn}=Le;if(Gt.side===qe&&Pe.layers.test(j.layers)){let be=Gt.side;Gt.side=Ve,Gt.needsUpdate=!0,Ch(Pe,it,j,on,Gt,fn),Gt.side=be,Gt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Jt.updateMultisampleRenderTarget(It),Jt.updateRenderTargetMipmap(It))}w.setRenderTarget(Pt,Ot,Yt),w.setClearColor(Y,nt),xe!==void 0&&(j.viewport=xe),w.toneMapping=oe}function eo(N,W,it){let j=W.isScene===!0?W.overrideMaterial:null;for(let et=0,It=N.length;et<It;et++){let zt=N[et],{object:Pt,geometry:Ot,group:Yt}=zt,oe=zt.material;oe.allowOverride===!0&&j!==null&&(oe=j),Pt.layers.test(it.layers)&&Ch(Pt,W,it,Ot,oe,Yt)}}function Ch(N,W,it,j,et,It){C!==null&&et.isNodeMaterial&&C.setObject(N,et),N.onBeforeRender(w,W,it,j,et,It),N.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),et.onBeforeRender(w,W,it,j,N,It),et.transparent===!0&&et.side===qe&&et.forceSinglePass===!1?(et.side=Ve,et.needsUpdate=!0,w.renderBufferDirect(it,W,j,et,N,It),et.side=Fi,et.needsUpdate=!0,w.renderBufferDirect(it,W,j,et,N,It),et.side=qe):w.renderBufferDirect(it,W,j,et,N,It),N.onAfterRender(w,W,it,j,et,It)}function Ph(N){let W=0;for(let it of N)it.texture!==null&&W++;return W}function Ys(N,W,it){W.isScene!==!0&&(W=Vt);let j=qt.get(N),et=S.state.lights,It=S.state.shadowsArray,zt=et.state.version,Pt=lt.getParameters(N,et.state,It,W,it,S.state.lightProbeGridArray),Ot=lt.getProgramCacheKey(Pt),Yt=j.programs;j.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;let oe=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;j.envMap=U.get(N.envMap||j.environment,oe),j.envMapRotation=j.environment!==null&&N.envMap===null?W.environmentRotation:N.envMapRotation,Yt===void 0&&(N.addEventListener("dispose",Ae),Yt=new Map,j.programs=Yt,j.programVariants=new Map);let xe=Yt.get(Ot);if(xe!==void 0){if(j.currentProgram===xe&&j.lightsStateVersion===zt)return Lh(N,Pt),xe}else Pt.uniforms=lt.getUniforms(N),C!==null&&N.isNodeMaterial&&C.build(N,it,Pt),N.onBeforeCompile(Pt,w),xe=lt.acquireProgram(Pt,Ot),Yt.set(Ot,xe),j.uniforms=Pt.uniforms;let Ht=j.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ht.clippingPlanes=J.uniform),Lh(N,Pt),j.needsLights=wd(N),j.lightsStateVersion=zt,j.needsLights&&(Ht.ambientLightColor.value=et.state.ambient,Ht.lightProbe.value=et.state.probe,Ht.sunLights.value=et.state.sun,Ht.sunLightShadows.value=et.state.sunShadow,Ht.directionalLights.value=et.state.directional,Ht.directionalLightShadows.value=et.state.directionalShadow,Ht.spotLights.value=et.state.spot,Ht.spotLightShadows.value=et.state.spotShadow,Ht.rectAreaLights.value=et.state.rectArea,Ht.ltc_1.value=et.state.rectAreaLTC1,Ht.ltc_2.value=et.state.rectAreaLTC2,Ht.pointLights.value=et.state.point,Ht.pointLightShadows.value=et.state.pointShadow,Ht.hemisphereLights.value=et.state.hemi,Ht.sunShadowMatrix.value=et.state.sunShadowMatrix,Ht.sunShadowCascade.value=et.state.sunShadowCascade,Ht.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Ht.spotLightMatrix.value=et.state.spotLightMatrix,Ht.spotLightMap.value=et.state.spotLightMap,Ht.pointShadowMatrix.value=et.state.pointShadowMatrix),j.numLightProbeGrids=Ph(S.state.lightProbeGridArray),j.currentProgram=xe,j.uniformsList=null,xe}function bd(N,W,it,j,et){let It=qt.get(N),zt=It.currentProgram.id+","+j+","+et,Pt=It.programVariants.get(zt);return Pt===void 0?(Pt=Ys(N,W,it),It.programVariants.set(zt,Pt)):(It.currentProgram=Pt,It.uniformsList=null,It.outputColorSpace=j,It.toneMapping=et),Pt}function Ih(N){if(N.uniformsList===null){let W=N.currentProgram.getUniforms();N.uniformsList=Gs.seqWithValue(W.seq,N.uniforms)}return N.uniformsList}function Lh(N,W){let it=qt.get(N);it.outputColorSpace=W.outputColorSpace,it.batching=W.batching,it.batchingColor=W.batchingColor,it.instancing=W.instancing,it.instancingColor=W.instancingColor,it.instancingMorph=W.instancingMorph,it.skinning=W.skinning,it.morphTargets=W.morphTargets,it.morphNormals=W.morphNormals,it.morphColors=W.morphColors,it.morphTargetsCount=W.morphTargetsCount,it.numClippingPlanes=W.numClippingPlanes,it.numIntersection=W.numClipIntersection,it.vertexAlphas=W.vertexAlphas,it.vertexTangents=W.vertexTangents,it.toneMapping=W.toneMapping}function Ed(N,W,it,j,et){W.isScene!==!0&&(W=Vt),Jt.resetTextureUnits();let It=W.fog,zt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,Pt=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ye.workingColorSpace,Ot=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Yt=U.get(j.envMap||zt,Ot),oe=j.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,xe=!!it.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ht=!!it.morphAttributes.position,_e=!!it.morphAttributes.normal,We=!!it.morphAttributes.color,Le=On;j.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Le=w.toneMapping);let Pe=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,on=Pe!==void 0?Pe.length:0,Gt=qt.get(j),fn=S.state.lights;if(bt===!0&&(ht===!0||N!==z)){let Be=N===z&&j.id===k;J.setState(j,N,Be)}let be=!1,Wi=!1;j.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==fn.state.version||et.isBatchedMesh&&Gt.batching===!1||!et.isBatchedMesh&&Gt.batching===!0||et.isBatchedMesh&&Gt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Gt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Gt.instancing===!1||!et.isInstancedMesh&&Gt.instancing===!0||et.isSkinnedMesh&&Gt.skinning===!1||!et.isSkinnedMesh&&Gt.skinning===!0||et.isInstancedMesh&&Gt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Gt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Gt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Gt.instancingMorph===!1&&et.morphTexture!==null||Gt.envMap!==Yt||j.fog===!0&&Gt.fog!==It||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==J.numPlanes||Gt.numIntersection!==J.numIntersection)||Gt.vertexAlphas!==oe||Gt.vertexTangents!==xe||Gt.morphTargets!==Ht||Gt.morphNormals!==_e||Gt.morphColors!==We||Gt.morphTargetsCount!==on||Gt.numLightProbeGrids!==Ph(S.state.lightProbeGridArray)?be=!0:(Gt.outputColorSpace!==Pt||Gt.toneMapping!==Le)&&(Wi=!0):(be=!0,Gt.__version=j.version);let an=Gt.currentProgram;(be===!0||Wi===!0)&&(an=Wi===!0?bd(j,W,et,Pt,Le):Ys(j,W,et),C&&j.isNodeMaterial&&C.onUpdateProgram(j,an,Gt));let no=!1,bi=!1,Xi=!1,Se=an.getUniforms(),nn=Gt.uniforms;if(Et.useProgram(an.program)&&(no=!0,bi=!0,Xi=!0),j.id!==k&&(k=j.id,bi=!0),no||z!==N){Et.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Se.setValue(V,"projectionMatrix",N.projectionMatrix),Se.setValue(V,"viewMatrix",N.matrixWorldInverse);let Ke=Se.map.cameraPosition;Ke!==void 0&&Ke.setValue(V,Ft.setFromMatrixPosition(N.matrixWorld)),$t.logarithmicDepthBuffer&&Se.setValue(V,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Se.setValue(V,"isOrthographic",N.isOrthographicCamera===!0),z!==N&&(z=N,bi=!0,Xi=!0)}if(Gt.needsLights&&(fn.state.sunShadowMap.length>0&&Se.setValue(V,"sunShadowMap",fn.state.sunShadowMap,Jt),fn.state.directionalShadowMap.length>0&&Se.setValue(V,"directionalShadowMap",fn.state.directionalShadowMap,Jt),fn.state.spotShadowMap.length>0&&Se.setValue(V,"spotShadowMap",fn.state.spotShadowMap,Jt),fn.state.pointShadowMap.length>0&&Se.setValue(V,"pointShadowMap",fn.state.pointShadowMap,Jt)),et.isSkinnedMesh){Se.setOptional(V,et,"bindMatrix"),Se.setOptional(V,et,"bindMatrixInverse");let Be=et.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Se.setValue(V,"boneTexture",Be.boneTexture,Jt))}et.isBatchedMesh&&(Se.setOptional(V,et,"batchingTexture"),Se.setValue(V,"batchingTexture",et._matricesTexture,Jt),Se.setOptional(V,et,"batchingIdTexture"),Se.setValue(V,"batchingIdTexture",et._indirectTexture,Jt),Se.setOptional(V,et,"batchingColorTexture"),et._colorsTexture!==null&&Se.setValue(V,"batchingColorTexture",et._colorsTexture,Jt));let Bn=it.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&K.update(et,it,an),(bi||Gt.receiveShadow!==et.receiveShadow)&&(Gt.receiveShadow=et.receiveShadow,Se.setValue(V,"receiveShadow",et.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(nn.envMapIntensity.value=W.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=D_()),bi){if(Se.setValue(V,"toneMappingExposure",w.toneMappingExposure),Gt.needsLights&&Td(nn,Xi),It&&j.fog===!0&&At.refreshFogUniforms(nn,It),At.refreshMaterialUniforms(nn,j,st,ft,S.state.transmissionRenderTarget[N.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Be=_,Ke=0;for(let si of S.state.lightProbeGridArray)si.texture!==null&&(Be.textures[Ke]=si.texture,Be.min[Ke]=si.boundingBox.min,Be.max[Ke]=si.boundingBox.max,Be.resolution[Ke]=si.resolution,Ke++);for(let si in Be)Be[si].length=Ke;nn.probesSH.value=Be.textures,nn.probesMin.value=Be.min,nn.probesMax.value=Be.max,nn.probesResolution.value=Be.resolution}Gs.upload(V,Ih(Gt),nn,Jt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Gs.upload(V,Ih(Gt),nn,Jt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Se.setValue(V,"center",et.center),Se.setValue(V,"modelViewMatrix",et.modelViewMatrix),Se.setValue(V,"normalMatrix",et.normalMatrix),Se.setValue(V,"modelMatrix",et.matrixWorld),j.uniformsGroups!==void 0){let Be=j.uniformsGroups;for(let Ke=0,si=Be.length;Ke<si;Ke++){let Nh=Be[Ke];Lt.update(Nh,an),Lt.bind(Nh,an)}}return an}function Td(N,W){N.ambientLightColor.needsUpdate=W,N.lightProbe.needsUpdate=W,N.sunLights.needsUpdate=W,N.sunLightShadows.needsUpdate=W,N.directionalLights.needsUpdate=W,N.directionalLightShadows.needsUpdate=W,N.pointLights.needsUpdate=W,N.pointLightShadows.needsUpdate=W,N.spotLights.needsUpdate=W,N.spotLightShadows.needsUpdate=W,N.rectAreaLights.needsUpdate=W,N.hemisphereLights.needsUpdate=W}function wd(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(N,W,it){let j=qt.get(N);j.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),qt.get(N.texture).__webglTexture=W,qt.get(N.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:it,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,W){let it=qt.get(N);it.__webglFramebuffer=W,it.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(N,W=0,it=0){q=N,F=W,B=it;let j=null,et=!1,It=!1;if(N){let Pt=qt.get(N);if(Pt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(V.FRAMEBUFFER,Pt.__webglFramebuffer),O.copy(N.viewport),$.copy(N.scissor),ct=N.scissorTest,Et.viewport(O),Et.scissor($),Et.setScissorTest(ct),k=-1;return}else if(Pt.__webglFramebuffer===void 0)Jt.setupRenderTarget(N);else if(Pt.__hasExternalTextures)Jt.rebindTextures(N,qt.get(N.texture).__webglTexture,qt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let oe=N.depthTexture;if(Pt.__boundDepthTexture!==oe){if(oe!==null&&qt.has(oe)&&(N.width!==oe.image.width||N.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(N)}}let Ot=N.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(It=!0);let Yt=qt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Yt[W])?j=Yt[W][it]:j=Yt[W],et=!0):N.samples>0&&Jt.useMultisampledRTT(N)===!1?j=qt.get(N).__webglMultisampledFramebuffer:Array.isArray(Yt)?j=Yt[it]:j=Yt,O.copy(N.viewport),$.copy(N.scissor),ct=N.scissorTest}else O.copy(Rt).multiplyScalar(st).floor(),$.copy(wt).multiplyScalar(st).floor(),ct=kt;if(it!==0&&(j=R),Et.bindFramebuffer(V.FRAMEBUFFER,j)&&Et.drawBuffers(N,j),Et.viewport(O),Et.scissor($),Et.setScissorTest(ct),et){let Pt=qt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pt.__webglTexture,it)}else if(It){let Pt=W;for(let Ot=0;Ot<N.textures.length;Ot++){let Yt=qt.get(N.textures[Ot]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ot,Yt.__webglTexture,it,Pt)}}else if(N!==null&&it!==0){let Pt=qt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,it)}k=-1};function Dh(N){let W=qt.get(N);return(W.__readFormat!==N.format||W.__readType!==N.type)&&(W.__readFormat=N.format,W.__readType=N.type,W.__formatReadable=$t.textureFormatReadable(N.format),W.__typeReadable=$t.textureTypeReadable(N.type)),W}this.readRenderTargetPixels=function(N,W,it,j,et,It,zt,Pt=0){if(!(N&&N.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=qt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&zt!==void 0&&(Ot=Ot[zt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){Et.bindFramebuffer(V.FRAMEBUFFER,Ot);try{let Yt=N.textures[Pt],oe=Yt.format,xe=Yt.type;N.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pt);let Ht=Dh(Yt);if(Ht.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=N.width-j&&it>=0&&it<=N.height-et&&V.readPixels(W,it,j,et,pt.convert(oe),pt.convert(xe),It)}finally{let Yt=q!==null?qt.get(q).__webglFramebuffer:null;Et.bindFramebuffer(V.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(N,W,it,j,et,It,zt,Pt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=qt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&zt!==void 0&&(Ot=Ot[zt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(W>=0&&W<=N.width-j&&it>=0&&it<=N.height-et){Et.bindFramebuffer(V.FRAMEBUFFER,Ot);let Yt=N.textures[Pt],oe=Yt.format,xe=Yt.type;N.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pt);let Ht=Dh(Yt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,_e),V.bufferData(V.PIXEL_PACK_BUFFER,It.byteLength,V.STREAM_READ),V.readPixels(W,it,j,et,pt.convert(oe),pt.convert(xe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let We=q!==null?qt.get(q).__webglFramebuffer:null;Et.bindFramebuffer(V.FRAMEBUFFER,We);let Le=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Qu(V,Le,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,_e),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,It),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(_e),V.deleteSync(Le),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,W=null,it=0){let j=Math.pow(2,-it),et=Math.floor(N.image.width*j),It=Math.floor(N.image.height*j),zt=W!==null?W.x:0,Pt=W!==null?W.y:0;Jt.setTexture2D(N,0),V.copyTexSubImage2D(V.TEXTURE_2D,it,0,0,zt,Pt,et,It),Et.unbindTexture()},this.copyTextureToTexture=function(N,W,it=null,j=null,et=0,It=0){let zt,Pt,Ot,Yt,oe,xe,Ht,_e,We,Le=N.isCompressedTexture?N.mipmaps[It]:N.image;if(it!==null)zt=it.max.x-it.min.x,Pt=it.max.y-it.min.y,Ot=it.isBox3?it.max.z-it.min.z:1,Yt=it.min.x,oe=it.min.y,xe=it.isBox3?it.min.z:0;else{let Se=Math.pow(2,-et);zt=Math.floor(Le.width*Se),Pt=Math.floor(Le.height*Se),N.isDataArrayTexture?Ot=Le.depth:N.isData3DTexture?Ot=Math.floor(Le.depth*Se):Ot=1,Yt=0,oe=0,xe=0}j!==null?(Ht=j.x,_e=j.y,We=j.z):(Ht=0,_e=0,We=0);let Pe=pt.convert(W.format),on=pt.convert(W.type),Gt;W.isData3DTexture?(Jt.setTexture3D(W,0),Gt=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Jt.setTexture2DArray(W,0),Gt=V.TEXTURE_2D_ARRAY):(Jt.setTexture2D(W,0),Gt=V.TEXTURE_2D),Et.activeTexture(V.TEXTURE0),Et.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),Et.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Et.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let fn=Et.getParameter(V.UNPACK_ROW_LENGTH),be=Et.getParameter(V.UNPACK_IMAGE_HEIGHT),Wi=Et.getParameter(V.UNPACK_SKIP_PIXELS),an=Et.getParameter(V.UNPACK_SKIP_ROWS),no=Et.getParameter(V.UNPACK_SKIP_IMAGES);Et.pixelStorei(V.UNPACK_ROW_LENGTH,Le.width),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Le.height),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,Yt),Et.pixelStorei(V.UNPACK_SKIP_ROWS,oe),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,xe);let bi=N.isDataArrayTexture||N.isData3DTexture,Xi=W.isDataArrayTexture||W.isData3DTexture;if(N.isDepthTexture){let Se=qt.get(N),nn=qt.get(W),Bn=qt.get(Se.__renderTarget),Be=qt.get(nn.__renderTarget);Et.bindFramebuffer(V.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ke=0;Ke<Ot;Ke++)bi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(N).__webglTexture,et,xe+Ke),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(W).__webglTexture,It,We+Ke)),V.blitFramebuffer(Yt,oe,Yt+zt,oe+Pt,Ht,_e,Ht+zt,_e+Pt,V.DEPTH_BUFFER_BIT,V.NEAREST);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(et!==0||N.isRenderTargetTexture||qt.has(N)){let Se=qt.get(N),nn=qt.get(W);Et.bindFramebuffer(V.READ_FRAMEBUFFER,A),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,D);for(let Bn=0;Bn<Ot;Bn++)bi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Se.__webglTexture,et,xe+Bn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Se.__webglTexture,et),Xi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,nn.__webglTexture,It,We+Bn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,nn.__webglTexture,It),et!==0?V.blitFramebuffer(Yt,oe,Yt+zt,oe+Pt,Ht,_e,Ht+zt,_e+Pt,V.COLOR_BUFFER_BIT,V.NEAREST):Xi?V.copyTexSubImage3D(Gt,It,Ht,_e,We+Bn,Yt,oe,zt,Pt):V.copyTexSubImage2D(Gt,It,Ht,_e,Yt,oe,zt,Pt);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Xi?N.isDataTexture||N.isData3DTexture?V.texSubImage3D(Gt,It,Ht,_e,We,zt,Pt,Ot,Pe,on,Le.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(Gt,It,Ht,_e,We,zt,Pt,Ot,Pe,Le.data):V.texSubImage3D(Gt,It,Ht,_e,We,zt,Pt,Ot,Pe,on,Le):N.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,It,Ht,_e,zt,Pt,Pe,on,Le.data):N.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,It,Ht,_e,Le.width,Le.height,Pe,Le.data):V.texSubImage2D(V.TEXTURE_2D,It,Ht,_e,zt,Pt,Pe,on,Le);Et.pixelStorei(V.UNPACK_ROW_LENGTH,fn),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,be),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,Wi),Et.pixelStorei(V.UNPACK_SKIP_ROWS,an),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,no),It===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(Gt),Et.unbindTexture()},this.initRenderTarget=function(N){qt.get(N).__webglFramebuffer===void 0&&Jt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Jt.setTextureCube(N,0):N.isData3DTexture?Jt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Jt.setTexture2DArray(N,0):Jt.setTexture2D(N,0),Et.unbindTexture()},this.resetState=function(){F=0,B=0,q=null,Et.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var L={bg:462899,navy:661056,n2:990546,n3:1253722,n4:1715576,royal:1983704,r2:3365104,white:16054015,black:329485},Ce='"Familjen Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif',Ie='"IBM Plex Mono", ui-monospace, Menlo, monospace',Rn=(i,t,e)=>Math.min(e,Math.max(t,i)),Mt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function ve(i){return new jt(L.navy).lerp(new jt(L.royal),Rn(i,0,1)).getHex()}var ce=class{constructor(){this.fills=new Map,this.lines=new Map}_fill(t,e){let s=(t.index?t.toNonIndexed():t).attributes.position.array;this.fills.has(e)||this.fills.set(e,[]),this.fills.get(e).push(s)}_lines(t,e){this.lines.has(e)||this.lines.set(e,[]),this.lines.get(e).push(t)}solid(t,e,n=.85,s=28){return e!=null&&this._fill(t,e),n>0&&this._lines(new Ii(t,s).attributes.position.array,n),this}fill(t,e){return this._fill(t,e),this}edges(t,e=.85,n=28){return this._lines(new Ii(t,n).attributes.position.array,e),this}box(t,e,n,s,r,o,a,l=.85,c=0){let h=new Ue(t,e,n);return c&&h.rotateY(c),h.translate(s,r,o),this.solid(h,a,l)}seg(t,e=.6){return this._lines(new Float32Array(t),e),this}poly(t,e=.6,n=!1){let s=[];for(let r=0;r<t.length-1;r++)s.push(...t[r],...t[r+1]);return n&&t.length>2&&s.push(...t[t.length-1],...t[0]),this.seg(s,e)}prism(t,e,n,s,r=.85,o=0,a=.22){let l=new _n(t.map(([h,f])=>new vt(h,-f))),c=new pi(l,{depth:n-e,bevelEnabled:!1,curveSegments:12});if(c.rotateX(-Math.PI/2),c.translate(0,e,0),this.solid(c,s,r,30),o>0)for(let h=e+o;h<n-.5;h+=o){let f=t.map(([u,p])=>[u,h,p]);this.poly(f,a,!0)}return this}build(t=!0){let e=new ae;for(let[n,s]of this.fills){let r=s.reduce((h,f)=>h+f.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new Me;l.setAttribute("position",new je(o,3)),l.computeBoundingSphere();let c=new ue({color:n,fog:t,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,side:qe});e.add(new te(l,c))}for(let[n,s]of this.lines){let r=s.reduce((h,f)=>h+f.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new Me;l.setAttribute("position",new je(o,3)),l.computeBoundingSphere();let c=new Dn({color:L.white,transparent:n<1,opacity:n,fog:t,depthWrite:!1});e.add(new Qn(l,c))}return e}};function De(i,t,e,{repeat:n,aniso:s=8}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new Mr(r);return a.colorSpace=sn,a.anisotropy=s,kf.push(()=>{o.clearRect(0,0,i,t),e(o,i,t),a.needsUpdate=!0}),n&&(a.wrapS=a.wrapT=Ts,a.repeat.set(n[0],n[1])),a.userData={canvas:r,ctx:o},a}var kf=[];typeof document<"u"&&document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{for(let i of kf.splice(0))i()});var xt=(i,t=1)=>`rgba(${i>>16&255},${i>>8&255},${i&255},${t})`;function Vf(i,t,e,n=L.navy){return De(512,512,(s,r,o)=>{s.fillStyle=xt(n),s.fillRect(0,0,r,o);let a=5,l=r/a;s.strokeStyle="rgba(244,246,255,.10)",s.lineWidth=2;for(let c=1;c<a;c++)s.beginPath(),s.moveTo(c*l,0),s.lineTo(c*l,o),s.moveTo(0,c*l),s.lineTo(r,c*l),s.stroke();s.strokeStyle="rgba(244,246,255,.26)",s.lineWidth=3,s.beginPath(),s.moveTo(1.5,0),s.lineTo(1.5,o),s.moveTo(0,1.5),s.lineTo(r,1.5),s.stroke()},{repeat:[t,e],aniso:16})}var Zt={HW:1.8,H:3,AZ:-12,END:-16.3,BZ:-13.4,BZD:-14.9,E0:7,RISE:6.15,SLOPE:Math.tan(Math.PI/6),CUT_Z:-6,TX:22.8,TY:-5,TZ:0};Zt.E1=Zt.E0+Zt.RISE/Zt.SLOPE;Zt.TOP=Zt.E1+2;Zt.TZ=9+Zt.E1;Zt.WELL0=Zt.E0+(Zt.TY*-1-2.6)/Zt.SLOPE;var Wf=i=>new G(i.z+Zt.TX,i.y+Zt.TY,-i.x+Zt.TZ),Xf=i=>new G(i.z,i.y,-i.x),qf=i=>new G(Zt.TZ-i.z,i.y-Zt.TY,i.x-Zt.TX);function Yf(){return{x0:Zt.END+Zt.TX,x1:Zt.AZ+Zt.TX,z0:Zt.TZ-Zt.TOP,z1:Zt.TZ-Zt.WELL0}}function hh(i){let e=n=>n>11?n:.55*Math.log1p(Math.exp(n/.55));return Zt.SLOPE*(e(i-Zt.E0)-e(i-Zt.E1))}function lh(i,t,e){let n=De(Math.round(i*300),Math.round(t*300),e,{aniso:8});return new te(new me(i,t),new ue({map:n,fog:!1}))}function ch(i,t,e){return(n,s,r)=>{n.fillStyle=xt(L.royal),n.fillRect(0,0,s,r),n.strokeStyle=xt(L.white,.9),n.lineWidth=Math.max(3,r*.025),n.strokeRect(r*.05,r*.05,s-r*.1,r-r*.1),n.fillStyle=xt(L.white),n.textBaseline="middle";let o=e==="right"?s-r*.44:r*.62,a=r/2,l=r*.28;n.beginPath(),e==="right"?(n.moveTo(o-l,a-l*.36),n.lineTo(o,a-l*.36),n.lineTo(o,a-l*.8),n.lineTo(o+l*.9,a),n.lineTo(o,a+l*.8),n.lineTo(o,a+l*.36),n.lineTo(o-l,a+l*.36)):(n.moveTo(o-l*.36,a+l),n.lineTo(o-l*.36,a),n.lineTo(o-l*.8,a),n.lineTo(o,a-l*.9),n.lineTo(o+l*.8,a),n.lineTo(o+l*.36,a),n.lineTo(o+l*.36,a+l)),n.closePath(),n.fill();let c=e==="right"?r*.32:r*1.15,h=e==="right"?o-l-r*.16-c:s-r*.2-c,f=r*.36;for(n.font=`600 ${Math.round(f)}px ${Ce}`;n.measureText(i).width>h&&f>r*.2;)f-=2,n.font=`600 ${Math.round(f)}px ${Ce}`;n.textAlign="left",n.fillText(i,c,r*.42),n.font=`500 ${Math.round(r*.16)}px ${Ie}`,n.fillStyle=xt(L.white,.78),n.fillText(t.toUpperCase(),c,r*.76)}}function gl(i){let{HW:t,H:e,AZ:n,END:s,BZ:r,BZD:o,E0:a,E1:l,TOP:c,RISE:h,SLOPE:f}=Zt,u=new ae,p=new ce,m=i?c+.05:8.2,M=L.n2,x=L.n3,d=L.navy,v=s,y=n,_=(v+y)/2,b=y-v;p.box(2*t+.2,.1,-s+.2,0,-.05,s/2+.1-.1,d,0);{let z=i?a+.1:m;p.box(z-t+.1,.1,b+.2,(t+z)/2,-.05,_,d,0)}let S=[];for(let z=0;z>=s;z-=1.2)S.push(-t,.012,z,t,.012,z);for(let z=-t+1.2;z<t;z+=1.2)S.push(z,.012,0,z,.012,s);for(let z=t;z<=Math.min(m,a);z+=1.2)S.push(z,.012,v,z,.012,y);for(let z of[v+1.2,v+2.4,v+3.6])S.push(t,.012,z,Math.min(m,a),.012,z);p.seg(S,.12),p.box(.3,.03,11.4,0,.03,-5.7,L.royal,0);let g=[],E=[[0,0],[0,-11.4],[.15,-12.4],[.7,-13.1],[1.6,r],[Math.min(m,a-.4),r]];for(let z of[-.15,.15])for(let O=0;O<E.length-1;O++){let[$,ct]=E[O],[Y,nt]=E[O+1],ot=Y-$,ft=nt-ct,st=Math.hypot(ot,ft),St=-ft/st*z,Ut=ot/st*z;g.push($+St,.048,ct+Ut,Y+St,.048,nt+Ut)}p.seg(g,.55);{let z=E.slice(1);for(let O=0;O<z.length-1;O++){let[$,ct]=z[O],[Y,nt]=z[O+1],ot=($+Y)/2,ft=(ct+nt)/2,st=Math.hypot(Y-$,nt-ct),St=Math.atan2(Y-$,nt-ct),Ut=new Ue(.3,.03,st+.02);Ut.rotateY(St),Ut.translate(ot,.03,ft),p.fill(Ut,L.royal)}}{let z=[];for(let O=-.4;O>-11.2;O-=.6)for(let $ of[-.08,.08])z.push($-.03,.05,O,$+.03,.05,O);for(let O=1.9;O<Math.min(m,a-.5);O+=.6)for(let $ of[r-.08,r+.08])z.push(O,.05,$-.03,O,.05,$+.03);p.seg(z,.6)}let I=(z,O,$,ct,Y,nt)=>{let ot=Math.hypot($-z,ct-O),ft=new Ue(ot+.2,nt-Y,.1);ft.rotateY(-Math.atan2(ct-O,$-z)),ft.translate((z+$)/2,(Y+nt)/2,(O+ct)/2),p.fill(ft,M)},w=.05;I(-t-w,0,-t-w,s-.05,-.1,e+.1),I(t+w,0,t+w,n-w,-.1,e+.1),I(-t-.1,s-w,m,s-w,-.1,i?h-.01:e+.1),I(t,n+w,m,n+w,-.1,i?h-.01:e+.1),i?(I(-t-.1,w,t+.1,w,-.1,e+.1),I(m,v-.1,m,y+.1,-.1,h)):I(m,v,m,y,-.1,e+.1);let T=[],C=[],R=(z,O,$,ct,Y)=>{let nt=Math.hypot($-z,ct-O),ot=($-z)/nt,ft=(ct-O)/nt,st=Y[0]*.002,St=Y[1]*.002;for(let Rt of[.12,1,2.62])T.push(z+st,Rt,O+St,$+st,Rt,ct+St);for(let Rt=1.2;Rt<nt-.1;Rt+=2.4)T.push(z+ot*Rt+st,.12,O+ft*Rt+St,z+ot*Rt+st,2.62,O+ft*Rt+St);let Ut=new Ue(nt,.14,.01);Ut.rotateY(-Math.atan2(ct-O,$-z)),Ut.translate((z+$)/2+Y[0]*.006,2.74,(O+ct)/2+Y[1]*.006),C.push(Ut)};R(-t,-.05,-t,s,[1,0]),R(t,-.05,t,n,[-1,0]),R(-t,s,Math.min(m,a-.6),s,[0,1]),R(t,n,Math.min(m,a-.6),n,[0,-1]),p.seg(T,.26);for(let z of C)p.fill(z,L.royal);let A=[];for(let[z,O,$]of[[-t+.003,-3.4,1],[-t+.003,-8.2,1],[t-.003,-5.8,-1]]){let ct=[z,1.15,O-.55],Y=[z,2.35,O-.55],nt=[z,2.35,O+.55],ot=[z,1.15,O+.55];A.push(...ct,...Y,...Y,...nt,...nt,...ot,...ot,...ct);let ft=.06;A.push(z,1.15+ft,O-.55+ft,z,2.35-ft,O-.55+ft,z,2.35-ft,O-.55+ft,z,2.35-ft,O+.55-ft,z,2.35-ft,O+.55-ft,z,1.15+ft,O+.55-ft,z,1.15+ft,O+.55-ft,z,1.15+ft,O-.55+ft)}p.seg(A,.6),p.box(2*t+.3,.1,-s+.3,0,e+.05,s/2,x,0);let D=i?a+.4/f+.02:m;p.box(D-t+.1,.1,b+.2,(t+D)/2,e+.05,_,x,0);let F=[];for(let z=-1.2;z>s;z-=2.4)F.push(-t,e-.003,z,t,e-.003,z);for(let z=t+1.2;z<D;z+=2.4)F.push(z,e-.003,v,z,e-.003,y);p.seg(F,.15);for(let z of[-.65,.65])p.box(.12,.04,-s-1.6,z,e-.02,s/2-.2,ve(.78),.9);for(let z of[r+.65,o-.65])p.box(D-t-1,.04,.12,(t+.6+D)/2,e-.02,z,ve(.78),.9);let B=lh(2.6,.5,ch("Track 7","Bullet Train \xB7 Platform","up"));B.position.set(0,2.55,-4.17),u.add(B),p.seg([-.9,2.8,-4.2,-.9,e,-4.2,.9,2.8,-4.2,.9,e,-4.2],.7),p.box(2.66,.56,.04,0,2.55,-4.23,L.black,.8);let q=lh(2.4,1,ch("Track 7","Bullet Train","right"));q.position.set(-.1,1.85,s+.06),u.add(q),p.box(2.48,1.08,.04,-.1,1.85,s+.025,L.black,.8);let k=null;if(i){let z=Math.atan(f),O=(l-a)/Math.cos(z),$=(a+l)/2,ct=h/2,Y=(ht,dt,Ft,Ct,Vt,Bt)=>{let Xt=new Ue(O+.4,dt,ht);Xt.rotateZ(z),Xt.translate($+Math.sin(z)*Ct,ct-Math.cos(z)*Ct,Ft),p.solid(Xt,Vt,Bt)};Y(b,.2,_,.5,L.n2,.55),p.box(a-t+.02,.04,b,(t+a)/2,.02,_,d,0),p.box(c-l+.05,.12,b,(l+c)/2,h-.06,_,L.n3,.6);let nt=(ht,dt)=>hh(ht)+dt;for(let ht of[r,o]){Y(1.04,.3,ht,.42,L.n3,.5);for(let Vt of[-1,1])Y(.09,.1,ht+Vt*.62,.02,L.n4,.6);Y(.24,.16,ht+(ht===r?-.74:.74),.04,L.n3,.5),Y(.8,.16,ht+(ht===r?1:-1),.04,L.n3,.5),p.box(.7,.05,1.04,a-.35,.03,ht,L.n4,.75),p.box(.7,.05,1.04,l+.35,h+.01,ht,L.n4,.75);{let Vt=[];for(let Bt=-5;Bt<=5;Bt++){let Xt=ht+Bt*.09;Vt.push(a-.7,.06,Xt,a,.06,Xt,l,h+.04,Xt,l+.7,h+.04,Xt)}p.seg(Vt,.35)}for(let Vt of[-1,1]){let Bt=ht+Vt*.62,Xt=[],V=[];for(let $t=a-.9;$t<=l+.9;$t+=.25)Xt.push([$t,nt($t,.98),Bt]),V.push([$t,nt($t,.12),Bt]);p.poly(Xt,.95),p.poly(Xt.map(([$t,Et,Ee])=>[$t,Et-.06,Ee]),.5),p.poly(V,.6);for(let[$t,Et]of[[a-.9,-1],[l+.9,1]]){let Ee=[];for(let qt=0;qt<=10;qt++){let Jt=qt/10*Math.PI;Ee.push([$t+Et*Math.sin(Jt)*.32,nt($t,.98)-.43+Math.cos(Jt)*.43,Bt])}p.poly(Ee,.95)}let ge=[];for(let $t=a-.4;$t<=l+.5;$t+=1.2)ge.push($t,nt($t,.12),Bt,$t,nt($t,.92),Bt);p.seg(ge,.28);let ne=[];for(let $t=a+.6;$t<=l;$t+=2.4)ne.push($t,nt($t,.3),Bt,$t+.5,nt($t+.5,.8),Bt);p.seg(ne,.18)}let dt=[],Ft=a-1.4,Ct=ht===r;for(let Vt of[0,1]){let Bt=Ft-Vt*.5,Xt=Ct?Bt+.25:Bt-.25,V=Ct?Bt-.15:Bt+.15;dt.push(V,.05,ht-.2,Xt,.05,ht,Xt,.05,ht,V,.05,ht+.2)}p.seg(dt,.8)}let ot=Zt.WELL0,ft=D,st=e,St=(ot-ft)/Math.cos(z);{let ht=new Ue(St+.1,.1,b+.2);ht.rotateZ(z),ht.translate((ft+ot)/2,(st+h-1.15)/2+.05,_),p.fill(ht,x)}p.seg([ot,h-1.15,v,ot,h-1.15,y,ot,h-1.15,v,ot,h+.01,v,ot,h-1.15,y,ot,h+.01,y],.7);{let ht=new Ue(.1,1.25,b+.2);ht.translate(ot,h-.57,_),p.fill(ht,L.n3)}for(let ht of[r+.65,o-.65]){let dt=new Ue(St-.6,.04,.12);dt.rotateZ(z),dt.translate((ft+ot)/2-.05,(st+h-1.15)/2-.02,ht),p.solid(dt,ve(.78),.9)}for(let ht of[v+.004,y-.004]){let dt=[];for(let Ft=a-.6;Ft<=c;Ft+=.5)dt.push([Ft,Math.min(h-.05,nt(Ft,2.2)),ht]);p.poly(dt,.3)}let Ut=h,Rt=1.1;for(let ht of[v+.05,y-.05]){p.seg([ot,Ut+Rt,ht,l-.3,Ut+Rt,ht,ot,Ut+.08,ht,l-.3,Ut+.08,ht],.85);let dt=[];for(let Ct=ot;Ct<=l-.29;Ct+=1.25)dt.push(Ct,Ut,ht,Ct,Ut+Rt,ht);p.seg(dt,.5);let Ft=[];for(let Ct=ot+.4;Ct<l-.8;Ct+=2.5)Ft.push(Ct,Ut+.3,ht,Ct+.35,Ut+.85,ht);p.seg(Ft,.2)}p.seg([ot-.05,Ut+Rt,v,ot-.05,Ut+Rt,y,ot-.05,Ut+.08,v,ot-.05,Ut+.08,y,ot-.05,Ut,_,ot-.05,Ut+Rt,_],.85);let wt=lh(1.8,.42,ch("Track 7","Platform","up"));wt.position.set(a-1.1,2.62,r),wt.rotation.y=-Math.PI/2,u.add(wt),p.box(.03,.48,1.86,a-1.08,2.62,r,L.black,.8),p.seg([a-1.08,2.86,r-.6,a-1.08,e,r-.6,a-1.08,2.86,r+.6,a-1.08,e,r+.6],.7);let kt=.4,rt=.5,Tt=Math.floor((l-a)/kt)-1,bt=ht=>{let dt=new ce,Ft=[];for(let Vt=-1;Vt<Tt;Vt++){let Bt=a+Vt*kt,Xt=(Bt-a)*f,V=Bt+kt;for(let ge of[ht-rt,ht+rt])Ft.push(Bt,Xt,ge,V,Xt,ge,V,Xt,ge,V,Xt+kt*f,ge);Ft.push(Bt,Xt,ht-rt,Bt,Xt,ht+rt);for(let ge=1;ge<8;ge++){let ne=Bt+ge/8*kt;Ft.push(ne,Xt+.002,ht-rt,ne,Xt+.002,ht+rt)}}dt.seg(Ft,.38);let Ct=dt.build(!1);return u.add(Ct),Ct};k=[bt(r),bt(o)]}return u.add(p.build()),{group:u,update(z){if(!k)return;let O=.4,$=(z*Zt.RIDE%O+O)%O,ct=O-$;k[0].position.set($,$*Zt.SLOPE,0),k[1].position.set(ct-O,(ct-O)*Zt.SLOPE,0)}}}Zt.RIDE=2.9;var $e={W:13,H:13,Z0:-40,Z1:40,BOARD_Z:-39.2,BOARD_Y:7.2,BOARD_W:18,BOARD_H:7.2,GATE_Z:-32};function Zf(){let i=new kn;i.background=new jt(L.bg),i.fog=new fi(L.bg,60,150);let{W:t,H:e,Z0:n,Z1:s}=$e,r=s-n,o=new ce,a=new te(new me(2*t,r),new ue({map:Vf(1,2*t/12,r/12,L.navy)}));a.rotation.x=-Math.PI/2,i.add(a),o.poly([[-t+1.2,.01,n+1.2],[t-1.2,.01,n+1.2],[t-1.2,.01,s-1.2],[-t+1.2,.01,s-1.2]],.35,!0),o.poly([[-2.4,.01,n+4],[2.4,.01,n+4],[2.4,.01,s-2],[-2.4,.01,s-2]],.22,!0);for(let d of[-1,1]){let v=new me(r,e);v.rotateY(-d*Math.PI/2),v.translate(d*t,e/2,0),o.fill(v,L.n2);for(let y=n+8;y<s-4;y+=8){let _=d*(t-.02),b=y-2.2,S=y+2.2,g=3.2,E=10.2,I=new me(4.4,E-g);I.rotateY(-d*Math.PI/2),I.translate(_,(g+E)/2,y),o.fill(I,ve(.42)),o.poly([[_,g,b],[_,g,S],[_,E,S],[_,E,b]],.8,!0);for(let w=1;w<4;w++)o.seg([_,g,b+w*1.1,_,E,b+w*1.1],.35);for(let w=g+1.4;w<E;w+=1.4)o.seg([_,w,b,_,w,S],.35)}for(let y=n+4;y<=s-4;y+=8){let _=d*(t-2.6),b=new rn(.85,.95,e-2.4,20,1);b.translate(_,1.2+(e-2.4)/2,y),o.solid(b,L.n3,.85,30);for(let S=0;S<8;S++){let g=S/8*Math.PI*2;o.seg([_+Math.cos(g)*.95,1.2,y+Math.sin(g)*.95,_+Math.cos(g)*.85,e-1.2,y+Math.sin(g)*.85],.28)}o.box(2.3,1.2,2.3,_,.6,y,L.n4,.85),o.box(2.4,.5,2.4,_,e-1,y,L.n4,.85),o.box(2,.3,2,_,e-.6,y,L.n4,.6)}o.box(3.6,1.1,r,d*(t-1.8),e-.05,0,L.n3,.85);for(let y=n;y<s;y+=2)o.seg([d*(t-3.6),e-.6,y,d*(t-3.6),e+.5,y],.25)}let l=t,c=36,h=new me(r,Math.PI,1,c),f=h.attributes.position;for(let d=0;d<f.count;d++){let v=f.getX(d),y=f.getY(d)+Math.PI/2;f.setXYZ(d,Math.cos(y)*l,e+.5+Math.sin(y)*l,v)}o.fill(h,L.n2);for(let d=0;d<=18;d++){let v=d/18*Math.PI,y=Math.cos(v)*l,_=e+.5+Math.sin(v)*l;o.seg([y,_,n,y,_,s],d%3?.18:.4)}for(let d=n;d<=s;d+=3.2){let v=[];for(let y=0;y<=36;y++){let _=y/36*Math.PI;v.push([Math.cos(_)*l,e+.5+Math.sin(_)*l,d])}o.poly(v,Math.round((d-n)/3.2)%5?.18:.45)}for(let d of[n,s]){let v=d<0?1:-1,y=new _n;if(y.moveTo(-t,0),d===n){let T=Zt.HW,C=Zt.H;y.lineTo(-T,0),y.lineTo(-T,C),y.lineTo(T,C),y.lineTo(T,0)}y.lineTo(t,0),y.lineTo(t,e+.5);for(let T=0;T<=36;T++){let C=T/36*Math.PI;y.lineTo(Math.cos(C)*l,e+.5+Math.sin(C)*l)}y.lineTo(-t,0);let _=new Di(y,24);_.translate(0,0,d),o.fill(_,L.n2);let b=8.5,S=13.5,g=d+v*.04,E=new _n;E.moveTo(-b,3.5),E.lineTo(b,3.5),E.lineTo(b,S);for(let T=0;T<=32;T++){let C=T/32*Math.PI;E.lineTo(Math.cos(C)*b,S+Math.sin(C)*b)}let I=new Di(E,24);I.translate(0,0,g),o.fill(I,ve(.5));let w=[[-b,3.5,g],[b,3.5,g],[b,S,g]];for(let T=0;T<=32;T++){let C=T/32*Math.PI;w.push([Math.cos(C)*b,S+Math.sin(C)*b,g])}o.poly(w,.9,!0);for(let T=-b+1.7;T<b;T+=1.7){let C=S+Math.sqrt(Math.max(0,b*b-T*T));o.seg([T,3.5,g,T,C,g],.4)}for(let T=3.5+1.6;T<S+b;T+=1.6){let C=T<=S?b:Math.sqrt(Math.max(0,b*b-(T-S)**2));o.seg([-C,T,g,C,T,g],.4)}for(let T=1;T<8;T++){let C=T/8*Math.PI;o.seg([0,S,g,Math.cos(C)*b,S+Math.sin(C)*b,g],.4)}for(let T of[-8.5,8.5])o.poly([[T-1.6,0,g],[T-1.6,4.2,g],[T+1.6,4.2,g],[T+1.6,0,g]],.7)}for(let d=n+12;d<=s-10;d+=16){let y=e+.5+l;o.seg([0,9.8+1.2,d,0,y-.3,d],.35);for(let[_,b,S]of[[1.6,0,.85],[1.1,.7,.6],[.6,1.2,.5]]){let g=[];for(let E=0;E<=32;E++){let I=E/32*Math.PI*2;g.push([Math.cos(I)*_,9.8+b,d+Math.sin(I)*_])}o.poly(g,S)}for(let _=0;_<8;_++){let b=_/8*Math.PI*2;o.seg([Math.cos(b)*1.6,9.8,d+Math.sin(b)*1.6,0,9.8+1.2,d],.35)}}{let d=n+.16,v=Zt.HW,y=Zt.H;o.poly([[-v,0,d+.13],[-v,y,d+.13],[v,y,d+.13],[v,0,d+.13]],.95),o.poly([[-v-.3,0,d+.13],[-v-.3,y+.3,d+.13],[v+.3,y+.3,d+.13],[v+.3,0,d+.13]],.5),o.box(2*v+.6,.3,.24,0,y+.15,d,L.n4,.6);for(let _ of[-1,1])o.box(.3,y,.24,_*(v+.15),y/2,d,L.n4,.6)}for(let d=n+10;d<=s-12;d+=8){let v=t-4.6;o.box(1,1.1,6.2,v,.55,d,L.n4,.8),o.box(1.2,.08,6.4,v,1.14,d,L.n3,.8);let y=[];for(let _=-3;_<=3;_++)y.push(v-.1,1.18,d+_*.9,v-.1,2.5,d+_*.9);o.seg(y,.45),o.seg([v-.1,2.5,d-2.7,v-.1,2.5,d+2.7,v-.1,1.9,d-2.7,v-.1,1.9,d+2.7],.6),o.box(.06,.5,4.2,v-.1,2.85,d,L.royal,.8)}for(let d=n+12;d<=s-10;d+=7)for(let v of[-.35,.35]){let y=-t+5.2+v,_=Math.sign(v);o.box(.55,.08,4.4,y,.46,d,L.n4,.8),o.box(.08,.5,4.4,y-_*.25,.8,d,L.n4,.8);for(let b of[-2.1,2.1])o.box(.6,.46,.08,y,.23,d+b,L.n3,.7)}{for(let y of[3.2,2.7,1.2]){let _=[];for(let b=0;b<=64;b++){let S=b/64*Math.PI*2;_.push([Math.cos(S)*y,.012,6+Math.sin(S)*y])}o.poly(_,y>3?.5:.35)}let v=[];for(let y=0;y<16;y++){let _=y/16*Math.PI*2,b=y%4?1.9:2.7;v.push(0,.012,6,Math.cos(_)*b,.012,6+Math.sin(_)*b)}o.seg(v,.3)}for(let d of[-1,1]){for(let y=n+4;y<=s-4;y+=8){let _=d*(t-.05);o.box(.12,.7,.34,_,2.7,y+4,L.n4,.7),o.box(.22,.12,.5,_-d*.12,3.1,y+4,ve(.85),.6)}o.box(.08,.9,r-2,d*(t-.06),e-1.6,0,L.n3,.75);let v=[];for(let y=n+1;y<s-1;y+=.6)v.push(d*(t-.11),e-2.05,y,d*(t-.11),e-1.85,y);o.seg(v,.3)}N_(o,t-9.5,22),i.add(o.build());let u=gl(!1);u.group.position.z=n,i.add(u.group);let p=O_();p.group.position.set(0,$e.BOARD_Y,$e.BOARD_Z+.6),i.add(p.group);let m=U_();m.group.position.set(0,$e.BOARD_Y+$e.BOARD_H/2+2,$e.BOARD_Z+.6),i.add(m.group);let M=F_();M.group.position.z=$e.GATE_Z,i.add(M.group);function x(d){p.update(d),m.update()}return{scene:i,board:p,gates:M,update:x}}function N_(i,t,e){let n=(s,r)=>{let o=[];for(let a=0;a<8;a++){let l=a/8*Math.PI*2+Math.PI/8;o.push([t+Math.cos(l)*s,r,e+Math.sin(l)*s])}return o};i.prism(n(1.5,0).map(([s,,r])=>[s,r]),0,1.05,L.n4,.8,0),i.prism(n(1.6,0).map(([s,,r])=>[s,r]),1.05,1.15,L.n3,.8,0);for(let s of n(1.45,0))i.seg([s[0],1.15,s[2],s[0],2.6,s[2]],.5);i.prism(n(1.7,0).map(([s,,r])=>[s,r]),2.6,2.9,L.n3,.8,0),i.prism(n(.7,0).map(([s,,r])=>[s,r]),2.9,3.6,L.n4,.8,0),i.poly(n(.71,3.25),.7,!0)}var uh=[];function $f(i){uh=i}function O_(){let n=Math.max(4,Math.min(6,uh.length-1)),s=622/n,r=-1,o=-1,a=De(2048,820,()=>{o=-1},{aniso:16}),l=a.userData.ctx,c=new ae,{BOARD_W:h,BOARD_H:f}=$e,u=new ce;u.box(h+.6,f+.6,.5,0,0,-.3,L.black,.9);for(let I of[-h/2+1,h/2-1])u.seg([I,f/2+.3,-.3,I,f/2+3.4,-.3],.5);c.add(u.build());let p=new te(new me(h,f),new ue({map:a}));p.position.z=.01,c.add(p);let m="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",M=["ON TIME","ON TIME","DELAYED","CANCELLED"],x=[],d=(I,w)=>{let T=M.filter(C=>C!==I.status);I.status=T[Math.floor(Math.random()*T.length)],I.flap=w,I.next=w+4+Math.random()*6};function v(I){let w=uh.slice(1,n+1);for(;x.length<w.length;){let T={status:"ON TIME",flap:-1,next:0};x.push(T)}return w.forEach((T,C)=>{let R=x[C];if(R.st=T,T.id==="contact"){R.status="BOARDING";return}R.next||(R.status=M[Math.floor(Math.random()*M.length)],R.next=I+2+Math.random()*6)}),w}function y(I,w,T,C){if(I<0)return T;let R=C-I-w*.06,A="";for(let D=0;D<T.length;D++){let F=D*.035+.25;R>F||T[D]===" "?A+=T[D]:A+=R<0?" ":m[Math.floor(Mt(D*31+Math.floor(C*30)+w)*m.length)]}return A}let _=xt(L.white),b="rgba(244,246,255,.62)";function S(I,w,T,C,R){let A=T;for(l.font=`${w} ${A}px ${C}`;l.measureText(I).width>R&&A>26;)A-=2,l.font=`${w} ${A}px ${C}`}let g={contact:"7"};function E(I){let w=v(I);l.fillStyle=xt(L.black),l.fillRect(0,0,2048,820),l.fillStyle=xt(L.royal),l.fillRect(0,0,2048,128),l.fillStyle=_,l.font=`600 64px ${Ce}`,l.textBaseline="middle",l.textAlign="left",l.fillText("Departures",48,128/2+2);let T=new Date,C=String(T.getHours()).padStart(2,"0"),R=String(T.getMinutes()).padStart(2,"0");l.font=`600 58px ${Ie}`,l.fillStyle=_,l.textAlign="right",l.fillText(`${C}:${R}`,2e3,128/2+4),l.textAlign="left";let A=[60,300,1488,1988],D=192;l.font=`500 30px ${Ie}`,l.fillStyle=b,l.fillText("TIME",A[0],162),l.fillText("DESTINATION",A[1],162),l.fillText("TRACK",A[2],162),l.textAlign="right",l.fillText("STATUS",A[3],162),l.textAlign="left";let F=T.getHours()*60+T.getMinutes();w.forEach((B,q)=>{let k=x[q],z=D+q*s,O=z+s/2+2;q%2&&(l.fillStyle=xt(L.navy,.9),l.fillRect(24,z+3,2e3,s-6)),B.id==="contact"&&(l.fillStyle=xt(L.royal,.55),l.fillRect(24,z+3,2e3,s-6),l.fillStyle=_,l.fillRect(24,z+3,8,s-6));let $=F+2+q*7,ct=`${String(Math.floor($/60)%24).padStart(2,"0")}:${String($%60).padStart(2,"0")}`;l.font=`500 44px ${Ie}`,l.fillStyle=_,l.fillText(y(r,q,ct,I),A[0],O),S(B.name,600,60,Ce,A[2]-A[1]-60),l.fillText(y(r,q,B.name,I),A[1],O),l.font=`600 48px ${Ie}`,l.fillText(y(r,q,g[B.id]||String([5,6,8,9,4][q%5]),I),A[2]+30,O);let Y=Math.max(r,k.flap);l.font=`600 40px ${Ie}`,l.textAlign="right",l.fillStyle=k.status==="BOARDING"?_:k.status==="CANCELLED"?"rgba(244,246,255,.5)":k.status==="DELAYED"?xt(L.r2):b;let nt=y(Y,q,k.status,I);if(l.fillText(nt,A[3],O),k.status==="BOARDING"){let ot=l.measureText("BOARDING").width;Math.floor(I*1.6)%2&&(l.fillStyle=_,l.fillRect(A[3]-ot-34,O-8,16,16))}l.textAlign="left",l.fillStyle="rgba(244,246,255,.1)",l.fillRect(24,z+s-2,2e3,2)}),a.needsUpdate=!0}return{group:c,face:p,flap(I){r=I,o=-1},update(I){let w=r>=0&&I-r<2.4;for(let C of x)C.st&&C.st.id!=="contact"&&C.next&&I>C.next&&d(C,I),C.flap>=0&&I-C.flap<1&&(w=!0);let T=w?-2:Math.floor(I*1.6)*1e3+Math.floor(Date.now()/3e4);(w||T!==o)&&(E(I),o=T)}}}function U_(){let i=new ae,t=new ce,e=(l,c)=>{let h=[];for(let f=0;f<=64;f++){let u=f/64*Math.PI*2;h.push([Math.cos(u)*l,Math.sin(u)*l,.02])}t.poly(h,c)},n=new Er(1.3,64);t.fill(n,L.navy),e(1.3,.95),e(1.12,.4);for(let l=0;l<12;l++){let c=l/12*Math.PI*2,h=l%3?1:.88;t.seg([Math.sin(c)*h,Math.cos(c)*h,.02,Math.sin(c)*1.1,Math.cos(c)*1.1,.02],.9)}i.add(t.build(!1));let s=new ue({color:L.white}),r=new te(new me(.08,.6),s);r.geometry.translate(0,.26,0),r.position.z=.04,i.add(r);let o=new te(new me(.05,.92),s);o.geometry.translate(0,.42,0),o.position.z=.05,i.add(o);let a=new te(new me(.02,1),new ue({color:L.r2}));return a.geometry.translate(0,.38,0),a.position.z=.06,i.add(a),{group:i,update(){let l=new Date,c=l.getSeconds(),h=l.getMinutes()+c/60,f=l.getHours()%12+h/60;a.rotation.z=-c/60*Math.PI*2,o.rotation.z=-h/60*Math.PI*2,r.rotation.z=-f/12*Math.PI*2}}}function F_(){let i=new ae,t=new ce,e=[-4.55,-3.25,-1.95,-.65,.65,1.95,3.25,4.55];for(let l of e)if(t.box(.26,1.05,1.7,l,.525,0,L.n3,.9),t.box(.28,.06,1.72,l,1.08,0,L.black,.6),t.seg([l,1.115,-.7,l,1.115,.7],.9),l>-4.5){let c=l-.02;t.box(.2,.09,.22,c,1.155,.6,L.n4,.95),t.box(.11,.016,.006,c,1.168,.712,L.black,.9),t.box(.11,.008,.004,c,1.19,.712,L.royal,0),t.seg([c-.03,1.204,.74,c,1.204,.7,c,1.204,.7,c+.03,1.204,.74],.9)}for(let l of[-1,1])t.box(7,1.1,.05,l*8.6,.55,0,ve(.3),.6);for(let l=0;l<e.length-1;l++){let c=(e[l]+e[l+1])/2;t.poly([[c-.25,.01,2.2],[c,.01,1.7],[c+.25,.01,2.2]],.5)}i.add(t.build());let n=[],s=new ue({color:ve(.55),transparent:!0,opacity:.55,side:qe,depthWrite:!1}),r=new Dn({color:L.white,transparent:!0,opacity:.85}),o=new me(.46,.75),a=new Ii(o);for(let l=0;l<e.length-1;l++)for(let c of[0,1]){let h=new ae;h.position.set(c?e[l+1]-.13:e[l]+.13,.85,0);let f=new te(o,s);f.position.x=c?-.23:.23,h.add(f);let u=new Qn(a,r);u.position.x=f.position.x,h.add(u),i.add(h),n.push({pivot:h,side:c,lane:l})}return{group:i,slot:new G(.63,1.168,.716),open(l){for(let c of n)c.lane===3&&(c.pivot.rotation.y=(c.side?1:-1)*l*1.45)}}}var _t={LEN:104,NOSE:17,A:1.7,CY:2.35,B:1.85,N:4,DOOR_Z:50.6,DOOR_W:1.1,DOOR_Y0:1.2,DOOR_Y1:3.3,FLOOR:1.2,ROW0:28.5,PITCH:1.22,ROWS:17,SEAT_ROW:13,CAR:[26,52]},Jr=_t.ROW0+_t.SEAT_ROW*_t.PITCH;function $r(i){let t=Math.min(Rn(i/_t.NOSE,0,1),Rn((_t.LEN-i)/_t.NOSE,0,1)),e=_t.A*(.16+.84*Math.pow(t,.45)),n=1.22+(_t.CY+_t.B-1.22)*(1-Math.pow(1-t,2.3)),s=_t.CY-_t.B+.6*Math.pow(1-t,1.6);return{hw:e,cy:(n+s)/2,hh:(n-s)/2}}function Jf(i){let t=(i-_t.CY)/_t.B;return Math.sign(t)*Math.asin(Math.pow(Math.abs(t),_t.N/2))}function Kf(i,t){return Math.sign(i)*Math.pow(Math.abs(i),t)}function Zr(i,t,e=0){let n=$r(i);return[(n.hw+e)*Kf(Math.cos(t),2/_t.N),n.cy+(n.hh+e)*Kf(Math.sin(t),2/_t.N),i]}function Ne(i,t,e=.004){let n=$r(i),s=(t-n.cy)/n.hh;return Math.abs(s)>=.999?null:[(n.hw+e)*Math.pow(1-Math.pow(Math.abs(s),_t.N),1/_t.N),t,i]}function Qf(i,t,e){let n=[],s=[],r=[],o=t.length;for(let l of i)for(let c of t){let h=Zr(l,c);n.push(...h),s.push(l/_t.LEN,(h[1]-.5)/3.7)}for(let l=0;l<i.length-1;l++)for(let c=0;c<o-1;c++){if(e&&!e(i[l],i[l+1],t[c],t[c+1]))continue;let h=l*o+c,f=h+1,u=h+o,p=u+1;r.push(h,f,u,f,p,u)}let a=new Me;return a.setAttribute("position",new le(n,3)),a.setAttribute("uv",new le(s,2)),a.setIndex(r),a}var Hi=[[0,26],[26,52],[52,78],[78,_t.LEN]];function B_(){let i=[];for(let[t,e]of Hi){let n=Math.max(t+3.2,_t.NOSE-1),s=Math.min(e-3.2,_t.LEN-_t.NOSE+1);for(let r=n;r<s;r+=_t.PITCH)i.push(r)}return i}function Vs(){let i=[];for(let[t,e]of Hi)t>1&&i.push(t+1.4),e<_t.LEN-1&&i.push(e-1.4);return i}function z_(){let e=s=>s/_t.LEN*4096,n=s=>512-(s-.5)/3.7*512;return De(4096,512,s=>{s.fillStyle=xt(L.n3),s.fillRect(0,0,4096,512),s.fillStyle=xt(L.navy),s.fillRect(0,n(.95),4096,512-n(.95)),s.fillStyle=xt(L.royal),s.fillRect(0,n(1.78),4096,n(1.5)-n(1.78));for(let r of Vs())s.fillStyle=xt(L.n4),s.fillRect(e(r-.55),n(3.3),e(1.1),n(1.2)-n(3.3));for(let[r,o]of[[7.2,13.4],[_t.LEN-13.4,_t.LEN-7.2]]){s.fillStyle=xt(L.black),s.beginPath();let a=r<50,l=a?r:o,c=a?o:r;s.moveTo(e(l),n(3.02)),s.quadraticCurveTo(e((l+c)/2),n(3.5),e(c),n(4.3)),s.lineTo(e(c),n(4.4)),s.lineTo(e(l),n(4.4)),s.closePath(),s.fill()}s.fillStyle=xt(L.white),s.fillRect(e(1.2),n(1.62),e(2.6),n(1.38)-n(1.62)),s.fillRect(e(_t.LEN-3.8),n(1.62),e(2.6),n(1.38)-n(1.62)),s.font=`600 44px ${Ce}`,s.textBaseline="middle",s.fillStyle=xt(L.white);for(let r of[18.5,70.5])s.save(),s.scale(1,1.6),s.fillText("BULLET TRAIN",e(r),n(1.2)/1.6),s.restore()},{aniso:16})}function jf(){let i=new ae,t=[];for(let R=0;R<_t.NOSE;R+=.3)t.push(R);for(let R=_t.NOSE;R<=_t.LEN-_t.NOSE;R+=1)t.push(R);for(let R=_t.LEN-_t.NOSE+.3;R<_t.LEN;R+=.3)t.push(R);t.push(_t.LEN);let e=_t.DOOR_Z-_t.DOOR_W/2,n=_t.DOOR_Z+_t.DOOR_W/2,s=Vs();for(let R of s)t.push(R-_t.DOOR_W/2,R+_t.DOOR_W/2);t.sort((R,A)=>R-A);let r=Jf(_t.DOOR_Y0),o=Jf(_t.DOOR_Y1),a=[];for(let R=0;R<=64;R++)a.push(-Math.PI+R/64*Math.PI*2);a.push(r,o),a.sort((R,A)=>R-A);let l=(R,A)=>s.some(D=>R>=D-_t.DOOR_W/2-1e-6&&A<=D+_t.DOOR_W/2+1e-6),c=(R,A,D,F)=>!(l(R,A)&&D>=r-1e-6&&F<=o+1e-6),h=new ue({map:z_(),polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});i.add(new te(Qf(t,a,c),h));for(let R of[0,_t.LEN]){let A=$r(R),D=new te(new Nn(1,20,12),new ue({color:L.n3}));D.scale.set(A.hw,A.hh,.25),D.position.set(0,A.cy,R),i.add(D)}let f=new ce,u=(R,A,D=.006)=>{let F=[];for(let B=0;B<=48;B++)F.push(Zr(R,-Math.PI+B/48*Math.PI*2,D));f.poly(F,A)};for(let R=.6;R<_t.NOSE;R+=1.2)u(R,.4),u(_t.LEN-R,.4);for(let[R]of Hi.slice(1))u(R-.18,.75),u(R+.18,.75);let p=[];for(let R=.15;R<=_t.LEN-.15;R+=.5)p.push(R);for(let R of[Math.PI/2,1.05,Math.PI-1.05,0,Math.PI,-.7,-Math.PI+.7])f.poly(p.map(A=>Zr(A,R,.006)),R===Math.PI/2?.7:.4);for(let R of[.95,1.5,1.78,2.05,2.95])for(let A of[-1,1]){let D=[];for(let F of p){let B=Ne(F,R);B?D.push([A*B[0],B[1],B[2]]):D.length&&(D.length>1&&f.poly(D,R===2.05||R===2.95?.22:.6),D=[])}D.length>1&&f.poly(D,R===2.05||R===2.95?.22:.6)}let m=(R,A,D,F,B,q)=>{let k=[];for(let z=0;z<=4;z++){let O=Ne(R+(A-R)*z/4,D);O&&k.push([B*O[0],D,O[2]])}for(let z=0;z<=4;z++){let O=D+(F-D)*z/4,$=Ne(A,O);$&&k.push([B*$[0],O,A])}for(let z=0;z<=4;z++){let O=Ne(A-(A-R)*z/4,F);O&&k.push([B*O[0],F,O[2]])}for(let z=0;z<=4;z++){let O=F-(F-D)*z/4,$=Ne(R,O);$&&k.push([B*$[0],O,R])}k.length>2&&f.poly(k,q,!0)},M=[],x=(R,A,D,F,B)=>{let z=[];for(let O=0;O<=3;O++){let $=[];for(let ct=0;ct<=2;ct++){let Y=R+(A-R)*O/3,nt=D+(F-D)*ct/2,ot=Ne(Y,nt,.012);$.push(ot?[B*ot[0],nt,Y]:null)}z.push($)}for(let O=0;O<3;O++)for(let $=0;$<2;$++){let ct=z[O][$],Y=z[O+1][$],nt=z[O][$+1],ot=z[O+1][$+1];ct&&Y&&nt&&ot&&M.push(...ct,...Y,...nt,...Y,...ot,...nt)}};for(let R of B_())for(let A of[-1,1])m(R-.31,R+.31,2.05,2.95,A,.75),x(R-.3,R+.3,2.06,2.94,A);for(let R of Vs())for(let A of[-1,1])A>0||(m(R-.2,R+.2,2.3,2.95,A,.6),x(R-.19,R+.19,2.31,2.94,A));{let R=new Me;R.setAttribute("position",new le(M,3)),f.fill(R,ve(.45))}for(let R of Vs())for(let A of[-1,1])A>0||m(R-.55,R+.55,1.2,3.3,A,.8);for(let R of[-1,1])for(let[A,D]of[[7.2,13.4],[_t.LEN-7.2,_t.LEN-13.4]]){let F=[];for(let B=0;B<=10;B++){let q=A+(D-A)*B/10,k=3.02+(4.3-3.02)*Math.pow(B/10,1.6),z=Ne(q,k,.01);z&&F.push([R*z[0],k,q])}f.poly(F,.85)}f.box(2.6,.5,_t.LEN-18,0,.62,_t.LEN/2,L.black,.5);for(let R of[[6,22],[30,48],[56,74],[82,98]])for(let A of R){f.box(2.3,.4,2.6,0,.5,A,L.black,.7);for(let D of[-.85,.85])for(let F of[-1,1]){let B=[];for(let q=0;q<=20;q++){let k=q/20*Math.PI*2;B.push([F*1.2,.43+Math.sin(k)*.43,A+D+Math.cos(k)*.43])}f.poly(B,.7)}}let d=_t.CY+_t.B-.05;f.box(1.6,.3,3.4,0,d+.1,64,L.n4,.8),f.poly([[0,d+.25,65.3],[0,d+1,64.2],[0,d+1.6,64.9]],.85),f.seg([-.7,d+1.6,64.9,.7,d+1.6,64.9],.85);let v=(R,A,D,F,B,q)=>m(R,A,D,F,B,q);for(let R of[-1,1]){for(let[D,F]of[[2.4,4],[_t.LEN-4,_t.LEN-2.4]]){let B=[];for(let k=0;k<=16;k++){let z=k/16*Math.PI*2,O=(D+F)/2+Math.cos(z)*(F-D)/2,$=1.62+Math.sin(z)*.09,ct=Ne(O,$,.01);ct&&B.push([R*ct[0],$,O])}B.length>4&&f.poly(B,.95,!0);let q=[];for(let k=0;k<=8;k++){let z=D+.2+(F-D-.4)*k/8,O=Ne(z,1.62,.012);O&&q.push([R*O[0],1.62,z])}q.length>1&&f.poly(q,.6)}let A=[];for(let D=_t.NOSE-4;D<=_t.LEN-_t.NOSE+4;D+=.5){let F=Ne(D,1.86,.006);F&&A.push([R*F[0],1.86,D])}f.poly(A,.45);for(let[D,F]of Hi)for(let B=D+6.5;B<F-3;B+=6.5)if(!(B<_t.NOSE||B>_t.LEN-_t.NOSE))for(let[q,k]of[[.98,1.48],[1.8,2.02],[2.98,3.5]]){let z=Ne(B,q),O=Ne(B,k);z&&O&&f.seg([R*z[0],q,B,R*O[0],k,B],.3)}for(let[D,F]of[[23.6,28.4],[49.6,54.4],[75.6,80.4]])v(D,F,.62,.92,R,.35);for(let D=10;D<_t.LEN-10;D+=2.2){let F=Ne(D,.62),B=Ne(D,.92);F&&B&&!Hi.some(([q])=>Math.abs(D-q)<1.6)&&f.seg([R*F[0],.62,D,R*B[0],.92,D],.18)}for(let D of Vs()){let F=D+.64,B=Ne(F,2,.01),q=Ne(F,2.32,.01);B&&q&&f.seg([R*B[0],2,F,R*q[0],2.32,F],.8)}}for(let R of[21.5,38,72,82.5]){let A=$r(R).cy+$r(R).hh;f.box(1.3,.32,4.6,0,A+.12,R,L.n4,.75),f.seg([-.5,A+.29,R-2,.5,A+.29,R-2,-.5,A+.29,R+2,.5,A+.29,R+2],.4)}for(let R of[-1.2,1.2]){let A=[];for(let D=0;D<=6;D++)A.push(.45,d+.25+D*.05,64+R,.55,d+.25+D*.05,64+R);f.seg(A,.5)}for(let R of[[6,22],[30,48],[56,74],[82,98]])for(let A of R)for(let D of[-1,1]){let F=D*1.27;f.seg([F,.36,A-1.45,F,.36,A+1.45,F,.74,A-1.2,F,.74,A+1.2,F,.36,A-1.45,F,.74,A-1.2,F,.36,A+1.45,F,.74,A+1.2],.75);for(let B of[-.85,.85]){f.box(.18,.2,.32,F,.43,A+B,L.n3,.6);let q=[];for(let k=0;k<6;k++)q.push(F,.74+k*.04,A+B-.12,F,.76+k*.04,A+B+.12);f.seg(q,.5)}}let y=f.build();i.add(y);let _=[];for(let R=0;R<=12;R++)_.push(r+(o-r)*R/12);let b=new ue({color:L.n4,side:qe,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),S=[],g=new ce;for(let R of s){let A=R-_t.DOOR_W/2,D=R+_t.DOOR_W/2,F=new ae;F.add(new te(Qf([A,R,D],_,null),b));let B=new ce,q=[];for(let st=0;st<=12;st++)q.push(Zr(A,_[st],.008));for(let st=12;st>=0;st--)q.push(Zr(D,_[st],.008));B.poly(q,.95,!0);let k=[Ne(R-.2,2.3),Ne(R+.2,2.3),Ne(R+.2,2.95),Ne(R-.2,2.95)];B.poly(k,.8,!0);let z=Ne(R+.4,2,.012),O=Ne(R+.4,2.32,.012);if(B.seg([z[0],2,R+.4,O[0],2.32,R+.4],.8),F.add(B.build()),i.add(F),S.push(F),R>_t.CAR[0]&&R<_t.CAR[1])continue;let $=-.9,ct=1.62,Y=_t.FLOOR,nt=_t.DOOR_Y1+.15,ot=R-1.05,ft=R+1.05;g.box(.06,nt-Y,ft-ot,$,(Y+nt)/2,R,ve(.3),.6);for(let st of[ot,ft])g.box(ct-$,nt-Y,.06,($+ct)/2,(Y+nt)/2,st,ve(.24),.6);g.box(ct-$,.06,ft-ot,($+ct)/2,Y,R,L.navy,.5),g.box(ct-$,.06,ft-ot,($+ct)/2,nt,R,ve(.16),.5),g.box(.04,.05,.9,$+.04,2.95,R,ve(.75),0),g.seg([$+.04,1.3,R-.6,$+.04,2.6,R-.6,$+.04,1.3,R+.6,$+.04,2.6,R+.6],.4)}i.add(g.build());function E(R){let A=Rn(R/.25,0,1)*.07,D=Rn((R-.25)/.75,0,1);for(let F of S)F.position.set(A,0,D*(_t.DOOR_W+.05))}let I=R=>De(256,256,(A,D,F)=>{A.clearRect(0,0,D,F),A.fillStyle=xt(L.white),A.font=`700 200px ${Ce}`,A.textAlign="center",A.textBaseline="middle",A.fillText(String(R),D/2,F/2+10)},{aniso:16});Hi.forEach(([R],A)=>{let D=new ue({map:I(A+6),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),F=Math.max(R+3.8,_t.NOSE+1.5);for(let B of[-1,1]){let k=Ne(F,3.45,.02),z=Ne(F,3.45+.1,.02);if(!k||!z)continue;let O=Math.atan2(k[0]-z[0],.1),$=new te(new me(.5,.5),D);$.position.set(B*k[0],3.45,F),$.rotation.order="YXZ",$.rotation.y=B*Math.PI/2,$.rotation.x=-O,i.add($)}});let w=R=>De(256,256,(A,D,F)=>{A.clearRect(0,0,D,F),A.fillStyle=xt(L.royal),A.beginPath(),A.roundRect(8,8,D-16,F-16,28),A.fill(),A.strokeStyle=xt(L.white),A.lineWidth=8,A.stroke(),A.fillStyle=xt(L.white),A.font=`700 170px ${Ce}`,A.textAlign="center",A.textBaseline="middle",A.fillText(String(R),D/2,F/2+10)},{aniso:16}),T=Hi.map((R,A)=>new ue({map:w(A+6),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));for(let R of Vs()){let A=Hi.findIndex(([z,O])=>R>=z&&R<O);if(A<0)continue;let D=3.62,F=Ne(R,D,.03),B=Ne(R,D+.1,.03);if(!F||!B)continue;let q=Math.atan2(F[0]-B[0],.1),k=new te(new me(.34,.34),T[A]);k.position.set(F[0],D,R),k.rotation.order="YXZ",k.rotation.y=Math.PI/2,k.rotation.x=-q,i.add(k)}let C=H_();return i.add(C.group),{group:i,setDoor:E,inside:C,shell:y}}function H_(){let i=new ae,[t,e]=_t.CAR,n=_t.FLOOR,s=1.52,r=28,o=49.2,a=new ce;a.box(2*s,.1,e-t,0,n-.05,(t+e)/2,L.navy,.5);for(let w=t+.5;w<e;w+=1.04)a.seg([-.32,n+.002,w,.32,n+.002,w],.12);a.seg([-.33,n+.003,t,-.33,n+.003,e,.33,n+.003,t,.33,n+.003,e],.35);let l=1.96,c=3.02,h=.46,f=[];for(let w=0;w<_t.ROWS;w++)f.push(_t.ROW0+w*_t.PITCH-.12);let u=ve(.3),p=ve(.2);for(let w of[-1,1]){a.box(.08,l-n,o-r,w*s,(n+l)/2,(r+o)/2,p,.6),a.box(.08,3.22-c,o-r,w*s,(c+3.22)/2,(r+o)/2,u,.6);let T=r;for(let C of f){let R=C-h;R>T&&a.box(.08,c-l,R-T,w*s,(l+c)/2,(T+R)/2,u,.7),T=C+h,a.box(.2,.04,2*h+.1,w*(s-.08),l-.03,C,L.n4,.6)}a.box(.08,c-l,o-T,w*s,(l+c)/2,(T+o)/2,u,.7);for(let C of f){let R=w*(s-.05),A=C-h,D=C+h;a.box(.1,.05,2*h+.1,R,c-.025,C,L.navy,.95),a.box(.1,.05,2*h+.1,R,l+.025,C,L.navy,.95),a.box(.1,c-l,.05,R,(l+c)/2,A+.025,L.navy,.95),a.box(.1,c-l,.05,R,(l+c)/2,D-.025,L.navy,.95);let F=w*(s+.01);a.seg([F,l+.25,A+.12,F,l+.55,A+.32,F,l+.2,A+.3,F,l+.42,A+.45],.16)}for(let[C,R]of[[t,r],[o,e]])if(w>0){let A=C===o?_t.DOOR_Z:t+1.4,D=A-_t.DOOR_W/2,F=A+_t.DOOR_W/2;a.box(.08,3.22-n,D-C,w*s,(n+3.22)/2,(C+D)/2,p,.6),a.box(.08,3.22-n,R-F,w*s,(n+3.22)/2,(F+R)/2,p,.6),a.box(.08,3.22-_t.DOOR_Y1,F-D,w*s,(_t.DOOR_Y1+3.22)/2,A,p,.6);for(let B of[D,F])a.box(.3,_t.DOOR_Y1-n,.04,w*(s+.12),(n+_t.DOOR_Y1)/2,B,L.n4,.7);a.box(.3,.04,F-D,w*(s+.12),n,A,L.n4,.7),a.box(.3,.04,F-D,w*(s+.12),_t.DOOR_Y1,A,L.n4,.7)}else a.box(.08,3.22-n,R-C,w*s,(n+3.22)/2,(C+R)/2,p,.6);a.box(.42,.04,o-r-.4,w*(s-.22),3.1,(r+o)/2,null,.55)}for(let w of[r,o,t+.05,e-.05])a.box(s-.45,3.6-n,.08,-(s+.45)/2,(n+3.6)/2,w,u,.7),a.box(s-.45,3.6-n,.08,(s+.45)/2,(n+3.6)/2,w,u,.7),a.box(.9,3.6-3.32,.08,0,3.46,w,u,.7);for(let w of[-1,1]){let T=w*.58,C=w*1.4,R=o+.045;a.poly([[T,n+.12,R],[C,n+.12,R],[C,3.36,R],[T,3.36,R]],.5,!0),a.poly([[T+w*.08,n+.22,R],[C-w*.08,n+.22,R],[C-w*.08,2.3,R],[T+w*.08,2.3,R]],.25,!0),a.box(Math.abs(C-T)-.04,.05,.03,(T+C)/2,1.02+n*0,R,L.navy,.6)}a.seg([-.45,n,o+.045,-.45,3.32,o+.045,.45,n,o+.045,.45,3.32,o+.045,-.45,3.32,o+.045,.45,3.32,o+.045],.8);{let w=De(512,256,(C,R,A)=>{C.fillStyle=xt(L.royal),C.fillRect(0,0,R,A),C.strokeStyle=xt(L.white),C.lineWidth=6,C.strokeRect(8,8,R-16,A-16),C.fillStyle=xt(L.white),C.textBaseline="middle",C.font=`700 150px ${Ce}`,C.fillText("7",40,A/2+6),C.font=`600 44px ${Ce}`,C.fillText("Car 7",170,A/2-28),C.font=`500 32px ${Ie}`,C.fillStyle=xt(L.white,.8),C.fillText("SEATS 1\u201317",170,A/2+30)},{aniso:8}),T=new te(new me(.44,.22),new ue({map:w,fog:!1}));T.position.set(.9,2.78,o+.05),i.add(T)}let m=3.09,M=Math.asin(s/m),x=new me(e-t,2*M,1,12),d=x.attributes.position;for(let w=0;w<d.count;w++){let T=d.getX(w)+(t+e)/2,C=Math.PI/2+d.getY(w);d.setXYZ(w,Math.cos(C)*m,3.62-m+Math.sin(C)*m,T)}a.fill(x,ve(.16));for(let w of[-.62,.62])a.box(.1,.03,o-r-.6,w,3.47,(r+o)/2,ve(.75),.9);let v=[-1.16,-.61,.61,1.16],y=new ce;for(let w=0;w<_t.ROWS;w++){let T=_t.ROW0+w*_t.PITCH;for(let C of v){a.box(.48,.14,.52,C,n+.44,T,L.n4,.55);let R=w===_t.SEAT_ROW&&C===-1.16,A=R?y:a,D=new Ue(.46,.78,.13);D.rotateX(.2),D.translate(C,n+.8,T+.3),A.solid(D,ve(.5),.6);let F=new Ue(.38,.22,.05);F.rotateX(.2),F.translate(C,n+1.04,T+.255),A.solid(F,L.white,0);let B=new Ue(.34,.24,.012);B.translate(0,.12,.072),B.rotateX(.2),B.translate(C,n+.8,T+.3),A.solid(B,L.n4,.55);let q=new Ue(.34,.16,.012);q.translate(0,-.2,.072),q.rotateX(.2),q.translate(C,n+.8,T+.3),A.solid(q,null,.35),a.box(.4,.38,.3,C,n+.19,T+.05,L.navy,.35)}for(let C of[-1.42,-.885,-.35,.35,.885,1.42])a.box(.06,.06,.5,C,n+.66,T+.02,L.black,.4)}i.add(a.build(!1));let _=y.build(!1);i.add(_);let b=De(1024,96,()=>{},{aniso:8}),S=new ue({map:b,fog:!1});for(let[w,T]of[[r+.06,0],[o-.06,Math.PI]]){let C=new te(new me(1.5,.15),S);C.position.set(0,3.16,w),C.rotation.y=T,i.add(C)}let g="",E=-1;function I(w){let T=b.userData.ctx,C=1024,R=96;T.fillStyle=xt(L.black),T.fillRect(0,0,C,R),T.font=`600 58px ${Ce}`,T.textBaseline="middle",T.fillStyle=xt(L.white);let A=T.measureText(g).width+160,D=C-w*160%(A+C);T.fillText(g,D,R/2+2),b.needsUpdate=!0}return{group:i,mySeat:_,setLed(w){g=w},update(w){let T=Math.floor(w*30);g&&T!==E&&(E=T,I(w))}}}var G_={work:1200,school:2200,interests:2800,contact:2600},ss={L:1e3,POS:[0]};function mh(i){ss.POS=[0];for(let t=1;t<i.length;t++)ss.POS.push(ss.POS[t-1]+(G_[i[t].id]||ss.L))}var is=i=>-(ss.POS[i]!=null?ss.POS[i]:i*ss.L),k_=-5.54,id=-.82;function V_(i){let t=new Me;return t.setAttribute("position",new le(i,3)),t}function un(i,t,e,{op:n=.3,verts:s=[],vop:r=.7,ringOps:o=null,capTop:a=!0,capBottom:l=!1}={}){let c=[],h=t[0].length;for(let u=0;u<t.length-1;u++){let p=t[u],m=t[u+1];for(let M=0;M<h;M++){let x=(M+1)%h;c.push(...p[M],...p[x],...m[M],...p[x],...m[x],...m[M])}}let f=u=>{let p=[0,0,0];for(let m of u)p[0]+=m[0]/h,p[1]+=m[1]/h,p[2]+=m[2]/h;for(let m=0;m<h;m++)c.push(...p,...u[m],...u[(m+1)%h])};a&&f(t[t.length-1]),l&&f(t[0]),e!=null&&i.fill(V_(c),e),t.forEach((u,p)=>{let m=o?o[p]:n;m>0&&i.poly(u,m,!0)});for(let u of s)i.poly(t.map(p=>p[u]),r)}var Qr=(i,t,e,n,s=40,r=0)=>{let o=[];for(let a=0;a<s;a++){let l=r+a/s*Math.PI*2;o.push([i+Math.cos(l)*e,n,t+Math.sin(l)*e])}return o};function vi(i,t,e,n,s,r={}){let o=r.n||40;un(i,n.map(([a,l])=>Qr(t,e,Math.max(a,.01),l,o)),s,r)}function re(i,t,e,n,s=0){let r=Math.cos(s),o=Math.sin(s);return[[-e/2,-n/2],[e/2,-n/2],[e/2,n/2],[-e/2,n/2]].map(([a,l])=>[i+a*r+l*o,t-a*o+l*r])}function Gi(i,t,e,n,s,r=0){let o=Math.cos(r),a=Math.sin(r),l=e/2,c=n/2;return[[-l+s,-c],[l-s,-c],[l,-c+s],[l,c-s],[l-s,c],[-l+s,c],[-l,c-s],[-l,-c+s]].map(([h,f])=>[i+h*o+f*a,t-h*a+f*o])}function he(i,t,e,n,s,{floor:r=4,floorOp:o=.13,mull:a=0,mullOp:l=.1,op:c=.8,roof:h=!0}={}){if(i.prism(t,e,n,s,c,r,o),h&&r>0&&n-e>12){let f=0,u=0;for(let[d,v]of t)f+=d/t.length,u+=v/t.length;let p=t.map(([d,v])=>[f+(d-f)*.9,n+1.1,u+(v-u)*.9]);i.poly(p,Math.min(.5,c*.5),!0);let m=.34+Mt(f*.37+u*.11)*.14,M=3+Mt(f+u)*3,x=t.map(([d,v])=>[f+(d-f)*m+(d-f)*.08,u+(v-u)*m]);if(i.prism(x,n,n+M,L.n3,c*.8,0),n-e>110){let d=8+Mt(f*.9)*14;i.seg([f,n+M,u,f,n+M+d,u,f-2,n+M+d*.6,u,f+2,n+M+d*.6,u],.6)}}if(a>0)for(let f=0;f<t.length;f++){let[u,p]=t[f],[m,M]=t[(f+1)%t.length],x=Math.hypot(m-u,M-p),d=Math.floor(x/a),v=[];for(let y=1;y<d;y++){let _=y/d,b=u+(m-u)*_,S=p+(M-p)*_;v.push(b,e,S,b,n,S)}v.length&&i.seg(v,l)}}var de=(i,t,e)=>{let n=An.degToRad(e);return[id-t*Math.cos(n),i-t*Math.sin(n)]};function Ml(i,t,e,n,s,r,{rings:o=9,color:a=L.n2,op:l=.28}={}){let h=[];for(let u=0;u<56;u++){let p=u/56*Math.PI*2;h.push(1+.16*Math.sin(p*2+r)+.09*Math.sin(p*3+r*2.3)+.05*Math.sin(p*5+r*4.1))}let f=[];for(let u=0;u<=o;u++){let p=u/o,m=s*p,M=n*Math.pow(1-p,.62)*(u===o?.04:1)+.5,x=Math.sin(r+p*2)*n*.08*p,d=Math.cos(r*1.7+p*2)*n*.08*p;f.push(h.map((v,y)=>{let _=y/56*Math.PI*2;return[t+x+Math.cos(_)*M*v,m,e+d+Math.sin(_)*M*v]}))}un(i,f,a,{op:l,ringOps:f.map((u,p)=>p===0?.45:p===o?0:l)})}function W_(i,t,e,n){return De(1024,384,(s,r,o)=>{s.fillStyle=xt(L.white),s.fillRect(0,0,r,o),s.fillStyle=xt(L.royal),s.fillRect(0,0,r,14),s.fillStyle=xt(L.navy),s.textAlign="center",s.textBaseline="middle";let a=120;for(s.font=`600 ${a}px ${Ce}`;s.measureText(i).width>r-120&&a>60;)a-=4,s.font=`600 ${a}px ${Ce}`;s.fillText(i,r/2,126),s.font=`500 32px ${Ie}`,s.fillStyle=xt(L.navy,.62),s.fillText(t.toUpperCase(),r/2,210),s.fillStyle=xt(L.royal),s.fillRect(0,262,r,122),s.fillStyle=xt(L.white),s.font=`500 40px ${Ce}`,s.textAlign="left",s.fillText(e?"\u2190  "+e:"",34,323),s.textAlign="right",s.font=`600 44px ${Ce}`,s.fillText(n?"Next stop: "+n+"  \u2192":"Last stop",r-34,323)},{aniso:16})}function X_(i,t){return De(2048,256,(e,n,s)=>{e.fillStyle=xt(L.navy),e.fillRect(0,0,n,s),e.strokeStyle=xt(L.white,.6),e.lineWidth=3,e.strokeRect(6,6,n-12,s-12),e.fillStyle=xt(L.royal),e.fillRect(6,s-30,n-12,24),e.fillStyle=xt(L.white),e.font=`600 140px ${Ce}`,e.textBaseline="middle",e.fillText(i,70,s/2-10),e.font=`500 48px ${Ie}`,e.fillStyle=xt(L.white,.7),e.textAlign="right",e.fillText(t.toUpperCase(),n-70,s/2-8)})}function dh(i,t,e,n=!0){return new te(new me(t,e),new ue({map:i,fog:n,transparent:!0}))}function q_(i,t,e,n){let s=function(o,a,l,c,{lift:h=.12,size:f=.03,pin:u=!1}={}){u&&n.push(new G(a,l>60?l*.5:l*.8,c));let p=Math.hypot(a-id,c-e),m=l+Math.max(8,p*h),M=De(1024,96,(_,b,S)=>{_.font=`600 44px ${Ie}`;let g=Math.min(b-40,_.measureText(o).width+64);_.clearRect(0,0,b,S),_.fillStyle=xt(L.bg,.78),_.fillRect((b-g)/2,8,g,S-16),_.strokeStyle=xt(L.white,.85),_.lineWidth=2,_.strokeRect((b-g)/2+1,9,g-2,S-18),_.fillStyle=xt(L.royal),_.fillRect((b-g)/2+16,S/2-7,14,14),_.fillStyle=xt(L.white),_.textBaseline="middle",_.textAlign="left",_.fillText(o,(b-g)/2+44,S/2+2)},{aniso:4}),x=new Ps({map:M,fog:!1,depthWrite:!1,transparent:!0}),d=new _r(x);d.center.set(.5,0);let v=p*f;d.scale.set(v*1024/96,v,1),d.position.set(a,m,c),d.renderOrder=5,i.add(d),t.seg([a,l,c,a,m,c],.55);let y=p*.004;t.poly(Qr(a,c,y,l,12),.8,!0)};return s.pin=(r,o,a)=>n.push(new G(r,o,a)),s}var ki={home(i,t,e,n){let[s,r]=de(e,820,30),o=(y,_)=>{let b=[];for(let S=0;S<3;S++){let g=Math.PI/2+S*2*Math.PI/3,E=[Math.cos(g),Math.sin(g)],I=[-Math.sin(g),Math.cos(g)],w=_/Math.sin(Math.PI/3),T=g+Math.PI/3;b.push([y*E[0]-_*I[0],y*E[1]-_*I[1]],[y*E[0]+_*I[0],y*E[1]+_*I[1]],[w*Math.cos(T),w*Math.sin(T)])}return b},a=[];for(let y=0;y<=14;y++){let _=y/14*334,b=1-_/334,S=9+25*Math.pow(b,1.7),g=4.6+3*b;a.push(o(S,g).map(([E,I])=>[s+E,_,r+I]))}un(i,a,L.n4,{op:.16,verts:[0,1,3,4,6,7],vop:.85,ringOps:a.map((y,_)=>_===0?.7:.16),capTop:!1}),vi(i,s,r,[[9,330],[17,333],[22.5,338],[23,343],[21,349],[16,353],[8,356]],L.n3,{op:.75}),i.poly(Qr(s,r,23.1,340.5,40),.9,!0),vi(i,s,r,[[6.6,356],[6.2,444],[9,446],[9,452],[5,454]],L.n4,{op:.5}),vi(i,s,r,[[3.4,454],[2.6,500],[1.6,530],[.7,553]],L.n3,{op:.4,n:10,verts:[0,5],vop:.7}),n("CN TOWER \xB7 553 M",s,553,r,{lift:.04});let[l,c]=de(e,900,12),h=102,f=[];for(let y=0;y<=10;y++){let _=y/10*Math.PI/2,b=h*Math.cos(_)*(y===10?.02:1),S=32+54*Math.sin(_);f.push(Qr(l,c,b,S,64))}vi(i,l,c,[[h+2,0],[h+2,22],[h,32]],L.n3,{op:.7,n:64,capTop:!1}),un(i,f,L.n2,{op:0,ringOps:f.map((y,_)=>_===0?.8:0)});for(let y of[-.62,-.18,.28]){let _=[];for(let b=0;b<=30;b++){let S=-1+2*b/30,g=Math.sqrt(Math.max(0,1-y*y-S*S*(1-y*y))),E=y*h,I=Math.sqrt(Math.max(0,h*h-E*E)),w=S*I,T=Math.sqrt(Math.max(0,h*h-E*E-w*w));_.push([l+E,32+54*T/h,c+w])}i.poly(_,.6)}for(let y=0;y<24;y++){let _=y/24*Math.PI*2,b=[];for(let S=0;S<=10;S++){let g=S/10*Math.PI/2;b.push([l+Math.cos(_)*h*Math.cos(g),32+54*Math.sin(g),c+Math.sin(_)*h*Math.cos(g)])}i.poly(b,.14)}for(let y=0;y<48;y++){let _=y/48*Math.PI*2;i.seg([l+Math.cos(_)*(h+2.1),0,c+Math.sin(_)*(h+2.1),l+Math.cos(_)*(h+2.1),22,c+Math.sin(_)*(h+2.1)],.25)}n("ROGERS CENTRE",l,86,c,{lift:.05});let u=-95,p=e+70,m=230,M=p-m/2;he(i,re(u-14,M,28,m),0,22,L.n3,{floor:0,mull:0}),i.box(3,2,m,u-.5,23,M,L.n4,.8),he(i,re(u-14,M,22,86),22,34,L.n3,{floor:0});for(let y=0;y<22;y++){let _=M+40-y*3.8095238095238093;i.box(1.3,15,1.3,u+2.2,4.5+7.5,_,L.n4,.7)}i.box(4,1.2,86,u+2,4,M,L.n4,.7),i.box(4.6,2.4,86,u+2.2,20.2,M,L.n4,.8);for(let y of[-1,1])for(let _=0;_<12;_++){let b=M+y*(50+_*5.5);i.seg([u+.02,6,b,u+.02,18,b,u+.02,6,b+2.4,u+.02,18,b+2.4],.3)}n("UNION STATION \xB7 1927",u-14,34,M,{lift:.1});let[x,d]=de(e,300,40);he(i,re(x,d,80,46),0,62,L.n2,{floor:4.3,mull:5}),he(i,re(x,d,40,30),62,104,L.n2,{floor:4.3,mull:4});let v=[];for(let[y,_,b]of[[40,30,104],[26,16,118],[6,4,124]])v.push(re(x,d,y,_).map(([S,g])=>[S,b,g]));un(i,v,L.n4,{op:.8,verts:[0,1,2,3],vop:.8}),n("ROYAL YORK \xB7 124 M",x,124,d,{lift:.08}),_l(i,e,21,22,[520,1400],[46,78],[70,300]),Y_(i,e,n)},waterloo(i,t,e,n){let[s,r]=de(e,420,30);for(let u of[0,9]){let p=[];for(let m=0;m<=80;m++){let M=m/80*Math.PI*2;p.push([s+Math.cos(M)*(330+u),.2,r+Math.sin(M)*(260+u)])}i.poly(p,.5)}let[o,a]=de(e,260,22);he(i,re(o,a,46,46),0,8,L.n3,{floor:0}),he(i,re(o,a,36,36),8,46,L.n4,{floor:3.8,floorOp:.2,mull:2.4,mullOp:.22}),i.box(38,2,38,o,47,a,L.n3,.8),n("DANA PORTER LIBRARY",o,48,a,{lift:.12,pin:!0});let[l,c]=de(e,170,4);he(i,re(l,c,70,34,.12),0,14,L.n3,{floor:4.5,mull:3,mullOp:.14}),he(i,re(l-6,c-26,30,18,.12),0,18,L.n2,{floor:4.5}),n("HAGEY HALL \xB7 AFM",l,14,c,{lift:.14,pin:!0});let[h,f]=de(e,430,35);he(i,re(h,f,150,90,.3),0,16,L.n2,{floor:5,mull:6});for(let u=0;u<8;u++){let p=-60+u*17,m=h+Math.cos(.3)*p,M=f-Math.sin(.3)*p;vi(i,m,M,[[3,16],[3,24],[3.6,25]],L.n4,{op:.6,n:12})}n("DAVIS CENTRE",h,25,f,{lift:.08,pin:!0});{let[u,p]=de(e,260,-13);he(i,re(u,p,80,44),0,11,L.n3,{floor:5.5,mull:4}),i.box(30,11.4,6,u+25,5.7,p,ve(.4),.8),n("STUDENT LIFE CENTRE",u,11,p,{lift:.14,pin:!0})}Kr(i,e,46,[110,520],[-40,-22],61),Kr(i,e,30,[470,700],[-10,70],63)},zc(i,t,e,n){xl(i,e,13,{off:40,len:700,cross:[-330,70,300]});let[s,r]=de(e,120,8);he(i,re(s,r,34,70),0,15,L.n4,{floor:3.8,floorOp:.3,mull:1.6,mullOp:.1}),i.box(36,.8,72,s,15.4,r,L.n3,.8),i.box(4,4.2,10,s+18.5,2.1,r+8,L.royal,.8);for(let o=0;o<9;o++){let a=s+30,l=r-32+o*8;i.seg([a-6,.1,l,a+6,.1,l],.35)}i.poly(re(s+30,r,14,72).map(([o,a])=>[o,.1,a]),.45,!0),n("Z&C CPA",s,16,r,{lift:.16}),n.pin(s+14,12,r-20),n.pin(s+14,7,r+18),n.pin(s+17,3,r+8),n.pin(s+14,10,r);{let[o,a]=de(e,210,-18);he(i,re(o,a,26,110,.05),0,7,L.n3,{floor:0});for(let l=0;l<11;l++)i.box(.4,.8,8,o+13.2,5.4,a-50+l*10,l%3?L.n4:L.royal,.7)}{let[o,a]=de(e,260,30);he(i,Gi(o,a,46,30,6),0,9,L.n2,{floor:4.2,mull:3})}td(i,e,31,30,[300,620],[-30,20]);for(let[o,a,l,c]of[[46,520,30,44],[58,640,26,62],[66,760,30,80]]){let[h,f]=de(e,a,o);he(i,Gi(h,f,l,l*.8,4),0,c,L.n2,{floor:3.1,mull:3.5})}Kr(i,e,60,[60,480],[-40,60],7);{let[o,a]=de(e,900,40);n("RICHMOND HILL",o,30,a,{lift:.05})}},ridc(i,t,e,n){xl(i,e,17,{off:40,len:760});let[s,r]=de(e,160,10);he(i,re(s,r,46,80),0,9,L.n4,{floor:4.5,floorOp:.3,mull:2,mullOp:.18}),he(i,re(s-4,r,32,64),9,52,L.n3,{floor:3.6,floorOp:.16,mull:2.4,mullOp:.12}),i.box(34,1.2,66,s-4,52.6,r,L.n4,.8),n.pin(s+12,46,r-18),n.pin(s+12,30,r+14),n.pin(s+23,6,r+22),n.pin(s+12,18,r-6);{let[o,a]=de(e,240,-20);he(i,re(o,a,18,40),0,14,L.n2,{floor:0}),un(i,[re(o,a,18,40).map(([c,h])=>[c,14,h]),re(o,a,2,40).map(([c,h])=>[c,22,h])],L.n3,{op:.6,verts:[0,1,2,3],vop:.7});let l=a+24;he(i,re(o,l,9,9),0,26,L.n2,{floor:0}),un(i,[re(o,l,9,9).map(([c,h])=>[c,26,h]),re(o,l,.4,.4).map(([c,h])=>[c,52,h])],L.n4,{op:.7,verts:[0,1,2,3],vop:.8})}{let[o,a]=de(e,330,24);i.poly(re(o,a,140,110,.4).map(([l,c])=>[l,.1,c]),.4,!0),i.seg([o-60,.12,a-40,o+60,.12,a+40,o-50,.12,a+45,o+55,.12,a-35],.3)}Kr(i,e,40,[270,400],[12,36],23);for(let o=0;o<9;o++){let[a,l]=de(e,420+Mt(o*2.7)*380,-30+o*9+Mt(o)*4),c=70+Mt(o*4.1)*90,h=18+Mt(o*1.3)*8,f=o%3===0?Gi(a,l,h,h,4):o%3===1?re(a,l,h,h*.7,.3):null;f?he(i,f,0,c,o%2?L.n3:L.n2,{floor:3,floorOp:.1,mull:2.8,op:.65}):vi(i,a,l,[[h*.55,0],[h*.55,c],[h*.4,c+6]],L.n3,{op:.6,n:24,ringOps:[.6,.6,.6]})}{let[o,a]=de(e,900,30);n("TORONTO",o,0,a,{lift:.3})}},brookfield(i,t,e,n){xl(i,e,29,{off:40,len:760,cross:[-200,60,280]});let[s,r]=de(e,760,18),[o,a]=de(e,700,32),l=(y,_,b,S,g,E)=>{he(i,Gi(y,_,b,S,4),0,g,L.n4,{floor:g/(E?53:49),floorOp:.13,mull:3,mullOp:.12}),he(i,Gi(y,_,b-6,S-6,3),g,g+6,L.n3,{floor:0}),he(i,Gi(y,_,b-14,S-14,2),g+6,g+12,L.n3,{floor:0})};l(s,r,46,40,249,!0),l(o,a,40,36,195,!1),n("TD CANADA TRUST TOWER \xB7 261 M",s,261,r,{lift:.04,pin:!0}),n("BAY WELLINGTON TOWER \xB7 207 M",o,207,a,{lift:.05,pin:!0});let c=(s+o)/2,h=(r+a)/2,f=o-s,u=a-r,p=Math.hypot(f,u),m=f/p,M=u/p,x=-M,d=m,v=[];for(let y=0;y<=26;y++){let _=-p/2+20+y*((p-40)/26),b=[];for(let S=0;S<=14;S++){let g=-1+2*S/14,E=27*(1-g*g*.55)-0,I=c+m*_+x*g*7,w=h+M*_+d*g*7;b.push([I,S===0||S===14?0:E,w])}v.push(b),i.poly(b,.7)}un(i,v.map(y=>y.slice(1,14)),ve(.32),{op:0,capTop:!1}),n("ALLEN LAMBERT GALLERIA",c,27,h,{lift:.09,pin:!0});for(let[y,_,b,S]of[[2,360,36,223],[-12,420,34,179],[54,700,40,239]]){let[g,E]=de(e,_,y);he(i,re(g,E,b,b*.6),0,S,L.black,{floor:S/56,floorOp:.1,mull:3,mullOp:.08,op:.65})}{let[y,_]=de(e,360,2);n("TD CENTRE",y,223,_,{lift:.05,pin:!0})}_l(i,e,51,12,[900,1500],[60,85],[60,200])},hk(i,t,e,n){let[s,r]=de(e,900,30);i.box(2330,.4,2600,-1235,.2,r,ve(.28),0);let o=[];for(let c=0;c<90;c++){let h=-60-Mt(c*3.1)*1500,f=r-1300+Mt(c*7.3)*2600,u=8+Mt(c)*30;o.push(h,.5,f-u/2,h,.5,f+u/2)}i.seg(o,.3),i.seg([-70,.5,r-1300,-70,.5,r+1300],.6);{let[c,h]=de(e,420,12);n("TOLO HARBOUR",c,0,h,{lift:.06})}let[a,l]=de(e,1900,24);Ml(i,a,l,620,702,2.1,{rings:14,color:L.n3,op:.45}),Ml(i,a+200,l+700,480,678,5.3,{rings:13,color:L.n3,op:.45}),n("MA ON SHAN \xB7 702 M",a,702,l,{lift:.03});for(let c=0;c<16;c++){let[h,f]=de(e,520+Mt(c*4.3)*200,-4+c*2.6);he(i,re(h,f,20,20),0,110+Mt(c)*60,L.n3,{floor:3,floorOp:.08,mull:4})}Ml(i,560,e-120,380,180,.7,{rings:9});for(let c=0;c<12;c++){let h=120+Mt(c*2.2)*160,f=-1.6+Mt(c*5.1)*1.5,u=560+Math.cos(f)*h*.85,p=e-120+Math.sin(f)*h*.85,m=180*Math.pow(Math.max(0,1-h*.85/390),1.2);he(i,re(u,p,30,18,f),m-2,m+18+Mt(c)*20,L.n4,{floor:3.6,mull:3})}n("CUHK",560,180,e-120,{lift:.1})},gta(i,t,e,n){xl(i,e,11,{off:40,len:760,cross:[-260,70,300]});for(let o=0;o<14;o++){let[a,l]=de(e,560+Mt(o*3.3)*160,6+o*2.4),c=90+Mt(o*5.1)*70,h=22+Mt(o)*10;he(i,o%3?re(a,l,h,h*.8,Mt(o*2)*.6):Gi(a,l,h,h,4),0,c,o%2?L.n3:L.n4,{floor:3,floorOp:.1,mull:3.2,mullOp:.08,op:.7})}{let[o,a]=de(e,600,22);n("NORTH YORK CENTRE",o,160,a,{lift:.05,pin:!0})}_l(i,e,41,12,[1200,1700],[-9,4],[30,110]);{let[o,a]=de(e,1400,-3);n("MARKHAM",o,80,a,{lift:.04,pin:!0})}let[s,r]=de(e,190,-14);for(let o=0;o<12;o++){let a=r-60+o*10.4,l=7+o%3*3;he(i,re(s,a,14,9.6),0,l,o%2?L.n3:L.n2,{floor:3.4,floorOp:.2,mull:2.4,mullOp:.2}),i.box(.4,.5,9,s+7.2,3.6,a,L.royal,.7)}n("NEWMARKET \xB7 MAIN ST",s,13,r,{lift:.12,pin:!0}),td(i,e,7,34,[90,420],[14,46]),Kr(i,e,70,[70,460],[-20,60],19);{let[o,a]=de(e,320,34);n("AURORA",o,10,a,{lift:.1,pin:!0})}},contact(i,t,e,n,s){let[r,o]=de(e,130,13),a=dh(De(2048,512,(l,c,h)=>{l.clearRect(0,0,c,h),l.fillStyle=xt(L.white),l.font=`600 300px ${Ce}`,l.textBaseline="middle",l.textAlign="center",l.fillText("Let's chat.",c/2,h/2)}),60,15);a.position.set(r,24,o),a.scale.setScalar(.62),a.rotation.y=Math.PI/2-.24,s.add(a),i.box(46,.8,2.4,r-1.5,18,o,L.n4,.8,Math.PI/2-.24);for(let l of[-19,-7,7,19]){let c=r-1.5,h=o+l;i.seg([c,0,h,c,18,h],.6)}i.box(3.4,1.4,1.2,0,1,e-120,L.royal,.9),_l(i,e,71,16,[400,1100],[0,70],[40,160])}};ki.work=ki.brookfield;ki.school=ki.waterloo;ki.interests=ki.ridc;function sd(i,t,e,n=0,s=L.n4){let r=Math.cos(n),o=Math.sin(n),a=(f,u)=>[t+f*r+u*o,e-f*o+u*r];i.box(1.8,.7,4.4,t,.65,e,s,.7,n);let l=[[-.78,-1.1],[.78,-1.1],[.78,.9],[-.78,.9]].map(([f,u])=>a(f,u)),c=[[-.66,-.6],[.66,-.6],[.66,.55],[-.66,.55]].map(([f,u])=>a(f,u));un(i,[l.map(([f,u])=>[f,1,u]),c.map(([f,u])=>[f,1.48,u])],L.n3,{op:.6,verts:[0,1,2,3],vop:.6});let h=[];for(let[f,u]of[[-.92,-1.4],[.92,-1.4],[-.92,1.4],[.92,1.4]]){let[p,m]=a(f,u);h.push(p,.05,m,p,.6,m)}i.seg(h,.5)}function xl(i,t,e,{off:n=40,len:s=700,cross:r=[-180,40,260],lanes:o=2}={}){let a=-n,l=o*3.5,c=t-s/2,h=t+s/2,f=[];for(let m of[0,2*l])f.push(a-m,.06,c,a-m,.06,h);for(let m of[-3,2*l+3])f.push(a-m,.06,c,a-m,.06,h);i.seg(f,.45);let u=[];for(let m=c;m<h;m+=9)for(let M=1;M<2*o;M++)M!==o&&u.push(a-M*3.5,.06,m,a-M*3.5,.06,m+4);i.seg(u,.22),i.seg([a-l+.12,.06,c,a-l+.12,.06,h,a-l-.12,.06,c,a-l-.12,.06,h],.55);for(let m of r){let M=t+m;i.seg([a+3,.06,M-l,-1600,.06,M-l,a+3,.06,M+l,-1600,.06,M+l],.4);let x=[];for(let v=a-2*l-12;v>-1600;v-=10)x.push(v,.06,M,v-5,.06,M);i.seg(x,.2);let d=[];for(let v=-l+.6;v<l;v+=1.1)d.push(a-2*l-1,.06,M+v,a-2*l-5,.06,M+v);i.seg(d,.4)}let p=[];for(let m=c+6;m<h;m+=32)for(let[M,x]of[[a+1.5,-1],[a-2*l-1.5,1]])p.push(M,0,m,M,8,m,M,8,m,M+x*2.2,8.3,m);i.seg(p,.55);for(let m=0;m<Math.round(s/28);m++){let M=Math.floor(Mt(e+m*3.7)*2*o),x=c+Mt(e+m*5.3)*s;if(r.some(v=>Math.abs(x-t-v)<l+3))continue;let d=a-(M+.5)*3.5;sd(i,d,x,0,Mt(e+m)>.5?L.n4:L.n2)}}function td(i,t,e,n,[s,r],[o,a]){for(let l=0;l<n;l++){let[c,h]=de(t,s+Mt(e+l*3.1)*(r-s),o+Mt(e+l*4.7)*(a-o)),f=9+Mt(e+l)*5,u=5+Mt(e+l*2.3)*3,p=Math.round(Mt(e+l*6.1))*Math.PI/2,m=re(c,h,f,f*.75,p);he(i,m,0,u,L.n3,{floor:0,op:.55}),un(i,[m.map(([M,x])=>[M,u,x]),m.map(([M,x])=>[c+(M-c)*.15,u+f*.3,h+(x-h)*.15])],L.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}function _l(i,t,e,n,[s,r],[o,a],[l,c]){for(let h=0;h<n;h++){let f=s+Mt(e+h*3.1)*(r-s),u=o+Mt(e+h*5.7)*(a-o),p=l+Math.pow(Mt(e+h*7.3),1.6)*(c-l),[m,M]=de(t,f,u),x=24+Mt(e+h)*22,d=Math.floor(Mt(e+h*9.1)*6),v=Mt(e+h*2)*.5,y=[L.n3,L.n2,L.n4][h%3],_={floor:4,floorOp:.09,mull:4,mullOp:.07,op:.6};if(d===0)he(i,Gi(m,M,x,x*.8,5,v),0,p,y,_);else if(d===1)he(i,re(m,M,x*1.3,x,v),0,p*.45,y,_),he(i,re(m,M,x,x*.75,v),p*.45,p*.8,y,_),he(i,re(m,M,x*.6,x*.5,v),p*.8,p,y,_);else if(d===2){vi(i,m,M,[[x*.5,0],[x*.5,p],[x*.36,p+5]],y,{op:.55,n:28,ringOps:[.6,.6,.6]});let b=[];for(let S=4;S<p;S+=4)b.push(Qr(m,M,x*.5+.05,S,28));b.forEach(S=>i.poly(S,.08,!0))}else if(d===3)he(i,re(m,M,x*1.8,x*1.4,v),0,14,L.n4,{..._,floor:4.6,floorOp:.2}),he(i,re(m,M,x,x*.45,v),14,p,y,_);else if(d===4){let b=re(m,M,x,x*.7,v);he(i,b,0,p,y,{..._,roof:!1}),un(i,[b.map(([S,g])=>[S,p,g]),b.map(([S,g],E)=>[S,p+(E<2?18:2),g])],L.n4,{op:.6,verts:[0,1,2,3],vop:.7})}else{he(i,re(m,M,x*1.6,x*.8,v),0,10,L.n4,_);for(let b of[-1,1]){let[S,g]=[m+b*x*.45*Math.cos(v),M-b*x*.45*Math.sin(v)];he(i,re(S,g,x*.5,x*.5,v),10,p*(b>0?1:.86),y,_)}}}}function Y_(i,t,e){{let[n,s]=de(t,640,48);he(i,re(n,s,46,46,.2),0,260,L.n2,{floor:4.4,mull:3,op:.7});let r=[];for(let o=0;o<4;o++)r.push(re(n,s,46-o*9,46-o*9,.2).map(([a,l])=>[a,260+o*8,l]));un(i,r,L.n3,{op:.6,verts:[0,1,2,3],vop:.7}),e("SCOTIA PLAZA \xB7 275 M",n,275,s,{lift:.04})}{let[n,s]=de(t,760,56);he(i,re(n,s,50,50,.2),0,298,L.n4,{floor:4,floorOp:.12,mull:2.4,op:.7}),e("FIRST CANADIAN PLACE \xB7 298 M",n,298,s,{lift:.04})}{let[n,s]=de(t,380,36),r=(o,a,l,c)=>[0,1,2].map(h=>[o+Math.cos(c+h*2.094)*l,a+Math.sin(c+h*2.094)*l]);he(i,r(n,s,34,.3),0,180,L.royal,{floor:4.5,floorOp:.2,mull:3,op:.55}),he(i,r(n+40,s+30,26,2.4),0,112,L.royal,{floor:4.5,floorOp:.2,mull:3,op:.55}),e("ROYAL BANK PLAZA",n,180,s,{lift:.06})}{let[n,s]=de(t,520,-6);for(let[r,o]of[[0,240],[80,200]]){let a=re(n,s+r,40,30,.1);he(i,a,0,o,L.n3,{floor:4,mull:2.6,op:.65,roof:!1}),un(i,[a.map(([l,c])=>[l,o,c]),a.map(([l,c],h)=>[l,o+(h===0||h===3?14:0),c])],L.n4,{op:.7,verts:[0,1,2,3],vop:.7})}e("CIBC SQUARE",n,254,s,{lift:.05})}}function Z_(i,t,e,n){let s=[],r=[];for(let o of[-1,1])for(let a=t;a>e;){let l=140+Mt(n+a*.01)*160,c=o*(30+Mt(n+a)*30);for(let h=0;h<6;h++){let f=110+Mt(n+a*.3+h)*180,u=c,p=c+o*f,m=a,M=a-l,x=Mt(n+h*7+a)>.5;if(r.push(u,.06,m,p,.06,m,p,.06,m,p,.06,M,p,.06,M,u,.06,M,u,.06,M,u,.06,m),x)for(let d=m-6;d>M;d-=9)s.push(u,.05,d,p,.05,d);else for(let d=9;d<f;d+=9)s.push(u+o*d,.05,m,u+o*d,.05,M);if(Mt(n+h*3.3+a*.7)>.8){let d=(u+p)/2,v=(m+M)/2,y=re(d,v,14,24);he(i,y,0,7,L.n3,{floor:0,op:.6}),un(i,[y.map(([_,b])=>[_,7,b]),re(d,v,.6,24).map(([_,b])=>[_,12,b])],L.n2,{op:.5,verts:[0,1,2,3],vop:.6}),vi(i,d+13,v,[[3.2,0],[3.2,16],[2.6,18.4],[.3,19.6]],L.n4,{op:.5,n:16,ringOps:[.6,.4,.5,0]})}if(c=p+o*8,Math.abs(c)>1100)break}a-=l+8}i.seg(s,.1),i.seg(r,.26)}function ed(i,t,e,n,s){let r=(u,p)=>{let m=1.69*p,M=1.85*(.4+.6*p),x=1+M,d=[];for(let v=0;v<14;v++){let y=v/14*Math.PI*2,_=Math.cos(y),b=Math.sin(y);d.push([t+m*Math.sign(_)*Math.pow(Math.abs(_),.5),Math.max(1.05,x+M*Math.sign(b)*Math.pow(Math.abs(b),.5)),u])}return d},o=[],a=[];for(let u=0;u<=8;u++){let p=u/8;o.push(e+s*15*p),a.push(.08+.92*Math.sin(p*Math.PI/2))}o.push(e+s*(n-15)),a.push(1);for(let u=1;u<=8;u++){let p=1-u/8;o.push(e+s*(n-15*p)),a.push(.08+.92*Math.sin(p*Math.PI/2))}let c=o.map((u,p)=>r(u,a[p]));un(i,c,L.n4,{op:0,ringOps:c.map((u,p)=>p===0||p===c.length-1?.6:p%4===0?.25:0),verts:[0,3,7,11],vop:.6});let h=e+s*15,f=e+s*(n-15);for(let u of[-1,1]){i.seg([t+u*1.7,2.75,h,t+u*1.7,2.75,f,t+u*1.7,2.25,h,t+u*1.7,2.25,f],.5),i.box(.04,.16,Math.abs(f-h),t+u*1.71,1.75,(h+f)/2,L.royal,0);for(let p=0;p<n-2*15;p+=26){let m=h+s*p;i.seg([t+u*1.71,1.2,m,t+u*1.71,3.3,m],.45)}}}function Kr(i,t,e,[n,s],[r,o],a){for(let l=0;l<e;l++){let[c,h]=de(t,n+Mt(a+l*1.7)*(s-n),r+Mt(a+l*4.9)*(o-r)),f=7+Mt(a+l)*6,u=2.6+Mt(a+l*3)*1.6;vi(i,c,h,[[.2,0],[.2,f*.35],[u,f*.45],[u*.9,f*.75],[.2,f]],L.n3,{op:.22,n:10,ringOps:[0,0,.5,.25,0]})}}function nd(i,t,e,n,s,r=null){let o=t*(1.85+s/2),a=t*1.85,l=t*(1.85+s);if(!r)i.box(s,1.15,n,o,.575,e,L.n3,.75);else{let u=new _n([[a,e-n/2],[l,e-n/2],[l,e+n/2],[a,e+n/2]].map(([m,M])=>new vt(m,-M)));u.holes.push(new Li([[r.x0,r.z0],[r.x0,r.z1],[r.x1,r.z1],[r.x1,r.z0]].map(([m,M])=>new vt(m,-M))));let p=new pi(u,{depth:1.15,bevelEnabled:!1});p.rotateX(-Math.PI/2),i.solid(p,L.n3,.75,30)}let c=[];for(let u=e-n/2;u<=e+n/2;u+=2.4)r&&u>r.z0-.01&&u<r.z1+.01?c.push(a,1.152,u,Math.min(a,l)===a?r.x0:r.x1,1.152,u,r.x1,1.152,u,l,1.152,u):c.push(a,1.152,u,l,1.152,u);i.seg(c,.12),i.box(.32,.02,n,t*2.35,1.16,e,L.royal,0),i.seg([t*2.19,1.172,e-n/2,t*2.19,1.172,e+n/2,t*2.51,1.172,e-n/2,t*2.51,1.172,e+n/2],.7);let h=5.6,f=5.4;i.box(f,.3,n-10,t*(1.6+f/2),h,e,L.n4,.8),i.box(.12,.55,n-10,t*1.58,h-.05,e,L.n3,.8);for(let u=e-n/2+10;u<=e+n/2-10;u+=16)i.box(.24,h-1.15,.24,t*(1.6+f*.62),(h+1.15)/2,u,L.n4,.7);i.seg([t*2.6,h-.16,e-n/2+7,t*2.6,h-.16,e+n/2-7],.9)}var rd=[[-26,6],[-23.2,7],[0,7],[2.8,8],[26,8],[28.8,9]],yl=null;function $_(){return yl||(yl=De(1024,512,(i,t,e)=>{i.clearRect(0,0,t,e),[6,7,8,9].forEach((o,a)=>{let l=a*256;i.fillStyle=xt(L.royal),i.beginPath(),i.roundRect(l+24,24,208,208,28),i.fill(),i.strokeStyle=xt(L.white,.9),i.lineWidth=6,i.beginPath(),i.roundRect(l+40,40,176,176,18),i.stroke(),i.fillStyle=xt(L.white),i.font=`600 120px ${Ce}`,i.textAlign="center",i.textBaseline="middle",i.fillText(String(o),l+128,122),i.font=`500 26px ${Ie}`,i.fillText("CAR",l+128,196)}),i.fillStyle=xt(L.white),i.beginPath(),i.arc(128,384,118,0,Math.PI*2),i.fill(),i.strokeStyle=xt(L.black),i.lineWidth=8,i.beginPath(),i.arc(128,384,110,0,Math.PI*2),i.stroke();for(let o=0;o<60;o++){let a=o/60*Math.PI*2,l=o%5?98:84;i.lineWidth=o%5?3:8,i.beginPath(),i.moveTo(128+Math.sin(a)*l,384-Math.cos(a)*l),i.lineTo(128+Math.sin(a)*104,384-Math.cos(a)*104),i.stroke()}let n=(o,a,l,c)=>{i.strokeStyle=c,i.lineWidth=l,i.lineCap="round",i.beginPath(),i.moveTo(128-Math.sin(o)*14,384+Math.cos(o)*14),i.lineTo(128+Math.sin(o)*a,384-Math.cos(o)*a),i.stroke()};n((10+9/60)/12*Math.PI*2,58,10,xt(L.black)),n(9/60*Math.PI*2,88,7,xt(L.black)),n(32/60*Math.PI*2,92,3,xt(L.royal));let s=256,r=256;i.fillStyle=xt(L.black),i.fillRect(s,r,768,256),i.strokeStyle=xt(L.white,.6),i.lineWidth=4,i.strokeRect(s+8,r+8,752,240),i.fillStyle=xt(L.royal),i.fillRect(s+8,r+8,752,58),i.fillStyle=xt(L.white),i.textBaseline="middle",i.textAlign="left",i.font=`600 34px ${Ce}`,i.fillText("Bullet Train",s+30,r+38),i.textAlign="right",i.font=`500 26px ${Ie}`,i.fillText("TRACK 7",s+740,r+38),i.textAlign="left",i.font=`500 30px ${Ie}`,i.fillStyle=xt(L.white,.75),i.fillText("CARS",s+30,r+116),i.fillStyle=xt(L.white),i.font=`600 64px ${Ce}`,i.fillText("6  \xB7  7  \xB7  8  \xB7  9",s+150,r+118),i.font=`500 26px ${Ie}`,i.fillStyle=xt(L.white,.75),i.fillText("ALL SEATS RESERVED  \xB7  STAND BEHIND THE GATES",s+30,r+196)}),yl)}function J_(i){let t=[],e=[];for(let[s,r,o,a,l,c,h,f,u,p]of i){let m;p==="up"?m=[[s+a/2,r,o+l/2],[s+a/2,r,o-l/2],[s-a/2,r,o-l/2],[s-a/2,r,o+l/2]]:p==="+x"?m=[[s,r-l/2,o+a/2],[s,r-l/2,o-a/2],[s,r+l/2,o-a/2],[s,r+l/2,o+a/2]]:m=[[s,r-l/2,o-a/2],[s,r-l/2,o+a/2],[s,r+l/2,o+a/2],[s,r+l/2,o-a/2]];let M=[[c,h],[f,h],[f,u],[c,u]];for(let x of[0,1,2,0,2,3])t.push(...m[x]),e.push(...M[x])}let n=new Me;return n.setAttribute("position",new le(t,3)),n.setAttribute("uv",new le(e,2)),n.computeBoundingSphere(),new te(n,new ue({map:$_(),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function ph(i,t,e,n){let s=t-n*.1;i.box(.5,.06,2.4,s,1.6,e,L.n4,.75),i.box(.06,.45,2.4,s-n*.25,1.9,e,L.n4,.7);for(let r of[-1,1])i.box(.42,.45,.06,s,1.37,e+r*1,L.n3,.7)}function vl(i,t,e,n){i.box(.75,1.85,1,t,1.15+.925,e,L.n3,.8);let s=t+n*.376;i.seg([s,1.5,e-.42,s,2.85,e-.42,s,2.85,e-.42,s,2.85,e+.2,s,2.85,e+.2,s,1.5,e+.2,s,1.5,e+.2,s,1.5,e-.42],.8);let r=[];for(let o=1.75;o<2.8;o+=.27)r.push(s,o,e-.42,s,o,e+.2);i.seg(r,.35),i.box(.02,.18,.18,s,2.2,e+.32,L.royal,.6),i.box(.02,.12,.5,s,1.3,e-.1,L.black,.6)}function fh(i,t,e,n){let s=t*2.05,r=1.15,o=1.15+1.25,a=e-56,l=e+58,c=.82,h=rd.map(([v])=>e+v),f=[],u=a;for(let v of h)f.push([u,v-c-.32]),u=v+c+.32;f.push([u,l]);for(let[v,y]of f){if(y-v<.2)continue;i.box(.08,.14,y-v,s,r+.07,(v+y)/2,L.n4,.6),i.box(.12,.05,y-v,s,o,(v+y)/2,L.royal,.85);let _=[];for(let b=v;b<=y+.01;b+=1.6)_.push(s,r+.14,b,s,o,b);i.seg(_,.55),i.seg([s,r+.7,v,s,r+.7,y],.14)}for(let v of h)for(let y of[-1,1]){let _=v+y*(c+.16);i.box(.3,1.3,.32,s+t*.05,r+.65,_,L.n4,.85),i.box(.02,.06,.12,s-t*.1,o-.12,_,L.white,0)}let p=()=>new ce,m=p(),M=p();for(let v of h)for(let[y,_]of[[m,-1],[M,1]]){let b=v+_*c,S=v;y.seg([s,r+.15,b,s,o-.08,b,s,o-.08,b,s,o-.08,S,s,o-.08,S,s,r+.15,S,s,r+.15,S,s,r+.15,b],.75),y.seg([s,r+.6,b+_*-.1,s,r+1,b+_*-.35],.3)}if(!n){for(let v of[m,M])for(let[y,_]of v.lines)_.forEach(b=>i.seg(Array.from(b),y));return null}let x=m.build(),d=M.build();return{groups:[x,d],set(v){let y=c*v;x.position.z=-y,d.position.z=y}}}function K_(i,t,e,n,s){fh(i,-1,n,!1);let r=e===0?fh(i,1,n,!0):(fh(i,1,n,!1),null);for(let[a,l]of rd){let c=(l-6)*.25,h=[c,.5,c+.25,1];t.push([2.95,1.162,n+a,.9,.9,...h,"up"]),t.push([-2.95,1.162,n+a,.9,.9,...h,"up"])}for(let a of[-1,1]){for(let c of[n+18,n-21])t.push([a*4.31,4.65,c,2.4,.8,.25,0,1,.5,a<0?"+x":"-x"]),i.box(.08,.86,2.48,a*4.36,4.65,c,L.black,.8),i.seg([a*4.36,5.08,c-.9,a*4.36,5.6,c-.9,a*4.36,5.08,c+.9,a*4.36,5.6,c+.9],.6);let l=n-7.5;t.push([a*4.31,4.5,l,.62,.62,0,0,.25,.5,a<0?"+x":"-x"]),i.seg([a*4.36,4.81,l,a*4.36,5.6,l],.6)}let o=-1;for(let a of[6.5,-11,26,-32])ph(i,o*6.7,s+a,1);if(vl(i,o*8.5,s+15,1),vl(i,o*8.5,s+16.1,1),e===0){for(let h of[22,38,-14,-30])ph(i,9.6,h,-1);vl(i,11.3,-8,-1),vl(i,11.3,-9.1,-1);let a=s+44,l=-6.6;i.box(3.6,2.7,9,l,1.15+1.35,a,L.n2,.8);let c=[];for(let h=a-4.5;h<=a+4.5;h+=1.5)c.push(l+1.81,1.2,h,l+1.81,3.8,h);i.seg(c,.55),i.box(3.8,.12,9.2,l,3.9,a,L.n4,.8)}else{let a=s+38,l=-5.4;i.box(2.8,2.6,8,l,1.15+1.3,a,L.n2,.8);let c=[];for(let h=a-4;h<=a+4;h+=1.6)c.push(l+1.41,1.2,h,l+1.41,3.75,h);i.seg(c,.55),i.box(3,.12,8.2,l,3.8,a,L.n4,.8)}return r}function od(i){let t=new kn;t.background=new jt(L.bg),t.fog=new fi(L.bg,320,3400),mh(i);let e=i.length,n=is(e-1)-1600,s=1200,r=i.map((T,C)=>is(C)),o=(T,C)=>r.some(R=>Math.abs(T-R)<C),a=De(8,512,(T,C,R)=>{let A=T.createLinearGradient(0,0,0,R);A.addColorStop(0,xt(L.bg)),A.addColorStop(.34,xt(L.bg)),A.addColorStop(.47,xt(L.n3)),A.addColorStop(.5,xt(L.n4)),A.addColorStop(.52,xt(L.bg)),A.addColorStop(1,xt(L.bg)),T.fillStyle=A,T.fillRect(0,0,C,R)}),l=new te(new Nn(5e3,32,32),new ue({map:a,side:Ve,fog:!1,depthWrite:!1}));l.renderOrder=-10,t.add(l);let c=new ae,h=new te(new me(9e3,9e3),new ue({color:L.navy,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}));h.rotation.x=-Math.PI/2,h.position.y=-.03,c.add(h);let f=Yf(),u=new _n([[-4500,-4500],[4500,-4500],[4500,4500],[-4500,4500]].map(([T,C])=>new vt(T,C)));u.holes.push(new Li([[f.x0,-f.z0],[f.x0,-f.z1],[f.x1,-f.z1],[f.x1,-f.z0]].map(([T,C])=>new vt(T,C))));let p=new te(new Di(u),h.material);p.rotation.x=-Math.PI/2,p.position.y=-.03,p.visible=!1,c.add(p);let m=!1;{let T=new ce,C=4e3,R=[],A=[];for(let D=-C;D<=C;D+=25)(D%100===0?A:R).push(D,0,-C,D,0,C,-C,0,D,C,0,D);T.seg(R,.07),T.seg(A,.16),c.add(T.build())}t.add(c);let M=new ce,x=s-n,d=(s+n)/2;M.box(3.6,.3,x,0,.15,d,L.n2,0),M.seg([-1.8,.3,s,-1.8,.3,n,1.8,.3,s,1.8,.3,n],.4),M.seg([-.72,.42,s,-.72,.42,n,.72,.42,s,.72,.42,n],.9);let v=[];for(let T=s;T>n;T-=.65)v.push(-1.25,.31,T,1.25,.31,T);M.seg(v,.22);let y=[],_=[];for(let T=s;T>n;T-=50)if(!o(T,125)){y.push(-3.6,0,T,-3.6,7.4,T,-3.6,6.5,T,.6,6.5,T,-3.6,7,T,.2,6.5,T);for(let C=0;C<50;C+=10)y.push(0,5.45,T-C,0,6.5-Math.sin(C/50*Math.PI)*.4,T-C)}M.seg(y,.55),M.seg([0,5.45,s,0,5.45,n],.5);for(let T=s;T>n;T-=4)o(T,125)||_.push(-6.2,0,T,-6.2,1.3,T,6.2,0,T,6.2,1.3,T);M.seg(_,.25);for(let T of[-6.2,6.2])for(let C of[.6,1.3])M.seg([T,C,s,T,C,n],.22);for(let T=0;T<70;T++){let C=260+Mt(T*3.3)*420,R=Mt(T*2.3)>.4?-1:1,A=s-Mt(T*5.1)*x,D=R*(C*1.4+80+Mt(T*7.7)*1500);o(A,900)&&Math.abs(D)<1500||Ml(M,D,A,C,70+Mt(T*9.1)*260,T*1.37,{rings:8+Math.floor(Mt(T)*5)})}for(let T=0;T<46;T++){let C=Mt(T*3.3)>.45?-1:1,R=s-Mt(T*7.9)*x,A=C*(70+Mt(T*5.1)*380);if(o(R,520)||Mt(T*1.9)>.55)continue;let D=4+Math.floor(Mt(T*2.2)*9);for(let F=0;F<D;F++){let B=A+(Mt(T*9+F)-.5)*90,q=R+(Mt(T*11+F*3)-.5)*140;if(Math.abs(B)<14)continue;let k=9+Mt(F*4.7+T)*7,z=5+Mt(F*3.1+T)*5,O=Mt(F+T)*3,$=re(B,q,k,k*.75,O);he(M,$,0,z,L.n3,{floor:0,op:.55}),un(M,[$.map(([ct,Y])=>[ct,z,Y]),$.map(([ct,Y])=>[B+(ct-B)*.15,z+k*.3,q+(Y-q)*.15])],L.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}for(let T=1;T<e;T++){let C=is(T-1),R=is(T);C-R>2400&&Z_(M,C-600,R+600,T*13.7)}M.seg([-140,.05,s,-140,.05,n,-156,.05,s,-156,.05,n],.35);{let T=[];for(let C=s;C>n;C-=24)T.push(-148,.05,C,-148,.05,C-10);M.seg(T,.2)}for(let T=0;T<160;T++){let C=s-Mt(T*2.9+.3)*x;o(C,160)||sd(M,Mt(T*1.3)>.5?-144:-152,C,0,Mt(T*7.1)>.5?L.n4:L.n3)}t.add(M.build());let b=[],S=null;i.forEach((T,C)=>{let R=is(C),A=new ae,D=new ce,F=C>0?i[C-1].name:"",B=C<e-1?i[C+1].name:"",q=R+k_;nd(D,-1,R-10,230,7.2),nd(D,1,R-10,230,C===0?10:6,C===0?f:null);let k=new ue({map:W_(T.name,C===0?"Start of the line":T.kick.indexOf(T.when)>=0?T.kick:T.when+" \xB7 "+T.kick,F,B)});k.color.setScalar(.92);for(let nt of[q+7.5,q-42,q+36,q-80,q+74]){let ft=new te(new me(2.1,.79),k);ft.rotation.y=Math.PI/2,ft.position.set(-4.27,3.2,nt),A.add(ft),D.box(.06,.87,2.18,-4.31,3.2,nt,L.n4,.8),D.seg([-4.31,1.15,nt-.9,-4.31,3.2-.44,nt-.9,-4.31,1.15,nt+.9,-4.31,3.2-.44,nt+.9],.8)}for(let nt of[q-1.95,q+36,q-42]){let ot=new te(new me(3.3,1.24),k);ot.rotation.y=-Math.PI/2,ot.position.set(4.27,3.15,nt),A.add(ot),D.box(.06,1.34,3.42,4.31,3.15,nt,L.n4,.8),D.seg([4.31,1.15,nt-1.5,4.31,2.48,nt-1.5,4.31,1.15,nt+1.5,4.31,2.48,nt+1.5],.8)}let z=new ue({map:X_(T.name,C===0?"Bullet Train \xB7 Track 7":"Stop "+C+" \xB7 "+T.when)});for(let nt of[q-22,q+58]){let ot=new te(new me(9,1.12),z);ot.rotation.y=Math.PI/2,ot.position.set(-1.5,4.75,nt),A.add(ot);let ft=new te(new me(9,1.12),z);ft.rotation.y=-Math.PI/2,ft.position.set(1.5,4.75,nt+14),A.add(ft)}if(C===0){for(let st=-120;st<=100;st+=9){let St=[];for(let Ut=0;Ut<=40;Ut++){let Rt=Ut/40*Math.PI;St.push([1.6+Math.cos(Rt)*29,4.2+Math.sin(Rt)*15,st])}D.poly(St,.42);for(let Ut of[-27.4,-11.8,12.9,30.6])D.seg([Ut,1.15,st,Ut,4.2+15*Math.sqrt(Math.max(0,1-((Ut-1.6)/29)**2))-.2,st],.3)}for(let st=1;st<20;st++){let St=st/20*Math.PI;D.seg([1.6+Math.cos(St)*29,4.2+Math.sin(St)*15,-120,1.6+Math.cos(St)*29,4.2+Math.sin(St)*15,100],st%5?.12:.3)}for(let st of[-11.8,-27.4,13.9,29.5]){D.box(3.6,.3,340,st,.15,-10,L.n2,0),D.seg([st-.72,.42,160,st-.72,.42,-180,st+.72,.42,160,st+.72,.42,-180],.8);let St=[];for(let Ut=160;Ut>-180;Ut-=.65)St.push(st-1.25,.31,Ut,st+1.25,.31,Ut);D.seg(St,.16)}for(let[st,St]of[[-13.65,-25.55],[15.75,27.65]]){let Ut=Math.abs(St-st),Rt=(st+St)/2;D.box(Ut,1.15,230,Rt,.575,-10,L.n3,.75);for(let wt of[st,St]){let kt=[];for(let rt=104;rt>-124;rt-=.6)kt.push(wt-Math.sign(wt-Rt)*.5,1.16,rt,wt-Math.sign(wt-Rt)*.5,1.16,rt-.3);D.seg(kt,.35)}for(let wt=90;wt>-120;wt-=24)D.box(.5,3.4,.5,Rt,2.85,wt,L.n4,.6),ph(D,Rt,wt+6,1)}ed(D,-11.8,66,104,-1),ed(D,29.5,-70,104,1);for(let[st,St,Ut]of[[3.2,-9,"7"],[12,-9,"8"],[3.2,30,"7"],[12,30,"8"]]){let Rt=dh(De(256,256,(wt,kt,rt)=>{wt.fillStyle=xt(L.royal),wt.fillRect(0,0,kt,rt),wt.strokeStyle=xt(L.white),wt.lineWidth=8,wt.strokeRect(10,10,kt-20,rt-20),wt.fillStyle=xt(L.white),wt.font=`700 170px ${Ce}`,wt.textAlign="center",wt.textBaseline="middle",wt.fillText(Ut,kt/2,rt/2+8)},{aniso:16}),1.3,1.3);for(let wt of[-1,1]){let kt=wt>0?Rt:Rt.clone();kt.position.set(st+wt*.03,5.2,St),kt.rotation.y=wt*Math.PI/2,A.add(kt)}D.box(.04,1.36,1.36,st,5.2,St,L.black,.8),D.seg([st,5.85,St-.5,st,7.6,St-.5,st,5.85,St+.5,st,7.6,St+.5],.6)}for(let[st,St,Ut]of[[13,"Bullet Train","Track 7"],[-16,"Next: "+(i[1]?i[1].name:""),"Now boarding"]]){let Rt=dh(De(1024,256,(wt,kt,rt)=>{wt.fillStyle=xt(L.black),wt.fillRect(0,0,kt,rt),wt.strokeStyle=xt(L.white,.7),wt.lineWidth=4,wt.strokeRect(6,6,kt-12,rt-12),wt.fillStyle=xt(L.white),wt.font=`600 96px ${Ce}`,wt.textBaseline="middle",wt.fillText(St,44,rt/2-6),wt.font=`500 44px ${Ie}`,wt.fillStyle=xt(L.white,.75),wt.textAlign="right",wt.fillText(Ut.toUpperCase(),kt-44,rt/2-2),wt.fillStyle=xt(L.royal),wt.fillRect(6,rt-22,kt-12,16)}),5.6,1.4);Rt.position.set(4.6,5,st),Rt.rotation.y=-Math.PI/2,A.add(Rt),D.seg([4.6,5.7,st-2.4,4.6,7.4,st-2.4,4.6,5.7,st+2.4,4.6,7.4,st+2.4],.6)}}let O=[],$=K_(D,O,C,R,q);$&&($.groups.forEach(nt=>A.add(nt)),S=$),A.add(J_(O));let ct=[],Y=q_(A,D,q,ct);ki[T.id]&&ki[T.id](D,R,q,Y,A),D._extra&&D._extra.forEach(nt=>A.add(nt)),A.add(D.build()),t.add(A),b.push({g:A,zc:R,pins:ct})});let g=gl(!0);g.group.rotation.y=Math.PI/2,g.group.position.set(Zt.TX,Zt.TY,Zt.TZ),t.add(g.group);let E=new te(new Ue(f.x1-f.x0,.06,f.z1-f.z0),new ue({color:L.n3}));E.position.set((f.x0+f.x1)/2,1.12,(f.z0+f.z1)/2),t.add(E);function I(T){m=!!T,g.group.visible=m,E.visible=!m,h.visible=!m,p.visible=m}I(!1);function w(T,C,R){l.position.copy(R.position),m?(c.position.x=0,c.position.z=0,g.update(T)):(c.position.x=Math.round(R.position.x/100)*100,c.position.z=Math.round(R.position.z/100)*100);for(let A of b)A.g.visible=Math.abs(R.position.z-A.zc)<3600}return{scene:t,update:w,setWell:I,setGate:T=>S&&S.set(T),pins:T=>b[T]?b[T].pins:[]}}var Cn=(i,t,e)=>i<t?t:i>e?e:i,Ws=i=>(i=Cn(i,0,1),i*i*(3-2*i)),Pn=i=>(i=Cn(i,0,1),i*i*i*(i*(i*6-15)+10)),ad=i=>1-Math.pow(1-Cn(i,0,1),3),gh=(i,t,e)=>i+(t-i)*e;var Sl=Math.PI/180;function ld(i,t){let e=i.length,n=[],s=new Array(e).fill(0);for(let r=0;r<e-1;r++)n.push((t[r+1]-t[r])/Math.max(1e-6,i[r+1]-i[r]));for(let r=1;r<e-1;r++)s[r]=n[r-1]*n[r]<=0?0:(n[r-1]+n[r])/2;for(let r=0;r<e-1;r++){if(n[r]===0){s[r]=0,s[r+1]=0;continue}let o=s[r]/n[r],a=s[r+1]/n[r],l=o*o+a*a;if(l>9){let c=3/Math.sqrt(l);s[r]=c*o*n[r],s[r+1]=c*a*n[r]}}return r=>{if(r<=i[0])return t[0];if(r>=i[e-1])return t[e-1];let o=0;for(;o<e-2&&r>i[o+1];)o++;let a=i[o+1]-i[o],l=(r-i[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*s[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*s[o+1]}}var xh=9.2;function cd(i,t,e,n){let s=qf(e),r=n.clone().sub(e),o=new G(-r.z,r.y,r.x),a=Math.atan2(-o.x,-o.z)/Sl,l=Math.atan2(o.y,Math.hypot(o.x,o.z))/Sl,c=Zt.BZ,h=1.7,f=Zt.RISE+1.62,u=[[0,h,i+40,0,t],[0,h,15,0,1.5],[0,h,xh,0,-4],[0,h,7.6,0,-3],[0,h,2.2,0,-2],[0,h,-3.8,0,0],[0,h,-8.4,0,0],[.42,h,-11.8,-36,0],[2.3,h,c+.18,-80,1.5],[4.6,h,c,-90,5]];for(let O=6;O<=Zt.E1+.9;O+=.75){let $=Cn((O-Zt.E0)/(Zt.E1-Zt.E0),0,1),ct=O<Zt.E0?5+3*Pn((O-5)/2):8-8*Pn(($-.72)/.28);u.push([O,hh(O)+1.66,c,-90,ct])}u.push([Zt.TOP-.2,f,c-.05,-91,-.5]),u.push([Zt.TOP+1.5,f,c-.55,-72,-1]),u.push([Zt.TOP+3,f,c-1.85,-40,-1]),u.push([s.x,f,s.z,a,l]);let p=u.map(O=>new G(O[0],O[1],O[2])),m=new Os(p,!1,"centripetal"),M=4e3,x=m.getLengths(M),d=x[M],v=u.map((O,$)=>{let ct=$/(u.length-1);return x[Math.round(ct*M)]}),y=ld(v,u.map(O=>O[3])),_=ld(v,u.map(O=>O[4])),b=.02,S=Math.ceil(d/b)+1,g=new Float32Array(S),E=new Float32Array(S),I=new G,w=O=>O.z>.5?6.2:O.x<Zt.E0-.6?4.4:O.x<=Zt.E1+.4?Zt.RIDE/Math.cos(Math.PI/6):3.1,T=new Float32Array(S);for(let O=0;O<S;O++)m.getPointAt(Math.min(1,O*b/d),I),T[O]=w(I);let C=Math.round(1.6/b),R=0,A=new Float64Array(S+1);for(let O=0;O<S;O++)R+=T[O],A[O+1]=R;for(let O=0;O<S;O++){let $=Math.max(0,O-C),ct=Math.min(S,O+C+1);g[O]=(A[ct]-A[$])/(ct-$)}for(let O=0;O<S;O++){m.getPointAt(Math.min(1,O*b/d),I);let $=Math.abs(I.z-xh);g[O]*=.06+.94*Pn($/2.6)}for(let O=0;O<S;O++){let $=O*b;g[O]=Math.max(.02,Math.min(g[O],.45+Math.sqrt(2*2.4*$),Math.sqrt(2*1.5*Math.max(0,d-$))))}E[0]=0;for(let O=1;O<S;O++)E[O]=E[O-1]+b*2/(g[O]+g[O-1]);let D=E[S-1],F=D;for(let O=0;O<S;O++)if(m.getPointAt(Math.min(1,O*b/d),I),I.z<=xh){F=E[O];break}let B=d,q=d;for(let O=0;O<S;O++)if(m.getPointAt(Math.min(1,O*b/d),I),B===d&&I.z<Zt.CUT_Z&&I.x<.5&&(B=O*b),q===d&&I.x>Zt.E0){q=O*b;break}let k=new G,z=new G;return{T:D,L:d,sCut:B,sEsc:q,tStop:F,at(O){let $;if(O>=D)$=d;else{let nt=0,ot=S-1;for(;ot-nt>1;){let st=nt+ot>>1;E[st]<=O?nt=st:ot=st}let ft=(O-E[nt])/Math.max(1e-6,E[ot]-E[nt]);$=(nt+ft)*b}$=Cn($,0,d),m.getPointAt($/d,k);let ct=y($)*Sl,Y=_($)*Sl;return z.set(-Math.sin(ct)*Math.cos(Y),Math.sin(Y),-Math.cos(ct)*Math.cos(Y)),{s:$,pos:k,dir:z,done:O>=D}}}}var _h=.16,hd=.0747;function Q_(i,t,e){let n=De(1200,560,(o,a,l)=>s(o,a,l,e.stamped),{aniso:16});return n.userData.redraw=()=>{let o=n.userData.ctx;s(o,1200,560,e.stamped),n.needsUpdate=!0},n;function s(o,a,l,c){o.clearRect(0,0,a,l);let h=46;o.fillStyle=xt(L.white),o.beginPath(),o.roundRect(0,0,a,l,h),o.fill(),o.globalCompositeOperation="destination-out";for(let p of[0,a])o.beginPath(),o.arc(p,l*.6,26,0,Math.PI*2),o.fill();o.globalCompositeOperation="source-over",o.strokeStyle=xt(L.royal),o.lineWidth=8,o.beginPath(),o.roundRect(14,14,a-28,l-28,h-12),o.stroke(),o.fillStyle=xt(L.royal),o.fillRect(14,14,26,l-28);let f=84;o.textBaseline="alphabetic",o.font=`600 34px ${Ie}`,o.fillStyle=xt(L.royal),o.textAlign="left",o.fillText("BULLET TRAIN",f,92),o.textAlign="right",o.fillText("ONE WAY",a-64,92),o.setLineDash([14,12]),o.strokeStyle=xt(L.navy,.25),o.lineWidth=4,o.beginPath(),o.moveTo(f,122),o.lineTo(a-64,122),o.moveTo(f,448),o.lineTo(a-64,448),o.stroke(),o.setLineDash([]),o.textAlign="left",o.font=`500 28px ${Ie}`,o.fillStyle=xt(L.navy,.6),o.fillText("FROM",f,196),o.fillText("TO",700,196),o.fillStyle=xt(L.navy),o.font=`700 70px ${Ce}`,o.fillText(r(o,i,520),f,282),o.fillText(r(o,t,420),700,282),o.fillStyle=xt(L.royal),o.font=`700 64px ${Ce}`,o.fillText("\u2192",600,280),o.font=`500 30px ${Ie}`,o.fillStyle=xt(L.navy,.7),o.fillText("TRACK 7",f,510),o.textAlign="center",o.fillText("CAR 7",a/2-40,510),o.textAlign="right",o.fillText("SEAT 7A \xB7 WINDOW",a-64,510),o.fillStyle=xt(L.navy,.85);let u=f;for(let p=0;p<46;p++){let m=3+p*7%5*2;if(o.fillRect(u,330,m,80),u+=m+6,u>560)break}c&&(o.save(),o.translate(880,380),o.rotate(-.24),o.strokeStyle=xt(L.royal),o.lineWidth=9,o.beginPath(),o.roundRect(-160,-52,320,104,16),o.stroke(),o.fillStyle=xt(L.royal),o.font=`700 58px ${Ie}`,o.textAlign="center",o.textBaseline="middle",o.fillText("BOARDED",0,4),o.restore())}function r(o,a,l){for(;o.measureText(a).width>l&&o.font.match(/(\d+)px/);){let c=+o.font.match(/(\d+)px/)[1]-2;o.font=o.font.replace(/\d+px/,c+"px")}return a}}var jr=(i,t,e)=>new G(i,t,e);function ud(i,t){let e=new kn,n=new ae;n.matrixAutoUpdate=!1,e.add(n);let s=new ae;n.add(s);let r={stamped:!1},o=Q_(i,t,r),a=new Mn(new G(0,0,1),1e6),l=new ue({map:o,transparent:!0,side:qe,fog:!1,clippingPlanes:[a],toneMapped:!1}),c=new te(new me(_h,hd),l);s.add(c);let h=new te(new me(_h+.003,hd+.003),new ue({color:L.royal,side:Ve,fog:!1,clippingPlanes:[a]}));h.position.z=-6e-4,s.add(h);let f={p:jr(0,0,0),q:new en},u=new we,p=new we,m=new en,M=jr(0,0,0),x=jr(1,1,1),d={show:0,showTo:0,showT0:0,from:0,gate:null,stamped:!1};function v(y,_){let b=y.aspect<.9,S=b?.62:.5,g=S*Math.tan(An.degToRad(y.fov/2)),E=g*y.aspect;return _.p.set(b?E-.11:Math.min(E*.72,E-.1),-g*(b?.66:.6),-S),_.q.setFromEuler(new Sn(-.1,-.28,-.5)),_}return{scene:e,ticket:c,show(y,_,b){if(_){d.show=d.showTo=y?1:0;return}d.from=d.show,d.showTo=y?1:0,d.showT0=b},gate(y){d.gate=y},stamp(){r.stamped||(r.stamped=!0,o.userData.redraw())},visible(){return d.show>.001||d.showTo>0},update(y,_){let b=Math.min(1,(_-d.showT0)/(d.showTo?1.1:.9)),S=d.showTo?1-Math.pow(1-b,3):b*b;d.show=d.from+(d.showTo-d.from)*S,v(y,f),M.copy(f.p),m.copy(f.q),M.y-=(1-d.show)*.34,M.x+=(1-d.show)*.08,m.multiply(new en().setFromAxisAngle(jr(0,0,1),(1-d.show)*-.35)),a.constant=1e6,a.normal.set(0,0,1);let g=d.gate;if(g){let E=_-g.t0;y.updateMatrixWorld(),p.copy(y.matrixWorld).invert();let I=g.dir.clone().negate(),w=g.up.clone(),T=new G().crossVectors(w,I).normalize();w.crossVectors(I,T).normalize();let C=new we().makeBasis(I,T,w),R=new en().setFromRotationMatrix(C),A=$=>{let Y=jr(-_h/2,0,0).clone().applyQuaternion(R);return g.slot.clone().addScaledVector(g.dir,$).sub(Y)},D=bl((E-.9)/.6),F=bl((E-2.3)/.5),B=-.012+.1*D-.1*F,k=A(B).applyMatrix4(p),z=new en().setFromRotationMatrix(u.extractRotation(p)).multiply(R),O=bl(E/.9)*(1-bl((E-2.8)/.9));M.lerp(k,O),m.slerp(z,O),E>1.9&&this.stamp(),D>0&&F<1&&(a.normal.copy(g.dir).negate(),a.constant=-a.normal.dot(g.slot)+5e-4),E>3.8&&(d.gate=null)}n.matrix.compose(M,m,x).premultiply(y.matrixWorld),n.matrixWorldNeedsUpdate=!0,n.visible=d.show>.001}}}function bl(i){return i=Math.min(1,Math.max(0,i)),i*i*i*(i*(i*6-15)+10)}var ke=(i,t,e)=>new G(i,t,e),Mi=(i,t,e)=>{let n=Rn((e-i)/(t-i),0,1);return n*n*(3-2*n)},ni=(i,t,e)=>i+(t-i)*e,md=new jt(L.bg),fd=new jt(L.white);function vh(i){let t=new Me;return t.setAttribute("position",new le(i,3)),t}function ii(i,t,e,{op:n=.3,ringOps:s=null,verts:r=[],vop:o=.7,capA:a=!1,capB:l=!0}={}){let c=[],h=t[0].length;for(let u=0;u<t.length-1;u++){let p=t[u],m=t[u+1];for(let M=0;M<h;M++){let x=(M+1)%h;c.push(...p[M],...p[x],...m[M],...p[x],...m[x],...m[M])}}let f=u=>{let p=[0,0,0];for(let m of u)p[0]+=m[0]/h,p[1]+=m[1]/h,p[2]+=m[2]/h;for(let m=0;m<h;m++)c.push(...p,...u[m],...u[(m+1)%h])};a&&f(t[0]),l&&f(t[t.length-1]),e!=null&&i.fill(vh(c),e),t.forEach((u,p)=>{let m=s?s[p]:n;m>0&&i.poly(u,m,!0)});for(let u of r)i.poly(t.map(p=>p[u]),o)}var Un=(i,t,e,n,s,r,o="x")=>{let a=[];for(let l=0;l<r;l++){let c=l/r*Math.PI*2,h=Math.cos(c)*n,f=Math.sin(c)*s;a.push(o==="x"?[i,t+f,e+h]:o==="y"?[i+h,t,e+f]:[i+h,t+f,e])}return a};function yh(i,t,e,n,s,r,o=.8){let a=new _n(t.map(([c,h])=>new vt(c,h))),l=new pi(a,{depth:s,bevelEnabled:!1});e==="xz"?(l.rotateX(Math.PI/2),l.translate(0,n+s/2,0)):l.translate(0,0,n-s/2),i.solid(l,r,o,30)}function Mh(i,t,e=4e3){let n=De(4,256,(r,o,a)=>{let l=r.createLinearGradient(0,0,0,a);l.addColorStop(0,xt(i)),l.addColorStop(.5,xt(t)),l.addColorStop(1,xt(t)),r.fillStyle=l,r.fillRect(0,0,o,a)},{aniso:1}),s=new te(new Nn(e,32,16),new ue({map:n,side:Ve,fog:!1,depthWrite:!1}));return s.renderOrder=-10,s}var dd=null,j_=()=>dd||(dd=De(64,64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(244,246,255,.85)"),e.addColorStop(1,"rgba(244,246,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)},{aniso:1}));function Xs(i,t,e=1,n=!0){let s=new Me;s.setAttribute("position",new je(new Float32Array(i*3),3));let r=new Ds({color:L.white,map:j_(),size:t,transparent:!0,opacity:e,depthWrite:!1,blending:n?Ur:Bi}),o=new yr(s,r);return o.frustumCulled=!1,o}var to=class{constructor(t,e=md,n=!0){this.max=t,this.bg=new jt(e),this.n=0;let s=new Me;s.setAttribute("position",new je(new Float32Array(t*6),3)),s.setAttribute("color",new je(new Float32Array(t*6),3)),this.obj=new Qn(s,new Dn({vertexColors:!0,fog:n})),this.obj.frustumCulled=!1,this.p=s.attributes.position.array,this.c=s.attributes.color.array,this.tmp=new jt}begin(){this.n=0}add(t,e,n,s,r,o,a,l){if(this.n>=this.max)return;let c=this.n*6;this.n++,this.p[c]=t,this.p[c+1]=e,this.p[c+2]=n,this.p[c+3]=r,this.p[c+4]=o,this.p[c+5]=a,this.tmp.copy(this.bg).lerp(fd,Rn(s,0,1)),this.c[c]=this.tmp.r,this.c[c+1]=this.tmp.g,this.c[c+2]=this.tmp.b,this.tmp.copy(this.bg).lerp(fd,Rn(l,0,1)),this.c[c+3]=this.tmp.r,this.c[c+4]=this.tmp.g,this.c[c+5]=this.tmp.b}end(){let t=this.obj.geometry;t.setDrawRange(0,this.n*2),t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0}};function pd(i,t,e,n){let s=De(1024,Math.round(1024*e/t),(o,a,l)=>{o.clearRect(0,0,a,l),o.fillStyle=xt(L.bg,.8),o.fillRect(0,0,a,l),o.strokeStyle=xt(L.white,.85),o.lineWidth=4,o.strokeRect(2,2,a-4,l-4),o.fillStyle=xt(L.royal),o.fillRect(24,l/2-12,24,24),o.fillStyle=xt(L.white),o.textBaseline="middle",o.font=`600 ${Math.round(l*.42)}px ${Ie}`,o.fillText(i,70,n?l*.36:l/2+2),n&&(o.fillStyle=xt(L.white,.65),o.font=`500 ${Math.round(l*.2)}px ${Ie}`,o.fillText(n,70,l*.74))},{aniso:4}),r=new te(new me(t,e),new ue({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.renderOrder=4,r}function gd(i,t,e,n,s,r,o,a,l=5,c=a*2){let h=[],f=[];for(let u=t,p=0;u<=e+1e-6;u+=r,p++)(p%l?h:f).push(u,o,n,u,o,s);for(let u=n,p=0;u<=s+1e-6;u+=r,p++)(p%l?h:f).push(t,o,u,e,o,u);i.seg(h,a),i.seg(f,c)}function qs(i,t,e){let n=new kn;return n.background=new jt(i),e&&(n.fog=new fi(i,t,e)),n}function ty(){let i=new ce,t=new ae,n=[[7.6,.02,.02,.1],[7,.22,.24,.12],[6,.42,.46,.1],[4.8,.58,.62,.12],[3.4,.84,.7,.1],[1.6,.98,.74,.05],[-1,1,.76,.02],[-3.8,.92,.72,.05],[-6.2,.7,.62,.05],[-7.4,.56,.52,.05]].map(([r,o,a,l])=>Un(r,l,0,o,a,16));ii(i,n,L.n4,{op:0,ringOps:n.map((r,o)=>o===0||o===n.length-1?.8:o%3===0?.25:0),verts:[0,4,8,12],vop:.85,capB:!1});let s=[[5.4,.02,.02],[4.9,.32,.26],[3.9,.38,.36],[2.8,.3,.3],[2.2,.05,.06]].map(([r,o,a])=>{let l=[];for(let c=0;c<=10;c++){let h=c/10*Math.PI;l.push([r,.56+Math.sin(h)*a,Math.cos(h)*o])}return l});ii(i,s.map(r=>r.slice(0,10)),L.black,{op:0,ringOps:[0,.6,.6,.6,0],verts:[5],vop:.8});for(let r of[-1,1])i.box(2.4,.66,.42,2.4,-.04,r*.98,L.n3,.8),i.box(.06,.6,.38,3.62,-.04,r*.98,L.black,.9);for(let r of[-1,1]){yh(i,[[1,.8*r],[-4.6,4.25*r],[-5.7,4.25*r],[-6.1,.8*r]].map(([a,l])=>[a,l]),"xz",-.18,.12,L.n3),i.seg([-5.1,-.06,.8*r,-5.6,-.06,4.2*r],.35),yh(i,[[3.5,.86*r],[2.2,2.45*r],[1.6,2.45*r],[1.9,.86*r]],"xz",.12,.07,L.n4);let o=[-1.4,-1.6,-4.2,-4.4].map((a,l)=>Un(a,-.12,4.38*r,l===0?.01:.09,l===0?.01:.09,8));ii(i,o,L.n2,{op:.5,ringOps:[0,.5,.5,.5]}),i.box(1.6,.12,.08,-2.6,-.34,2.4*r,L.n2,.6)}return yh(i,[[-3.4,.7],[-7.2,.7],[-7.5,3.55],[-6.5,3.55]],"xy",0,.12,L.n4),i.seg([-6.2,.8,0,-6.9,3.4,0],.4),ii(i,[Un(-7.4,.05,0,.5,.48,16),Un(-8,.05,0,.44,.42,16)],L.black,{op:.8,capB:!1}),t.add(i.build(!1)),t}function ey(){let i=qs(L.bg,400,2600),t=new Ge(42,1.6,.5,9e3);i.add(Mh(330276,1253722));let e=new ce;for(let d=0;d<26;d++){let v=-900+Mt(d*3.1)*1800,y=-500-Mt(d*5.7)*1400,_=-70+Mt(d*2.3)*70,b=60+Mt(d)*160;for(let S=0;S<3;S++){let g=[];for(let E=0;E<=40;E++){let I=E/40*Math.PI*2;g.push([v+Math.cos(I)*b*(1-S*.22)*(1+.12*Math.sin(I*5+d)),_+S*6+Math.abs(Math.sin(I))*8,y+Math.sin(I)*b*.28])}e.poly(g,.16-S*.04)}}gd(e,-3e3,3e3,-3e3,600,100,-420,.12,5,.22),i.add(e.build(!0));let n=ty();i.add(n);let s=Xs(1,3.2,.9);i.add(s);let r=Xs(16,3,1);i.add(r);let o=new to(16*20+40,792646);i.add(o.obj);let a=22,l=-95,c=9.5,h=d=>ke(l+a*d,14+.9*d+1.2*Math.sin(d*.7),0),f=[];for(let d=0;d<8;d++)f.push(2.7+d*.24);let u=ke(0,-16,0),p=1.25,m=2.4,M=ke(0,0,0),x=(d,v,y,_)=>{let b=h(d).add(ke(-6.2,-.7,v*.5)),S=ke(a*.55,-7,v*(7+Mt(d*9)*3)),g=(1-Math.exp(-p*y))/p;return _.set(b.x+u.x*y+(S.x-u.x)*g,b.y+u.y*y+(S.y-u.y)*g,b.z+(S.z-u.z)*g)};return{scene:i,cam:t,hfov:70,caption:"JAS 39E Gripen E \xB7 flares away",update(d){let v=d%c,y=h(v);n.position.copy(y),n.rotation.set(.12*Math.sin(v*.9),0,.07+.02*Math.sin(v*.7));let _=s.geometry.attributes.position.array;M.set(-8.1,.05,0).applyEuler(n.rotation).add(y),_[0]=M.x,_[1]=M.y,_[2]=M.z,s.geometry.attributes.position.needsUpdate=!0;let b=r.geometry.attributes.position.array;o.begin();let S=0;for(let E of f)for(let I of[-1,1]){let w=v-E;if(w<0||w>m?(b[S*3+1]=-1e5,S++):(x(E,I,w,M),b[S*3]=M.x,b[S*3+1]=M.y,b[S*3+2]=M.z,S++),w>0){let T=Math.min(w,m),C=Math.max(0,w-3.4),R=18,A=null;for(let D=0;D<=R;D++){let F=ni(C,T,D/R),B=x(E,I,F,ke(0,0,0)),q=w-F;B.y+=q*1.4,B.x+=q*1;let k=(1-q/3.4)*.75*(1-Mi(c-1.2,c,v));A&&o.add(A.x,A.y,A.z,A.a,B.x,B.y,B.z,k),A={x:B.x,y:B.y,z:B.z,a:k}}}}for(let E of[-1,1])M.set(-5.6,-.12,E*4.4).applyEuler(n.rotation).add(y),o.add(M.x,M.y,M.z,.32,M.x-16,M.y-.3,M.z,0);o.end(),r.geometry.attributes.position.needsUpdate=!0,r.material.opacity=1,r.material.size=3.2+.6*Math.sin(d*40);let g=Rn(y.x*.6,-40,70);t.position.set(-14+(y.x+7)*.5,2,44),t.lookAt(g,y.y-4,0)}}}function ny(i,t,e,n,s){let o=[[.001,.016],[.012,.0155],[.019,.0135],[.0215,.0105],[.022,.009]];((l,c)=>{let h=o.map(([f,u])=>Un(t,l+c*(u-.009),n,f,f,18,"y"));ii(i,h.reverse(),s,{op:0,ringOps:h.map((f,u)=>u===h.length-1?.5:0),capB:!1})})(e+.0115,1),i.solid(new rn(.021*1.04,.021*1.04,.0024,18).translate(t,e+.0103,n),ve(.7),.55),i.solid(new rn(.021*.9,.021*.9,.006,18).translate(t,e+.0062,n),L.white,0),i.solid(new rn(.021*1.04,.021*1.04,.0024,18).translate(t,e+.0021,n),ve(.7),.55),i.solid(new rn(.021,.021*.96,.002,18).translate(t,e+0,n),s,.3)}function iy(){let i=qs(528950,3,9),t=new Ge(45,1.6,.01,60),e=new ce,n=.9,s=.76,r=.72,o=.3;for(let[m,M,x,d]of[[.8,2.4,-.8,1.2],[.8,2.4,.8,1.2],[.8,n,0,n/2],[.8,2.4-n-.6,0,(2.4+n+.6)/2]])e.box(m,M,.62,x,d,0,L.n2,0);for(let[m,M]of[[1.6,-2],[1.6,2]])e.box(m,.9,.62,M,.45,0,L.n3,.7),e.box(m+.02,.04,.66,M,.92,.02,L.n4,.8);{let m=[];for(let M=.94;M<1.9;M+=.1)m.push(-2.8,M,-.3,-1.2,M,-.3,1.2,M,-.3,2.8,M,-.3);for(let M=-2.8;M<=-1.2;M+=.15)m.push(M,.94,-.3,M,1.9,-.3);for(let M=1.2;M<=2.8;M+=.15)m.push(M,.94,-.3,M,1.9,-.3);e.seg(m,.14)}e.box(5.6,1.2,.02,0,1.5,-.31,726853,0),e.seg([-1.2,0,.311,-1.2,2.4,.311,1.2,0,.311,1.2,2.4,.311,-1.2,n-.06,.311,1.2,n-.06,.311,-1.2,n+r+.26,.311,1.2,n+r+.26,.311,0,0,.311,0,n-.06,.311,0,n+r+.26,.311,0,2.4,.311],.5),e.box(.16,.02,.02,-.12,n-.12,.33,L.n4,.7),e.box(.16,.02,.02,.12,n-.12,.33,L.n4,.7),e.poly([[-.4,n,o+.012],[.4,n,o+.012],[.4,n+.6,o+.012],[-.4,n+.6,o+.012]],.8,!0);let a=.7,l=n+.03,c=n+.58,h=-.22;e.box(a,c-l,.005,0,(l+c)/2,h,ve(.32),.5);for(let m of[-1,1])e.box(.005,c-l,o-h,m*a/2,(l+c)/2,(o+h)/2,ve(.26),.5);e.box(a,.005,o-h,0,l,(o+h)/2,ve(.22),.5),e.box(a,.005,o-h,0,c,(o+h)/2,ve(.22),.5);{let m=[];for(let M of[l+.14,l+.32])for(let x of[-1,1])m.push(x*a/2-x*.004,M,h+.02,x*a/2-x*.004,M,o-.02);e.seg(m,.6)}{let m=[];for(let M=0;M<=12;M++)m.push([-.27+M*.045,c-.02,M%2?h+.05:o-.05]);e.poly(m,.9)}e.box(s,.12,.03,0,n+r-.04,o+.02,L.n3,.7);for(let m of[-.26,.26])e.solid(new rn(.03,.03,.03,16).rotateX(Math.PI/2).translate(m,n+r-.04,o+.05),L.n4,.8);i.add(e.build(!0));let f=new ae;f.position.set(0,n+.02,o+.03),i.add(f);{let m=new ce;m.box(s-.02,.56,.04,0,.28,0,L.n4,.85),m.box(.5,.3,.01,0,.27,.021,L.black,.7),m.seg([-.22,.17,.027,.22,.17,.027],.2),m.solid(new rn(.012,.012,.6,12).rotateZ(Math.PI/2).translate(0,.5,.07),L.n2,.8),m.box(.02,.02,.05,-.27,.5,.045,L.n2,.7),m.box(.02,.02,.05,.27,.5,.045,L.n2,.7),f.add(m.build(!0))}let u=new ae;i.add(u);{let m=new ce,M=l+.15;m.box(.56,.006,.4,0,M,0,L.n3,.8);for(let[d,v,y,_]of[[.56,.01,0,-.2],[.56,.01,0,.2],[.01,.4,-.28,0],[.01,.4,.28,0]])m.box(d,.016,v,y,M+.008,_,L.n3,.8);m.box(.52,.002,.36,0,M+.004,0,ve(.4),.3);let x=[L.royal,L.r2,ve(.75)];for(let d=0;d<5;d++)for(let v=0;v<4;v++)ny(m,-.2+d*.1,M+.005,-.135+v*.09,x[(d+v)%3]);u.add(m.build(!0))}let p=10;return{scene:i,cam:t,hfov:58,caption:"Macarons \xB7 out of the oven",update(m){let M=m%p,x=Mi(.5,1.8,M)*(1-Mi(8.6,9.7,M)),d=Mi(2,3.8,M)*(1-Mi(7.4,8.5,M));f.rotation.x=x*Math.PI/2,u.position.set(0,0,d*.42),t.position.set(.32+Math.sin(m*.2)*.03,1.62,1.75),t.lookAt(0,n+.24,.2)}}}function sy(){let i=new ae,t=new ce,e=(r,o,a,l=L.n4,c=.75)=>{let h=ke(...r),f=ke(...o),u=h.distanceTo(f),p=new rn(a,a*.9,u,10);p.translate(0,u/2,0);let m=new en().setFromUnitVectors(ke(0,1,0),f.clone().sub(h).normalize());p.applyQuaternion(m),p.translate(h.x,h.y,h.z),t.solid(p,l,c,40)};for(let r of[-1,1]){let o=r*.13;t.box(.09,.02,1.62,o,.01,.1,L.n2,.85),t.poly([[o-.045,.02,.91],[o-.045,.06,1],[o-.045,.12,1.05]],.85),t.poly([[o+.045,.02,.91],[o+.045,.06,1],[o+.045,.12,1.05]],.85),t.box(.13,.22,.3,o,.13,0,L.black,.8),e([o,.22,.02],[o*.9,.56,.2],.065),e([o*.9,.56,.2],[o*.8,.86,-.06],.08),e([r*.22,1.28,.08],[r*.3,1.02,.3],.05),e([r*.3,1.02,.3],[r*.3,1.04,.52],.045),t.box(.08,.1,.1,r*.3,1.04,.56,L.black,.8),e([r*.32,1.1,.56],[r*.5,.06,-.4],.01,L.white,.9),t.poly(Un(r*.48,.16,-.32,.05,.05,10,"y"),.8,!0)}let n=[[.86,.2,.15,-.06],[1.1,.22,.14,.02],[1.32,.24,.13,.08],[1.38,.16,.1,.1]].map(([r,o,a,l])=>Un(0,r,l,o,a,14,"y"));ii(t,n,L.royal,{op:0,ringOps:[.6,0,.5,0],verts:[0,7],vop:.5});let s=[];for(let r=0;r<=6;r++){let o=-Math.PI/2+r/6*Math.PI,a=Math.cos(o)*.12+.005;s.push(Un(0,1.55+Math.sin(o)*.13,.14,a,a,16,"y"))}return ii(t,s,L.n4,{op:0,ringOps:s.map((r,o)=>o===3?.6:0)}),t.box(.2,.06,.06,0,1.56,.25,L.black,.9),t.box(.24,.02,.02,0,1.56,.22,L.r2,.7),i.add(t.build(!0)),i}function ry(){let i=qs(726856,30,420),t=new Ge(55,1.6,.05,6e3);i.add(Mh(528950,1912701,4500));{let x=new ce;for(let v=0;v<9;v++){let y=-1800+v*450+Mt(v)*200,_=-1800-Mt(v*2)*600,b=300+Mt(v*3)*380,S=500+Mt(v*5)*300,g=[[y-S,-60,_],[y-S*.3,b*.6,_],[y,b,_],[y+S*.25,b*.7,_],[y+S,-60,_]];x.fill(vh([...g[0],...g[1],...g[2],...g[0],...g[2],...g[4],...g[2],...g[3],...g[4]]),v%2?L.n3:L.n2),x.poly(g,.5),x.poly([[y-S*.2,b*.72,_+1],[y,b*.6,_+1],[y+S*.18,b*.75,_+1]],.4)}let d=x.build(!1);i.add(d)}let e=new ae;e.rotation.x=.24,i.add(e);{let x=new ce;x.box(400,.1,900,0,-.06,-250,L.n3,0),e.add(x.build(!0))}let n=new ae;e.add(n);{let x=new ce,d=[];for(let y=-60;y<=60;y+=4)d.push(y,.01,-400,y,.01,60);x.seg(d,.1);let v=[];for(let y=-400;y<=60;y+=4)v.push(-60,.01,y,60,.01,y);x.seg(v,.16),n.add(x.build(!0))}let s=[];for(let x=0;x<46;x++){let d=new ce,v=5+Mt(x*3)*6,y=v*.3;for(let S=0;S<3;S++){let g=v*(.2+S*.26),E=y*(1-S*.25);ii(d,[Un(0,g,0,E,E,10,"y"),Un(0,g+v*.42,0,.02,.02,10,"y")],S%2?L.n2:L.n3,{op:0,ringOps:[.7,0],verts:[0,5],vop:.55})}d.box(.25,v*.25,.25,0,v*.12,0,L.black,.6);let _=d.build(!0);e.add(_);let b=x%2?1:-1;s.push({g:_,x:b*(11+Mt(x*7.1)*26),z0:Mt(x*2.9)*300})}let r=sy();e.add(r);let o=Xs(260,.11,.8,!0);e.add(o);let a=new to(160,L.n3,!0);e.add(a.obj),a.obj.material.vertexColors=!0;let l=15,c=1.15,h=2.2,f=x=>h*Math.sin(c*x),u=x=>h*c*Math.cos(c*x),p=x=>-h*c*c*Math.sin(c*x),m=ke(0,0,0),M=ke(0,0,0);return{scene:i,cam:t,hfov:76,caption:"Downhill \xB7 camera leading the way",update(x){let d=x,v=f(d),y=Math.atan2(u(d),l),_=Rn(p(d)*.11,-.38,.38);r.position.set(v,.02+Math.abs(Math.sin(c*d))*.05,0),r.rotation.set(0,y,0,"YXZ"),r.rotation.z=-_;for(let S of s){let g=(S.z0+l*d)%300-260;S.g.position.set(S.x,0,g)}n.position.z=l*d%4,a.begin();for(let S of[-.13,.13])for(let g=0;g<70;g++){let E=g*.6,I=(g+1)*.6;a.add(f(d-E/l)+S,.02,-.7-E,.85-g/90,f(d-I/l)+S,.02,-.7-I,.85-(g+1)/90)}a.end();let b=o.geometry.attributes.position.array;for(let S=0;S<260;S++){let E=(d+Mt(S)*.9)%.9,I=d-E,w=p(I),T=Math.abs(w)/(h*c*c);if(T<.35){b[S*3+1]=-100;continue}let C=Math.sign(w)*-1,R=C*(3+Mt(S*3)*4)*T,A=2.5+Mt(S*5)*3,D=-2+Mt(S*7)*3;b[S*3]=f(I)+C*.4+R*E,b[S*3+1]=.1+A*E-4.9*E*E,b[S*3+2]=-.2+(D-l)*E,b[S*3+1]<0&&(b[S*3+1]=-100)}o.geometry.attributes.position.needsUpdate=!0,m.set(f(d-.25)*.7,1.35,4.6),M.set(f(d)*.85,.95,0),e.updateMatrixWorld(),t.position.copy(e.localToWorld(m)),t.lookAt(e.localToWorld(M))}}}function oy(){let i=qs(L.bg,20,120),t=new Ge(45,1.6,.1,500),e=16,n=8,s=new ce,r=new ae;r.rotation.y=.12,i.add(r),s.box(e+1.2,n+2.6,.1,e/2,n/2+.8,-.1,L.n2,.6);{let g=[],E=[];for(let I=0;I<=16;I++)(I%4?g:E).push(I,0,0,I,n,0);for(let I=0;I<=8;I++)(I%2?g:E).push(0,I,0,e,I,0);s.seg(g,.1),s.seg(E,.25)}s.seg([0,0,.01,e,0,.01,0,0,.01,0,n,.01],.85),r.add(s.build(!0));let o=160,a=[],l=1;for(let g=0;g<o;g++)l+=.045+(Mt(g*1.37)-.5)*.34+(g>60&&g<75?-.06:0),a.push(Math.max(.3,l));let c=Math.max(...a),h=a.map((g,E)=>ke(E/(o-1)*e,g/c*(n-.8),.02)),f=new Me().setFromPoints(h),u=new Ls(f,new Dn({color:L.white}));r.add(u);let p=[];for(let g=0;g<o-1;g++){let E=h[g],I=h[g+1];p.push(E.x,0,.01,I.x,0,.01,I.x,I.y,.01,E.x,0,.01,I.x,I.y,.01,E.x,E.y,.01)}let m=vh(p),M=new te(m,new ue({color:L.royal,transparent:!0,opacity:.4,depthWrite:!1,side:qe}));r.add(M);let x=[];for(let g=0;g<o;g+=4){let E=.2+Mt(g*2.1)*.9,I=new te(new Ue(.28,1,.05),new ue({color:L.n4}));I.position.set(g/(o-1)*e,0,.03),I.userData={h:E,i:g},r.add(I),x.push(I)}let d=Xs(1,.9,1);r.add(d);let v=pd("CCJ \xB7 CAMECO CORPORATION",6.4,.95,"URANIUM \xB7 SASKATOON, SASKATCHEWAN");v.position.set(3.2,n+.95,.05),r.add(v);let y=pd("ILLUSTRATIVE \xB7 NOT REAL PRICES",4.6,.45);y.position.set(e-2.3,-.5,.05),r.add(y);let _=new ae;_.position.set(e-1.6,n+1.9,.3),_.scale.setScalar(.5),r.add(_);{let g=new ce;for(let E=0;E<3;E++){let I=[];for(let T=0;T<64;T++){let C=T/64*Math.PI*2;I.push([Math.cos(C)*2.1,Math.sin(C)*.7,0])}let w=new Sn(0,0,E*Math.PI/3);g.poly(I.map(T=>ke(...T).applyEuler(w).toArray()),.6,!0)}g.solid(new Lr(.35,1),L.royal,.6),_.add(g.build(!0))}let b=Xs(3,.5,1);_.add(b);let S=11;return{scene:i,cam:t,hfov:66,caption:"Cameco (CCJ) \xB7 illustrative chart, not real prices",update(g){let E=g%S,I=Mi(.6,6.5,E),w=Math.max(2,Math.floor(I*(o-1))+1),T=1-Mi(10,10.9,E);f.setDrawRange(0,w),m.setDrawRange(0,(w-1)*6),u.material.color.setScalar(1).lerp(md,1-T),M.material.opacity=.4*T;for(let D of x){let F=Mi(0,.4,(I*(o-1)-D.userData.i)/6)*T;D.scale.y=Math.max(.001,D.userData.h*F),D.position.y=D.scale.y/2}let C=d.geometry.attributes.position.array,R=h[w-1];C[0]=R.x,C[1]=R.y,C[2]=.05,d.geometry.attributes.position.needsUpdate=!0,d.material.opacity=T,_.rotation.set(g*.3,g*.5,0);let A=b.geometry.attributes.position.array;for(let D=0;D<3;D++){let F=g*2.2+D*2.1,B=ke(Math.cos(F)*2.1,Math.sin(F)*.7,0).applyEuler(new Sn(0,0,D*Math.PI/3));A[D*3]=B.x,A[D*3+1]=B.y,A[D*3+2]=B.z}b.geometry.attributes.position.needsUpdate=!0,t.position.set(6.5+Math.sin(g*.15)*1.5,5+Math.sin(g*.11)*.5,21),t.lookAt(7.6,4.6,0)}}}function ay(){let i=qs(660544,80,700),t=new Ge(45,1.6,.2,5e3);i.add(Mh(396328,1912701,3500)),i.fog.color.set(1385322);{let d=new ce;for(let v=0;v<12;v++){let y=-1500+v*280+Mt(v)*120,_=-900-Mt(v*2)*500,b=120+Mt(v*3)*180,S=50+Mt(v*5)*120;d.prism([[y-b,_-30],[y+b,_-30],[y+b*.8,_+30],[y-b*.8,_+30]],0,S,v%2?L.n2:L.n3,.5,S/4,.12)}i.add(d.build(!0))}let e=new ae;i.add(e);{let d=new ce;d.box(2e3,.1,2e3,0,-.06,0,793170,0),gd(d,-400,400,-400,400,5,.01,.1,5,.22);for(let v=0;v<60;v++){let y=-400+Mt(v*3.7)*800,_=-120+Mt(v*1.9)*160,b=.6+Mt(v)*2.4;Math.abs(_)<9||d.prism(Array.from({length:6},(S,g)=>[y+Math.cos(g*1.05+v)*b,_+Math.sin(g*1.05+v)*b*.8]),0,b*.6,L.n3,.6)}e.add(d.build(!0))}let n=new ae;n.rotation.y=Math.PI,i.add(n);let s=new ae;n.add(s);let r=d=>d.rotateZ(Math.PI/2);{let d=new ce,v=(y,_,b,S)=>[[y,b,-_*.3],[y,b,_*.3],[y,(b+S)/2,_/2],[y,S,_*.22],[y,S,-_*.22],[y,(b+S)/2,-_/2]];ii(d,[v(-6.6,2.4,4.6,5.4),v(-4,4.6,4,6.5),v(0,5.2,3.9,7),v(3.6,4.6,4,6.6),v(6.2,2.8,4.3,5.6),v(7.1,1.4,4.6,5.1)],L.n3,{op:0,ringOps:[.85,.4,.55,.4,.6,.9],verts:[0,1,2,3,4,5],vop:.85,capA:!0,capB:!0});for(let y of[-3,-1.2,.6,2.4]){let _=v(y,5.15,3.95,6.98);d.poly([_[2],_[3],_[4],_[5]],.45)}d.box(3.2,.08,1.6,.4,7.02,0,L.royal,.85),d.solid(new Nn(.85,18,12).scale(1.2,.75,1).translate(6.4,4.05,0),L.n2,.85,40);for(let y of[-.38,.38])d.solid(r(new rn(.1,.12,2.2,10)).translate(7.8,3.95,y),L.n2,.85);d.box(.06,.32,1.1,7.13,4.95,0,L.royal,.9),d.seg([-2.6,6.8,0,-2.9,8.6,0,-2.9,8.6,0,-2.3,8.9,0],.8),d.solid(new Nn(.16,10,8).translate(-2.3,8.9,0),L.royal,.9);for(let y of[-1,1])for(let _ of[4.2,.2,-3.8])d.solid(new rn(.5,.6,.7,12).translate(_,4.05,y*2),L.n2,.8);s.add(d.build(!0))}let o=2.8,a=3.1,l=[[4.2,1],[.2,1],[-3.8,1],[4.2,-1],[.2,-1],[-3.8,-1]],c=()=>{let d=new ce;d.solid(new Nn(.34,12,10),L.n2,.85,40);let v=new ae;return v.add(d.build(!0)),n.add(v),v},h=l.map(([d,v])=>{let y=new ae,_=new ae,b=new ce,S=new ce;b.box(o,.42,.5,o/2,0,0,L.n3,.85),b.box(o*.55,.2,.62,o*.45,.25,0,L.n4,.7),y.add(b.build(!0)),S.box(a,.3,.36,a/2,0,0,L.n3,.85),S.seg([.2,.22,0,a-.4,.22,0],.5),_.add(S.build(!0));let g=new ae,E=new ce;for(let I of[-.55,0,.55])E.box(.95,.14,.18,.4*Math.cos(I),.07,.4*Math.sin(I),L.n2,.85,-I);return E.box(.4,.22,.4,-.15,.14,0,L.n3,.85),g.add(E.build(!0)),n.add(g),n.add(y,_),{up:y,lo:_,ft:g,kneeJ:c(),hip:ke(d,4,v*2),side:v,group:0}});h[0].group=0,h[2].group=0,h[4].group=0,h[1].group=1,h[3].group=1,h[5].group=1;let f=Xs(80,.6,.5,!1);n.add(f);let u=1.9,p=1.8,m=u*p/2,M=ke(0,0,0),x=ke(0,0,0);return{scene:i,cam:t,hfov:72,caption:"Six-legged strider \xB7 an original design",update(d){let v=Math.sin(d*(Math.PI*4/p))*.07;s.position.set(0,v,0),s.rotation.x=Math.sin(d*Math.PI*2/p)*.012,e.position.x=u*d%5;for(let _ of h){let b=(d/p+_.group*.5)%1,S=_.hip.clone();S.y+=v;let g=_.hip.x-.4,E=_.side*4.4,I,w;if(b<.5){let q=b/.5;I=g-m/2+m*q,w=Math.sin(q*Math.PI)*.9}else{let q=(b-.5)/.5;I=g+m/2-m*q,w=0}let T=ke(I,w+.2,E);x.subVectors(T,S);let C=Math.hypot(x.x,x.z),R=ke(x.x/C,0,x.z/C),A=Math.min(x.length(),o+a-.01),D=Math.acos(Rn((o*o+A*A-a*a)/(2*o*A),-1,1)),F=Math.atan2(x.y,C)+D,B=S.clone().addScaledVector(R,Math.cos(F)*o);B.y+=Math.sin(F)*o,B.x+=.9,_.up.position.copy(S),_.up.quaternion.setFromUnitVectors(ke(1,0,0),M.subVectors(B,S).normalize()),_.up.scale.x=B.distanceTo(S)/o,_.lo.position.copy(B),_.lo.quaternion.setFromUnitVectors(ke(1,0,0),M.subVectors(T,B).normalize()),_.lo.scale.x=T.distanceTo(B)/a,_.kneeJ.position.copy(B),_.ft.position.set(T.x,T.y-.2,T.z)}let y=f.geometry.attributes.position.array;for(let _=0;_<80;_++){let b=(d*.9+Mt(_))%1,S=h[_%6],g=((d-b*1)/p+S.group*.5)%1;if(g<.5||g>.62){y[_*3+1]=-50;continue}let E=S.hip.x-.4+m/2-u*b;y[_*3]=E+(Mt(_*3)-.5)*2*b,y[_*3+1]=.2+b*1.2,y[_*3+2]=S.side*4.4+(Mt(_*5)-.5)*2.4*b}f.geometry.attributes.position.needsUpdate=!0,t.position.set(-12+Math.sin(d*.12)*1.5,2.7,21),t.lookAt(-1.5,4.6,0)}}}function ly(){let i=qs(L.bg,30,110),t=new Ge(45,1.6,.1,600);i.add(t);let e=2,n=6,s=[],r=new ce,o=(S,g)=>[e*Math.sqrt(3)*(S+g/2),e*1.5*g],a=(S,g,E)=>Array.from({length:6},(I,w)=>{let T=Math.PI/6+w*Math.PI/3;return[S+Math.cos(T)*E,g+Math.sin(T)*E]});for(let S=-n;S<=n;S++)for(let g=Math.max(-n,-S-n);g<=Math.min(n,-S+n);g++){let[E,I]=o(S,g),w=Mt(S*7.1+g*3.3),T=w<.12&&Math.abs(S)+Math.abs(g)>2,C=T?.15:.4+Math.floor(w*3)*.35;r.prism(a(E,I,e*.96),0,C,T?ve(.5):w>.66?L.n4:w>.33?L.n3:L.n2,.5),w>.9&&!T&&(r.prism(a(E,I,e*.4),C,C+2.2,L.n4,.75),r.prism(a(E,I,e*.55),C+2.2,C+2.5,L.n3,.75)),s.push({q:S,r:g,x:E,z:I,h:C})}i.add(r.build(!0));let l=(S,g)=>s.find(E=>E.q===S&&E.r===g)||s[0],c=new ae;i.add(c);{let S=new ce;S.poly(a(0,0,e*1.6).map(([g,E])=>[g,l(0,0).h+.05,E]),.9,!0),S.poly(a(0,0,e*1.85).map(([g,E])=>[g,l(0,0).h+.05,E]),.4,!0),c.add(S.build(!0))}let h=S=>{let g=new ce;return S?ii(g,[Un(0,0,0,.55,.55,3,"y"),Un(0,1.4,0,.05,.05,3,"y")],L.white,{op:0,ringOps:[0,0],verts:[0,1,2],vop:.4}):(g.solid(new rn(.5,.6,.9,12).translate(0,.45,0),L.royal,.9),g.solid(new rn(.2,.2,.5,8).translate(0,1.1,0),L.r2,.8)),g.build(!0)},u=[[[-5,2],[-4,2],[-3,1],[-2,1],[-1,0],[0,0],[-1,1],[-2,2],[-3,2],[-4,2]],[[-3,-2],[-2,-2],[-1,-1],[0,-1],[1,-1],[0,-1],[-1,-1],[-2,-2]],[[-6,4],[-5,3],[-4,3],[-3,3],[-2,2],[-3,3],[-4,3],[-5,3]],[[5,-2],[4,-2],[3,-1],[2,-1],[1,0],[0,0],[1,-1],[2,-2],[3,-2],[4,-2]],[[3,2],[2,2],[1,1],[1,0],[2,0],[3,0],[3,1],[3,2]],[[6,-4],[5,-3],[4,-3],[3,-3],[2,-2],[3,-3],[4,-3],[5,-3]]].map((S,g)=>{let E=h(g>=3);return i.add(E),{g:E,p:S,off:g*.37}}),p=new to(400,L.bg);i.add(p.obj);let m=(S,g)=>{let E=S.p.length,I=(g/.9+S.off*E)%E,w=Math.floor(I),T=l(...S.p[w]),C=l(...S.p[(w+1)%E]),R=Mi(.15,.85,I-w);return ke(ni(T.x,C.x,R),ni(T.h,C.h,R)+Math.sin(R*Math.PI)*.8,ni(T.z,C.z,R))},M=new ae;t.add(M),M.position.set(0,0,-2);let x=S=>new Dn({color:L.white,transparent:!0,opacity:S,depthTest:!1,fog:!1}),d=(S,g)=>{let E=new Me;E.setAttribute("position",new le(S,3));let I=new Qn(E,x(g));return I.renderOrder=10,M.add(I),I},v=(S,g,E,I=40,w=0,T=Math.PI*2)=>{let C=[];for(let R=0;R<I;R++){let A=w+(T-w)*R/I,D=w+(T-w)*(R+1)/I;C.push(S+Math.cos(A)*E,g+Math.sin(A)*E,0,S+Math.cos(D)*E,g+Math.sin(D)*E,0)}return C},y=d([...v(0,0,.045),-.09,0,0,-.06,0,0,.06,0,0,.09,0,0,0,-.09,0,0,-.06,0,0,.06,0,0,.09,0],.85),_=[0,1,2].map(S=>d(v(-.12+S*.12,-.36,.045),.5)),b=[0,1,2].map(S=>d([],.95));return{scene:i,cam:t,hfov:72,caption:"Strategy map \xB7 competitive play",hud(S){let g=Math.tan(An.degToRad(t.fov/2))*2*S;M.userData.w=g,_.forEach((E,I)=>{E.position.x=0})},update(S){u.forEach(E=>{let I=m(E,S);E.g.position.copy(I),E.g.rotation.y=S*.5}),c.scale.setScalar(1+.06*Math.sin(S*3)),c.rotation.y=S*.2,p.begin();{let E=u[1],I=S%3.2/3.2;if(I<.35){let w=m(E,S-.6),T=m(E,S),C=1-I/.35;for(let R=0;R<6;R++){let A=(R-2.5)*.18;p.add(w.x+A,w.y+.4,w.z,0,T.x+A,T.y+.4,T.z,C*.9)}}}for(let E=0;E<3;E++){let I=(S+E*.8)%2.4/2.4;if(I>.2)continue;let w=m(u[E],S),T=m(u[3+E],S),C=I/.2,R=Math.min(1,C+.25);p.add(ni(w.x,T.x,C),ni(w.y,T.y,C)+.9,ni(w.z,T.z,C),.2,ni(w.x,T.x,R),ni(w.y,T.y,R)+.9,ni(w.z,T.z,R),1)}p.end(),b.forEach((E,I)=>{let w=(S*.35+I*.33)%1;E.geometry.dispose(),E.geometry=new Me,E.geometry.setAttribute("position",new le(v(-.12+I*.12,-.36,.055,30,Math.PI/2,Math.PI/2-w*Math.PI*2),3)),E.material.opacity=w>.97?1:.7}),y.scale.setScalar(1+.15*Math.max(0,Math.sin(S*6))**8);let g=.6+S*.05;t.position.set(Math.sin(g)*30,22,Math.cos(g)*30),t.lookAt(0,0,0)}}}var El={aviation:ey,baking:iy,skiing:ry,investing:oy,starwars:ay,gaming:ly};function xd(){let i={},t=e=>i[e]||(i[e]=El[e]());return{has:e=>!!El[e],caption:e=>El[e]?t(e).caption:"",prewarm:e=>{El[e]&&t(e)},render(e,n,s,r,o,a){let l=t(n),c=l.cam,h=(a?a.x0:0)*r,f=(a?a.y0:0)*o,u=Math.max(8,(a?a.x1-a.x0:1)*r),p=Math.max(8,(a?a.y1-a.y0:1)*o),m=u/p,M=An.degToRad(l.hfov||70),x=2*Math.atan(Math.tan(M/2)/m);x=Math.min(x,An.degToRad(m<.9?92:75)),c.fov=An.radToDeg(x),c.aspect=m,c.setViewOffset(u,p,-h,-f,r,o),c.updateProjectionMatrix(),l.hud&&l.hud(m),l.update(s),e.render(l.scene,c)}}}var Fe=(i,t,e)=>new G(i,t,e),Fn=i=>is(i)-_t.DOOR_Z,Tl=Fe(-.82,2.5,Jr+.12),vd=Fe(-5,2.44,Jr-1.6),cy=Fe(-2,2.4,0),hy=[[0,Fe(6.2,2.77,_t.DOOR_Z+.4),Fe(-2,2.4,_t.DOOR_Z)],[.2,Fe(2.6,2.77,_t.DOOR_Z),Fe(-6,2.55,_t.DOOR_Z)],[.34,Fe(1,2.8,_t.DOOR_Z),Fe(-.4,2.7,_t.DOOR_Z-6)],[.47,Fe(.15,2.8,50),Fe(0,2.68,40)],[.64,Fe(0,2.8,47.2),Fe(-.2,2.6,38)],[.82,Fe(-.3,2.7,Jr+.5),Fe(-3.5,2.55,Jr-1.8)],[1,Tl.clone(),vd.clone()]],_d=Fe(6.2,2.77,.4),yd=Fe(-12,2.5,-4.5),wl=.9,bh=3.8,Md=.9,Sh=wl+bh+Md,uy=1.4;function QM({root:i,stops:t,interests:e=[],onExit:n,debug:s}){mh(t);let r=t.length,o=r-1;$f(t);let a=fy(i,t),l=ud(t[0].name,t[o].name),c=new dl({antialias:!0,powerPreference:"high-performance"}),h=Math.min(window.devicePixelRatio||1,2);c.setPixelRatio(h),c.setSize(i.clientWidth,i.clientHeight),c.toneMapping=On,c.outputColorSpace=sn,c.localClippingEnabled=!0,c.domElement.className="t3-gl",i.insertBefore(c.domElement,i.firstChild);let f=new Ge(55,i.clientWidth/i.clientHeight,.12,12e3),u=Zf(),p=od(t),m=jf();p.scene.add(m.group),p.scene.add(f);let M=xd(),x=new gn(4,4,{type:wn,samples:4}),d=new te(new me(1,1),new ue({map:x.texture,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}));d.renderOrder=20,d.visible=!1,d.frustumCulled=!1,f.add(d);let v=22;function y(){let Z=2*v*Math.tan(An.degToRad(f.fov/2))*1.02;d.scale.set(Z*f.aspect,Z,1),d.position.set(0,0,-v);let X=Math.min(h,1.5);x.setSize(Math.max(4,Math.round(i.clientWidth*X)),Math.max(4,Math.round(i.clientHeight*X)))}let _={};e.forEach(Z=>{M.has(Z.id)&&(_[Z.leg]=_[Z.leg]||[]).push(Z)});let b="hall",S=0,g=0,E=!1,I=0,w=null,T=!1,C=0,R=0,A=55,D=null,F=!1,B=!1,q=!1,k=!1,z=()=>f.aspect<.9?75:60,O=Fn(0)+360;function $(){let Z=f.aspect;f.fov=Z<.9?68:55,f.updateProjectionMatrix();let X=Math.atan(Math.tan(An.degToRad(f.fov/2))*Z),J=Cn(($e.BOARD_W/2+.8)/Math.tan(X)/.66,29,62);R=$e.BOARD_Z+J,C=Math.min(R+40,37.5),A=f.fov}function ct(){let Z=f.position.z,X=Math.atan2($e.BOARD_Y-.4-1.7,Z-$e.BOARD_Z)*180/Math.PI;D=cd(Z,X,_d,yd),O=Fn(0)+360,Y(0),m.shell.visible=!0,m.inside.mySeat.visible=!0,m.group.position.z=O,p.setWell(!0)}function Y(Z){m.setDoor(Z),p.setGate(Z)}function nt(Z,X=0){b=Z,S=X,a.phase(Z)}let ot=Fe(0,0,0),ft=Fe(0,0,0);function st(Z,X){let J=0;for(;J<Z.length-2&&X>Z[J+1][0];)J++;let at=Z[Math.max(0,J-1)],H=Z[J],K=Z[J+1],tt=Z[Math.min(Z.length-1,J+2)],ut=Cn((X-H[0])/(K[0]-H[0]),0,1),pt=gt=>{let Lt=at[gt],Qt=H[gt],mt=K[gt],Wt=tt[gt],ie=ut*ut,Dt=ie*ut;return Fe(.5*(2*Qt.x+(-Lt.x+mt.x)*ut+(2*Lt.x-5*Qt.x+4*mt.x-Wt.x)*ie+(-Lt.x+3*Qt.x-3*mt.x+Wt.x)*Dt),.5*(2*Qt.y+(-Lt.y+mt.y)*ut+(2*Lt.y-5*Qt.y+4*mt.y-Wt.y)*ie+(-Lt.y+3*Qt.y-3*mt.y+Wt.y)*Dt),.5*(2*Qt.z+(-Lt.z+mt.z)*ut+(2*Lt.z-5*Qt.z+4*mt.z-Wt.z)*ie+(-Lt.z+3*Qt.z-3*mt.z+Wt.z)*Dt))};return[pt(1),pt(2)]}function St(Z){let X=Cn(Z/10,50,89),J=Cn(X/16,3.2,5.5),at=Cn(X/13,4.2,6.8),H=.5*X*J,K=.5*X*at;if(H+K>Z){let tt=Math.sqrt(2*Z/(J/X+at/X));return{D:Z,vmax:tt,ta:J*tt/X,td:at*tt/X,tc:0,total:(J+at)*tt/X}}return{D:Z,vmax:X,ta:J,td:at,tc:(Z-H-K)/X,total:J+at+(Z-H-K)/X}}function Ut(Z,X){let{vmax:J,ta:at,td:H,tc:K}=Z;if(X<=0)return 0;if(X<at)return .5*J/at*X*X;let tt=.5*J*at;if(X<at+K)return tt+J*(X-at);let ut=Math.min(X-at-K,H);return tt+J*K+J*ut-.5*J/H*ut*ut}function Rt(Z,X){let{vmax:J,ta:at,td:H,tc:K}=Z;return X<=0?0:X<at?J*X/at:X<at+K?J:Math.max(0,J*(1-(X-at-K)/H))}function wt(Z,X){let J=_[t[Z].id]||[];if(!J.length)return[];let at=X.ta+.6,H=X.total-X.td-.4,K=Math.max(Sh+uy,(H-at)/J.length);return J.map((tt,ut)=>({it:tt,at:at+ut*K+Math.max(0,(K-Sh)/2)}))}function kt(Z){if(w||b!=="ride"||Z!==I+1||Z>o)return;let X=Math.abs(Fn(Z)-Fn(I)),J=St(X);w={from:I,to:Z,p:J,t:0,plan:wt(Z,J),arriving:!1},a.card(null),a.pins(null),a.route(I,Z),a.led(`Next stop: ${t[Z].name}`)}function rt(){let Z=t[I];a.led(Z.name),a.card(I,I<o?t[I+1]:null),a.route(I,I),a.pins(p.pins(I).length?(Z.facts||[]).slice(0,p.pins(I).length):null)}let Tt=performance.now(),bt=0,ht=0,dt=0,Ft=null,Ct=0,Vt=Fe(0,0,0),Bt=u.gates.slot.clone().add(Fe(0,0,$e.GATE_Z));function Xt(Z){if(T)return;let X=Math.min(.05,(Z-Tt)/1e3);Tt=Z;let J=E?0:X;g+=J,S+=J;let at=u.scene;if(dt=0,Ft=null,b==="hall"){let K=ad(S/9);f.position.set(0,1.7,gh(C,R,K)),ft.set(0,$e.BOARD_Y-.4,$e.BOARD_Z),f.lookAt(ft),S>.4&&!a.flapped&&(u.board.flap(g),a.flapped=!0),S>2.2&&!B&&(B=!0,l.show(!0,!1,g)),S>3.4&&!k&&(k=!0,a.prompt("Board the train",()=>ge()))}else if(b==="gate"){let tt=D.tStop-.6,ut=S<=D.tStop?S:S<D.tStop+2.9?D.tStop:S-2.9,pt=D.at(ut),gt=pt.s>=D.sCut;if(!F&&S>=tt&&D.tStop<D.T&&(F=!0,l.gate({t0:g-(S-tt),slot:Bt,dir:Fe(0,-.14,-1).normalize(),up:Fe(0,1,0)})),gt)at=p.scene,f.position.copy(Wf(pt.pos)),ft.copy(Xf(pt.dir)).add(f.position);else{f.position.set(pt.pos.x,pt.pos.y,pt.pos.z+$e.Z0);let Qt=Pn((S-(D.tStop-1.4))/1.2)*(1-Pn((S-(D.tStop+2.2))/1));Vt.copy(Bt).sub(f.position).normalize(),ft.copy(pt.dir).lerp(Vt,(f.aspect<.9?.95:.5)*Qt).normalize().add(f.position)}f.lookAt(ft);let Lt=gt?gh(A,z(),Pn((pt.s-D.sCut)/Math.max(1,D.sEsc-D.sCut))):A;Math.abs(f.fov-Lt)>1e-4&&(f.fov=Lt,f.updateProjectionMatrix(),y()),u.gates.open(Ws((S-(D.tStop+1.3))/.7)),m.group.position.z=O,pt.done&&nt("platform")}if(b==="platform"||b==="board"){if(at=p.scene,b==="platform"){let ut=Cn((S-2.3)/8.6,0,1);O=Fn(0)+360*Math.pow(1-ut,3);let pt=O;f.position.copy(_d);let gt=Fe(1.2,2.1,70),Lt=Pn((S-1.7)/1.6);ot.lerpVectors(yd,gt,Lt),ot.lerp(cy,Pn((22-pt)/34)),f.lookAt(ot),S>2.3+8.6+.2&&Y(Ws((S-2.3-8.6-.2)/1.2)),S>2.3+8.6+1.5&&!q&&(q=!0,a.prompt("Take your seat",()=>ne()))}else{O=Fn(0),Y(S<4?1:1-Ws((S-5.2)/1));let K=Pn(S/6.4),[tt,ut]=st(hy,K);m.shell.visible=K<.5,m.inside.mySeat.visible=K<.9,f.position.set(tt.x,tt.y,tt.z+O),f.lookAt(ut.x,ut.y,ut.z+O),S>6.6&&(nt("ride"),p.setWell(!1),I=0,a.led(`Next stop: ${t[1].name}`),a.rideIn(),V=E?1/0:g+1.4)}m.group.position.z=O}if(b==="ride"){at=p.scene,!w&&I===0&&g>=V&&(V=1/0,kt(1));let K=0;if(w){w.t+=J;let ut=Ut(w.p,w.t);K=Rt(w.p,w.t),O=Fn(w.from)-ut,w.p.total-w.t<5&&!w.arriving&&(w.arriving=!0,a.led(`Now arriving: ${t[w.to].name}`));for(let gt of w.plan){let Lt=w.t-gt.at;Lt<-1.5&&!gt.warm&&(gt.warm=!0,M.prewarm(gt.it.id)),Lt>=0&&Lt<Sh&&(Ft=gt.it.id,Ct=Lt,dt=Pn(Lt/wl)*(1-Pn((Lt-wl-bh)/Md)))}w.t>=w.p.total&&(I=w.to,O=Fn(I),w=null,rt())}a.icap(Ft&&Ct>.5&&Ct<wl+bh+.2?e.find(ut=>ut.id===Ft):null),m.group.position.z=O,m.shell.visible=!1,m.inside.mySeat.visible=!1,f.position.set(Tl.x,Tl.y,Tl.z+O),ot.copy(vd),ot.z+=O;let tt=Math.abs(O-Fn(0));ot.y+=1.5*Ws((tt-60)/160)*(1-Ws((tt-380)/260)),f.lookAt(ot),a.speed(K)}m.inside.update(g),at===u.scene?u.update(g,J):p.update(g,J,f);function H(){return i.clientWidth>i.clientHeight?{x0:.11,y0:.05,x1:.7,y1:.58}:{x0:0,y0:.2,x1:1,y1:.56}}if(Ft&&dt>.001?(c.setRenderTarget(x),M.render(c,Ft,Ct+.8,x.width,x.height,H()),c.setRenderTarget(null),d.visible=!0,d.material.opacity=dt):d.visible=!1,c.render(at,f),(b==="hall"||b==="gate"||b==="platform"||b==="board")&&(f.updateMatrixWorld(),l.update(f,g),l.visible()&&(c.autoClear=!1,c.clearDepth(),c.render(l.scene,f),c.autoClear=!0)),b==="ride"&&!w&&a.pinsOn()){let K=i.clientWidth,tt=i.clientHeight;a.placePins(p.pins(I).map(ut=>(Vt.copy(ut).project(f),Vt.z<1&&Math.abs(Vt.x)<.96&&Math.abs(Vt.y)<.92?[(Vt.x+1)/2*K,(1-Vt.y)/2*tt]:null)))}ht++,!E&&ht>30&&(X>.034?bt++:bt=Math.max(0,bt-1),bt>40&&h>1&&(h=Math.max(1,h-.25),c.setPixelRatio(h),y(),bt=0)),At=requestAnimationFrame(Xt)}let V=1/0;function ge(){b==="hall"&&(a.prompt(null),ct(),nt("gate"))}function ne(){b==="platform"&&(a.prompt(null),l.show(!1,!1,g),nt("board"))}function $t(){b==="ride"&&!w&&I<o&&kt(I+1)}let Et=0,Ee=0;function qt(Z){if(b==="ride"){if(Z.preventDefault(),w||performance.now()<Ee){Et=0;return}Et+=Z.deltaY*(Z.deltaMode===1?16:1),Et>60?(Et=0,Ee=performance.now()+900,$t()):Et<0&&(Et=0)}}i.addEventListener("wheel",qt,{passive:!1});let Jt=null,U=null;i.addEventListener("touchstart",Z=>{let X=Z.touches[0];U=X.clientX,Jt=X.clientY},{passive:!0}),i.addEventListener("touchend",Z=>{if(U==null||b!=="ride")return;if(Z.target&&Z.target.closest&&Z.target.closest("button,a,.t3-card")){U=Jt=null;return}let X=Z.changedTouches[0],J=X.clientX-U,at=X.clientY-Jt;U=Jt=null,(Math.abs(J)>Math.abs(at)?-J:-at)>50&&$t()},{passive:!0});function P(Z){if(Z.key==="Escape"){Z.preventDefault(),lt();return}let X=Z.target&&Z.target.closest&&Z.target.closest("button,a");b==="ride"?["ArrowRight","ArrowDown","PageDown"," "].includes(Z.key)&&!(X&&Z.key===" ")&&(Z.preventDefault(),$t()):Z.key==="Enter"&&!X&&(b==="hall"&&k?(Z.preventDefault(),ge()):b==="platform"&&q&&(Z.preventDefault(),ne()))}i.addEventListener("keydown",P);function Q(){let Z=i.clientWidth,X=i.clientHeight;f.aspect=Z/X,c.setSize(Z,X),b==="hall"||b==="gate"?$():(f.fov=z(),f.updateProjectionMatrix()),y()}window.addEventListener("resize",Q);function yt(){Tt=performance.now()}document.addEventListener("visibilitychange",yt),a.on({next:$t,exit:()=>lt(),ledText:Z=>m.inside.setLed(Z)});function lt(){n&&n()}if($(),y(),f.position.set(0,1.7,C),f.lookAt(0,$e.BOARD_Y,$e.BOARD_Z),a.phase("hall"),s){window.__dbg={world:p,hall:u,train:m},window.__trainInfo=()=>({calls:c.info.render.calls,tris:c.info.render.triangles,lines:c.info.render.lines,pr:c.getPixelRatio()});let[Z,X,J]=s.split(":"),at=parseFloat(X)||0;E=!0,g=at+3;let H=()=>{f.fov=z(),f.updateProjectionMatrix(),y()};if(Z==="hall")nt("hall",at),at>2.2&&(B=!0,l.show(!0,!0,g)),at>3.4&&(k=!0,a.prompt("Board the train",()=>ge(),!0));else if(Z==="gate")f.position.set(0,1.7,R),B=!0,l.show(!0,!0,g),ct(),nt("gate",at);else if(Z==="platform")B=!0,l.show(!0,!0,g),ct(),H(),nt("platform",at);else if(Z==="board")H(),nt("board",at);else if(Z==="vig"||Z==="ride"||Z==="station"){H(),nt("ride"),a.rideIn();let K=parseInt(J||"1",10);if(Z==="station")I=K,O=Fn(K),rt();else{I=K-1;let tt=St(Math.abs(Fn(K)-Fn(K-1)));if(w={from:K-1,to:K,p:tt,t:at,plan:wt(K,tt),arriving:!1},Z==="vig"){let ut=w.plan[parseInt(s.split(":")[3]||"0",10)]||w.plan[0];ut&&(w.t=ut.at+at)}a.led(`Next stop: ${t[K].name}`),a.route(K-1,K)}}u.board.flap(-10),a.flapped=!0}let At=requestAnimationFrame(Xt);return setTimeout(()=>{try{i.focus({preventScroll:!0})}catch{i.focus()}},50),function(){T=!0,cancelAnimationFrame(At),window.removeEventListener("resize",Q),document.removeEventListener("visibilitychange",yt),i.removeEventListener("wheel",qt),i.removeEventListener("keydown",P),x.dispose(),c.dispose(),c.forceContextLoss&&c.forceContextLoss(),a.destroy()}}function Re(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n}function fy(i,t){let e=t.length-1,n={},s=Re("div","t3-ui");i.appendChild(s);let r=Re("div","t3-top"),o=Re("div","t3-led");o.setAttribute("aria-live","polite");let a=Re("div","t3-ledin");o.appendChild(a);let l=Re("button","t3-exit","Back to the site");l.type="button",l.addEventListener("click",()=>n.exit()),r.append(o,l),s.appendChild(r);let c=Re("button","t3-prompt");c.type="button",s.appendChild(c);let h=null;c.addEventListener("click",()=>h&&h());let f=Re("div","t3-pins");s.appendChild(f);let u=Re("div","t3-card");s.appendChild(u);let p=Re("div","t3-route");p.setAttribute("aria-hidden","true");let m=t.map(w=>{let T=Re("span","t3-stop");return T.innerHTML=`<i></i><span>${w.name}</span>`,p.appendChild(T),T});s.appendChild(p);let M=Re("div","t3-rhint","Scroll, swipe or press \u2192 for the next stop");s.appendChild(M);let x=Re("div","t3-spd");x.innerHTML="<b>0</b><span>km/h</span>",s.appendChild(x);let d=Re("div","t3-icap");d.innerHTML="<span></span><p></p>",s.appendChild(d);let v=Re("div","t3-fade");s.appendChild(v);let y=[],_=[],b=null,S=null,g=null;function E(w){if(!b||b[w]){y[w]&&y[w].classList.add("pulse");return}b[w]=!0,y[w]&&y[w].classList.add("done"),_[w]&&(_[w].classList.add("open"),_[w].setAttribute("aria-expanded","true"));let T=b.filter(Boolean).length;S&&(S.textContent=T===b.length?"All found":`${T} of ${b.length} found`)}return{flapped:!1,on(w){Object.assign(n,w)},phase(w){i.setAttribute("data-phase",w)},prompt(w,T){if(h=T||null,!w){c.classList.remove("in");return}c.textContent=w,c.classList.add("in"),setTimeout(()=>{try{c.focus({preventScroll:!0})}catch{}},60)},fade(w){v.classList.toggle("in",w)},rideIn(){i.setAttribute("data-phase","ride")},led(w){n.ledText&&n.ledText(w),a.textContent=w,o.classList.remove("in"),o.offsetWidth,o.classList.add("in")},speed(w){x.firstChild.textContent=Math.round(w*3.6),x.classList.toggle("in",w>1)},route(w,T){m.forEach((C,R)=>{C.classList.toggle("here",R===w&&w===T),C.classList.toggle("past",R<Math.min(w,T)||w===T&&R<w),C.classList.toggle("to",R===T&&w!==T)}),p.classList.add("in")},icap(w){let T=w?w.id:null;if(T!==g){if(g=T,!w){d.classList.remove("in");return}d.firstChild.textContent=w.h,d.lastChild.textContent=w.t,d.classList.add("in")}},card(w,T){if(w==null){u.classList.remove("in");return}M.style.visibility=T?"":"hidden";let C=t[w],R=C.facts||[];if(u.innerHTML="",u.appendChild(Re("p","t3-k",C.kick)),u.appendChild(Re("h2","",C.h||C.name)),_=[],b=R.length?R.map(()=>!1):null,S=null,R.length){let D=Re("div","t3-fhead");D.appendChild(Re("span","","Tap the numbers out the window")),S=Re("b","",`0 of ${R.length} found`),D.appendChild(S),u.appendChild(D);let F=Re("ol","t3-facts");R.forEach(([B,q],k)=>{let z=Re("li"),O=Re("button","t3-fact");O.type="button",O.setAttribute("aria-expanded","false"),O.innerHTML=`<em>${k+1}</em><strong></strong>${q?"<span></span>":""}`,O.querySelector("strong").textContent=B,q&&(O.querySelector("span").textContent=q),O.addEventListener("click",()=>E(k)),z.appendChild(O),F.appendChild(z),_.push(O)}),u.appendChild(F)}else if(C.chips&&C.chips.length){let D=Re("div","t3-chips");C.chips.forEach(F=>D.appendChild(Re("span","",F))),u.appendChild(D)}let A=Re("div","t3-btns");if(C.go&&C.go[2]){let D=Re("a","t3-btn ghost",C.go[0]);D.href=C.go[1],D.target="_blank",D.rel="noopener",A.appendChild(D)}if(T){let D=Re("button","t3-btn solid",`Next stop: ${T.name} \u2192`);D.type="button",D.addEventListener("click",()=>n.next()),A.appendChild(D)}else{let D=Re("button","t3-btn solid","Back to the site");D.type="button",D.addEventListener("click",()=>n.exit()),A.appendChild(D)}u.appendChild(A),u.classList.remove("in"),u.offsetWidth,u.classList.add("in")},pins(w){if(f.innerHTML="",y=[],!w){f.classList.remove("in");return}w.forEach(([T],C)=>{let R=Re("button","t3-pin",String(C+1));R.type="button",R.setAttribute("aria-label",`Show ${T}`),R.addEventListener("click",()=>E(C)),f.appendChild(R),y.push(R)}),f.classList.add("in")},pinsOn(){return y.length>0},placePins(w){y.forEach((T,C)=>{let R=w[C];if(!R){T.style.visibility="hidden";return}T.style.visibility="",T.style.transform=`translate(${R[0].toFixed(1)}px, ${R[1].toFixed(1)}px)`})},destroy(){s.remove()}}}export{QM as start};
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
