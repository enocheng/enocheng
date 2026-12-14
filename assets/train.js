var wa="187";var mu=0,pc=1,gu=2;var Gr=1,xu=2,Ws=3,ki=0,Ke=1,rn=2,rs=0,Vi=1,kr=2,mc=3,gc=4,_u=5;var os=100,yu=101,vu=102,Mu=103,Su=104,bu=200,Eu=201,Tu=202,wu=203,xc=204,_c=205,Au=206,Ru=207,Cu=208,Pu=209,Iu=210,Lu=211,Du=212,Nu=213,Ou=214,Go=0,ko=1,Vo=2,Ps=3,Wo=4,Xo=5,qo=6,Yo=7,yc=0,Uu=1,Fu=2,Ln=0,vc=1,Mc=2,Sc=3,bc=4,Ec=5,Tc=6,wc=7;var Ac=300,as=301,Xs=302,Aa=303,Ra=304,Is=1e3,jn=1001,Zo=1002,sn=1003,Bu=1004;var Vr=1005;var gn=1006,Ca=1007;var Mi=1008;var wn=1009,Rc=1010,Cc=1011,qs=1012,Pa=1013,kn=1014,Vn=1015,Wn=1016,Ia=1017,La=1018,ls=1020,Pc=35902,Ic=35899,Lc=1021,Dc=1022,Xn=1023,mi=1026,Si=1027,Nc=1028,Da=1029,Wi=1030,Na=1031;var Oa=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Ua=35840,Fa=35841,Ba=35842,za=35843,Ha=36196,Ga=37492,ka=37496,Va=37488,Wa=37489,Zr=37490,Xa=37491,qa=37808,Ya=37809,Za=37810,$a=37811,Ja=37812,Ka=37813,Qa=37814,ja=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,ll=36495,cl=36283,hl=36284,$r=36285,ul=36286;var dr=2300,$o=2301,zo=2302,nc=2303,ic=2400,sc=2401,rc=2402;var zu=3200;var Oc=0,Hu=1,bi="",ln="srgb",pr="srgb-linear",mr="linear",Ee="srgb";var Ho=7680;var Gu=519,ku=512,Vu=513,Wu=514,Uc=515,Xu=516,qu=517,Fc=518,Bc=519,zc=35044;var Hc="300 es",Cn=2e3,gr=2001;function vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Md(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yu(){let i=xr("canvas");return i.style.display="block",i}var Ph={},Ls=null;function _r(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function Zu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=Zu(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Zu(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function cr(...i){let t=i.join(" ");t in Ph||(Ph[t]=!0,Yt(...i))}function $u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ju={[Go]:Go,[Vo]:qo,[Wo]:Wo,[Ps]:Xo,[ko]:ko,[qo]:Vo,[Yo]:Yo,[Xo]:Ps},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ih=1234567,Rs=Math.PI/180,Ds=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Gc(i,t){return(i%t+t)%t}function Sd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bd(i,t,e){return i!==t?(e-i)/(t-i):0}function hr(i,t,e){return(1-e)*i+e*t}function Ed(i,t,e,n){return hr(i,t,1-Math.exp(-e*n))}function Td(i,t=1){return t-Math.abs(Gc(i,t*2)-t)}function wd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ad(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cd(i,t){return i+Math.random()*(t-i)}function Pd(i){return i*(.5-Math.random())}function Id(i){i!==void 0&&(Ih=i);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ld(i){return i*Rs}function Dd(i){return i*Ds}function Nd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Od(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ud(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vc(i,t){if(t.constructor===Float32Array)return i;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wc(i,t){if(t.constructor===Float32Array)return i;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dn={DEG2RAD:Rs,RAD2DEG:Ds,generateUUID:Ei,clamp:ue,euclideanModulo:Gc,mapLinear:Sd,inverseLerp:bd,lerp:hr,damp:Ed,pingpong:Td,smoothstep:wd,smootherstep:Ad,randInt:Rd,randFloat:Cd,randFloatSpread:Pd,seededRandom:Id,degToRad:Ld,radToDeg:Dd,isPowerOfTwo:Nd,ceilPowerOfTwo:Od,floorPowerOfTwo:kc,setQuaternionFromProperEuler:Ud,normalize:Wc,denormalize:Vc},Jc=class Jc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jc.prototype.isVector2=!0;var xt=Jc,Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+f*_;m<0&&(u=-u,p=-p,g=-g,_=-_,m=-m);let d=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);d=Math.sin(d*y)/v,a=Math.sin(a*y)/v,l=l*d+u*a,c=c*d+p*a,h=h*d+g*a,f=f*d+_*a}else{l=l*d+u*a,c=c*d+p*a,h=h*d+g*a,f=f*d+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-a*p,t[e+2]=c*g+h*p+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kc=class Kc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Il.copy(this).projectOnVector(t),this.sub(Il)}reflect(t){return this.sub(Il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kc.prototype.isVector3=!0;var W=Kc,Il=new W,Lh=new Pn,Qc=class Qc{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],y=s[1],v=s[4],M=s[7],T=s[2],S=s[5],x=s[8];return r[0]=o*_+a*y+l*T,r[3]=o*m+a*v+l*S,r[6]=o*d+a*M+l*x,r[1]=c*_+h*y+f*T,r[4]=c*m+h*v+f*S,r[7]=c*d+h*M+f*x,r[2]=u*_+p*y+g*T,r[5]=u*m+p*v+g*S,r[8]=u*d+p*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qc.prototype.isMatrix3=!0;var ee=Qc,Ll=new ee,Dh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var pe=Fd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,Jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{us===void 0&&(us=xr("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bd=0,Ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var zd=0,Nl=new W,xn=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=gn,o=Mi,a=Xn,l=wn,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ei(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Ac;xn.DEFAULT_ANISOTROPY=1;var jc=class jc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(p+1)/2,T=(d+1)/2,S=(h+u)/4,x=(f+_)/4,b=(g+m)/4;return v>M&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jc.prototype.isVector4=!0;var Ge=jc,Ko=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ta=class Ta{constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,g,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ta().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,g=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,_=c*f;e[0]=u+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,g=a*h,_=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hd,t,Gd)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ci.crossVectors(n,Mn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ci.crossVectors(n,Mn)),Ci.normalize(),oo.crossVectors(Mn,Ci),s[0]=Ci.x,s[4]=oo.x,s[8]=Mn.x,s[1]=Ci.y,s[5]=oo.y,s[9]=Mn.y,s[2]=Ci.z,s[6]=oo.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],y=n[3],v=n[7],M=n[11],T=n[15],S=s[0],x=s[4],b=s[8],D=s[12],A=s[1],w=s[5],R=s[9],F=s[13],E=s[2],I=s[6],O=s[10],N=s[14],B=s[3],V=s[7],G=s[11],Y=s[15];return r[0]=o*S+a*A+l*E+c*B,r[4]=o*x+a*w+l*I+c*V,r[8]=o*b+a*R+l*O+c*G,r[12]=o*D+a*F+l*N+c*Y,r[1]=h*S+f*A+u*E+p*B,r[5]=h*x+f*w+u*I+p*V,r[9]=h*b+f*R+u*O+p*G,r[13]=h*D+f*F+u*N+p*Y,r[2]=g*S+_*A+m*E+d*B,r[6]=g*x+_*w+m*I+d*V,r[10]=g*b+_*R+m*O+d*G,r[14]=g*D+_*F+m*N+d*Y,r[3]=y*S+v*A+M*E+T*B,r[7]=y*x+v*w+M*I+T*V,r[11]=y*b+v*R+M*O+T*G,r[15]=y*D+v*F+M*N+T*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15],y=l*p-c*u,v=a*p-c*f,M=a*u-l*f,T=o*p-c*h,S=o*u-l*h,x=o*f-a*h;return e*(_*y-m*v+d*M)-n*(g*y-m*T+d*S)+s*(g*v-_*T+d*x)-r*(g*M-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],y=e*a-n*o,v=e*l-s*o,M=e*c-r*o,T=n*l-s*a,S=n*c-r*a,x=s*c-r*l,b=h*_-f*g,D=h*m-u*g,A=h*d-p*g,w=f*m-u*_,R=f*d-p*_,F=u*d-p*m,E=y*F-v*R+M*w+T*A-S*D+x*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return t[0]=(a*F-l*R+c*w)*I,t[1]=(s*R-n*F-r*w)*I,t[2]=(_*x-m*S+d*T)*I,t[3]=(u*S-f*x-p*T)*I,t[4]=(l*A-o*F-c*D)*I,t[5]=(e*F-s*A+r*D)*I,t[6]=(m*M-g*x-d*v)*I,t[7]=(h*x-u*M+p*v)*I,t[8]=(o*R-a*A+c*b)*I,t[9]=(n*A-e*R-r*b)*I,t[10]=(g*S-_*M+d*y)*I,t[11]=(f*M-h*S-p*y)*I,t[12]=(a*D-o*w-l*b)*I,t[13]=(e*w-n*D+s*b)*I,t[14]=(_*v-g*T-m*y)*I,t[15]=(h*T-f*v+u*y)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,g=r*f,_=o*h,m=o*f,d=a*f,y=l*c,v=l*h,M=l*f,T=n.x,S=n.y,x=n.z;return s[0]=(1-(_+d))*T,s[1]=(p+M)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(p-M)*S,s[5]=(1-(u+d))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+v)*x,s[9]=(m-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=fs.set(s[0],s[1],s[2]).length(),a=fs.set(s[4],s[5],s[6]).length(),l=fs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Fn.copy(this);let c=1/o,h=1/a,f=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,e.setFromRotationMatrix(Fn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Cn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Cn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===gr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Cn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Cn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===gr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ta.prototype.isMatrix4=!0;var Ce=Ta,fs=new W,Fn=new Ce,Hd=new W(0,0,0),Gd=new W(1,1,1),Ci=new W,oo=new W,Mn=new W,Oh=new Ce,Uh=new Pn,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kd=0,Fh=new W,ds=new Pn,ci=new Ce,ao=new W,tr=new W,Vd=new W,Wd=new Pn,Bh=new W(1,0,0),zh=new W(0,1,0),Hh=new W(0,0,1),Gh={type:"added"},Xd={type:"removed"},ps={type:"childadded",child:null},Ol={type:"childremoved",child:null},_n=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Gn,n=new Pn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ee}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(zh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(zh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(tr,ao,this.up):ci.lookAt(ao,tr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ci),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gh),ps.child=t,this.dispatchEvent(ps),ps.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gh),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,Vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_n.DEFAULT_UP=new W(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var te=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},qd={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Gc(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ul(o,r,t+1/3),this.g=Ul(o,r,t),this.b=Ul(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return pe.workingToColorSpace(fn.copy(this),t),Math.round(ue(fn.r*255,0,255))*65536+Math.round(ue(fn.g*255,0,255))*256+Math.round(ue(fn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=ln){pe.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(lo);let n=hr(Pi.h,lo.h,e),s=hr(Pi.s,lo.s,e),r=hr(Pi.l,lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Jt;Jt.NAMES=Ku;var gi=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xi=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new W,hi=new W,Fl=new W,ui=new W,ms=new W,gs=new W,kh=new W,Bl=new W,zl=new W,Hl=new W,Gl=new Ge,kl=new Ge,Vl=new Ge,Qn=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),hi.subVectors(n,e),Fl.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(hi),l=Bn.dot(Fl),c=hi.dot(hi),h=hi.dot(Fl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gl.setScalar(0),kl.setScalar(0),Vl.setScalar(0),Gl.fromBufferAttribute(t,e),kl.fromBufferAttribute(t,n),Vl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gl,r.x),o.addScaledVector(kl,r.y),o.addScaledVector(Vl,r.z),o}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),hi.subVectors(t,e),Bn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,n),gs.subVectors(r,n),Bl.subVectors(t,n);let l=ms.dot(Bl),c=gs.dot(Bl);if(l<=0&&c<=0)return e.copy(n);zl.subVectors(t,s);let h=ms.dot(zl),f=gs.dot(zl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ms,o);Hl.subVectors(t,r);let p=ms.dot(Hl),g=gs.dot(Hl);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(gs,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return kh.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(kh,a);let d=1/(m+_+u);return o=_*d,a=u*d,e.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),ho.subVectors(this.max,er),xs.subVectors(t.a,er),_s.subVectors(t.b,er),ys.subVectors(t.c,er),Ii.subVectors(_s,xs),Li.subVectors(ys,_s),Qi.subVectors(xs,ys);let e=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Qi.z,Qi.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Qi.z,0,-Qi.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Qi.y,Qi.x,0];return!Wl(e,xs,_s,ys,ho)||(e=[1,0,0,0,1,0,0,0,1],!Wl(e,xs,_s,ys,ho))?!1:(uo.crossVectors(Ii,Li),e=[uo.x,uo.y,uo.z],Wl(e,xs,_s,ys,ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new W,new W,new W,new W,new W,new W,new W,new W],zn=new W,co=new Ni,xs=new W,_s=new W,ys=new W,Ii=new W,Li=new W,Qi=new W,er=new W,ho=new W,uo=new W,ji=new W;function Wl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ji.fromArray(i,r);let a=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $e=new W,fo=new xt,Yd=0,nn=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?fl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wc(t,this.array)}};var vr=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mr=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zd=new Ni,nr=new W,Xl=new W,Oi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Xl)),this.expandByPoint(nr.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$d=0,Rn=new Ce,ql=new _n,vs=new W,Sn=new Ni,ir=new Ni,en=new W,me=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?Mr:vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Sn.min,ir.min),Sn.expandByPoint(en),en.addVectors(Sn.max,ir.max),Sn.expandByPoint(en)):(Sn.expandByPoint(ir.min),Sn.expandByPoint(ir.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(vs.fromBufferAttribute(t,c),en.add(vs)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new W,l[D]=new W;let h=new W,f=new W,u=new W,p=new xt,g=new xt,_=new xt,m=new W,d=new W;function y(D,A,w){c[D]=c[A]=c[w]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),p.fromBufferAttribute(r,D),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,w),f.sub(h),u.sub(h),g.sub(p),_.sub(p);let R=1/(g.x*_.y-_.x*g.y);isFinite(R)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(R),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(R),a[D].add(m),a[A].add(m),a[w].add(m),l[D].add(d),l[A].add(d),l[w].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,A=v.length;D<A;++D){let w=v[D],R=w.start,F=w.count;for(let E=R,I=R+F;E<I;E+=3)y(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let M=new W,T=new W,S=new W,x=new W;function b(D){S.fromBufferAttribute(s,D),x.copy(S);let A=a[D];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),T.crossVectors(x,A);let R=T.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,R)}for(let D=0,A=n.count;D<A;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)u[g++]=c[p++]}return new nn(u,h,f)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zc,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Vh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new W,Sr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wc(t,this.data.array)}},Yl=new W,Jd=new W,Kd=new ee,Hn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yl.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kd.getNormalMatrix(t),s=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qd=0,ni=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=Vi,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=_c,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fs=class extends ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ms,sr=new W,Ss=new W,bs=new W,Es=new xt,rr=new xt,Qu=new Ce,po=new W,or=new W,mo=new W,Wh=new xt,Zl=new xt,Xh=new xt,br=class extends _n{constructor(t=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jo(e,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Sr(n,3,0,!1)),Ms.setAttribute("uv",new Sr(n,2,3,!1))}this.geometry=Ms,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),Qu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;go(po.set(-.5,-.5,0),bs,o,Ss,s,r),go(or.set(.5,-.5,0),bs,o,Ss,s,r),go(mo.set(.5,.5,0),bs,o,Ss,s,r),Wh.set(0,0),Zl.set(1,0),Xh.set(1,1);let a=t.ray.intersectTriangle(po,or,mo,!1,sr);if(a===null&&(go(or.set(-.5,.5,0),bs,o,Ss,s,r),Zl.set(0,1),a=t.ray.intersectTriangle(po,mo,or,!1,sr),a===null))return;let l=t.ray.origin.distanceTo(sr);l<t.near||l>t.far||e.push({distance:l,point:sr.clone(),uv:Qn.getInterpolation(sr,po,or,mo,Wh,Zl,Xh,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function go(i,t,e,n,s,r){Es.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(rr.x=r*Es.x-s*Es.y,rr.y=s*Es.x+r*Es.y):rr.copy(Es),i.copy(t),i.x+=rr.x,i.y+=rr.y,i.applyMatrix4(Qu)}var di=new W,$l=new W,xo=new W,_o=new W,ns=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$l.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),_o.copy(this.origin).sub($l);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xo),a=_o.dot(this.direction),l=-_o.dot(xo),c=_o.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($l).addScaledVector(xo,u),p}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,d=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(h),x,b,D,A,w,R,F,E,I,O,N,B;if(M>=T&&M>=S?(D=l,R=f,I=g,B=d,l>=0?(x=c,b=h,A=u,w=p,F=_,E=m,O=y,N=v):(x=h,b=c,A=p,w=u,F=m,E=_,O=v,N=y)):T>=S?(D=c,R=u,I=_,B=y,c>=0?(x=h,b=l,A=p,w=f,F=m,E=g,O=v,N=d):(x=l,b=h,A=f,w=p,F=g,E=m,O=d,N=v)):(D=h,R=p,I=m,B=v,h>=0?(x=l,b=c,A=f,w=u,F=g,E=_,O=d,N=y):(x=c,b=l,A=u,w=f,F=_,E=g,O=y,N=d)),D===0)return null;let V=x/D,G=b/D,Y=1/D,Q=A-V*R,at=w-G*R,z=F-V*I,nt=E-G*I,ft=O-V*B,gt=N-G*B,dt=ft*nt-gt*z,Ut=Q*gt-at*ft,Qt=z*at-nt*Q;if(s){if(dt<0||Ut<0||Qt<0)return null}else if((dt<0||Ut<0||Qt<0)&&(dt>0||Ut>0||Qt>0))return null;let Wt=dt+Ut+Qt;if(Wt===0)return null;let qt=Y*(dt*R+Ut*I+Qt*B);return(Wt>0?qt<0:qt>0)?null:this.at(qt/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qh=new Ce,ts=new ns,yo=new Oi,Yh=new W,vo=new W,Mo=new W,So=new W,Jl=new W,bo=new W,Zh=new W,Eo=new W,oe=class extends _n{constructor(t=new me,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Jl.fromBufferAttribute(f,t),o?bo.addScaledVector(Jl,h):bo.addScaledVector(Jl.sub(e),h))}e.add(bo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(yo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(yo,Yh)===null||ts.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&(qh.copy(r).invert(),ts.copy(t.ray).applyMatrix4(qh),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,T=v;M<T;M+=3){let S=a.getX(M),x=a.getX(M+1),b=a.getX(M+2);s=To(this,d,t,n,c,h,f,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=To(this,o,t,n,c,h,f,y,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,T=v;M<T;M+=3){let S=M,x=M+1,b=M+2;s=To(this,d,t,n,c,h,f,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let y=m,v=m+1,M=m+2;s=To(this,o,t,n,c,h,f,y,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jd(i,t,e,n,s,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ki,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:i}}function To(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,vo),i.getVertexPosition(l,Mo),i.getVertexPosition(c,So);let h=jd(i,t,e,n,vo,Mo,So,Zh);if(h){let f=new W;Qn.getBarycoord(Zh,vo,Mo,So,f),s&&(h.uv=Qn.getInterpolatedAttribute(s,a,l,c,f,new xt)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,a,l,c,f,new xt)),o&&(h.normal=Qn.getInterpolatedAttribute(o,a,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new W,materialIndex:0};Qn.getNormal(vo,Mo,So,u.normal),h.face=u,h.barycoord=f}return h}var ta=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=sn,h=sn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=new Oi,tp=new xt(.5,.5),wo=new W,is=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],y=r[12],v=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,d-g,T-y).normalize(),s[1].setComponents(c+o,p+h,d+g,T+y).normalize(),s[2].setComponents(c+a,p+f,d+_,T+v).normalize(),s[3].setComponents(c-a,p-f,d-_,T-v).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,p-u,d-m,T-M).normalize();else if(s[4].setComponents(c-l,p-u,d-m,T-M).normalize(),e===Cn)s[5].setComponents(c+l,p+u,d+m,T+M).normalize();else if(e===gr)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=tp.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$h=new Ce,ea=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new is),n[s].setFromProjectionMatrix($h,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var In=class extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},na=new W,ia=new W,Jh=new Ce,ar=new ns,Ao=new Oi,Kl=new W,Kh=new W,Bs=class extends _n{constructor(t=new me,e=new In){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)na.fromBufferAttribute(e,s-1),ia.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=na.distanceTo(ia);t.setAttribute("lineDistance",new ie(n,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;Jh.copy(s).invert(),ar.copy(t.ray).applyMatrix4(Jh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=h.getX(_),y=h.getX(_+1),v=Ro(this,t,ar,l,d,y,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),d=Ro(this,t,ar,l,_,m,g-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=Ro(this,t,ar,l,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){let _=Ro(this,t,ar,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ro(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(na.fromBufferAttribute(a,s),ia.fromBufferAttribute(a,r),e.distanceSqToSegment(na,ia,Kl,Kh)>n)return;Kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kl);if(!(c<t.near||c>t.far))return{distance:c,point:Kh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Qh=new W,jh=new W,ii=class extends Bs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Qh.fromBufferAttribute(e,s),jh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qh.distanceTo(jh);t.setAttribute("lineDistance",new ie(n,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zs=class extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tu=new Ce,oc=new ns,Co=new Oi,Po=new W,Er=class extends _n{constructor(t=new me,e=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;tu.copy(s).invert(),oc.copy(t.ray).applyMatrix4(tu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,_=p;g<_;g++){let m=c.getX(g);Po.fromBufferAttribute(f,m),eu(Po,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=u,_=p;g<_;g++)Po.fromBufferAttribute(f,g),eu(Po,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function eu(i,t,e,n,s,r,o){let a=oc.distanceSqToPoint(i);if(a<e){let l=new W;oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tr=class extends xn{constructor(t=[],e=as,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wr=class extends xn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends xn{constructor(t,e,n=kn,s,r,o,a=sn,l=sn,c,h=mi,f=1){if(h!==mi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ar=class extends _i{constructor(t,e=kn,n=as,s,r,o=sn,a=sn,l,c=mi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rr=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ue=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(f,2));function g(_,m,d,y,v,M,T,S,x,b,D){let A=M/x,w=T/b,R=M/2,F=T/2,E=S/2,I=x+1,O=b+1,N=0,B=0,V=new W;for(let G=0;G<O;G++){let Y=G*w-F;for(let Q=0;Q<I;Q++){let at=Q*A-R;V[_]=at*y,V[m]=Y*v,V[d]=E,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[d]=S>0?1:-1,h.push(V.x,V.y,V.z),f.push(Q/x),f.push(1-G/b),N+=1}}for(let G=0;G<b;G++)for(let Y=0;Y<x;Y++){let Q=u+Y+I*G,at=u+Y+I*(G+1),z=u+(Y+1)+I*(G+1),nt=u+(Y+1)+I*G;l.push(Q,at,nt),l.push(at,z,nt),B+=6}a.addGroup(p,B,D),p+=B,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cr=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fe=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,_=[],m=n/2,d=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(p,2));function y(){let M=new W,T=new W,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let D=[],A=b/r,w=A*(e-t)+t;for(let R=0;R<=s;R++){let F=R/s,E=F*l+a,I=Math.sin(E),O=Math.cos(E);T.x=w*I,T.y=-A*n+m,T.z=w*O,f.push(T.x,T.y,T.z),M.set(I,x,O).normalize(),u.push(M.x,M.y,M.z),p.push(F,1-A),D.push(g++)}_.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let A=_[D][b],w=_[D+1][b],R=_[D+1][b+1],F=_[D][b+1];(t>0||D!==0)&&(h.push(A,w,F),S+=3),(e>0||D!==r-1)&&(h.push(w,R,F),S+=3)}c.addGroup(d,S,0),d+=S}function v(M){let T=g,S=new xt,x=new W,b=0,D=M===!0?t:e,A=M===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*A,0),u.push(0,A,0),p.push(.5,.5),g++;let w=g;for(let R=0;R<=s;R++){let E=R/s*l+a,I=Math.cos(E),O=Math.sin(E);x.x=D*O,x.y=m*A,x.z=D*I,f.push(x.x,x.y,x.z),u.push(0,A,0),S.x=I*.5+.5,S.y=O*.5*A+.5,p.push(S.x,S.y),g++}for(let R=0;R<s;R++){let F=T+R,E=w+R;M===!0?h.push(E,E+1,F):h.push(E+1,E,F),b+=3}c.addGroup(d,b,M===!0?1:2),d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sa=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new W,M=new W,T=new W;for(let S=0;S<e.length;S+=3)p(e[S+0],v),p(e[S+1],M),p(e[S+2],T),l(v,M,T,y)}function l(y,v,M,T){let S=T+1,x=[];for(let b=0;b<=S;b++){x[b]=[];let D=y.clone().lerp(M,b/S),A=v.clone().lerp(M,b/S),w=S-b;for(let R=0;R<=w;R++)R===0&&b===S?x[b][R]=D:x[b][R]=D.clone().lerp(A,R/w)}for(let b=0;b<S;b++)for(let D=0;D<2*(S-b)-1;D++){let A=Math.floor(D/2);D%2===0?(u(x[b][A+1]),u(x[b+1][A]),u(x[b][A])):(u(x[b][A+1]),u(x[b+1][A+1]),u(x[b+1][A]))}}function c(y){let v=new W;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(y),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let y=new W;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let M=m(y)/2/Math.PI+.5,T=d(y)/Math.PI+.5;o.push(M,1-T)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],T=o[y+4],S=Math.max(v,M,T),x=Math.min(v,M,T);S>.9&&x<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,v){let M=y*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function g(){let y=new W,v=new W,M=new W,T=new W,S=new xt,x=new xt,b=new xt;for(let D=0,A=0;D<r.length;D+=9,A+=6){y.set(r[D+0],r[D+1],r[D+2]),v.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),S.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),T.copy(y).add(v).add(M).divideScalar(3);let w=m(T);_(S,A+0,y,w),_(x,A+2,v,w),_(b,A+4,M,w)}}function _(y,v,M,T){T<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Io=new W,Lo=new W,Ql=new W,Do=new Qn,Ui=class extends me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Rs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:m,c:d}=Do;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Do.getNormal(Ql),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){let v=(y+1)%3,M=f[y],T=f[v],S=Do[h[y]],x=Do[h[v]],b=`${M}_${T}`,D=`${T}_${M}`,A=u.get(D);A?(Ql.dot(A.normal)<=r&&(p.push(S.x,S.y,S.z),p.push(x.x,x.y,x.z)),u.set(D,null)):u.has(b)||u.set(b,{index0:c[y],index1:c[v],normal:Ql.clone()})}}for(let g of u.values())if(g){let{index0:_,index1:m}=g;Io.fromBufferAttribute(a,_),Lo.fromBufferAttribute(a,m),p.push(Io.x,Io.y,Io.z),p.push(Lo.x,Lo.y,Lo.z)}this.setAttribute("position",new ie(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new Ce;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ue(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ue(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hs=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ra=class extends Hs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var nu=new W,iu=new W,jl=new Xc,tc=new Xc,ec=new Xc,Gs=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(iu.subVectors(s[0],s[1]).add(s[0]),c=iu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),jl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,_,m),tc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,_,m),ec.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),tc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ec.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(jl.calc(l),tc.calc(l),ec.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function su(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ep(i,t){let e=1-i;return e*e*t}function np(i,t){return 2*(1-i)*i*t}function ip(i,t){return i*i*t}function ur(i,t,e,n){return ep(i,t)+np(i,e)+ip(i,n)}function sp(i,t){let e=1-i;return e*e*e*t}function rp(i,t){let e=1-i;return 3*e*e*i*t}function op(i,t){return 3*(1-i)*i*i*t}function ap(i,t){return i*i*i*t}function fr(i,t,e,n,s){return sp(i,t)+rp(i,e)+op(i,n)+ap(i,s)}var Pr=class extends En{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends En{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y),fr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ir=class extends En{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends En{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends En{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(t,s.x,r.x,o.x),ur(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends En{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(t,s.x,r.x,o.x),ur(t,s.y,r.y,o.y),ur(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(su(a,l.x,c.x,h.x,f.x),su(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},ac=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:Gs,CubicBezierCurve:Pr,CubicBezierCurve3:oa,EllipseCurve:Hs,LineCurve:Ir,LineCurve3:aa,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:la,SplineCurve:Dr}),ca=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ac[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fi=class extends ca{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ir(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Lr(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Pr(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Dr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Hs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yn=class extends Fi{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fi().fromJSON(s))}return this}};function lp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ju(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=dp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let p=i[u],g=i[u+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Nr(r,o,e,a,l,c,0),o}function ju(i,t,e,n,s){let r;if(s===Ep(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ru(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ru(o/n|0,i[o],i[o+1],r);return r&&ks(r,r.next)&&(Ur(r),r=r.next),r}function ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ks(e,e.next)||He(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Nr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&_p(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hp(i,n,s,r):cp(i)){t.push(l.i,i.i,c.i),Ur(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=up(ss(i),t),Nr(i,t,e,n,s,r,2)):o===2&&fp(i,t,e,n,s,r):Nr(ss(i),t,e,n,s,r,1);break}}}function cp(i){let t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&lr(s,a,r,l,o,c,g.x,g.y)&&He(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(He(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),g=Math.min(h,f,u),_=Math.max(a,l,c),m=Math.max(h,f,u),d=lc(p,g,t,e,n),y=lc(_,m,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=d&&M&&M.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&lr(a,h,l,f,c,u,v.x,v.y)&&He(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&lr(a,h,l,f,c,u,M.x,M.y)&&He(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&lr(a,h,l,f,c,u,v.x,v.y)&&He(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&lr(a,h,l,f,c,u,M.x,M.y)&&He(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function up(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ks(n,s)&&ef(n,e,e.next,s)&&Or(n,s)&&Or(s,n)&&(t.push(n.i,e.i,s.i),Ur(e),Ur(e.next),e=i=s),e=e.next}while(e!==i);return ss(e)}function fp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mp(o,a)){let l=nf(o,a);o=ss(o,o.next),l=ss(l,l.next),Nr(o,t,e,n,s,r,0),Nr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function dp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ju(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(vp(c))}s.sort(pp);for(let r=0;r<s.length;r++)e=mp(s[r],e);return e}function pp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mp(i,t){let e=gp(i,t);if(!e)return t;let n=nf(e,i);return ss(n,n.next),ss(e,e.next)}function gp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ks(i,e))return e;do{if(ks(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&tf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Or(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&xp(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function xp(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function _p(i,t,e,n){let s=i;do s.z===0&&(s.z=lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yp(s)}function yp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function tf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function lr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&tf(i,t,e,n,s,r,o,a)}function Mp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sp(i,t)&&(Or(i,t)&&Or(t,i)&&bp(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||ks(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ks(i,t){return i.x===t.x&&i.y===t.y}function ef(i,t,e,n){let s=Oo(He(i,t,e)),r=Oo(He(i,t,n)),o=Oo(He(e,n,i)),a=Oo(He(e,n,t));return!!(s!==r&&o!==a||s===0&&No(i,e,t)||r===0&&No(i,n,t)||o===0&&No(e,i,n)||a===0&&No(e,t,n))}function No(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oo(i){return i>0?1:i<0?-1:0}function Sp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ef(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Or(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function bp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function nf(i,t){let e=cc(i.i,i.x,i.y),n=cc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ru(i,t,e,n){let s=cc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ep(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var hc=class{static triangulate(t,e,n=2){return lp(t,e,n)}},ti=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ou(t),au(n,t);let o=t.length;e.forEach(ou);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,au(n,e[l]);let a=hc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ou(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var yi=class i extends me{constructor(t=new yn([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Tp,v,M=!1,T,S,x,b;if(d){v=d.getSpacedPoints(h),M=!0,u=!1;let lt=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(h,lt),S=new W,x=new W,b=new W}u||(m=0,p=0,g=0,_=0);let D=a.extractPoints(c),A=D.shape,w=D.holes;if(!ti.isClockWise(A)){A=A.reverse();for(let lt=0,rt=w.length;lt<rt;lt++){let ht=w[lt];ti.isClockWise(ht)&&(w[lt]=ht.reverse())}}function F(lt){let ht=10000000000000001e-36,_t=lt[0];for(let mt=1;mt<=lt.length;mt++){let Ft=mt%lt.length,Nt=lt[Ft],Lt=Nt.x-_t.x,se=Nt.y-_t.y,ce=Lt*Lt+se*se,X=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(_t.x),Math.abs(_t.y)),Ne=ht*X*X;if(ce<=Ne){lt.splice(Ft,1),mt--;continue}_t=Nt}}F(A),w.forEach(F);let E=w.length,I=A;for(let lt=0;lt<E;lt++){let rt=w[lt];A=A.concat(rt)}function O(lt,rt,ht){return rt||$t("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(rt,ht)}let N=A.length;function B(lt,rt,ht){let _t,mt,Ft,Nt=lt.x-rt.x,Lt=lt.y-rt.y,se=ht.x-lt.x,ce=ht.y-lt.y,X=Nt*Nt+Lt*Lt,Ne=Nt*ce-Lt*se;if(Math.abs(Ne)>Number.EPSILON){let ae=Math.sqrt(X),we=Math.sqrt(se*se+ce*ce),Tt=rt.x-Lt/ae,Ie=rt.y+Nt/ae,Xt=ht.x-ce/we,Kt=ht.y+se/we,U=((Xt-Tt)*ce-(Kt-Ie)*se)/(Nt*ce-Lt*se);_t=Tt+Nt*U-lt.x,mt=Ie+Lt*U-lt.y;let C=_t*_t+mt*mt;if(C<=2)return new xt(_t,mt);Ft=Math.sqrt(C/2)}else{let ae=!1;Nt>Number.EPSILON?se>Number.EPSILON&&(ae=!0):Nt<-Number.EPSILON?se<-Number.EPSILON&&(ae=!0):Math.sign(Lt)===Math.sign(ce)&&(ae=!0),ae?(_t=-Lt,mt=Nt,Ft=Math.sqrt(X)):(_t=Nt,mt=Lt,Ft=Math.sqrt(X/2))}return new xt(_t/Ft,mt/Ft)}let V=[];for(let lt=0,rt=I.length,ht=rt-1,_t=lt+1;lt<rt;lt++,ht++,_t++)ht===rt&&(ht=0),_t===rt&&(_t=0),V[lt]=B(I[lt],I[ht],I[_t]);let G=[],Y,Q=V.concat();for(let lt=0,rt=E;lt<rt;lt++){let ht=w[lt];Y=[];for(let _t=0,mt=ht.length,Ft=mt-1,Nt=_t+1;_t<mt;_t++,Ft++,Nt++)Ft===mt&&(Ft=0),Nt===mt&&(Nt=0),Y[_t]=B(ht[_t],ht[Ft],ht[Nt]);G.push(Y),Q=Q.concat(Y)}let at;if(m===0)at=ti.triangulateShape(I,w);else{let lt=[],rt=[];for(let ht=0;ht<m;ht++){let _t=ht/m,mt=p*Math.cos(_t*Math.PI/2),Ft=g*Math.sin(_t*Math.PI/2)+_;for(let Nt=0,Lt=I.length;Nt<Lt;Nt++){let se=O(I[Nt],V[Nt],Ft);Ut(se.x,se.y,-mt),_t===0&&lt.push(se)}for(let Nt=0,Lt=E;Nt<Lt;Nt++){let se=w[Nt];Y=G[Nt];let ce=[];for(let X=0,Ne=se.length;X<Ne;X++){let ae=O(se[X],Y[X],Ft);Ut(ae.x,ae.y,-mt),_t===0&&ce.push(ae)}_t===0&&rt.push(ce)}}at=ti.triangulateShape(lt,rt)}let z=at.length,nt=g+_;for(let lt=0;lt<N;lt++){let rt=u?O(A[lt],Q[lt],nt):A[lt];M?(x.copy(T.normals[0]).multiplyScalar(rt.x),S.copy(T.binormals[0]).multiplyScalar(rt.y),b.copy(v[0]).add(x).add(S),Ut(b.x,b.y,b.z)):Ut(rt.x,rt.y,0)}for(let lt=1;lt<=h;lt++)for(let rt=0;rt<N;rt++){let ht=u?O(A[rt],Q[rt],nt):A[rt];M?(x.copy(T.normals[lt]).multiplyScalar(ht.x),S.copy(T.binormals[lt]).multiplyScalar(ht.y),b.copy(v[lt]).add(x).add(S),Ut(b.x,b.y,b.z)):Ut(ht.x,ht.y,f/h*lt)}for(let lt=m-1;lt>=0;lt--){let rt=lt/m,ht=p*Math.cos(rt*Math.PI/2),_t=g*Math.sin(rt*Math.PI/2)+_;for(let mt=0,Ft=I.length;mt<Ft;mt++){let Nt=O(I[mt],V[mt],_t);Ut(Nt.x,Nt.y,f+ht)}for(let mt=0,Ft=w.length;mt<Ft;mt++){let Nt=w[mt];Y=G[mt];for(let Lt=0,se=Nt.length;Lt<se;Lt++){let ce=O(Nt[Lt],Y[Lt],_t);M?Ut(ce.x,ce.y+v[h-1].y,v[h-1].x+ht):Ut(ce.x,ce.y,f+ht)}}}ft(),gt();function ft(){let lt=s.length/3;if(u){let rt=0,ht=N*rt;for(let _t=0;_t<z;_t++){let mt=at[_t];Qt(mt[2]+ht,mt[1]+ht,mt[0]+ht)}rt=h+m*2,ht=N*rt;for(let _t=0;_t<z;_t++){let mt=at[_t];Qt(mt[0]+ht,mt[1]+ht,mt[2]+ht)}}else{for(let rt=0;rt<z;rt++){let ht=at[rt];Qt(ht[2],ht[1],ht[0])}for(let rt=0;rt<z;rt++){let ht=at[rt];Qt(ht[0]+N*h,ht[1]+N*h,ht[2]+N*h)}}n.addGroup(lt,s.length/3-lt,0)}function gt(){let lt=s.length/3,rt=0;dt(I,rt),rt+=I.length;for(let ht=0,_t=w.length;ht<_t;ht++){let mt=w[ht];dt(mt,rt),rt+=mt.length}n.addGroup(lt,s.length/3-lt,1)}function dt(lt,rt){let ht=lt.length;for(;--ht>=0;){let _t=ht,mt=ht-1;mt<0&&(mt=lt.length-1);for(let Ft=0,Nt=h+m*2;Ft<Nt;Ft++){let Lt=N*Ft,se=N*(Ft+1),ce=rt+_t+Lt,X=rt+mt+Lt,Ne=rt+mt+se,ae=rt+_t+se;Wt(ce,X,Ne,ae)}}}function Ut(lt,rt,ht){l.push(lt),l.push(rt),l.push(ht)}function Qt(lt,rt,ht){qt(lt),qt(rt),qt(ht);let _t=s.length/3,mt=y.generateTopUV(n,s,_t-3,_t-2,_t-1);jt(mt[0]),jt(mt[1]),jt(mt[2])}function Wt(lt,rt,ht,_t){qt(lt),qt(rt),qt(_t),qt(rt),qt(ht),qt(_t);let mt=s.length/3,Ft=y.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);jt(Ft[0]),jt(Ft[1]),jt(Ft[3]),jt(Ft[1]),jt(Ft[2]),jt(Ft[3])}function qt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function jt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ac[s.type]().fromJSON(s)),new i(n,t.options)}},Tp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-f),new xt(u,1-g),new xt(_,1-d)]:[new xt(a,1-l),new xt(h,1-f),new xt(p,1-g),new xt(m,1-d)]}};function wp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fr=class i extends sa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Se=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let y=d*u-o;for(let v=0;v<c;v++){let M=v*f-r;g.push(M,-y,0),_.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let v=y+c*d,M=y+c*(d+1),T=y+1+c*(d+1),S=y+1+c*d;p.push(v,M,S),p.push(M,T,S)}this.setIndex(p),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Bi=class i extends me{constructor(t=new yn([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;ti.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){let y=g[m];ti.isClockWise(y)===!0&&(g[m]=y.reverse())}let _=ti.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){let y=g[m];p=p.concat(y)}for(let m=0,d=p.length;m<d;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,d=_.length;m<d;m++){let y=_[m],v=y[0]+f,M=y[1]+f,T=y[2]+f;n.push(v,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ap(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ap(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var vi=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,u=new W,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){let y=[],v=d/n,M=o+v*a,T=t*Math.cos(M),S=Math.sqrt(t*t-T*T),x=0;d===0&&o===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let D=b/e,A=s+D*r;f.x=-S*Math.cos(A),f.y=T,f.z=S*Math.sin(A),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(D+x,1-v),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let v=h[d][y+1],M=h[d][y],T=h[d+1][y],S=h[d+1][y+1];(d!==0||o>0)&&p.push(v,M,S),(d!==n-1||l<Math.PI)&&p.push(M,T,S)}this.setIndex(p),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(lu(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(lu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=cs(i[e]);for(let s in n)t[s]=n[s]}return t}function lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var sf={clone:cs,merge:dn},Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ha=class extends si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ua=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fa=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sc:r=t,a=2*e-n;break;case rc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:o=t,l=2*n-e;break;case rc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,d=-u*m+2*u*_-u*g,y=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*_+.5*g,M=p*m-p*_;for(let T=0;T!==a;++T)r[T]=d*o[h+T]+y*o[c+T]+v*o[l+T]+M*o[f+T];return r}},pa=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},ma=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ga=class extends zi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let u=a*2,p=t-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],d=p*u+g*2,y=f[d],v=f[d+1],M=t*u+g*2,T=h[M],S=h[M+1],x=Lp(n,e,y,T,s);r[g]=rf(x,_,v,S,m)}return r}};function rf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ip(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Lp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=rf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ip(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Uo(t.settings)&&(n.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ga(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Uo(this.settings)&&(cu(this.settings.inTangents,t),cu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Uo(this.settings)&&(hu(this.settings.inTangents,t),hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Md(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=$o;var Hi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=dr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};xa.prototype.ValueTypeName="color";var _a=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};_a.prototype.ValueTypeName="number";var ya=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Br=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=dr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="vector";var Ma=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},of=new Ma,Sa=class{constructor(t){this.manager=t!==void 0?t:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fo=new W,Bo=new Pn,Kn=new W,zr=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fo,Bo,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Bo,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Fo,Bo,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Bo,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Di=new W,uu=new xt,fu=new xt,De=class extends zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,uu,fu),e.subVectors(fu,uu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ba=class extends zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ws=-90,As=1,Vs=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(ws,As,t,e);s.layers=this.layers,this.add(s);let r=new De(ws,As,t,e);r.layers=this.layers,this.add(r);let o=new De(ws,As,t,e);o.layers=this.layers,this.add(o);let a=new De(ws,As,t,e);a.layers=this.layers,this.add(a);let l=new De(ws,As,t,e);l.layers=this.layers,this.add(l);let c=new De(ws,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ea=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yc="\\[\\]\\.:\\/",Dp=new RegExp("["+Yc+"]","g"),Zc="[^"+Yc+"]",Np="[^"+Yc.replace("\\.","")+"]",Op=/((?:WC+[\/:])*)/.source.replace("WC",Zc),Up=/(WCOD+)?/.source.replace("WCOD",Np),Fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),Bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),zp=new RegExp("^"+Op+Up+Fp+Bp+"$"),Hp=["material","materials","bones","map"],uc=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dp,"")}static parseTrackName(t){let e=zp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=uc;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sy=new Float32Array(1);var du=new Ce,Hr=class{constructor(t,e,n=0,s=1/0){this.ray=new ns(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return du.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(du),this}intersectObject(t,e=!0,n=[]){return fc(t,this,n,e),n.sort(pu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fc(t[s],this,n,e);return n.sort(pu),n}};function pu(i,t){return i.distance-t.distance}function fc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fc(r[o],t,e,!0)}}var th=class th{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};th.prototype.isMatrix2=!0;var dc=th;function $c(i,t,e,n){let s=Gp(n);switch(e){case Lc:return i*t;case Nc:return i*t/s.components*s.byteLength;case Da:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case Na:return i*t*2/s.components*s.byteLength;case Dc:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case Oa:return i*t*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:case za:return Math.max(i,16)*Math.max(t,8)/4;case Ua:case Ba:return Math.max(i,8)*Math.max(t,8)/2;case Ha:case Ga:case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case Zr:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case al:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $r:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gp(i){switch(i){case wn:case Rc:return{byteLength:1,components:1};case qs:case Cc:case Wn:return{byteLength:2,components:1};case Ia:case La:return{byteLength:2,components:4};case kn:case Pa:case Vn:return{byteLength:4,components:1};case Pc:case Ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wa}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wa);function Rf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let _=f[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kp=`#ifdef USE_BATCHING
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
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,f0=`#define PI 3.141592653589793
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
} // validated`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,N0=`#ifdef USE_ENVMAP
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,H0=`uniform sampler2D dfgLUT;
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
}`,G0=`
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform float backgroundBlurriness;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,dg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Vp,alphahash_pars_fragment:Wp,alphamap_fragment:Xp,alphamap_pars_fragment:qp,alphatest_fragment:Yp,alphatest_pars_fragment:Zp,aomap_fragment:$p,aomap_pars_fragment:Jp,batching_pars_vertex:Kp,batching_vertex:Qp,begin_vertex:jp,beginnormal_vertex:t0,bsdfs:e0,iridescence_fragment:n0,bumpmap_pars_fragment:i0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:o0,clipping_planes_vertex:a0,color_fragment:l0,color_pars_fragment:c0,color_pars_vertex:h0,color_vertex:u0,common:f0,defaultnormal_vertex:d0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:x0,colorspace_fragment:_0,colorspace_pars_fragment:y0,envmap_fragment:v0,envmap_common_pars_fragment:M0,envmap_pars_fragment:S0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:N0,envmap_vertex:E0,fog_vertex:T0,fog_pars_vertex:w0,fog_fragment:A0,fog_pars_fragment:R0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:P0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:L0,lights_pars_begin:D0,lights_toon_fragment:O0,lights_toon_pars_fragment:U0,lights_phong_fragment:F0,lights_phong_pars_fragment:B0,lights_physical_fragment:z0,lights_physical_pars_fragment:H0,lights_fragment_begin:G0,lights_fragment_maps:k0,lights_fragment_end:V0,lightprobes_pars_fragment:W0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:Z0,map_fragment:$0,map_pars_fragment:J0,map_particle_fragment:K0,map_particle_pars_fragment:Q0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:tm,morphinstance_vertex:em,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:om,normal_fragment_maps:am,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:xm,premultiplied_alpha_fragment:_m,project_vertex:ym,dithering_fragment:vm,dithering_pars_fragment:Mm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Tm,shadowmap_vertex:wm,shadowmask_pars_fragment:Am,skinbase_vertex:Rm,skinning_pars_vertex:Cm,skinning_vertex:Pm,skinnormal_vertex:Im,specularmap_fragment:Lm,specularmap_pars_fragment:Dm,tonemapping_fragment:Nm,tonemapping_pars_fragment:Om,transmission_fragment:Um,transmission_pars_fragment:Fm,uv_pars_fragment:Bm,uv_pars_vertex:zm,uv_vertex:Hm,worldpos_vertex:Gm,background_vert:km,background_frag:Vm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:qm,cube_frag:Ym,depth_vert:Zm,depth_frag:$m,distance_vert:Jm,distance_frag:Km,equirect_vert:Qm,equirect_frag:jm,linedashed_vert:tg,linedashed_frag:eg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:og,meshmatcap_frag:ag,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:fg,meshphysical_frag:dg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:xg,shadow_vert:_g,shadow_frag:yg,sprite_vert:vg,sprite_frag:Mg},It={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},oi={basic:{uniforms:dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:dn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:dn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Jt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:dn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:dn([It.points,It.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:dn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:dn([It.common,It.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:dn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:dn([It.sprite,It.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:dn([It.common,It.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:dn([It.lights,It.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};oi.physical={uniforms:dn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var dl={r:0,b:0,g:0},Sg=new Ce,Cf=new ee;Cf.set(-1,0,0,0,1,0,0,0,1);function bg(i,t,e,n,s,r){let o=new Jt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function p(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=t.get(v,M)}return v}function g(y){let v=!1,M=p(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,v){let M=p(v);M&&M.isCubeTexture?(c===void 0&&(c=new oe(new Ue(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:cs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cf),c.material.toneMapped=pe.getTransfer(M.colorSpace)!==Ee,(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new oe(new Se(2,2),new si({name:"BackgroundMaterial",uniforms:cs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pe.getTransfer(M.colorSpace)!==Ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(dl,qc(i)),e.buffers.color.setClear(dl.r,dl.g,dl.b,v,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:_,dispose:d}}function Eg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(w,R,F,E,I){let O=!1,N=f(w,E,F,R);r!==N&&(r=N,c(r.object)),O=p(w,E,F,I),O&&g(w,E,F,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(w,R,F,E),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function f(w,R,F,E){let I=E.wireframe===!0,O=n[R.id];O===void 0&&(O={},n[R.id]=O);let N=w.isInstancedMesh===!0?w.id:0,B=O[N];B===void 0&&(B={},O[N]=B);let V=B[F.id];V===void 0&&(V={},B[F.id]=V);let G=V[I];return G===void 0&&(G=u(l()),V[I]=G),G}function u(w){let R=[],F=[],E=[];for(let I=0;I<e;I++)R[I]=0,F[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:E,object:w,attributes:{},index:null}}function p(w,R,F,E){let I=r.attributes,O=R.attributes,N=0,B=F.getAttributes();for(let V in B)if(B[V].location>=0){let Y=I[V],Q=O[V];if(Q===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),Y===void 0||Y.attribute!==Q||Q&&Y.data!==Q.data)return!0;N++}return r.attributesNum!==N||r.index!==E}function g(w,R,F,E){let I={},O=R.attributes,N=0,B=F.getAttributes();for(let V in B)if(B[V].location>=0){let Y=O[V];Y===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor));let Q={};Q.attribute=Y,Y&&Y.data&&(Q.data=Y.data),I[V]=Q,N++}r.attributes=I,r.attributesNum=N,r.index=E}function _(){let w=r.newAttributes;for(let R=0,F=w.length;R<F;R++)w[R]=0}function m(w){d(w,0)}function d(w,R){let F=r.newAttributes,E=r.enabledAttributes,I=r.attributeDivisors;F[w]=1,E[w]===0&&(i.enableVertexAttribArray(w),E[w]=1),I[w]!==R&&(i.vertexAttribDivisor(w,R),I[w]=R)}function y(){let w=r.newAttributes,R=r.enabledAttributes;for(let F=0,E=R.length;F<E;F++)R[F]!==w[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function v(w,R,F,E,I,O,N){N===!0?i.vertexAttribIPointer(w,R,F,I,O):i.vertexAttribPointer(w,R,F,E,I,O)}function M(w,R,F,E){_();let I=E.attributes,O=F.getAttributes(),N=R.defaultAttributeValues;for(let B in O){let V=O[B];if(V.location>=0){let G=I[B];if(G===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(G=w.instanceColor)),G!==void 0){let Y=G.normalized,Q=G.itemSize,at=t.get(G);if(at===void 0)continue;let z=at.buffer,nt=at.type,ft=at.bytesPerElement,gt=nt===i.INT||nt===i.UNSIGNED_INT||G.gpuType===Pa;if(G.isInterleavedBufferAttribute){let dt=G.data,Ut=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Qt=G.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Wt=0;Wt<V.locationSize;Wt++)d(V.location+Wt,dt.meshPerAttribute);w.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Wt=0;Wt<V.locationSize;Wt++)m(V.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Wt=0;Wt<V.locationSize;Wt++)v(V.location+Wt,Q/V.locationSize,nt,Y,Ut*ft,(Qt+Q/V.locationSize*Wt)*ft,gt)}else{if(G.isInstancedBufferAttribute){for(let dt=0;dt<V.locationSize;dt++)d(V.location+dt,G.meshPerAttribute);w.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let dt=0;dt<V.locationSize;dt++)m(V.location+dt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let dt=0;dt<V.locationSize;dt++)v(V.location+dt,Q/V.locationSize,nt,Y,Q*ft,Q/V.locationSize*dt*ft,gt)}}else if(N!==void 0){let Y=N[B];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(V.location,Y);break;case 3:i.vertexAttrib3fv(V.location,Y);break;case 4:i.vertexAttrib4fv(V.location,Y);break;default:i.vertexAttrib1fv(V.location,Y)}}}}y()}function T(){D();for(let w in n){let R=n[w];for(let F in R){let E=R[F];for(let I in E){let O=E[I];for(let N in O)h(O[N].object),delete O[N];delete E[I]}}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let F in R){let E=R[F];for(let I in E){let O=E[I];for(let N in O)h(O[N].object),delete O[N];delete E[I]}}delete n[w.id]}function x(w){for(let R in n){let F=n[R];for(let E in F){let I=F[E];if(I[w.id]===void 0)continue;let O=I[w.id];for(let N in O)h(O[N].object),delete O[N];delete I[w.id]}}}function b(w){for(let R in n){let F=n[R],E=w.isInstancedMesh===!0?w.id:0,I=F[E];if(I!==void 0){for(let O in I){let N=I[O];for(let B in N)h(N[B].object),delete N[B];delete I[O]}delete F[E],Object.keys(F).length===0&&delete n[R]}}}function D(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Tg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Xn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==wn&&x!==Vn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:T,samples:S}}function Ag(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Hn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,v=y*4,M=d.clippingState||null;l.value=M,M=h(g,u,v,p);for(let T=0;T!==v;++T)M[T]=e[T];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let d=p+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,M=p;v!==_;++v,M+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Qr=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:rs});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=gn),new Vs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},af=256,Rg=3,Cg=20,Pf=256,If=16,Pg=3,Ig=new W,Lg=new Jt,ml=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new oe(new Ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ig}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Lg));let m=new Vs(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(af,kc(t))}_fromTexture(t,e){t.mapping===as||t.mapping===Xs?this._setSize(t.image.length===0?af:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=lf(t,!1,!1),n=Math.log2(t)-Rg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===as||t.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dg(),this._integrationMaterial=Ng());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/If);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Pg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Pf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Og());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function lf(i,t,e){return new Qr(i,{minFilter:Mi,generateMipmaps:t,type:Wn,colorSpace:pr,depthBuffer:e})}function jr(i,t,e){return new si({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Ke,blending:rs,depthTest:!1,depthWrite:!1})}function Dg(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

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
	`)}function Ng(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:If}},`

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
	`)}function Og(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cg}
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
	`)}function cf(){return jr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hf(){return jr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ug(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Aa||p===Ra)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Qr(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Aa||p===Ra,_=p===as||p===Xs;if(g||_){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new ml(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new ml(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===Aa?u.mapping=as:p===Ra&&(u.mapping=Xs),u}function l(u){let p=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Fg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&cr("WebGLRenderer: "+n+" extension not supported."),s}}}function Bg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(g){let _=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,v=m.count>=65535?Mr:vr,M=new v(Math.ceil(y/3)*6,1),T=M.array;if(_!==null){let x=_.array;d=_.version;for(let b=0,D=0;b<y;b+=3){let A=x[b+0],w=x[b+1],R=x[b+2];T[D++]=A,T[D++]=w,T[D++]=w,T[D++]=R,T[D++]=R,T[D++]=A}}else{d=m.version;for(let x=0,b=0;x<y;x+=3){let D=x+0,A=x+1,w=x+2;T[b++]=D,T[b++]=A,T[b++]=A,T[b++]=w,T[b++]=w,T[b++]=D}}M.version=d;let S=r.get(g);S&&t.remove(S),r.set(g,M)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function zg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let _=0;for(let m=0;m<p;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gg(i,t,e){let n=new WeakMap,s=new Ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let M=a.attributes.position.count*v,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*f),x=new yr(S,M,T,f);x.type=Vn,x.needsUpdate=!0;let b=v*4;for(let A=0;A<f;A++){let w=m[A],R=d[A],F=y[A],E=M*T*4*A;for(let I=0;I<w.count;I++){let O=I*b;p===!0&&(s.fromBufferAttribute(w,I),S[E+O+0]=s.x,S[E+O+1]=s.y,S[E+O+2]=s.z,S[E+O+3]=0),g===!0&&(s.fromBufferAttribute(R,I),S[E+O+4]=s.x,S[E+O+5]=s.y,S[E+O+6]=s.z,S[E+O+7]=0),_===!0&&(s.fromBufferAttribute(F,I),S[E+O+8]=s.x,S[E+O+9]=s.y,S[E+O+10]=s.z,S[E+O+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new xt(M,T)},n.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function kg(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Vg={[vc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[bc]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function Wg(i,t,e,n,s,r){let o=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new me;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let f=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(h,f),p=new ba(-1,1,1,-1,0,1),g=null,_=null,m=!1,d,y=null,v=[],M=!1;this.setSize=function(T,S){o.setSize(T,S),a!==null&&a.setSize(T,S),l!==null&&l.setSize(T,S);for(let x=0;x<v.length;x++){let b=v[x];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){v=T,M=v.length>0&&v[0].isRenderPass===!0;let S=o.width,x=o.height;v.length>0&&a===null&&(a=new bn(S,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(S,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(D=>D.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new _i(S,x),r===!0&&(c.format=Si,c.type=ls)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let D=0;D<v.length;D++){let A=v[D];A.setSize&&A.setSize(S,x),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,S){if(m||T.toneMapping===Ln&&v.length===0)return!1;if(y=S,S!==null){let x=S.width,b=S.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return M===!1&&T.setRenderTarget(o),d=T.toneMapping,T.toneMapping=Ln,!0},this.hasRenderPass=function(){return M},this.end=function(T,S){T.toneMapping=d,m=!0;let x=o,b=a;for(let D=0;D<v.length;D++){let A=v[D];A.enabled!==!1&&(A.render(T,b,x,S),A.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,f.defines={},pe.getTransfer(g)===Ee&&(f.defines.SRGB_TRANSFER="");let D=Vg[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(y),T.render(u,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Lf=new xn,Df=new _i(1,1),Nf=new Ar(1),Of=new yr,Uf=new Qo,Ff=new Tr,uf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xl(i,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function $g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;mf.set(n),i.uniformMatrix2fv(this.addr,!1,mf),je(e,n)}}function Jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;pf.set(n),i.uniformMatrix3fv(this.addr,!1,pf),je(e,n)}}function Kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),je(e,n)}}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function _l(i){return i.version===0&&(i.compareFunction=Bc,i.needsUpdate=!0),i}function ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_l(Df):r=Lf,e.setTexture2D(t||r,s)}function ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uf,s)}function lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_l(Nf):r=Ff,e.setTextureCube(t||r,s)}function cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function hx(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Zg;case 35674:return $g;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return Qg;case 35667:case 35671:return jg;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function ux(i,t){i.uniform1fv(this.addr,t)}function fx(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function dx(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function px(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function mx(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gx(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xx(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _x(i,t){i.uniform1iv(this.addr,t)}function yx(i,t){i.uniform2iv(this.addr,t)}function vx(i,t){i.uniform3iv(this.addr,t)}function Mx(i,t){i.uniform4iv(this.addr,t)}function Sx(i,t){i.uniform1uiv(this.addr,t)}function bx(i,t){i.uniform2uiv(this.addr,t)}function Ex(i,t){i.uniform3uiv(this.addr,t)}function Tx(i,t){i.uniform4uiv(this.addr,t)}function wx(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_l(Df):o=Lf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ax(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uf,r[o])}function Rx(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_l(Nf):o=Ff;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Cx(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Of,r[o])}function Px(i){switch(i){case 5126:return ux;case 35664:return fx;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return vx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return bx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}var ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hx(e.type)}},sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Px(e.type)}},rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function gf(i,t){i.seq.push(t),i.map[t.id]=t}function Ix(i,t,e){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),o=eh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gf(e,c===void 0?new ih(a,i,t):new sh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new rh(a),gf(e,f)),e=f}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ix(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lx=37297,Dx=0;function Nx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var _f=new ee;function Ox(i){pe._getMatrix(_f,pe.workingColorSpace,i);let t=`mat3( ${_f.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Nx(i.getShaderSource(t),a)}else return r}function Ux(i,t){let e=Ox(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fx={[vc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[bc]:"ACESFilmic",[Tc]:"AgX",[wc]:"Neutral",[Ec]:"Custom"};function Bx(i,t){let e=Fx[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new W;function zx(){pe.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function Gx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Kr(i){return i!==""}function vf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(i){return i.replace(Vx,Wx)}function Wx(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oh(e)}var Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(i){return i.replace(Xx,qx)}function qx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Yx={[Gr]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function Zx(i){return Yx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $x={[Xs]:"ENVMAP_MODE_REFRACTION"};function Jx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$x[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kx={[yc]:"ENVMAP_BLENDING_MULTIPLY",[Uu]:"ENVMAP_BLENDING_MIX",[Fu]:"ENVMAP_BLENDING_ADD"};function Qx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[i.combine]||"ENVMAP_BLENDING_NONE"}function jx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Zx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jx(e),f=Qx(e),u=Hx(e),p=Gx(r),g=s.createProgram(),_,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Kr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Kr).join(`
`),m.length>0&&(m+=`
`)):(_=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),m=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?he.tonemapping_pars_fragment:"",e.toneMapping!==Ln?Bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Ux("linearToOutputTexel",e.outputColorSpace),zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),o=oh(o),o=vf(o,e),o=Mf(o,e),a=oh(a),a=vf(a,e),a=Mf(a,e),o=Sf(o),a=Sf(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=d+_+o,v=d+m+a,M=xf(s,s.VERTEX_SHADER,y),T=xf(s,s.FRAGMENT_SHADER,v);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(A){if(i.debug.checkShaderErrors){let w=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(T)||"",E=w.trim(),I=R.trim(),O=F.trim(),N=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let V=yf(s,M,"vertex"),G=yf(s,T,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+E+`
`+V+`
`+G)}else E!==""?Yt("WebGLProgram: Program Info Log:",E):(I===""||O==="")&&(B=!1);B&&(A.diagnostics={runnable:N,programLog:E,vertexShader:{log:I,prefix:_},fragmentShader:{log:O,prefix:m}})}s.deleteShader(M),s.deleteShader(T),x=new Ys(s,g),b=kx(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Lx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var t_=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lh(t),e.set(t,n)),n}},lh=class{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}};function e_(i){return i===Wi||i===Zr||i===$r}function n_(i,t,e,n,s,r){let o=new Os,a=new ah,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,D,A,w,R){let F=A.fog,E=w.geometry,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||I,O),B=u[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let G=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,Y=G!==void 0?G.length:0,Q=0;E.morphAttributes.position!==void 0&&(Q=1),E.morphAttributes.normal!==void 0&&(Q=2),E.morphAttributes.color!==void 0&&(Q=3);let at,z,nt,ft;if(B){let St=oi[B];at=St.vertexShader,z=St.fragmentShader}else{at=x.vertexShader,z=x.fragmentShader;let St=a.getVertexShaderStage(x),re=a.getFragmentShaderStage(x);a.update(x,St,re),nt=St.id,ft=re.id}let gt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Ut=w.isInstancedMesh===!0,Qt=w.isBatchedMesh===!0,Wt=!!x.map,qt=!!x.matcap,jt=!!N,lt=jt&&N.isPMREMTexture===!0,rt=!!x.aoMap,ht=!!x.lightMap,_t=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,Ft=!!x.displacementMap,Nt=!!x.emissiveMap,Lt=!!x.metalnessMap,se=!!x.roughnessMap,ce=x.anisotropy>0,X=x.clearcoat>0,Ne=x.diffuseRoughness>0,ae=x.dispersion>0,we=x.retroreflectivity>0,Tt=x.iridescence>0,Ie=x.sheen>0,Xt=x.transmission>0,Kt=ce&&!!x.anisotropyMap,U=X&&!!x.clearcoatMap,C=X&&!!x.clearcoatNormalMap,Z=X&&!!x.clearcoatRoughnessMap,yt=Ne&&!!x.diffuseRoughnessMap,ct=Tt&&!!x.iridescenceMap,bt=Tt&&!!x.iridescenceThicknessMap,At=Ie&&!!x.sheenColorMap,et=Ie&&!!x.sheenRoughnessMap,it=!!x.specularMap,wt=!!x.specularColorMap,k=!!x.specularIntensityMap,st=Xt&&!!x.transmissionMap,H=Xt&&!!x.thicknessMap,J=!!x.gradientMap,tt=!!x.alphaMap,ot=x.alphaTest>0,Et=!!x.alphaHash,Ot=!!x.extensions,pt=Ln;x.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Mt=lt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,kt={shaderID:B,shaderType:x.type,shaderName:x.name,vertexShader:at,fragmentShader:z,defines:x.defines,customVertexShaderID:nt,customFragmentShaderID:ft,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:Qt,batchingColor:Qt&&w._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&w.instanceColor!==null,instancingMorph:Ut&&w.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:qt,envMap:jt,envMapMode:jt&&N.mapping,envMapPMREM:lt,envMapMaxLod:lt?Mt.length-1:null,envMapSize:lt?Mt[0].width:null,aoMap:rt,lightMap:ht,bumpMap:_t,normalMap:mt,displacementMap:Ft,emissiveMap:Nt,normalMapObjectSpace:mt&&x.normalMapType===Hu,normalMapTangentSpace:mt&&x.normalMapType===Oc,packedNormalMap:mt&&x.normalMapType===Oc&&e_(x.normalMap.format),metalnessMap:Lt,roughnessMap:se,anisotropy:ce,anisotropyMap:Kt,clearcoat:X,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:Z,diffuseRoughness:Ne,diffuseRoughnessMap:yt,dispersion:ae,retroreflection:we,iridescence:Tt,iridescenceMap:ct,iridescenceThicknessMap:bt,sheen:Ie,sheenColorMap:At,sheenRoughnessMap:et,specularMap:it,specularColorMap:wt,specularIntensityMap:k,transmission:Xt,transmissionMap:st,thicknessMap:H,gradientMap:J,opaque:x.transparent===!1&&x.blending===Vi&&x.alphaToCoverage===!1,alphaMap:tt,alphaTest:ot,alphaHash:Et,combine:x.combine,mapUv:Wt&&p(x.map.channel),aoMapUv:rt&&p(x.aoMap.channel),lightMapUv:ht&&p(x.lightMap.channel),bumpMapUv:_t&&p(x.bumpMap.channel),normalMapUv:mt&&p(x.normalMap.channel),displacementMapUv:Ft&&p(x.displacementMap.channel),emissiveMapUv:Nt&&p(x.emissiveMap.channel),metalnessMapUv:Lt&&p(x.metalnessMap.channel),roughnessMapUv:se&&p(x.roughnessMap.channel),anisotropyMapUv:Kt&&p(x.anisotropyMap.channel),clearcoatMapUv:U&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(x.sheenRoughnessMap.channel),specularMapUv:it&&p(x.specularMap.channel),specularColorMapUv:wt&&p(x.specularColorMap.channel),specularIntensityMapUv:k&&p(x.specularIntensityMap.channel),transmissionMapUv:st&&p(x.transmissionMap.channel),thicknessMapUv:H&&p(x.thicknessMap.channel),alphaMapUv:tt&&p(x.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(mt||ce),vertexNormals:!!E.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!E.attributes.uv&&(Wt||tt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||E.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:R.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&pe.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===rn,flipSided:x.side===Ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ot&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&x.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)b.push(D),b.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(b,x),d(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function d(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=u[x.type],D;if(b){let A=oi[b];D=sf.clone(A.uniforms)}else D=x.uniforms;return D}function v(x,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new jx(i,b,x,s),c.push(D),h.set(b,D)),D}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function i_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function s_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ef(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,_,m,d){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:d},i[t]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=g,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=m,y.group=d),t++,y}function l(u,p,g,_,m,d,y){y.reversedDepth===!0&&(m=-m);let v=a(u,p,g,_,m,d);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):e.push(v)}function c(u,p,g,_,m,d){let y=a(u,p,g,_,m,d);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,p){e.length>1&&e.sort(u||s_),n.length>1&&n.sort(p||Ef),s.length>1&&s.sort(p||Ef)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function r_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Tf,i.set(n,[o])):s>=r.length?(o=new Tf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function o_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Jt};break;case"SpotLight":e={position:new W,direction:new W,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function a_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var l_=0;function c_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h_(i){let t=new o_,e=a_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new Ce,o=new Ce;function a(c){let h=0,f=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,y=0,v=0,M=0,T=0,S=0,x=0,b=0,D=0,A=0;c.sort(c_);for(let R=0,F=c.length;R<F;R++){let E=c[R],I=E.color,O=E.intensity,N=E.distance,B=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Wi?B=E.shadow.map.texture:B=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=I.r*O,f+=I.g*O,u+=I.b*O;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],O);A++}else if(E.isSunLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,Y=e.get(E);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=B;let Q=G.getViewportCount();for(let at=0;at<Q;at++)n.sunShadowMatrix[_+at]=G.getMatrix(at),n.sunShadowCascade[_+at]=G._cascadeData[at];_+=Q,g++}n.sun[p]=V,p++}else if(E.isDirectionalLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,Y=e.get(E);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=E.shadow.matrix,T++}n.directional[m]=V,m++}else if(E.isSpotLight){let V=t.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(I).multiplyScalar(O),V.distance=N,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[y]=V;let G=E.shadow;if(E.map&&(n.spotLightMap[b]=E.map,b++,G.updateMatrices(E),E.castShadow&&D++),n.spotLightMatrix[y]=G.matrix,E.castShadow){let Y=e.get(E);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=B,x++}y++}else if(E.isRectAreaLight){let V=t.get(E);V.color.copy(I).multiplyScalar(O),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[v]=V,v++}else if(E.isPointLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let G=E.shadow,Y=e.get(E);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,n.pointShadow[d]=Y,n.pointShadowMap[d]=B,n.pointShadowMatrix[d]=E.shadow.matrix,S++}n.point[d]=V,d++}else if(E.isHemisphereLight){let V=t.get(E);V.skyColor.copy(E.color).multiplyScalar(O),V.groundColor.copy(E.groundColor).multiplyScalar(O),n.hemi[M]=V,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let w=n.hash;(w.sunLength!==p||w.directionalLength!==m||w.pointLength!==d||w.spotLength!==y||w.rectAreaLength!==v||w.hemiLength!==M||w.numSunShadows!==g||w.numDirectionalShadows!==T||w.numPointShadows!==S||w.numSpotShadows!==x||w.numSpotMaps!==b||w.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=d,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=A,w.sunLength=p,w.directionalLength=m,w.pointLength=d,w.spotLength=y,w.rectAreaLength=v,w.hemiLength=M,w.numSunShadows=g,w.numDirectionalShadows=T,w.numPointShadows=S,w.numSpotShadows=x,w.numSpotMaps=b,w.numLightProbes=A,n.version=l_++)}function l(c,h){let f=0,u=0,p=0,g=0,_=0,m=0,d=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),f++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),u++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),g++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:n}}function wf(i){let t=new h_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function u_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wf(i),t.set(s,[a])):r>=o.length?(a=new wf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`,p_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],m_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Af=new Ce,Jr=new W,nh=new W;function g_(i,t,e){let n=new is,s=new xt,r=new xt,o=new Ge,a=new ua,l=new fa,c={},h=e.maxTextureSize,f={[ki]:Ke,[Ke]:ki,[rn]:rn},u=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:f_,fragmentShader:d_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new oe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let d=this.type;this.render=function(S,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===xu&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),R=i.state;R.setBlending(rs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let F=d!==this.type;F&&x.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(I=>I.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,I=S.length;E<I;E++){let O=S[E],N=O.shadow;if(N===void 0){Yt("WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();s.multiply(B),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,N.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=V,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ws){if(O.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new bn(s.x,s.y,{format:Wi,type:Wn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),N.map.texture.name=O.name+".shadowMap",N.map.depthTexture=new _i(s.x,s.y,Vn),N.map.depthTexture.name=O.name+".shadowMapDepth",N.map.depthTexture.format=mi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=sn,N.map.depthTexture.magFilter=sn}else O.isPointLight?(N.map=new Qr(s.x),N.map.depthTexture=new Ar(s.x,kn)):(N.map=new bn(s.x,s.y),N.map.depthTexture=new _i(s.x,s.y,kn)),N.map.depthTexture.name=O.name+".shadowMap",N.map.depthTexture.format=mi,this.type===Gr?(N.map.depthTexture.compareFunction=V?Fc:Uc,N.map.depthTexture.minFilter=gn,N.map.depthTexture.magFilter=gn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=sn,N.map.depthTexture.magFilter=sn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let G=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();O.isPointLight!==!0&&N.updateMatrices(O,b);let Y=N.camera.layers.mask&4294967294?N.camera.layers:b.layers;for(let Q=0;Q<G;Q++){let at=N.getCamera(Q);if(O.isPointLight){let z=N.camera,nt=N.matrix,ft=O.distance||z.far;ft!==z.far&&(z.far=ft,z.updateProjectionMatrix()),Jr.setFromMatrixPosition(O.matrixWorld),z.position.copy(Jr),nh.copy(z.position),nh.add(p_[Q]),z.up.copy(m_[Q]),z.lookAt(nh),z.updateMatrixWorld(),nt.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Af.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Af,z.coordinateSystem,z.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(N.map),i.clear());let z=N.getViewport(Q);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),R.viewport(o)}n=N.getFrustum(Q),M(x,b,at,O,Y,this.type)}N.isPointLightShadow!==!0&&this.type===Ws&&y(N,b),N.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(D,A,w)};function y(S,x){let b=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new bn(s.x,s.y,{format:Wi,type:Wn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,p,_,null)}function v(S,x,b,D){let A=null,w=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)A=w;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=A.uuid,F=x.uuid,E=c[R];E===void 0&&(E={},c[R]=E);let I=E[F];I===void 0&&(I=A.clone(),E[F]=I,x.addEventListener("dispose",T)),A=I}if(A.visible=x.visible,A.wireframe=x.wireframe,D===Ws?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=i.properties.get(A);R.light=b}return A}function M(S,x,b,D,A,w){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Ws)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let E=t.update(S),I=S.material;if(Array.isArray(I)){let O=E.groups;for(let N=0,B=O.length;N<B;N++){let V=O[N],G=I[V.materialIndex];if(G&&G.visible){let Y=v(S,G,D,w);S.onBeforeShadow(i,S,x,b,E,Y,V),i.renderBufferDirect(b,null,E,Y,S,V),S.onAfterShadow(i,S,x,b,E,Y,V)}}}else if(I.visible){let O=v(S,I,D,w);S.onBeforeShadow(i,S,x,b,E,O,null),i.renderBufferDirect(b,null,E,O,S,null),S.onAfterShadow(i,S,x,b,E,O,null)}}let F=S.children;for(let E=0,I=F.length;E<I;E++)M(F[E],x,b,D,A,w)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let D=c[b],A=S.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function x_(i,t){function e(){let k=!1,st=new Ge,H=null,J=new Ge(0,0,0,0);return{setMask:function(tt){H!==tt&&!k&&(i.colorMask(tt,tt,tt,tt),H=tt)},setLocked:function(tt){k=tt},setClear:function(tt,ot,Et,Ot,pt){pt===!0&&(tt*=Ot,ot*=Ot,Et*=Ot),st.set(tt,ot,Et,Ot),J.equals(st)===!1&&(i.clearColor(tt,ot,Et,Ot),J.copy(st))},reset:function(){k=!1,H=null,J.set(-1,0,0,0)}}}function n(){let k=!1,st=!1,H=null,J=null,tt=null;return{setReversed:function(ot){if(st!==ot){let Et=t.get("EXT_clip_control");ot?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),st=ot;let Ot=tt;tt=null,this.setClear(Ot)}},getReversed:function(){return st},setTest:function(ot){ot?dt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(ot){H!==ot&&!k&&(i.depthMask(ot),H=ot)},setFunc:function(ot){if(st&&(ot=Ju[ot]),J!==ot){switch(ot){case Go:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Wo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ot}},setLocked:function(ot){k=ot},setClear:function(ot){tt!==ot&&(tt=ot,st&&(ot=1-ot),i.clearDepth(ot))},reset:function(){k=!1,H=null,J=null,tt=null,st=!1}}}function s(){let k=!1,st=null,H=null,J=null,tt=null,ot=null,Et=null,Ot=null,pt=null;return{setTest:function(Mt){k||(Mt?dt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Mt){st!==Mt&&!k&&(i.stencilMask(Mt),st=Mt)},setFunc:function(Mt,kt,St){(H!==Mt||J!==kt||tt!==St)&&(i.stencilFunc(Mt,kt,St),H=Mt,J=kt,tt=St)},setOp:function(Mt,kt,St){(ot!==Mt||Et!==kt||Ot!==St)&&(i.stencilOp(Mt,kt,St),ot=Mt,Et=kt,Ot=St)},setLocked:function(Mt){k=Mt},setClear:function(Mt){pt!==Mt&&(i.clearStencil(Mt),pt=Mt)},reset:function(){k=!1,st=null,H=null,J=null,tt=null,ot=null,Et=null,Ot=null,pt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],_=null,m=!1,d=null,y=null,v=null,M=null,T=null,S=null,x=null,b=new Jt(0,0,0),D=0,A=!1,w=null,R=null,F=null,E=null,I=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,B=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=B>=1):V.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=B>=2);let G=null,Y={},Q=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),z=new Ge().fromArray(Q),nt=new Ge().fromArray(at);function ft(k,st,H,J){let tt=new Uint8Array(4),ot=i.createTexture();i.bindTexture(k,ot),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<H;Et++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(st+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return ot}let gt={};gt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Ps),_t(!1),mt(pc),dt(i.CULL_FACE),rt(rs);function dt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ut(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Qt(k,st){return u[k]!==st?(i.bindFramebuffer(k,st),u[k]=st,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Wt(k,st){let H=g,J=!1;if(k){H=p.get(st),H===void 0&&(H=[],p.set(st,H));let tt=k.textures;if(H.length!==tt.length||H[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Et=tt.length;ot<Et;ot++)H[ot]=i.COLOR_ATTACHMENT0+ot;H.length=tt.length,J=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,J=!0);J&&i.drawBuffers(H)}function qt(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let jt={[os]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[vu]:i.FUNC_REVERSE_SUBTRACT};jt[Mu]=i.MIN,jt[Su]=i.MAX;let lt={[bu]:i.ZERO,[Eu]:i.ONE,[Tu]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[Iu]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[Au]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[_c]:i.ONE_MINUS_SRC_ALPHA,[Pu]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Du]:i.ONE_MINUS_CONSTANT_COLOR,[Nu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(k,st,H,J,tt,ot,Et,Ot,pt,Mt){if(k===rs){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(dt(i.BLEND),m=!0),k!==_u){if(k!==d||Mt!==A){if((y!==os||T!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,T=os),Mt)switch(k){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",k);break}else switch(k){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",k);break}v=null,M=null,S=null,x=null,b.set(0,0,0),D=0,d=k,A=Mt}return}tt=tt||st,ot=ot||H,Et=Et||J,(st!==y||tt!==T)&&(i.blendEquationSeparate(jt[st],jt[tt]),y=st,T=tt),(H!==v||J!==M||ot!==S||Et!==x)&&(i.blendFuncSeparate(lt[H],lt[J],lt[ot],lt[Et]),v=H,M=J,S=ot,x=Et),(Ot.equals(b)===!1||pt!==D)&&(i.blendColor(Ot.r,Ot.g,Ot.b,pt),b.copy(Ot),D=pt),d=k,A=!1}function ht(k,st){k.side===rn?Ut(i.CULL_FACE):dt(i.CULL_FACE);let H=k.side===Ke;st&&(H=!H),_t(H),k.blending===Vi&&k.transparent===!1?rt(rs):rt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let J=k.stencilWrite;a.setTest(J),J&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Nt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function mt(k){k!==mu?(dt(i.CULL_FACE),k!==R&&(k===pc?i.cullFace(i.BACK):k===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),R=k}function Ft(k){k!==F&&(N&&i.lineWidth(k),F=k)}function Nt(k,st,H){k?(dt(i.POLYGON_OFFSET_FILL),(E!==st||I!==H)&&(E=st,I=H,o.getReversed()&&(st=-st,H=-H),i.polygonOffset(st,H))):Ut(i.POLYGON_OFFSET_FILL)}function Lt(k){k?dt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function se(k){k===void 0&&(k=i.TEXTURE0+O-1),G!==k&&(i.activeTexture(k),G=k)}function ce(k,st,H){H===void 0&&(G===null?H=i.TEXTURE0+O-1:H=G);let J=Y[H];J===void 0&&(J={type:void 0,texture:void 0},Y[H]=J),(J.type!==k||J.texture!==st)&&(G!==H&&(i.activeTexture(H),G=H),i.bindTexture(k,st||gt[k]),J.type=k,J.texture=st)}function X(){let k=Y[G];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ne(){try{i.compressedTexImage2D(...arguments)}catch(k){$t("WebGLState:",k)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(k){$t("WebGLState:",k)}}function we(){try{i.texSubImage2D(...arguments)}catch(k){$t("WebGLState:",k)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(k){$t("WebGLState:",k)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(k){$t("WebGLState:",k)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){$t("WebGLState:",k)}}function Kt(){try{i.texStorage2D(...arguments)}catch(k){$t("WebGLState:",k)}}function U(){try{i.texStorage3D(...arguments)}catch(k){$t("WebGLState:",k)}}function C(){try{i.texImage2D(...arguments)}catch(k){$t("WebGLState:",k)}}function Z(){try{i.texImage3D(...arguments)}catch(k){$t("WebGLState:",k)}}function yt(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function ct(k,st){f[k]!==st&&(i.pixelStorei(k,st),f[k]=st)}function bt(k){z.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),z.copy(k))}function At(k){nt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),nt.copy(k))}function et(k,st){let H=c.get(st);H===void 0&&(H=new WeakMap,c.set(st,H));let J=H.get(k);J===void 0&&(J=i.getUniformBlockIndex(st,k.name),i.uniformBlockBinding(st,J,J),H.set(k,J))}function it(k,st,H){let tt=c.get(st).get(k);l[tt]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,tt,H),l[tt]=H)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,Y={},u={},l={},p=new WeakMap,g=[],_=null,m=!1,d=null,y=null,v=null,M=null,T=null,S=null,x=null,b=new Jt(0,0,0),D=0,A=!1,w=null,R=null,F=null,E=null,I=null,z.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Ut,bindFramebuffer:Qt,drawBuffers:Wt,useProgram:qt,setBlending:rt,setMaterial:ht,setFlipSided:_t,setCullFace:mt,setLineWidth:Ft,setPolygonOffset:Nt,setScissorTest:Lt,activeTexture:se,bindTexture:ce,unbindTexture:X,compressedTexImage2D:Ne,compressedTexImage3D:ae,texImage2D:C,texImage3D:Z,pixelStorei:ct,getParameter:yt,updateUBOMapping:et,uniformBlockBinding:it,texStorage2D:Kt,texStorage3D:U,texSubImage2D:we,texSubImage3D:Tt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Xt,scissor:bt,viewport:At,reset:wt}}function __(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,_=new FinalizationRegistry(U=>g.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(U,C){return m?new OffscreenCanvas(U,C):xr("canvas")}function y(U,C,Z){let yt=1,ct=Kt(U);if((ct.width>Z||ct.height>Z)&&(yt=Z/Math.max(ct.width,ct.height)),yt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let bt=Math.floor(yt*ct.width),At=Math.floor(yt*ct.height);u===void 0&&(u=d(bt,At));let et=C?d(bt,At):u;return et.width=bt,et.height=At,et.getContext("2d").drawImage(U,0,0,bt,At),Yt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+bt+"x"+At+")."),et}else return"data"in U&&Yt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),U;return U}function v(U){return U.generateMipmaps}function M(U){i.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(U,C,Z,yt,ct,bt=!1){if(U!==null){if(i[U]!==void 0)return i[U];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let At;yt&&(At=t.get("EXT_texture_norm16"),At||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=C;if(C===i.RED&&(Z===i.FLOAT&&(et=i.R32F),Z===i.HALF_FLOAT&&(et=i.R16F),Z===i.UNSIGNED_BYTE&&(et=i.R8),Z===i.UNSIGNED_SHORT&&At&&(et=At.R16_EXT),Z===i.SHORT&&At&&(et=At.R16_SNORM_EXT)),C===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.R8UI),Z===i.UNSIGNED_SHORT&&(et=i.R16UI),Z===i.UNSIGNED_INT&&(et=i.R32UI),Z===i.BYTE&&(et=i.R8I),Z===i.SHORT&&(et=i.R16I),Z===i.INT&&(et=i.R32I)),C===i.RG&&(Z===i.FLOAT&&(et=i.RG32F),Z===i.HALF_FLOAT&&(et=i.RG16F),Z===i.UNSIGNED_BYTE&&(et=i.RG8),Z===i.UNSIGNED_SHORT&&At&&(et=At.RG16_EXT),Z===i.SHORT&&At&&(et=At.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RG8UI),Z===i.UNSIGNED_SHORT&&(et=i.RG16UI),Z===i.UNSIGNED_INT&&(et=i.RG32UI),Z===i.BYTE&&(et=i.RG8I),Z===i.SHORT&&(et=i.RG16I),Z===i.INT&&(et=i.RG32I)),C===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Z===i.UNSIGNED_INT&&(et=i.RGB32UI),Z===i.BYTE&&(et=i.RGB8I),Z===i.SHORT&&(et=i.RGB16I),Z===i.INT&&(et=i.RGB32I)),C===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Z===i.UNSIGNED_INT&&(et=i.RGBA32UI),Z===i.BYTE&&(et=i.RGBA8I),Z===i.SHORT&&(et=i.RGBA16I),Z===i.INT&&(et=i.RGBA32I)),C===i.RGB&&(Z===i.UNSIGNED_SHORT&&At&&(et=At.RGB16_EXT),Z===i.SHORT&&At&&(et=At.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),C===i.RGBA){let it=bt?mr:pe.getTransfer(ct);Z===i.FLOAT&&(et=i.RGBA32F),Z===i.HALF_FLOAT&&(et=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(et=it===Ee?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&At&&(et=At.RGBA16_EXT),Z===i.SHORT&&At&&(et=At.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(U,C){let Z;return U?C===null||C===kn||C===ls?Z=i.DEPTH24_STENCIL8:C===Vn?Z=i.DEPTH32F_STENCIL8:C===qs&&(Z=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===kn||C===ls?Z=i.DEPTH_COMPONENT24:C===Vn?Z=i.DEPTH_COMPONENT32F:C===qs&&(Z=i.DEPTH_COMPONENT16),Z}function b(U,C){return v(U)===!0||U.isFramebufferTexture&&U.minFilter!==sn&&U.minFilter!==gn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function D(U){let C=new WeakRef(U);n.get(U).__ref=C,g.add(C),_.register(U,C,C)}function A(U){let C=n.get(U).__ref;C!==void 0&&(g.delete(C),_.unregister(C))}function w(U){F(U.target)}function R(U){E(U.target)}function F(U){U.removeEventListener("dispose",w),A(U),O(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function E(U){U.removeEventListener("dispose",R),A(U),B(U)}function I(){for(let U of g){let C=U.deref();C!==void 0&&(C.isRenderTarget===!0?E(C):F(C))}g.clear(),f.clear()}function O(U){let C=n.get(U);if(C.__webglInit===void 0)return;let Z=U.source,yt=p.get(Z);if(yt){let ct=yt[C.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&N(U),Object.keys(yt).length===0&&p.delete(Z)}n.remove(U)}function N(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let Z=U.source,yt=p.get(Z);delete yt[C.__cacheKey],o.memory.textures--}function B(U){let C=n.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Z=U.depthTexture;if(Z&&Z.renderTarget===U&&F(Z),U.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(C.__webglFramebuffer[ct]))for(let bt=0;bt<C.__webglFramebuffer[ct].length;bt++)i.deleteFramebuffer(C.__webglFramebuffer[ct][bt]);else i.deleteFramebuffer(C.__webglFramebuffer[ct]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ct])}else{if(Array.isArray(C.__webglFramebuffer))for(let ct=0;ct<C.__webglFramebuffer.length;ct++)i.deleteFramebuffer(C.__webglFramebuffer[ct]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ct=0;ct<C.__webglColorRenderbuffer.length;ct++)C.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ct]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let yt=U.textures;for(let ct=0,bt=yt.length;ct<bt;ct++){let At=n.get(yt[ct]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(yt[ct])}n.remove(U)}let V=0;function G(){V=0}function Y(){return V}function Q(U){V=U}function at(){let U=V;return U>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,U}function z(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function nt(U,C){let Z=n.get(U);if(U.isVideoTexture&&Ie(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){let yt=U.image;if(yt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(Z,U,C);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+C)}function ft(U,C){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){ht(Z,U,C);return}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+C)}function gt(U,C){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){ht(Z,U,C);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+C)}function dt(U,C){let Z=n.get(U);if(U.version>0&&Z.__version!==U.version){_t(Z,U,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+C)}let Ut={[Is]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},Qt={[sn]:i.NEAREST,[Bu]:i.NEAREST_MIPMAP_NEAREST,[Vr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Wt={[ku]:i.NEVER,[Bc]:i.ALWAYS,[Vu]:i.LESS,[Uc]:i.LEQUAL,[Wu]:i.EQUAL,[Fc]:i.GEQUAL,[Xu]:i.GREATER,[qu]:i.NOTEQUAL};function qt(U,C){if(C.type===Vn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===gn||C.magFilter===Ca||C.magFilter===Vr||C.magFilter===Mi||C.minFilter===gn||C.minFilter===Ca||C.minFilter===Vr||C.minFilter===Mi)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,Ut[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Ut[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Ut[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Qt[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Qt[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Wt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===sn||C.minFilter!==Vr&&C.minFilter!==Mi||C.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function jt(U,C){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",w),D(C));let yt=C.source,ct=p.get(yt);ct===void 0&&(ct={},p.set(yt,ct));let bt=z(C);if(bt!==U.__cacheKey){ct[bt]===void 0&&(ct[bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ct[bt].usedTimes++;let At=ct[U.__cacheKey];At!==void 0&&(ct[U.__cacheKey].usedTimes--,At.usedTimes===0&&N(C)),U.__cacheKey=bt,U.__webglTexture=ct[bt].texture}return Z}function lt(U,C,Z){return Math.floor(Math.floor(U/Z)/C)}function rt(U,C,Z,yt){let bt=U.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Z,yt,C.data);else{bt.sort((k,st)=>k.start-st.start);let At=0;for(let k=1;k<bt.length;k++){let st=bt[At],H=bt[k],J=st.start+st.count,tt=lt(H.start,C.width,4),ot=lt(st.start,C.width,4);H.start<=J+1&&tt===ot&&lt(H.start+H.count-1,C.width,4)===tt?st.count=Math.max(st.count,H.start+H.count-st.start):(++At,bt[At]=H)}bt.length=At+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let k=0,st=bt.length;k<st;k++){let H=bt[k],J=Math.floor(H.start/4),tt=Math.ceil(H.count/4),ot=J%C.width,Et=Math.floor(J/C.width),Ot=tt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,ot,Et,Ot,pt,Z,yt,C.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function ht(U,C,Z){let yt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(yt=i.TEXTURE_3D);let ct=jt(U,C),bt=C.source;e.bindTexture(yt,U.__webglTexture,i.TEXTURE0+Z);let At=n.get(bt);if(bt.version!==At.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let pt=pe.getPrimaries(pe.workingColorSpace),Mt=C.colorSpace===bi?null:pe.getPrimaries(C.colorSpace),kt=C.colorSpace===bi||pt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let it=y(C.image,!1,s.maxTextureSize);it=Xt(C,it);let wt=r.convert(C.format,C.colorSpace),k=r.convert(C.type),st=S(C.internalFormat,wt,k,C.normalized,C.colorSpace,C.isVideoTexture);qt(yt,C);let H,J=C.mipmaps,tt=C.isVideoTexture!==!0,ot=At.__version===void 0||ct===!0,Et=bt.dataReady,Ot=b(C,it);if(C.isDepthTexture)st=x(C.format===Si,C.type),ot&&(tt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,wt,k,null));else if(C.isDataTexture)if(J.length>0){tt&&ot&&e.texStorage2D(i.TEXTURE_2D,Ot,st,J[0].width,J[0].height);for(let pt=0,Mt=J.length;pt<Mt;pt++)H=J[pt],tt?Et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,H.width,H.height,wt,k,H.data):e.texImage2D(i.TEXTURE_2D,pt,st,H.width,H.height,0,wt,k,H.data);C.generateMipmaps=!1}else tt?(ot&&e.texStorage2D(i.TEXTURE_2D,Ot,st,it.width,it.height),Et&&rt(C,it,wt,k)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,wt,k,it.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){tt&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,st,J[0].width,J[0].height,it.depth);for(let pt=0,Mt=J.length;pt<Mt;pt++)if(H=J[pt],C.format!==Xn)if(wt!==null)if(tt){if(Et)if(C.layerUpdates.size>0){let kt=$c(H.width,H.height,C.format,C.type);for(let St of C.layerUpdates){let re=H.data.subarray(St*kt/H.data.BYTES_PER_ELEMENT,(St+1)*kt/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,St,H.width,H.height,1,wt,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,H.width,H.height,it.depth,wt,H.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,st,H.width,H.height,it.depth,0,H.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,H.width,H.height,it.depth,wt,k,H.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,st,H.width,H.height,it.depth,0,wt,k,H.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{tt&&ot&&e.texStorage2D(i.TEXTURE_2D,Ot,st,J[0].width,J[0].height);for(let pt=0,Mt=J.length;pt<Mt;pt++)H=J[pt],C.format!==Xn?wt!==null?tt?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,H.width,H.height,wt,H.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,st,H.width,H.height,0,H.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?Et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,H.width,H.height,wt,k,H.data):e.texImage2D(i.TEXTURE_2D,pt,st,H.width,H.height,0,wt,k,H.data)}else if(C.isDataArrayTexture)if(tt){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,st,it.width,it.height,it.depth),Et)if(C.layerUpdates.size>0){let pt=$c(it.width,it.height,C.format,C.type);for(let Mt of C.layerUpdates){let kt=it.data.subarray(Mt*pt/it.data.BYTES_PER_ELEMENT,(Mt+1)*pt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,it.width,it.height,1,wt,k,kt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,wt,k,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,wt,k,it.data);else if(C.isData3DTexture)tt?(ot&&e.texStorage3D(i.TEXTURE_3D,Ot,st,it.width,it.height,it.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,wt,k,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,wt,k,it.data);else if(C.isFramebufferTexture){if(ot)if(tt)e.texStorage2D(i.TEXTURE_2D,Ot,st,it.width,it.height);else{let pt=it.width,Mt=it.height;for(let kt=0;kt<Ot;kt++)e.texImage2D(i.TEXTURE_2D,kt,st,pt,Mt,0,wt,k,null),pt>>=1,Mt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let pt=i.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),it.parentNode!==pt){pt.appendChild(it),f.add(C),pt.onpaint=Mt=>{let kt=Mt.changedElements;for(let St of f)kt.includes(St.image)&&(St.needsUpdate=!0)},pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let kt=i.RGBA,St=i.RGBA,re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,kt,St,re,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(J.length>0){if(tt&&ot){let pt=Kt(J[0]);e.texStorage2D(i.TEXTURE_2D,Ot,st,pt.width,pt.height)}for(let pt=0,Mt=J.length;pt<Mt;pt++)H=J[pt],tt?Et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,wt,k,H):e.texImage2D(i.TEXTURE_2D,pt,st,wt,k,H);C.generateMipmaps=!1}else if(tt){if(ot){let pt=Kt(it);e.texStorage2D(i.TEXTURE_2D,Ot,st,pt.width,pt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,k,it)}else e.texImage2D(i.TEXTURE_2D,0,st,wt,k,it);v(C)&&C.mipmapsAutoUpdate===!0&&M(yt),At.__version=bt.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function _t(U,C,Z){if(C.image.length!==6)return;let yt=jt(U,C),ct=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Z);let bt=n.get(ct);if(ct.version!==bt.__version||yt===!0){e.activeTexture(i.TEXTURE0+Z);let At=pe.getPrimaries(pe.workingColorSpace),et=C.colorSpace===bi?null:pe.getPrimaries(C.colorSpace),it=C.colorSpace===bi||At===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let wt=C.isCompressedTexture||C.image[0].isCompressedTexture,k=C.image[0]&&C.image[0].isDataTexture,st=[];for(let St=0;St<6;St++)!wt&&!k?st[St]=y(C.image[St],!0,s.maxCubemapSize):st[St]=k?C.image[St].image:C.image[St],st[St]=Xt(C,st[St]);let H=st[0],J=r.convert(C.format,C.colorSpace),tt=r.convert(C.type),ot=S(C.internalFormat,J,tt,C.normalized,C.colorSpace),Et=C.isVideoTexture!==!0,Ot=bt.__version===void 0||yt===!0,pt=ct.dataReady,Mt=b(C,H);qt(i.TEXTURE_CUBE_MAP,C);let kt;if(C.isDepthTexture){if(ot=x(C.format===Si,C.type),Ot)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ot,H.width,H.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ot,H.width,H.height,0,J,tt,null)}else if(wt){Et&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,ot,H.width,H.height);for(let St=0;St<6;St++){kt=st[St].mipmaps;for(let re=0;re<kt.length;re++){let be=kt[re];C.format!==Xn?J!==null?Et?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,0,0,be.width,be.height,J,be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,ot,be.width,be.height,0,be.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,0,0,be.width,be.height,J,tt,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,ot,be.width,be.height,0,J,tt,be.data)}}}else{if(kt=C.mipmaps,Et&&Ot){kt.length>0&&Mt++;let St=Kt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,ot,St.width,St.height)}for(let St=0;St<6;St++)if(k){Et?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,st[St].width,st[St].height,J,tt,st[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ot,st[St].width,st[St].height,0,J,tt,st[St].data);for(let re=0;re<kt.length;re++){let Ye=kt[re].image[St].image;Et?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,0,0,Ye.width,Ye.height,J,tt,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,ot,Ye.width,Ye.height,0,J,tt,Ye.data)}}else{Et?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,J,tt,st[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ot,J,tt,st[St]);for(let re=0;re<kt.length;re++){let be=kt[re];Et?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,0,0,J,tt,be.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,ot,J,tt,be.image[St])}}}v(C)&&C.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),bt.__version=ct.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function mt(U,C,Z,yt,ct,bt){let At=r.convert(Z.format,Z.colorSpace),et=r.convert(Z.type),it=S(Z.internalFormat,At,et,Z.normalized,Z.colorSpace),wt=n.get(C),k=n.get(Z);if(k.__renderTarget=C,!wt.__hasExternalTextures){let st=Math.max(1,C.width>>bt),H=Math.max(1,C.height>>bt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,bt,it,st,H,C.depth,0,At,et,null):e.texImage2D(ct,bt,it,st,H,0,At,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,ct,k.__webglTexture,0,we(C)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,ct,k.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(U,C,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let yt=C.depthTexture,ct=yt&&yt.isDepthTexture?yt.type:null,bt=x(C.stencilBuffer,ct),At=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(C),bt,C.width,C.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(C),bt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,bt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,U)}else{let yt=C.textures;for(let ct=0;ct<yt.length;ct++){let bt=yt[ct],At=r.convert(bt.format,bt.colorSpace),et=r.convert(bt.type),it=S(bt.internalFormat,At,et,bt.normalized,bt.colorSpace);Tt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(C),it,C.width,C.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(C),it,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,it,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(U,C,Z){let yt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(C.depthTexture);ct.__renderTarget=C;let bt=yt?C.depthTexture.image[0]:C.depthTexture.image;(!ct.__webglTexture||bt.width!==C.width||bt.height!==C.height)&&(bt.width=C.width,bt.height=C.height,C.depthTexture.needsUpdate=!0),yt?dt(C.depthTexture,0):nt(C.depthTexture,0);let At=ct.__webglTexture,et=we(C),it=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,wt=C.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===mi)Tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,it,At,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,wt,it,At,0);else if(C.depthTexture.format===Si)Tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,it,At,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,wt,it,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(U){let C=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let yt=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),yt){let ct=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,yt.removeEventListener("dispose",ct)};yt.addEventListener("dispose",ct),C.__depthDisposeCallback=ct}C.__boundDepthTexture=yt}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(Z)for(let yt=0;yt<6;yt++)Nt(C.__webglFramebuffer[yt],U,yt);else U.texture.mipmaps.length>0?Nt(C.__webglFramebuffer[0],U,0):Nt(C.__webglFramebuffer,U,0);else if(Z){C.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[yt]),C.__webglDepthbuffer[yt]===void 0)C.__webglDepthbuffer[yt]=i.createRenderbuffer(),Ft(C.__webglDepthbuffer[yt],U,!1);else{let ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=C.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,bt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ft(C.__webglDepthbuffer,U,!1);else{let ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(U,C,Z){let yt=n.get(U);C!==void 0&&mt(yt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Lt(U)}function ce(U){let C=U.texture,Z=n.get(U),yt=n.get(C);U.addEventListener("dispose",R),D(U);let ct=U.textures,bt=U.isWebGLCubeRenderTarget===!0,At=ct.length>1;if(At||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=C.version,o.memory.textures++),bt){Z.__webglFramebuffer=[];for(let et=0;et<6;et++)if(C.mipmaps.length>0){Z.__webglFramebuffer[et]=[];for(let it=0;it<C.mipmaps.length;it++)Z.__webglFramebuffer[et][it]=i.createFramebuffer()}else Z.__webglFramebuffer[et]=i.createFramebuffer()}else{if(C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let et=0;et<C.mipmaps.length;et++)Z.__webglFramebuffer[et]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(At)for(let et=0,it=ct.length;et<it;et++){let wt=n.get(ct[et]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Tt(U)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let et=0;et<ct.length;et++){let it=ct[et];Z.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[et]);let wt=r.convert(it.format,it.colorSpace),k=r.convert(it.type),st=S(it.internalFormat,wt,k,it.normalized,it.colorSpace,U.isXRRenderTarget===!0),H=we(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,st,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Z.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(Z.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),qt(i.TEXTURE_CUBE_MAP,C);for(let et=0;et<6;et++)if(C.mipmaps.length>0)for(let it=0;it<C.mipmaps.length;it++)mt(Z.__webglFramebuffer[et][it],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else mt(Z.__webglFramebuffer[et],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);v(C)?M(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(At){for(let et=0,it=ct.length;et<it;et++){let wt=ct[et],k=n.get(wt),st=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(st=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,k.__webglTexture),qt(st,wt),mt(Z.__webglFramebuffer,U,wt,i.COLOR_ATTACHMENT0+et,st,0),v(wt)&&M(st)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(et=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,yt.__webglTexture),qt(et,C),C.mipmaps.length>0)for(let it=0;it<C.mipmaps.length;it++)mt(Z.__webglFramebuffer[it],U,C,i.COLOR_ATTACHMENT0,et,it);else mt(Z.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,et,0);v(C)?M(et):C.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Lt(U)}function X(U){let C=U.textures;for(let Z=0,yt=C.length;Z<yt;Z++){let ct=C[Z];if(v(ct)&&ct.mipmapsAutoUpdate===!0){let bt=T(U),At=n.get(ct).__webglTexture;e.bindTexture(bt,At),M(bt),e.unbindTexture()}}}let Ne=[];function ae(U){if(U.samples>0){if(Tt(U)===!1){let C=U.textures,Z=U.width,yt=U.height,ct=i.COLOR_BUFFER_BIT,bt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(U),et=C.length>1;if(et)for(let wt=0;wt<C.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let wt=0;wt<C.length;wt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let k=n.get(C[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,Z,yt,0,0,Z,yt,ct,i.NEAREST),l===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+wt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Ne.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let wt=0;wt<C.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let k=n.get(C[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function we(U){return Math.min(s.maxSamples,U.samples)}function Tt(U){let C=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ie(U){let C=o.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function Xt(U,C){let Z=U.colorSpace,yt=U.format,ct=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==pr&&Z!==bi&&(pe.getTransfer(Z)===Ee?(yt!==Xn||ct!==wn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",Z)),C}function Kt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=G,this.getTextureUnits=Y,this.setTextureUnits=Q,this.setTexture2D=nt,this.setTexture2DArray=ft,this.setTexture3D=gt,this.setTextureCube=dt,this.rebindTextures=se,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Tt,this.dispose=I}function y_(i,t){function e(n,s=bi){let r,o=pe.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===Ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===La)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Dc)return i.RGB;if(n===Xn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Fa||n===Ba||n===za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Ga||n===ka||n===Va||n===Wa||n===Zr||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Ga)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ka)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Va)return r.COMPRESSED_R11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Ya||n===Za||n===$a||n===Ja||n===Ka||n===Qa||n===ja||n===tl||n===el||n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===al||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===$r||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new si({vertexShader:v_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Se(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new ch,d={},y=e.getContextAttributes(),v=null,M=null,T=[],S=[],x=new xt,b=null,D=null,A=new De;A.viewport=new Ge;let w=new De;w.viewport=new Ge;let R=[A,w],F=new Ea,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let nt=T[z];return nt===void 0&&(nt=new Us,T[z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(z){let nt=T[z];return nt===void 0&&(nt=new Us,T[z]=nt),nt.getGripSpace()},this.getHand=function(z){let nt=T[z];return nt===void 0&&(nt=new Us,T[z]=nt),nt.getHandSpace()};function O(z){let nt=S.indexOf(z.inputSource);if(nt===-1)return;let ft=T[nt];ft!==void 0&&(ft.update(z.inputSource,z.frame,c||o),ft.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",B);for(let z=0;z<T.length;z++){let nt=S[z];nt!==null&&(S[z]=null,T[z].disconnect(nt))}E=null,I=null,m.reset();for(let z in d)delete d[z];if(t.setRenderTarget(v),p=null,u=null,f=null,s=null,M=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),D!==null){let z=D.camera;z.fov=D.fov,z.zoom=D.zoom,z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",N),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,gt=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=y.stencil?Si:mi,gt=y.stencil?ls:kn);let Ut={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new bn(u.textureWidth,u.textureHeight,{format:Xn,type:wn,depthTexture:new _i(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new bn(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(z){for(let nt=0;nt<z.removed.length;nt++){let ft=z.removed[nt],gt=S.indexOf(ft);gt>=0&&(S[gt]=null,T[gt].disconnect(ft))}for(let nt=0;nt<z.added.length;nt++){let ft=z.added[nt],gt=S.indexOf(ft);if(gt===-1){for(let Ut=0;Ut<T.length;Ut++)if(Ut>=S.length){S.push(ft),gt=Ut;break}else if(S[Ut]===null){S[Ut]=ft,gt=Ut;break}if(gt===-1)break}let dt=T[gt];dt&&dt.connect(ft)}}function V(z,nt){nt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(nt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let nt=z.near,ft=z.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),F.near=w.near=A.near=nt,F.far=w.far=A.far=ft,(E!==F.near||I!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),E=F.near,I=F.far),F.layers.mask=z.layers.mask|6,A.layers.mask=F.layers.mask&-5,w.layers.mask=F.layers.mask&-3;let gt=z.parent,dt=F.cameras;V(F,gt);for(let Ut=0;Ut<dt.length;Ut++)V(dt[Ut],gt);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&z.isPerspectiveCamera&&(D={camera:z,fov:z.fov,zoom:z.zoom}),G(z,F,gt)};function G(z,nt,ft){ft===null?z.matrix.copy(nt.matrixWorld):(z.matrix.copy(ft.matrixWorld),z.matrix.invert(),z.matrix.multiply(nt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(nt.projectionMatrix),z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ds*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(z){return d[z]};let Y=null;function Q(z,nt){if(h=nt.getViewerPose(c||o),g=nt,h!==null){let ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let gt=!1;ft.length!==F.cameras.length&&(F.cameras.length=0,gt=!0);for(let Wt=0;Wt<ft.length;Wt++){let qt=ft[Wt],jt=null;if(p!==null)jt=p.getViewport(qt);else{let rt=f.getViewSubImage(u,qt);jt=rt.viewport,Wt===0&&(t.setRenderTargetTextures(M,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(M))}let lt=R[Wt];lt===void 0&&(lt=new De,lt.layers.enable(Wt),lt.viewport=new Ge,R[Wt]=lt),lt.matrix.fromArray(qt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(qt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(jt.x,jt.y,jt.width,jt.height),Wt===0&&(F.matrix.copy(lt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),gt===!0&&F.cameras.push(lt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Wt=f.getDepthInformation(ft[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(dt&&dt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Wt=0;Wt<ft.length;Wt++){let qt=ft[Wt].camera;if(qt){let jt=d[qt];jt||(jt=new Rr,d[qt]=jt);let lt=f.getCameraImage(qt);jt.sourceTexture=lt}}}}for(let ft=0;ft<T.length;ft++){let gt=S[ft],dt=T[ft];gt!==null&&dt!==void 0&&dt.update(gt,nt,c||o)}Y&&Y(z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let at=new Rf;at.setAnimationLoop(Q),this.setAnimationLoop=function(z){Y=z},this.dispose=function(){}}},S_=new Ce,Bf=new ee;Bf.set(-1,0,0,0,1,0,0,0,1);function b_(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,qc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,v,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,y,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ke&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ke&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bf),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ke&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E_(i,t,e,n){let s={},r={};function o(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,v){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let v=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],M=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,x=M.length;S<x;S++){let b=M[S];if(Array.isArray(b))for(let D=0,A=b.length;D<A;D++)h(b[D],S,D,T);else h(b,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,M,T){if(u(y,v,M,T)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let D=0;D<x.length;D++){let A=x[D],w=_(A,!0);f(A,y.__data,b),b+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function u(y,v,M,T){let S=y.value,x=v+"_"+M;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let b=T[x],D=!1;for(let A=0;A<S.length;A++)p(S[A],b,A)===!0&&(D=!0);return D}return p(S,T,x)}function p(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let T=v[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let v=y.uniforms,M=0,T=16;for(let x=0,b=v.length;x<b;x++){let D=Array.isArray(v[x])?v[x]:[v[x]];for(let A=0,w=D.length;A<w;A++){let R=D[A],F=Array.isArray(R.value)?R.value:[R.value],E=Array.isArray(v[x])||Array.isArray(R.value),I=M;for(let N=0,B=F.length;N<B;N++){let V=F[N],G=_(V,E),Y=M%T,Q=Y%G.boundary,at=Y+Q;M+=Q,at!==0&&T-at<G.storage&&(M+=T-at),N===0&&(I=M),M+=G.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((M-I)/Float32Array.BYTES_PER_ELEMENT),R.__offset=I}}let S=M%T;return S>0&&(M+=T-S),y.__size=M,y.__cache={},this}function _(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let v=y.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:d}}var T_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function w_(){return ri===null&&(ri=new ta(T_,16,16,Wi,Wn),ri.name="DFG_LUT",ri.minFilter=gn,ri.magFilter=gn,ri.wrapS=jn,ri.wrapT=jn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var gl=class{constructor(t={}){let{canvas:e=Yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=wn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=p,m=new Set([Oa,Na,Da]),d=new Set([wn,kn,qs,ls,Ia,La]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,S=null,x=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,w=!1,R=null,F=null,E=null,I=null;this._outputColorSpace=ln;let O=0,N=0,B=null,V=-1,G=null,Y=new Ge,Q=new Ge,at=null,z=new Jt(0),nt=0,ft=e.width,gt=e.height,dt=1,Ut=null,Qt=null,Wt=new Ge(0,0,ft,gt),qt=new Ge(0,0,ft,gt),jt=!1,lt=new is,rt=new ea,ht=!1,_t=!1,mt=new Ce,Ft=new W,Nt=new Ge,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ce(){return B===null?dt:1}let X=n;function Ne(L,q){return e.getContext(L,q)}let ae,we,Tt,Ie,Xt,Kt,U,C,Z,yt,ct,bt,At,et,it,wt,k,st,H,J,tt,ot,Et;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wa}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",St,!1),X===null){let q="webgl2";if(X=Ne(q,L),X===null)throw Ne(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(L){throw e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),$t("WebGLRenderer: "+L.message),L}function Ot(){ae=new Fg(X),ae.init(),tt=new y_(X,ae),we=new wg(X,ae,t,tt),Tt=new x_(X,ae),we.reversedDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),F=X.createFramebuffer(),E=X.createFramebuffer(),I=X.createFramebuffer(),Ie=new Hg(X),Xt=new i_,Kt=new __(X,ae,Tt,Xt,we,tt,Ie),U=new Ug(A),C=new kp(X),ot=new Eg(X,C),Z=new Bg(X,C,Ie,ot),yt=new kg(X,Z,C,ot,Ie),st=new Gg(X,we,Kt),it=new Ag(Xt),ct=new n_(A,U,ae,we,ot,it),bt=new b_(A,Xt),At=new r_,et=new u_(ae),k=new bg(A,U,Tt,yt,g,l),wt=new g_(A,yt,we),Et=new E_(X,Ie,we,Tt),H=new Tg(X,ae,Ie),J=new zg(X,ae,Ie),Ie.programs=ct.programs,A.capabilities=we,A.extensions=ae,A.properties=Xt,A.renderLists=At,A.shadowMap=wt,A.state=Tt,A.info=Ie}_!==wn&&(D=new Wg(_,e.width,e.height,a,s,r));let pt=new hh(A,X);this.xr=pt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let L=ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(L){L!==void 0&&(dt=L,this.setSize(ft,gt,!1))},this.getSize=function(L){return L.set(ft,gt)},this.setSize=function(L,q,j=!0){if(pt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=L,gt=q,e.width=Math.floor(L*dt),e.height=Math.floor(q*dt),j===!0&&(e.style.width=L+"px",e.style.height=q+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(ft*dt,gt*dt).floor()},this.setDrawingBufferSize=function(L,q,j){ft=L,gt=q,dt=j,e.width=Math.floor(L*j),e.height=Math.floor(q*j),this.setViewport(0,0,L,q)},this.setEffects=function(L){if(_===wn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let q=0;q<L.length;q++)if(L[q].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Y)},this.getViewport=function(L){return L.copy(Wt)},this.setViewport=function(L,q,j,$){L.isVector4?Wt.set(L.x,L.y,L.z,L.w):Wt.set(L,q,j,$),Tt.viewport(Y.copy(Wt).multiplyScalar(ce()).round())},this.getScissor=function(L){return L.copy(qt)},this.setScissor=function(L,q,j,$){L.isVector4?qt.set(L.x,L.y,L.z,L.w):qt.set(L,q,j,$),Tt.scissor(Q.copy(qt).multiplyScalar(ce()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(L){Tt.setScissorTest(jt=L)},this.setOpaqueSort=function(L){Ut=L},this.setTransparentSort=function(L){Qt=L},this.getClearColor=function(L){return L.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(L=!0,q=!0,j=!0){let $=0;if(L){let K=!1;if(B!==null){let Ct=B.texture.format;K=m.has(Ct)}if(K){let Ct=B.texture.type,Bt=d.has(Ct),Rt=k.getClearColor(),Dt=k.getClearAlpha(),Gt=Rt.r,ne=Rt.g,fe=Rt.b;Bt?(y[0]=Gt,y[1]=ne,y[2]=fe,y[3]=Dt,X.clearBufferuiv(X.COLOR,0,y)):(v[0]=Gt,v[1]=ne,v[2]=fe,v[3]=Dt,X.clearBufferiv(X.COLOR,0,v))}else $|=X.COLOR_BUFFER_BIT}q&&($|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&X.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),k.dispose(),At.dispose(),et.dispose(),Kt.dispose(),Xt.dispose(),U.dispose(),yt.dispose(),Z.dispose(),ot.dispose(),Et.dispose(),ct.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",vh),pt.removeEventListener("sessionend",Mh),$i.stop()};function Mt(L){L.preventDefault(),_r("WebGLRenderer: Context Lost."),w=!0}function kt(){_r("WebGLRenderer: Context Restored."),w=!1;let L=Ie.autoReset,q=wt.enabled,j=wt.autoUpdate,$=wt.needsUpdate,K=wt.type;Ot(),Ie.autoReset=L,wt.enabled=q,wt.autoUpdate=j,wt.needsUpdate=$,wt.type=K}function St(L){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function re(L){let q=L.target;q.removeEventListener("dispose",re),be(q)}function be(L){Ye(L),Xt.remove(L)}function Ye(L){let q=Xt.get(L).programs;q!==void 0&&(q.forEach(function(j){ct.releaseProgram(j)}),L.isShaderMaterial&&ct.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,j,$,K,Ct){q===null&&(q=Lt);let Bt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Rt=xd(L,q,j,$,K);Tt.setMaterial($,Bt);let Dt=j.index,Gt=1;if($.wireframe===!0){if(Dt=Z.getWireframeAttribute(j),Dt===void 0)return;Gt=2}let ne=j.drawRange,fe=j.attributes.position,zt=ne.start*Gt,de=(ne.start+ne.count)*Gt;Ct!==null&&(zt=Math.max(zt,Ct.start*Gt),de=Math.min(de,(Ct.start+Ct.count)*Gt)),Dt!==null?(zt=Math.max(zt,0),de=Math.min(de,Dt.count)):fe!=null&&(zt=Math.max(zt,0),de=Math.min(de,fe.count));let Ze=de-zt;if(Ze<0||Ze===1/0)return;ot.setup(K,$,Rt,j,Dt);let Le,Re=H;if(Dt!==null&&(Le=C.get(Dt),Re=J,Re.setIndex(Le)),K.isMesh)$.wireframe===!0?(Tt.setLineWidth($.wireframeLinewidth*ce()),Re.setMode(X.LINES)):Re.setMode(X.TRIANGLES);else if(K.isLine){let cn=$.linewidth;cn===void 0&&(cn=1),Tt.setLineWidth(cn*ce()),K.isLineSegments?Re.setMode(X.LINES):K.isLineLoop?Re.setMode(X.LINE_LOOP):Re.setMode(X.LINE_STRIP)}else K.isPoints?Re.setMode(X.POINTS):K.isSprite&&Re.setMode(X.TRIANGLES);if(K.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Re.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let cn=K._multiDrawStarts,Ht=K._multiDrawCounts,pn=K._multiDrawCount,Me=Dt?C.get(Dt).bytesPerElement:1,Ji=Xt.get($).currentProgram.getUniforms();for(let hn=0;hn<pn;hn++)Ji.setValue(X,"_gl_DrawID",hn),Re.render(cn[hn]/Me,Ht[hn])}else if(K.isInstancedMesh)Re.renderInstances(zt,Ze,K.count);else if(j.isInstancedBufferGeometry){let cn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ht=Math.min(j.instanceCount,cn);Re.renderInstances(zt,Ze,Ht)}else Re.render(zt,Ze)};function On(L,q,j,$){R!==null&&L.isNodeMaterial&&R.setObject($,L),ht===!0&&it.setState(L,j,!1),L.transparent===!0&&L.side===rn&&L.forceSinglePass===!1?(L.side=Ke,L.needsUpdate=!0,js(L,q,$),L.side=ki,L.needsUpdate=!0,js(L,q,$),L.side=rn):js(L,q,$)}this.compile=function(L,q,j=null){j===null&&(j=L),R!==null&&R.renderStart(L,q,j),S=et.get(j),S.init(q),b.push(S),j.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),L!==j&&L.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),_t=this.localClippingEnabled,ht=it.init(this.clippingPlanes,_t),ht===!0&&it.setGlobalState(this.clippingPlanes,q),R!==null&&wt.render(S.state.shadowsArray,j,q);let $=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ct=K.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){let Rt=Ct[Bt];On(Rt,j,q,K),$.add(Rt)}else On(Ct,j,q,K),$.add(Ct)}),S=b.pop(),R!==null&&R.renderEnd(),$},this.compileAsync=function(L,q,j=null){let $=this.compile(L,q,j);return new Promise(K=>{function Ct(){if($.forEach(function(Bt){let Dt=Xt.get(Bt).currentProgram;(Dt===void 0||Dt.isReady())&&$.delete(Bt)}),$.size===0){K(L);return}setTimeout(Ct,10)}ae.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Jn=null;function Zi(L){Jn&&Jn(L)}function vh(){$i.stop()}function Mh(){$i.start()}let $i=new Rf;$i.setAnimationLoop(Zi),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(L){Jn=L,pt.setAnimationLoop(L),L===null?$i.stop():$i.start()},pt.addEventListener("sessionstart",vh),pt.addEventListener("sessionend",Mh),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;R!==null&&R.renderStart(L,q);let j=pt.enabled===!0&&pt.isPresenting===!0,$=D!==null&&(B===null||j)&&D.begin(A,B);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(q),q=pt.getCamera()),L.isScene===!0&&L.onBeforeRender(A,L,q,B),S=et.get(L,b.length),S.init(q),S.state.textureUnits=Kt.getTextureUnits(),b.push(S),mt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?rt.setFromArrayCamera(q):lt.setFromProjectionMatrix(mt,Cn,q.reversedDepth),_t=this.localClippingEnabled,ht=it.init(this.clippingPlanes,_t),T=At.get(L,x.length),T.init(),x.push(T),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Bt=A.xr.getDepthSensingMesh();Bt!==null&&Pl(Bt,q,-1/0,A.sortObjects)}Pl(L,q,0,A.sortObjects),T.finish(),R!==null&&R.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(Ut,Qt),se=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,se&&k.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),ht===!0&&it.beginShadows();let K=S.state.shadowsArray;if(wt.render(K,L,q),ht===!0&&it.endShadows(),($&&D.hasRenderPass())===!1){let Bt=T.opaque,Rt=T.transmissive;if(S.setupLights(),q.isArrayCamera){let Dt=q.cameras;if(Rt.length>0)for(let Gt=0,ne=Dt.length;Gt<ne;Gt++){let fe=Dt[Gt];bh(Bt,Rt,L,fe)}se&&k.render(L);for(let Gt=0,ne=Dt.length;Gt<ne;Gt++){let fe=Dt[Gt];Sh(T,L,fe,fe.viewport)}}else Rt.length>0&&bh(Bt,Rt,L,q),se&&k.render(L),Sh(T,L,q)}B!==null&&N===0&&(Kt.updateMultisampleRenderTarget(B),Kt.updateRenderTargetMipmap(B)),$&&D.end(A),L.isScene===!0&&L.onAfterRender(A,L,q),ot.resetDefaultState(),V=-1,G=null,b.pop(),b.length>0?(S=b[b.length-1],Kt.setTextureUnits(S.state.textureUnits),ht===!0&&it.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,R!==null&&R.renderEnd()};function Pl(L,q,j,$){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let Bt=q.isArrayCamera?rt:lt;if(!L.frustumCulled||L.intersectsFrustum(Bt)){$&&Nt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(mt);let Rt=yt.update(L),Dt=L.material;Dt.visible&&T.push(L,Rt,Dt,j,Nt.z,null,q)}}else if(L.isMesh||L.isLine||L.isPoints){let Bt=q.isArrayCamera?rt:lt;if(!L.frustumCulled||L.intersectsFrustum(Bt)){let Rt=yt.update(L),Dt=L.material;if($&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Nt.copy(L.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Nt.copy(Rt.boundingSphere.center)),Nt.applyMatrix4(L.matrixWorld).applyMatrix4(mt)),Array.isArray(Dt)){let Gt=Rt.groups;for(let ne=0,fe=Gt.length;ne<fe;ne++){let zt=Gt[ne],de=Dt[zt.materialIndex];de&&de.visible&&T.push(L,Rt,de,j,Nt.z,zt,q)}}else Dt.visible&&T.push(L,Rt,Dt,j,Nt.z,null,q)}}}let Ct=L.children;for(let Bt=0,Rt=Ct.length;Bt<Rt;Bt++)Pl(Ct[Bt],q,j,$)}function Sh(L,q,j,$){let{opaque:K,transmissive:Ct,transparent:Bt}=L;S.setupLightsView(j),ht===!0&&it.setGlobalState(A.clippingPlanes,j),$&&Tt.viewport(Y.copy($)),K.length>0&&so(K,q,j),Ct.length>0&&so(Ct,q,j),Bt.length>0&&so(Bt,q,j),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function bh(L,q,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let zt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new bn(1,1,{generateMipmaps:!0,type:zt?Wn:wn,minFilter:Mi,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Ct=S.state.transmissionRenderTarget[$.id],Bt=$.viewport||Y;Ct.setSize(Bt.z*A.transmissionResolutionScale,Bt.w*A.transmissionResolutionScale);let Rt=A.getRenderTarget(),Dt=A.getActiveCubeFace(),Gt=A.getActiveMipmapLevel();A.setRenderTarget(Ct),A.getClearColor(z),nt=A.getClearAlpha(),nt<1&&A.setClearColor(16777215,.5),A.clear(),se&&k.render(j);let ne=A.toneMapping;A.toneMapping=Ln;let fe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),ht===!0&&it.setGlobalState(A.clippingPlanes,$),so(L,j,$),Kt.updateMultisampleRenderTarget(Ct),Kt.updateRenderTargetMipmap(Ct),ae.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let de=0,Ze=q.length;de<Ze;de++){let Le=q[de],{object:Re,geometry:cn,material:Ht,group:pn}=Le;if(Ht.side===rn&&Re.layers.test($.layers)){let Me=Ht.side;Ht.side=Ke,Ht.needsUpdate=!0,Eh(Re,j,$,cn,Ht,pn),Ht.side=Me,Ht.needsUpdate=!0,zt=!0}}zt===!0&&(Kt.updateMultisampleRenderTarget(Ct),Kt.updateRenderTargetMipmap(Ct))}A.setRenderTarget(Rt,Dt,Gt),A.setClearColor(z,nt),fe!==void 0&&($.viewport=fe),A.toneMapping=ne}function so(L,q,j){let $=q.isScene===!0?q.overrideMaterial:null;for(let K=0,Ct=L.length;K<Ct;K++){let Bt=L[K],{object:Rt,geometry:Dt,group:Gt}=Bt,ne=Bt.material;ne.allowOverride===!0&&$!==null&&(ne=$),Rt.layers.test(j.layers)&&Eh(Rt,q,j,Dt,ne,Gt)}}function Eh(L,q,j,$,K,Ct){R!==null&&K.isNodeMaterial&&R.setObject(L,K),L.onBeforeRender(A,q,j,$,K,Ct),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(A,q,j,$,L,Ct),K.transparent===!0&&K.side===rn&&K.forceSinglePass===!1?(K.side=Ke,K.needsUpdate=!0,A.renderBufferDirect(j,q,$,K,L,Ct),K.side=ki,K.needsUpdate=!0,A.renderBufferDirect(j,q,$,K,L,Ct),K.side=rn):A.renderBufferDirect(j,q,$,K,L,Ct),L.onAfterRender(A,q,j,$,K,Ct)}function Th(L){let q=0;for(let j of L)j.texture!==null&&q++;return q}function js(L,q,j){q.isScene!==!0&&(q=Lt);let $=Xt.get(L),K=S.state.lights,Ct=S.state.shadowsArray,Bt=K.state.version,Rt=ct.getParameters(L,K.state,Ct,q,j,S.state.lightProbeGridArray),Dt=ct.getProgramCacheKey(Rt),Gt=$.programs;$.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?q.environment:null,$.fog=q.fog;let ne=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;$.envMap=U.get(L.envMap||$.environment,ne),$.envMapRotation=$.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,Gt===void 0&&(L.addEventListener("dispose",re),Gt=new Map,$.programs=Gt,$.programVariants=new Map);let fe=Gt.get(Dt);if(fe!==void 0){if($.currentProgram===fe&&$.lightsStateVersion===Bt)return Ah(L,Rt),fe}else Rt.uniforms=ct.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,j,Rt),L.onBeforeCompile(Rt,A),fe=ct.acquireProgram(Rt,Dt),Gt.set(Dt,fe),$.uniforms=Rt.uniforms;let zt=$.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(zt.clippingPlanes=it.uniform),Ah(L,Rt),$.needsLights=yd(L),$.lightsStateVersion=Bt,$.needsLights&&(zt.ambientLightColor.value=K.state.ambient,zt.lightProbe.value=K.state.probe,zt.sunLights.value=K.state.sun,zt.sunLightShadows.value=K.state.sunShadow,zt.directionalLights.value=K.state.directional,zt.directionalLightShadows.value=K.state.directionalShadow,zt.spotLights.value=K.state.spot,zt.spotLightShadows.value=K.state.spotShadow,zt.rectAreaLights.value=K.state.rectArea,zt.ltc_1.value=K.state.rectAreaLTC1,zt.ltc_2.value=K.state.rectAreaLTC2,zt.pointLights.value=K.state.point,zt.pointLightShadows.value=K.state.pointShadow,zt.hemisphereLights.value=K.state.hemi,zt.sunShadowMatrix.value=K.state.sunShadowMatrix,zt.sunShadowCascade.value=K.state.sunShadowCascade,zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,zt.spotLightMatrix.value=K.state.spotLightMatrix,zt.spotLightMap.value=K.state.spotLightMap,zt.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Th(S.state.lightProbeGridArray),$.currentProgram=fe,$.uniformsList=null,fe}function gd(L,q,j,$,K){let Ct=Xt.get(L),Bt=Ct.currentProgram.id+","+$+","+K,Rt=Ct.programVariants.get(Bt);return Rt===void 0?(Rt=js(L,q,j),Ct.programVariants.set(Bt,Rt)):(Ct.currentProgram=Rt,Ct.uniformsList=null,Ct.outputColorSpace=$,Ct.toneMapping=K),Rt}function wh(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=Ys.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function Ah(L,q){let j=Xt.get(L);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function xd(L,q,j,$,K){q.isScene!==!0&&(q=Lt),Kt.resetTextureUnits();let Ct=q.fog,Bt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?q.environment:null,Rt=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:pe.workingColorSpace,Dt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Gt=U.get($.envMap||Bt,Dt),ne=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,fe=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),zt=!!j.morphAttributes.position,de=!!j.morphAttributes.normal,Ze=!!j.morphAttributes.color,Le=Ln;$.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Le=A.toneMapping);let Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,cn=Re!==void 0?Re.length:0,Ht=Xt.get($),pn=S.state.lights;if(ht===!0&&(_t===!0||L!==G)){let ze=L===G&&$.id===V;it.setState($,L,ze)}let Me=!1,Ji=!1;$.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==pn.state.version||K.isBatchedMesh&&Ht.batching===!1||!K.isBatchedMesh&&Ht.batching===!0||K.isBatchedMesh&&Ht.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ht.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ht.instancing===!1||!K.isInstancedMesh&&Ht.instancing===!0||K.isSkinnedMesh&&Ht.skinning===!1||!K.isSkinnedMesh&&Ht.skinning===!0||K.isInstancedMesh&&Ht.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ht.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ht.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ht.instancingMorph===!1&&K.morphTexture!==null||Ht.envMap!==Gt||$.fog===!0&&Ht.fog!==Ct||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==it.numPlanes||Ht.numIntersection!==it.numIntersection)||Ht.vertexAlphas!==ne||Ht.vertexTangents!==fe||Ht.morphTargets!==zt||Ht.morphNormals!==de||Ht.morphColors!==Ze||Ht.morphTargetsCount!==cn||Ht.numLightProbeGrids!==Th(S.state.lightProbeGridArray)?Me=!0:(Ht.outputColorSpace!==Rt||Ht.toneMapping!==Le)&&(Ji=!0):(Me=!0,Ht.__version=$.version);let hn=Ht.currentProgram;(Me===!0||Ji===!0)&&(hn=Ji===!0?gd($,q,K,Rt,Le):js($,q,K),R&&$.isNodeMaterial&&R.onUpdateProgram($,hn,Ht));let ro=!1,Ri=!1,Ki=!1,xe=hn.getUniforms(),an=Ht.uniforms;if(Tt.useProgram(hn.program)&&(ro=!0,Ri=!0,Ki=!0),$.id!==V&&(V=$.id,Ri=!0),ro||G!==L){Tt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),xe.setValue(X,"projectionMatrix",L.projectionMatrix),xe.setValue(X,"viewMatrix",L.matrixWorldInverse);let tn=xe.map.cameraPosition;tn!==void 0&&tn.setValue(X,Ft.setFromMatrixPosition(L.matrixWorld)),we.logarithmicDepthBuffer&&xe.setValue(X,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xe.setValue(X,"isOrthographic",L.isOrthographicCamera===!0),G!==L&&(G=L,Ri=!0,Ki=!0)}if(Ht.needsLights&&(pn.state.sunShadowMap.length>0&&xe.setValue(X,"sunShadowMap",pn.state.sunShadowMap,Kt),pn.state.directionalShadowMap.length>0&&xe.setValue(X,"directionalShadowMap",pn.state.directionalShadowMap,Kt),pn.state.spotShadowMap.length>0&&xe.setValue(X,"spotShadowMap",pn.state.spotShadowMap,Kt),pn.state.pointShadowMap.length>0&&xe.setValue(X,"pointShadowMap",pn.state.pointShadowMap,Kt)),K.isSkinnedMesh){xe.setOptional(X,K,"bindMatrix"),xe.setOptional(X,K,"bindMatrixInverse");let ze=K.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),xe.setValue(X,"boneTexture",ze.boneTexture,Kt))}K.isBatchedMesh&&(xe.setOptional(X,K,"batchingTexture"),xe.setValue(X,"batchingTexture",K._matricesTexture,Kt),xe.setOptional(X,K,"batchingIdTexture"),xe.setValue(X,"batchingIdTexture",K._indirectTexture,Kt),xe.setOptional(X,K,"batchingColorTexture"),K._colorsTexture!==null&&xe.setValue(X,"batchingColorTexture",K._colorsTexture,Kt));let Un=j.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&st.update(K,j,hn),(Ri||Ht.receiveShadow!==K.receiveShadow)&&(Ht.receiveShadow=K.receiveShadow,xe.setValue(X,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&q.environment!==null&&(an.envMapIntensity.value=q.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=w_()),Ri){if(xe.setValue(X,"toneMappingExposure",A.toneMappingExposure),Ht.needsLights&&_d(an,Ki),Ct&&$.fog===!0&&bt.refreshFogUniforms(an,Ct),bt.refreshMaterialUniforms(an,$,dt,gt,S.state.transmissionRenderTarget[L.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let ze=M,tn=0;for(let li of S.state.lightProbeGridArray)li.texture!==null&&(ze.textures[tn]=li.texture,ze.min[tn]=li.boundingBox.min,ze.max[tn]=li.boundingBox.max,ze.resolution[tn]=li.resolution,tn++);for(let li in ze)ze[li].length=tn;an.probesSH.value=ze.textures,an.probesMin.value=ze.min,an.probesMax.value=ze.max,an.probesResolution.value=ze.resolution}Ys.upload(X,wh(Ht),an,Kt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ys.upload(X,wh(Ht),an,Kt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xe.setValue(X,"center",K.center),xe.setValue(X,"modelViewMatrix",K.modelViewMatrix),xe.setValue(X,"normalMatrix",K.normalMatrix),xe.setValue(X,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let ze=$.uniformsGroups;for(let tn=0,li=ze.length;tn<li;tn++){let Ch=ze[tn];Et.update(Ch,hn),Et.bind(Ch,hn)}}return hn}function _d(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.sunLights.needsUpdate=q,L.sunLightShadows.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function yd(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(L,q,j){let $=Xt.get(L);$.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Xt.get(L.texture).__webglTexture=q,Xt.get(L.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,q){let j=Xt.get(L);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,j=0){B=L,O=q,N=j;let $=null,K=!1,Ct=!1;if(L){let Rt=Xt.get(L);if(Rt.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(X.FRAMEBUFFER,Rt.__webglFramebuffer),Y.copy(L.viewport),Q.copy(L.scissor),at=L.scissorTest,Tt.viewport(Y),Tt.scissor(Q),Tt.setScissorTest(at),V=-1;return}else if(Rt.__webglFramebuffer===void 0)Kt.setupRenderTarget(L);else if(Rt.__hasExternalTextures)Kt.rebindTextures(L,Xt.get(L.texture).__webglTexture,Xt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ne=L.depthTexture;if(Rt.__boundDepthTexture!==ne){if(ne!==null&&Xt.has(ne)&&(L.width!==ne.image.width||L.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(L)}}let Dt=L.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Ct=!0);let Gt=Xt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Gt[q])?$=Gt[q][j]:$=Gt[q],K=!0):L.samples>0&&Kt.useMultisampledRTT(L)===!1?$=Xt.get(L).__webglMultisampledFramebuffer:Array.isArray(Gt)?$=Gt[j]:$=Gt,Y.copy(L.viewport),Q.copy(L.scissor),at=L.scissorTest}else Y.copy(Wt).multiplyScalar(dt).floor(),Q.copy(qt).multiplyScalar(dt).floor(),at=jt;if(j!==0&&($=F),Tt.bindFramebuffer(X.FRAMEBUFFER,$)&&Tt.drawBuffers(L,$),Tt.viewport(Y),Tt.scissor(Q),Tt.setScissorTest(at),K){let Rt=Xt.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Rt.__webglTexture,j)}else if(Ct){let Rt=q;for(let Dt=0;Dt<L.textures.length;Dt++){let Gt=Xt.get(L.textures[Dt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Dt,Gt.__webglTexture,j,Rt)}}else if(L!==null&&j!==0){let Rt=Xt.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Rt.__webglTexture,j)}V=-1};function Rh(L){let q=Xt.get(L);return(q.__readFormat!==L.format||q.__readType!==L.type)&&(q.__readFormat=L.format,q.__readType=L.type,q.__formatReadable=we.textureFormatReadable(L.format),q.__typeReadable=we.textureTypeReadable(L.type)),q}this.readRenderTargetPixels=function(L,q,j,$,K,Ct,Bt,Rt=0){if(!(L&&L.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Xt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){Tt.bindFramebuffer(X.FRAMEBUFFER,Dt);try{let Gt=L.textures[Rt],ne=Gt.format,fe=Gt.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Rt);let zt=Rh(Gt);if(zt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-$&&j>=0&&j<=L.height-K&&X.readPixels(q,j,$,K,tt.convert(ne),tt.convert(fe),Ct)}finally{let Gt=B!==null?Xt.get(B).__webglFramebuffer:null;Tt.bindFramebuffer(X.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(L,q,j,$,K,Ct,Bt,Rt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Xt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(q>=0&&q<=L.width-$&&j>=0&&j<=L.height-K){Tt.bindFramebuffer(X.FRAMEBUFFER,Dt);let Gt=L.textures[Rt],ne=Gt.format,fe=Gt.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Rt);let zt=Rh(Gt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,de),X.bufferData(X.PIXEL_PACK_BUFFER,Ct.byteLength,X.STREAM_READ),X.readPixels(q,j,$,K,tt.convert(ne),tt.convert(fe),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Ze=B!==null?Xt.get(B).__webglFramebuffer:null;Tt.bindFramebuffer(X.FRAMEBUFFER,Ze);let Le=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await $u(X,Le,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,de),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ct),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(de),X.deleteSync(Le),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,q=null,j=0){let $=Math.pow(2,-j),K=Math.floor(L.image.width*$),Ct=Math.floor(L.image.height*$),Bt=q!==null?q.x:0,Rt=q!==null?q.y:0;Kt.setTexture2D(L,0),X.copyTexSubImage2D(X.TEXTURE_2D,j,0,0,Bt,Rt,K,Ct),Tt.unbindTexture()},this.copyTextureToTexture=function(L,q,j=null,$=null,K=0,Ct=0){let Bt,Rt,Dt,Gt,ne,fe,zt,de,Ze,Le=L.isCompressedTexture?L.mipmaps[Ct]:L.image;if(j!==null)Bt=j.max.x-j.min.x,Rt=j.max.y-j.min.y,Dt=j.isBox3?j.max.z-j.min.z:1,Gt=j.min.x,ne=j.min.y,fe=j.isBox3?j.min.z:0;else{let xe=Math.pow(2,-K);Bt=Math.floor(Le.width*xe),Rt=Math.floor(Le.height*xe),L.isDataArrayTexture?Dt=Le.depth:L.isData3DTexture?Dt=Math.floor(Le.depth*xe):Dt=1,Gt=0,ne=0,fe=0}$!==null?(zt=$.x,de=$.y,Ze=$.z):(zt=0,de=0,Ze=0);let Re=tt.convert(q.format),cn=tt.convert(q.type),Ht;q.isData3DTexture?(Kt.setTexture3D(q,0),Ht=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Kt.setTexture2DArray(q,0),Ht=X.TEXTURE_2D_ARRAY):(Kt.setTexture2D(q,0),Ht=X.TEXTURE_2D),Tt.activeTexture(X.TEXTURE0),Tt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),Tt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Tt.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let pn=Tt.getParameter(X.UNPACK_ROW_LENGTH),Me=Tt.getParameter(X.UNPACK_IMAGE_HEIGHT),Ji=Tt.getParameter(X.UNPACK_SKIP_PIXELS),hn=Tt.getParameter(X.UNPACK_SKIP_ROWS),ro=Tt.getParameter(X.UNPACK_SKIP_IMAGES);Tt.pixelStorei(X.UNPACK_ROW_LENGTH,Le.width),Tt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Le.height),Tt.pixelStorei(X.UNPACK_SKIP_PIXELS,Gt),Tt.pixelStorei(X.UNPACK_SKIP_ROWS,ne),Tt.pixelStorei(X.UNPACK_SKIP_IMAGES,fe);let Ri=L.isDataArrayTexture||L.isData3DTexture,Ki=q.isDataArrayTexture||q.isData3DTexture;if(L.isDepthTexture){let xe=Xt.get(L),an=Xt.get(q),Un=Xt.get(xe.__renderTarget),ze=Xt.get(an.__renderTarget);Tt.bindFramebuffer(X.READ_FRAMEBUFFER,Un.__webglFramebuffer),Tt.bindFramebuffer(X.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let tn=0;tn<Dt;tn++)Ri&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xt.get(L).__webglTexture,K,fe+tn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xt.get(q).__webglTexture,Ct,Ze+tn)),X.blitFramebuffer(Gt,ne,Gt+Bt,ne+Rt,zt,de,zt+Bt,de+Rt,X.DEPTH_BUFFER_BIT,X.NEAREST);Tt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(K!==0||L.isRenderTargetTexture||Xt.has(L)){let xe=Xt.get(L),an=Xt.get(q);Tt.bindFramebuffer(X.READ_FRAMEBUFFER,E),Tt.bindFramebuffer(X.DRAW_FRAMEBUFFER,I);for(let Un=0;Un<Dt;Un++)Ri?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,xe.__webglTexture,K,fe+Un):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,xe.__webglTexture,K),Ki?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,an.__webglTexture,Ct,Ze+Un):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,an.__webglTexture,Ct),K!==0?X.blitFramebuffer(Gt,ne,Gt+Bt,ne+Rt,zt,de,zt+Bt,de+Rt,X.COLOR_BUFFER_BIT,X.NEAREST):Ki?X.copyTexSubImage3D(Ht,Ct,zt,de,Ze+Un,Gt,ne,Bt,Rt):X.copyTexSubImage2D(Ht,Ct,zt,de,Gt,ne,Bt,Rt);Tt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ki?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(Ht,Ct,zt,de,Ze,Bt,Rt,Dt,Re,cn,Le.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Ht,Ct,zt,de,Ze,Bt,Rt,Dt,Re,Le.data):X.texSubImage3D(Ht,Ct,zt,de,Ze,Bt,Rt,Dt,Re,cn,Le):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ct,zt,de,Bt,Rt,Re,cn,Le.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ct,zt,de,Le.width,Le.height,Re,Le.data):X.texSubImage2D(X.TEXTURE_2D,Ct,zt,de,Bt,Rt,Re,cn,Le);Tt.pixelStorei(X.UNPACK_ROW_LENGTH,pn),Tt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Me),Tt.pixelStorei(X.UNPACK_SKIP_PIXELS,Ji),Tt.pixelStorei(X.UNPACK_SKIP_ROWS,hn),Tt.pixelStorei(X.UNPACK_SKIP_IMAGES,ro),Ct===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Ht),Tt.unbindTexture()},this.initRenderTarget=function(L){Xt.get(L).__webglFramebuffer===void 0&&Kt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Kt.setTextureCube(L,0):L.isData3DTexture?Kt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Kt.setTexture2DArray(L,0):Kt.setTexture2D(L,0),Tt.unbindTexture()},this.resetState=function(){O=0,N=0,B=null,Tt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var P={bg:462899,navy:661056,n2:990546,n3:1253722,n4:1715576,royal:1983704,r2:3365104,white:16054015,black:329485},We='"Familjen Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif',ke='"IBM Plex Mono", ui-monospace, Menlo, monospace',vn=(i,t,e)=>Math.min(e,Math.max(t,i)),ut=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function ve(i){return new Jt(P.navy).lerp(new Jt(P.royal),vn(i,0,1)).getHex()}var Zt=class{constructor(){this.fills=new Map,this.lines=new Map}_fill(t,e){let s=(t.index?t.toNonIndexed():t).attributes.position.array;this.fills.has(e)||this.fills.set(e,[]),this.fills.get(e).push(s)}_lines(t,e){this.lines.has(e)||this.lines.set(e,[]),this.lines.get(e).push(t)}solid(t,e,n=.85,s=28){return e!=null&&this._fill(t,e),n>0&&this._lines(new Ui(t,s).attributes.position.array,n),this}fill(t,e){return this._fill(t,e),this}edges(t,e=.85,n=28){return this._lines(new Ui(t,n).attributes.position.array,e),this}box(t,e,n,s,r,o,a,l=.85,c=0){let h=new Ue(t,e,n);return c&&h.rotateY(c),h.translate(s,r,o),this.solid(h,a,l)}seg(t,e=.6){return this._lines(new Float32Array(t),e),this}poly(t,e=.6,n=!1){let s=[];for(let r=0;r<t.length-1;r++)s.push(...t[r],...t[r+1]);return n&&t.length>2&&s.push(...t[t.length-1],...t[0]),this.seg(s,e)}prism(t,e,n,s,r=.85,o=0,a=.22){let l=new yn(t.map(([h,f])=>new xt(h,-f))),c=new yi(l,{depth:n-e,bevelEnabled:!1,curveSegments:12});if(c.rotateX(-Math.PI/2),c.translate(0,e,0),this.solid(c,s,r,30),o>0)for(let h=e+o;h<n-.5;h+=o){let f=t.map(([u,p])=>[u,h,p]);this.poly(f,a,!0)}return this}build(t=!0){let e=new te;for(let[n,s]of this.fills){let r=s.reduce((h,f)=>h+f.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new me;l.setAttribute("position",new nn(o,3)),l.computeBoundingSphere();let c=new _e({color:n,fog:t,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,side:rn});e.add(new oe(l,c))}for(let[n,s]of this.lines){let r=s.reduce((h,f)=>h+f.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new me;l.setAttribute("position",new nn(o,3)),l.computeBoundingSphere();let c=new In({color:P.white,transparent:n<1,opacity:n,fog:t,depthWrite:!1});e.add(new ii(l,c))}return e}};function Xe(i,t,e,{repeat:n,aniso:s=8}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new wr(r);return a.colorSpace=ln,a.anisotropy=s,zf.push(()=>{o.clearRect(0,0,i,t),e(o,i,t),a.needsUpdate=!0}),n&&(a.wrapS=a.wrapT=Is,a.repeat.set(n[0],n[1])),a.userData={canvas:r,ctx:o},a}var zf=[];typeof document<"u"&&document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{for(let i of zf.splice(0))i()});var Pt=(i,t=1)=>`rgba(${i>>16&255},${i>>8&255},${i&255},${t})`;function Hf(i,t,e,n=P.navy){return Xe(512,512,(s,r,o)=>{s.fillStyle=Pt(n),s.fillRect(0,0,r,o);let a=5,l=r/a;s.strokeStyle="rgba(244,246,255,.10)",s.lineWidth=2;for(let c=1;c<a;c++)s.beginPath(),s.moveTo(c*l,0),s.lineTo(c*l,o),s.moveTo(0,c*l),s.lineTo(r,c*l),s.stroke();s.strokeStyle="rgba(244,246,255,.26)",s.lineWidth=3,s.beginPath(),s.moveTo(1.5,0),s.lineTo(1.5,o),s.moveTo(0,1.5),s.lineTo(r,1.5),s.stroke()},{repeat:[t,e],aniso:16})}var Vt={HW:1.8,H:3,AZ:-12,END:-15.6,BZ:-13.8,E0:7,RISE:6.15,SLOPE:Math.tan(Math.PI/6),CUT_Z:-6,TX:22.8,TY:-5,TZ:0};Vt.E1=Vt.E0+Vt.RISE/Vt.SLOPE;Vt.TOP=Vt.E1+2;Vt.TZ=9+Vt.E1;Vt.WELL0=Vt.E0+(Vt.TY*-1-2.6)/Vt.SLOPE;var Gf=i=>new W(i.z+Vt.TX,i.y+Vt.TY,-i.x+Vt.TZ),kf=i=>new W(i.z,i.y,-i.x),Vf=i=>new W(Vt.TZ-i.z,i.y-Vt.TY,i.x-Vt.TX);function Wf(){return{x0:Vt.BZ-1.8+Vt.TX,x1:Vt.BZ+1.8+Vt.TX,z0:Vt.TZ-Vt.TOP,z1:Vt.TZ-Vt.WELL0}}function dh(i){let e=n=>n>11?n:.55*Math.log1p(Math.exp(n/.55));return Vt.SLOPE*(e(i-Vt.E0)-e(i-Vt.E1))}function uh(i,t,e){let n=Xe(Math.round(i*300),Math.round(t*300),e,{aniso:8});return new oe(new Se(i,t),new _e({map:n,fog:!1}))}function fh(i,t,e){return(n,s,r)=>{n.fillStyle=Pt(P.royal),n.fillRect(0,0,s,r),n.strokeStyle=Pt(P.white,.9),n.lineWidth=Math.max(3,r*.025),n.strokeRect(r*.05,r*.05,s-r*.1,r-r*.1),n.fillStyle=Pt(P.white),n.textBaseline="middle";let o=e==="right"?s-r*.62:r*.62,a=r/2,l=r*.28;n.beginPath(),e==="right"?(n.moveTo(o-l,a-l*.36),n.lineTo(o,a-l*.36),n.lineTo(o,a-l*.8),n.lineTo(o+l*.9,a),n.lineTo(o,a+l*.8),n.lineTo(o,a+l*.36),n.lineTo(o-l,a+l*.36)):(n.moveTo(o-l*.36,a+l),n.lineTo(o-l*.36,a),n.lineTo(o-l*.8,a),n.lineTo(o,a-l*.9),n.lineTo(o+l*.8,a),n.lineTo(o+l*.36,a),n.lineTo(o+l*.36,a+l)),n.closePath(),n.fill();let c=e==="right"?r*.32:r*1.15;n.font=`600 ${Math.round(r*.36)}px ${We}`,n.textAlign="left",n.fillText(i,c,r*.42),n.font=`500 ${Math.round(r*.16)}px ${ke}`,n.fillStyle=Pt(P.white,.78),n.fillText(t.toUpperCase(),c,r*.76)}}function yl(i){let{HW:t,H:e,AZ:n,END:s,BZ:r,E0:o,E1:a,TOP:l,RISE:c,SLOPE:h}=Vt,f=new te,u=new Zt,p=i?l+.05:8.2,g=P.n2,_=P.n3,m=P.navy,d=r-t,y=r+t;u.box(2*t+.2,.1,-s+.2,0,-.05,s/2+.1-.1,m,0);{let N=i?o+.1:p;u.box(N-t+.1,.1,2*t+.2,(t+N)/2,-.05,r,m,0)}let v=[];for(let N=0;N>=s;N-=1.2)v.push(-t,.003,N,t,.003,N);for(let N=-t+1.2;N<t;N+=1.2)v.push(N,.003,0,N,.003,s);for(let N=t;N<=Math.min(p,o);N+=1.2)v.push(N,.003,d,N,.003,y);for(let N of[d+1.2,d+2.4])v.push(t,.003,N,Math.min(p,o),.003,N);u.seg(v,.12),u.box(.3,.012,11.4,0,.006,-5.7,P.royal,0);let M=[],T=[[0,0],[0,-11.4],[.15,-12.6],[.7,-13.4],[1.6,-13.8],[Math.min(p,o-.4),-13.8]];for(let N of[-.15,.15])for(let B=0;B<T.length-1;B++){let[V,G]=T[B],[Y,Q]=T[B+1],at=Y-V,z=Q-G,nt=Math.hypot(at,z),ft=-z/nt*N,gt=at/nt*N;M.push(V+ft,.014,G+gt,Y+ft,.014,Q+gt)}u.seg(M,.55);{let N=T.slice(1);for(let B=0;B<N.length-1;B++){let[V,G]=N[B],[Y,Q]=N[B+1],at=(V+Y)/2,z=(G+Q)/2,nt=Math.hypot(Y-V,Q-G),ft=Math.atan2(Y-V,Q-G),gt=new Ue(.3,.012,nt+.02);gt.rotateY(ft),gt.translate(at,.006,z),u.fill(gt,P.royal)}}{let N=[];for(let B=-.4;B>-11.2;B-=.6)for(let V of[-.08,.08])N.push(V-.03,.016,B,V+.03,.016,B);for(let B=1.9;B<Math.min(p,o-.5);B+=.6)for(let V of[r-.08,r+.08])N.push(B,.016,V-.03,B,.016,V+.03);u.seg(N,.6)}let S=(N,B,V,G,Y,Q)=>{let at=Math.hypot(V-N,G-B),z=new Ue(at+.2,Q-Y,.1);z.rotateY(-Math.atan2(G-B,V-N)),z.translate((N+V)/2,(Y+Q)/2,(B+G)/2),u.fill(z,g)},x=.05;S(-t-x,0,-t-x,s-.05,-.1,e+.1),S(t+x,0,t+x,n-x,-.1,e+.1),S(-t-.1,s-x,p,s-x,-.1,i?c-.01:e+.1),S(t,n+x,p,n+x,-.1,i?c-.01:e+.1),i?(S(-t-.1,x,t+.1,x,-.1,e+.1),S(p,d-.1,p,y+.1,-.1,c)):S(p,d,p,y,-.1,e+.1);let b=[],D=[],A=(N,B,V,G,Y)=>{let Q=Math.hypot(V-N,G-B),at=(V-N)/Q,z=(G-B)/Q,nt=Y[0]*.002,ft=Y[1]*.002;for(let dt of[.12,1,2.62])b.push(N+nt,dt,B+ft,V+nt,dt,G+ft);for(let dt=1.2;dt<Q-.1;dt+=2.4)b.push(N+at*dt+nt,.12,B+z*dt+ft,N+at*dt+nt,2.62,B+z*dt+ft);let gt=new Ue(Q,.14,.01);gt.rotateY(-Math.atan2(G-B,V-N)),gt.translate((N+V)/2+Y[0]*.006,2.74,(B+G)/2+Y[1]*.006),D.push(gt)};A(-t,-.05,-t,s,[1,0]),A(t,-.05,t,n,[-1,0]),A(-t,s,Math.min(p,o-.6),s,[0,1]),A(t,n,Math.min(p,o-.6),n,[0,-1]),u.seg(b,.26);for(let N of D)u.fill(N,P.royal);let w=[];for(let[N,B,V]of[[-t+.003,-3.4,1],[-t+.003,-8.2,1],[t-.003,-5.8,-1]]){let G=[N,1.15,B-.55],Y=[N,2.35,B-.55],Q=[N,2.35,B+.55],at=[N,1.15,B+.55];w.push(...G,...Y,...Y,...Q,...Q,...at,...at,...G);let z=.06;w.push(N,1.15+z,B-.55+z,N,2.35-z,B-.55+z,N,2.35-z,B-.55+z,N,2.35-z,B+.55-z,N,2.35-z,B+.55-z,N,1.15+z,B+.55-z,N,1.15+z,B+.55-z,N,1.15+z,B-.55+z)}u.seg(w,.6),u.box(2*t+.3,.1,-s+.3,0,e+.05,s/2,_,0);let R=i?o+.4/h+.02:p;u.box(R-t+.1,.1,2*t+.2,(t+R)/2,e+.05,r,_,0);let F=[];for(let N=-1.2;N>s;N-=2.4)F.push(-t,e-.003,N,t,e-.003,N);for(let N=t+1.2;N<R;N+=2.4)F.push(N,e-.003,d,N,e-.003,y);u.seg(F,.15);for(let N of[-.65,.65])u.box(.12,.04,-s-1.6,N,e-.02,s/2-.2,ve(.78),.9);for(let N of[r-.65,r+.65])u.box(R-t-1,.04,.12,(t+.6+R)/2,e-.02,N,ve(.78),.9);let E=uh(2.6,.5,fh("Track 7","Bullet Train \xB7 Platform","up"));E.position.set(0,2.55,-4.2),f.add(E),u.seg([-.9,2.8,-4.2,-.9,e,-4.2,.9,2.8,-4.2,.9,e,-4.2],.7),u.box(2.66,.56,.04,0,2.55,-4.23,P.black,.8);let I=uh(2.4,1,fh("Track 7","Bullet Train","right"));I.position.set(-.1,1.85,s+.02),f.add(I),u.box(2.48,1.08,.03,-.1,1.85,s+.005,P.black,.8);let O=null;if(i){let N=Math.atan(h),B=(a-o)/Math.cos(N),V=(o+a)/2,G=c/2,Y=(rt,ht,_t,mt,Ft,Nt)=>{let Lt=new Ue(B+.4,ht,rt);Lt.rotateZ(N),Lt.translate(V+Math.sin(N)*mt,G-Math.cos(N)*mt,_t),u.solid(Lt,Ft,Nt)};Y(1.04,.3,r,.42,P.n3,.5);for(let rt of[-1,1])Y(t-.66,.2,r+rt*(.66+(t-.66)/2),.1,P.n2,.55);for(let rt of[-1,1])Y(.09,.1,r+rt*.62,.02,P.n4,.6);u.box(o-t+.02,.04,2*t,(t+o)/2,.02,r,m,0),u.box(.7,.05,1.04,o-.35,.03,r,P.n4,.75),u.box(l-a+.05,.12,2*t,(a+l)/2,c-.06,r,P.n3,.6),u.box(.7,.05,1.04,a+.35,c+.01,r,P.n4,.75);{let rt=[];for(let ht=-5;ht<=5;ht++){let _t=r+ht*.09;rt.push(o-.7,.06,_t,o,.06,_t,a,c+.04,_t,a+.7,c+.04,_t)}u.seg(rt,.35)}let Q=(rt,ht)=>dh(rt)+ht;for(let rt of[-1,1]){let ht=r+rt*.62,_t=[],mt=[];for(let Lt=o-.9;Lt<=a+.9;Lt+=.25)_t.push([Lt,Q(Lt,.98),ht]),mt.push([Lt,Q(Lt,.12),ht]);u.poly(_t,.95),u.poly(_t.map(([Lt,se,ce])=>[Lt,se-.06,ce]),.5),u.poly(mt,.6);for(let[Lt,se]of[[o-.9,-1],[a+.9,1]]){let ce=[];for(let X=0;X<=10;X++){let Ne=X/10*Math.PI;ce.push([Lt+se*Math.sin(Ne)*.32,Q(Lt,.98)-.43+Math.cos(Ne)*.43,ht])}u.poly(ce,.95)}let Ft=[];for(let Lt=o-.4;Lt<=a+.5;Lt+=1.2)Ft.push(Lt,Q(Lt,.12),ht,Lt,Q(Lt,.92),ht);u.seg(Ft,.28);let Nt=[];for(let Lt=o+.6;Lt<=a;Lt+=2.4)Nt.push(Lt,Q(Lt,.3),ht,Lt+.5,Q(Lt+.5,.8),ht);u.seg(Nt,.18)}let at=Vt.WELL0,z=R,nt=e,ft=(at-z)/Math.cos(N);{let rt=new Ue(ft+.1,.1,2*t+.2);rt.rotateZ(N),rt.translate((z+at)/2,(nt+c-1.15)/2+.05,r),u.fill(rt,_)}u.seg([at,c-1.15,d,at,c-1.15,y,at,c-1.15,d,at,c+.01,d,at,c-1.15,y,at,c+.01,y],.7);{let rt=new Ue(.1,1.25,2*t+.2);rt.translate(at,c-.57,r),u.fill(rt,P.n3)}for(let rt of[r-.65,r+.65]){let ht=new Ue(ft-.6,.04,.12);ht.rotateZ(N),ht.translate((z+at)/2-.05,(nt+c-1.15)/2-.02,rt),u.solid(ht,ve(.78),.9)}for(let rt of[d+.004,y-.004]){let ht=[];for(let _t=o-.6;_t<=l;_t+=.5)ht.push([_t,Math.min(c-.05,Q(_t,2.2)),rt]);u.poly(ht,.3)}let gt=c,dt=1.1;for(let rt of[d+.05,y-.05]){u.seg([at,gt+dt,rt,a-.3,gt+dt,rt,at,gt+.08,rt,a-.3,gt+.08,rt],.85);let ht=[];for(let mt=at;mt<=a-.29;mt+=1.25)ht.push(mt,gt,rt,mt,gt+dt,rt);u.seg(ht,.5);let _t=[];for(let mt=at+.4;mt<a-.8;mt+=2.5)_t.push(mt,gt+.3,rt,mt+.35,gt+.85,rt);u.seg(_t,.2)}u.seg([at-.05,gt+dt,d,at-.05,gt+dt,y,at-.05,gt+.08,d,at-.05,gt+.08,y,at-.05,gt,r,at-.05,gt+dt,r],.85);let Ut=uh(1.8,.42,fh("Track 7","Platform","up"));Ut.position.set(o-1.1,2.62,r),Ut.rotation.y=-Math.PI/2,f.add(Ut),u.box(.03,.48,1.86,o-1.08,2.62,r,P.black,.8),u.seg([o-1.08,2.86,r-.6,o-1.08,e,r-.6,o-1.08,2.86,r+.6,o-1.08,e,r+.6],.7);let Qt=new Zt,Wt=.4,qt=.5,jt=Math.floor((a-o)/Wt)-1,lt=[];for(let rt=-1;rt<jt;rt++){let ht=o+rt*Wt,_t=ht*0+(ht-o)*h,mt=ht+Wt;for(let Ft of[r-qt,r+qt])lt.push(ht,_t,Ft,mt,_t,Ft,mt,_t,Ft,mt,_t+Wt*h,Ft);lt.push(ht,_t,r-qt,ht,_t,r+qt);for(let Ft=1;Ft<8;Ft++){let Nt=ht+Ft/8*Wt;lt.push(Nt,_t+.002,r-qt,Nt,_t+.002,r+qt)}}Qt.seg(lt,.38),O=Qt.build(!1),f.add(O),O.userData.n=jt}return f.add(u.build()),{group:f,update(N){if(!O)return;let B=.4,V=(N*Vt.RIDE%B+B)%B;O.position.set(V,V*Vt.SLOPE,0)}}}Vt.RIDE=2.9;var on={W:13,H:13,Z0:-40,Z1:40,BOARD_Z:-39.2,BOARD_Y:7.2,BOARD_W:18,BOARD_H:7.2,GATE_Z:-32};function Xf(){let i=new xi;i.background=new Jt(P.bg),i.fog=new gi(P.bg,60,150);let{W:t,H:e,Z0:n,Z1:s}=on,r=s-n,o=new Zt,a=new oe(new Se(2*t,r),new _e({map:Hf(1,2*t/12,r/12,P.navy)}));a.rotation.x=-Math.PI/2,i.add(a),o.poly([[-t+1.2,.01,n+1.2],[t-1.2,.01,n+1.2],[t-1.2,.01,s-1.2],[-t+1.2,.01,s-1.2]],.35,!0),o.poly([[-2.4,.01,n+4],[2.4,.01,n+4],[2.4,.01,s-2],[-2.4,.01,s-2]],.22,!0);for(let d of[-1,1]){let y=new Se(r,e);y.rotateY(-d*Math.PI/2),y.translate(d*t,e/2,0),o.fill(y,P.n2);for(let v=n+8;v<s-4;v+=8){let M=d*(t-.02),T=v-2.2,S=v+2.2,x=3.2,b=10.2,D=new Se(4.4,b-x);D.rotateY(-d*Math.PI/2),D.translate(M,(x+b)/2,v),o.fill(D,ve(.42)),o.poly([[M,x,T],[M,x,S],[M,b,S],[M,b,T]],.8,!0);for(let A=1;A<4;A++)o.seg([M,x,T+A*1.1,M,b,T+A*1.1],.35);for(let A=x+1.4;A<b;A+=1.4)o.seg([M,A,T,M,A,S],.35)}for(let v=n+4;v<=s-4;v+=8){let M=d*(t-2.6),T=new Fe(.85,.95,e-2.4,20,1);T.translate(M,1.2+(e-2.4)/2,v),o.solid(T,P.n3,.85,30);for(let S=0;S<8;S++){let x=S/8*Math.PI*2;o.seg([M+Math.cos(x)*.95,1.2,v+Math.sin(x)*.95,M+Math.cos(x)*.85,e-1.2,v+Math.sin(x)*.85],.28)}o.box(2.3,1.2,2.3,M,.6,v,P.n4,.85),o.box(2.4,.5,2.4,M,e-1,v,P.n4,.85),o.box(2,.3,2,M,e-.6,v,P.n4,.6)}o.box(3.6,1.1,r,d*(t-1.8),e-.05,0,P.n3,.85);for(let v=n;v<s;v+=2)o.seg([d*(t-3.6),e-.6,v,d*(t-3.6),e+.5,v],.25)}let l=t,c=36,h=new Se(r,Math.PI,1,c),f=h.attributes.position;for(let d=0;d<f.count;d++){let y=f.getX(d),v=f.getY(d)+Math.PI/2;f.setXYZ(d,Math.cos(v)*l,e+.5+Math.sin(v)*l,y)}o.fill(h,P.n2);for(let d=0;d<=18;d++){let y=d/18*Math.PI,v=Math.cos(y)*l,M=e+.5+Math.sin(y)*l;o.seg([v,M,n,v,M,s],d%3?.18:.4)}for(let d=n;d<=s;d+=3.2){let y=[];for(let v=0;v<=36;v++){let M=v/36*Math.PI;y.push([Math.cos(M)*l,e+.5+Math.sin(M)*l,d])}o.poly(y,Math.round((d-n)/3.2)%5?.18:.45)}for(let d of[n,s]){let y=d<0?1:-1,v=new yn;if(v.moveTo(-t,0),d===n){let w=Vt.HW,R=Vt.H;v.lineTo(-w,0),v.lineTo(-w,R),v.lineTo(w,R),v.lineTo(w,0)}v.lineTo(t,0),v.lineTo(t,e+.5);for(let w=0;w<=36;w++){let R=w/36*Math.PI;v.lineTo(Math.cos(R)*l,e+.5+Math.sin(R)*l)}v.lineTo(-t,0);let M=new Bi(v,24);M.translate(0,0,d),o.fill(M,P.n2);let T=8.5,S=13.5,x=d+y*.04,b=new yn;b.moveTo(-T,3.5),b.lineTo(T,3.5),b.lineTo(T,S);for(let w=0;w<=32;w++){let R=w/32*Math.PI;b.lineTo(Math.cos(R)*T,S+Math.sin(R)*T)}let D=new Bi(b,24);D.translate(0,0,x),o.fill(D,ve(.5));let A=[[-T,3.5,x],[T,3.5,x],[T,S,x]];for(let w=0;w<=32;w++){let R=w/32*Math.PI;A.push([Math.cos(R)*T,S+Math.sin(R)*T,x])}o.poly(A,.9,!0);for(let w=-T+1.7;w<T;w+=1.7){let R=S+Math.sqrt(Math.max(0,T*T-w*w));o.seg([w,3.5,x,w,R,x],.4)}for(let w=3.5+1.6;w<S+T;w+=1.6){let R=w<=S?T:Math.sqrt(Math.max(0,T*T-(w-S)**2));o.seg([-R,w,x,R,w,x],.4)}for(let w=1;w<8;w++){let R=w/8*Math.PI;o.seg([0,S,x,Math.cos(R)*T,S+Math.sin(R)*T,x],.4)}for(let w of[-8.5,8.5])o.poly([[w-1.6,0,x],[w-1.6,4.2,x],[w+1.6,4.2,x],[w+1.6,0,x]],.7)}for(let d=n+12;d<=s-10;d+=16){let v=e+.5+l;o.seg([0,9.8+1.2,d,0,v-.3,d],.35);for(let[M,T,S]of[[1.6,0,.85],[1.1,.7,.6],[.6,1.2,.5]]){let x=[];for(let b=0;b<=32;b++){let D=b/32*Math.PI*2;x.push([Math.cos(D)*M,9.8+T,d+Math.sin(D)*M])}o.poly(x,S)}for(let M=0;M<8;M++){let T=M/8*Math.PI*2;o.seg([Math.cos(T)*1.6,9.8,d+Math.sin(T)*1.6,0,9.8+1.2,d],.35)}}{let d=n+.03,y=Vt.HW,v=Vt.H;o.poly([[-y,0,d],[-y,v,d],[y,v,d],[y,0,d]],.95),o.poly([[-y-.3,0,d],[-y-.3,v+.3,d],[y+.3,v+.3,d],[y+.3,0,d]],.5),o.box(2*y+.6,.3,.06,0,v+.15,d,P.n4,.6);for(let M of[-1,1])o.box(.3,v,.06,M*(y+.15),v/2,d,P.n4,.6)}i.add(o.build());let u=yl(!1);u.group.position.z=n,i.add(u.group);let p=A_();p.group.position.set(0,on.BOARD_Y,on.BOARD_Z+.6),i.add(p.group);let g=R_();g.group.position.set(0,on.BOARD_Y+on.BOARD_H/2+2,on.BOARD_Z+.6),i.add(g.group);let _=C_();_.group.position.z=on.GATE_Z,i.add(_.group);function m(d){p.update(d),g.update()}return{scene:i,board:p,gates:_,update:m}}var ph=[];function qf(i){ph=i}function A_(){let a=-1,l=-1,c=-1,h=Xe(2048,820,()=>{c=-1},{aniso:16}),f=h.userData.ctx,u=new te,{BOARD_W:p,BOARD_H:g}=on,_=new Zt;_.box(p+.6,g+.6,.5,0,0,-.3,P.black,.9);for(let x of[-p/2+1,p/2-1])_.seg([x,g/2+.3,-.3,x,g/2+3.4,-.3],.5);u.add(_.build());let m=new oe(new Se(p,g),new _e({map:h}));m.position.z=.01,u.add(m);let d="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";function y(x,b,D){if(l<0)return b;let A=D-l-x*.06,w="";for(let R=0;R<b.length;R++){let F=R*.035+.25;A>F||b[R]===" "?w+=b[R]:w+=A<0?" ":d[Math.floor(ut(R*31+Math.floor(D*30)+x)*d.length)]}return w}let v=Pt(P.white),M="rgba(244,246,255,.62)";function T(x,b,D,A,w){let R=D;for(f.font=`${b} ${R}px ${A}`;f.measureText(x).width>w&&R>26;)R-=2,f.font=`${b} ${R}px ${A}`}function S(x){f.fillStyle=Pt(P.black),f.fillRect(0,0,2048,820),f.fillStyle=Pt(P.royal),f.fillRect(0,0,2048,128),f.fillStyle=v,f.font=`600 64px ${We}`,f.textBaseline="middle",f.textAlign="left",f.fillText("Departures",48,128/2+2),f.font=`500 40px ${ke}`,f.fillStyle="rgba(244,246,255,.8)",f.fillText("BULLET TRAIN \xB7 TRACK 7",470,128/2+4);let b=new Date,D=String(b.getHours()).padStart(2,"0"),A=String(b.getMinutes()).padStart(2,"0");f.font=`600 58px ${ke}`,f.fillStyle=v,f.textAlign="right",f.fillText(`${D}:${A}`,2e3,128/2+4),f.textAlign="left";let w=178;f.fillStyle="rgba(244,246,255,.22)",f.fillRect(1023,144,2,662);for(let R=0;R<2;R++){let F=R*1024,E=[F+40,F+150,F+1024-40];f.font=`500 28px ${ke}`,f.fillStyle=M,f.textAlign="left",f.fillText("NO.",E[0],156),f.fillText("DESTINATION",E[1],156),f.textAlign="right",f.fillText("STATUS",E[2],156),f.textAlign="left";for(let I=0;I<8;I++){let O=R*8+I,N=ph[O+1];if(!N)continue;let B=w+I*79.5,V=F+14,G=996;O===a?(f.fillStyle=Pt(P.royal,.6),f.fillRect(V,B+3,G,79.5-6),f.fillStyle=v,f.fillRect(V,B+3,7,79.5-6)):I%2&&(f.fillStyle=Pt(P.navy,.9),f.fillRect(V,B+3,G,79.5-6));let Y=B+79.5/2+3;f.font=`500 40px ${ke}`,f.fillStyle=M,f.fillText(y(O,String(O+1).padStart(2,"0"),x),E[0],Y),f.fillStyle=v,T(N.name,600,54,We,560),f.fillText(y(O,N.name,x),E[1],Y);let Q=O===0?"BOARDING":O===a?"BOARD \u2192":"ON TIME";f.font=`500 34px ${ke}`,f.fillStyle=O===0||O===a?v:M,f.textAlign="right",f.fillText(y(O,Q,x),E[2],Y),f.textAlign="left",f.fillStyle="rgba(244,246,255,.1)",f.fillRect(V,B+79.5-2,G,2)}}h.needsUpdate=!0}return{group:u,face:m,flap(x){l=x,c=-1},setHover(x){x!==a&&(a=x,c=-1)},rowAt(x){let b=(1-x.y)*820-128-50,D=Math.floor(b/79.5),A=x.x<.5?0:1,w=A*8+D;return b>=0&&D>=0&&D<8&&ph[w+1]?w:-1},update(x){let b=l>=0&&x-l<2.4,D=b?-2:Math.floor(Date.now()/3e4);(b||D!==c)&&(S(x),c=D)}}}function R_(){let i=new te,t=new Zt,e=(l,c)=>{let h=[];for(let f=0;f<=64;f++){let u=f/64*Math.PI*2;h.push([Math.cos(u)*l,Math.sin(u)*l,.02])}t.poly(h,c)},n=new Cr(1.3,64);t.fill(n,P.navy),e(1.3,.95),e(1.12,.4);for(let l=0;l<12;l++){let c=l/12*Math.PI*2,h=l%3?1:.88;t.seg([Math.sin(c)*h,Math.cos(c)*h,.02,Math.sin(c)*1.1,Math.cos(c)*1.1,.02],.9)}i.add(t.build(!1));let s=new _e({color:P.white}),r=new oe(new Se(.08,.6),s);r.geometry.translate(0,.26,0),r.position.z=.04,i.add(r);let o=new oe(new Se(.05,.92),s);o.geometry.translate(0,.42,0),o.position.z=.05,i.add(o);let a=new oe(new Se(.02,1),new _e({color:P.r2}));return a.geometry.translate(0,.38,0),a.position.z=.06,i.add(a),{group:i,update(){let l=new Date,c=l.getSeconds(),h=l.getMinutes()+c/60,f=l.getHours()%12+h/60;a.rotation.z=-c/60*Math.PI*2,o.rotation.z=-h/60*Math.PI*2,r.rotation.z=-f/12*Math.PI*2}}}function C_(){let i=new te,t=new Zt,e=[-4.55,-3.25,-1.95,-.65,.65,1.95,3.25,4.55];for(let l of e)t.box(.26,1.05,1.7,l,.525,0,P.n3,.9),t.box(.28,.06,1.72,l,1.08,0,P.black,.6),t.seg([l,1.115,-.7,l,1.115,.7],.9);for(let l of[-1,1])t.box(7,1.1,.05,l*8.6,.55,0,ve(.3),.6);for(let l=0;l<e.length-1;l++){let c=(e[l]+e[l+1])/2;t.poly([[c-.25,.01,2.2],[c,.01,1.7],[c+.25,.01,2.2]],.5)}i.add(t.build());let n=[],s=new _e({color:ve(.55),transparent:!0,opacity:.55,side:rn,depthWrite:!1}),r=new In({color:P.white,transparent:!0,opacity:.85}),o=new Se(.46,.75),a=new Ui(o);for(let l=0;l<e.length-1;l++)for(let c of[0,1]){let h=new te;h.position.set(c?e[l+1]-.13:e[l]+.13,.85,0);let f=new oe(o,s);f.position.x=c?-.23:.23,h.add(f);let u=new ii(a,r);u.position.x=f.position.x,h.add(u),i.add(h),n.push({pivot:h,side:c,lane:l})}return{group:i,open(l){for(let c of n)c.lane===3&&(c.pivot.rotation.y=(c.side?1:-1)*l*1.45)}}}var vt={LEN:104,NOSE:17,A:1.7,CY:2.35,B:1.85,N:4,DOOR_Z:50.6,DOOR_W:1.1,DOOR_Y0:1.2,DOOR_Y1:3.3,FLOOR:1.2,ROW0:28.3,PITCH:1.04,ROWS:20,SEAT_ROW:16,CAR:[26,52]},no=vt.ROW0+vt.SEAT_ROW*vt.PITCH;function eo(i){let t=Math.min(vn(i/vt.NOSE,0,1),vn((vt.LEN-i)/vt.NOSE,0,1)),e=vt.A*(.16+.84*Math.pow(t,.45)),n=1.22+(vt.CY+vt.B-1.22)*(1-Math.pow(1-t,2.3)),s=vt.CY-vt.B+.6*Math.pow(1-t,1.6);return{hw:e,cy:(n+s)/2,hh:(n-s)/2}}function Yf(i){let t=(i-vt.CY)/vt.B;return Math.sign(t)*Math.asin(Math.pow(Math.abs(t),vt.N/2))}function Zf(i,t){return Math.sign(i)*Math.pow(Math.abs(i),t)}function to(i,t,e=0){let n=eo(i);return[(n.hw+e)*Zf(Math.cos(t),2/vt.N),n.cy+(n.hh+e)*Zf(Math.sin(t),2/vt.N),i]}function Je(i,t,e=.004){let n=eo(i),s=(t-n.cy)/n.hh;return Math.abs(s)>=.999?null:[(n.hw+e)*Math.pow(1-Math.pow(Math.abs(s),vt.N),1/vt.N),t,i]}function $f(i,t,e){let n=[],s=[],r=[],o=t.length;for(let l of i)for(let c of t){let h=to(l,c);n.push(...h),s.push(l/vt.LEN,(h[1]-.5)/3.7)}for(let l=0;l<i.length-1;l++)for(let c=0;c<o-1;c++){if(e&&!e(i[l],i[l+1],t[c],t[c+1]))continue;let h=l*o+c,f=h+1,u=h+o,p=u+1;r.push(h,f,u,f,p,u)}let a=new me;return a.setAttribute("position",new ie(n,3)),a.setAttribute("uv",new ie(s,2)),a.setIndex(r),a}var $s=[[0,26],[26,52],[52,78],[78,vt.LEN]];function P_(){let i=[];for(let[t,e]of $s){let n=Math.max(t+3.2,vt.NOSE-1),s=Math.min(e-3.2,vt.LEN-vt.NOSE+1);for(let r=n;r<s;r+=1.04)i.push(r)}return i}function vl(){let i=[];for(let[t,e]of $s)t>1&&i.push(t+1.4),e<vt.LEN-1&&i.push(e-1.4);return i}function I_(){let e=s=>s/vt.LEN*4096,n=s=>512-(s-.5)/3.7*512;return Xe(4096,512,s=>{s.fillStyle=Pt(P.n3),s.fillRect(0,0,4096,512),s.fillStyle=Pt(P.navy),s.fillRect(0,n(.95),4096,512-n(.95)),s.fillStyle=Pt(P.royal),s.fillRect(0,n(1.78),4096,n(1.5)-n(1.78));for(let r of vl())s.fillStyle=Pt(P.n4),s.fillRect(e(r-.55),n(3.3),e(1.1),n(1.2)-n(3.3));for(let[r,o]of[[7.2,13.4],[vt.LEN-13.4,vt.LEN-7.2]]){s.fillStyle=Pt(P.black),s.beginPath();let a=r<50,l=a?r:o,c=a?o:r;s.moveTo(e(l),n(3.02)),s.quadraticCurveTo(e((l+c)/2),n(3.5),e(c),n(4.3)),s.lineTo(e(c),n(4.4)),s.lineTo(e(l),n(4.4)),s.closePath(),s.fill()}s.fillStyle=Pt(P.white),s.fillRect(e(1.2),n(1.62),e(2.6),n(1.38)-n(1.62)),s.fillRect(e(vt.LEN-3.8),n(1.62),e(2.6),n(1.38)-n(1.62)),s.font=`600 44px ${We}`,s.textBaseline="middle",s.fillStyle=Pt(P.white);for(let r of[18.5,70.5])s.save(),s.scale(1,1.6),s.fillText("BULLET TRAIN",e(r),n(1.2)/1.6),s.restore();s.font=`600 34px ${ke}`;for(let[r,[o]]of $s.entries())s.fillText(String(r+6),e(o+3.6),n(3.55))},{aniso:16})}function Jf(){let i=new te,t=[];for(let E=0;E<vt.NOSE;E+=.3)t.push(E);for(let E=vt.NOSE;E<=vt.LEN-vt.NOSE;E+=1)t.push(E);for(let E=vt.LEN-vt.NOSE+.3;E<vt.LEN;E+=.3)t.push(E);t.push(vt.LEN);let e=vt.DOOR_Z-vt.DOOR_W/2,n=vt.DOOR_Z+vt.DOOR_W/2;t.push(e,n),t.sort((E,I)=>E-I);let s=Yf(vt.DOOR_Y0),r=Yf(vt.DOOR_Y1),o=[];for(let E=0;E<=64;E++)o.push(-Math.PI+E/64*Math.PI*2);o.push(s,r),o.sort((E,I)=>E-I);let a=(E,I,O,N)=>!(E>=e-1e-6&&I<=n+1e-6&&O>=s-1e-6&&N<=r+1e-6),l=new _e({map:I_(),polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});i.add(new oe($f(t,o,a),l));for(let E of[0,vt.LEN]){let I=eo(E),O=new oe(new vi(1,20,12),new _e({color:P.n3}));O.scale.set(I.hw,I.hh,.25),O.position.set(0,I.cy,E),i.add(O)}let c=new Zt,h=(E,I,O=.006)=>{let N=[];for(let B=0;B<=48;B++)N.push(to(E,-Math.PI+B/48*Math.PI*2,O));c.poly(N,I)};for(let E=.6;E<vt.NOSE;E+=1.2)h(E,.4),h(vt.LEN-E,.4);for(let[E]of $s.slice(1))h(E-.18,.75),h(E+.18,.75);let f=[];for(let E=.15;E<=vt.LEN-.15;E+=.5)f.push(E);for(let E of[Math.PI/2,1.05,Math.PI-1.05,0,Math.PI,-.7,-Math.PI+.7])c.poly(f.map(I=>to(I,E,.006)),E===Math.PI/2?.7:.4);for(let E of[.95,1.5,1.78,2.05,2.95])for(let I of[-1,1]){let O=[];for(let N of f){let B=Je(N,E);B?O.push([I*B[0],B[1],B[2]]):O.length&&(O.length>1&&c.poly(O,E===2.05||E===2.95?.22:.6),O=[])}O.length>1&&c.poly(O,E===2.05||E===2.95?.22:.6)}let u=(E,I,O,N,B,V)=>{let G=[];for(let Y=0;Y<=4;Y++){let Q=Je(E+(I-E)*Y/4,O);Q&&G.push([B*Q[0],O,Q[2]])}for(let Y=0;Y<=4;Y++){let Q=O+(N-O)*Y/4,at=Je(I,Q);at&&G.push([B*at[0],Q,I])}for(let Y=0;Y<=4;Y++){let Q=Je(I-(I-E)*Y/4,N);Q&&G.push([B*Q[0],N,Q[2]])}for(let Y=0;Y<=4;Y++){let Q=N-(N-O)*Y/4,at=Je(E,Q);at&&G.push([B*at[0],Q,E])}G.length>2&&c.poly(G,V,!0)},p=[],g=(E,I,O,N,B)=>{let Y=[];for(let Q=0;Q<=3;Q++){let at=[];for(let z=0;z<=2;z++){let nt=E+(I-E)*Q/3,ft=O+(N-O)*z/2,gt=Je(nt,ft,.012);at.push(gt?[B*gt[0],ft,nt]:null)}Y.push(at)}for(let Q=0;Q<3;Q++)for(let at=0;at<2;at++){let z=Y[Q][at],nt=Y[Q+1][at],ft=Y[Q][at+1],gt=Y[Q+1][at+1];z&&nt&&ft&&gt&&p.push(...z,...nt,...ft,...nt,...gt,...ft)}};for(let E of P_())for(let I of[-1,1])u(E-.31,E+.31,2.05,2.95,I,.75),g(E-.3,E+.3,2.06,2.94,I);for(let E of vl())for(let I of[-1,1])I>0&&Math.abs(E-vt.DOOR_Z)<.1||(u(E-.2,E+.2,2.3,2.95,I,.6),g(E-.19,E+.19,2.31,2.94,I));{let E=new me;E.setAttribute("position",new ie(p,3)),c.fill(E,ve(.45))}for(let E of vl())for(let I of[-1,1])I>0&&Math.abs(E-vt.DOOR_Z)<.1||u(E-.55,E+.55,1.2,3.3,I,.8);for(let E of[-1,1])for(let[I,O]of[[7.2,13.4],[vt.LEN-7.2,vt.LEN-13.4]]){let N=[];for(let B=0;B<=10;B++){let V=I+(O-I)*B/10,G=3.02+(4.3-3.02)*Math.pow(B/10,1.6),Y=Je(V,G,.01);Y&&N.push([E*Y[0],G,V])}c.poly(N,.85)}c.box(2.6,.5,vt.LEN-18,0,.62,vt.LEN/2,P.black,.5);for(let E of[[6,22],[30,48],[56,74],[82,98]])for(let I of E){c.box(2.3,.4,2.6,0,.5,I,P.black,.7);for(let O of[-.85,.85])for(let N of[-1,1]){let B=[];for(let V=0;V<=20;V++){let G=V/20*Math.PI*2;B.push([N*1.2,.43+Math.sin(G)*.43,I+O+Math.cos(G)*.43])}c.poly(B,.7)}}let _=vt.CY+vt.B-.05;c.box(1.6,.3,3.4,0,_+.1,64,P.n4,.8),c.poly([[0,_+.25,65.3],[0,_+1,64.2],[0,_+1.6,64.9]],.85),c.seg([-.7,_+1.6,64.9,.7,_+1.6,64.9],.85);let m=(E,I,O,N,B,V)=>u(E,I,O,N,B,V);for(let E of[-1,1]){for(let[O,N]of[[2.4,4],[vt.LEN-4,vt.LEN-2.4]]){let B=[];for(let G=0;G<=16;G++){let Y=G/16*Math.PI*2,Q=(O+N)/2+Math.cos(Y)*(N-O)/2,at=1.62+Math.sin(Y)*.09,z=Je(Q,at,.01);z&&B.push([E*z[0],at,Q])}B.length>4&&c.poly(B,.95,!0);let V=[];for(let G=0;G<=8;G++){let Y=O+.2+(N-O-.4)*G/8,Q=Je(Y,1.62,.012);Q&&V.push([E*Q[0],1.62,Y])}V.length>1&&c.poly(V,.6)}let I=[];for(let O=vt.NOSE-4;O<=vt.LEN-vt.NOSE+4;O+=.5){let N=Je(O,1.86,.006);N&&I.push([E*N[0],1.86,O])}c.poly(I,.45);for(let[O,N]of $s)for(let B=O+6.5;B<N-3;B+=6.5)if(!(B<vt.NOSE||B>vt.LEN-vt.NOSE))for(let[V,G]of[[.98,1.48],[1.8,2.02],[2.98,3.5]]){let Y=Je(B,V),Q=Je(B,G);Y&&Q&&c.seg([E*Y[0],V,B,E*Q[0],G,B],.3)}for(let[O,N]of[[23.6,28.4],[49.6,54.4],[75.6,80.4]])m(O,N,.62,.92,E,.35);for(let O=10;O<vt.LEN-10;O+=2.2){let N=Je(O,.62),B=Je(O,.92);N&&B&&!$s.some(([V])=>Math.abs(O-V)<1.6)&&c.seg([E*N[0],.62,O,E*B[0],.92,O],.18)}for(let O of vl()){let N=O+.64,B=Je(N,2,.01),V=Je(N,2.32,.01);B&&V&&c.seg([E*B[0],2,N,E*V[0],2.32,N],.8)}}for(let E of[21.5,38,72,82.5]){let I=eo(E).cy+eo(E).hh;c.box(1.3,.32,4.6,0,I+.12,E,P.n4,.75),c.seg([-.5,I+.29,E-2,.5,I+.29,E-2,-.5,I+.29,E+2,.5,I+.29,E+2],.4)}for(let E of[-1.2,1.2]){let I=[];for(let O=0;O<=6;O++)I.push(.45,_+.25+O*.05,64+E,.55,_+.25+O*.05,64+E);c.seg(I,.5)}for(let E of[[6,22],[30,48],[56,74],[82,98]])for(let I of E)for(let O of[-1,1]){let N=O*1.27;c.seg([N,.36,I-1.45,N,.36,I+1.45,N,.74,I-1.2,N,.74,I+1.2,N,.36,I-1.45,N,.74,I-1.2,N,.36,I+1.45,N,.74,I+1.2],.75);for(let B of[-.85,.85]){c.box(.18,.2,.32,N,.43,I+B,P.n3,.6);let V=[];for(let G=0;G<6;G++)V.push(N,.74+G*.04,I+B-.12,N,.76+G*.04,I+B+.12);c.seg(V,.5)}}let d=c.build();i.add(d);let y=[e,(e+n)/2,n],v=[];for(let E=0;E<=12;E++)v.push(s+(r-s)*E/12);let M=new te;M.add(new oe($f(y,v,null),new _e({color:P.n4,side:rn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})));let T=new Zt,S=[];for(let E=0;E<=12;E++)S.push(to(e,v[E],.008));for(let E=12;E>=0;E--)S.push(to(n,v[E],.008));T.poly(S,.95,!0);let x=2.3,b=2.95,D=vt.DOOR_Z-.2,A=vt.DOOR_Z+.2,w=[Je(D,x),Je(A,x),Je(A,b),Je(D,b)];T.poly(w,.8,!0),M.add(T.build()),i.add(M);function R(E){let I=vn(E/.25,0,1)*.07,O=vn((E-.25)/.75,0,1);M.position.set(I,0,O*(vt.DOOR_W+.05))}let F=L_();return i.add(F.group),{group:i,setDoor:R,inside:F,shell:d}}function L_(){let i=new te,[t,e]=vt.CAR,n=vt.FLOOR,s=1.52,r=27.2,o=49.2,a=new Zt;a.box(2*s,.1,e-t,0,n-.05,(t+e)/2,P.navy,.5);for(let A=t+.5;A<e;A+=1.04)a.seg([-.32,n+.002,A,.32,n+.002,A],.12);a.seg([-.33,n+.003,t,-.33,n+.003,e,.33,n+.003,t,.33,n+.003,e],.35);let l=1.96,c=3.02,h=.46,f=[];for(let A=0;A<vt.ROWS;A++)f.push(vt.ROW0+A*vt.PITCH-.12);let u=ve(.3),p=ve(.2);for(let A of[-1,1]){a.box(.08,l-n,o-r,A*s,(n+l)/2,(r+o)/2,p,.6),a.box(.08,3.22-c,o-r,A*s,(c+3.22)/2,(r+o)/2,u,.6);let w=r;for(let R of f){let F=R-h;F>w&&a.box(.08,c-l,F-w,A*s,(l+c)/2,(w+F)/2,u,.7),w=R+h,a.box(.2,.04,2*h+.1,A*(s-.08),l-.03,R,P.n4,.6)}a.box(.08,c-l,o-w,A*s,(l+c)/2,(w+o)/2,u,.7);for(let R of f){let F=A*(s-.05),E=R-h,I=R+h;a.box(.1,.05,2*h+.1,F,c-.025,R,P.navy,.95),a.box(.1,.05,2*h+.1,F,l+.025,R,P.navy,.95),a.box(.1,c-l,.05,F,(l+c)/2,E+.025,P.navy,.95),a.box(.1,c-l,.05,F,(l+c)/2,I-.025,P.navy,.95);let O=A*(s+.01);a.seg([O,l+.25,E+.12,O,l+.55,E+.32,O,l+.2,E+.3,O,l+.42,E+.45],.16)}for(let[R,F]of[[t,r],[o,e]])if(A>0&&R===o){let E=vt.DOOR_Z-vt.DOOR_W/2,I=vt.DOOR_Z+vt.DOOR_W/2;a.box(.08,3.22-n,E-R,A*s,(n+3.22)/2,(R+E)/2,p,.6),a.box(.08,3.22-n,F-I,A*s,(n+3.22)/2,(I+F)/2,p,.6),a.box(.08,3.22-vt.DOOR_Y1,I-E,A*s,(vt.DOOR_Y1+3.22)/2,vt.DOOR_Z,p,.6);for(let O of[E,I])a.box(.3,vt.DOOR_Y1-n,.04,A*(s+.12),(n+vt.DOOR_Y1)/2,O,P.n4,.7);a.box(.3,.04,I-E,A*(s+.12),n,vt.DOOR_Z,P.n4,.7),a.box(.3,.04,I-E,A*(s+.12),vt.DOOR_Y1,vt.DOOR_Z,P.n4,.7)}else a.box(.08,3.22-n,F-R,A*s,(n+3.22)/2,(R+F)/2,p,.6);a.box(.42,.04,o-r-.4,A*(s-.22),3.1,(r+o)/2,null,.55)}for(let A of[r,o,t+.05,e-.05])a.box(s-.45,3.6-n,.08,-(s+.45)/2,(n+3.6)/2,A,u,.7),a.box(s-.45,3.6-n,.08,(s+.45)/2,(n+3.6)/2,A,u,.7),a.box(.9,3.6-3.32,.08,0,3.46,A,u,.7);for(let A of[-1,1]){let w=A*.58,R=A*1.4,F=o+.045;a.poly([[w,n+.12,F],[R,n+.12,F],[R,3.36,F],[w,3.36,F]],.5,!0),a.poly([[w+A*.08,n+.22,F],[R-A*.08,n+.22,F],[R-A*.08,2.3,F],[w+A*.08,2.3,F]],.25,!0),a.box(Math.abs(R-w)-.04,.05,.03,(w+R)/2,1.02+n*0,F,P.navy,.6)}a.seg([-.45,n,o+.045,-.45,3.32,o+.045,.45,n,o+.045,.45,3.32,o+.045,-.45,3.32,o+.045,.45,3.32,o+.045],.8);{let A=Xe(512,256,(R,F,E)=>{R.fillStyle=Pt(P.royal),R.fillRect(0,0,F,E),R.strokeStyle=Pt(P.white),R.lineWidth=6,R.strokeRect(8,8,F-16,E-16),R.fillStyle=Pt(P.white),R.textBaseline="middle",R.font=`700 150px ${We}`,R.fillText("7",40,E/2+6),R.font=`600 44px ${We}`,R.fillText("Car 7",170,E/2-28),R.font=`500 32px ${ke}`,R.fillStyle=Pt(P.white,.8),R.fillText("SEATS 1\u201320",170,E/2+30)},{aniso:8}),w=new oe(new Se(.44,.22),new _e({map:A,fog:!1}));w.position.set(.9,2.78,o+.05),i.add(w)}let g=3.09,_=Math.asin(s/g),m=new Se(e-t,2*_,1,12),d=m.attributes.position;for(let A=0;A<d.count;A++){let w=d.getX(A)+(t+e)/2,R=Math.PI/2+d.getY(A);d.setXYZ(A,Math.cos(R)*g,3.62-g+Math.sin(R)*g,w)}a.fill(m,ve(.16));for(let A of[-.62,.62])a.box(.1,.03,o-r-.6,A,3.47,(r+o)/2,ve(.75),.9);let y=[-1.13,-.63,.63,1.13],v=new Zt;for(let A=0;A<vt.ROWS;A++){let w=vt.ROW0+A*vt.PITCH;for(let R of y){a.box(.46,.14,.5,R,n+.44,w,P.n4,.55);let F=A===vt.SEAT_ROW&&R===-1.13,E=F?v:a,I=new Ue(.46,.78,.13);I.rotateX(.2),I.translate(R,n+.8,w+.3),E.solid(I,ve(.5),.6);let O=new Ue(.38,.22,.05);O.rotateX(.2),O.translate(R,n+1.04,w+.255),E.solid(O,P.white,0);let N=new Ue(.34,.24,.012);N.translate(0,.12,.072),N.rotateX(.2),N.translate(R,n+.8,w+.3),E.solid(N,P.n4,.55);let B=new Ue(.34,.16,.012);B.translate(0,-.2,.072),B.rotateX(.2),B.translate(R,n+.8,w+.3),E.solid(B,null,.35),a.box(.4,.38,.3,R,n+.19,w+.05,P.navy,.35)}for(let R of[-1.38,-.38,.38,1.38])a.box(.06,.06,.5,R,n+.66,w+.02,P.black,.4)}i.add(a.build(!1));let M=v.build(!1);i.add(M);let T=Xe(1024,96,()=>{},{aniso:8}),S=new _e({map:T,fog:!1});for(let[A,w]of[[r+.06,0],[o-.06,Math.PI]]){let R=new oe(new Se(1.5,.15),S);R.position.set(0,3.16,A),R.rotation.y=w,i.add(R)}let x="",b=-1;function D(A){let w=T.userData.ctx,R=1024,F=96;w.fillStyle=Pt(P.black),w.fillRect(0,0,R,F),w.font=`600 58px ${We}`,w.textBaseline="middle",w.fillStyle=Pt(P.white);let E=w.measureText(x).width+160,I=R-A*160%(E+R);w.fillText(x,I,F/2+2),T.needsUpdate=!0}return{group:i,mySeat:M,setLed(A){x=A},update(A){let w=Math.floor(A*30);x&&w!==b&&(b=w,D(A))}}}var El={L:1e3},mh=i=>-i*El.L,D_=-5.54,td=-.82;function ed(i){let t=new me;return t.setAttribute("position",new ie(i,3)),t}function Yn(i,t,e,{op:n=.3,verts:s=[],vop:r=.7,ringOps:o=null,capTop:a=!0,capBottom:l=!1}={}){let c=[],h=t[0].length;for(let u=0;u<t.length-1;u++){let p=t[u],g=t[u+1];for(let _=0;_<h;_++){let m=(_+1)%h;c.push(...p[_],...p[m],...g[_],...p[m],...g[m],...g[_])}}let f=u=>{let p=[0,0,0];for(let g of u)p[0]+=g[0]/h,p[1]+=g[1]/h,p[2]+=g[2]/h;for(let g=0;g<h;g++)c.push(...p,...u[g],...u[(g+1)%h])};a&&f(t[t.length-1]),l&&f(t[0]),e!=null&&i.fill(ed(c),e),t.forEach((u,p)=>{let g=o?o[p]:n;g>0&&i.poly(u,g,!0)});for(let u of s)i.poly(t.map(p=>p[u]),r)}var bl=(i,t,e,n,s=40,r=0)=>{let o=[];for(let a=0;a<s;a++){let l=r+a/s*Math.PI*2;o.push([i+Math.cos(l)*e,n,t+Math.sin(l)*e])}return o};function Ti(i,t,e,n,s,r={}){let o=r.n||40;Yn(i,n.map(([a,l])=>bl(t,e,Math.max(a,.01),l,o)),s,r)}function Ae(i,t,e,n,s=0){let r=Math.cos(s),o=Math.sin(s);return[[-e/2,-n/2],[e/2,-n/2],[e/2,n/2],[-e/2,n/2]].map(([a,l])=>[i+a*r+l*o,t-a*o+l*r])}function io(i,t,e,n,s,r=0){let o=Math.cos(r),a=Math.sin(r),l=e/2,c=n/2;return[[-l+s,-c],[l-s,-c],[l,-c+s],[l,c-s],[l-s,c],[-l+s,c],[-l,c-s],[-l,-c+s]].map(([h,f])=>[i+h*o+f*a,t-h*a+f*o])}function Te(i,t,e,n,s,{floor:r=4,floorOp:o=.13,mull:a=0,mullOp:l=.1,op:c=.8,roof:h=!0}={}){if(i.prism(t,e,n,s,c,r,o),h&&r>0&&n-e>12){let f=0,u=0;for(let[d,y]of t)f+=d/t.length,u+=y/t.length;let p=t.map(([d,y])=>[f+(d-f)*.9,n+1.1,u+(y-u)*.9]);i.poly(p,Math.min(.5,c*.5),!0);let g=.34+ut(f*.37+u*.11)*.14,_=3+ut(f+u)*3,m=t.map(([d,y])=>[f+(d-f)*g+(d-f)*.08,u+(y-u)*g]);if(i.prism(m,n,n+_,P.n3,c*.8,0),n-e>110){let d=8+ut(f*.9)*14;i.seg([f,n+_,u,f,n+_+d,u,f-2,n+_+d*.6,u,f+2,n+_+d*.6,u],.6)}}if(a>0)for(let f=0;f<t.length;f++){let[u,p]=t[f],[g,_]=t[(f+1)%t.length],m=Math.hypot(g-u,_-p),d=Math.floor(m/a),y=[];for(let v=1;v<d;v++){let M=v/d,T=u+(g-u)*M,S=p+(_-p)*M;y.push(T,e,S,T,n,S)}y.length&&i.seg(y,l)}}var le=(i,t,e)=>{let n=Dn.degToRad(e);return[td-t*Math.cos(n),i-t*Math.sin(n)]};function Yi(i,t,e,n,s,r,{rings:o=9,color:a=P.n2,op:l=.28}={}){let h=[];for(let u=0;u<56;u++){let p=u/56*Math.PI*2;h.push(1+.16*Math.sin(p*2+r)+.09*Math.sin(p*3+r*2.3)+.05*Math.sin(p*5+r*4.1))}let f=[];for(let u=0;u<=o;u++){let p=u/o,g=s*p,_=n*Math.pow(1-p,.62)*(u===o?.04:1)+.5,m=Math.sin(r+p*2)*n*.08*p,d=Math.cos(r*1.7+p*2)*n*.08*p;f.push(h.map((y,v)=>{let M=v/56*Math.PI*2;return[t+m+Math.cos(M)*_*y,g,e+d+Math.sin(M)*_*y]}))}Yn(i,f,a,{op:l,ringOps:f.map((u,p)=>p===0?.45:p===o?0:l)})}function N_(i,t,e,n){return Xe(1024,384,(s,r,o)=>{s.fillStyle=Pt(P.white),s.fillRect(0,0,r,o),s.fillStyle=Pt(P.royal),s.fillRect(0,0,r,14),s.fillStyle=Pt(P.navy),s.textAlign="center",s.textBaseline="middle";let a=120;for(s.font=`600 ${a}px ${We}`;s.measureText(i).width>r-120&&a>60;)a-=4,s.font=`600 ${a}px ${We}`;s.fillText(i,r/2,126),s.font=`500 32px ${ke}`,s.fillStyle=Pt(P.navy,.62),s.fillText(t.toUpperCase(),r/2,210),s.fillStyle=Pt(P.royal),s.fillRect(0,262,r,122),s.fillStyle=Pt(P.white),s.font=`500 40px ${We}`,s.textAlign="left",s.fillText(e?"\u2190  "+e:"",34,323),s.textAlign="right",s.font=`600 44px ${We}`,s.fillText(n?"Next stop: "+n+"  \u2192":"Last stop",r-34,323)},{aniso:16})}function O_(i,t){return Xe(2048,256,(e,n,s)=>{e.fillStyle=Pt(P.navy),e.fillRect(0,0,n,s),e.strokeStyle=Pt(P.white,.6),e.lineWidth=3,e.strokeRect(6,6,n-12,s-12),e.fillStyle=Pt(P.royal),e.fillRect(6,s-30,n-12,24),e.fillStyle=Pt(P.white),e.font=`600 140px ${We}`,e.textBaseline="middle",e.fillText(i,70,s/2-10),e.font=`500 48px ${ke}`,e.fillStyle=Pt(P.white,.7),e.textAlign="right",e.fillText(t.toUpperCase(),n-70,s/2-8)})}function nd(i,t,e,n=!0){return new oe(new Se(t,e),new _e({map:i,fog:n,transparent:!0}))}function U_(i,t,e){return function(s,r,o,a,{lift:l=.12,size:c=.03}={}){let h=Math.hypot(r-td,a-e),f=o+Math.max(8,h*l),u=Xe(1024,96,(d,y,v)=>{d.font=`600 44px ${ke}`;let M=Math.min(y-40,d.measureText(s).width+64);d.clearRect(0,0,y,v),d.fillStyle=Pt(P.bg,.78),d.fillRect((y-M)/2,8,M,v-16),d.strokeStyle=Pt(P.white,.85),d.lineWidth=2,d.strokeRect((y-M)/2+1,9,M-2,v-18),d.fillStyle=Pt(P.royal),d.fillRect((y-M)/2+16,v/2-7,14,14),d.fillStyle=Pt(P.white),d.textBaseline="middle",d.textAlign="left",d.fillText(s,(y-M)/2+44,v/2+2)},{aniso:4}),p=new Fs({map:u,fog:!1,depthWrite:!1,transparent:!0}),g=new br(p);g.center.set(.5,0);let _=h*c;g.scale.set(_*1024/96,_,1),g.position.set(r,f,a),g.renderOrder=5,i.add(g),t.seg([r,o,a,r,f,a],.55);let m=h*.004;t.poly(bl(r,a,m,o,12),.8,!0)}}var Kf={home(i,t,e,n){let[s,r]=le(e,1600,27),o=(v,M)=>{let T=[];for(let S=0;S<3;S++){let x=Math.PI/2+S*2*Math.PI/3,b=[Math.cos(x),Math.sin(x)],D=[-Math.sin(x),Math.cos(x)],A=M/Math.sin(Math.PI/3),w=x+Math.PI/3;T.push([v*b[0]-M*D[0],v*b[1]-M*D[1]],[v*b[0]+M*D[0],v*b[1]+M*D[1]],[A*Math.cos(w),A*Math.sin(w)])}return T},a=[];for(let v=0;v<=14;v++){let M=v/14*334,T=1-M/334,S=9+25*Math.pow(T,1.7),x=4.6+3*T;a.push(o(S,x).map(([b,D])=>[s+b,M,r+D]))}Yn(i,a,P.n4,{op:.16,verts:[0,1,3,4,6,7],vop:.85,ringOps:a.map((v,M)=>M===0?.7:.16),capTop:!1}),Ti(i,s,r,[[9,330],[17,333],[22.5,338],[23,343],[21,349],[16,353],[8,356]],P.n3,{op:.75}),i.poly(bl(s,r,23.1,340.5,40),.9,!0),Ti(i,s,r,[[6.6,356],[6.2,444],[9,446],[9,452],[5,454]],P.n4,{op:.5}),Ti(i,s,r,[[3.4,454],[2.6,500],[1.6,530],[.7,553]],P.n3,{op:.4,n:10,verts:[0,5],vop:.7}),n("CN TOWER \xB7 553 M",s,553,r,{lift:.04});let[l,c]=le(e,760,12),h=102,f=[];for(let v=0;v<=10;v++){let M=v/10*Math.PI/2,T=h*Math.cos(M)*(v===10?.02:1),S=32+54*Math.sin(M);f.push(bl(l,c,T,S,64))}Ti(i,l,c,[[h+2,0],[h+2,22],[h,32]],P.n3,{op:.7,n:64,capTop:!1}),Yn(i,f,P.n2,{op:0,ringOps:f.map((v,M)=>M===0?.8:0)});for(let v of[-.62,-.18,.28]){let M=[];for(let T=0;T<=30;T++){let S=-1+2*T/30,x=Math.sqrt(Math.max(0,1-v*v-S*S*(1-v*v))),b=v*h,D=Math.sqrt(Math.max(0,h*h-b*b)),A=S*D,w=Math.sqrt(Math.max(0,h*h-b*b-A*A));M.push([l+b,32+54*w/h,c+A])}i.poly(M,.6)}for(let v=0;v<24;v++){let M=v/24*Math.PI*2,T=[];for(let S=0;S<=10;S++){let x=S/10*Math.PI/2;T.push([l+Math.cos(M)*h*Math.cos(x),32+54*Math.sin(x),c+Math.sin(M)*h*Math.cos(x)])}i.poly(T,.14)}for(let v=0;v<48;v++){let M=v/48*Math.PI*2;i.seg([l+Math.cos(M)*(h+2.1),0,c+Math.sin(M)*(h+2.1),l+Math.cos(M)*(h+2.1),22,c+Math.sin(M)*(h+2.1)],.25)}n("ROGERS CENTRE",l,86,c,{lift:.05});let u=-95,p=e+70,g=230,_=p-g/2;Te(i,Ae(u-14,_,28,g),0,22,P.n3,{floor:0,mull:0}),i.box(3,2,g,u-.5,23,_,P.n4,.8),Te(i,Ae(u-14,_,22,86),22,34,P.n3,{floor:0});for(let v=0;v<22;v++){let M=_+40-v*3.8095238095238093;i.box(1.3,15,1.3,u+2.2,4.5+7.5,M,P.n4,.7)}i.box(4,1.2,86,u+2,4,_,P.n4,.7),i.box(4.6,2.4,86,u+2.2,20.2,_,P.n4,.8);for(let v of[-1,1])for(let M=0;M<12;M++){let T=_+v*(50+M*5.5);i.seg([u+.02,6,T,u+.02,18,T,u+.02,6,T+2.4,u+.02,18,T+2.4],.3)}n("UNION STATION \xB7 1927",u-14,34,_,{lift:.1});let[m,d]=le(e,300,40);Te(i,Ae(m,d,80,46),0,62,P.n2,{floor:4.3,mull:5}),Te(i,Ae(m,d,40,30),62,104,P.n2,{floor:4.3,mull:4});let y=[];for(let[v,M,T]of[[40,30,104],[26,16,118],[6,4,124]])y.push(Ae(m,d,v,M).map(([S,x])=>[S,T,x]));Yn(i,y,P.n4,{op:.8,verts:[0,1,2,3],vop:.8}),n("ROYAL YORK \xB7 124 M",m,124,d,{lift:.08}),qn(i,e,21,26,[520,1400],[46,78],[70,300])},waterloo(i,t,e,n){let[s,r]=le(e,420,30);for(let u of[0,9]){let p=[];for(let g=0;g<=80;g++){let _=g/80*Math.PI*2;p.push([s+Math.cos(_)*(330+u),.2,r+Math.sin(_)*(260+u)])}i.poly(p,.5)}let[o,a]=le(e,260,22);Te(i,Ae(o,a,46,46),0,8,P.n3,{floor:0}),Te(i,Ae(o,a,36,36),8,46,P.n4,{floor:3.8,floorOp:.2,mull:2.4,mullOp:.22}),i.box(38,2,38,o,47,a,P.n3,.8),n("DANA PORTER LIBRARY",o,48,a,{lift:.12});let[l,c]=le(e,170,-2);Te(i,Ae(l,c,70,34,.12),0,14,P.n3,{floor:4.5,mull:3,mullOp:.14}),Te(i,Ae(l-6,c-26,30,18,.12),0,18,P.n2,{floor:4.5}),n("HAGEY HALL \xB7 AFM",l,14,c,{lift:.14});let[h,f]=le(e,560,48);Te(i,Ae(h,f,150,90,.3),0,16,P.n2,{floor:5,mull:6});for(let u=0;u<8;u++){let p=-60+u*17,g=h+Math.cos(.3)*p,_=f-Math.sin(.3)*p;Ti(i,g,_,[[3,16],[3,24],[3.6,25]],P.n4,{op:.6,n:12})}n("DAVIS CENTRE",h,25,f,{lift:.08});for(let[u,p,g,_,m]of[[5,300,60,30,18],[16,360,50,26,22],[-10,330,40,30,14],[40,260,44,24,20],[60,420,60,30,16]]){let[d,y]=le(e,p,u);Te(i,Ae(d,y,g,_,u*.02),0,m,P.n2,{floor:4,mull:4})}{let[u,p]=le(e,330,-18);Te(i,Ae(u,p,80,44),0,11,P.n3,{floor:5.5,mull:4}),i.box(30,11.4,6,u+25,5.7,p,ve(.4),.8),n("STUDENT LIFE CENTRE",u,11,p,{lift:.14})}hs(i,e,70,[110,520],[-25,70],61)},zc(i,t,e,n){qi(i,e,13,{off:40,len:700,cross:[-330,70,300]});let s=e-150,r=[-21,-17.5,-14,-10.5,-6,6,10.5,14,17.5,21];for(let l of[-24.5,24.5])i.seg([-10,.1,s+l,-2400,.1,s+l],.6);for(let l of r){let c=[];for(let h=-12;h>-2400;h-=12)c.push(h,.1,s+l,h-5,.1,s+l);i.seg(c,.25)}i.box(2390,.2,9,-1205,.1,s,P.royal,.6);for(let l of[-140,-620]){i.box(40,.6,4,l,1.2,s,P.n4,.7);let c=[];for(let h=0;h<=12;h++){let f=h/12*Math.PI;c.push([l,4+Math.sin(f)*2.2,s+Math.cos(f)*4.6])}for(let h of[-20,-10,0,10,20])i.poly(c.map(([f,u,p])=>[f+h,u,p]),.7);i.seg([l-20,4,s-4.6,l+20,4,s-4.6,l-20,4,s+4.6,l+20,4,s+4.6,l-20,6.2,s,l+20,6.2,s],.7)}n("HIGHWAY 7 \xB7 VIVA RAPIDWAY",-140,6,s,{lift:.12});let[o,a]=le(e,110,8);Te(i,Ae(o,a,34,70),0,15,P.n4,{floor:3.8,floorOp:.3,mull:1.6,mullOp:.1}),i.box(36,.8,72,o,15.4,a,P.n3,.8);for(let l=0;l<9;l++){let c=o+30,h=a-32+l*8;i.seg([c-6,.1,h,c+6,.1,h],.35)}i.poly(Ae(o+30,a,14,72).map(([l,c])=>[l,.1,c]),.45,!0),n("500 HIGHWAY 7 E",o,15,a,{lift:.16});for(let[l,c,h,f]of[[30,260,40,22],[46,330,50,28],[-14,240,60,12],[64,480,28,64],[72,560,26,80],[56,700,30,96]]){let[u,p]=le(e,c,l);Te(i,Ae(u,p,h,h*.8),0,f,P.n2,{floor:3.2,mull:3.5})}hs(i,e,40,[60,400],[-30,60],7)},ridc(i,t,e,n){qi(i,e,17,{off:40,len:760}),qn(i,e,33,34,[260,1200],[10,70],[40,240]);let[s,r]=le(e,380,26);n("TORONTO",s,0,r,{lift:.36})},brookfield(i,t,e,n){qi(i,e,29,{off:40,len:760,cross:[-200,60,280]});let[s,r]=le(e,760,18),[o,a]=le(e,700,32),l=(v,M,T,S,x,b)=>{Te(i,io(v,M,T,S,4),0,x,P.n4,{floor:x/(b?53:49),floorOp:.13,mull:3,mullOp:.12}),Te(i,io(v,M,T-6,S-6,3),x,x+6,P.n3,{floor:0}),Te(i,io(v,M,T-14,S-14,2),x+6,x+12,P.n3,{floor:0})};l(s,r,46,40,249,!0),l(o,a,40,36,195,!1),n("TD CANADA TRUST TOWER \xB7 261 M",s,261,r,{lift:.04}),n("BAY WELLINGTON TOWER \xB7 207 M",o,207,a,{lift:.05});let c=(s+o)/2,h=(r+a)/2,f=o-s,u=a-r,p=Math.hypot(f,u),g=f/p,_=u/p,m=-_,d=g,y=[];for(let v=0;v<=26;v++){let M=-p/2+20+v*((p-40)/26),T=[];for(let S=0;S<=14;S++){let x=-1+2*S/14,b=27*(1-x*x*.55)-0,D=c+g*M+m*x*7,A=h+_*M+d*x*7;T.push([D,S===0||S===14?0:b,A])}y.push(T),i.poly(T,.7)}Yn(i,y.map(v=>v.slice(1,14)),ve(.32),{op:0,capTop:!1}),n("ALLEN LAMBERT GALLERIA",c,27,h,{lift:.09});for(let[v,M,T,S]of[[2,360,36,223],[-12,420,34,179],[54,700,40,239]]){let[x,b]=le(e,M,v);Te(i,Ae(x,b,T,T*.6),0,S,P.black,{floor:S/56,floorOp:.1,mull:3,mullOp:.08,op:.65})}qn(i,e,51,20,[700,1500],[0,80],[60,260])},hk(i,t,e,n){let[s,r]=le(e,900,30);i.box(2330,.4,2600,-1235,.2,r,ve(.28),0);let o=[];for(let c=0;c<90;c++){let h=-60-ut(c*3.1)*1500,f=r-1300+ut(c*7.3)*2600,u=8+ut(c)*30;o.push(h,.5,f-u/2,h,.5,f+u/2)}i.seg(o,.3),i.seg([-70,.5,r-1300,-70,.5,r+1300],.6);{let[c,h]=le(e,420,12);n("TOLO HARBOUR",c,0,h,{lift:.06})}let[a,l]=le(e,1900,24);Yi(i,a,l,620,702,2.1,{rings:14,color:P.n3,op:.45}),Yi(i,a+200,l+700,480,678,5.3,{rings:13,color:P.n3,op:.45}),n("MA ON SHAN \xB7 702 M",a,702,l,{lift:.03});for(let c=0;c<16;c++){let[h,f]=le(e,520+ut(c*4.3)*200,-4+c*2.6);Te(i,Ae(h,f,20,20),0,110+ut(c)*60,P.n3,{floor:3,floorOp:.08,mull:4})}Yi(i,560,e-120,380,180,.7,{rings:9});for(let c=0;c<12;c++){let h=120+ut(c*2.2)*160,f=-1.6+ut(c*5.1)*1.5,u=560+Math.cos(f)*h*.85,p=e-120+Math.sin(f)*h*.85,g=180*Math.pow(Math.max(0,1-h*.85/390),1.2);Te(i,Ae(u,p,30,18,f),g-2,g+18+ut(c)*20,P.n4,{floor:3.6,mull:3})}n("CUHK",560,180,e-120,{lift:.1})},gta(i,t,e,n){qi(i,e,11,{off:40,len:760,cross:[-260,70,300]});for(let o=0;o<14;o++){let[a,l]=le(e,560+ut(o*3.3)*160,6+o*2.4),c=90+ut(o*5.1)*70,h=22+ut(o)*10;Te(i,o%3?Ae(a,l,h,h*.8,ut(o*2)*.6):io(a,l,h,h,4),0,c,o%2?P.n3:P.n4,{floor:3,floorOp:.1,mull:3.2,mullOp:.08,op:.7})}{let[o,a]=le(e,600,22);n("NORTH YORK CENTRE",o,160,a,{lift:.05})}qn(i,e,41,12,[1200,1700],[44,70],[30,110]);{let[o,a]=le(e,1450,56);n("MARKHAM",o,80,a,{lift:.04})}let[s,r]=le(e,190,-14);for(let o=0;o<12;o++){let a=r-60+o*10.4,l=7+o%3*3;Te(i,Ae(s,a,14,9.6),0,l,o%2?P.n3:P.n2,{floor:3.4,floorOp:.2,mull:2.4,mullOp:.2}),i.box(.4,.5,9,s+7.2,3.6,a,P.royal,.7)}n("NEWMARKET \xB7 MAIN ST",s,13,r,{lift:.12}),F_(i,e,7,34,[90,420],[14,46]),hs(i,e,70,[70,460],[-20,60],19);{let[o,a]=le(e,320,34);n("AURORA",o,10,a,{lift:.1})}},aviation(i,t,e,n){let[s,r]=le(e,300,20);i.box(46,.2,2400,s-60,.08,r,ve(.3),.7);let o=[];for(let c=r-1180;c<r+1180;c+=40)o.push(s-60,.12,c,s-60,.12,c+22);i.seg(o,.7),i.seg([s-12,.1,r-1200,s-12,.1,r+1200],.4);for(let c=0;c<4;c++){let h=r-120+c*70,f=[];for(let u=0;u<=16;u++){let p=u/16*Math.PI;f.push([s+40+Math.cos(p)*24,Math.sin(p)*18,h])}for(let u of[-25,25])i.poly(f.map(([p,g])=>[p,g,h+u]),.7);i.fill(ed(f.slice(0,-1).flatMap((u,p)=>[u[0],u[1],h-25,f[p+1][0],f[p+1][1],h-25,f[p+1][0],f[p+1][1],h+25,u[0],u[1],h-25,f[p+1][0],f[p+1][1],h+25,u[0],u[1],h+25])),P.n3)}let[a,l]=le(e,220,-6);Ti(i,a,l,[[3,0],[2.6,26],[6,27],[6.5,31],[5,33]],P.n4,{op:.7,n:12}),n("AIRFIELD",s-60,0,r,{lift:.1}),hs(i,e,30,[60,200],[-30,60],37)},baking(i,t,e,n){qi(i,e,23,{off:40,len:600,cross:[-200,120]});let[s,r]=le(e,95,4);for(let o=0;o<9;o++){let a=r-48+o*11,l=8+o%2*4;Te(i,Ae(s,a,16,10.5),0,l,o%2?P.n3:P.n2,{floor:3.6,floorOp:.2,mull:2.6,mullOp:.18});let c=[];for(let h=0;h<5;h++){let f=a-5+h*2.5;c.push(s+8,3.6,f,s+10.4,3,f)}i.seg(c,.6),i.box(2.4,.08,10,s+9.2,3.3,a,o===4?P.royal:P.n4,.6)}n("PATISSERIE",s,12,r,{lift:.14}),qn(i,e,81,12,[380,1100],[10,60],[30,120])},travel(i,t,e,n){let[s,r]=le(e,420,18),o=[];for(let c=0;c<=18;c++){let h=r-180+c*20,f=[];for(let u=0;u<=10;u++){let p=u/10;f.push([s-40+p*80,14+Math.sin(p*Math.PI)*10,h])}o.push(f),i.poly(f,.6)}Yn(i,o,P.n3,{op:0,capTop:!1}),Te(i,Ae(s,r,76,360),0,14,P.n2,{floor:4.5,mull:6});for(let c of[-120,0,120])Te(i,Ae(s+70,r+c,70,14),0,9,P.n3,{floor:0,mull:6});let[a,l]=le(e,620,40);Ti(i,a,l,[[5,0],[3.4,70],[9,72],[10,80],[7,84],[1,92]],P.n4,{op:.7,n:16}),i.box(60,.2,2600,s-260,.08,r,ve(.3),.7),n("AIRPORT",s,24,r,{lift:.08})},kbbq(i,t,e,n){qi(i,e,31,{off:40,len:640,cross:[-180,90]});let[s,r]=le(e,92,0);for(let o=0;o<10;o++){let a=r-55+o*11.5,l=7+o%3*3.5;Te(i,Ae(s,a,15,11),0,l,o%2?P.n2:P.n3,{floor:3.5,floorOp:.2,mull:2.8,mullOp:.18}),i.box(.3,1.2,7,s+7.7,l-1.4,a,o%3?P.n4:P.royal,.8)}n("KOREATOWN \xB7 BLOOR ST",s,14,r,{lift:.12}),qn(i,e,91,14,[400,1200],[0,60],[40,180])},skiing(i,t,e,n){let[s,r]=le(e,900,22);Yi(i,s,r,700,230,3.3,{rings:12,color:P.n3,op:.4}),Yi(i,s-300,r+600,500,160,6.1,{rings:10,color:P.n2,op:.35});for(let a=0;a<5;a++){let l=[];for(let c=0;c<=30;c++){let h=c/30,f=h*640,u=-.9+a*.32+Math.sin(h*9+a)*.08,p=s+Math.cos(u)*f,g=r+Math.sin(u)*f,_=230*Math.pow(Math.max(0,1-f/700),1.3)+1;l.push([p,_,g])}i.poly(l,.75)}let o=[];for(let a=0;a<=10;a++){let l=a/10,c=40+l*560,h=-.2,f=s+Math.cos(h)*c,u=r+Math.sin(h)*c,p=230*Math.pow(Math.max(0,1-c/700),1.3);i.seg([f,p,u,f,p+12,u],.7),o.push([f,p+12,u])}i.poly(o,.6),hs(i,e,90,[60,520],[-30,70],53),n("SKI HILL",s,230,r,{lift:.05})},investing(i,t,e,n){qi(i,e,43,{off:40,len:700}),qn(i,e,63,30,[300,1200],[10,70],[80,280]);let[s,r]=le(e,420,30);n("BAY STREET",s,0,r,{lift:.36})},rainy(i,t,e,n){qn(i,e,77,30,[300,1300],[0,70],[60,260]);let[s,r]=le(e,1500,-25);Ti(i,s,r,[[16,0],[7,330],[22,340],[16,352],[6,356],[5,450],[1,553]],P.n3,{op:.6,n:12});let o=[];for(let a=0;a<900;a++){let l=40+ut(a*1.7)*500,c=-40+ut(a*2.3)*120,[h,f]=le(e,l,c),u=ut(a*3.9)*60,p=1.2+l*.012;o.push(h,u,f,h+p*.25,u-p,f)}i.seg(o,.22);{let[a,l]=le(e,420,8);n("TORONTO IN THE RAIN",a,0,l,{lift:.36})}},shenyang(i,t,e,n){let[s,r]=le(e,260,18),o=(a,l,c,h,f)=>{Te(i,Array.from({length:f},(p,g)=>{let _=g/f*Math.PI*2+Math.PI/f;return[a+Math.cos(_)*c,l+Math.sin(_)*c]}),1.6,1.6+h,P.n3,{floor:0,mull:0});let u=(p,g)=>Array.from({length:f},(_,m)=>{let d=m/f*Math.PI*2+Math.PI/f;return[a+Math.cos(d)*p,g,l+Math.sin(d)*p]});Yn(i,[u(c*1.45,1.6+h),u(c*.9,1.6+h+c*.45),u(c*1.1,1.6+h+c*.42),u(c*.25,1.6+h+c*1.05)],P.n4,{op:.75,verts:Array.from({length:f},(p,g)=>g),vop:.7}),i.box(c*3,1.6,c*3,a,.8,l,P.n2,.6)};o(s,r,9,7,8);for(let a=0;a<5;a++)for(let l of[-1,1]){let c=s+28+a*18,h=r+l*(22+a*2.5);o(c,h,4.2,4.5,4)}n("MUKDEN PALACE \xB7 SHENYANG",s,22,r,{lift:.12}),qn(i,e,87,18,[700,1500],[0,70],[60,200]),hs(i,e,40,[60,240],[-30,60],67)},starwars(i,t,e,n){let[s,r]=le(e,1100,24);Yi(i,s,r,800,180,8.3,{rings:11,color:P.n3,op:.35}),Yi(i,s+200,r-900,600,140,2.9,{rings:10,color:P.n2,op:.3}),hs(i,e,50,[80,600],[-30,70],71)},gaming(i,t,e,n){qi(i,e,57,{off:40,len:600,cross:[-160,160]}),qn(i,e,97,24,[280,1100],[0,70],[40,200])},contact(i,t,e,n,s){let[r,o]=le(e,70,-2),a=nd(Xe(2048,512,(l,c,h)=>{l.clearRect(0,0,c,h),l.fillStyle=Pt(P.white),l.font=`600 300px ${We}`,l.textBaseline="middle",l.textAlign="center",l.fillText("Let's talk.",c/2,h/2)}),60,15);a.position.set(r,24,o),a.scale.setScalar(.62),a.rotation.y=Math.PI/2-.24,s.add(a),i.box(46,.8,2.4,r-1.5,18,o,P.n4,.8,Math.PI/2-.24);for(let l of[-19,-7,7,19]){let c=r-1.5,h=o+l;i.seg([c,0,h,c,18,h],.6)}i.box(3.4,1.4,1.2,0,1,e-120,P.royal,.9),qn(i,e,71,16,[400,1100],[0,70],[40,160])}};function id(i,t,e,n=0,s=P.n4){let r=Math.cos(n),o=Math.sin(n),a=(f,u)=>[t+f*r+u*o,e-f*o+u*r];i.box(1.8,.7,4.4,t,.65,e,s,.7,n);let l=[[-.78,-1.1],[.78,-1.1],[.78,.9],[-.78,.9]].map(([f,u])=>a(f,u)),c=[[-.66,-.6],[.66,-.6],[.66,.55],[-.66,.55]].map(([f,u])=>a(f,u));Yn(i,[l.map(([f,u])=>[f,1,u]),c.map(([f,u])=>[f,1.48,u])],P.n3,{op:.6,verts:[0,1,2,3],vop:.6});let h=[];for(let[f,u]of[[-.92,-1.4],[.92,-1.4],[-.92,1.4],[.92,1.4]]){let[p,g]=a(f,u);h.push(p,.05,g,p,.6,g)}i.seg(h,.5)}function qi(i,t,e,{off:n=40,len:s=700,cross:r=[-180,40,260],lanes:o=2}={}){let a=-n,l=o*3.5,c=t-s/2,h=t+s/2,f=[];for(let g of[0,2*l])f.push(a-g,.06,c,a-g,.06,h);for(let g of[-3,2*l+3])f.push(a-g,.06,c,a-g,.06,h);i.seg(f,.45);let u=[];for(let g=c;g<h;g+=9)for(let _=1;_<2*o;_++)_!==o&&u.push(a-_*3.5,.06,g,a-_*3.5,.06,g+4);i.seg(u,.22),i.seg([a-l+.12,.06,c,a-l+.12,.06,h,a-l-.12,.06,c,a-l-.12,.06,h],.55);for(let g of r){let _=t+g;i.seg([a+3,.06,_-l,-1600,.06,_-l,a+3,.06,_+l,-1600,.06,_+l],.4);let m=[];for(let y=a-2*l-12;y>-1600;y-=10)m.push(y,.06,_,y-5,.06,_);i.seg(m,.2);let d=[];for(let y=-l+.6;y<l;y+=1.1)d.push(a-2*l-1,.06,_+y,a-2*l-5,.06,_+y);i.seg(d,.4)}let p=[];for(let g=c+6;g<h;g+=32)for(let[_,m]of[[a+1.5,-1],[a-2*l-1.5,1]])p.push(_,0,g,_,8,g,_,8,g,_+m*2.2,8.3,g);i.seg(p,.55);for(let g=0;g<Math.round(s/28);g++){let _=Math.floor(ut(e+g*3.7)*2*o),m=c+ut(e+g*5.3)*s;if(r.some(y=>Math.abs(m-t-y)<l+3))continue;let d=a-(_+.5)*3.5;id(i,d,m,0,ut(e+g)>.5?P.n4:P.n2)}}function F_(i,t,e,n,[s,r],[o,a]){for(let l=0;l<n;l++){let[c,h]=le(t,s+ut(e+l*3.1)*(r-s),o+ut(e+l*4.7)*(a-o)),f=9+ut(e+l)*5,u=5+ut(e+l*2.3)*3,p=Math.round(ut(e+l*6.1))*Math.PI/2,g=Ae(c,h,f,f*.75,p);Te(i,g,0,u,P.n3,{floor:0,op:.55}),Yn(i,[g.map(([_,m])=>[_,u,m]),g.map(([_,m])=>[c+(_-c)*.15,u+f*.3,h+(m-h)*.15])],P.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}function qn(i,t,e,n,[s,r],[o,a],[l,c]){for(let h=0;h<n;h++){let f=s+ut(e+h*3.1)*(r-s),u=o+ut(e+h*5.7)*(a-o),p=l+Math.pow(ut(e+h*7.3),1.6)*(c-l),[g,_]=le(t,f,u),m=26+ut(e+h)*22,d=ut(e+h*9.1),y=d<.25?io(g,_,m,m*.8,5):Ae(g,_,m,m*(.6+ut(h)*.5),ut(e+h*2)*.5);Te(i,y,0,p,d<.5?P.n3:d<.8?P.n2:P.n4,{floor:4,floorOp:.09,mull:4,mullOp:.07,op:.6}),d>.7&&Te(i,Ae(g,_,m*.5,m*.4),p,p+10,P.n3,{floor:0,op:.6})}}function hs(i,t,e,[n,s],[r,o],a){for(let l=0;l<e;l++){let[c,h]=le(t,n+ut(a+l*1.7)*(s-n),r+ut(a+l*4.9)*(o-r)),f=7+ut(a+l)*6,u=2.6+ut(a+l*3)*1.6;Ti(i,c,h,[[.2,0],[.2,f*.35],[u,f*.45],[u*.9,f*.75],[.2,f]],P.n3,{op:.22,n:10,ringOps:[0,0,.5,.25,0]})}}function Qf(i,t,e,n,s,r=null){let o=t*(1.85+s/2),a=t*1.85,l=t*(1.85+s);if(!r)i.box(s,1.15,n,o,.575,e,P.n3,.75);else{let u=new yn([[a,e-n/2],[l,e-n/2],[l,e+n/2],[a,e+n/2]].map(([g,_])=>new xt(g,-_)));u.holes.push(new Fi([[r.x0,r.z0],[r.x0,r.z1],[r.x1,r.z1],[r.x1,r.z0]].map(([g,_])=>new xt(g,-_))));let p=new yi(u,{depth:1.15,bevelEnabled:!1});p.rotateX(-Math.PI/2),i.solid(p,P.n3,.75,30)}let c=[];for(let u=e-n/2;u<=e+n/2;u+=2.4)r&&u>r.z0-.01&&u<r.z1+.01?c.push(a,1.152,u,Math.min(a,l)===a?r.x0:r.x1,1.152,u,r.x1,1.152,u,l,1.152,u):c.push(a,1.152,u,l,1.152,u);i.seg(c,.12),i.box(.32,.02,n,t*2.35,1.16,e,P.royal,0),i.seg([t*2.19,1.172,e-n/2,t*2.19,1.172,e+n/2,t*2.51,1.172,e-n/2,t*2.51,1.172,e+n/2],.7);let h=5.6,f=5.4;i.box(f,.3,n-10,t*(1.6+f/2),h,e,P.n4,.8),i.box(.12,.55,n-10,t*1.58,h-.05,e,P.n3,.8);for(let u=e-n/2+10;u<=e+n/2-10;u+=16)i.box(.24,h-1.15,.24,t*(1.6+f*.62),(h+1.15)/2,u,P.n4,.7);i.seg([t*2.6,h-.16,e-n/2+7,t*2.6,h-.16,e+n/2-7],.9)}var sd=[[-26,6],[-23.2,7],[0,7],[2.8,8],[26,8],[28.8,9]],Ml=null;function B_(){return Ml||(Ml=Xe(1024,512,(i,t,e)=>{i.clearRect(0,0,t,e),[6,7,8,9].forEach((o,a)=>{let l=a*256;i.fillStyle=Pt(P.royal),i.beginPath(),i.roundRect(l+24,24,208,208,28),i.fill(),i.strokeStyle=Pt(P.white,.9),i.lineWidth=6,i.beginPath(),i.roundRect(l+40,40,176,176,18),i.stroke(),i.fillStyle=Pt(P.white),i.font=`600 120px ${We}`,i.textAlign="center",i.textBaseline="middle",i.fillText(String(o),l+128,122),i.font=`500 26px ${ke}`,i.fillText("CAR",l+128,196)}),i.fillStyle=Pt(P.white),i.beginPath(),i.arc(128,384,118,0,Math.PI*2),i.fill(),i.strokeStyle=Pt(P.black),i.lineWidth=8,i.beginPath(),i.arc(128,384,110,0,Math.PI*2),i.stroke();for(let o=0;o<60;o++){let a=o/60*Math.PI*2,l=o%5?98:84;i.lineWidth=o%5?3:8,i.beginPath(),i.moveTo(128+Math.sin(a)*l,384-Math.cos(a)*l),i.lineTo(128+Math.sin(a)*104,384-Math.cos(a)*104),i.stroke()}let n=(o,a,l,c)=>{i.strokeStyle=c,i.lineWidth=l,i.lineCap="round",i.beginPath(),i.moveTo(128-Math.sin(o)*14,384+Math.cos(o)*14),i.lineTo(128+Math.sin(o)*a,384-Math.cos(o)*a),i.stroke()};n((10+9/60)/12*Math.PI*2,58,10,Pt(P.black)),n(9/60*Math.PI*2,88,7,Pt(P.black)),n(32/60*Math.PI*2,92,3,Pt(P.royal));let s=256,r=256;i.fillStyle=Pt(P.black),i.fillRect(s,r,768,256),i.strokeStyle=Pt(P.white,.6),i.lineWidth=4,i.strokeRect(s+8,r+8,752,240),i.fillStyle=Pt(P.royal),i.fillRect(s+8,r+8,752,58),i.fillStyle=Pt(P.white),i.textBaseline="middle",i.textAlign="left",i.font=`600 34px ${We}`,i.fillText("Bullet Train",s+30,r+38),i.textAlign="right",i.font=`500 26px ${ke}`,i.fillText("TRACK 7",s+740,r+38),i.textAlign="left",i.font=`500 30px ${ke}`,i.fillStyle=Pt(P.white,.75),i.fillText("CARS",s+30,r+116),i.fillStyle=Pt(P.white),i.font=`600 64px ${We}`,i.fillText("6  \xB7  7  \xB7  8  \xB7  9",s+150,r+118),i.font=`500 26px ${ke}`,i.fillStyle=Pt(P.white,.75),i.fillText("ALL SEATS RESERVED  \xB7  STAND BEHIND THE GATES",s+30,r+196)}),Ml)}function z_(i){let t=[],e=[];for(let[s,r,o,a,l,c,h,f,u,p]of i){let g;p==="up"?g=[[s+a/2,r,o+l/2],[s+a/2,r,o-l/2],[s-a/2,r,o-l/2],[s-a/2,r,o+l/2]]:p==="+x"?g=[[s,r-l/2,o+a/2],[s,r-l/2,o-a/2],[s,r+l/2,o-a/2],[s,r+l/2,o+a/2]]:g=[[s,r-l/2,o-a/2],[s,r-l/2,o+a/2],[s,r+l/2,o+a/2],[s,r+l/2,o-a/2]];let _=[[c,h],[f,h],[f,u],[c,u]];for(let m of[0,1,2,0,2,3])t.push(...g[m]),e.push(..._[m])}let n=new me;return n.setAttribute("position",new ie(t,3)),n.setAttribute("uv",new ie(e,2)),n.computeBoundingSphere(),new oe(n,new _e({map:B_(),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function jf(i,t,e,n){let s=t-n*.1;i.box(.5,.06,2.4,s,1.6,e,P.n4,.75),i.box(.06,.45,2.4,s-n*.25,1.9,e,P.n4,.7);for(let r of[-1,1])i.box(.42,.45,.06,s,1.37,e+r*1,P.n3,.7)}function Sl(i,t,e,n){i.box(.75,1.85,1,t,1.15+.925,e,P.n3,.8);let s=t+n*.376;i.seg([s,1.5,e-.42,s,2.85,e-.42,s,2.85,e-.42,s,2.85,e+.2,s,2.85,e+.2,s,1.5,e+.2,s,1.5,e+.2,s,1.5,e-.42],.8);let r=[];for(let o=1.75;o<2.8;o+=.27)r.push(s,o,e-.42,s,o,e+.2);i.seg(r,.35),i.box(.02,.18,.18,s,2.2,e+.32,P.royal,.6),i.box(.02,.12,.5,s,1.3,e-.1,P.black,.6)}function gh(i,t,e,n){let s=t*2.05,r=1.15,o=1.15+1.25,a=e-56,l=e+58,c=.82,h=sd.map(([y])=>e+y),f=[],u=a;for(let y of h)f.push([u,y-c-.32]),u=y+c+.32;f.push([u,l]);for(let[y,v]of f){if(v-y<.2)continue;i.box(.08,.14,v-y,s,r+.07,(y+v)/2,P.n4,.6),i.box(.12,.05,v-y,s,o,(y+v)/2,P.royal,.85);let M=[];for(let T=y;T<=v+.01;T+=1.6)M.push(s,r+.14,T,s,o,T);i.seg(M,.55),i.seg([s,r+.7,y,s,r+.7,v],.14)}for(let y of h)for(let v of[-1,1]){let M=y+v*(c+.16);i.box(.3,1.3,.32,s+t*.05,r+.65,M,P.n4,.85),i.box(.02,.06,.12,s-t*.1,o-.12,M,P.white,0)}let p=()=>new Zt,g=p(),_=p();for(let y of h)for(let[v,M]of[[g,-1],[_,1]]){let T=y+M*c,S=y;v.seg([s,r+.15,T,s,o-.08,T,s,o-.08,T,s,o-.08,S,s,o-.08,S,s,r+.15,S,s,r+.15,S,s,r+.15,T],.75),v.seg([s,r+.6,T+M*-.1,s,r+1,T+M*-.35],.3)}if(!n){for(let y of[g,_])for(let[v,M]of y.lines)M.forEach(T=>i.seg(Array.from(T),v));return null}let m=g.build(),d=_.build();return{groups:[m,d],set(y){let v=c*y;m.position.z=-v,d.position.z=v}}}function H_(i,t,e,n,s){gh(i,-1,n,!1);let r=e===0?gh(i,1,n,!0):(gh(i,1,n,!1),null);for(let[a,l]of sd){let c=(l-6)*.25,h=[c,.5,c+.25,1];t.push([2.95,1.162,n+a,.9,.9,...h,"up"]),t.push([-2.95,1.162,n+a,.9,.9,...h,"up"])}for(let a of[-1,1]){for(let c of[n+18,n-21])t.push([a*4.31,4.65,c,2.4,.8,.25,0,1,.5,a<0?"+x":"-x"]),i.box(.08,.86,2.48,a*4.36,4.65,c,P.black,.8),i.seg([a*4.36,5.08,c-.9,a*4.36,5.6,c-.9,a*4.36,5.08,c+.9,a*4.36,5.6,c+.9],.6);let l=n-7.5;t.push([a*4.31,4.5,l,.62,.62,0,0,.25,.5,a<0?"+x":"-x"]),i.seg([a*4.36,4.81,l,a*4.36,5.6,l],.6)}let o=-1;for(let a of[6.5,-11,26,-32])jf(i,o*6.7,s+a,1);if(Sl(i,o*8.5,s+15,1),Sl(i,o*8.5,s+16.1,1),e===0){for(let h of[22,38,-14,-30])jf(i,9.6,h,-1);Sl(i,11.3,-8,-1),Sl(i,11.3,-9.1,-1);let a=s+44,l=-6.6;i.box(3.6,2.7,9,l,1.15+1.35,a,P.n2,.8);let c=[];for(let h=a-4.5;h<=a+4.5;h+=1.5)c.push(l+1.81,1.2,h,l+1.81,3.8,h);i.seg(c,.55),i.box(3.8,.12,9.2,l,3.9,a,P.n4,.8)}else{let a=s+38,l=-5.4;i.box(2.8,2.6,8,l,1.15+1.3,a,P.n2,.8);let c=[];for(let h=a-4;h<=a+4;h+=1.6)c.push(l+1.41,1.2,h,l+1.41,3.75,h);i.seg(c,.55),i.box(3,.12,8.2,l,3.8,a,P.n4,.8)}return r}function rd(i){let t=new xi;t.background=new Jt(P.bg),t.fog=new gi(P.bg,320,3400);let e=i.length,n=mh(e-1)-1600,s=1200,r=i.map((w,R)=>mh(R)),o=(w,R)=>r.some(F=>Math.abs(w-F)<R),a=Xe(8,512,(w,R,F)=>{let E=w.createLinearGradient(0,0,0,F);E.addColorStop(0,Pt(P.bg)),E.addColorStop(.34,Pt(P.bg)),E.addColorStop(.47,Pt(P.n3)),E.addColorStop(.5,Pt(P.n4)),E.addColorStop(.52,Pt(P.bg)),E.addColorStop(1,Pt(P.bg)),w.fillStyle=E,w.fillRect(0,0,R,F)}),l=new oe(new vi(5e3,32,32),new _e({map:a,side:Ke,fog:!1,depthWrite:!1}));l.renderOrder=-10,t.add(l);let c=new te,h=new oe(new Se(9e3,9e3),new _e({color:P.navy,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}));h.rotation.x=-Math.PI/2,h.position.y=-.03,c.add(h);let f=Wf(),u=new yn([[-4500,-4500],[4500,-4500],[4500,4500],[-4500,4500]].map(([w,R])=>new xt(w,R)));u.holes.push(new Fi([[f.x0,-f.z0],[f.x0,-f.z1],[f.x1,-f.z1],[f.x1,-f.z0]].map(([w,R])=>new xt(w,R))));let p=new oe(new Bi(u),h.material);p.rotation.x=-Math.PI/2,p.position.y=-.03,p.visible=!1,c.add(p);let g=!1;{let w=new Zt,R=4e3,F=[],E=[];for(let I=-R;I<=R;I+=25)(I%100===0?E:F).push(I,0,-R,I,0,R,-R,0,I,R,0,I);w.seg(F,.07),w.seg(E,.16),c.add(w.build())}t.add(c);let _=new Zt,m=s-n,d=(s+n)/2;_.box(3.6,.3,m,0,.15,d,P.n2,0),_.seg([-1.8,.3,s,-1.8,.3,n,1.8,.3,s,1.8,.3,n],.4),_.seg([-.72,.42,s,-.72,.42,n,.72,.42,s,.72,.42,n],.9);let y=[];for(let w=s;w>n;w-=.65)y.push(-1.25,.31,w,1.25,.31,w);_.seg(y,.22);let v=[],M=[];for(let w=s;w>n;w-=50)if(!o(w,125)){v.push(-3.6,0,w,-3.6,7.4,w,-3.6,6.5,w,.6,6.5,w,-3.6,7,w,.2,6.5,w);for(let R=0;R<50;R+=10)v.push(0,5.45,w-R,0,6.5-Math.sin(R/50*Math.PI)*.4,w-R)}_.seg(v,.55),_.seg([0,5.45,s,0,5.45,n],.5);for(let w=s;w>n;w-=4)o(w,125)||M.push(-6.2,0,w,-6.2,1.3,w,6.2,0,w,6.2,1.3,w);_.seg(M,.25);for(let w of[-6.2,6.2])for(let R of[.6,1.3])_.seg([w,R,s,w,R,n],.22);for(let w=0;w<70;w++){let R=260+ut(w*3.3)*420,F=ut(w*2.3)>.4?-1:1,E=s-ut(w*5.1)*m,I=F*(R*1.4+80+ut(w*7.7)*1500);o(E,900)&&Math.abs(I)<1500||Yi(_,I,E,R,70+ut(w*9.1)*260,w*1.37,{rings:8+Math.floor(ut(w)*5)})}for(let w=0;w<46;w++){let R=ut(w*3.3)>.45?-1:1,F=s-ut(w*7.9)*m,E=R*(70+ut(w*5.1)*380);if(o(F,520))continue;let I=4+Math.floor(ut(w*2.2)*9);for(let O=0;O<I;O++){let N=E+(ut(w*9+O)-.5)*90,B=F+(ut(w*11+O*3)-.5)*140;if(Math.abs(N)<14)continue;let V=9+ut(O*4.7+w)*7,G=5+ut(O*3.1+w)*5,Y=ut(O+w)*3,Q=Ae(N,B,V,V*.75,Y);Te(_,Q,0,G,P.n3,{floor:0,op:.55}),Yn(_,[Q.map(([at,z])=>[at,G,z]),Q.map(([at,z])=>[N+(at-N)*.15,G+V*.3,B+(z-B)*.15])],P.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}_.seg([-140,.05,s,-140,.05,n,-156,.05,s,-156,.05,n],.35);{let w=[];for(let R=s;R>n;R-=24)w.push(-148,.05,R,-148,.05,R-10);_.seg(w,.2)}for(let w=0;w<160;w++){let R=s-ut(w*2.9+.3)*m;o(R,160)||id(_,ut(w*1.3)>.5?-144:-152,R,0,ut(w*7.1)>.5?P.n4:P.n3)}t.add(_.build());let T=[],S=null;i.forEach((w,R)=>{let F=mh(R),E=new te,I=new Zt,O=R>0?i[R-1].name:"",N=R<e-1?i[R+1].name:"",B=F+D_;Qf(I,-1,F-10,230,7.2),Qf(I,1,F-10,230,R===0?10:6,R===0?f:null);let V=new _e({map:N_(w.name,R===0?"Start of the line":w.kick.indexOf(w.when)>=0?w.kick:w.when+" \xB7 "+w.kick,O,N)});V.color.setScalar(.92);for(let z of[B-1.95,B-42,B+36,B-80,B+74]){let nt=new oe(new Se(2.1,.79),V);nt.rotation.y=Math.PI/2,nt.position.set(-4.27,3.2,z),E.add(nt),I.box(.06,.87,2.18,-4.31,3.2,z,P.n4,.8),I.seg([-4.31,1.15,z-.9,-4.31,2.76,z-.9,-4.31,1.15,z+.9,-4.31,2.76,z+.9],.8)}for(let z of[B-1.95,B+36,B-42]){let nt=new oe(new Se(3.3,1.24),V);nt.rotation.y=-Math.PI/2,nt.position.set(4.27,3.15,z),E.add(nt),I.box(.06,1.34,3.42,4.31,3.15,z,P.n4,.8),I.seg([4.31,1.15,z-1.5,4.31,2.48,z-1.5,4.31,1.15,z+1.5,4.31,2.48,z+1.5],.8)}let G=new _e({map:O_(w.name,R===0?"Bullet Train \xB7 Track 7":"Stop "+R+" \xB7 "+w.when)});for(let z of[B-22,B+58]){let nt=new oe(new Se(9,1.12),G);nt.rotation.y=Math.PI/2,nt.position.set(-1.5,4.75,z),E.add(nt);let ft=new oe(new Se(9,1.12),G);ft.rotation.y=-Math.PI/2,ft.position.set(1.5,4.75,z+14),E.add(ft)}if(R===0){for(let z=-120;z<=100;z+=9){let nt=[];for(let ft=0;ft<=32;ft++){let gt=ft/32*Math.PI;nt.push([Math.cos(gt)*13,4.2+Math.sin(gt)*11,z])}I.poly(nt,.45)}for(let z=1;z<16;z++){let nt=z/16*Math.PI;I.seg([Math.cos(nt)*13,4.2+Math.sin(nt)*11,-120,Math.cos(nt)*13,4.2+Math.sin(nt)*11,100],.18)}for(let[z,nt,ft]of[[13,"Bullet Train","Track 7"],[-16,"Next: "+(i[1]?i[1].name:""),"Now boarding"]]){let gt=nd(Xe(1024,256,(dt,Ut,Qt)=>{dt.fillStyle=Pt(P.black),dt.fillRect(0,0,Ut,Qt),dt.strokeStyle=Pt(P.white,.7),dt.lineWidth=4,dt.strokeRect(6,6,Ut-12,Qt-12),dt.fillStyle=Pt(P.white),dt.font=`600 96px ${We}`,dt.textBaseline="middle",dt.fillText(nt,44,Qt/2-6),dt.font=`500 44px ${ke}`,dt.fillStyle=Pt(P.white,.75),dt.textAlign="right",dt.fillText(ft.toUpperCase(),Ut-44,Qt/2-2),dt.fillStyle=Pt(P.royal),dt.fillRect(6,Qt-22,Ut-12,16)}),5.6,1.4);gt.position.set(4.6,5,z),gt.rotation.y=-Math.PI/2,E.add(gt),I.seg([4.6,5.7,z-2.4,4.6,7.4,z-2.4,4.6,5.7,z+2.4,4.6,7.4,z+2.4],.6)}}let Y=[],Q=H_(I,Y,R,F,B);Q&&(Q.groups.forEach(z=>E.add(z)),S=Q),E.add(z_(Y));let at=U_(E,I,B);(Kf[w.id]||Kf.ridc)(I,F,B,at,E),I._extra&&I._extra.forEach(z=>E.add(z)),E.add(I.build()),t.add(E),T.push({g:E,zc:F})});let x=yl(!0);x.group.rotation.y=Math.PI/2,x.group.position.set(Vt.TX,Vt.TY,Vt.TZ),t.add(x.group);let b=new oe(new Ue(f.x1-f.x0,.06,f.z1-f.z0),new _e({color:P.n3}));b.position.set((f.x0+f.x1)/2,1.12,(f.z0+f.z1)/2),t.add(b);function D(w){g=!!w,x.group.visible=g,b.visible=!g,h.visible=!g,p.visible=g}D(!1);function A(w,R,F){l.position.copy(F.position),g?(c.position.x=0,c.position.z=0,x.update(w)):(c.position.x=Math.round(F.position.x/100)*100,c.position.z=Math.round(F.position.z/100)*100);for(let E of T)E.g.visible=Math.abs(F.position.z-E.zc)<3600}return{scene:t,update:A,setWell:D,setGate:w=>S&&S.set(w)}}var An=(i,t,e)=>i<t?t:i>e?e:i,Tl=i=>(i=An(i,0,1),i*i*(3-2*i)),wi=i=>(i=An(i,0,1),i*i*i*(i*(i*6-15)+10)),od=i=>1-Math.pow(1-An(i,0,1),3),xh=(i,t,e)=>i+(t-i)*e;var wl=Math.PI/180;function ad(i,t){let e=i.length,n=[],s=new Array(e).fill(0);for(let r=0;r<e-1;r++)n.push((t[r+1]-t[r])/Math.max(1e-6,i[r+1]-i[r]));for(let r=1;r<e-1;r++)s[r]=n[r-1]*n[r]<=0?0:(n[r-1]+n[r])/2;for(let r=0;r<e-1;r++){if(n[r]===0){s[r]=0,s[r+1]=0;continue}let o=s[r]/n[r],a=s[r+1]/n[r],l=o*o+a*a;if(l>9){let c=3/Math.sqrt(l);s[r]=c*o*n[r],s[r+1]=c*a*n[r]}}return r=>{if(r<=i[0])return t[0];if(r>=i[e-1])return t[e-1];let o=0;for(;o<e-2&&r>i[o+1];)o++;let a=i[o+1]-i[o],l=(r-i[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*s[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*s[o+1]}}function ld(i,t,e,n){let s=Vf(e),r=n.clone().sub(e),o=new W(-r.z,r.y,r.x),a=Math.atan2(-o.x,-o.z)/wl,l=Math.atan2(o.y,Math.hypot(o.x,o.z))/wl,c=Vt.BZ,h=1.7,f=Vt.RISE+1.62,u=[[0,h,i+40,0,t],[0,h,15,0,1.5],[0,h,8.5,0,-4.5],[0,h,2.2,0,-2],[0,h,-3.8,0,0],[0,h,-8.4,0,0],[.42,h,-12,-36,0],[2.3,h,-13.62,-80,1.5],[4.6,h,c,-90,5]];for(let G=6;G<=Vt.E1+.9;G+=.75){let Y=An((G-Vt.E0)/(Vt.E1-Vt.E0),0,1),Q=G<Vt.E0?5+3*wi((G-5)/2):8-8*wi((Y-.72)/.28);u.push([G,dh(G)+1.66,c,-90,Q])}u.push([Vt.TOP-.2,f,c-.05,-91,-.5]),u.push([Vt.TOP+1.5,f,c-.55,-72,-1]),u.push([Vt.TOP+3,f,c-1.85,-40,-1]),u.push([s.x,f,s.z,a,l]);let p=u.map(G=>new W(G[0],G[1],G[2])),g=new Gs(p,!1,"centripetal"),_=4e3,m=g.getLengths(_),d=m[_],y=u.map((G,Y)=>{let Q=Y/(u.length-1);return m[Math.round(Q*_)]}),v=ad(y,u.map(G=>G[3])),M=ad(y,u.map(G=>G[4])),T=.02,S=Math.ceil(d/T)+1,x=new Float32Array(S),b=new Float32Array(S),D=new W,A=G=>G.z>.5?6.2:G.x<Vt.E0-.6?4.4:G.x<=Vt.E1+.4?Vt.RIDE/Math.cos(Math.PI/6):3.1,w=new Float32Array(S);for(let G=0;G<S;G++)g.getPointAt(Math.min(1,G*T/d),D),w[G]=A(D);let R=Math.round(1.6/T),F=0,E=new Float64Array(S+1);for(let G=0;G<S;G++)F+=w[G],E[G+1]=F;for(let G=0;G<S;G++){let Y=Math.max(0,G-R),Q=Math.min(S,G+R+1);x[G]=(E[Q]-E[Y])/(Q-Y)}for(let G=0;G<S;G++){let Y=G*T;x[G]=Math.max(.02,Math.min(x[G],.45+Math.sqrt(2*2.4*Y),Math.sqrt(2*1.5*Math.max(0,d-Y))))}b[0]=0;for(let G=1;G<S;G++)b[G]=b[G-1]+T*2/(x[G]+x[G-1]);let I=b[S-1],O=d,N=d;for(let G=0;G<S;G++)if(g.getPointAt(Math.min(1,G*T/d),D),O===d&&D.z<Vt.CUT_Z&&D.x<.5&&(O=G*T),N===d&&D.x>Vt.E0){N=G*T;break}let B=new W,V=new W;return{T:I,L:d,sCut:O,sEsc:N,at(G){let Y;if(G>=I)Y=d;else{let z=0,nt=S-1;for(;nt-z>1;){let gt=z+nt>>1;b[gt]<=G?z=gt:nt=gt}let ft=(G-b[z])/Math.max(1e-6,b[nt]-b[z]);Y=(z+ft)*T}Y=An(Y,0,d),g.getPointAt(Y/d,B);let Q=v(Y)*wl,at=M(Y)*wl;return V.set(-Math.sin(Q)*Math.cos(at),Math.sin(at),-Math.cos(Q)*Math.cos(at)),{s:Y,pos:B,dir:V,done:G>=I}}}}var Pe=(i,t,e)=>new W(i,t,e),qe=(i,t,e)=>{let n=vn((e-i)/(t-i),0,1);return n*n*(3-2*n)},Zn=(i,t,e)=>i+(t-i)*e,ud=new Jt(P.bg),cd=new Jt(P.white);function Js(i){let t=new me;return t.setAttribute("position",new ie(i,3)),t}function Be(i,t,e,{op:n=.3,ringOps:s=null,verts:r=[],vop:o=.7,capA:a=!1,capB:l=!0}={}){let c=[],h=t[0].length;for(let u=0;u<t.length-1;u++){let p=t[u],g=t[u+1];for(let _=0;_<h;_++){let m=(_+1)%h;c.push(...p[_],...p[m],...g[_],...p[m],...g[m],...g[_])}}let f=u=>{let p=[0,0,0];for(let g of u)p[0]+=g[0]/h,p[1]+=g[1]/h,p[2]+=g[2]/h;for(let g=0;g<h;g++)c.push(...p,...u[g],...u[(g+1)%h])};a&&f(t[0]),l&&f(t[t.length-1]),e!=null&&i.fill(Js(c),e),t.forEach((u,p)=>{let g=s?s[p]:n;g>0&&i.poly(u,g,!0)});for(let u of r)i.poly(t.map(p=>p[u]),o)}var ge=(i,t,e,n,s,r,o="x")=>{let a=[];for(let l=0;l<r;l++){let c=l/r*Math.PI*2,h=Math.cos(c)*n,f=Math.sin(c)*s;a.push(o==="x"?[i,t+f,e+h]:o==="y"?[i+h,t,e+f]:[i+h,t+f,e])}return a};function Rl(i,t,e,n,s,r,o=.8){let a=new yn(t.map(([c,h])=>new xt(c,h))),l=new yi(a,{depth:s,bevelEnabled:!1});e==="xz"?(l.rotateX(Math.PI/2),l.translate(0,n+s/2,0)):l.translate(0,0,n-s/2),i.solid(l,r,o,30)}function Qs(i,t,e=4e3){let n=Xe(4,256,(r,o,a)=>{let l=r.createLinearGradient(0,0,0,a);l.addColorStop(0,Pt(i)),l.addColorStop(.5,Pt(t)),l.addColorStop(1,Pt(t)),r.fillStyle=l,r.fillRect(0,0,o,a)},{aniso:1}),s=new oe(new vi(e,32,16),new _e({map:n,side:Ke,fog:!1,depthWrite:!1}));return s.renderOrder=-10,s}var hd=null,G_=()=>hd||(hd=Xe(64,64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(244,246,255,.85)"),e.addColorStop(1,"rgba(244,246,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)},{aniso:1}));function $n(i,t,e=1,n=!0){let s=new me;s.setAttribute("position",new nn(new Float32Array(i*3),3));let r=new zs({color:P.white,map:G_(),size:t,transparent:!0,opacity:e,depthWrite:!1,blending:n?kr:Vi}),o=new Er(s,r);return o.frustumCulled=!1,o}var Ai=class{constructor(t,e=ud,n=!0){this.max=t,this.bg=new Jt(e),this.n=0;let s=new me;s.setAttribute("position",new nn(new Float32Array(t*6),3)),s.setAttribute("color",new nn(new Float32Array(t*6),3)),this.obj=new ii(s,new In({vertexColors:!0,fog:n})),this.obj.frustumCulled=!1,this.p=s.attributes.position.array,this.c=s.attributes.color.array,this.tmp=new Jt}begin(){this.n=0}add(t,e,n,s,r,o,a,l){if(this.n>=this.max)return;let c=this.n*6;this.n++,this.p[c]=t,this.p[c+1]=e,this.p[c+2]=n,this.p[c+3]=r,this.p[c+4]=o,this.p[c+5]=a,this.tmp.copy(this.bg).lerp(cd,vn(s,0,1)),this.c[c]=this.tmp.r,this.c[c+1]=this.tmp.g,this.c[c+2]=this.tmp.b,this.tmp.copy(this.bg).lerp(cd,vn(l,0,1)),this.c[c+3]=this.tmp.r,this.c[c+4]=this.tmp.g,this.c[c+5]=this.tmp.b}end(){let t=this.obj.geometry;t.setDrawRange(0,this.n*2),t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0}};function yh(i,t,e,n){let s=Xe(1024,Math.round(1024*e/t),(o,a,l)=>{o.clearRect(0,0,a,l),o.fillStyle=Pt(P.bg,.8),o.fillRect(0,0,a,l),o.strokeStyle=Pt(P.white,.85),o.lineWidth=4,o.strokeRect(2,2,a-4,l-4),o.fillStyle=Pt(P.royal),o.fillRect(24,l/2-12,24,24),o.fillStyle=Pt(P.white),o.textBaseline="middle",o.font=`600 ${Math.round(l*.42)}px ${ke}`,o.fillText(i,70,n?l*.36:l/2+2),n&&(o.fillStyle=Pt(P.white,.65),o.font=`500 ${Math.round(l*.2)}px ${ke}`,o.fillText(n,70,l*.74))},{aniso:4}),r=new oe(new Se(t,e),new _e({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.renderOrder=4,r}function Ks(i,t,e,n,s,r,o,a,l=5,c=a*2){let h=[],f=[];for(let u=t,p=0;u<=e+1e-6;u+=r,p++)(p%l?h:f).push(u,o,n,u,o,s);for(let u=n,p=0;u<=s+1e-6;u+=r,p++)(p%l?h:f).push(t,o,u,e,o,u);i.seg(h,a),i.seg(f,c)}function ai(i,t,e){let n=new xi;return n.background=new Jt(i),e&&(n.fog=new gi(i,t,e)),n}function k_(){let i=new Zt,t=new te,n=[[7.6,.02,.02,.1],[7,.22,.24,.12],[6,.42,.46,.1],[4.8,.58,.62,.12],[3.4,.84,.7,.1],[1.6,.98,.74,.05],[-1,1,.76,.02],[-3.8,.92,.72,.05],[-6.2,.7,.62,.05],[-7.4,.56,.52,.05]].map(([r,o,a,l])=>ge(r,l,0,o,a,16));Be(i,n,P.n4,{op:0,ringOps:n.map((r,o)=>o===0||o===n.length-1?.8:o%3===0?.25:0),verts:[0,4,8,12],vop:.85,capB:!1});let s=[[5.4,.02,.02],[4.9,.32,.26],[3.9,.38,.36],[2.8,.3,.3],[2.2,.05,.06]].map(([r,o,a])=>{let l=[];for(let c=0;c<=10;c++){let h=c/10*Math.PI;l.push([r,.56+Math.sin(h)*a,Math.cos(h)*o])}return l});Be(i,s.map(r=>r.slice(0,10)),P.black,{op:0,ringOps:[0,.6,.6,.6,0],verts:[5],vop:.8});for(let r of[-1,1])i.box(2.4,.66,.42,2.4,-.04,r*.98,P.n3,.8),i.box(.06,.6,.38,3.62,-.04,r*.98,P.black,.9);for(let r of[-1,1]){Rl(i,[[1,.8*r],[-4.6,4.25*r],[-5.7,4.25*r],[-6.1,.8*r]].map(([a,l])=>[a,l]),"xz",-.18,.12,P.n3),i.seg([-5.1,-.06,.8*r,-5.6,-.06,4.2*r],.35),Rl(i,[[3.5,.86*r],[2.2,2.45*r],[1.6,2.45*r],[1.9,.86*r]],"xz",.12,.07,P.n4);let o=[-1.4,-1.6,-4.2,-4.4].map((a,l)=>ge(a,-.12,4.38*r,l===0?.01:.09,l===0?.01:.09,8));Be(i,o,P.n2,{op:.5,ringOps:[0,.5,.5,.5]}),i.box(1.6,.12,.08,-2.6,-.34,2.4*r,P.n2,.6)}return Rl(i,[[-3.4,.7],[-7.2,.7],[-7.5,3.55],[-6.5,3.55]],"xy",0,.12,P.n4),i.seg([-6.2,.8,0,-6.9,3.4,0],.4),Be(i,[ge(-7.4,.05,0,.5,.48,16),ge(-8,.05,0,.44,.42,16)],P.black,{op:.8,capB:!1}),t.add(i.build(!1)),t}function V_(){let i=ai(P.bg,400,2600),t=new De(42,1.6,.5,9e3);i.add(Qs(330276,1253722));let e=new Zt;for(let d=0;d<26;d++){let y=-900+ut(d*3.1)*1800,v=-500-ut(d*5.7)*1400,M=-70+ut(d*2.3)*70,T=60+ut(d)*160;for(let S=0;S<3;S++){let x=[];for(let b=0;b<=40;b++){let D=b/40*Math.PI*2;x.push([y+Math.cos(D)*T*(1-S*.22)*(1+.12*Math.sin(D*5+d)),M+S*6+Math.abs(Math.sin(D))*8,v+Math.sin(D)*T*.28])}e.poly(x,.16-S*.04)}}Ks(e,-3e3,3e3,-3e3,600,100,-420,.12,5,.22),i.add(e.build(!0));let n=k_();i.add(n);let s=$n(1,3.2,.9);i.add(s);let r=$n(16,3,1);i.add(r);let o=new Ai(16*20+40,792646);i.add(o.obj);let a=22,l=-95,c=9.5,h=d=>Pe(l+a*d,14+.9*d+1.2*Math.sin(d*.7),0),f=[];for(let d=0;d<8;d++)f.push(2.7+d*.24);let u=Pe(0,-16,0),p=1.25,g=2.4,_=Pe(0,0,0),m=(d,y,v,M)=>{let T=h(d).add(Pe(-6.2,-.7,y*.5)),S=Pe(a*.55,-7,y*(7+ut(d*9)*3)),x=(1-Math.exp(-p*v))/p;return M.set(T.x+u.x*v+(S.x-u.x)*x,T.y+u.y*v+(S.y-u.y)*x,T.z+(S.z-u.z)*x)};return{scene:i,cam:t,hfov:70,caption:"JAS 39E Gripen E \xB7 flares away",update(d){let y=d%c,v=h(y);n.position.copy(v),n.rotation.set(.12*Math.sin(y*.9),0,.07+.02*Math.sin(y*.7));let M=s.geometry.attributes.position.array;_.set(-8.1,.05,0).applyEuler(n.rotation).add(v),M[0]=_.x,M[1]=_.y,M[2]=_.z,s.geometry.attributes.position.needsUpdate=!0;let T=r.geometry.attributes.position.array;o.begin();let S=0;for(let b of f)for(let D of[-1,1]){let A=y-b;if(A<0||A>g?(T[S*3+1]=-1e5,S++):(m(b,D,A,_),T[S*3]=_.x,T[S*3+1]=_.y,T[S*3+2]=_.z,S++),A>0){let w=Math.min(A,g),R=Math.max(0,A-3.4),F=18,E=null;for(let I=0;I<=F;I++){let O=Zn(R,w,I/F),N=m(b,D,O,Pe(0,0,0)),B=A-O;N.y+=B*1.4,N.x+=B*1;let V=(1-B/3.4)*.75*(1-qe(c-1.2,c,y));E&&o.add(E.x,E.y,E.z,E.a,N.x,N.y,N.z,V),E={x:N.x,y:N.y,z:N.z,a:V}}}}for(let b of[-1,1])_.set(-5.6,-.12,b*4.4).applyEuler(n.rotation).add(v),o.add(_.x,_.y,_.z,.32,_.x-16,_.y-.3,_.z,0);o.end(),r.geometry.attributes.position.needsUpdate=!0,r.material.opacity=1,r.material.size=3.2+.6*Math.sin(d*40);let x=vn(v.x*.6,-40,70);t.position.set(-14+(v.x+7)*.5,2,44),t.lookAt(x,v.y-4,0)}}}function W_(i,t,e,n,s){let o=[[.001,.016],[.012,.0155],[.019,.0135],[.0215,.0105],[.022,.009]];((l,c)=>{let h=o.map(([f,u])=>ge(t,l+c*(u-.009),n,f,f,18,"y"));Be(i,h.reverse(),s,{op:0,ringOps:h.map((f,u)=>u===h.length-1?.5:0),capB:!1})})(e+.0115,1),i.solid(new Fe(.021*1.04,.021*1.04,.0024,18).translate(t,e+.0103,n),ve(.7),.55),i.solid(new Fe(.021*.9,.021*.9,.006,18).translate(t,e+.0062,n),P.white,0),i.solid(new Fe(.021*1.04,.021*1.04,.0024,18).translate(t,e+.0021,n),ve(.7),.55),i.solid(new Fe(.021,.021*.96,.002,18).translate(t,e+0,n),s,.3)}function X_(){let i=ai(528950,3,9),t=new De(45,1.6,.01,60),e=new Zt,n=.9,s=.76,r=.72,o=.3;for(let[m,d,y,v]of[[.8,2.4,-.8,1.2],[.8,2.4,.8,1.2],[.8,n,0,n/2],[.8,2.4-n-.6,0,(2.4+n+.6)/2]])e.box(m,d,.62,y,v,0,P.n2,0);for(let[m,d]of[[1.6,-2],[1.6,2]])e.box(m,.9,.62,d,.45,0,P.n3,.7),e.box(m+.02,.04,.66,d,.92,.02,P.n4,.8);{let m=[];for(let d=.94;d<1.9;d+=.1)m.push(-2.8,d,-.3,-1.2,d,-.3,1.2,d,-.3,2.8,d,-.3);for(let d=-2.8;d<=-1.2;d+=.15)m.push(d,.94,-.3,d,1.9,-.3);for(let d=1.2;d<=2.8;d+=.15)m.push(d,.94,-.3,d,1.9,-.3);e.seg(m,.14)}e.box(5.6,1.2,.02,0,1.5,-.31,726853,0),e.seg([-1.2,0,.311,-1.2,2.4,.311,1.2,0,.311,1.2,2.4,.311,-1.2,n-.06,.311,1.2,n-.06,.311,-1.2,n+r+.26,.311,1.2,n+r+.26,.311,0,0,.311,0,n-.06,.311,0,n+r+.26,.311,0,2.4,.311],.5),e.box(.16,.02,.02,-.12,n-.12,.33,P.n4,.7),e.box(.16,.02,.02,.12,n-.12,.33,P.n4,.7),e.poly([[-.4,n,o+.012],[.4,n,o+.012],[.4,n+.6,o+.012],[-.4,n+.6,o+.012]],.8,!0);let a=.7,l=n+.03,c=n+.58,h=-.22;e.box(a,c-l,.005,0,(l+c)/2,h,ve(.32),.5);for(let m of[-1,1])e.box(.005,c-l,o-h,m*a/2,(l+c)/2,(o+h)/2,ve(.26),.5);e.box(a,.005,o-h,0,l,(o+h)/2,ve(.22),.5),e.box(a,.005,o-h,0,c,(o+h)/2,ve(.22),.5);{let m=[];for(let d of[l+.14,l+.32])for(let y of[-1,1])m.push(y*a/2-y*.004,d,h+.02,y*a/2-y*.004,d,o-.02);e.seg(m,.6)}{let m=[];for(let d=0;d<=12;d++)m.push([-.27+d*.045,c-.02,d%2?h+.05:o-.05]);e.poly(m,.9)}e.box(s,.12,.03,0,n+r-.04,o+.02,P.n3,.7);for(let m of[-.26,.26])e.solid(new Fe(.03,.03,.03,16).rotateX(Math.PI/2).translate(m,n+r-.04,o+.05),P.n4,.8);i.add(e.build(!0));let f=yh("150\xB0C",.2,.06);f.position.set(0,n+r-.04,o+.04),i.add(f);let u=new te;u.position.set(0,n+.02,o+.03),i.add(u);{let m=new Zt;m.box(s-.02,.56,.04,0,.28,0,P.n4,.85),m.box(.5,.3,.01,0,.27,.021,P.black,.7),m.seg([-.22,.17,.027,.22,.17,.027],.2),m.solid(new Fe(.012,.012,.6,12).rotateZ(Math.PI/2).translate(0,.5,.07),P.n2,.8),m.box(.02,.02,.05,-.27,.5,.045,P.n2,.7),m.box(.02,.02,.05,.27,.5,.045,P.n2,.7),u.add(m.build(!0))}let p=new te;i.add(p);{let m=new Zt,d=l+.15;m.box(.56,.006,.4,0,d,0,P.n3,.8);for(let[v,M,T,S]of[[.56,.01,0,-.2],[.56,.01,0,.2],[.01,.4,-.28,0],[.01,.4,.28,0]])m.box(v,.016,M,T,d+.008,S,P.n3,.8);m.box(.52,.002,.36,0,d+.004,0,ve(.4),.3);let y=[P.royal,P.r2,ve(.75)];for(let v=0;v<5;v++)for(let M=0;M<4;M++)W_(m,-.2+v*.1,d+.005,-.135+M*.09,y[(v+M)%3]);p.add(m.build(!0))}let g=new Ai(160,528950);i.add(g.obj);let _=10;return{scene:i,cam:t,hfov:58,caption:"Macarons \xB7 out of the oven",update(m){let d=m%_,y=qe(.5,1.8,d)*(1-qe(8.6,9.7,d)),v=qe(2,3.8,d)*(1-qe(7.4,8.5,d));u.rotation.x=y*Math.PI/2,p.position.set(0,0,v*.42),g.begin();let M=qe(3.4,4.4,d)*(1-qe(7,8,d));if(M>0)for(let T=0;T<9;T++){let S=-.2+T%5*.1,x=v*.42-.09+Math.floor(T/5)*.18,b=(m*.6+T*.37)%1,D=null,A=l+.15;for(let w=0;w<=14;w++){let R=w/14,F=A+.03+(b*.08+R*.16),E=S+Math.sin(R*7+m*2+T)*.01*(1+R*2),I=M*Math.sin(R*Math.PI)*.45*(1-b*.6);D&&g.add(D[0],D[1],x,D[2],E,F,x,I),D=[E,F,I]}}g.end(),t.position.set(.32+Math.sin(m*.2)*.03,1.62,1.75),t.lookAt(0,n+.24,.2)}}}function q_(){let i=new Zt,t=new te,n=[[23.6,.05,.3],[23,.9,.1],[21.8,1.5,.05],[19.8,1.85,0],[17,1.88,0],[-12,1.88,0],[-16,1.7,.25],[-19.5,1.2,.75],[-22.4,.6,1.25],[-23.7,.15,1.5]].map(([o,a,l])=>ge(o,l,0,a,a*1.04,20));Be(i,n,P.n4,{op:0,ringOps:n.map((o,a)=>a===1||a===4||a===5?.35:0),verts:[0,5,10,15],vop:.7,capA:!0,capB:!0});{let o=[];for(let a=17;a>-14;a-=.52)for(let l of[-1,1])o.push(a,.55,l*1.86,a-.25,.55,l*1.86);i.seg(o,.65)}i.poly([[22.6,.65,-.75],[21.9,.95,-.95],[21.9,.95,.95],[22.6,.65,.75]],.9,!0),i.seg([21.9,.95,-.95,22,.55,-1.25,21.9,.95,.95,22,.55,1.25],.8),i.seg([18.2,-.6,1.9,18.2,1,1.9,17.2,-.6,1.9,17.2,1,1.9,18.2,1,1.9,17.2,1,1.9],.5);for(let o of[-1,1]){let a=[[4.4,-1.1,1.9],[-11.8,-.1,19],[-13.6,-.1,19],[-6.2,-1.1,1.9]].map(([p,g,_])=>[p,g,o*_]);i.fill(Js([...a[0],...a[1],...a[2],...a[0],...a[2],...a[3]]),P.n3),i.poly(a,.85,!0),i.seg([-4.5,-1,o*3.5,-12.4,-.15,o*17.5],.3);let l=6.2,c=o*6.6,h=-2.4,f=[[l+2.2,1.05],[l+1.8,1.18],[l-1.2,1.12],[l-3,.7],[l-3.8,.45]].map(([p,g])=>ge(p,h,c,g,g,18));Be(i,f,P.n4,{op:0,ringOps:[.9,.4,.3,.5,.6],verts:[0,9],vop:.6,capA:!1,capB:!0}),i.fill(Js(ge(l+2.2,h,c,.95,.95,18).flatMap((p,g,_)=>[l+2.2,h,c,..._[(g+1)%18],...p])),P.black),i.box(3.6,.9,.25,l-.8,h+1.2,c,P.n3,.6);let u=[[-15.4,.7,1],[-20.4,1.8,9.6],[-22.2,1.8,9.6],[-20.6,.7,1]].map(([p,g,_])=>[p,g,o*_]);i.fill(Js([...u[0],...u[1],...u[2],...u[0],...u[2],...u[3]]),P.n3),i.poly(u,.85,!0)}Rl(i,[[-14.8,1.6],[-21.8,1.6],[-23.6,11.6],[-21,11.6]],"xy",0,.3,P.n4),i.seg([-21.2,1.9,0,-22.7,11.3,0],.35),t.add(i.build(!0));let s=[],r=(o,a,l,c,h)=>o.solid(new Fe(h,h,.35,16).rotateX(Math.PI/2).translate(a,l,c),P.black,.8);for(let o of[-1,1]){let a=new te;a.position.set(-1.6,-1.3,o*3.6);let l=new Zt;l.solid(new Fe(.16,.16,3.3,10).translate(0,-1.65,0),P.n2,.7),l.box(2.6,.18,.2,0,-3.35,0,P.n2,.7);for(let c of[-1.15,1.15])for(let h of[-.45,.45])r(l,c,-3.35,h,.57);a.add(l.build(!0)),t.add(a),s.push({g:a,axis:"x",dir:o})}{let o=new te;o.position.set(18.6,-1.6,0);let a=new Zt;a.solid(new Fe(.13,.13,3,10).translate(0,-1.5,0),P.n2,.7);for(let l of[-.3,.3])r(a,0,-3.1,l,.48);o.add(a.build(!0)),t.add(o),s.push({g:o,axis:"z",dir:1})}return{g:t,gear:s}}function Y_(){let i=ai(P.bg,300,2400),t=new De(40,1.6,.5,9e3);i.add(Qs(330276,1451626));let e=new Zt,n=45;e.box(2600,.04,n,300,0,0,P.n3,0),e.seg([-1e3,.03,-n/2,1600,.03,-n/2,-1e3,.03,n/2,1600,.03,n/2],.7);{let u=[];for(let p=-980;p<1600;p+=60)u.push(p,.03,0,p+30,.03,0);e.seg(u,.7)}{let u=[];for(let p=-600;p<1600;p+=150)for(let g of[-1,1])u.push(p,.03,g*7,p+22,.03,g*7,p,.03,g*9,p+22,.03,g*9);e.seg(u,.45)}{let u=[];for(let p=-8;p<=8;p++)p&&u.push(-990,.03,p*2.4,-950,.03,p*2.4);e.seg(u,.75)}e.seg([-1e3,.03,-140,1600,.03,-140,-1e3,.03,-163,1600,.03,-163],.3);{let u=[];for(let p=-300;p<1200;p+=200)u.push(p,.03,-140,p+60,.03,-n/2);e.seg(u,.25)}Ks(e,-1600,2200,-1600,400,50,-.02,.05,4,.1),e.box(520,22,70,260,11,-520,P.n2,.55);for(let u=20;u<520;u+=40)e.box(10,8,50,u,4,-460,P.n3,.4);{let u=[];for(let p=0;p<=520;p+=8)u.push(p,4,-484.9,p,20,-484.9);e.seg(u,.12)}let s=[];for(let u=0;u<=6;u++){let p=u/6*64,g=6-u*.4;s.push(ge(640,p,-470,g,g,12,"y"))}Be(e,s,P.n3,{op:0,ringOps:[.6,0,0,0,0,0,.6],verts:[0,6],vop:.6}),Be(e,[ge(640,64,-470,9,9,12,"y"),ge(640,72,-470,11,11,12,"y"),ge(640,76,-470,7,7,12,"y")],P.black,{op:.7});for(let u=0;u<18;u++){let p=-1200+ut(u*4.1)*2600,g=30+ut(u)*90;e.box(40+ut(u*2)*60,g,30,p,g/2,-1500-ut(u*3)*300,P.n2,.3)}i.add(e.build(!0));let r=$n(2*90,1,.9);{let u=r.geometry.attributes.position.array,p=0;for(let g=-1e3;g<1600&&p<180;g+=30)for(let _ of[-1,1])u[p*3]=g,u[p*3+1]=.5,u[p*3+2]=_*(n/2+1),p++}i.add(r);let{g:o,gear:a}=q_();i.add(o);let l=5.25,c=12,h=Pe(0,0,0),f=u=>{let p=-170+34*u+1.6*u*u,g=Math.max(0,u-4.6);return Pe(p,l+1.2*g*g+2*g,0)};return{scene:i,cam:t,hfov:64,caption:"Boeing 757-200 \xB7 takeoff roll and climb",update(u){let p=u%c,g=f(p),_=qe(3.4,5.4,p)*Dn.degToRad(11)-qe(8.5,11,p)*Dn.degToRad(2);o.position.copy(g),o.rotation.set(0,0,_),o.position.y+=Math.sin(_)*1.6+(1-Math.cos(_))*3.3;let m=qe(6,8.2,p);for(let y of a)y.axis==="x"?y.g.rotation.x=y.dir*m*Math.PI/2*.98:y.g.rotation.z=m*Math.PI/2*.98;let d=Zn(g.x,0,.25);t.position.set(55,1.8,100),t.lookAt(vn(d,-90,420),Math.min(g.y,90)*.85+3,0)}}}function Z_(){let i=ai(462122,2,6),t=new De(50,1.6,.01,40),e=new Zt,n=.74;e.box(1.6,.04,1,0,n-.02,0,726080,.6);{let _=[];for(let m=-.78;m<=.78;m+=.12)_.push(m,n+.001,-.5,m,n+.001,.5);e.seg(_,.07)}e.solid(new Fe(.255,.255,.03,48).translate(0,n+.005,0),P.black,.8);let s=[];for(let _=0;_<=8;_++){let m=.24*(1-_/8*.98),d=n+.02+Math.sqrt(Math.max(0,1-(m/.25)**2))*.02;s.push(ge(0,d,0,m,m,48,"y"))}Be(e,s,P.n2,{op:0,ringOps:s.map((_,m)=>m===0?.8:0)});{let _=[];for(let m=-.21;m<=.21;m+=.03){let d=Math.sqrt(.0529-m*m);_.push(-d,n+.03+5e-4,m,d,n+.03+5e-4,m)}e.seg(_,.55)}for(let[_,m,d]of[[-.48,-.26,.06],[-.5,.06,.05],[.5,-.24,.055],[.46,.12,.045],[-.34,.33,.04],[.32,.36,.04]]){let y=[[d*.6,0],[d,.03],[d*1.05,.035]].map(([M,T])=>ge(_,n+T,m,M,M,24,"y"));Be(e,y,P.n3,{op:0,ringOps:[.4,0,.75],capA:!0,capB:!1});let v=[];for(let M=0;M<14;M++){let T=ut(M*3+_*10)*6.28,S=ut(M*7+m*10)*d*.8;v.push(_+Math.cos(T)*S,n+.028,m+Math.sin(T)*S,_+Math.cos(T+1)*S+.008,n+.03,m+Math.sin(T+1)*S)}e.seg(v,.45)}for(let _ of[0,.02])e.solid(new Fe(.003,.0045,.22,8).rotateX(Math.PI/2).rotateY(.15).translate(.62+_,n+.006,.3),P.n4,.7);i.add(e.build(!0));let r=$n(40,.03,.5);{let _=r.geometry.attributes.position.array;for(let m=0;m<40;m++){let d=Math.sqrt(ut(m))*.2,y=ut(m*3.3)*6.28;_[m*3]=Math.cos(y)*d,_[m*3+1]=n+.012,_[m*3+2]=Math.sin(y)*d}}i.add(r);let o=[];for(let _=0;_<5;_++){let m=new te,d=new Zt,y=.17,v=.042,M=.007;d.box(y,M,v,0,0,0,P.r2,.75);{let S=[];for(let x of[-.012,-.004,.008])for(let b=-y/2;b<y/2-.01;b+=.02)S.push(b,M/2+3e-4,x+Math.sin(b*60)*.002,b+.018,M/2+3e-4,x+Math.sin((b+.018)*60)*.002);d.seg(S,.8)}{let S=[];for(let x=-y/2+.012;x<y/2;x+=.018)S.push(x,-M/2-3e-4,-v/2+.003,x+.012,-M/2-3e-4,v/2-.003);d.seg(S,.9)}d.box(y-.006,.001,v-.006,0,-M/2-2e-4,0,P.n4,0),m.add(d.build(!0)),i.add(m);let T=-.15+_*.075;o.push({g:m,x:0,z:T,base:n+.02+.02*Math.sqrt(1-(T/.25)**2)+.0048})}let a=new te;i.add(a);let l=(_,m)=>{_.box(.27,.004,.012,.135,0,m,P.n4,.85),_.box(.03,.006,.016,.005,0,m,P.n2,.8)},c=new te,h=new te;{let _=new Zt;l(_,0),c.add(_.build(!0))}{let _=new Zt;l(_,0),h.add(_.build(!0))}a.add(c,h);let f=new Ai(260,462122);i.add(f.obj);let u=$n(30,.008,.9);i.add(u);let p=4.2,g=Pe(.5,n+.1,.32);return{scene:i,cam:t,hfov:60,caption:"Korean BBQ \xB7 flipping the pork belly",update(_){let m=_%(p*10),d=Math.floor(m/p),y=m%p/p,v=d%5;o.forEach((R,F)=>{let E=Math.floor((d-F+4)/5);R.flips=Math.max(0,E)+0,R.g.position.set(R.x,R.base,R.z),R.g.rotation.set(0,0,R.flips%2*Math.PI,"XYZ")});let M=o[v],T=qe(.32,.45,y)*(1-qe(.62,.74,y)),S=qe(.42,.66,y),x=Math.floor((d-v+4)/5)%2;M.g.position.y=M.base+T*.06,M.g.rotation.x=0,M.g.rotation.z=0,M.g.rotation.set((x+S)*Math.PI,0,0),M.g.rotation.order="XYZ";let b=qe(0,.3,y)*(1-qe(.8,1,y)),D=Pe(M.x+.09,M.g.position.y+.004,M.z);a.position.copy(g).lerp(D,b),a.rotation.set(0,-.5*(1-b)+0,-.35+.25*b);let A=qe(.24,.32,y)*(1-qe(.74,.8,y));c.position.set(0,0,.02-A*.012),h.position.set(0,0,-.02+A*.012),c.rotation.y=.08*(1-A),h.rotation.y=-.08*(1-A),f.begin();for(let R=0;R<12;R++){let F=(_*.22+R/12)%1,E=(ut(R*2.2)-.5)*.3,I=(ut(R*4.1)-.5)*.3,O=null;for(let N=0;N<=16;N++){let B=N/16,V=n+.05+(F+B*.35)*.55,G=Math.sin(V*18+R+_*1.3)*.03*(V-n),Y=.45*Math.sin(B*Math.PI)*(1-F),Q=E+G,at=I+G*.6;O&&f.add(O[0],O[1],O[2],O[3],Q,V,at,Y),O=[Q,V,at,Y]}}f.end();let w=u.geometry.attributes.position.array;for(let R=0;R<30;R++){let F=(_*1.7+ut(R))%1,E=o[R%5];w[R*3]=E.x+(ut(R*5.1)-.5)*.16+Math.sin(R)*F*.02,w[R*3+1]=E.base+.006+F*.05,w[R*3+2]=E.z+(ut(R*2.7)-.5)*.05}u.geometry.attributes.position.needsUpdate=!0,t.position.set(-.04+Math.sin(_*.3)*.01,1.08,.66),t.lookAt(.04,n,-.04)}}}function $_(){let i=new te,t=new Zt,e=(r,o,a,l=P.n4,c=.75)=>{let h=Pe(...r),f=Pe(...o),u=h.distanceTo(f),p=new Fe(a,a*.9,u,10);p.translate(0,u/2,0);let g=new Pn().setFromUnitVectors(Pe(0,1,0),f.clone().sub(h).normalize());p.applyQuaternion(g),p.translate(h.x,h.y,h.z),t.solid(p,l,c,40)};for(let r of[-1,1]){let o=r*.13;t.box(.09,.02,1.62,o,.01,.1,P.n2,.85),t.poly([[o-.045,.02,.91],[o-.045,.06,1],[o-.045,.12,1.05]],.85),t.poly([[o+.045,.02,.91],[o+.045,.06,1],[o+.045,.12,1.05]],.85),t.box(.13,.22,.3,o,.13,0,P.black,.8),e([o,.22,.02],[o*.9,.56,.2],.065),e([o*.9,.56,.2],[o*.8,.86,-.06],.08),e([r*.22,1.28,.08],[r*.3,1.02,.3],.05),e([r*.3,1.02,.3],[r*.3,1.04,.52],.045),t.box(.08,.1,.1,r*.3,1.04,.56,P.black,.8),e([r*.32,1.1,.56],[r*.5,.06,-.4],.01,P.white,.9),t.poly(ge(r*.48,.16,-.32,.05,.05,10,"y"),.8,!0)}let n=[[.86,.2,.15,-.06],[1.1,.22,.14,.02],[1.32,.24,.13,.08],[1.38,.16,.1,.1]].map(([r,o,a,l])=>ge(0,r,l,o,a,14,"y"));Be(t,n,P.royal,{op:0,ringOps:[.6,0,.5,0],verts:[0,7],vop:.5});let s=[];for(let r=0;r<=6;r++){let o=-Math.PI/2+r/6*Math.PI,a=Math.cos(o)*.12+.005;s.push(ge(0,1.55+Math.sin(o)*.13,.14,a,a,16,"y"))}return Be(t,s,P.n4,{op:0,ringOps:s.map((r,o)=>o===3?.6:0)}),t.box(.2,.06,.06,0,1.56,.25,P.black,.9),t.box(.24,.02,.02,0,1.56,.22,P.r2,.7),i.add(t.build(!0)),i}function J_(){let i=ai(726856,30,420),t=new De(55,1.6,.05,6e3);i.add(Qs(528950,1912701,4500));{let m=new Zt;for(let y=0;y<9;y++){let v=-1800+y*450+ut(y)*200,M=-1800-ut(y*2)*600,T=300+ut(y*3)*380,S=500+ut(y*5)*300,x=[[v-S,-60,M],[v-S*.3,T*.6,M],[v,T,M],[v+S*.25,T*.7,M],[v+S,-60,M]];m.fill(Js([...x[0],...x[1],...x[2],...x[0],...x[2],...x[4],...x[2],...x[3],...x[4]]),y%2?P.n3:P.n2),m.poly(x,.5),m.poly([[v-S*.2,T*.72,M+1],[v,T*.6,M+1],[v+S*.18,T*.75,M+1]],.4)}let d=m.build(!1);i.add(d)}let e=new te;e.rotation.x=.24,i.add(e);{let m=new Zt;m.box(400,.1,900,0,-.06,-250,P.n3,0),e.add(m.build(!0))}let n=new te;e.add(n);{let m=new Zt,d=[];for(let v=-60;v<=60;v+=4)d.push(v,.01,-400,v,.01,60);m.seg(d,.1);let y=[];for(let v=-400;v<=60;v+=4)y.push(-60,.01,v,60,.01,v);m.seg(y,.16),n.add(m.build(!0))}let s=[];for(let m=0;m<46;m++){let d=new Zt,y=5+ut(m*3)*6,v=y*.3;for(let S=0;S<3;S++){let x=y*(.2+S*.26),b=v*(1-S*.25);Be(d,[ge(0,x,0,b,b,10,"y"),ge(0,x+y*.42,0,.02,.02,10,"y")],S%2?P.n2:P.n3,{op:0,ringOps:[.7,0],verts:[0,5],vop:.55})}d.box(.25,y*.25,.25,0,y*.12,0,P.black,.6);let M=d.build(!0);e.add(M);let T=m%2?1:-1;s.push({g:M,x:T*(11+ut(m*7.1)*26),z0:ut(m*2.9)*300})}let r=$_();e.add(r);let o=$n(260,.11,.8,!0);e.add(o);let a=new Ai(160,P.n3,!0);e.add(a.obj),a.obj.material.vertexColors=!0;let l=15,c=1.15,h=2.2,f=m=>h*Math.sin(c*m),u=m=>h*c*Math.cos(c*m),p=m=>-h*c*c*Math.sin(c*m),g=Pe(0,0,0),_=Pe(0,0,0);return{scene:i,cam:t,hfov:76,caption:"Downhill \xB7 camera leading the way",update(m){let d=m,y=f(d),v=Math.atan2(u(d),l),M=vn(p(d)*.11,-.38,.38);r.position.set(y,.02+Math.abs(Math.sin(c*d))*.05,0),r.rotation.set(0,v,0,"YXZ"),r.rotation.z=-M;for(let S of s){let x=(S.z0+l*d)%300-260;S.g.position.set(S.x,0,x)}n.position.z=l*d%4,a.begin();for(let S of[-.13,.13])for(let x=0;x<70;x++){let b=x*.6,D=(x+1)*.6;a.add(f(d-b/l)+S,.02,-.7-b,.85-x/90,f(d-D/l)+S,.02,-.7-D,.85-(x+1)/90)}a.end();let T=o.geometry.attributes.position.array;for(let S=0;S<260;S++){let b=(d+ut(S)*.9)%.9,D=d-b,A=p(D),w=Math.abs(A)/(h*c*c);if(w<.35){T[S*3+1]=-100;continue}let R=Math.sign(A)*-1,F=R*(3+ut(S*3)*4)*w,E=2.5+ut(S*5)*3,I=-2+ut(S*7)*3;T[S*3]=f(D)+R*.4+F*b,T[S*3+1]=.1+E*b-4.9*b*b,T[S*3+2]=-.2+(I-l)*b,T[S*3+1]<0&&(T[S*3+1]=-100)}o.geometry.attributes.position.needsUpdate=!0,g.set(f(d-.25)*.7,1.35,4.6),_.set(f(d)*.85,.95,0),e.updateMatrixWorld(),t.position.copy(e.localToWorld(g)),t.lookAt(e.localToWorld(_))}}}function K_(){let i=ai(P.bg,20,120),t=new De(45,1.6,.1,500),e=16,n=8,s=new Zt,r=new te;r.rotation.y=.12,i.add(r),s.box(e+1.2,n+2.6,.1,e/2,n/2+.8,-.1,P.n2,.6);{let x=[],b=[];for(let D=0;D<=16;D++)(D%4?x:b).push(D,0,0,D,n,0);for(let D=0;D<=8;D++)(D%2?x:b).push(0,D,0,e,D,0);s.seg(x,.1),s.seg(b,.25)}s.seg([0,0,.01,e,0,.01,0,0,.01,0,n,.01],.85),r.add(s.build(!0));let o=160,a=[],l=1;for(let x=0;x<o;x++)l+=.045+(ut(x*1.37)-.5)*.34+(x>60&&x<75?-.06:0),a.push(Math.max(.3,l));let c=Math.max(...a),h=a.map((x,b)=>Pe(b/(o-1)*e,x/c*(n-.8),.02)),f=new me().setFromPoints(h),u=new Bs(f,new In({color:P.white}));r.add(u);let p=[];for(let x=0;x<o-1;x++){let b=h[x],D=h[x+1];p.push(b.x,0,.01,D.x,0,.01,D.x,D.y,.01,b.x,0,.01,D.x,D.y,.01,b.x,b.y,.01)}let g=Js(p),_=new oe(g,new _e({color:P.royal,transparent:!0,opacity:.4,depthWrite:!1,side:rn}));r.add(_);let m=[];for(let x=0;x<o;x+=4){let b=.2+ut(x*2.1)*.9,D=new oe(new Ue(.28,1,.05),new _e({color:P.n4}));D.position.set(x/(o-1)*e,0,.03),D.userData={h:b,i:x},r.add(D),m.push(D)}let d=$n(1,.9,1);r.add(d);let y=yh("CCJ \xB7 CAMECO CORPORATION",6.4,.95,"URANIUM \xB7 SASKATOON, SASKATCHEWAN");y.position.set(3.2,n+.95,.05),r.add(y);let v=yh("ILLUSTRATIVE \xB7 NOT REAL PRICES",4.6,.45);v.position.set(e-2.3,-.5,.05),r.add(v);let M=new te;M.position.set(e-1.6,n+1.9,.3),M.scale.setScalar(.5),r.add(M);{let x=new Zt;for(let b=0;b<3;b++){let D=[];for(let w=0;w<64;w++){let R=w/64*Math.PI*2;D.push([Math.cos(R)*2.1,Math.sin(R)*.7,0])}let A=new Gn(0,0,b*Math.PI/3);x.poly(D.map(w=>Pe(...w).applyEuler(A).toArray()),.6,!0)}x.solid(new Fr(.35,1),P.royal,.6),M.add(x.build(!0))}let T=$n(3,.5,1);M.add(T);let S=11;return{scene:i,cam:t,hfov:66,caption:"Cameco (CCJ) \xB7 illustrative chart, not real prices",update(x){let b=x%S,D=qe(.6,6.5,b),A=Math.max(2,Math.floor(D*(o-1))+1),w=1-qe(10,10.9,b);f.setDrawRange(0,A),g.setDrawRange(0,(A-1)*6),u.material.color.setScalar(1).lerp(ud,1-w),_.material.opacity=.4*w;for(let I of m){let O=qe(0,.4,(D*(o-1)-I.userData.i)/6)*w;I.scale.y=Math.max(.001,I.userData.h*O),I.position.y=I.scale.y/2}let R=d.geometry.attributes.position.array,F=h[A-1];R[0]=F.x,R[1]=F.y,R[2]=.05,d.geometry.attributes.position.needsUpdate=!0,d.material.opacity=w,M.rotation.set(x*.3,x*.5,0);let E=T.geometry.attributes.position.array;for(let I=0;I<3;I++){let O=x*2.2+I*2.1,N=Pe(Math.cos(O)*2.1,Math.sin(O)*.7,0).applyEuler(new Gn(0,0,I*Math.PI/3));E[I*3]=N.x,E[I*3+1]=N.y,E[I*3+2]=N.z}T.geometry.attributes.position.needsUpdate=!0,t.position.set(6.5+Math.sin(x*.15)*1.5,5+Math.sin(x*.11)*.5,21),t.lookAt(7.6,4.6,0)}}}function Q_(){let i=ai(396326,300,3e3),t=new De(55,1.6,.05,9e3);i.add(Qs(330270,1583210));let e=new Zt,n=-170;Ks(e,-3e3,3e3,-4e3,0,40,n,.06,5,.12);{let g=[];for(let _=0;_<40;_++){let m=-2700-_*25,d=-2500+ut(_)*900;g.push(d,n+.5,m,d+1200+ut(_*3)*1500,n+.5,m)}e.seg(g,.12)}let s=-380,r=-1650,o=[];for(let g=0;g<=10;g++){let _=n+g/10*334,m=18-12*Math.pow(g/10,.8);o.push(ge(s,_,r,m,m,3*4,"y"))}Be(e,o,P.n3,{op:0,ringOps:o.map((g,_)=>_===0?.5:0),verts:[0,4,8],vop:.6}),Be(e,[ge(s,n+334,r,9,9,24,"y"),ge(s,n+340,r,23,23,24,"y"),ge(s,n+350,r,20,20,24,"y"),ge(s,n+356,r,7,7,24,"y")],P.n4,{op:.6}),Be(e,[ge(s,n+356,r,6,6,12,"y"),ge(s,n+446,r,6,6,12,"y"),ge(s,n+452,r,9,9,12,"y"),ge(s,n+553,r,.6,.6,12,"y")],P.n3,{op:.5});{let g=[];for(let _=0;_<=8;_++){let m=_/8*Math.PI/2,d=102*Math.cos(m)+.5;g.push(ge(s+260,n+32+54*Math.sin(m),r+130,d,d,40,"y"))}Be(e,g,P.n2,{op:0,ringOps:g.map((_,m)=>m===0?.6:m%2?0:.2)})}for(let g=0;g<70;g++){let _=-1600+ut(g*3.1)*3e3,m=-250-Math.pow(ut(g*5.3),.7)*2200;if(Math.hypot(_-s,m-r)<140)continue;let d=m>-900,y=(d?60:90)+Math.pow(ut(g*7.7),1.5)*(d?120:200),v=26+ut(g)*26,M=Math.min(n+y,-10);e.box(v,M-n,v*(.6+ut(g*2)*.5),_,(M+n)/2,m,g%3?P.n2:P.n3,.35);let T=[];for(let S=n+4;S<M;S+=4)T.push(_-v/2,S,m+v*.3+.1,_+v/2,S,m+v*.3+.1);e.seg(T,.05)}i.add(e.build(!0));let a=$n(240,2.2,.55);{let g=a.geometry.attributes.position.array;for(let _=0;_<240;_++)g[_*3]=-1600+ut(_*9.1)*3e3,g[_*3+1]=n+10+ut(_*2.2)*150,g[_*3+2]=-300-ut(_*4.4)*2e3}i.add(a);let l=new Zt,c=-2.2;for(let g of[-4.5,-1.5,1.5,4.5])l.box(.12,3.4,.14,g,.2,c,P.black,.6);l.box(9.4,.14,.16,0,1.86,c,P.black,.6),l.box(9.4,.26,.5,0,-1.4,c+.2,P.black,.6);{let g=[[.06,0],[.065,.1],[.062,.11]].map(([_,m])=>ge(1,-1.27+m,c+.3,_,_,18,"y"));Be(l,g,P.n4,{op:0,ringOps:[.6,0,.8],capA:!0,capB:!1}),l.poly([[1.06,-1.2,c+.3],[1.12,-1.2,c+.3],[1.12,-1.25,c+.3],[1.06,-1.25,c+.3]],.6)}l.box(.5,.06,.32,.4,-1.24,c+.28,P.n3,.6),l.box(.46,.05,.3,.4,-1.185,c+.28,P.n2,.6),i.add(l.build(!1));let h=1200,f=new Ai(h,660544,!0);i.add(f.obj);let u=$n(220,.03,.8,!1);i.add(u);let p=new Ai(60*12,660544,!1);return i.add(p.obj),{scene:i,cam:t,hfov:78,caption:"Toronto \xB7 a high floor on a rainy day",update(g){f.begin();for(let m=0;m<h;m++){let d=-6-Math.pow(ut(m*1.3),1.6)*260,y=(ut(m*2.7)-.5)*(40-d*1.2),v=60-d*.4,M=22+ut(m)*8,T=30-(g*M+ut(m*4.9)*v)%v,S=.6+-d*.006,x=.55*(1-Math.min(1,-d/280));f.add(y,T,d,x,y-S*.12,T-S,d,x*.3)}f.end();let _=u.geometry.attributes.position.array;for(let m=0;m<220;m++)_[m*3]=-4.4+ut(m*3.3)*8.8,_[m*3+1]=-1.25+ut(m*5.9)*3,_[m*3+2]=c+.09;p.begin();for(let m=0;m<12;m++){let d=-4.2+ut(m*7.7)*8.4,y=4+ut(m)*3,v=(g+ut(m*3)*y)%y/y,M=1.7-v*3,T=null;for(let S=0;S<=20;S++){let x=M+S*.04,b=d+Math.sin(x*9+m)*.02,D=.7*(1-S/20);T&&p.add(T[0],T[1],c+.08,T[2],b,x,c+.08,D),T=[b,x,D]}_[m*3]=d+Math.sin(M*9+m)*.02,_[m*3+1]=M}p.end(),u.geometry.attributes.position.needsUpdate=!0,t.position.set(Math.sin(g*.1)*.25,.25+Math.sin(g*.13)*.04,1.6),t.lookAt(-.6,-.55,-60)}}}function _h(i,t,e,n,s,r,o,a,l=2){for(let c=0;c<l;c++){let h=n*(1.45-c*.42),f=s+c*n*.55,u=[],p=[],g=[];for(let m=0;m<r;m++){let d=a+m/r*Math.PI*2;u.push([t+Math.cos(d)*h,f+.18*h*.12*1,e+Math.sin(d)*h]),p.push([t+Math.cos(d)*h*.7,f+h*.26,e+Math.sin(d)*h*.7]),g.push([t+Math.cos(d)*h*(c===l-1?.12:.5),f+h*(c===l-1?.6:.36),e+Math.sin(d)*h*(c===l-1?.12:.5)])}let _=u.map(([m,d,y])=>[m+(m-t)*.08,d+h*.1,y+(y-e)*.08]);if(Be(i,[_,p,g],o,{op:0,ringOps:[.85,.3,.6],verts:Array.from({length:r},(m,d)=>d),vop:.75,capB:!0}),c<l-1){let m=[];for(let d=0;d<r;d++){let y=a+d/r*Math.PI*2;m.push([t+Math.cos(y)*h*.5,e+Math.sin(y)*h*.5])}i.prism(m,f+h*.3,s+(c+1)*n*.55,P.n3,.6)}}}function j_(){let i=ai(528950,160,1e3),t=new De(45,1.6,.5,4e3);i.add(Qs(396328,1714800,3e3)),i.fog.color.set(1253722);let e=new Zt;e.box(120,.2,170,0,-.1,10,P.n2,0),Ks(e,-60,60,-75,95,2.5,.01,.06,4,.12);for(let[l,c,h,f]of[[124,2,0,-77],[2,172,-62,9],[2,172,62,9],[52,2,-36,95],[52,2,36,95]])e.box(l,5,c,h,2.5,f,P.n3,.6);e.box(20,8,4,0,4,95,P.n4,.7),_h(e,0,95,6,8,4,P.n4,Math.PI/4,1);let n=0,s=-46,r=9,o=l=>Array.from({length:8},(c,h)=>{let f=Math.PI/8+h/8*Math.PI*2;return[n+Math.cos(f)*l,s+Math.sin(f)*l]});e.prism(o(r*1.6),0,1.6,P.n4,.75,0),e.box(7,1.6,6,n,.8,s+r*1.6+2.6,P.n4,.6);{let l=[];for(let c=1;c<8;c++)l.push(n-3.5,c*.2,s+r*1.6+5.6-c*.75,n+3.5,c*.2,s+r*1.6+5.6-c*.75);e.seg(l,.5)}e.prism(o(r),1.6,9.5,P.n3,.7,0);for(let[l,c]of o(r*1.28))e.solid(new Fe(.35,.35,7.6,10).translate(l,5.4,c),P.royal,.7);{let l=[];for(let[c,h]of o(r+.02))l.push(c,1.6,h,c,9.5,h);e.seg(l,.5)}_h(e,n,s,r,9.3,8,P.n4,Math.PI/8,2),e.seg([n,9.3+r*.55+r*.62*.6,s,n,9.3+r*1.5,s],.9);let a=(l,c,h)=>{e.prism([[l-h,c-h],[l+h,c-h],[l+h,c+h],[l-h,c+h]],0,1,P.n4,.7),e.prism([[l-h*.75,c-h*.75],[l+h*.75,c-h*.75],[l+h*.75,c+h*.75],[l-h*.75,c+h*.75]],1,5.5,P.n3,.65),_h(e,l,c,h*.95,5.4,4,P.n4,Math.PI/4,1)};for(let l of[-1,1]){a(l*13,-26,4.4);for(let c=0;c<5;c++)a(l*(19+c*3.2),-10+c*17,4)}return Ks(e,-900,900,-900,900,60,-.3,.05,5,.1),i.add(e.build(!0)),{scene:i,cam:t,hfov:70,caption:"Mukden Palace \xB7 Shenyang, Liaoning",update(l){let c=.3*Math.sin(l*.09);t.position.set(Math.sin(c)*100,36,-14+Math.cos(c)*100),t.lookAt(0,2,-22)}}}function ty(){let i=ai(660544,80,700),t=new De(45,1.6,.2,5e3);i.add(Qs(396328,1912701,3500)),i.fog.color.set(1385322);{let _=new Zt;for(let m=0;m<12;m++){let d=-1500+m*280+ut(m)*120,y=-900-ut(m*2)*500,v=120+ut(m*3)*180,M=50+ut(m*5)*120;_.prism([[d-v,y-30],[d+v,y-30],[d+v*.8,y+30],[d-v*.8,y+30]],0,M,m%2?P.n2:P.n3,.5,M/4,.12)}i.add(_.build(!0))}let e=new te;i.add(e);{let _=new Zt;_.box(2e3,.1,2e3,0,-.06,0,793170,0),Ks(_,-400,400,-400,400,5,.01,.1,5,.22);for(let m=0;m<60;m++){let d=-400+ut(m*3.7)*800,y=-120+ut(m*1.9)*160,v=.6+ut(m)*2.4;Math.abs(y)<9||_.prism(Array.from({length:6},(M,T)=>[d+Math.cos(T*1.05+m)*v,y+Math.sin(T*1.05+m)*v*.8]),0,v*.6,P.n3,.6)}e.add(_.build(!0))}let n=new te;i.add(n);{let _=new Zt,m=(v,M,T,S)=>[[v,S-T/2,-M/2],[v,S-T/2,M/2],[v,S+T/2,M*.36],[v,S+T/2,-M*.36]],d=[m(-6.4,3.4,1.6,5.2),m(-5.6,4.2,2.4,5.3),m(3.6,4.4,2.5,5.3),m(5.2,3.6,2,5.1)];Be(_,d,P.n4,{op:0,ringOps:[.85,.5,.5,.85],verts:[0,1,2,3],vop:.85,capA:!0,capB:!0});let y=[m(5.2,3,1.9,5.1),m(7.6,2,1.2,4.9),m(8.1,1.2,.6,4.8)];Be(_,y,P.n3,{op:0,ringOps:[.7,.8,.8],verts:[0,1,2,3],vop:.8,capB:!0}),_.seg([7.3,5.2,-.8,7.3,5.2,.8,6.9,5.35,-.9,6.9,5.35,.9],.9),_.box(1.2,.3,4.6,-1,4.1,0,P.n2,.6);for(let v=-4.8;v<=3.2;v+=1.6)_.seg([v,4.1,2.2,v,6.5,1.58,v,4.1,-2.2,v,6.5,-1.58],.3);Be(_,[ge(-.6,6.55,0,1.3,1.3,12,"y"),ge(-.6,7.3,0,1,1,12,"y")],P.n3,{op:.7}),_.solid(new Fe(.16,.2,3.6,10).rotateZ(Math.PI/2).translate(1.2,7,0),P.n2,.8),_.box(1.2,.6,.8,-4.6,6.6,0,P.n3,.7),n.add(_.build(!0))}let s=3.8,r=5.4,a=[[3,1],[0,1],[-3,1],[3,-1],[0,-1],[-3,-1]].map(([_,m],d)=>{let y=new te,v=new te,M=new Zt,T=new Zt;M.box(s,.7,.8,s/2,0,0,P.n3,.85),M.solid(new Fe(.45,.45,1,14).rotateX(Math.PI/2),P.n2,.8),y.add(M.build(!0)),T.box(r-.4,.55,.6,(r-.4)/2,0,0,P.n4,.85),T.solid(new Fe(.42,.42,.9,14).rotateX(Math.PI/2),P.n2,.8),v.add(T.build(!0));let S=new te,x=new Zt;return x.solid(new Fe(.7,.95,.4,14).translate(0,.2,0),P.n2,.85),S.add(x.build(!0)),i.add(S),v.userData.foot=S,i.add(y,v),{up:y,lo:v,hip:Pe(_,4.6,m*2),side:m,group:d%2===0==m>0?0:1,foot:Pe(0,0,0)}});a[0].group=0,a[2].group=0,a[4].group=0,a[1].group=1,a[3].group=1,a[5].group=1;let l=$n(80,.6,.5,!1);i.add(l);let c=2.4,h=1.7,f=c*h/2,u=Pe(0,0,0),p=Pe(0,0,0),g=[];return{scene:i,cam:t,hfov:72,caption:"Six-legged walker \xB7 an original design",update(_){let m=Math.sin(_*(Math.PI*4/h))*.08;n.position.set(0,m,0),n.rotation.z=Math.sin(_*Math.PI*2/h)*.012,e.position.x=-(c*_%5),g.length=0;for(let y of a){let v=(_/h+y.group*.5)%1,M=y.hip.clone();M.y+=m;let T=y.hip.x+.6,S=y.side*6.4,x,b;if(v<.5){let O=v/.5;x=T-f/2+f*O,b=Math.sin(O*Math.PI)*1.4}else{let O=(v-.5)/.5;x=T+f/2-f*O,b=0,O<.08&&g.push([x,S,O])}let D=Pe(x,b+.55,S);p.subVectors(D,M);let A=Math.hypot(p.x,p.z),w=Pe(p.x/A,0,p.z/A),R=Math.min(p.length(),s+r-.01),F=Math.acos(vn((s*s+R*R-r*r)/(2*s*R),-1,1)),E=Math.atan2(p.y,A)+F,I=M.clone().addScaledVector(w,Math.cos(E)*s);I.y+=Math.sin(E)*s,y.up.position.copy(M),y.up.quaternion.setFromUnitVectors(Pe(1,0,0),u.subVectors(I,M).normalize()),y.lo.position.copy(I),y.lo.quaternion.setFromUnitVectors(Pe(1,0,0),u.subVectors(D,I).normalize()),y.lo.userData.foot.position.set(D.x,D.y-.5,D.z)}let d=l.geometry.attributes.position.array;for(let y=0;y<80;y++){let v=(_*.9+ut(y))%1,M=a[y%6],T=((_-v*1)/h+M.group*.5)%1;if(T<.5||T>.62){d[y*3+1]=-50;continue}let S=M.hip.x+.6+f/2-c*v;d[y*3]=S+(ut(y*3)-.5)*2*v,d[y*3+1]=.2+v*1.4,d[y*3+2]=M.side*6.4+(ut(y*5)-.5)*2.4*v}l.geometry.attributes.position.needsUpdate=!0,t.position.set(15+Math.sin(_*.12)*2,2.2,19),t.lookAt(1,4.3,0)}}}function ey(){let i=ai(P.bg,30,110),t=new De(45,1.6,.1,600);i.add(t);let e=2,n=6,s=[],r=new Zt,o=(S,x)=>[e*Math.sqrt(3)*(S+x/2),e*1.5*x],a=(S,x,b)=>Array.from({length:6},(D,A)=>{let w=Math.PI/6+A*Math.PI/3;return[S+Math.cos(w)*b,x+Math.sin(w)*b]});for(let S=-n;S<=n;S++)for(let x=Math.max(-n,-S-n);x<=Math.min(n,-S+n);x++){let[b,D]=o(S,x),A=ut(S*7.1+x*3.3),w=A<.12&&Math.abs(S)+Math.abs(x)>2,R=w?.15:.4+Math.floor(A*3)*.35;r.prism(a(b,D,e*.96),0,R,w?ve(.5):A>.66?P.n4:A>.33?P.n3:P.n2,.5),A>.9&&!w&&(r.prism(a(b,D,e*.4),R,R+2.2,P.n4,.75),r.prism(a(b,D,e*.55),R+2.2,R+2.5,P.n3,.75)),s.push({q:S,r:x,x:b,z:D,h:R})}i.add(r.build(!0));let l=(S,x)=>s.find(b=>b.q===S&&b.r===x)||s[0],c=new te;i.add(c);{let S=new Zt;S.poly(a(0,0,e*1.6).map(([x,b])=>[x,l(0,0).h+.05,b]),.9,!0),S.poly(a(0,0,e*1.85).map(([x,b])=>[x,l(0,0).h+.05,b]),.4,!0),c.add(S.build(!0))}let h=S=>{let x=new Zt;return S?Be(x,[ge(0,0,0,.55,.55,3,"y"),ge(0,1.4,0,.05,.05,3,"y")],P.white,{op:0,ringOps:[0,0],verts:[0,1,2],vop:.4}):(x.solid(new Fe(.5,.6,.9,12).translate(0,.45,0),P.royal,.9),x.solid(new Fe(.2,.2,.5,8).translate(0,1.1,0),P.r2,.8)),x.build(!0)},u=[[[-5,2],[-4,2],[-3,1],[-2,1],[-1,0],[0,0],[-1,1],[-2,2],[-3,2],[-4,2]],[[-3,-2],[-2,-2],[-1,-1],[0,-1],[1,-1],[0,-1],[-1,-1],[-2,-2]],[[-6,4],[-5,3],[-4,3],[-3,3],[-2,2],[-3,3],[-4,3],[-5,3]],[[5,-2],[4,-2],[3,-1],[2,-1],[1,0],[0,0],[1,-1],[2,-2],[3,-2],[4,-2]],[[3,2],[2,2],[1,1],[1,0],[2,0],[3,0],[3,1],[3,2]],[[6,-4],[5,-3],[4,-3],[3,-3],[2,-2],[3,-3],[4,-3],[5,-3]]].map((S,x)=>{let b=h(x>=3);return i.add(b),{g:b,p:S,off:x*.37}}),p=new Ai(400,P.bg);i.add(p.obj);let g=(S,x)=>{let b=S.p.length,D=(x/.9+S.off*b)%b,A=Math.floor(D),w=l(...S.p[A]),R=l(...S.p[(A+1)%b]),F=qe(.15,.85,D-A);return Pe(Zn(w.x,R.x,F),Zn(w.h,R.h,F)+Math.sin(F*Math.PI)*.8,Zn(w.z,R.z,F))},_=new te;t.add(_),_.position.set(0,0,-2);let m=S=>new In({color:P.white,transparent:!0,opacity:S,depthTest:!1,fog:!1}),d=(S,x)=>{let b=new me;b.setAttribute("position",new ie(S,3));let D=new ii(b,m(x));return D.renderOrder=10,_.add(D),D},y=(S,x,b,D=40,A=0,w=Math.PI*2)=>{let R=[];for(let F=0;F<D;F++){let E=A+(w-A)*F/D,I=A+(w-A)*(F+1)/D;R.push(S+Math.cos(E)*b,x+Math.sin(E)*b,0,S+Math.cos(I)*b,x+Math.sin(I)*b,0)}return R},v=d([...y(0,0,.045),-.09,0,0,-.06,0,0,.06,0,0,.09,0,0,0,-.09,0,0,-.06,0,0,.06,0,0,.09,0],.85),M=[0,1,2].map(S=>d(y(-.12+S*.12,-.36,.045),.5)),T=[0,1,2].map(S=>d([],.95));return{scene:i,cam:t,hfov:72,caption:"Strategy map \xB7 competitive play",hud(S){let x=Math.tan(Dn.degToRad(t.fov/2))*2*S;_.userData.w=x,M.forEach((b,D)=>{b.position.x=0})},update(S){u.forEach(b=>{let D=g(b,S);b.g.position.copy(D),b.g.rotation.y=S*.5}),c.scale.setScalar(1+.06*Math.sin(S*3)),c.rotation.y=S*.2,p.begin();{let b=u[1],D=S%3.2/3.2;if(D<.35){let A=g(b,S-.6),w=g(b,S),R=1-D/.35;for(let F=0;F<6;F++){let E=(F-2.5)*.18;p.add(A.x+E,A.y+.4,A.z,0,w.x+E,w.y+.4,w.z,R*.9)}}}for(let b=0;b<3;b++){let D=(S+b*.8)%2.4/2.4;if(D>.2)continue;let A=g(u[b],S),w=g(u[3+b],S),R=D/.2,F=Math.min(1,R+.25);p.add(Zn(A.x,w.x,R),Zn(A.y,w.y,R)+.9,Zn(A.z,w.z,R),.2,Zn(A.x,w.x,F),Zn(A.y,w.y,F)+.9,Zn(A.z,w.z,F),1)}p.end(),T.forEach((b,D)=>{let A=(S*.35+D*.33)%1;b.geometry.dispose(),b.geometry=new me,b.geometry.setAttribute("position",new ie(y(-.12+D*.12,-.36,.055,30,Math.PI/2,Math.PI/2-A*Math.PI*2),3)),b.material.opacity=A>.97?1:.7}),v.scale.setScalar(1+.15*Math.max(0,Math.sin(S*6))**8);let x=.6+S*.05;t.position.set(Math.sin(x)*30,22,Math.cos(x)*30),t.lookAt(0,0,0)}}}var Al={aviation:V_,baking:X_,travel:Y_,kbbq:Z_,skiing:J_,investing:K_,rainy:Q_,shenyang:j_,starwars:ty,gaming:ey};function fd(){let i={},t=e=>i[e]||(i[e]=Al[e]());return{has:e=>!!Al[e],caption:e=>Al[e]?t(e).caption:"",prewarm:e=>{Al[e]&&t(e)},render(e,n,s,r,o,a=0,l=0){let c=t(n),h=c.cam,f=r/o,u=Dn.degToRad(c.hfov||70),p=2*Math.atan(Math.tan(u/2)/f);p=Math.min(p,Dn.degToRad(f<.9?92:75));let g=r*(1+Math.abs(a)),_=o*(1+Math.abs(l));h.fov=Dn.radToDeg(2*Math.atan(Math.tan(p/2)*_/o)),h.aspect=g/_,h.setViewOffset(g,_,a>0?g-r:0,l>0?_-o:0,r,o),h.updateProjectionMatrix(),c.hud&&c.hud(f),c.update(s),e.render(c.scene,h)}}}var Ve=(i,t,e)=>new W(i,t,e),Nn=i=>-vt.DOOR_Z-i*El.L,Cl=Ve(-.82,2.5,no+.12),md=Ve(-5,2.44,no-1.6),ny=[[0,Ve(6.2,2.77,vt.DOOR_Z+3.2),Ve(-6,2.5,vt.DOOR_Z)],[.2,Ve(2.6,2.77,vt.DOOR_Z),Ve(-6,2.55,vt.DOOR_Z)],[.34,Ve(1,2.8,vt.DOOR_Z),Ve(-.4,2.7,vt.DOOR_Z-6)],[.47,Ve(.15,2.8,50),Ve(0,2.68,40)],[.64,Ve(0,2.8,47.2),Ve(-.2,2.6,38)],[.82,Ve(-.3,2.7,no+.5),Ve(-3.5,2.55,no-1.8)],[1,Cl.clone(),md.clone()]],dd=Ve(6.2,2.77,3.2),pd=Ve(-12,2.5,-2.5);function zM({root:i,stops:t,onExit:e,onNavigate:n,debug:s}){let r=t.length,o=r-1;qf(t);let a=iy(i,t),l=new gl({antialias:!0,powerPreference:"high-performance"}),c=Math.min(window.devicePixelRatio||1,2);l.setPixelRatio(c),l.setSize(i.clientWidth,i.clientHeight),l.toneMapping=Ln,l.outputColorSpace=ln,l.domElement.className="t3-gl",i.insertBefore(l.domElement,i.firstChild);let h=new De(55,i.clientWidth/i.clientHeight,.05,12e3),f=Xf(),u=rd(t),p=Jf();u.scene.add(p.group);let g=fd(),_=1.15,m=.6,d=1,y=null,v=0,M=0,T=0,S=-1,x=null;function b(H){y=H,M=1,T=0,a.vcap(g.caption(H))}function D(){y=null,v=0,M=0,S=-1,x=null,a.vcap(null),a.seam(-1)}let A="hall",w=0,R=0,F=!1,E=1,I=0,O=null,N=-1,B=!1,V=0,G=0,Y=55,Q=null,at=()=>h.aspect<.9?75:60,z={x:0,y:0,sx:0,sy:0,over:-1,out:!0},nt=new Hr,ft=Nn(0)+360;function gt(){let H=h.aspect;h.fov=H<.9?68:55,h.updateProjectionMatrix();let J=Math.atan(Math.tan(Dn.degToRad(h.fov/2))*H),tt=An((on.BOARD_W/2+.8)/Math.tan(J)/.66,29,62);G=on.BOARD_Z+tt,V=Math.min(G+40,37.5),Y=h.fov}function dt(){let H=h.position.z,J=Math.atan2(on.BOARD_Y-.4-1.7,H-on.BOARD_Z)*180/Math.PI;Q=ld(H,J,dd,pd),ft=Nn(0)+360,Ut(0),p.shell.visible=!0,p.inside.mySeat.visible=!0,p.group.position.z=ft,u.setWell(!0)}function Ut(H){p.setDoor(H),u.setGate(H)}function Qt(H,J=0){A=H,w=J,a.phase(H)}let Wt=Ve(0,0,0),qt=Ve(0,0,0),jt=Ve(0,0,0);function lt(H,J){let tt=0;for(;tt<H.length-2&&J>H[tt+1][0];)tt++;let ot=H[Math.max(0,tt-1)],Et=H[tt],Ot=H[tt+1],pt=H[Math.min(H.length-1,tt+2)],Mt=An((J-Et[0])/(Ot[0]-Et[0]),0,1),kt=St=>{let re=ot[St],be=Et[St],Ye=Ot[St],On=pt[St],Jn=Mt*Mt,Zi=Jn*Mt;return Ve(.5*(2*be.x+(-re.x+Ye.x)*Mt+(2*re.x-5*be.x+4*Ye.x-On.x)*Jn+(-re.x+3*be.x-3*Ye.x+On.x)*Zi),.5*(2*be.y+(-re.y+Ye.y)*Mt+(2*re.y-5*be.y+4*Ye.y-On.y)*Jn+(-re.y+3*be.y-3*Ye.y+On.y)*Zi),.5*(2*be.z+(-re.z+Ye.z)*Mt+(2*re.z-5*be.z+4*Ye.z-On.z)*Jn+(-re.z+3*be.z-3*Ye.z+On.z)*Zi))};return[kt(1),kt(2)]}function rt(H){let J=Math.max(105,H/13),tt=3.2,ot=4.2,Et=.5*J*tt,Ot=.5*J*ot;if(Et+Ot>H){let pt=Math.sqrt(2*H/(tt/J+ot/J)*1),Mt=pt/tt;return ht(H,pt,pt/Mt,pt/(pt/ot))}return{D:H,vmax:J,ta:tt,td:ot,tc:(H-Et-Ot)/J,total:tt+ot+(H-Et-Ot)/J}}function ht(H,J,tt,ot){return{D:H,vmax:J,ta:tt,td:ot,tc:0,total:tt+ot}}function _t(H,J){let{vmax:tt,ta:ot,td:Et,tc:Ot}=H;if(J<=0)return 0;if(J<ot)return .5*tt/ot*J*J;let pt=.5*tt*ot;if(J<ot+Ot)return pt+tt*(J-ot);let Mt=Math.min(J-ot-Ot,Et);return pt+tt*Ot+tt*Mt-.5*tt/Et*Mt*Mt}function mt(H,J){let{vmax:tt,ta:ot,td:Et,tc:Ot}=H;return J<=0?0:J<ot?tt*J/ot:J<ot+Ot?tt:Math.max(0,tt*(1-(J-ot-Ot)/Et))}function Ft(H){if(H=An(H,1,o),O||H===I||A!=="ride")return;if(S=-1,v>0){x=H,M=0,a.card(null),a.vcap(null);return}let J=Math.abs(Nn(H)-Nn(I));O={from:I,to:H,dir:H>I?1:-1,p:rt(J),t:0},N=-1,a.card(null),a.route(I,H),a.led(`Next stop: ${t[H].name}`,!0)}let Nt=performance.now(),Lt=0,se=0;function ce(H){if(B)return;let J=Math.min(.05,(H-Nt)/1e3);Nt=H;let tt=F?0:J;R+=tt,w+=tt,z.sx+=(z.x-z.sx)*Math.min(1,J*4),z.sy+=(z.y-z.sy)*Math.min(1,J*4);let ot=f.scene;if(A==="hall"){let Mt=od(w/9);h.position.set(0,1.7,xh(V,G,Mt)),jt.set(0,on.BOARD_Y-.4,on.BOARD_Z),h.lookAt(jt),w>.4&&!a.flapped&&(f.board.flap(R),a.flapped=!0),w>2.5&&a.heroIn()}else if(A==="gate"){let Mt=Q.at(w),kt=Mt.s>=Q.sCut;kt?(ot=u.scene,h.position.copy(Gf(Mt.pos)),jt.copy(kf(Mt.dir)).add(h.position)):(h.position.set(Mt.pos.x,Mt.pos.y,Mt.pos.z+on.Z0),jt.copy(Mt.dir).add(h.position)),h.lookAt(jt);let St=kt?xh(Y,at(),wi((Mt.s-Q.sCut)/Math.max(1,Q.sEsc-Q.sCut))):Y;Math.abs(h.fov-St)>1e-4&&(h.fov=St,h.updateProjectionMatrix()),f.gates.open(Tl((14-Mt.pos.z)/3)),p.group.position.z=ft,Mt.done&&Qt("platform")}if(A==="platform"||A==="board"){if(ot=u.scene,A==="platform"){let St=An((w-2.3)/8.6,0,1);ft=Nn(0)+360*Math.pow(1-St,3);let re=ft;h.position.copy(dd);let be=pd,Ye=Ve(1.2,2.1,70),On=Ve(-6,2.5,0),Jn=wi((w-1.7)/1.6);qt.lerpVectors(be,Ye,Jn);let Zi=wi((22-re)/34);qt.lerp(On,Zi),h.lookAt(qt),w>.5&&a.caption(!0),w>2.3+8.6*.55&&a.caption(!1),w>2.3+8.6+.2&&Ut(Tl((w-2.3-8.6-.2)/1.2)),w>2.3+8.6+1.6&&(Qt("board"),a.toast("Car 7 \xB7 Seat 7A \xB7 Window"))}else{ft=Nn(0),Ut(w<4?1:1-Tl((w-5.2)/1));let Mt=wi(w/6.4),[kt,St]=lt(ny,Mt);p.shell.visible=Mt<.5,p.inside.mySeat.visible=Mt<.9,h.position.set(kt.x,kt.y,kt.z+ft),h.lookAt(St.x,St.y,St.z+ft),w>6.6&&(Qt("ride"),u.setWell(!1),I=0,a.led(`Next stop: ${t[E].name}`,!0),a.rideIn(),setTimeout(()=>{if(!B&&A==="ride"&&!O){I=0;let re=E;O=null,X(re)}},F?1e9:1400))}p.group.position.z=ft}if(A==="ride"){ot=u.scene;let Mt=0;if(O){O.t+=tt;let kt=_t(O.p,O.t);Mt=mt(O.p,O.t),ft=Nn(O.from)-O.dir*kt,O.p.total-O.t<4.5&&!O.arriving&&(O.arriving=!0,a.led(`Now arriving: ${t[O.to].name}`,!0)),O.t>=O.p.total&&(I=O.to,ft=Nn(I),O=null,ae())}p.group.position.z=ft,p.shell.visible=!1,p.inside.mySeat.visible=!1,h.position.set(Cl.x,Cl.y,Cl.z+ft),qt.copy(md),qt.z+=ft,h.lookAt(qt),a.speed(Mt)}if(p.inside.update(R),A==="ride"&&S>=0&&!O&&(S-=tt,S<0&&b(t[I].id)),y){T+=tt;let Mt=tt/(M>v?_:m);if(v=M>v?Math.min(M,v+Mt):Math.max(M,v-Mt),v<=0&&M===0&&(y=null,a.seam(-1),x!=null)){let kt=x;x=null,Ft(kt)}}let Et=i.clientWidth,Ot=i.clientHeight,pt=y?wi(v):0;if(pt<1&&(ot===f.scene?f.update(R,tt):u.update(R,tt,h),A==="hall"&&we(),l.render(ot,h)),pt>0){let Mt=Math.round(pt*Et);l.setScissorTest(!0),l.setScissor(0,0,Mt,Ot);let kt=Et/Ot<.9;g.render(l,y,T,Et,Ot,kt?0:.28,kt?.3:0),l.setScissorTest(!1),a.seam(pt<1?Mt:-1)}se++,!F&&se>30&&(J>.034?Lt++:Lt=Math.max(0,Lt-1),Lt>40&&c>1&&(c=Math.max(1,c-.25),l.setPixelRatio(c),Lt=0)),st=requestAnimationFrame(ce)}function X(H){I=0,A="ride",O=null,Ne(H)}function Ne(H){let J=Math.abs(Nn(H)-Nn(I));O={from:I,to:H,dir:H>I?1:-1,p:rt(J),t:0},a.route(I,H),a.led(`Next stop: ${t[H].name}`,!0)}function ae(){let H=t[I],J=I<o?t[I+1]:null;a.led(J?`${H.name} \xB7 Next stop: ${J.name}`:`${H.name} \xB7 Last stop`,!1),a.card(I,J),a.route(I,I),g.has(H.id)&&(g.prewarm(H.id),S=d)}function we(){if(z.out){f.board.setHover(z.kb!=null?z.kb:-1),a.tip(null);return}nt.setFromCamera(new xt(z.x,-z.y),h);let H=nt.intersectObject(f.board.face,!1)[0],J=H?f.board.rowAt(H.uv):-1;z.over=J,f.board.setHover(J>=0?J:z.kb!=null?z.kb:-1),l.domElement.style.cursor=J>=0?"pointer":"",a.tip(J>=0?t[J+1]:null,z.cx,z.cy)}function Tt(H){A==="hall"&&(E=An(H,1,o),a.ticket(t[E]),a.tip(null),dt(),Qt("gate"))}let Ie=l.domElement;function Xt(H){let J=i.getBoundingClientRect();z.cx=H.clientX-J.left,z.cy=H.clientY-J.top,z.x=z.cx/J.width*2-1,z.y=z.cy/J.height*2-1,z.out=!1,z.kb=null}function Kt(){z.out=!0,z.x=z.y=0}function U(){A==="hall"&&z.over>=0&&Tt(z.over+1)}Ie.addEventListener("pointermove",Xt),Ie.addEventListener("pointerleave",Kt),Ie.addEventListener("click",U);let C=0,Z=0;function yt(H){if(A==="ride"&&(H.preventDefault(),!(O||performance.now()<Z)&&(C+=H.deltaY,Math.abs(C)>60))){let J=C>0?1:-1;C=0,Z=performance.now()+900,I+J>=1&&I+J<=o&&Ft(I+J)}}i.addEventListener("wheel",yt,{passive:!1});let ct=null,bt=null;i.addEventListener("touchstart",H=>{let J=H.touches[0];bt=J.clientX,ct=J.clientY},{passive:!0}),i.addEventListener("touchend",H=>{if(bt==null||A!=="ride")return;let J=H.changedTouches[0],tt=J.clientX-bt,ot=J.clientY-ct;if(bt=ct=null,Math.max(Math.abs(tt),Math.abs(ot))<50)return;let Et=(Math.abs(tt)>Math.abs(ot)?-tt:-ot)>0?1:-1;I+Et>=1&&I+Et<=o&&Ft(I+Et)},{passive:!0});function At(H){if(H.key==="Escape"){H.preventDefault(),k();return}if(A==="hall")if(H.key==="ArrowDown"||H.key==="ArrowUp"){H.preventDefault();let J=z.kb==null?-1:z.kb;z.kb=An(J+(H.key==="ArrowDown"?1:-1),0,o-1),z.out=!0}else H.key==="Enter"&&z.kb!=null&&document.activeElement===i&&(H.preventDefault(),Tt(z.kb+1));else if(A==="ride"){let J=["ArrowRight","ArrowDown","PageDown"," "].includes(H.key),tt=["ArrowLeft","ArrowUp","PageUp"].includes(H.key);if((J||tt)&&!(H.target&&H.target.closest&&H.target.closest("button,a")&&H.key===" ")&&(H.preventDefault(),!O)){let ot=J?1:-1;I+ot>=1&&I+ot<=o&&Ft(I+ot)}}}i.addEventListener("keydown",At);function et(){let H=i.clientWidth,J=i.clientHeight;h.aspect=H/J,l.setSize(H,J),A==="hall"||A==="gate"?gt():(h.fov=at(),h.updateProjectionMatrix())}window.addEventListener("resize",et);function it(){Nt=performance.now()}document.addEventListener("visibilitychange",it),a.on({board:H=>Tt(H),next:()=>Ft(I+1),prev:()=>Ft(I-1),jump:H=>{A==="ride"&&!O&&Ft(H)},exit:()=>k(),restart:()=>{a.fade(!0),setTimeout(()=>{B||(wt(),a.fade(!1))},650)},nav:H=>n&&n(H),ledText:H=>p.inside.setLed(H)});function wt(){D(),O=null,I=0,a.card(null),a.reset(),gt(),Qt("hall"),w=0,Ut(0),f.gates.open(0),a.flapped=!1}function k(){e&&e()}if(gt(),h.position.set(0,1.7,V),h.lookAt(0,on.BOARD_Y,on.BOARD_Z),a.phase("hall"),s){window.__dbg={world:u,hall:f,train:p},window.__trainInfo=()=>({calls:l.info.render.calls,tris:l.info.render.triangles,lines:l.info.render.lines,pr:l.getPixelRatio()});let[H,J,tt,ot]=s.split(":"),Et=parseFloat(J)||0;if(F=!0,R=Et+3,H==="hall")Qt("hall",Et);else if(H==="gate")h.position.set(0,1.7,G),a.ticket(t[1]),dt(),Qt("gate",Et);else if(H==="platform")dt(),h.fov=at(),h.updateProjectionMatrix(),Qt("platform",Et);else if(H==="board")h.fov=at(),h.updateProjectionMatrix(),Qt("board",Et);else if(H==="vig"){Qt("ride"),a.rideIn();let Ot=parseInt(tt||"6",10);I=Ot,ft=Nn(Ot),ae(),S=-1,b(t[Ot].id),v=ot?parseFloat(ot):1,T=Et}else if(H==="ride"||H==="station"){Qt("ride"),a.rideIn();let Ot=parseInt(tt||"1",10);H==="station"?(I=Ot,ft=Nn(Ot),ae()):(I=Ot-1,O={from:Ot-1,to:Ot,dir:1,p:rt(El.L),t:Et},a.led(`Next stop: ${t[Ot].name}`,!0))}f.board.flap(-10),a.flapped=!0,H==="hall"&&Et>2.5&&a.heroIn()}let st=requestAnimationFrame(ce);return setTimeout(()=>{try{i.focus({preventScroll:!0})}catch{i.focus()}},50),function(){B=!0,cancelAnimationFrame(st),window.removeEventListener("resize",et),document.removeEventListener("visibilitychange",it),i.removeEventListener("wheel",yt),i.removeEventListener("keydown",At),l.dispose(),l.forceContextLoss&&l.forceContextLoss(),a.destroy()}}function ye(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n}function iy(i,t){let e=t.length-1,n={},s=ye("div","t3-ui");i.appendChild(s);let r=ye("div","t3-top"),o=ye("div","t3-plate");o.innerHTML='<span class="t3-dot"></span>';let a=ye("span","t3-pn","Enoch Cheng Station");o.appendChild(a);let l=ye("div","t3-led");l.setAttribute("aria-live","polite");let c=ye("div","t3-ledin");l.appendChild(c);let h=ye("button","t3-exit","Back to the site");h.type="button",h.addEventListener("click",()=>n.exit()),r.append(o,l,h),s.appendChild(r);let f=ye("div","t3-hero");f.innerHTML=`<p class="t3-k">Welcome aboard</p><h1>Hi, I'm Enoch.</h1><p class="t3-p">Every stop on this line is part of my story. Pick a destination on the departures board, or ride the whole line.</p>`;let u=ye("div","t3-btns"),p=ye("button","t3-btn solid","Board the train");p.type="button",p.addEventListener("click",()=>n.board(1));let g=ye("span","t3-hint","Or click a destination on the board");u.append(p,g),f.appendChild(u);let _=ye("div","t3-list");_.setAttribute("role","list"),_.setAttribute("aria-label","Departures"),t.forEach((E,I)=>{if(!I)return;let O=ye("button","t3-chip");O.type="button",O.innerHTML=`<span>${E.when}</span>${E.name}`,O.setAttribute("aria-label",`Ride to ${E.name}`),O.addEventListener("click",()=>n.board(I)),_.appendChild(O)}),f.appendChild(_),s.appendChild(f);let m=ye("div","t3-tip");s.appendChild(m);let d=ye("div","t3-ticket");s.appendChild(d);let y=ye("div","t3-cap");y.innerHTML='<p class="t3-k">Track 7 \xB7 Now arriving</p><h2></h2><p class="t3-p">Look left. Your train is coming in.</p>',s.appendChild(y);let v=ye("div","t3-card");s.appendChild(v);let M=ye("div","t3-route");M.setAttribute("aria-label","Stops on this line");let T=t.map((E,I)=>{let O=ye("button","t3-stop");return O.type="button",O.innerHTML=`<i></i><span>${E.name}</span>`,O.setAttribute("aria-label",I?`Ride to ${E.name}`:E.name),I||(O.disabled=!0),O.addEventListener("click",()=>n.jump(I)),M.appendChild(O),O});s.appendChild(M);let S=ye("div","t3-rhint","Scroll, swipe or press \u2192 for the next stop");s.appendChild(S);let x=ye("div","t3-spd");x.innerHTML="<b>0</b><span>km/h</span>",s.appendChild(x);let b=ye("div","t3-toast");s.appendChild(b);let D=ye("div","t3-vcap");s.appendChild(D);let A=ye("div","t3-seam");s.appendChild(A);let w=ye("div","t3-fade");s.appendChild(w);let R=null,F={flapped:!1,fading:!1,on(E){Object.assign(n,E)},phase(E){i.setAttribute("data-phase",E),E!=="hall"&&(f.classList.remove("in"),m.classList.remove("in")),(E==="platform"||E==="board")&&(a.textContent="Track 7")},heroIn(){f.classList.contains("in")||f.classList.add("in")},tip(E,I,O){if(!E){m.classList.remove("in");return}m.innerHTML=`<span>${E.when}</span> Board for <b>${E.name}</b> \u2192`,m.style.transform=`translate(${I+16}px, ${O+18}px)`,m.classList.add("in")},ticket(E){d.innerHTML=`<div class="t3-tk"><div class="t3-tkh"><span>Bullet Train</span><span>One way</span></div><div class="t3-tkr"><div><small>From</small><b>Enoch Cheng</b></div><i>\u2192</i><div><small>To</small><b>${E.name}</b></div></div><div class="t3-tkf"><span>Car 7</span><span>Seat 7A \xB7 Window</span><span>Track 7</span></div><div class="t3-stamp">Boarded</div></div>`,d.classList.remove("in","stamp","out"),d.offsetWidth,d.classList.add("in"),y.querySelector("h2").textContent=`Bullet Train to ${E.name}`,setTimeout(()=>d.classList.add("stamp"),1300),setTimeout(()=>d.classList.add("out"),2700)},caption(E){y.classList.toggle("in",E)},fade(E){F.fading=E,w.classList.toggle("in",E)},toast(E){b.textContent=E,b.classList.add("in"),setTimeout(()=>b.classList.remove("in"),2400)},rideIn(){i.setAttribute("data-phase","ride"),a.textContent="Car 7 \xB7 Seat 7A"},led(E,I){n.ledText&&n.ledText(E),c.textContent=E,l.classList.toggle("moving",!!I),l.classList.add("in")},speed(E){x.firstChild.textContent=Math.round(E*3.6),x.classList.toggle("in",E>1)},route(E,I){T.forEach((O,N)=>{O.classList.toggle("here",N===E&&E===I),O.classList.toggle("past",N<Math.min(E,I)||E===I&&N<E),O.classList.toggle("to",N===I&&E!==I)}),M.classList.add("in")},card(E,I){if(E==null){v.classList.remove("in");return}let O=t[E];if(v.innerHTML="",v.appendChild(ye("p","t3-k",O.kick.indexOf(O.when)>=0?O.kick:`${O.when} \xB7 ${O.kick}`)),v.appendChild(ye("h2","",O.h||O.name)),O.chips&&O.chips.length){let B=ye("div","t3-chips");O.chips.forEach(V=>B.appendChild(ye("span","",V))),v.appendChild(B)}let N=ye("div","t3-btns");if(O.go){let B=ye("a","t3-btn ghost",O.go[0]);B.href=O.go[1],O.go[2]?(B.target="_blank",B.rel="noopener"):B.addEventListener("click",V=>{V.preventDefault(),n.nav(O.go[1])}),N.appendChild(B)}if(I){let B=ye("button","t3-btn solid",`Next stop: ${I.name} \u2192`);B.type="button",B.addEventListener("click",()=>n.next()),N.appendChild(B)}else{let B=ye("button","t3-btn solid","Back to the station");B.type="button",B.addEventListener("click",()=>n.restart()),N.appendChild(B)}v.appendChild(N),v.classList.remove("in"),v.offsetWidth,v.classList.add("in")},vcap(E){E?(D.textContent=E,D.classList.add("in")):D.classList.remove("in")},seam(E){if(E<0){A.classList.remove("in");return}A.style.transform=`translateX(${E}px)`,A.classList.add("in")},reset(){D.classList.remove("in"),A.classList.remove("in"),M.classList.remove("in"),l.classList.remove("in"),a.textContent="Enoch Cheng Station",d.classList.remove("in","stamp","out")},destroy(){s.remove()}};return F}export{zM as start};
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
