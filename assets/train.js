var Na="187";var Du=0,Rc=1,Nu=2;var qr=1,Ou=2,Xs=3,Vi=0,We=1,Ye=2,ns=0,Wi=1,Yr=2,Cc=3,Pc=4,Uu=5;var is=100,Fu=101,Bu=102,zu=103,Hu=104,Gu=200,ku=201,Vu=202,Wu=203,Ic=204,Lc=205,Xu=206,qu=207,Yu=208,Zu=209,$u=210,Ju=211,Ku=212,Qu=213,ju=214,$o=0,Jo=1,Ko=2,Cs=3,Qo=4,jo=5,ta=6,ea=7,Oa=0,tf=1,ef=2,Un=0,Dc=1,Nc=2,Oc=3,Uc=4,Fc=5,Bc=6,zc=7;var Hc=300,ss=301,qs=302,Ua=303,Fa=304,Ps=1e3,Qn=1001,na=1002,rn=1003,nf=1004;var Zr=1005;var gn=1006,Ba=1007;var xi=1008;var Mn=1009,Gc=1010,kc=1011,Ys=1012,za=1013,Yn=1014,Zn=1015,Rn=1016,Ha=1017,Ga=1018,rs=1020,Vc=35902,Wc=35899,Xc=1021,qc=1022,$n=1023,di=1026,_i=1027,Yc=1028,ka=1029,Xi=1030,Va=1031;var Wa=1033,$r=33776,Jr=33777,Kr=33778,Qr=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,$a=36196,Ja=37492,Ka=37496,Qa=37488,ja=37489,jr=37490,tl=37491,el=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,ll=37815,cl=37816,hl=37817,ul=37818,fl=37819,dl=37820,pl=37821,ml=36492,gl=36494,xl=36495,_l=36283,yl=36284,to=36285,vl=36286;var mr=2300,ia=2301,Yo=2302,gc=2303,xc=2400,_c=2401,yc=2402;var sf=3200;var Ml=0,rf=1,yi="",an="srgb",gr="srgb-linear",xr="linear",we="srgb";var Zo=7680;var of=519,af=512,lf=513,cf=514,Zc=515,hf=516,uf=517,$c=518,Jc=519,Kc=35044;var Qc="300 es",Nn=2e3,Is=2001;function Wd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ff(){let i=_r("canvas");return i.style.display="block",i}var Zh={},Ls=null;function yr(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function df(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=df(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=df(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ur(...i){let t=i.join(" ");t in Zh||(Zh[t]=!0,jt(...i))}function pf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mf={[$o]:$o,[Ko]:ta,[Qo]:Qo,[Cs]:jo,[Jo]:Jo,[ta]:Ko,[ea]:ea,[jo]:Cs},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,As=Math.PI/180,Ds=180/Math.PI;function vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function jc(i,t){return(i%t+t)%t}function qd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yd(i,t,e){return i!==t?(e-i)/(t-i):0}function fr(i,t,e){return(1-e)*i+e*t}function Zd(i,t,e,n){return fr(i,t,1-Math.exp(-e*n))}function $d(i,t=1){return t-Math.abs(jc(i,t*2)-t)}function Jd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Qd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jd(i,t){return i+Math.random()*(t-i)}function tp(i){return i*(.5-Math.random())}function ep(i){i!==void 0&&($h=i);let t=$h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function np(i){return i*As}function ip(i){return i*Ds}function sp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function th(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function op(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eh(i,t){if(t.constructor===Float32Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nh(i,t){if(t.constructor===Float32Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Cn={DEG2RAD:As,RAD2DEG:Ds,generateUUID:vi,clamp:pe,euclideanModulo:jc,mapLinear:qd,inverseLerp:Yd,lerp:fr,damp:Zd,pingpong:$d,smoothstep:Jd,smootherstep:Kd,randInt:Qd,randFloat:jd,randFloatSpread:tp,seededRandom:ep,degToRad:np,radToDeg:ip,isPowerOfTwo:sp,ceilPowerOfTwo:rp,floorPowerOfTwo:th,setQuaternionFromProperEuler:op,normalize:nh,denormalize:eh},lh=class lh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lh.prototype.isVector2=!0;var xt=lh,Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||l!==f||c!==d||h!==m){let g=l*f+c*d+h*m+u*y;g<0&&(f=-f,d=-d,m=-m,y=-y,g=-g);let p=1-a;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);p=Math.sin(p*_)/M,a=Math.sin(a*_)/M,l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+y*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+y*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ch=class ch{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ch.prototype.isVector3=!0;var G=ch,Wl=new G,Jh=new Ze,hh=class hh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],y=s[0],g=s[3],p=s[6],_=s[1],M=s[4],v=s[7],E=s[2],S=s[5],x=s[8];return r[0]=o*y+a*_+l*E,r[3]=o*g+a*M+l*S,r[6]=o*p+a*v+l*x,r[1]=c*y+h*_+u*E,r[4]=c*g+h*M+u*S,r[7]=c*p+h*v+u*x,r[2]=f*y+d*_+m*E,r[5]=f*g+d*M+m*S,r[8]=f*p+d*v+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hh.prototype.isMatrix3=!0;var re=hh,Xl=new re,Kh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var ye=ap();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=_r("canvas")),hs.width=t.width,hs.height=t.height;let s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lp=0,Ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ql(s[o].image)):r.push(ql(s[o]))}else r=ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var cp=0,Yl=new G,xn=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=gn,o=xi,a=$n,l=Mn,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=vi(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Hc;xn.DEFAULT_ANISOTROPY=1;var uh=class uh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,E=(p+1)/2,S=(h+f)/4,x=(u+y)/4,T=(m+g)/4;return M>v&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uh.prototype.isVector4=!0;var Be=uh,ra=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vr=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Da=class Da{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,y,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Da().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,y=c*u;e[0]=f+y*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,up)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ri.crossVectors(n,bn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ri.crossVectors(n,bn)),Ri.normalize(),mo.crossVectors(bn,Ri),s[0]=Ri.x,s[4]=mo.x,s[8]=bn.x,s[1]=Ri.y,s[5]=mo.y,s[9]=bn.y,s[2]=Ri.z,s[6]=mo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],y=n[6],g=n[10],p=n[14],_=n[3],M=n[7],v=n[11],E=n[15],S=s[0],x=s[4],T=s[8],P=s[12],A=s[1],b=s[5],C=s[9],R=s[13],w=s[2],L=s[6],U=s[10],B=s[14],X=s[3],k=s[7],z=s[11],O=s[15];return r[0]=o*S+a*A+l*w+c*X,r[4]=o*x+a*b+l*L+c*k,r[8]=o*T+a*C+l*U+c*z,r[12]=o*P+a*R+l*B+c*O,r[1]=h*S+u*A+f*w+d*X,r[5]=h*x+u*b+f*L+d*k,r[9]=h*T+u*C+f*U+d*z,r[13]=h*P+u*R+f*B+d*O,r[2]=m*S+y*A+g*w+p*X,r[6]=m*x+y*b+g*L+p*k,r[10]=m*T+y*C+g*U+p*z,r[14]=m*P+y*R+g*B+p*O,r[3]=_*S+M*A+v*w+E*X,r[7]=_*x+M*b+v*L+E*k,r[11]=_*T+M*C+v*U+E*z,r[15]=_*P+M*R+v*B+E*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],y=t[7],g=t[11],p=t[15],_=l*d-c*f,M=a*d-c*u,v=a*f-l*u,E=o*d-c*h,S=o*f-l*h,x=o*u-a*h;return e*(y*_-g*M+p*v)-n*(m*_-g*E+p*S)+s*(m*M-y*E+p*x)-r*(m*v-y*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],y=t[13],g=t[14],p=t[15],_=e*a-n*o,M=e*l-s*o,v=e*c-r*o,E=n*l-s*a,S=n*c-r*a,x=s*c-r*l,T=h*y-u*m,P=h*g-f*m,A=h*p-d*m,b=u*g-f*y,C=u*p-d*y,R=f*p-d*g,w=_*R-M*C+v*b+E*A-S*P+x*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/w;return t[0]=(a*R-l*C+c*b)*L,t[1]=(s*C-n*R-r*b)*L,t[2]=(y*x-g*S+p*E)*L,t[3]=(f*S-u*x-d*E)*L,t[4]=(l*A-o*R-c*P)*L,t[5]=(e*R-s*A+r*P)*L,t[6]=(g*v-m*x-p*M)*L,t[7]=(h*x-f*v+d*M)*L,t[8]=(o*C-a*A+c*T)*L,t[9]=(n*A-e*C-r*T)*L,t[10]=(m*S-y*v+p*_)*L,t[11]=(u*v-h*S-d*_)*L,t[12]=(a*P-o*b-l*T)*L,t[13]=(e*b-n*P+s*T)*L,t[14]=(y*M-m*E-g*_)*L,t[15]=(h*E-u*M+f*_)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,y=o*h,g=o*u,p=a*u,_=l*c,M=l*h,v=l*u,E=n.x,S=n.y,x=n.z;return s[0]=(1-(y+p))*E,s[1]=(d+v)*E,s[2]=(m-M)*E,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+p))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+M)*x,s[9]=(g-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=us.set(s[0],s[1],s[2]).length(),a=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,h=1/a,u=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Nn)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Is)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Nn)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===Is)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Da.prototype.isMatrix4=!0;var be=Da,us=new G,Gn=new be,hp=new G(0,0,0),up=new G(1,1,1),Ri=new G,mo=new G,bn=new G,jh=new be,tu=new Ze,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fp=0,eu=new G,fs=new Ze,ai=new be,go=new G,nr=new G,dp=new G,pp=new Ze,nu=new G(1,0,0),iu=new G(0,1,0),su=new G(0,0,1),ru={type:"added"},mp={type:"removed"},ds={type:"childadded",child:null},Zl={type:"childremoved",child:null},$e=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new vn,n=new Ze,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new re}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(nr,go,this.up):ai.lookAt(go,nr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(ai),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),ds.child=t,this.dispatchEvent(ds),ds.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mp),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$e.DEFAULT_UP=new G(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var le=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},xo={h:0,s:0,l:0};function $l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=jc(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$l(o,r,t+1/3),this.g=$l(o,r,t),this.b=$l(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ye.workingToColorSpace(un.copy(this),t),Math.round(pe(un.r*255,0,255))*65536+Math.round(pe(un.g*255,0,255))*256+Math.round(pe(un.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=an){ye.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(xo);let n=fr(Ci.h,xo.h,e),s=fr(Ci.s,xo.s,e),r=fr(Ci.l,xo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Qt;Qt.NAMES=gf;var pi=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wn=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new G,li=new G,Jl=new G,ci=new G,ps=new G,ms=new G,ou=new G,Kl=new G,Ql=new G,jl=new G,tc=new Be,ec=new Be,nc=new Be,Kn=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),li.subVectors(n,e),Jl.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(li),l=kn.dot(Jl),c=li.dot(li),h=li.dot(Jl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tc,r.x),o.addScaledVector(ec,r.y),o.addScaledVector(nc,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),li.subVectors(t,e),kn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),kn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ps.subVectors(s,n),ms.subVectors(r,n),Kl.subVectors(t,n);let l=ps.dot(Kl),c=ms.dot(Kl);if(l<=0&&c<=0)return e.copy(n);Ql.subVectors(t,s);let h=ps.dot(Ql),u=ms.dot(Ql);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ps,o);jl.subVectors(t,r);let d=ps.dot(jl),m=ms.dot(jl);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ms,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ou.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(ou,a);let p=1/(g+y+f);return o=y*p,a=f*p,e.copy(n).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Di=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),yo.subVectors(this.max,ir),gs.subVectors(t.a,ir),xs.subVectors(t.b,ir),_s.subVectors(t.c,ir),Pi.subVectors(xs,gs),Ii.subVectors(_s,xs),Ki.subVectors(gs,_s);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-Ki.z,Ki.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,Ki.z,0,-Ki.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-Ki.y,Ki.x,0];return!ic(e,gs,xs,_s,yo)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,gs,xs,_s,yo))?!1:(vo.crossVectors(Pi,Ii),e=[vo.x,vo.y,vo.z],ic(e,gs,xs,_s,yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new G,new G,new G,new G,new G,new G,new G,new G],Vn=new G,_o=new Di,gs=new G,xs=new G,_s=new G,Pi=new G,Ii=new G,Ki=new G,ir=new G,yo=new G,vo=new G,Qi=new G;function ic(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qe=new G,Mo=new xt,xp=0,sn=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kc,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?Sl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nh(t,this.array)}};var Sr=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},_p=new Di,sr=new G,sc=new G,Ni=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_p.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(sc)),this.expandByPoint(sr.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yp=0,Dn=new be,rc=new $e,ys=new G,En=new Di,rr=new Di,nn=new G,ve=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wd(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(En.min,rr.min),En.expandByPoint(nn),nn.addVectors(En.max,rr.max),En.expandByPoint(nn)):(En.expandByPoint(rr.min),En.expandByPoint(rr.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&(ys.fromBufferAttribute(t,c),nn.add(ys)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new G,l[P]=new G;let h=new G,u=new G,f=new G,d=new xt,m=new xt,y=new xt,g=new G,p=new G;function _(P,A,b){c[P]=c[A]=c[b]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,A),y.fromBufferAttribute(r,b),u.sub(h),f.sub(h),m.sub(d),y.sub(d);let C=1/(m.x*y.y-y.x*m.y);isFinite(C)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(C),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(C),a[P].add(g),a[A].add(g),a[b].add(g),l[P].add(p),l[A].add(p),l[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,A=M.length;P<A;++P){let b=M[P],C=b.start,R=b.count;for(let w=C,L=C+R;w<L;w+=3)_(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let v=new G,E=new G,S=new G,x=new G;function T(P){S.fromBufferAttribute(s,P),x.copy(S);let A=a[P];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),E.crossVectors(x,A);let C=E.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,C)}for(let P=0,A=n.count;P<A;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new sn(f,h,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},aa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kc,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=au(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=au(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function au(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new G,Er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Sl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nh(t,this.data.array)}},oc=new G,vp=new G,Mp=new re,Tn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oc.subVectors(n,e).cross(vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mp.getNormalMatrix(t),s=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sp=0,Xn=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Wi,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Lc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Us=class extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vs,or=new G,Ms=new G,Ss=new G,bs=new xt,ar=new xt,xf=new be,So=new G,lr=new G,bo=new G,lu=new xt,ac=new xt,cu=new xt,Tr=class extends $e{constructor(t=new Us){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new aa(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Er(n,3,0,!1)),vs.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),xf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Ss.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Eo(So.set(-.5,-.5,0),Ss,o,Ms,s,r),Eo(lr.set(.5,-.5,0),Ss,o,Ms,s,r),Eo(bo.set(.5,.5,0),Ss,o,Ms,s,r),lu.set(0,0),ac.set(1,0),cu.set(1,1);let a=t.ray.intersectTriangle(So,lr,bo,!1,or);if(a===null&&(Eo(lr.set(-.5,.5,0),Ss,o,Ms,s,r),ac.set(0,1),a=t.ray.intersectTriangle(So,bo,lr,!1,or),a===null))return;let l=t.ray.origin.distanceTo(or);l<t.near||l>t.far||e.push({distance:l,point:or.clone(),uv:Kn.getInterpolation(or,So,lr,bo,lu,ac,cu,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Eo(i,t,e,n,s,r){bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ar.x=r*bs.x-s*bs.y,ar.y=s*bs.x+r*bs.y):ar.copy(bs),i.copy(t),i.x+=ar.x,i.y+=ar.y,i.applyMatrix4(xf)}var ui=new G,lc=new G,To=new G,wo=new G,Fs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lc.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(To),a=wo.dot(this.direction),l=-wo.dot(To),c=wo.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lc).addScaledVector(To,f),d}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,p=n.x-o.x,_=n.y-o.y,M=n.z-o.z,v=Math.abs(l),E=Math.abs(c),S=Math.abs(h),x,T,P,A,b,C,R,w,L,U,B,X;if(v>=E&&v>=S?(P=l,C=u,L=m,X=p,l>=0?(x=c,T=h,A=f,b=d,R=y,w=g,U=_,B=M):(x=h,T=c,A=d,b=f,R=g,w=y,U=M,B=_)):E>=S?(P=c,C=f,L=y,X=_,c>=0?(x=h,T=l,A=d,b=u,R=g,w=m,U=M,B=p):(x=l,T=h,A=u,b=d,R=m,w=g,U=p,B=M)):(P=h,C=d,L=g,X=M,h>=0?(x=l,T=c,A=u,b=f,R=m,w=y,U=p,B=_):(x=c,T=l,A=f,b=u,R=y,w=m,U=_,B=p)),P===0)return null;let k=x/P,z=T/P,O=1/P,Z=A-k*C,ct=b-z*C,Y=R-k*L,et=w-z*L,ot=U-k*X,ft=B-z*X,st=ot*et-ft*Y,St=Z*ft-ct*ot,Ot=Y*ct-et*Z;if(s){if(st<0||St<0||Ot<0)return null}else if((st<0||St<0||Ot<0)&&(st>0||St>0||Ot>0))return null;let At=st+St+Ot;if(At===0)return null;let Tt=O*(st*C+St*L+Ot*X);return(At>0?Tt<0:Tt>0)?null:this.at(Tt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new be,ji=new Fs,Ao=new Ni,uu=new G,Ro=new G,Co=new G,Po=new G,cc=new G,Io=new G,fu=new G,Lo=new G,Jt=class extends $e{constructor(t=new ve,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(cc.fromBufferAttribute(u,t),o?Io.addScaledVector(cc,h):Io.addScaledVector(cc.sub(e),h))}e.add(Io)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Ao.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Ao,uu)===null||ji.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),ji.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,E=M;v<E;v+=3){let S=a.getX(v),x=a.getX(v+1),T=a.getX(v+2);s=Do(this,p,t,n,c,h,u,S,x,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let _=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=Do(this,o,t,n,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,E=M;v<E;v+=3){let S=v,x=v+1,T=v+2;s=Do(this,p,t,n,c,h,u,S,x,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let _=g,M=g+1,v=g+2;s=Do(this,o,t,n,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function bp(i,t,e,n,s,r,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vi,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:i}}function Do(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ro),i.getVertexPosition(l,Co),i.getVertexPosition(c,Po);let h=bp(i,t,e,n,Ro,Co,Po,fu);if(h){let u=new G;Kn.getBarycoord(fu,Ro,Co,Po,u),s&&(h.uv=Kn.getInterpolatedAttribute(s,a,l,c,u,new xt)),r&&(h.uv1=Kn.getInterpolatedAttribute(r,a,l,c,u,new xt)),o&&(h.normal=Kn.getInterpolatedAttribute(o,a,l,c,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new G,materialIndex:0};Kn.getNormal(Ro,Co,Po,f.normal),h.face=f,h.barycoord=u}return h}var la=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=rn,h=rn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=new Ni,Ep=new xt(.5,.5),No=new G,Oi=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],y=r[9],g=r[10],p=r[11],_=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,p-m,E-_).normalize(),s[1].setComponents(c+o,d+h,p+m,E+_).normalize(),s[2].setComponents(c+a,d+u,p+y,E+M).normalize(),s[3].setComponents(c-a,d-u,p-y,E-M).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,p-g,E-v).normalize();else if(s[4].setComponents(c-l,d-f,p-g,E-v).normalize(),e===Nn)s[5].setComponents(c+l,d+f,p+g,E+v).normalize();else if(e===Is)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=Ep.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},du=new be,ca=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];du.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(du,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Oi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var On=class extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ha=new G,ua=new G,pu=new be,cr=new Fs,Oo=new Ni,hc=new G,mu=new G,Bs=class extends $e{constructor(t=new ve,e=new On){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ha.fromBufferAttribute(e,s-1),ua.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ha.distanceTo(ua);t.setAttribute("lineDistance",new ie(n,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;pu.copy(s).invert(),cr.copy(t.ray).applyMatrix4(pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let p=h.getX(y),_=h.getX(y+1),M=Uo(this,t,cr,l,p,_,y);M&&e.push(M)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(d),p=Uo(this,t,cr,l,y,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let p=Uo(this,t,cr,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=Uo(this,t,cr,l,m-1,d,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ha.fromBufferAttribute(a,s),ua.fromBufferAttribute(a,r),e.distanceSqToSegment(ha,ua,hc,mu)>n)return;hc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(hc);if(!(c<t.near||c>t.far))return{distance:c,point:mu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var gu=new G,xu=new G,ei=class extends Bs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)gu.fromBufferAttribute(e,s),xu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gu.distanceTo(xu);t.setAttribute("lineDistance",new ie(n,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zs=class extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_u=new be,vc=new Fs,Fo=new Ni,Bo=new G,wr=class extends $e{constructor(t=new ve,e=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;_u.copy(s).invert(),vc.copy(t.ray).applyMatrix4(_u);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,y=d;m<y;m++){let g=c.getX(m);Bo.fromBufferAttribute(u,g),yu(Bo,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,y=d;m<y;m++)Bo.fromBufferAttribute(u,m),yu(Bo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yu(i,t,e,n,s,r,o){let a=vc.distanceSqToPoint(i);if(a<e){let l=new G;vc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ar=class extends xn{constructor(t=[],e=ss,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rr=class extends xn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends xn{constructor(t,e,n=Yn,s,r,o,a=rn,l=rn,c,h=di,u=1){if(h!==di&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Cr=class extends mi{constructor(t,e=Yn,n=ss,s,r,o=rn,a=rn,l,c=di){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function m(y,g,p,_,M,v,E,S,x,T,P){let A=v/x,b=E/T,C=v/2,R=E/2,w=S/2,L=x+1,U=T+1,B=0,X=0,k=new G;for(let z=0;z<U;z++){let O=z*b-R;for(let Z=0;Z<L;Z++){let ct=Z*A-C;k[y]=ct*_,k[g]=O*M,k[p]=w,c.push(k.x,k.y,k.z),k[y]=0,k[g]=0,k[p]=S>0?1:-1,h.push(k.x,k.y,k.z),u.push(Z/x),u.push(1-z/T),B+=1}}for(let z=0;z<T;z++)for(let O=0;O<x;O++){let Z=f+O+L*z,ct=f+O+L*(z+1),Y=f+(O+1)+L*(z+1),et=f+(O+1)+L*z;l.push(Z,ct,et),l.push(ct,Y,et),X+=6}a.addGroup(d,X,P),d+=X,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Hs=class i extends ve{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=n*2+r,y=s+1,g=new G,p=new G;for(let _=0;_<=m;_++){let M=0,v=0,E=0,S=0;if(_<=n){let P=_/n,A=P*Math.PI/2;v=-h-t*Math.cos(A),E=t*Math.sin(A),S=-t*Math.cos(A),M=P*u}else if(_<=n+r){let P=(_-n)/r;v=-h+P*e,E=t,S=0,M=u+P*f}else{let P=(_-n-r)/n,A=P*Math.PI/2;v=h+t*Math.sin(A),E=t*Math.cos(A),S=t*Math.sin(A),M=u+f+P*u}let x=Math.max(0,Math.min(1,M/d)),T=0;_===0?T=.5/s:_===m&&(T=-.5/s);for(let P=0;P<=s;P++){let A=P/s,b=A*Math.PI*2,C=Math.sin(b),R=Math.cos(b);p.x=-E*R,p.y=v,p.z=E*C,a.push(p.x,p.y,p.z),g.set(-E*R,S,E*C),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+T,x)}if(_>0){let P=(_-1)*y;for(let A=0;A<s;A++){let b=P+A,C=P+A+1,R=_*y+A,w=_*y+A+1;o.push(b,C,R),o.push(C,w,R)}}}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ui=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,h=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Je=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,y=[],g=n/2,p=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function _(){let v=new G,E=new G,S=0,x=(e-t)/n;for(let T=0;T<=r;T++){let P=[],A=T/r,b=A*(e-t)+t;for(let C=0;C<=s;C++){let R=C/s,w=R*l+a,L=Math.sin(w),U=Math.cos(w);E.x=b*L,E.y=-A*n+g,E.z=b*U,u.push(E.x,E.y,E.z),v.set(L,x,U).normalize(),f.push(v.x,v.y,v.z),d.push(R,1-A),P.push(m++)}y.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let A=y[P][T],b=y[P+1][T],C=y[P+1][T+1],R=y[P][T+1];(t>0||P!==0)&&(h.push(A,b,R),S+=3),(e>0||P!==r-1)&&(h.push(b,C,R),S+=3)}c.addGroup(p,S,0),p+=S}function M(v){let E=m,S=new xt,x=new G,T=0,P=v===!0?t:e,A=v===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),m++;let b=m;for(let C=0;C<=s;C++){let w=C/s*l+a,L=Math.cos(w),U=Math.sin(w);x.x=P*U,x.y=g*A,x.z=P*L,u.push(x.x,x.y,x.z),f.push(0,A,0),S.x=L*.5+.5,S.y=U*.5*A+.5,d.push(S.x,S.y),m++}for(let C=0;C<s;C++){let R=E+C,w=b+C;v===!0?h.push(w,w+1,R):h.push(w+1,w,R),T+=3}c.addGroup(p,T,v===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fa=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new G,v=new G,E=new G;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],v),d(e[S+2],E),l(M,v,E,_)}function l(_,M,v,E){let S=E+1,x=[];for(let T=0;T<=S;T++){x[T]=[];let P=_.clone().lerp(v,T/S),A=M.clone().lerp(v,T/S),b=S-T;for(let C=0;C<=b;C++)C===0&&T===S?x[T][C]=P:x[T][C]=P.clone().lerp(A,C/b)}for(let T=0;T<S;T++)for(let P=0;P<2*(S-T)-1;P++){let A=Math.floor(P/2);P%2===0?(f(x[T][A+1]),f(x[T+1][A]),f(x[T][A])):(f(x[T][A+1]),f(x[T+1][A+1]),f(x[T+1][A]))}}function c(_){let M=new G;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new G;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=g(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(v,1-E)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],E=o[_+4],S=Math.max(M,v,E),x=Math.min(M,v,E);S>.9&&x<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){let _=new G,M=new G,v=new G,E=new G,S=new xt,x=new xt,T=new xt;for(let P=0,A=0;P<r.length;P+=9,A+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),S.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),T.set(o[A+4],o[A+5]),E.copy(_).add(M).add(v).divideScalar(3);let b=g(E);y(S,A+0,_,b),y(x,A+2,M,b),y(T,A+4,v,b)}}function y(_,M,v,E){E<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var zo=new G,Ho=new G,uc=new G,Go=new Kn,Fi=class extends ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(As*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:y,b:g,c:p}=Go;if(y.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Go.getNormal(uc),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let M=(_+1)%3,v=u[_],E=u[M],S=Go[h[_]],x=Go[h[M]],T=`${v}_${E}`,P=`${E}_${v}`,A=f.get(P);A?(uc.dot(A.normal)<=r&&(d.push(S.x,S.y,S.z),d.push(x.x,x.y,x.z)),f.set(P,null)):f.has(T)||f.set(T,{index0:c[_],index1:c[M],normal:uc.clone()})}}for(let m of f.values())if(m){let{index0:y,index1:g}=m;zo.fromBufferAttribute(a,y),Ho.fromBufferAttribute(a,g),d.push(zo.x,zo.y,zo.z),d.push(Ho.x,Ho.y,Ho.z)}this.setAttribute("position",new ie(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],o=[],a=new G,l=new be;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gs=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},da=class extends Gs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var vu=new G,Mu=new G,fc=new ih,dc=new ih,pc=new ih,ks=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Mu.subVectors(s[0],s[1]).add(s[0]),c=Mu);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),fc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,y,g),dc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,y,g),pc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),dc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),pc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(fc.calc(l),dc.calc(l),pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Su(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Tp(i,t){let e=1-i;return e*e*t}function wp(i,t){return 2*(1-i)*i*t}function Ap(i,t){return i*i*t}function dr(i,t,e,n){return Tp(i,t)+wp(i,e)+Ap(i,n)}function Rp(i,t){let e=1-i;return e*e*e*t}function Cp(i,t){let e=1-i;return 3*e*e*i*t}function Pp(i,t){return 3*(1-i)*i*i*t}function Ip(i,t){return i*i*i*t}function pr(i,t,e,n,s){return Rp(i,t)+Cp(i,e)+Pp(i,n)+Ip(i,s)}var Ir=class extends wn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends wn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y),pr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lr=class extends wn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends wn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends wn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends wn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y),dr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Su(a,l.x,c.x,h.x,u.x),Su(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Mc=Object.freeze({__proto__:null,ArcCurve:da,CatmullRomCurve3:ks,CubicBezierCurve:Ir,CubicBezierCurve3:pa,EllipseCurve:Gs,LineCurve:Lr,LineCurve3:ma,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:ga,SplineCurve:Nr}),xa=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Mc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bi=class extends xa{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lr(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Dr(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ir(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Nr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Gs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yn=class extends Bi{constructor(t){super(t),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Bi().fromJSON(s))}return this}};function Lp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_f(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Fp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Or(r,o,e,a,l,c,0),o}function _f(i,t,e,n,s){let r;if(s===Zp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=bu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=bu(o/n|0,i[o],i[o+1],r);return r&&Vs(r,r.next)&&(Fr(r),r=r.next),r}function es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vs(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Or(i,t,e,n,s,r,o){if(!i)return;!o&&r&&kp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Np(i,n,s,r):Dp(i)){t.push(l.i,i.i,c.i),Fr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Op(es(i),t),Or(i,t,e,n,s,r,2)):o===2&&Up(i,t,e,n,s,r):Or(es(i),t,e,n,s,r,1);break}}}function Dp(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&hr(s,a,r,l,o,c,m.x,m.y)&&Ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Np(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),y=Math.max(a,l,c),g=Math.max(h,u,f),p=Sc(d,m,t,e,n),_=Sc(y,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=_;){if(M.x>=d&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&hr(a,h,l,u,c,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&hr(a,h,l,u,c,f,v.x,v.y)&&Ge(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&hr(a,h,l,u,c,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&hr(a,h,l,u,c,f,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Op(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vs(n,s)&&vf(n,e,e.next,s)&&Ur(n,s)&&Ur(s,n)&&(t.push(n.i,e.i,s.i),Fr(e),Fr(e.next),e=i=s),e=e.next}while(e!==i);return es(e)}function Up(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xp(o,a)){let l=Mf(o,a);o=es(o,o.next),l=es(l,l.next),Or(o,t,e,n,s,r,0),Or(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Fp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=_f(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Wp(c))}s.sort(Bp);for(let r=0;r<s.length;r++)e=zp(s[r],e);return e}function Bp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function zp(i,t){let e=Hp(i,t);if(!e)return t;let n=Mf(e,i);return es(n,n.next),es(e,e.next)}function Hp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Vs(i,e))return e;do{if(Vs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&yf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ur(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Gp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Gp(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function kp(i,t,e,n){let s=i;do s.z===0&&(s.z=Sc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vp(s)}function Vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Sc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function hr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&yf(i,t,e,n,s,r,o,a)}function Xp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qp(i,t)&&(Ur(i,t)&&Ur(t,i)&&Yp(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Vs(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vs(i,t){return i.x===t.x&&i.y===t.y}function vf(i,t,e,n){let s=Vo(Ge(i,t,e)),r=Vo(Ge(i,t,n)),o=Vo(Ge(e,n,i)),a=Vo(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&ko(i,e,t)||r===0&&ko(i,n,t)||o===0&&ko(e,i,n)||a===0&&ko(e,t,n))}function ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Vo(i){return i>0?1:i<0?-1:0}function qp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Yp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mf(i,t){let e=bc(i.i,i.x,i.y),n=bc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bu(i,t,e,n){let s=bc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ec=class{static triangulate(t,e,n=2){return Lp(t,e,n)}},jn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Eu(t),Tu(n,t);let o=t.length;e.forEach(Eu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Tu(n,e[l]);let a=Ec.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Eu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Tu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var gi=class i extends ve{constructor(t=new yn([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:$p,M,v=!1,E,S,x,T;if(p){M=p.getSpacedPoints(h),v=!0,f=!1;let rt=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,rt),S=new G,x=new G,T=new G}f||(g=0,d=0,m=0,y=0);let P=a.extractPoints(c),A=P.shape,b=P.holes;if(!jn.isClockWise(A)){A=A.reverse();for(let rt=0,wt=b.length;rt<wt;rt++){let Mt=b[rt];jn.isClockWise(Mt)&&(b[rt]=Mt.reverse())}}function R(rt){let Mt=10000000000000001e-36,ht=rt[0];for(let dt=1;dt<=rt.length;dt++){let Ft=dt%rt.length,Ct=rt[Ft],Vt=Ct.x-ht.x,zt=Ct.y-ht.y,Xt=Vt*Vt+zt*zt,V=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(ht.x),Math.abs(ht.y)),ge=Mt*V*V;if(Xt<=ge){rt.splice(Ft,1),dt--;continue}ht=Ct}}R(A),b.forEach(R);let w=b.length,L=A;for(let rt=0;rt<w;rt++){let wt=b[rt];A=A.concat(wt)}function U(rt,wt,Mt){return wt||ee("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(wt,Mt)}let B=A.length;function X(rt,wt,Mt){let ht,dt,Ft,Ct=rt.x-wt.x,Vt=rt.y-wt.y,zt=Mt.x-rt.x,Xt=Mt.y-rt.y,V=Ct*Ct+Vt*Vt,ge=Ct*Xt-Vt*zt;if(Math.abs(ge)>Number.EPSILON){let ne=Math.sqrt(V),$t=Math.sqrt(zt*zt+Xt*Xt),Et=wt.x-Vt/ne,Te=wt.y+Ct/ne,qt=Mt.x-Xt/$t,Kt=Mt.y+zt/$t,F=((qt-Et)*Xt-(Kt-Te)*zt)/(Ct*Xt-Vt*zt);ht=Et+Ct*F-rt.x,dt=Te+Vt*F-rt.y;let I=ht*ht+dt*dt;if(I<=2)return new xt(ht,dt);Ft=Math.sqrt(I/2)}else{let ne=!1;Ct>Number.EPSILON?zt>Number.EPSILON&&(ne=!0):Ct<-Number.EPSILON?zt<-Number.EPSILON&&(ne=!0):Math.sign(Vt)===Math.sign(Xt)&&(ne=!0),ne?(ht=-Vt,dt=Ct,Ft=Math.sqrt(V)):(ht=Ct,dt=Vt,Ft=Math.sqrt(V/2))}return new xt(ht/Ft,dt/Ft)}let k=[];for(let rt=0,wt=L.length,Mt=wt-1,ht=rt+1;rt<wt;rt++,Mt++,ht++)Mt===wt&&(Mt=0),ht===wt&&(ht=0),k[rt]=X(L[rt],L[Mt],L[ht]);let z=[],O,Z=k.concat();for(let rt=0,wt=w;rt<wt;rt++){let Mt=b[rt];O=[];for(let ht=0,dt=Mt.length,Ft=dt-1,Ct=ht+1;ht<dt;ht++,Ft++,Ct++)Ft===dt&&(Ft=0),Ct===dt&&(Ct=0),O[ht]=X(Mt[ht],Mt[Ft],Mt[Ct]);z.push(O),Z=Z.concat(O)}let ct;if(g===0)ct=jn.triangulateShape(L,b);else{let rt=[],wt=[];for(let Mt=0;Mt<g;Mt++){let ht=Mt/g,dt=d*Math.cos(ht*Math.PI/2),Ft=m*Math.sin(ht*Math.PI/2)+y;for(let Ct=0,Vt=L.length;Ct<Vt;Ct++){let zt=U(L[Ct],k[Ct],Ft);St(zt.x,zt.y,-dt),ht===0&&rt.push(zt)}for(let Ct=0,Vt=w;Ct<Vt;Ct++){let zt=b[Ct];O=z[Ct];let Xt=[];for(let V=0,ge=zt.length;V<ge;V++){let ne=U(zt[V],O[V],Ft);St(ne.x,ne.y,-dt),ht===0&&Xt.push(ne)}ht===0&&wt.push(Xt)}}ct=jn.triangulateShape(rt,wt)}let Y=ct.length,et=m+y;for(let rt=0;rt<B;rt++){let wt=f?U(A[rt],Z[rt],et):A[rt];v?(x.copy(E.normals[0]).multiplyScalar(wt.x),S.copy(E.binormals[0]).multiplyScalar(wt.y),T.copy(M[0]).add(x).add(S),St(T.x,T.y,T.z)):St(wt.x,wt.y,0)}for(let rt=1;rt<=h;rt++)for(let wt=0;wt<B;wt++){let Mt=f?U(A[wt],Z[wt],et):A[wt];v?(x.copy(E.normals[rt]).multiplyScalar(Mt.x),S.copy(E.binormals[rt]).multiplyScalar(Mt.y),T.copy(M[rt]).add(x).add(S),St(T.x,T.y,T.z)):St(Mt.x,Mt.y,u/h*rt)}for(let rt=g-1;rt>=0;rt--){let wt=rt/g,Mt=d*Math.cos(wt*Math.PI/2),ht=m*Math.sin(wt*Math.PI/2)+y;for(let dt=0,Ft=L.length;dt<Ft;dt++){let Ct=U(L[dt],k[dt],ht);St(Ct.x,Ct.y,u+Mt)}for(let dt=0,Ft=b.length;dt<Ft;dt++){let Ct=b[dt];O=z[dt];for(let Vt=0,zt=Ct.length;Vt<zt;Vt++){let Xt=U(Ct[Vt],O[Vt],ht);v?St(Xt.x,Xt.y+M[h-1].y,M[h-1].x+Mt):St(Xt.x,Xt.y,u+Mt)}}}ot(),ft();function ot(){let rt=s.length/3;if(f){let wt=0,Mt=B*wt;for(let ht=0;ht<Y;ht++){let dt=ct[ht];Ot(dt[2]+Mt,dt[1]+Mt,dt[0]+Mt)}wt=h+g*2,Mt=B*wt;for(let ht=0;ht<Y;ht++){let dt=ct[ht];Ot(dt[0]+Mt,dt[1]+Mt,dt[2]+Mt)}}else{for(let wt=0;wt<Y;wt++){let Mt=ct[wt];Ot(Mt[2],Mt[1],Mt[0])}for(let wt=0;wt<Y;wt++){let Mt=ct[wt];Ot(Mt[0]+B*h,Mt[1]+B*h,Mt[2]+B*h)}}n.addGroup(rt,s.length/3-rt,0)}function ft(){let rt=s.length/3,wt=0;st(L,wt),wt+=L.length;for(let Mt=0,ht=b.length;Mt<ht;Mt++){let dt=b[Mt];st(dt,wt),wt+=dt.length}n.addGroup(rt,s.length/3-rt,1)}function st(rt,wt){let Mt=rt.length;for(;--Mt>=0;){let ht=Mt,dt=Mt-1;dt<0&&(dt=rt.length-1);for(let Ft=0,Ct=h+g*2;Ft<Ct;Ft++){let Vt=B*Ft,zt=B*(Ft+1),Xt=wt+ht+Vt,V=wt+dt+Vt,ge=wt+dt+zt,ne=wt+ht+zt;At(Xt,V,ge,ne)}}}function St(rt,wt,Mt){l.push(rt),l.push(wt),l.push(Mt)}function Ot(rt,wt,Mt){Tt(rt),Tt(wt),Tt(Mt);let ht=s.length/3,dt=_.generateTopUV(n,s,ht-3,ht-2,ht-1);Bt(dt[0]),Bt(dt[1]),Bt(dt[2])}function At(rt,wt,Mt,ht){Tt(rt),Tt(wt),Tt(ht),Tt(wt),Tt(Mt),Tt(ht);let dt=s.length/3,Ft=_.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);Bt(Ft[0]),Bt(Ft[1]),Bt(Ft[3]),Bt(Ft[1]),Bt(Ft[2]),Bt(Ft[3])}function Tt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function Bt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Mc[s.type]().fromJSON(s)),new i(n,t.options)}},$p={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-u),new xt(f,1-m),new xt(y,1-p)]:[new xt(a,1-l),new xt(h,1-u),new xt(d,1-m),new xt(g,1-p)]}};function Jp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Br=class i extends fa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var me=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let _=p*f-o;for(let M=0;M<c;M++){let v=M*u-r;m.push(v,-_,0),y.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let M=_+c*p,v=_+c*(p+1),E=_+1+c*(p+1),S=_+1+c*p;d.push(M,v,S),d.push(v,E,S)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(y,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var zi=class i extends ve{constructor(t=new yn([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;jn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];jn.isClockWise(_)===!0&&(m[g]=_.reverse())}let y=jn.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];d=d.concat(_)}for(let g=0,p=d.length;g<p;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=y.length;g<p;g++){let _=y[g],M=_[0]+u,v=_[1]+u,E=_[2]+u;n.push(M,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Kp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Kp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var qn=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,f=new G,d=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let _=[],M=p/n,v=o+M*a,E=t*Math.cos(v),S=Math.sqrt(t*t-E*E),x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let P=T/e,A=s+P*r;u.x=-S*Math.cos(A),u.y=E,u.z=S*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(P+x,1-M),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let M=h[p][_+1],v=h[p][_],E=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&d.push(M,v,S),(p!==n-1||l<Math.PI)&&d.push(v,E,S)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(y,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wu(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Sf={clone:os,merge:fn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_a=class extends ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zr=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Oa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ya=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},va=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ma=class extends Hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=t,a=2*e-n;break;case yc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:o=t,l=2*n-e;break;case yc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,p=-f*g+2*f*y-f*m,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,M=(-1-d)*g+(1.5+d)*y+.5*m,v=d*g-d*y;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+_*o[c+E]+M*o[l+E]+v*o[u+E];return r}},Sa=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ba=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ea=class extends Hi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],p=d*f+m*2,_=u[p],M=u[p+1],v=t*f+m*2,E=h[v],S=h[v+1],x=n0(n,e,_,E,s);r[m]=bf(x,y,M,S,g)}return r}};function bf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function e0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function n0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=bf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=e0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Wo(t.settings)&&(n.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case ia:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break;case gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Wo(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Wo(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Xd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[f+m]||y!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=ia;var Gi=class extends An{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=mr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="color";var wa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="number";var Aa=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},Hr=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends An{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=mr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="vector";var Ca=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new Ca,Pa=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},kr=class extends Gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mc=new be,Cu=new G,Pu=new G,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Is||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xo=new G,qo=new Ze,Jn=new G,Vr=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xo,qo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Xo,qo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new G,Iu=new xt,Lu=new xt,Ve=class extends Vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Lu),e.subVectors(Lu,Iu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(As*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wr=class extends Vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tc=class extends Ia{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Tc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ts=-90,ws=1,Ws=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Ts,ws,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Ts,ws,t,e);r.layers=this.layers,this.add(r);let o=new Ve(Ts,ws,t,e);o.layers=this.layers,this.add(o);let a=new Ve(Ts,ws,t,e);a.layers=this.layers,this.add(a);let l=new Ve(Ts,ws,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Ts,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},La=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rh="\\[\\]\\.:\\/",i0=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",s0="[^"+rh.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",oh),o0=/(WCOD+)?/.source.replace("WCOD",s0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),c0=new RegExp("^"+r0+o0+a0+l0+"$"),h0=["material","materials","bones","map"],wc=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=wc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Oy=new Float32Array(1);var fh=class fh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};fh.prototype.isMatrix2=!0;var Ac=fh;function ah(i,t,e,n){let s=u0(n);switch(e){case Xc:return i*t;case Yc:return i*t/s.components*s.byteLength;case ka:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case Va:return i*t*2/s.components*s.byteLength;case qc:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case Wa:return i*t*4/s.components*s.byteLength;case $r:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case Za:return Math.max(i,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Ja:case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case jr:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _l:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case to:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(i){switch(i){case Mn:case Gc:return{byteLength:1,components:1};case Ys:case kc:case Rn:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case Yn:case za:case Zn:return{byteLength:4,components:1};case Vc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Na}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Na);function qf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function f0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],y=u[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,im=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cm=`PhysicalMaterial material;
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
#endif`,hm=`uniform sampler2D dfgLUT;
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
}`,um=`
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform float backgroundBlurriness;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:_0,aomap_fragment:y0,aomap_pars_fragment:v0,batching_pars_vertex:M0,batching_vertex:S0,begin_vertex:b0,beginnormal_vertex:E0,bsdfs:T0,iridescence_fragment:w0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:I0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:N0,color_vertex:O0,common:U0,defaultnormal_vertex:F0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:k0,colorspace_pars_fragment:V0,envmap_fragment:W0,envmap_common_pars_fragment:X0,envmap_pars_fragment:q0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:sm,envmap_vertex:Z0,fog_vertex:$0,fog_pars_vertex:J0,fog_fragment:K0,fog_pars_fragment:Q0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:tm,lights_lambert_fragment:em,lights_lambert_pars_fragment:nm,lights_pars_begin:im,lights_toon_fragment:rm,lights_toon_pars_fragment:om,lights_phong_fragment:am,lights_phong_pars_fragment:lm,lights_physical_fragment:cm,lights_physical_pars_fragment:hm,lights_fragment_begin:um,lights_fragment_maps:fm,lights_fragment_end:dm,lightprobes_pars_fragment:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:_m,map_fragment:ym,map_pars_fragment:vm,map_particle_fragment:Mm,map_particle_pars_fragment:Sm,metalnessmap_fragment:bm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Tm,morphcolor_vertex:wm,morphnormal_vertex:Am,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Pm,normal_fragment_maps:Im,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Nm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Um,clearcoat_normal_fragment_maps:Fm,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:zm,opaque_fragment:Hm,packing:Gm,premultiplied_alpha_fragment:km,project_vertex:Vm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:$m,shadowmap_vertex:Jm,shadowmask_pars_fragment:Km,skinbase_vertex:Qm,skinning_pars_vertex:jm,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:_g,depth_frag:yg,distance_vert:vg,distance_frag:Mg,equirect_vert:Sg,equirect_frag:bg,linedashed_vert:Eg,linedashed_frag:Tg,meshbasic_vert:wg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Pg,meshmatcap_frag:Ig,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ng,meshphong_frag:Og,meshphysical_vert:Ug,meshphysical_frag:Fg,meshtoon_vert:Bg,meshtoon_frag:zg,points_vert:Hg,points_frag:Gg,shadow_vert:kg,shadow_frag:Vg,sprite_vert:Wg,sprite_frag:Xg},Nt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},si={basic:{uniforms:fn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:fn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:fn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:fn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:fn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:fn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:fn([Nt.points,Nt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:fn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:fn([Nt.common,Nt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:fn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:fn([Nt.sprite,Nt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:fn([Nt.common,Nt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:fn([Nt.lights,Nt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};si.physical={uniforms:fn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var bl={r:0,b:0,g:0},qg=new be,Yf=new re;Yf.set(-1,0,0,0,1,0,0,0,1);function Yg(i,t,e,n,s,r){let o=new Qt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=t.get(M,v)}return M}function m(_){let M=!1,v=d(_);v===null?g(o,a):v&&v.isColor&&(g(v,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,M){let v=d(M);v&&v.isCubeTexture?(c===void 0&&(c=new Jt(new Pe(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:os(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yf),c.material.toneMapped=ye.getTransfer(v.colorSpace)!==we,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Jt(new me(2,2),new ni({name:"BackgroundMaterial",uniforms:os(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ye.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,M){_.getRGB(bl,sh(i)),e.buffers.color.setClear(bl.r,bl.g,bl.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:m,addToRenderList:y,dispose:p}}function Zg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,C,R,w,L){let U=!1,B=u(b,w,R,C);r!==B&&(r=B,c(r.object)),U=d(b,w,R,L),U&&m(b,w,R,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(b,C,R,w),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,C,R,w){let L=w.wireframe===!0,U=n[C.id];U===void 0&&(U={},n[C.id]=U);let B=b.isInstancedMesh===!0?b.id:0,X=U[B];X===void 0&&(X={},U[B]=X);let k=X[R.id];k===void 0&&(k={},X[R.id]=k);let z=k[L];return z===void 0&&(z=f(l()),k[L]=z),z}function f(b){let C=[],R=[],w=[];for(let L=0;L<e;L++)C[L]=0,R[L]=0,w[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:w,object:b,attributes:{},index:null}}function d(b,C,R,w){let L=r.attributes,U=C.attributes,B=0,X=R.getAttributes();for(let k in X)if(X[k].location>=0){let O=L[k],Z=U[k];if(Z===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),O===void 0||O.attribute!==Z||Z&&O.data!==Z.data)return!0;B++}return r.attributesNum!==B||r.index!==w}function m(b,C,R,w){let L={},U=C.attributes,B=0,X=R.getAttributes();for(let k in X)if(X[k].location>=0){let O=U[k];O===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(O=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(O=b.instanceColor));let Z={};Z.attribute=O,O&&O.data&&(Z.data=O.data),L[k]=Z,B++}r.attributes=L,r.attributesNum=B,r.index=w}function y(){let b=r.newAttributes;for(let C=0,R=b.length;C<R;C++)b[C]=0}function g(b){p(b,0)}function p(b,C){let R=r.newAttributes,w=r.enabledAttributes,L=r.attributeDivisors;R[b]=1,w[b]===0&&(i.enableVertexAttribArray(b),w[b]=1),L[b]!==C&&(i.vertexAttribDivisor(b,C),L[b]=C)}function _(){let b=r.newAttributes,C=r.enabledAttributes;for(let R=0,w=C.length;R<w;R++)C[R]!==b[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function M(b,C,R,w,L,U,B){B===!0?i.vertexAttribIPointer(b,C,R,L,U):i.vertexAttribPointer(b,C,R,w,L,U)}function v(b,C,R,w){y();let L=w.attributes,U=R.getAttributes(),B=C.defaultAttributeValues;for(let X in U){let k=U[X];if(k.location>=0){let z=L[X];if(z===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),z!==void 0){let O=z.normalized,Z=z.itemSize,ct=t.get(z);if(ct===void 0)continue;let Y=ct.buffer,et=ct.type,ot=ct.bytesPerElement,ft=et===i.INT||et===i.UNSIGNED_INT||z.gpuType===za;if(z.isInterleavedBufferAttribute){let st=z.data,St=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Ot=z.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let At=0;At<k.locationSize;At++)p(k.location+At,st.meshPerAttribute);b.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let At=0;At<k.locationSize;At++)g(k.location+At);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let At=0;At<k.locationSize;At++)M(k.location+At,Z/k.locationSize,et,O,St*ot,(Ot+Z/k.locationSize*At)*ot,ft)}else{if(z.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)p(k.location+st,z.meshPerAttribute);b.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let st=0;st<k.locationSize;st++)g(k.location+st);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let st=0;st<k.locationSize;st++)M(k.location+st,Z/k.locationSize,et,O,Z*ot,Z/k.locationSize*st*ot,ft)}}else if(B!==void 0){let O=B[X];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(k.location,O);break;case 3:i.vertexAttrib3fv(k.location,O);break;case 4:i.vertexAttrib4fv(k.location,O);break;default:i.vertexAttrib1fv(k.location,O)}}}}_()}function E(){P();for(let b in n){let C=n[b];for(let R in C){let w=C[R];for(let L in w){let U=w[L];for(let B in U)h(U[B].object),delete U[B];delete w[L]}}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let R in C){let w=C[R];for(let L in w){let U=w[L];for(let B in U)h(U[B].object),delete U[B];delete w[L]}}delete n[b.id]}function x(b){for(let C in n){let R=n[C];for(let w in R){let L=R[w];if(L[b.id]===void 0)continue;let U=L[b.id];for(let B in U)h(U[B].object),delete U[B];delete L[b.id]}}}function T(b){for(let C in n){let R=n[C],w=b.isInstancedMesh===!0?b.id:0,L=R[w];if(L!==void 0){for(let U in L){let B=L[U];for(let X in B)h(B[X].object),delete B[X];delete L[U]}delete R[w],Object.keys(R).length===0&&delete n[C]}}}function P(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function $g(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==$n&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==Zn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:S}}function Kg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Tn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,M=_*4,v=p.clippingState||null;l.value=v,v=h(m,f,M,d);for(let E=0;E!==M;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=d;M!==y;++M,v+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var io=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:ns});r.uniforms.tEquirect.value=e;let o=new Jt(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=gn),new Ws(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Tf=256,Qg=3,jg=20,Zf=256,$f=16,tx=3,ex=new G,nx=new Qt,Tl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new Jt(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ex}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(nx));let g=new Ws(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tf,th(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===qs?this._setSize(t.image.length===0?Tf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wf(t,!1,!1),n=Math.log2(t)-Qg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ss||t.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=sx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$f);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-tx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Zf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function wf(i,t,e){return new io(i,{minFilter:xi,generateMipmaps:t,type:Rn,colorSpace:gr,depthBuffer:e})}function so(i,t,e){return new ni({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:We,blending:ns,depthTest:!1,depthWrite:!1})}function ix(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zf}u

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
	`)}function sx(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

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
	`)}function rx(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jg}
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
	`)}function Af(){return so("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rf(){return so("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ox(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ua||d===Fa)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new io(m.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Ua||d===Fa,y=d===ss||d===qs;if(m||y){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Tl(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return m&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Tl(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Ua?f.mapping=ss:d===Fa&&(f.mapping=qs),f}function l(f){let d=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ax(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ur("WebGLRenderer: "+n+" extension not supported."),s}}}function lx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function u(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=y!==null?y.array.length:g.array.length/3-1,M=g.count>=65535?br:Sr,v=new M(Math.ceil(_/3)*6,1),E=v.array;if(y!==null){let x=y.array;p=y.version;for(let T=0,P=0;T<_;T+=3){let A=x[T+0],b=x[T+1],C=x[T+2];E[P++]=A,E[P++]=b,E[P++]=b,E[P++]=C,E[P++]=C,E[P++]=A}}else{p=g.version;for(let x=0,T=0;x<_;x+=3){let P=x+0,A=x+1,b=x+2;E[T++]=P,E[T++]=A,E[T++]=A,E[T++]=b,E[T++]=b,E[T++]=P}}v.version=p;let S=r.get(m);S&&t.remove(S),r.set(m,v)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function cx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),y===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*E*4*u),x=new vr(S,v,E,u);x.type=Zn,x.needsUpdate=!0;let T=M*4;for(let A=0;A<u;A++){let b=g[A],C=p[A],R=_[A],w=v*E*4*A;for(let L=0;L<b.count;L++){let U=L*T;d===!0&&(s.fromBufferAttribute(b,L),S[w+U+0]=s.x,S[w+U+1]=s.y,S[w+U+2]=s.z,S[w+U+3]=0),m===!0&&(s.fromBufferAttribute(C,L),S[w+U+4]=s.x,S[w+U+5]=s.y,S[w+U+6]=s.z,S[w+U+7]=0),y===!0&&(s.fromBufferAttribute(R,L),S[w+U+8]=s.x,S[w+U+9]=s.y,S[w+U+10]=s.z,S[w+U+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new xt(v,E)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function fx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var dx={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function px(i,t,e,n,s,r){let o=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ve;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let u=new _a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Jt(h,u),d=new Wr(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,_=null,M=[],v=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),l!==null&&l.setSize(E,S);for(let x=0;x<M.length;x++){let T=M[x];T.setSize&&T.setSize(E,S)}},this.setEffects=function(E){M=E,v=M.length>0&&M[0].isRenderPass===!0;let S=o.width,x=o.height;M.length>0&&a===null&&(a=new _n(S,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(S,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(P=>P.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new mi(S,x),r===!0&&(c.format=_i,c.type=rs)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let P=0;P<M.length;P++){let A=M[P];A.setSize&&A.setSize(S,x),T&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,S){if(g||E.toneMapping===Un&&M.length===0)return!1;if(_=S,S!==null){let x=S.width,T=S.height;(o.width!==x||o.height!==T)&&this.setSize(x,T)}return v===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=Un,!0},this.hasRenderPass=function(){return v},this.end=function(E,S){E.toneMapping=p,g=!0;let x=o,T=a;for(let P=0;P<M.length;P++){let A=M[P];A.enabled!==!1&&(A.render(E,T,x,S),A.needsSwap!==!1&&(x=T,T=T===a?l:a))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,u.defines={},ye.getTransfer(m)===we&&(u.defines.SRGB_TRANSFER="");let P=dx[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(_),E.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Jf=new xn,Kf=new mi(1,1),Qf=new Cr(1),jf=new vr,td=new oa,ed=new Ar,Cf=[],Pf=[],If=new Float32Array(16),Lf=new Float32Array(9),Df=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cf[s];if(r===void 0&&(r=new Float32Array(s),Cf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=Pf[t];e===void 0&&(e=new Int32Array(t),Pf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;Df.set(n),i.uniformMatrix2fv(this.addr,!1,Df),Qe(e,n)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;Lf.set(n),i.uniformMatrix3fv(this.addr,!1,Lf),Qe(e,n)}}function Mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;If.set(n),i.uniformMatrix4fv(this.addr,!1,If),Qe(e,n)}}function Sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Rl(i){return i.version===0&&(i.compareFunction=Jc,i.needsUpdate=!0),i}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rl(Kf):r=Jf,e.setTexture2D(t||r,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||td,s)}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rl(Qf):r=ed,e.setTextureCube(t||r,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jf,s)}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return _x;case 35674:return yx;case 35675:return vx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return bx;case 35668:case 35672:return Ex;case 35669:case 35673:return Tx;case 5125:return wx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Ox(i,t){i.uniform1fv(this.addr,t)}function Ux(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function Fx(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function Bx(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function zx(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hx(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gx(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kx(i,t){i.uniform1iv(this.addr,t)}function Vx(i,t){i.uniform2iv(this.addr,t)}function Wx(i,t){i.uniform3iv(this.addr,t)}function Xx(i,t){i.uniform4iv(this.addr,t)}function qx(i,t){i.uniform1uiv(this.addr,t)}function Yx(i,t){i.uniform2uiv(this.addr,t)}function Zx(i,t){i.uniform3uiv(this.addr,t)}function $x(i,t){i.uniform4uiv(this.addr,t)}function Jx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rl(Kf):o=Jf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Kx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||td,r[o])}function Qx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rl(Qf):o=ed;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function jx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jf,r[o])}function t_(i){switch(i){case 5126:return Ox;case 35664:return Ux;case 35665:return Fx;case 35666:return Bx;case 35674:return zx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return kx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return jx}}var mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nx(e.type)}},gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t_(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Nf(i,t){i.seq.push(t),i.map[t.id]=t}function e_(i,t,e){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),o=dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nf(e,c===void 0?new mh(a,i,t):new gh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new xh(a),Nf(e,u)),e=u}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);e_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var n_=37297,i_=0;function s_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Uf=new re;function r_(i){ye._getMatrix(Uf,ye.workingColorSpace,i);let t=`mat3( ${Uf.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case xr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ff(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+s_(i.getShaderSource(t),a)}else return r}function o_(i,t){let e=r_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a_={[Dc]:"Linear",[Nc]:"Reinhard",[Oc]:"Cineon",[Uc]:"ACESFilmic",[Bc]:"AgX",[zc]:"Neutral",[Fc]:"Custom"};function l_(i,t){let e=a_[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var El=new G;function c_(){ye.getLuminanceCoefficients(El);let i=El.x.toFixed(4),t=El.y.toFixed(4),e=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function u_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function no(i){return i!==""}function Bf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(d_,p_)}function p_(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _h(e)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(m_,g_)}function g_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var x_={[qr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function __(i){return x_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y_={[qs]:"ENVMAP_MODE_REFRACTION"};function v_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":y_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M_={[Oa]:"ENVMAP_BLENDING_MULTIPLY",[tf]:"ENVMAP_BLENDING_MIX",[ef]:"ENVMAP_BLENDING_ADD"};function S_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M_[i.combine]||"ENVMAP_BLENDING_NONE"}function b_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=__(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v_(e),u=S_(e),f=h_(e),d=u_(r),m=s.createProgram(),y,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(no).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(no).join(`
`),g.length>0&&(g+=`
`)):(y=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),g=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?fe.tonemapping_pars_fragment:"",e.toneMapping!==Un?l_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,o_("linearToOutputTexel",e.outputColorSpace),c_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),o=_h(o),o=Bf(o,e),o=zf(o,e),a=_h(a),a=Bf(a,e),a=zf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+y+o,M=p+g+a,v=Of(s,s.VERTEX_SHADER,_),E=Of(s,s.FRAGMENT_SHADER,M);s.attachShader(m,v),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(A){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(v)||"",R=s.getShaderInfoLog(E)||"",w=b.trim(),L=C.trim(),U=R.trim(),B=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,E);else{let k=Ff(s,v,"vertex"),z=Ff(s,E,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+w+`
`+k+`
`+z)}else w!==""?jt("WebGLProgram: Program Info Log:",w):(L===""||U==="")&&(X=!1);X&&(A.diagnostics={runnable:B,programLog:w,vertexShader:{log:L,prefix:y},fragmentShader:{log:U,prefix:g}})}s.deleteShader(v),s.deleteShader(E),x=new Zs(s,m),T=f_(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,n_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=E,this}var E_=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=E_++,this.code=t,this.usedTimes=0}};function T_(i){return i===Xi||i===jr||i===to}function w_(i,t,e,n,s,r){let o=new Mr,a=new yh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,P,A,b,C){let R=A.fog,w=b.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||L,U),X=f[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let z=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,O=z!==void 0?z.length:0,Z=0;w.morphAttributes.position!==void 0&&(Z=1),w.morphAttributes.normal!==void 0&&(Z=2),w.morphAttributes.color!==void 0&&(Z=3);let ct,Y,et,ot;if(X){let Dt=si[X];ct=Dt.vertexShader,Y=Dt.fragmentShader}else{ct=x.vertexShader,Y=x.fragmentShader;let Dt=a.getVertexShaderStage(x),Re=a.getFragmentShaderStage(x);a.update(x,Dt,Re),et=Dt.id,ot=Re.id}let ft=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),St=b.isInstancedMesh===!0,Ot=b.isBatchedMesh===!0,At=!!x.map,Tt=!!x.matcap,Bt=!!B,rt=Bt&&B.isPMREMTexture===!0,wt=!!x.aoMap,Mt=!!x.lightMap,ht=!!x.bumpMap&&x.wireframe===!1,dt=!!x.normalMap,Ft=!!x.displacementMap,Ct=!!x.emissiveMap,Vt=!!x.metalnessMap,zt=!!x.roughnessMap,Xt=x.anisotropy>0,V=x.clearcoat>0,ge=x.diffuseRoughness>0,ne=x.dispersion>0,$t=x.retroreflectivity>0,Et=x.iridescence>0,Te=x.sheen>0,qt=x.transmission>0,Kt=Xt&&!!x.anisotropyMap,F=V&&!!x.clearcoatMap,I=V&&!!x.clearcoatNormalMap,Q=V&&!!x.clearcoatRoughnessMap,vt=ge&&!!x.diffuseRoughnessMap,lt=Et&&!!x.iridescenceMap,Rt=Et&&!!x.iridescenceThicknessMap,$=Te&&!!x.sheenColorMap,q=Te&&!!x.sheenRoughnessMap,J=!!x.specularMap,at=!!x.specularColorMap,H=!!x.specularIntensityMap,K=qt&&!!x.transmissionMap,tt=qt&&!!x.thicknessMap,ut=!!x.gradientMap,pt=!!x.alphaMap,gt=x.alphaTest>0,Lt=!!x.alphaHash,te=!!x.extensions,mt=Un;x.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Wt=rt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,se={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:ct,fragmentShader:Y,defines:x.defines,customVertexShaderID:et,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Ot,batchingColor:Ot&&b._colorsTexture!==null,instancing:St,instancingColor:St&&b.instanceColor!==null,instancingMorph:St&&b.morphTexture!==null,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:At,matcap:Tt,envMap:Bt,envMapMode:Bt&&B.mapping,envMapPMREM:rt,envMapMaxLod:rt?Wt.length-1:null,envMapSize:rt?Wt[0].width:null,aoMap:wt,lightMap:Mt,bumpMap:ht,normalMap:dt,displacementMap:Ft,emissiveMap:Ct,normalMapObjectSpace:dt&&x.normalMapType===rf,normalMapTangentSpace:dt&&x.normalMapType===Ml,packedNormalMap:dt&&x.normalMapType===Ml&&T_(x.normalMap.format),metalnessMap:Vt,roughnessMap:zt,anisotropy:Xt,anisotropyMap:Kt,clearcoat:V,clearcoatMap:F,clearcoatNormalMap:I,clearcoatRoughnessMap:Q,diffuseRoughness:ge,diffuseRoughnessMap:vt,dispersion:ne,retroreflection:$t,iridescence:Et,iridescenceMap:lt,iridescenceThicknessMap:Rt,sheen:Te,sheenColorMap:$,sheenRoughnessMap:q,specularMap:J,specularColorMap:at,specularIntensityMap:H,transmission:qt,transmissionMap:K,thicknessMap:tt,gradientMap:ut,opaque:x.transparent===!1&&x.blending===Wi&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:gt,alphaHash:Lt,combine:x.combine,mapUv:At&&d(x.map.channel),aoMapUv:wt&&d(x.aoMap.channel),lightMapUv:Mt&&d(x.lightMap.channel),bumpMapUv:ht&&d(x.bumpMap.channel),normalMapUv:dt&&d(x.normalMap.channel),displacementMapUv:Ft&&d(x.displacementMap.channel),emissiveMapUv:Ct&&d(x.emissiveMap.channel),metalnessMapUv:Vt&&d(x.metalnessMap.channel),roughnessMapUv:zt&&d(x.roughnessMap.channel),anisotropyMapUv:Kt&&d(x.anisotropyMap.channel),clearcoatMapUv:F&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:$&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:at&&d(x.specularColorMap.channel),specularIntensityMapUv:H&&d(x.specularIntensityMap.channel),transmissionMapUv:K&&d(x.transmissionMap.channel),thicknessMapUv:tt&&d(x.thicknessMap.channel),alphaMapUv:pt&&d(x.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(dt||Xt),vertexNormals:!!w.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!w.attributes.uv&&(At||pt),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||w.attributes.normal===void 0&&dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:Z,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:C.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:At&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:Ct&&x.emissiveMap.isVideoTexture===!0&&ye.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ye,flipSided:x.side===We,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function y(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(T,x),p(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let T=f[x.type],P;if(T){let A=si[T];P=Sf.clone(A.uniforms)}else P=x.uniforms;return P}function M(x,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new b_(i,T,x,s),c.push(P),h.set(T,P)),P}function v(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:S}}function A_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function R_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,y,g,p){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:p},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=o(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=g,_.group=p),t++,_}function l(f,d,m,y,g,p,_){_.reversedDepth===!0&&(g=-g);let M=a(f,d,m,y,g,p);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(f,d,m,y,g,p){let _=a(f,d,m,y,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||R_),n.length>1&&n.sort(d||kf),s.length>1&&s.sort(d||kf)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function C_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vf,i.set(n,[o])):s>=r.length?(o=new Vf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function P_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Qt};break;case"SpotLight":e={position:new G,direction:new G,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function I_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var L_=0;function D_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N_(i){let t=new P_,e=I_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new be,o=new be;function a(c){let h=0,u=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,_=0,M=0,v=0,E=0,S=0,x=0,T=0,P=0,A=0;c.sort(D_);for(let C=0,R=c.length;C<R;C++){let w=c[C],L=w.color,U=w.intensity,B=w.distance,X=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Xi?X=w.shadow.map.texture:X=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=L.r*U,u+=L.g*U,f+=L.b*U;else if(w.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(w.sh.coefficients[k],U);A++}else if(w.isSunLight){let k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let z=w.shadow,O=e.get(w);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=O,n.sunShadowMap[m]=X;let Z=z.getViewportCount();for(let ct=0;ct<Z;ct++)n.sunShadowMatrix[y+ct]=z.getMatrix(ct),n.sunShadowCascade[y+ct]=z._cascadeData[ct];y+=Z,m++}n.sun[d]=k,d++}else if(w.isDirectionalLight){let k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let z=w.shadow,O=e.get(w);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.directionalShadow[g]=O,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=w.shadow.matrix,E++}n.directional[g]=k,g++}else if(w.isSpotLight){let k=t.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(L).multiplyScalar(U),k.distance=B,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,n.spot[_]=k;let z=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,z.updateMatrices(w),w.castShadow&&P++),n.spotLightMatrix[_]=z.matrix,w.castShadow){let O=e.get(w);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=X,x++}_++}else if(w.isRectAreaLight){let k=t.get(w);k.color.copy(L).multiplyScalar(U),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),n.rectArea[M]=k,M++}else if(w.isPointLight){let k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let z=w.shadow,O=e.get(w);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=w.shadow.matrix,S++}n.point[p]=k,p++}else if(w.isHemisphereLight){let k=t.get(w);k.skyColor.copy(w.color).multiplyScalar(U),k.groundColor.copy(w.groundColor).multiplyScalar(U),n.hemi[v]=k,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==d||b.directionalLength!==g||b.pointLength!==p||b.spotLength!==_||b.rectAreaLength!==M||b.hemiLength!==v||b.numSunShadows!==m||b.numDirectionalShadows!==E||b.numPointShadows!==S||b.numSpotShadows!==x||b.numSpotMaps!==T||b.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=M,n.point.length=p,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,b.sunLength=d,b.directionalLength=g,b.pointLength=p,b.spotLength=_,b.rectAreaLength=M,b.hemiLength=v,b.numSunShadows=m,b.numDirectionalShadows=E,b.numPointShadows=S,b.numSpotShadows=x,b.numSpotMaps=T,b.numLightProbes=A,n.version=L_++)}function l(c,h){let u=0,f=0,d=0,m=0,y=0,g=0,p=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(v.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function Wf(i){let t=new N_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function O_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wf(i),t.set(s,[a])):r>=o.length?(a=new Wf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`,B_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],z_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Xf=new be,eo=new G,ph=new G;function H_(i,t,e){let n=new Oi,s=new xt,r=new xt,o=new Be,a=new ya,l=new va,c={},h=e.maxTextureSize,u={[Vi]:We,[We]:Vi,[Ye]:Ye},f=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:U_,fragmentShader:F_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Jt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let p=this.type;this.render=function(S,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Ou&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),C=i.state;C.setBlending(ns),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=p!==this.type;R&&x.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(L=>L.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,L=S.length;w<L;w++){let U=S[w],B=U.shadow;if(B===void 0){jt("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();s.multiply(X),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,B.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||R===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Xs){if(U.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new _n(s.x,s.y,{format:Xi,type:Rn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new mi(s.x,s.y,Zn),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=di,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=rn,B.map.depthTexture.magFilter=rn}else U.isPointLight?(B.map=new io(s.x),B.map.depthTexture=new Cr(s.x,Yn)):(B.map=new _n(s.x,s.y),B.map.depthTexture=new mi(s.x,s.y,Yn)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=di,this.type===qr?(B.map.depthTexture.compareFunction=k?$c:Zc,B.map.depthTexture.minFilter=gn,B.map.depthTexture.magFilter=gn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=rn,B.map.depthTexture.magFilter=rn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,T);let O=B.camera.layers.mask&4294967294?B.camera.layers:T.layers;for(let Z=0;Z<z;Z++){let ct=B.getCamera(Z);if(U.isPointLight){let Y=B.camera,et=B.matrix,ot=U.distance||Y.far;ot!==Y.far&&(Y.far=ot,Y.updateProjectionMatrix()),eo.setFromMatrixPosition(U.matrixWorld),Y.position.copy(eo),ph.copy(Y.position),ph.add(B_[Z]),Y.up.copy(z_[Z]),Y.lookAt(ph),Y.updateMatrixWorld(),et.makeTranslation(-eo.x,-eo.y,-eo.z),Xf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Xf,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(Z);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),C.viewport(o)}n=B.getFrustum(Z),v(x,T,ct,U,O,this.type)}B.isPointLightShadow!==!0&&this.type===Xs&&_(B,T),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(P,A,b)};function _(S,x){let T=t.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(s.x,s.y,{format:Xi,type:Rn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,T,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,T,d,y,null)}function M(S,x,T,P){let A=null,b=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(b!==void 0)A=b;else if(A=T.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=A.uuid,R=x.uuid,w=c[C];w===void 0&&(w={},c[C]=w);let L=w[R];L===void 0&&(L=A.clone(),w[R]=L,x.addEventListener("dispose",E)),A=L}if(A.visible=x.visible,A.wireframe=x.wireframe,P===Xs?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=i.properties.get(A);C.light=T}return A}function v(S,x,T,P,A,b){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Xs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let w=t.update(S),L=S.material;if(Array.isArray(L)){let U=w.groups;for(let B=0,X=U.length;B<X;B++){let k=U[B],z=L[k.materialIndex];if(z&&z.visible){let O=M(S,z,P,b);S.onBeforeShadow(i,S,x,T,w,O,k),i.renderBufferDirect(T,null,w,O,S,k),S.onAfterShadow(i,S,x,T,w,O,k)}}}else if(L.visible){let U=M(S,L,P,b);S.onBeforeShadow(i,S,x,T,w,U,null),i.renderBufferDirect(T,null,w,U,S,null),S.onAfterShadow(i,S,x,T,w,U,null)}}let R=S.children;for(let w=0,L=R.length;w<L;w++)v(R[w],x,T,P,A,b)}function E(S){S.target.removeEventListener("dispose",E);for(let T in c){let P=c[T],A=S.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function G_(i,t){function e(){let H=!1,K=new Be,tt=null,ut=new Be(0,0,0,0);return{setMask:function(pt){tt!==pt&&!H&&(i.colorMask(pt,pt,pt,pt),tt=pt)},setLocked:function(pt){H=pt},setClear:function(pt,gt,Lt,te,mt){mt===!0&&(pt*=te,gt*=te,Lt*=te),K.set(pt,gt,Lt,te),ut.equals(K)===!1&&(i.clearColor(pt,gt,Lt,te),ut.copy(K))},reset:function(){H=!1,tt=null,ut.set(-1,0,0,0)}}}function n(){let H=!1,K=!1,tt=null,ut=null,pt=null;return{setReversed:function(gt){if(K!==gt){let Lt=t.get("EXT_clip_control");gt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),K=gt;let te=pt;pt=null,this.setClear(te)}},getReversed:function(){return K},setTest:function(gt){gt?st(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(gt){tt!==gt&&!H&&(i.depthMask(gt),tt=gt)},setFunc:function(gt){if(K&&(gt=mf[gt]),ut!==gt){switch(gt){case $o:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=gt}},setLocked:function(gt){H=gt},setClear:function(gt){pt!==gt&&(pt=gt,K&&(gt=1-gt),i.clearDepth(gt))},reset:function(){H=!1,tt=null,ut=null,pt=null,K=!1}}}function s(){let H=!1,K=null,tt=null,ut=null,pt=null,gt=null,Lt=null,te=null,mt=null;return{setTest:function(Wt){H||(Wt?st(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(Wt){K!==Wt&&!H&&(i.stencilMask(Wt),K=Wt)},setFunc:function(Wt,se,Dt){(tt!==Wt||ut!==se||pt!==Dt)&&(i.stencilFunc(Wt,se,Dt),tt=Wt,ut=se,pt=Dt)},setOp:function(Wt,se,Dt){(gt!==Wt||Lt!==se||te!==Dt)&&(i.stencilOp(Wt,se,Dt),gt=Wt,Lt=se,te=Dt)},setLocked:function(Wt){H=Wt},setClear:function(Wt){mt!==Wt&&(i.clearStencil(Wt),mt=Wt)},reset:function(){H=!1,K=null,tt=null,ut=null,pt=null,gt=null,Lt=null,te=null,mt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],y=null,g=!1,p=null,_=null,M=null,v=null,E=null,S=null,x=null,T=new Qt(0,0,0),P=0,A=!1,b=null,C=null,R=null,w=null,L=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=X>=2);let z=null,O={},Z=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Y=new Be().fromArray(Z),et=new Be().fromArray(ct);function ot(H,K,tt,ut){let pt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(H,gt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<tt;Lt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(K+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return gt}let ft={};ft[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Cs),ht(!1),dt(Rc),st(i.CULL_FACE),wt(ns);function st(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function St(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Ot(H,K){return f[H]!==K?(i.bindFramebuffer(H,K),f[H]=K,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=K),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=K),!0):!1}function At(H,K){let tt=m,ut=!1;if(H){tt=d.get(K),tt===void 0&&(tt=[],d.set(K,tt));let pt=H.textures;if(tt.length!==pt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Lt=pt.length;gt<Lt;gt++)tt[gt]=i.COLOR_ATTACHMENT0+gt;tt.length=pt.length,ut=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,ut=!0);ut&&i.drawBuffers(tt)}function Tt(H){return y!==H?(i.useProgram(H),y=H,!0):!1}let Bt={[is]:i.FUNC_ADD,[Fu]:i.FUNC_SUBTRACT,[Bu]:i.FUNC_REVERSE_SUBTRACT};Bt[zu]=i.MIN,Bt[Hu]=i.MAX;let rt={[Gu]:i.ZERO,[ku]:i.ONE,[Vu]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[Xu]:i.DST_ALPHA,[Wu]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[qu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[Ku]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[ju]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(H,K,tt,ut,pt,gt,Lt,te,mt,Wt){if(H===ns){g===!0&&(St(i.BLEND),g=!1);return}if(g===!1&&(st(i.BLEND),g=!0),H!==Uu){if(H!==p||Wt!==A){if((_!==is||E!==is)&&(i.blendEquation(i.FUNC_ADD),_=is,E=is),Wt)switch(H){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",H);break}else switch(H){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",H);break}M=null,v=null,S=null,x=null,T.set(0,0,0),P=0,p=H,A=Wt}return}pt=pt||K,gt=gt||tt,Lt=Lt||ut,(K!==_||pt!==E)&&(i.blendEquationSeparate(Bt[K],Bt[pt]),_=K,E=pt),(tt!==M||ut!==v||gt!==S||Lt!==x)&&(i.blendFuncSeparate(rt[tt],rt[ut],rt[gt],rt[Lt]),M=tt,v=ut,S=gt,x=Lt),(te.equals(T)===!1||mt!==P)&&(i.blendColor(te.r,te.g,te.b,mt),T.copy(te),P=mt),p=H,A=!1}function Mt(H,K){H.side===Ye?St(i.CULL_FACE):st(i.CULL_FACE);let tt=H.side===We;K&&(tt=!tt),ht(tt),H.blending===Wi&&H.transparent===!1?wt(ns):wt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let ut=H.stencilWrite;a.setTest(ut),ut&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ct(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function dt(H){H!==Du?(st(i.CULL_FACE),H!==C&&(H===Rc?i.cullFace(i.BACK):H===Nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),C=H}function Ft(H){H!==R&&(B&&i.lineWidth(H),R=H)}function Ct(H,K,tt){H?(st(i.POLYGON_OFFSET_FILL),(w!==K||L!==tt)&&(w=K,L=tt,o.getReversed()&&(K=-K,tt=-tt),i.polygonOffset(K,tt))):St(i.POLYGON_OFFSET_FILL)}function Vt(H){H?st(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function zt(H){H===void 0&&(H=i.TEXTURE0+U-1),z!==H&&(i.activeTexture(H),z=H)}function Xt(H,K,tt){tt===void 0&&(z===null?tt=i.TEXTURE0+U-1:tt=z);let ut=O[tt];ut===void 0&&(ut={type:void 0,texture:void 0},O[tt]=ut),(ut.type!==H||ut.texture!==K)&&(z!==tt&&(i.activeTexture(tt),z=tt),i.bindTexture(H,K||ft[H]),ut.type=H,ut.texture=K)}function V(){let H=O[z];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function $t(){try{i.texSubImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function Et(){try{i.texSubImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function Kt(){try{i.texStorage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function F(){try{i.texStorage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function I(){try{i.texImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function Q(){try{i.texImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function vt(H){return u[H]!==void 0?u[H]:i.getParameter(H)}function lt(H,K){u[H]!==K&&(i.pixelStorei(H,K),u[H]=K)}function Rt(H){Y.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Y.copy(H))}function $(H){et.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),et.copy(H))}function q(H,K){let tt=c.get(K);tt===void 0&&(tt=new WeakMap,c.set(K,tt));let ut=tt.get(H);ut===void 0&&(ut=i.getUniformBlockIndex(K,H.name),i.uniformBlockBinding(K,ut,ut),tt.set(H,ut))}function J(H,K,tt){let pt=c.get(K).get(H);l[pt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,tt),l[pt]=tt)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,O={},f={},l={},d=new WeakMap,m=[],y=null,g=!1,p=null,_=null,M=null,v=null,E=null,S=null,x=null,T=new Qt(0,0,0),P=0,A=!1,b=null,C=null,R=null,w=null,L=null,Y.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:St,bindFramebuffer:Ot,drawBuffers:At,useProgram:Tt,setBlending:wt,setMaterial:Mt,setFlipSided:ht,setCullFace:dt,setLineWidth:Ft,setPolygonOffset:Ct,setScissorTest:Vt,activeTexture:zt,bindTexture:Xt,unbindTexture:V,compressedTexImage2D:ge,compressedTexImage3D:ne,texImage2D:I,texImage3D:Q,pixelStorei:lt,getParameter:vt,updateUBOMapping:q,uniformBlockBinding:J,texStorage2D:Kt,texStorage3D:F,texSubImage2D:$t,texSubImage3D:Et,compressedTexSubImage2D:Te,compressedTexSubImage3D:qt,scissor:Rt,viewport:$,reset:at}}function k_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,y=new FinalizationRegistry(F=>m.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,I){return g?new OffscreenCanvas(F,I):_r("canvas")}function _(F,I,Q){let vt=1,lt=Kt(F);if((lt.width>Q||lt.height>Q)&&(vt=Q/Math.max(lt.width,lt.height)),vt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Rt=Math.floor(vt*lt.width),$=Math.floor(vt*lt.height);f===void 0&&(f=p(Rt,$));let q=I?p(Rt,$):f;return q.width=Rt,q.height=$,q.getContext("2d").drawImage(F,0,0,Rt,$),jt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Rt+"x"+$+")."),q}else return"data"in F&&jt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),F;return F}function M(F){return F.generateMipmaps}function v(F){i.generateMipmap(F)}function E(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(F,I,Q,vt,lt,Rt=!1){if(F!==null){if(i[F]!==void 0)return i[F];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let $;vt&&($=t.get("EXT_texture_norm16"),$||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=I;if(I===i.RED&&(Q===i.FLOAT&&(q=i.R32F),Q===i.HALF_FLOAT&&(q=i.R16F),Q===i.UNSIGNED_BYTE&&(q=i.R8),Q===i.UNSIGNED_SHORT&&$&&(q=$.R16_EXT),Q===i.SHORT&&$&&(q=$.R16_SNORM_EXT)),I===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.R8UI),Q===i.UNSIGNED_SHORT&&(q=i.R16UI),Q===i.UNSIGNED_INT&&(q=i.R32UI),Q===i.BYTE&&(q=i.R8I),Q===i.SHORT&&(q=i.R16I),Q===i.INT&&(q=i.R32I)),I===i.RG&&(Q===i.FLOAT&&(q=i.RG32F),Q===i.HALF_FLOAT&&(q=i.RG16F),Q===i.UNSIGNED_BYTE&&(q=i.RG8),Q===i.UNSIGNED_SHORT&&$&&(q=$.RG16_EXT),Q===i.SHORT&&$&&(q=$.RG16_SNORM_EXT)),I===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.RG8UI),Q===i.UNSIGNED_SHORT&&(q=i.RG16UI),Q===i.UNSIGNED_INT&&(q=i.RG32UI),Q===i.BYTE&&(q=i.RG8I),Q===i.SHORT&&(q=i.RG16I),Q===i.INT&&(q=i.RG32I)),I===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(q=i.RGB16UI),Q===i.UNSIGNED_INT&&(q=i.RGB32UI),Q===i.BYTE&&(q=i.RGB8I),Q===i.SHORT&&(q=i.RGB16I),Q===i.INT&&(q=i.RGB32I)),I===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),Q===i.UNSIGNED_INT&&(q=i.RGBA32UI),Q===i.BYTE&&(q=i.RGBA8I),Q===i.SHORT&&(q=i.RGBA16I),Q===i.INT&&(q=i.RGBA32I)),I===i.RGB&&(Q===i.UNSIGNED_SHORT&&$&&(q=$.RGB16_EXT),Q===i.SHORT&&$&&(q=$.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),I===i.RGBA){let J=Rt?xr:ye.getTransfer(lt);Q===i.FLOAT&&(q=i.RGBA32F),Q===i.HALF_FLOAT&&(q=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(q=J===we?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&$&&(q=$.RGBA16_EXT),Q===i.SHORT&&$&&(q=$.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(F,I){let Q;return F?I===null||I===Yn||I===rs?Q=i.DEPTH24_STENCIL8:I===Zn?Q=i.DEPTH32F_STENCIL8:I===Ys&&(Q=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Yn||I===rs?Q=i.DEPTH_COMPONENT24:I===Zn?Q=i.DEPTH_COMPONENT32F:I===Ys&&(Q=i.DEPTH_COMPONENT16),Q}function T(F,I){return M(F)===!0||F.isFramebufferTexture&&F.minFilter!==rn&&F.minFilter!==gn?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function P(F){let I=new WeakRef(F);n.get(F).__ref=I,m.add(I),y.register(F,I,I)}function A(F){let I=n.get(F).__ref;I!==void 0&&(m.delete(I),y.unregister(I))}function b(F){R(F.target)}function C(F){w(F.target)}function R(F){F.removeEventListener("dispose",b),A(F),U(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function w(F){F.removeEventListener("dispose",C),A(F),X(F)}function L(){for(let F of m){let I=F.deref();I!==void 0&&(I.isRenderTarget===!0?w(I):R(I))}m.clear(),u.clear()}function U(F){let I=n.get(F);if(I.__webglInit===void 0)return;let Q=F.source,vt=d.get(Q);if(vt){let lt=vt[I.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&B(F),Object.keys(vt).length===0&&d.delete(Q)}n.remove(F)}function B(F){let I=n.get(F);i.deleteTexture(I.__webglTexture);let Q=F.source,vt=d.get(Q);delete vt[I.__cacheKey],o.memory.textures--}function X(F){let I=n.get(F);I.__depthDisposeCallback&&I.__depthDisposeCallback();let Q=F.depthTexture;if(Q&&Q.renderTarget===F&&R(Q),F.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(I.__webglFramebuffer[lt]))for(let Rt=0;Rt<I.__webglFramebuffer[lt].length;Rt++)i.deleteFramebuffer(I.__webglFramebuffer[lt][Rt]);else i.deleteFramebuffer(I.__webglFramebuffer[lt]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[lt])}else{if(Array.isArray(I.__webglFramebuffer))for(let lt=0;lt<I.__webglFramebuffer.length;lt++)i.deleteFramebuffer(I.__webglFramebuffer[lt]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let lt=0;lt<I.__webglColorRenderbuffer.length;lt++)I.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[lt]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let vt=F.textures;for(let lt=0,Rt=vt.length;lt<Rt;lt++){let $=n.get(vt[lt]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(vt[lt])}n.remove(F)}let k=0;function z(){k=0}function O(){return k}function Z(F){k=F}function ct(){let F=k;return F>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,F}function Y(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.mipmapsAutoUpdate),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function et(F,I){let Q=n.get(F);if(F.isVideoTexture&&Te(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Q.__version!==F.version){let vt=F.image;if(vt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(Q,F,I);return}}else F.isExternalTexture&&(Q.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+I)}function ot(F,I){let Q=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Q.__version!==F.version){Mt(Q,F,I);return}else F.isExternalTexture&&(Q.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+I)}function ft(F,I){let Q=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Q.__version!==F.version){Mt(Q,F,I);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+I)}function st(F,I){let Q=n.get(F);if(F.version>0&&Q.__version!==F.version){ht(Q,F,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+I)}let St={[Ps]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},Ot={[rn]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},At={[af]:i.NEVER,[Jc]:i.ALWAYS,[lf]:i.LESS,[Zc]:i.LEQUAL,[cf]:i.EQUAL,[$c]:i.GEQUAL,[hf]:i.GREATER,[uf]:i.NOTEQUAL};function Tt(F,I){if(I.type===Zn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===gn||I.magFilter===Ba||I.magFilter===Zr||I.magFilter===xi||I.minFilter===gn||I.minFilter===Ba||I.minFilter===Zr||I.minFilter===xi)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,St[I.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,St[I.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,St[I.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Ot[I.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Ot[I.minFilter]),I.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,At[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===rn||I.minFilter!==Zr&&I.minFilter!==xi||I.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Bt(F,I){let Q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",b),P(I));let vt=I.source,lt=d.get(vt);lt===void 0&&(lt={},d.set(vt,lt));let Rt=Y(I);if(Rt!==F.__cacheKey){lt[Rt]===void 0&&(lt[Rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),lt[Rt].usedTimes++;let $=lt[F.__cacheKey];$!==void 0&&(lt[F.__cacheKey].usedTimes--,$.usedTimes===0&&B(I)),F.__cacheKey=Rt,F.__webglTexture=lt[Rt].texture}return Q}function rt(F,I,Q){return Math.floor(Math.floor(F/Q)/I)}function wt(F,I,Q,vt){let Rt=F.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,Q,vt,I.data);else{Rt.sort((H,K)=>H.start-K.start);let $=0;for(let H=1;H<Rt.length;H++){let K=Rt[$],tt=Rt[H],ut=K.start+K.count,pt=rt(tt.start,I.width,4),gt=rt(K.start,I.width,4);tt.start<=ut+1&&pt===gt&&rt(tt.start+tt.count-1,I.width,4)===pt?K.count=Math.max(K.count,tt.start+tt.count-K.start):(++$,Rt[$]=tt)}Rt.length=$+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let H=0,K=Rt.length;H<K;H++){let tt=Rt[H],ut=Math.floor(tt.start/4),pt=Math.ceil(tt.count/4),gt=ut%I.width,Lt=Math.floor(ut/I.width),te=pt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Lt,te,mt,Q,vt,I.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function Mt(F,I,Q){let vt=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(vt=i.TEXTURE_3D);let lt=Bt(F,I),Rt=I.source;e.bindTexture(vt,F.__webglTexture,i.TEXTURE0+Q);let $=n.get(Rt);if(Rt.version!==$.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let mt=ye.getPrimaries(ye.workingColorSpace),Wt=I.colorSpace===yi?null:ye.getPrimaries(I.colorSpace),se=I.colorSpace===yi||mt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment);let J=_(I.image,!1,s.maxTextureSize);J=qt(I,J);let at=r.convert(I.format,I.colorSpace),H=r.convert(I.type),K=S(I.internalFormat,at,H,I.normalized,I.colorSpace,I.isVideoTexture);Tt(vt,I);let tt,ut=I.mipmaps,pt=I.isVideoTexture!==!0,gt=$.__version===void 0||lt===!0,Lt=Rt.dataReady,te=T(I,J);if(I.isDepthTexture)K=x(I.format===_i,I.type),gt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,K,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,at,H,null));else if(I.isDataTexture)if(ut.length>0){pt&&gt&&e.texStorage2D(i.TEXTURE_2D,te,K,ut[0].width,ut[0].height);for(let mt=0,Wt=ut.length;mt<Wt;mt++)tt=ut[mt],pt?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,tt.width,tt.height,at,H,tt.data):e.texImage2D(i.TEXTURE_2D,mt,K,tt.width,tt.height,0,at,H,tt.data);I.generateMipmaps=!1}else pt?(gt&&e.texStorage2D(i.TEXTURE_2D,te,K,J.width,J.height),Lt&&wt(I,J,at,H)):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,at,H,J.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){pt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,K,ut[0].width,ut[0].height,J.depth);for(let mt=0,Wt=ut.length;mt<Wt;mt++)if(tt=ut[mt],I.format!==$n)if(at!==null)if(pt){if(Lt)if(I.layerUpdates.size>0){let se=ah(tt.width,tt.height,I.format,I.type);for(let Dt of I.layerUpdates){let Re=tt.data.subarray(Dt*se/tt.data.BYTES_PER_ELEMENT,(Dt+1)*se/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Dt,tt.width,tt.height,1,at,Re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,tt.width,tt.height,J.depth,at,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,K,tt.width,tt.height,J.depth,0,tt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,tt.width,tt.height,J.depth,at,H,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,K,tt.width,tt.height,J.depth,0,at,H,tt.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{pt&&gt&&e.texStorage2D(i.TEXTURE_2D,te,K,ut[0].width,ut[0].height);for(let mt=0,Wt=ut.length;mt<Wt;mt++)tt=ut[mt],I.format!==$n?at!==null?pt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,tt.width,tt.height,at,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,K,tt.width,tt.height,0,tt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,tt.width,tt.height,at,H,tt.data):e.texImage2D(i.TEXTURE_2D,mt,K,tt.width,tt.height,0,at,H,tt.data)}else if(I.isDataArrayTexture)if(pt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,K,J.width,J.height,J.depth),Lt)if(I.layerUpdates.size>0){let mt=ah(J.width,J.height,I.format,I.type);for(let Wt of I.layerUpdates){let se=J.data.subarray(Wt*mt/J.data.BYTES_PER_ELEMENT,(Wt+1)*mt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,J.width,J.height,1,at,H,se)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,at,H,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,at,H,J.data);else if(I.isData3DTexture)pt?(gt&&e.texStorage3D(i.TEXTURE_3D,te,K,J.width,J.height,J.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,at,H,J.data)):e.texImage3D(i.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,at,H,J.data);else if(I.isFramebufferTexture){if(gt)if(pt)e.texStorage2D(i.TEXTURE_2D,te,K,J.width,J.height);else{let mt=J.width,Wt=J.height;for(let se=0;se<te;se++)e.texImage2D(i.TEXTURE_2D,se,K,mt,Wt,0,at,H,null),mt>>=1,Wt>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in i){let mt=i.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),J.parentNode!==mt){mt.appendChild(J),u.add(I),mt.onpaint=Wt=>{let se=Wt.changedElements;for(let Dt of u)se.includes(Dt.image)&&(Dt.needsUpdate=!0)},mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let se=i.RGBA,Dt=i.RGBA,Re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,Dt,Re,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(pt&&gt){let mt=Kt(ut[0]);e.texStorage2D(i.TEXTURE_2D,te,K,mt.width,mt.height)}for(let mt=0,Wt=ut.length;mt<Wt;mt++)tt=ut[mt],pt?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,at,H,tt):e.texImage2D(i.TEXTURE_2D,mt,K,at,H,tt);I.generateMipmaps=!1}else if(pt){if(gt){let mt=Kt(J);e.texStorage2D(i.TEXTURE_2D,te,K,mt.width,mt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,H,J)}else e.texImage2D(i.TEXTURE_2D,0,K,at,H,J);M(I)&&I.mipmapsAutoUpdate===!0&&v(vt),$.__version=Rt.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function ht(F,I,Q){if(I.image.length!==6)return;let vt=Bt(F,I),lt=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Q);let Rt=n.get(lt);if(lt.version!==Rt.__version||vt===!0){e.activeTexture(i.TEXTURE0+Q);let $=ye.getPrimaries(ye.workingColorSpace),q=I.colorSpace===yi?null:ye.getPrimaries(I.colorSpace),J=I.colorSpace===yi||$===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let at=I.isCompressedTexture||I.image[0].isCompressedTexture,H=I.image[0]&&I.image[0].isDataTexture,K=[];for(let Dt=0;Dt<6;Dt++)!at&&!H?K[Dt]=_(I.image[Dt],!0,s.maxCubemapSize):K[Dt]=H?I.image[Dt].image:I.image[Dt],K[Dt]=qt(I,K[Dt]);let tt=K[0],ut=r.convert(I.format,I.colorSpace),pt=r.convert(I.type),gt=S(I.internalFormat,ut,pt,I.normalized,I.colorSpace),Lt=I.isVideoTexture!==!0,te=Rt.__version===void 0||vt===!0,mt=lt.dataReady,Wt=T(I,tt);Tt(i.TEXTURE_CUBE_MAP,I);let se;if(I.isDepthTexture){if(gt=x(I.format===_i,I.type),te)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,tt.width,tt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,gt,tt.width,tt.height,0,ut,pt,null)}else if(at){Lt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,tt.width,tt.height);for(let Dt=0;Dt<6;Dt++){se=K[Dt].mipmaps;for(let Re=0;Re<se.length;Re++){let tn=se[Re];I.format!==$n?ut!==null?Lt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Re,0,0,tn.width,tn.height,ut,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Re,gt,tn.width,tn.height,0,tn.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Re,0,0,tn.width,tn.height,ut,pt,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Re,gt,tn.width,tn.height,0,ut,pt,tn.data)}}}else{if(se=I.mipmaps,Lt&&te){se.length>0&&Wt++;let Dt=Kt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(H){Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,K[Dt].width,K[Dt].height,ut,pt,K[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,gt,K[Dt].width,K[Dt].height,0,ut,pt,K[Dt].data);for(let Re=0;Re<se.length;Re++){let wi=se[Re].image[Dt].image;Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Re+1,0,0,wi.width,wi.height,ut,pt,wi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Re+1,gt,wi.width,wi.height,0,ut,pt,wi.data)}}else{Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,ut,pt,K[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,gt,ut,pt,K[Dt]);for(let Re=0;Re<se.length;Re++){let tn=se[Re];Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Re+1,0,0,ut,pt,tn.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Re+1,gt,ut,pt,tn.image[Dt])}}}M(I)&&I.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Rt.__version=lt.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function dt(F,I,Q,vt,lt,Rt){let $=r.convert(Q.format,Q.colorSpace),q=r.convert(Q.type),J=S(Q.internalFormat,$,q,Q.normalized,Q.colorSpace),at=n.get(I),H=n.get(Q);if(H.__renderTarget=I,!at.__hasExternalTextures){let K=Math.max(1,I.width>>Rt),tt=Math.max(1,I.height>>Rt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Rt,J,K,tt,I.depth,0,$,q,null):e.texImage2D(lt,Rt,J,K,tt,0,$,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Et(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,lt,H.__webglTexture,0,$t(I)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,lt,H.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(F,I,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,F),I.depthBuffer){let vt=I.depthTexture,lt=vt&&vt.isDepthTexture?vt.type:null,Rt=x(I.stencilBuffer,lt),$=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(I),Rt,I.width,I.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(I),Rt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,F)}else{let vt=I.textures;for(let lt=0;lt<vt.length;lt++){let Rt=vt[lt],$=r.convert(Rt.format,Rt.colorSpace),q=r.convert(Rt.type),J=S(Rt.internalFormat,$,q,Rt.normalized,Rt.colorSpace);Et(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(I),J,I.width,I.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(I),J,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,J,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(F,I,Q){let vt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(I.depthTexture);lt.__renderTarget=I;let Rt=vt?I.depthTexture.image[0]:I.depthTexture.image;(!lt.__webglTexture||Rt.width!==I.width||Rt.height!==I.height)&&(Rt.width=I.width,Rt.height=I.height,I.depthTexture.needsUpdate=!0),vt?st(I.depthTexture,0):et(I.depthTexture,0);let $=lt.__webglTexture,q=$t(I),J=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,at=I.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===di)Et(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,J,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,at,J,$,0);else if(I.depthTexture.format===_i)Et(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,J,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,at,J,$,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(F){let I=n.get(F),Q=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let vt=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),vt){let lt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,vt.removeEventListener("dispose",lt)};vt.addEventListener("dispose",lt),I.__depthDisposeCallback=lt}I.__boundDepthTexture=vt}if(F.depthTexture&&!I.__autoAllocateDepthBuffer)if(Q)for(let vt=0;vt<6;vt++)Ct(I.__webglFramebuffer[vt],F,vt);else F.texture.mipmaps.length>0?Ct(I.__webglFramebuffer[0],F,0):Ct(I.__webglFramebuffer,F,0);else if(Q){I.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[vt]),I.__webglDepthbuffer[vt]===void 0)I.__webglDepthbuffer[vt]=i.createRenderbuffer(),Ft(I.__webglDepthbuffer[vt],F,!1);else{let lt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=I.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Rt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),Ft(I.__webglDepthbuffer,F,!1);else{let lt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(F,I,Q){let vt=n.get(F);I!==void 0&&dt(vt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Vt(F)}function Xt(F){let I=F.texture,Q=n.get(F),vt=n.get(I);F.addEventListener("dispose",C),P(F);let lt=F.textures,Rt=F.isWebGLCubeRenderTarget===!0,$=lt.length>1;if($||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=I.version,o.memory.textures++),Rt){Q.__webglFramebuffer=[];for(let q=0;q<6;q++)if(I.mipmaps.length>0){Q.__webglFramebuffer[q]=[];for(let J=0;J<I.mipmaps.length;J++)Q.__webglFramebuffer[q][J]=i.createFramebuffer()}else Q.__webglFramebuffer[q]=i.createFramebuffer()}else{if(I.mipmaps.length>0){Q.__webglFramebuffer=[];for(let q=0;q<I.mipmaps.length;q++)Q.__webglFramebuffer[q]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if($)for(let q=0,J=lt.length;q<J;q++){let at=n.get(lt[q]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Et(F)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let q=0;q<lt.length;q++){let J=lt[q];Q.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[q]);let at=r.convert(J.format,J.colorSpace),H=r.convert(J.type),K=S(J.internalFormat,at,H,J.normalized,J.colorSpace,F.isXRRenderTarget===!0),tt=$t(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,K,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,Q.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(Q.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,I);for(let q=0;q<6;q++)if(I.mipmaps.length>0)for(let J=0;J<I.mipmaps.length;J++)dt(Q.__webglFramebuffer[q][J],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else dt(Q.__webglFramebuffer[q],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);M(I)?v(i.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if($){for(let q=0,J=lt.length;q<J;q++){let at=lt[q],H=n.get(at),K=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(K=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,H.__webglTexture),Tt(K,at),dt(Q.__webglFramebuffer,F,at,i.COLOR_ATTACHMENT0+q,K,0),M(at)&&v(K)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(q=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,vt.__webglTexture),Tt(q,I),I.mipmaps.length>0)for(let J=0;J<I.mipmaps.length;J++)dt(Q.__webglFramebuffer[J],F,I,i.COLOR_ATTACHMENT0,q,J);else dt(Q.__webglFramebuffer,F,I,i.COLOR_ATTACHMENT0,q,0);M(I)?v(q):I.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Vt(F)}function V(F){let I=F.textures;for(let Q=0,vt=I.length;Q<vt;Q++){let lt=I[Q];if(M(lt)&&lt.mipmapsAutoUpdate===!0){let Rt=E(F),$=n.get(lt).__webglTexture;e.bindTexture(Rt,$),v(Rt),e.unbindTexture()}}}let ge=[];function ne(F){if(F.samples>0){if(Et(F)===!1){let I=F.textures,Q=F.width,vt=F.height,lt=i.COLOR_BUFFER_BIT,Rt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=n.get(F),q=I.length>1;if(q)for(let at=0;at<I.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let at=0;at<I.length;at++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$.__webglColorRenderbuffer[at]);let H=n.get(I[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,Q,vt,0,0,Q,vt,lt,i.NEAREST),l===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+at),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ge.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let at=0;at<I.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,$.__webglColorRenderbuffer[at]);let H=n.get(I[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,H,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let I=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function $t(F){return Math.min(s.maxSamples,F.samples)}function Et(F){let I=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Te(F){let I=o.render.frame;h.get(F)!==I&&(h.set(F,I),F.update())}function qt(F,I){let Q=F.colorSpace,vt=F.format,lt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Q!==gr&&Q!==yi&&(ye.getTransfer(Q)===we?(vt!==$n||lt!==Mn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Q)),I}function Kt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=z,this.getTextureUnits=O,this.setTextureUnits=Z,this.setTexture2D=et,this.setTexture2DArray=ot,this.setTexture3D=ft,this.setTextureCube=st,this.rebindTextures=zt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Et,this.dispose=L}function V_(i,t){function e(n,s=yi){let r,o=ye.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===kc)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===$n)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===$r||n===Jr||n===Kr||n===Qr)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ja||n===Ka||n===Qa||n===ja||n===jr||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ja)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return r.COMPRESSED_R11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===yl||n===to||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X_=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ni({vertexShader:W_,fragmentShader:X_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new Mh,p={},_=e.getContextAttributes(),M=null,v=null,E=[],S=[],x=new xt,T=null,P=null,A=new Ve;A.viewport=new Be;let b=new Ve;b.viewport=new Be;let C=[A,b],R=new La,w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=E[Y];return et===void 0&&(et=new Os,E[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=E[Y];return et===void 0&&(et=new Os,E[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=E[Y];return et===void 0&&(et=new Os,E[Y]=et),et.getHandSpace()};function U(Y){let et=S.indexOf(Y.inputSource);if(et===-1)return;let ot=E[et];ot!==void 0&&(ot.update(Y.inputSource,Y.frame,c||o),ot.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<E.length;Y++){let et=S[Y];et!==null&&(S[Y]=null,E[Y].disconnect(et))}w=null,L=null,g.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,ft=null,st=null;_.depth&&(st=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=_.stencil?_i:di,ft=_.stencil?rs:Yn);let St={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(St),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new _n(f.textureWidth,f.textureHeight,{format:$n,type:Mn,depthTexture:new mi(f.textureWidth,f.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ot={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new _n(d.framebufferWidth,d.framebufferHeight,{format:$n,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Y){for(let et=0;et<Y.removed.length;et++){let ot=Y.removed[et],ft=S.indexOf(ot);ft>=0&&(S[ft]=null,E[ft].disconnect(ot))}for(let et=0;et<Y.added.length;et++){let ot=Y.added[et],ft=S.indexOf(ot);if(ft===-1){for(let St=0;St<E.length;St++)if(St>=S.length){S.push(ot),ft=St;break}else if(S[St]===null){S[St]=ot,ft=St;break}if(ft===-1)break}let st=E[ft];st&&st.connect(ot)}}function k(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let et=Y.near,ot=Y.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),R.near=b.near=A.near=et,R.far=b.far=A.far=ot,(w!==R.near||L!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),w=R.near,L=R.far),R.layers.mask=Y.layers.mask|6,A.layers.mask=R.layers.mask&-5,b.layers.mask=R.layers.mask&-3;let ft=Y.parent,st=R.cameras;k(R,ft);for(let St=0;St<st.length;St++)k(st[St],ft);R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),z(Y,R,ft)};function z(Y,et,ot){ot===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(ot.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ds*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(Y){return p[Y]};let O=null;function Z(Y,et){if(h=et.getViewerPose(c||o),m=et,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ft=!1;ot.length!==R.cameras.length&&(R.cameras.length=0,ft=!0);for(let At=0;At<ot.length;At++){let Tt=ot[At],Bt=null;if(d!==null)Bt=d.getViewport(Tt);else{let wt=u.getViewSubImage(f,Tt);Bt=wt.viewport,At===0&&(t.setRenderTargetTextures(v,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(v))}let rt=C[At];rt===void 0&&(rt=new Ve,rt.layers.enable(At),rt.viewport=new Be,C[At]=rt),rt.matrix.fromArray(Tt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Tt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),At===0&&(R.matrix.copy(rt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ft===!0&&R.cameras.push(rt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let At=u.getDepthInformation(ot[0]);At&&At.isValid&&At.texture&&g.init(At,s.renderState)}if(st&&st.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let At=0;At<ot.length;At++){let Tt=ot[At].camera;if(Tt){let Bt=p[Tt];Bt||(Bt=new Pr,p[Tt]=Bt);let rt=u.getCameraImage(Tt);Bt.sourceTexture=rt}}}}for(let ot=0;ot<E.length;ot++){let ft=S[ot],st=E[ot];ft!==null&&st!==void 0&&st.update(ft,et,c||o)}O&&O(Y,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}let ct=new qf;ct.setAnimationLoop(Z),this.setAnimationLoop=function(Y){O=Y},this.dispose=function(){}}},q_=new be,nd=new re;nd.set(-1,0,0,0,1,0,0,0,1);function Y_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,sh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,M,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===We&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===We&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,v=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z_(i,t,e,n){let s={},r={};function o(_,M){let v=M.program;n.uniformBlockBinding(_,v,s[_.id])}function a(_,M){let v=s[_.id];v===void 0&&(m(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",g));let E=M.program;n.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let M=i.createBuffer(),v=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=v.length;S<x;S++){let T=v[S];if(Array.isArray(T))for(let P=0,A=T.length;P<A;P++)h(T[P],S,P,E);else h(T,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,v,E){if(f(_,M,v,E)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let P=0;P<x.length;P++){let A=x[P],b=y(A,!0);u(A,_.__data,T),T+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function f(_,M,v,E){let S=_.value,x=M+"_"+v;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let T=E[x],P=!1;for(let A=0;A<S.length;A++)d(S[A],T,A)===!0&&(P=!0);return P}return d(S,E,x)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let E=M[v];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function m(_){let M=_.uniforms,v=0,E=16;for(let x=0,T=M.length;x<T;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,b=P.length;A<b;A++){let C=P[A],R=Array.isArray(C.value)?C.value:[C.value],w=Array.isArray(M[x])||Array.isArray(C.value),L=v;for(let B=0,X=R.length;B<X;B++){let k=R[B],z=y(k,w),O=v%E,Z=O%z.boundary,ct=O+Z;v+=Z,ct!==0&&E-ct<z.storage&&(v+=E-ct),B===0&&(L=v),v+=z.storage}let U=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new U((v-L)/Float32Array.BYTES_PER_ELEMENT),C.__offset=L}}let S=v%E;return S>0&&(v+=E-S),_.__size=v,_.__cache={},this}function y(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let M=_.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}var $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function J_(){return ii===null&&(ii=new la($_,16,16,Xi,Rn),ii.name="DFG_LUT",ii.minFilter=gn,ii.magFilter=gn,ii.wrapS=Qn,ii.wrapT=Qn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var wl=class{constructor(t={}){let{canvas:e=ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Mn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=d,g=new Set([Wa,Va,ka]),p=new Set([Mn,Yn,Ys,rs,Ha,Ga]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,S=null,x=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,b=!1,C=null,R=null,w=null,L=null;this._outputColorSpace=an;let U=0,B=0,X=null,k=-1,z=null,O=new Be,Z=new Be,ct=null,Y=new Qt(0),et=0,ot=e.width,ft=e.height,st=1,St=null,Ot=null,At=new Be(0,0,ot,ft),Tt=new Be(0,0,ot,ft),Bt=!1,rt=new Oi,wt=new ca,Mt=!1,ht=!1,dt=new be,Ft=new G,Ct=new Be,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function Xt(){return X===null?st:1}let V=n;function ge(N,W){return e.getContext(N,W)}let ne,$t,Et,Te,qt,Kt,F,I,Q,vt,lt,Rt,$,q,J,at,H,K,tt,ut,pt,gt,Lt;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Na}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),V===null){let W="webgl2";if(V=ge(W,N),V===null)throw ge(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(N){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ee("WebGLRenderer: "+N.message),N}function te(){ne=new ax(V),ne.init(),pt=new V_(V,ne),$t=new Jg(V,ne,t,pt),Et=new G_(V,ne),$t.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),R=V.createFramebuffer(),w=V.createFramebuffer(),L=V.createFramebuffer(),Te=new hx(V),qt=new A_,Kt=new k_(V,ne,Et,qt,$t,pt,Te),F=new ox(A),I=new f0(V),gt=new Zg(V,I),Q=new lx(V,I,Te,gt),vt=new fx(V,Q,I,gt,Te),K=new ux(V,$t,Kt),J=new Kg(qt),lt=new w_(A,F,ne,$t,gt,J),Rt=new Y_(A,qt),$=new C_,q=new O_(ne),H=new Yg(A,F,Et,vt,m,l),at=new H_(A,vt,$t),Lt=new Z_(V,Te,$t,Et),tt=new $g(V,ne,Te),ut=new cx(V,ne,Te),Te.programs=lt.programs,A.capabilities=$t,A.extensions=ne,A.properties=qt,A.renderLists=$,A.shadowMap=at,A.state=Et,A.info=Te}y!==Mn&&(P=new px(y,e.width,e.height,a,s,r));let mt=new Sh(A,V);this.xr=mt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let N=ne.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ne.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(N){N!==void 0&&(st=N,this.setSize(ot,ft,!1))},this.getSize=function(N){return N.set(ot,ft)},this.setSize=function(N,W,it=!0){if(mt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=N,ft=W,e.width=Math.floor(N*st),e.height=Math.floor(W*st),it===!0&&(e.style.width=N+"px",e.style.height=W+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,N,W)},this.getDrawingBufferSize=function(N){return N.set(ot*st,ft*st).floor()},this.setDrawingBufferSize=function(N,W,it){ot=N,ft=W,st=it,e.width=Math.floor(N*it),e.height=Math.floor(W*it),this.setViewport(0,0,N,W)},this.setEffects=function(N){if(y===Mn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let W=0;W<N.length;W++)if(N[W].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(O)},this.getViewport=function(N){return N.copy(At)},this.setViewport=function(N,W,it,j){N.isVector4?At.set(N.x,N.y,N.z,N.w):At.set(N,W,it,j),Et.viewport(O.copy(At).multiplyScalar(Xt()).round())},this.getScissor=function(N){return N.copy(Tt)},this.setScissor=function(N,W,it,j){N.isVector4?Tt.set(N.x,N.y,N.z,N.w):Tt.set(N,W,it,j),Et.scissor(Z.copy(Tt).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(N){Et.setScissorTest(Bt=N)},this.setOpaqueSort=function(N){St=N},this.setTransparentSort=function(N){Ot=N},this.getClearColor=function(N){return N.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(N=!0,W=!0,it=!0){let j=0;if(N){let nt=!1;if(X!==null){let It=X.texture.format;nt=g.has(It)}if(nt){let It=X.texture.type,Ht=p.has(It),Pt=H.getClearColor(),Ut=H.getClearAlpha(),Yt=Pt.r,ae=Pt.g,xe=Pt.b;Ht?(_[0]=Yt,_[1]=ae,_[2]=xe,_[3]=Ut,V.clearBufferuiv(V.COLOR,0,_)):(M[0]=Yt,M[1]=ae,M[2]=xe,M[3]=Ut,V.clearBufferiv(V.COLOR,0,M))}else j|=V.COLOR_BUFFER_BIT}W&&(j|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),C=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),H.dispose(),$.dispose(),q.dispose(),Kt.dispose(),qt.dispose(),F.dispose(),vt.dispose(),Q.dispose(),gt.dispose(),Lt.dispose(),lt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Bh),mt.removeEventListener("sessionend",zh),Zi.stop()};function Wt(N){N.preventDefault(),yr("WebGLRenderer: Context Lost."),b=!0}function se(){yr("WebGLRenderer: Context Restored."),b=!1;let N=Te.autoReset,W=at.enabled,it=at.autoUpdate,j=at.needsUpdate,nt=at.type;te(),Te.autoReset=N,at.enabled=W,at.autoUpdate=it,at.needsUpdate=j,at.type=nt}function Dt(N){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Re(N){let W=N.target;W.removeEventListener("dispose",Re),tn(W)}function tn(N){wi(N),qt.remove(N)}function wi(N){let W=qt.get(N).programs;W!==void 0&&(W.forEach(function(it){lt.releaseProgram(it)}),N.isShaderMaterial&&lt.releaseShaderCache(N))}this.renderBufferDirect=function(N,W,it,j,nt,It){W===null&&(W=Vt);let Ht=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Pt=Gd(N,W,it,j,nt);Et.setMaterial(j,Ht);let Ut=it.index,Yt=1;if(j.wireframe===!0){if(Ut=Q.getWireframeAttribute(it),Ut===void 0)return;Yt=2}let ae=it.drawRange,xe=it.attributes.position,Gt=ae.start*Yt,_e=(ae.start+ae.count)*Yt;It!==null&&(Gt=Math.max(Gt,It.start*Yt),_e=Math.min(_e,(It.start+It.count)*Yt)),Ut!==null?(Gt=Math.max(Gt,0),_e=Math.min(_e,Ut.count)):xe!=null&&(Gt=Math.max(Gt,0),_e=Math.min(_e,xe.count));let Xe=_e-Gt;if(Xe<0||Xe===1/0)return;gt.setup(nt,j,Pt,it,Ut);let De,Ce=tt;if(Ut!==null&&(De=I.get(Ut),Ce=ut,Ce.setIndex(De)),nt.isMesh)j.wireframe===!0?(Et.setLineWidth(j.wireframeLinewidth*Xt()),Ce.setMode(V.LINES)):Ce.setMode(V.TRIANGLES);else if(nt.isLine){let ln=j.linewidth;ln===void 0&&(ln=1),Et.setLineWidth(ln*Xt()),nt.isLineSegments?Ce.setMode(V.LINES):nt.isLineLoop?Ce.setMode(V.LINE_LOOP):Ce.setMode(V.LINE_STRIP)}else nt.isPoints?Ce.setMode(V.POINTS):nt.isSprite&&Ce.setMode(V.TRIANGLES);if(nt.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Ce.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let ln=nt._multiDrawStarts,kt=nt._multiDrawCounts,pn=nt._multiDrawCount,Ee=Ut?I.get(Ut).bytesPerElement:1,$i=qt.get(j).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)$i.setValue(V,"_gl_DrawID",cn),Ce.render(ln[cn]/Ee,kt[cn])}else if(nt.isInstancedMesh)Ce.renderInstances(Gt,Xe,nt.count);else if(it.isInstancedBufferGeometry){let ln=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,kt=Math.min(it.instanceCount,ln);Ce.renderInstances(Gt,Xe,kt)}else Ce.render(Gt,Xe)};function Fh(N,W,it,j){C!==null&&N.isNodeMaterial&&C.setObject(j,N),Mt===!0&&J.setState(N,it,!1),N.transparent===!0&&N.side===Ye&&N.forceSinglePass===!1?(N.side=We,N.needsUpdate=!0,er(N,W,j),N.side=Vi,N.needsUpdate=!0,er(N,W,j),N.side=Ye):er(N,W,j)}this.compile=function(N,W,it=null){it===null&&(it=N),C!==null&&C.renderStart(N,W,it),S=q.get(it),S.init(W),T.push(S),it.traverseVisible(function(nt){nt.isLight&&nt.layers.test(W.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),N!==it&&N.traverseVisible(function(nt){nt.isLight&&nt.layers.test(W.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),ht=this.localClippingEnabled,Mt=J.init(this.clippingPlanes,ht),Mt===!0&&J.setGlobalState(this.clippingPlanes,W),C!==null&&at.render(S.state.shadowsArray,it,W);let j=new Set;return N.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let It=nt.material;if(It)if(Array.isArray(It))for(let Ht=0;Ht<It.length;Ht++){let Pt=It[Ht];Fh(Pt,it,W,nt),j.add(Pt)}else Fh(It,it,W,nt),j.add(It)}),S=T.pop(),C!==null&&C.renderEnd(),j},this.compileAsync=function(N,W,it=null){let j=this.compile(N,W,it);return new Promise(nt=>{function It(){if(j.forEach(function(Ht){let Ut=qt.get(Ht).currentProgram;(Ut===void 0||Ut.isReady())&&j.delete(Ht)}),j.size===0){nt(N);return}setTimeout(It,10)}ne.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let kl=null;function zd(N){kl&&kl(N)}function Bh(){Zi.stop()}function zh(){Zi.start()}let Zi=new qf;Zi.setAnimationLoop(zd),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(N){kl=N,mt.setAnimationLoop(N),N===null?Zi.stop():Zi.start()},mt.addEventListener("sessionstart",Bh),mt.addEventListener("sessionend",zh),this.render=function(N,W){if(W!==void 0&&W.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;C!==null&&C.renderStart(N,W);let it=mt.enabled===!0&&mt.isPresenting===!0,j=P!==null&&(X===null||it)&&P.begin(A,X);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),N.isScene===!0&&N.onBeforeRender(A,N,W,X),S=q.get(N,T.length),S.init(W),S.state.textureUnits=Kt.getTextureUnits(),T.push(S),dt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?wt.setFromArrayCamera(W):rt.setFromProjectionMatrix(dt,Nn,W.reversedDepth),ht=this.localClippingEnabled,Mt=J.init(this.clippingPlanes,ht),E=$.get(N,x.length),E.init(),x.push(E),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Ht=A.xr.getDepthSensingMesh();Ht!==null&&Vl(Ht,W,-1/0,A.sortObjects)}Vl(N,W,0,A.sortObjects),E.finish(),C!==null&&C.updateLights(S.state.lightsArray),A.sortObjects===!0&&E.sort(St,Ot),zt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,zt&&H.addToRenderList(E,N),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&J.beginShadows();let nt=S.state.shadowsArray;if(at.render(nt,N,W),Mt===!0&&J.endShadows(),(j&&P.hasRenderPass())===!1){let Ht=E.opaque,Pt=E.transmissive;if(S.setupLights(),W.isArrayCamera){let Ut=W.cameras;if(Pt.length>0)for(let Yt=0,ae=Ut.length;Yt<ae;Yt++){let xe=Ut[Yt];Gh(Ht,Pt,N,xe)}zt&&H.render(N);for(let Yt=0,ae=Ut.length;Yt<ae;Yt++){let xe=Ut[Yt];Hh(E,N,xe,xe.viewport)}}else Pt.length>0&&Gh(Ht,Pt,N,W),zt&&H.render(N),Hh(E,N,W)}X!==null&&B===0&&(Kt.updateMultisampleRenderTarget(X),Kt.updateRenderTargetMipmap(X)),j&&P.end(A),N.isScene===!0&&N.onAfterRender(A,N,W),gt.resetDefaultState(),k=-1,z=null,T.pop(),T.length>0?(S=T[T.length-1],Kt.setTextureUnits(S.state.textureUnits),Mt===!0&&J.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,C!==null&&C.renderEnd()};function Vl(N,W,it,j){if(N.visible===!1)return;if(N.layers.test(W.layers)){if(N.isGroup)it=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(W);else if(N.isLight)S.pushLight(N),N.castShadow&&S.pushShadow(N);else if(N.isSprite){let Ht=W.isArrayCamera?wt:rt;if(!N.frustumCulled||N.intersectsFrustum(Ht)){j&&Ct.setFromMatrixPosition(N.matrixWorld).applyMatrix4(dt);let Pt=vt.update(N),Ut=N.material;Ut.visible&&E.push(N,Pt,Ut,it,Ct.z,null,W)}}else if(N.isMesh||N.isLine||N.isPoints){let Ht=W.isArrayCamera?wt:rt;if(!N.frustumCulled||N.intersectsFrustum(Ht)){let Pt=vt.update(N),Ut=N.material;if(j&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ct.copy(N.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Ct.copy(Pt.boundingSphere.center)),Ct.applyMatrix4(N.matrixWorld).applyMatrix4(dt)),Array.isArray(Ut)){let Yt=Pt.groups;for(let ae=0,xe=Yt.length;ae<xe;ae++){let Gt=Yt[ae],_e=Ut[Gt.materialIndex];_e&&_e.visible&&E.push(N,Pt,_e,it,Ct.z,Gt,W)}}else Ut.visible&&E.push(N,Pt,Ut,it,Ct.z,null,W)}}}let It=N.children;for(let Ht=0,Pt=It.length;Ht<Pt;Ht++)Vl(It[Ht],W,it,j)}function Hh(N,W,it,j){let{opaque:nt,transmissive:It,transparent:Ht}=N;S.setupLightsView(it),Mt===!0&&J.setGlobalState(A.clippingPlanes,it),j&&Et.viewport(O.copy(j)),nt.length>0&&fo(nt,W,it),It.length>0&&fo(It,W,it),Ht.length>0&&fo(Ht,W,it),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Gh(N,W,it,j){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let Gt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new _n(1,1,{generateMipmaps:!0,type:Gt?Rn:Mn,minFilter:xi,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let It=S.state.transmissionRenderTarget[j.id],Ht=j.viewport||O;It.setSize(Ht.z*A.transmissionResolutionScale,Ht.w*A.transmissionResolutionScale);let Pt=A.getRenderTarget(),Ut=A.getActiveCubeFace(),Yt=A.getActiveMipmapLevel();A.setRenderTarget(It),A.getClearColor(Y),et=A.getClearAlpha(),et<1&&A.setClearColor(16777215,.5),A.clear(),zt&&H.render(it);let ae=A.toneMapping;A.toneMapping=Un;let xe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),Mt===!0&&J.setGlobalState(A.clippingPlanes,j),fo(N,it,j),Kt.updateMultisampleRenderTarget(It),Kt.updateRenderTargetMipmap(It),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let _e=0,Xe=W.length;_e<Xe;_e++){let De=W[_e],{object:Ce,geometry:ln,material:kt,group:pn}=De;if(kt.side===Ye&&Ce.layers.test(j.layers)){let Ee=kt.side;kt.side=We,kt.needsUpdate=!0,kh(Ce,it,j,ln,kt,pn),kt.side=Ee,kt.needsUpdate=!0,Gt=!0}}Gt===!0&&(Kt.updateMultisampleRenderTarget(It),Kt.updateRenderTargetMipmap(It))}A.setRenderTarget(Pt,Ut,Yt),A.setClearColor(Y,et),xe!==void 0&&(j.viewport=xe),A.toneMapping=ae}function fo(N,W,it){let j=W.isScene===!0?W.overrideMaterial:null;for(let nt=0,It=N.length;nt<It;nt++){let Ht=N[nt],{object:Pt,geometry:Ut,group:Yt}=Ht,ae=Ht.material;ae.allowOverride===!0&&j!==null&&(ae=j),Pt.layers.test(it.layers)&&kh(Pt,W,it,Ut,ae,Yt)}}function kh(N,W,it,j,nt,It){C!==null&&nt.isNodeMaterial&&C.setObject(N,nt),N.onBeforeRender(A,W,it,j,nt,It),N.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),nt.onBeforeRender(A,W,it,j,N,It),nt.transparent===!0&&nt.side===Ye&&nt.forceSinglePass===!1?(nt.side=We,nt.needsUpdate=!0,A.renderBufferDirect(it,W,j,nt,N,It),nt.side=Vi,nt.needsUpdate=!0,A.renderBufferDirect(it,W,j,nt,N,It),nt.side=Ye):A.renderBufferDirect(it,W,j,nt,N,It),N.onAfterRender(A,W,it,j,nt,It)}function Vh(N){let W=0;for(let it of N)it.texture!==null&&W++;return W}function er(N,W,it){W.isScene!==!0&&(W=Vt);let j=qt.get(N),nt=S.state.lights,It=S.state.shadowsArray,Ht=nt.state.version,Pt=lt.getParameters(N,nt.state,It,W,it,S.state.lightProbeGridArray),Ut=lt.getProgramCacheKey(Pt),Yt=j.programs;j.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;let ae=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;j.envMap=F.get(N.envMap||j.environment,ae),j.envMapRotation=j.environment!==null&&N.envMap===null?W.environmentRotation:N.envMapRotation,Yt===void 0&&(N.addEventListener("dispose",Re),Yt=new Map,j.programs=Yt,j.programVariants=new Map);let xe=Yt.get(Ut);if(xe!==void 0){if(j.currentProgram===xe&&j.lightsStateVersion===Ht)return Xh(N,Pt),xe}else Pt.uniforms=lt.getUniforms(N),C!==null&&N.isNodeMaterial&&C.build(N,it,Pt),N.onBeforeCompile(Pt,A),xe=lt.acquireProgram(Pt,Ut),Yt.set(Ut,xe),j.uniforms=Pt.uniforms;let Gt=j.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Gt.clippingPlanes=J.uniform),Xh(N,Pt),j.needsLights=Vd(N),j.lightsStateVersion=Ht,j.needsLights&&(Gt.ambientLightColor.value=nt.state.ambient,Gt.lightProbe.value=nt.state.probe,Gt.sunLights.value=nt.state.sun,Gt.sunLightShadows.value=nt.state.sunShadow,Gt.directionalLights.value=nt.state.directional,Gt.directionalLightShadows.value=nt.state.directionalShadow,Gt.spotLights.value=nt.state.spot,Gt.spotLightShadows.value=nt.state.spotShadow,Gt.rectAreaLights.value=nt.state.rectArea,Gt.ltc_1.value=nt.state.rectAreaLTC1,Gt.ltc_2.value=nt.state.rectAreaLTC2,Gt.pointLights.value=nt.state.point,Gt.pointLightShadows.value=nt.state.pointShadow,Gt.hemisphereLights.value=nt.state.hemi,Gt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Gt.sunShadowCascade.value=nt.state.sunShadowCascade,Gt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Gt.spotLightMatrix.value=nt.state.spotLightMatrix,Gt.spotLightMap.value=nt.state.spotLightMap,Gt.pointShadowMatrix.value=nt.state.pointShadowMatrix),j.numLightProbeGrids=Vh(S.state.lightProbeGridArray),j.currentProgram=xe,j.uniformsList=null,xe}function Hd(N,W,it,j,nt){let It=qt.get(N),Ht=It.currentProgram.id+","+j+","+nt,Pt=It.programVariants.get(Ht);return Pt===void 0?(Pt=er(N,W,it),It.programVariants.set(Ht,Pt)):(It.currentProgram=Pt,It.uniformsList=null,It.outputColorSpace=j,It.toneMapping=nt),Pt}function Wh(N){if(N.uniformsList===null){let W=N.currentProgram.getUniforms();N.uniformsList=Zs.seqWithValue(W.seq,N.uniforms)}return N.uniformsList}function Xh(N,W){let it=qt.get(N);it.outputColorSpace=W.outputColorSpace,it.batching=W.batching,it.batchingColor=W.batchingColor,it.instancing=W.instancing,it.instancingColor=W.instancingColor,it.instancingMorph=W.instancingMorph,it.skinning=W.skinning,it.morphTargets=W.morphTargets,it.morphNormals=W.morphNormals,it.morphColors=W.morphColors,it.morphTargetsCount=W.morphTargetsCount,it.numClippingPlanes=W.numClippingPlanes,it.numIntersection=W.numClipIntersection,it.vertexAlphas=W.vertexAlphas,it.vertexTangents=W.vertexTangents,it.toneMapping=W.toneMapping}function Gd(N,W,it,j,nt){W.isScene!==!0&&(W=Vt),Kt.resetTextureUnits();let It=W.fog,Ht=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,Pt=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ye.workingColorSpace,Ut=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Yt=F.get(j.envMap||Ht,Ut),ae=j.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,xe=!!it.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Gt=!!it.morphAttributes.position,_e=!!it.morphAttributes.normal,Xe=!!it.morphAttributes.color,De=Un;j.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(De=A.toneMapping);let Ce=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,ln=Ce!==void 0?Ce.length:0,kt=qt.get(j),pn=S.state.lights;if(Mt===!0&&(ht===!0||N!==z)){let He=N===z&&j.id===k;J.setState(j,N,He)}let Ee=!1,$i=!1;j.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==pn.state.version||nt.isBatchedMesh&&kt.batching===!1||!nt.isBatchedMesh&&kt.batching===!0||nt.isBatchedMesh&&kt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&kt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&kt.instancing===!1||!nt.isInstancedMesh&&kt.instancing===!0||nt.isSkinnedMesh&&kt.skinning===!1||!nt.isSkinnedMesh&&kt.skinning===!0||nt.isInstancedMesh&&kt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&kt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&kt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&kt.instancingMorph===!1&&nt.morphTexture!==null||kt.envMap!==Yt||j.fog===!0&&kt.fog!==It||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==J.numPlanes||kt.numIntersection!==J.numIntersection)||kt.vertexAlphas!==ae||kt.vertexTangents!==xe||kt.morphTargets!==Gt||kt.morphNormals!==_e||kt.morphColors!==Xe||kt.morphTargetsCount!==ln||kt.numLightProbeGrids!==Vh(S.state.lightProbeGridArray)?Ee=!0:(kt.outputColorSpace!==Pt||kt.toneMapping!==De)&&($i=!0):(Ee=!0,kt.__version=j.version);let cn=kt.currentProgram;(Ee===!0||$i===!0)&&(cn=$i===!0?Hd(j,W,nt,Pt,De):er(j,W,nt),C&&j.isNodeMaterial&&C.onUpdateProgram(j,cn,kt));let po=!1,Ai=!1,Ji=!1,Se=cn.getUniforms(),on=kt.uniforms;if(Et.useProgram(cn.program)&&(po=!0,Ai=!0,Ji=!0),j.id!==k&&(k=j.id,Ai=!0),po||z!==N){Et.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Se.setValue(V,"projectionMatrix",N.projectionMatrix),Se.setValue(V,"viewMatrix",N.matrixWorldInverse);let en=Se.map.cameraPosition;en!==void 0&&en.setValue(V,Ft.setFromMatrixPosition(N.matrixWorld)),$t.logarithmicDepthBuffer&&Se.setValue(V,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Se.setValue(V,"isOrthographic",N.isOrthographicCamera===!0),z!==N&&(z=N,Ai=!0,Ji=!0)}if(kt.needsLights&&(pn.state.sunShadowMap.length>0&&Se.setValue(V,"sunShadowMap",pn.state.sunShadowMap,Kt),pn.state.directionalShadowMap.length>0&&Se.setValue(V,"directionalShadowMap",pn.state.directionalShadowMap,Kt),pn.state.spotShadowMap.length>0&&Se.setValue(V,"spotShadowMap",pn.state.spotShadowMap,Kt),pn.state.pointShadowMap.length>0&&Se.setValue(V,"pointShadowMap",pn.state.pointShadowMap,Kt)),nt.isSkinnedMesh){Se.setOptional(V,nt,"bindMatrix"),Se.setOptional(V,nt,"bindMatrixInverse");let He=nt.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Se.setValue(V,"boneTexture",He.boneTexture,Kt))}nt.isBatchedMesh&&(Se.setOptional(V,nt,"batchingTexture"),Se.setValue(V,"batchingTexture",nt._matricesTexture,Kt),Se.setOptional(V,nt,"batchingIdTexture"),Se.setValue(V,"batchingIdTexture",nt._indirectTexture,Kt),Se.setOptional(V,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Se.setValue(V,"batchingColorTexture",nt._colorsTexture,Kt));let Hn=it.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&K.update(nt,it,cn),(Ai||kt.receiveShadow!==nt.receiveShadow)&&(kt.receiveShadow=nt.receiveShadow,Se.setValue(V,"receiveShadow",nt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(on.envMapIntensity.value=W.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=J_()),Ai){if(Se.setValue(V,"toneMappingExposure",A.toneMappingExposure),kt.needsLights&&kd(on,Ji),It&&j.fog===!0&&Rt.refreshFogUniforms(on,It),Rt.refreshMaterialUniforms(on,j,st,ft,S.state.transmissionRenderTarget[N.id]),kt.needsLights&&kt.numLightProbeGrids>0){let He=v,en=0;for(let oi of S.state.lightProbeGridArray)oi.texture!==null&&(He.textures[en]=oi.texture,He.min[en]=oi.boundingBox.min,He.max[en]=oi.boundingBox.max,He.resolution[en]=oi.resolution,en++);for(let oi in He)He[oi].length=en;on.probesSH.value=He.textures,on.probesMin.value=He.min,on.probesMax.value=He.max,on.probesResolution.value=He.resolution}Zs.upload(V,Wh(kt),on,Kt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Zs.upload(V,Wh(kt),on,Kt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Se.setValue(V,"center",nt.center),Se.setValue(V,"modelViewMatrix",nt.modelViewMatrix),Se.setValue(V,"normalMatrix",nt.normalMatrix),Se.setValue(V,"modelMatrix",nt.matrixWorld),j.uniformsGroups!==void 0){let He=j.uniformsGroups;for(let en=0,oi=He.length;en<oi;en++){let Yh=He[en];Lt.update(Yh,cn),Lt.bind(Yh,cn)}}return cn}function kd(N,W){N.ambientLightColor.needsUpdate=W,N.lightProbe.needsUpdate=W,N.sunLights.needsUpdate=W,N.sunLightShadows.needsUpdate=W,N.directionalLights.needsUpdate=W,N.directionalLightShadows.needsUpdate=W,N.pointLights.needsUpdate=W,N.pointLightShadows.needsUpdate=W,N.spotLights.needsUpdate=W,N.spotLightShadows.needsUpdate=W,N.rectAreaLights.needsUpdate=W,N.hemisphereLights.needsUpdate=W}function Vd(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(N,W,it){let j=qt.get(N);j.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),qt.get(N.texture).__webglTexture=W,qt.get(N.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:it,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,W){let it=qt.get(N);it.__webglFramebuffer=W,it.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(N,W=0,it=0){X=N,U=W,B=it;let j=null,nt=!1,It=!1;if(N){let Pt=qt.get(N);if(Pt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(V.FRAMEBUFFER,Pt.__webglFramebuffer),O.copy(N.viewport),Z.copy(N.scissor),ct=N.scissorTest,Et.viewport(O),Et.scissor(Z),Et.setScissorTest(ct),k=-1;return}else if(Pt.__webglFramebuffer===void 0)Kt.setupRenderTarget(N);else if(Pt.__hasExternalTextures)Kt.rebindTextures(N,qt.get(N.texture).__webglTexture,qt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ae=N.depthTexture;if(Pt.__boundDepthTexture!==ae){if(ae!==null&&qt.has(ae)&&(N.width!==ae.image.width||N.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(N)}}let Ut=N.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(It=!0);let Yt=qt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Yt[W])?j=Yt[W][it]:j=Yt[W],nt=!0):N.samples>0&&Kt.useMultisampledRTT(N)===!1?j=qt.get(N).__webglMultisampledFramebuffer:Array.isArray(Yt)?j=Yt[it]:j=Yt,O.copy(N.viewport),Z.copy(N.scissor),ct=N.scissorTest}else O.copy(At).multiplyScalar(st).floor(),Z.copy(Tt).multiplyScalar(st).floor(),ct=Bt;if(it!==0&&(j=R),Et.bindFramebuffer(V.FRAMEBUFFER,j)&&Et.drawBuffers(N,j),Et.viewport(O),Et.scissor(Z),Et.setScissorTest(ct),nt){let Pt=qt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pt.__webglTexture,it)}else if(It){let Pt=W;for(let Ut=0;Ut<N.textures.length;Ut++){let Yt=qt.get(N.textures[Ut]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ut,Yt.__webglTexture,it,Pt)}}else if(N!==null&&it!==0){let Pt=qt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,it)}k=-1};function qh(N){let W=qt.get(N);return(W.__readFormat!==N.format||W.__readType!==N.type)&&(W.__readFormat=N.format,W.__readType=N.type,W.__formatReadable=$t.textureFormatReadable(N.format),W.__typeReadable=$t.textureTypeReadable(N.type)),W}this.readRenderTargetPixels=function(N,W,it,j,nt,It,Ht,Pt=0){if(!(N&&N.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=qt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht],Array.isArray(Ut)&&(Ut=Ut[0])),Ut){Et.bindFramebuffer(V.FRAMEBUFFER,Ut);try{let Yt=N.textures[Pt],ae=Yt.format,xe=Yt.type;N.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pt);let Gt=qh(Yt);if(Gt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=N.width-j&&it>=0&&it<=N.height-nt&&V.readPixels(W,it,j,nt,pt.convert(ae),pt.convert(xe),It)}finally{let Yt=X!==null?qt.get(X).__webglFramebuffer:null;Et.bindFramebuffer(V.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(N,W,it,j,nt,It,Ht,Pt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=qt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht],Array.isArray(Ut)&&(Ut=Ut[0])),Ut)if(W>=0&&W<=N.width-j&&it>=0&&it<=N.height-nt){Et.bindFramebuffer(V.FRAMEBUFFER,Ut);let Yt=N.textures[Pt],ae=Yt.format,xe=Yt.type;N.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pt);let Gt=qh(Yt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,_e),V.bufferData(V.PIXEL_PACK_BUFFER,It.byteLength,V.STREAM_READ),V.readPixels(W,it,j,nt,pt.convert(ae),pt.convert(xe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Xe=X!==null?qt.get(X).__webglFramebuffer:null;Et.bindFramebuffer(V.FRAMEBUFFER,Xe);let De=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await pf(V,De,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,_e),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,It),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(_e),V.deleteSync(De),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,W=null,it=0){let j=Math.pow(2,-it),nt=Math.floor(N.image.width*j),It=Math.floor(N.image.height*j),Ht=W!==null?W.x:0,Pt=W!==null?W.y:0;Kt.setTexture2D(N,0),V.copyTexSubImage2D(V.TEXTURE_2D,it,0,0,Ht,Pt,nt,It),Et.unbindTexture()},this.copyTextureToTexture=function(N,W,it=null,j=null,nt=0,It=0){let Ht,Pt,Ut,Yt,ae,xe,Gt,_e,Xe,De=N.isCompressedTexture?N.mipmaps[It]:N.image;if(it!==null)Ht=it.max.x-it.min.x,Pt=it.max.y-it.min.y,Ut=it.isBox3?it.max.z-it.min.z:1,Yt=it.min.x,ae=it.min.y,xe=it.isBox3?it.min.z:0;else{let Se=Math.pow(2,-nt);Ht=Math.floor(De.width*Se),Pt=Math.floor(De.height*Se),N.isDataArrayTexture?Ut=De.depth:N.isData3DTexture?Ut=Math.floor(De.depth*Se):Ut=1,Yt=0,ae=0,xe=0}j!==null?(Gt=j.x,_e=j.y,Xe=j.z):(Gt=0,_e=0,Xe=0);let Ce=pt.convert(W.format),ln=pt.convert(W.type),kt;W.isData3DTexture?(Kt.setTexture3D(W,0),kt=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Kt.setTexture2DArray(W,0),kt=V.TEXTURE_2D_ARRAY):(Kt.setTexture2D(W,0),kt=V.TEXTURE_2D),Et.activeTexture(V.TEXTURE0),Et.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),Et.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Et.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let pn=Et.getParameter(V.UNPACK_ROW_LENGTH),Ee=Et.getParameter(V.UNPACK_IMAGE_HEIGHT),$i=Et.getParameter(V.UNPACK_SKIP_PIXELS),cn=Et.getParameter(V.UNPACK_SKIP_ROWS),po=Et.getParameter(V.UNPACK_SKIP_IMAGES);Et.pixelStorei(V.UNPACK_ROW_LENGTH,De.width),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,De.height),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,Yt),Et.pixelStorei(V.UNPACK_SKIP_ROWS,ae),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,xe);let Ai=N.isDataArrayTexture||N.isData3DTexture,Ji=W.isDataArrayTexture||W.isData3DTexture;if(N.isDepthTexture){let Se=qt.get(N),on=qt.get(W),Hn=qt.get(Se.__renderTarget),He=qt.get(on.__renderTarget);Et.bindFramebuffer(V.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let en=0;en<Ut;en++)Ai&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(N).__webglTexture,nt,xe+en),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(W).__webglTexture,It,Xe+en)),V.blitFramebuffer(Yt,ae,Yt+Ht,ae+Pt,Gt,_e,Gt+Ht,_e+Pt,V.DEPTH_BUFFER_BIT,V.NEAREST);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(nt!==0||N.isRenderTargetTexture||qt.has(N)){let Se=qt.get(N),on=qt.get(W);Et.bindFramebuffer(V.READ_FRAMEBUFFER,w),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,L);for(let Hn=0;Hn<Ut;Hn++)Ai?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Se.__webglTexture,nt,xe+Hn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Se.__webglTexture,nt),Ji?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,on.__webglTexture,It,Xe+Hn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,on.__webglTexture,It),nt!==0?V.blitFramebuffer(Yt,ae,Yt+Ht,ae+Pt,Gt,_e,Gt+Ht,_e+Pt,V.COLOR_BUFFER_BIT,V.NEAREST):Ji?V.copyTexSubImage3D(kt,It,Gt,_e,Xe+Hn,Yt,ae,Ht,Pt):V.copyTexSubImage2D(kt,It,Gt,_e,Yt,ae,Ht,Pt);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ji?N.isDataTexture||N.isData3DTexture?V.texSubImage3D(kt,It,Gt,_e,Xe,Ht,Pt,Ut,Ce,ln,De.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(kt,It,Gt,_e,Xe,Ht,Pt,Ut,Ce,De.data):V.texSubImage3D(kt,It,Gt,_e,Xe,Ht,Pt,Ut,Ce,ln,De):N.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,It,Gt,_e,Ht,Pt,Ce,ln,De.data):N.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,It,Gt,_e,De.width,De.height,Ce,De.data):V.texSubImage2D(V.TEXTURE_2D,It,Gt,_e,Ht,Pt,Ce,ln,De);Et.pixelStorei(V.UNPACK_ROW_LENGTH,pn),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ee),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,$i),Et.pixelStorei(V.UNPACK_SKIP_ROWS,cn),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,po),It===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(kt),Et.unbindTexture()},this.initRenderTarget=function(N){qt.get(N).__webglFramebuffer===void 0&&Kt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Kt.setTextureCube(N,0):N.isData3DTexture?Kt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Kt.setTexture2DArray(N,0):Kt.setTexture2D(N,0),Et.unbindTexture()},this.resetState=function(){U=0,B=0,X=null,Et.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var D={bg:462899,navy:661056,n2:990546,n3:1253722,n4:1715576,royal:1983704,r2:3365104,white:16054015,black:329485},Ie='"Familjen Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif',Le='"IBM Plex Mono", ui-monospace, Menlo, monospace',Pn=(i,t,e)=>Math.min(e,Math.max(t,i)),bt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Me(i){return new Qt(D.navy).lerp(new Qt(D.royal),Pn(i,0,1)).getHex()}var ue=class{constructor(){this.fills=new Map,this.lines=new Map}_fill(t,e){let s=(t.index?t.toNonIndexed():t).attributes.position.array;this.fills.has(e)||this.fills.set(e,[]),this.fills.get(e).push(s)}_lines(t,e){this.lines.has(e)||this.lines.set(e,[]),this.lines.get(e).push(t)}solid(t,e,n=.85,s=28){return e!=null&&this._fill(t,e),n>0&&this._lines(new Fi(t,s).attributes.position.array,n),this}fill(t,e){return this._fill(t,e),this}edges(t,e=.85,n=28){return this._lines(new Fi(t,n).attributes.position.array,e),this}box(t,e,n,s,r,o,a,l=.85,c=0){let h=new Pe(t,e,n);return c&&h.rotateY(c),h.translate(s,r,o),this.solid(h,a,l)}seg(t,e=.6){return this._lines(new Float32Array(t),e),this}poly(t,e=.6,n=!1){let s=[];for(let r=0;r<t.length-1;r++)s.push(...t[r],...t[r+1]);return n&&t.length>2&&s.push(...t[t.length-1],...t[0]),this.seg(s,e)}prism(t,e,n,s,r=.85,o=0,a=.22){let l=new yn(t.map(([h,u])=>new xt(h,-u))),c=new gi(l,{depth:n-e,bevelEnabled:!1,curveSegments:12});if(c.rotateX(-Math.PI/2),c.translate(0,e,0),this.solid(c,s,r,30),o>0)for(let h=e+o;h<n-.5;h+=o){let u=t.map(([f,d])=>[f,h,d]);this.poly(u,a,!0)}return this}build(t=!0){let e=new le;for(let[n,s]of this.fills){let r=s.reduce((h,u)=>h+u.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new ve;l.setAttribute("position",new sn(o,3)),l.computeBoundingSphere();let c=new he({color:n,fog:t,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,side:Ye});e.add(new Jt(l,c))}for(let[n,s]of this.lines){let r=s.reduce((h,u)=>h+u.length,0),o=new Float32Array(r),a=0;for(let h of s)o.set(h,a),a+=h.length;let l=new ve;l.setAttribute("position",new sn(o,3)),l.computeBoundingSphere();let c=new On({color:D.white,transparent:n<1,opacity:n,fog:t,depthWrite:!1});e.add(new ei(l,c))}return e}};function Ne(i,t,e,{repeat:n,aniso:s=8}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new Rr(r);return a.colorSpace=an,a.anisotropy=s,id.push(()=>{o.clearRect(0,0,i,t),e(o,i,t),a.needsUpdate=!0}),n&&(a.wrapS=a.wrapT=Ps,a.repeat.set(n[0],n[1])),a.userData={canvas:r,ctx:o},a}var id=[];typeof document<"u"&&document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{for(let i of id.splice(0))i()});var _t=(i,t=1)=>`rgba(${i>>16&255},${i>>8&255},${i&255},${t})`;function sd(i,t,e,n=D.navy){return Ne(512,512,(s,r,o)=>{s.fillStyle=_t(n),s.fillRect(0,0,r,o);let a=5,l=r/a;s.strokeStyle="rgba(244,246,255,.10)",s.lineWidth=2;for(let c=1;c<a;c++)s.beginPath(),s.moveTo(c*l,0),s.lineTo(c*l,o),s.moveTo(0,c*l),s.lineTo(r,c*l),s.stroke();s.strokeStyle="rgba(244,246,255,.26)",s.lineWidth=3,s.beginPath(),s.moveTo(1.5,0),s.lineTo(1.5,o),s.moveTo(0,1.5),s.lineTo(r,1.5),s.stroke()},{repeat:[t,e],aniso:16})}var Zt={HW:1.8,H:3,AZ:-12,END:-16.3,BZ:-13.4,BZD:-14.9,E0:7,RISE:6.15,SLOPE:Math.tan(Math.PI/6),CUT_Z:-6,TX:22.8,TY:-5,TZ:0};Zt.E1=Zt.E0+Zt.RISE/Zt.SLOPE;Zt.TOP=Zt.E1+2;Zt.TZ=9+Zt.E1;Zt.WELL0=Zt.E0+(Zt.TY*-1-2.6)/Zt.SLOPE;var rd=i=>new G(i.z+Zt.TX,i.y+Zt.TY,-i.x+Zt.TZ),od=i=>new G(i.z,i.y,-i.x),ad=i=>new G(Zt.TZ-i.z,i.y-Zt.TY,i.x-Zt.TX);function ld(){return{x0:Zt.END+Zt.TX,x1:Zt.AZ+Zt.TX,z0:Zt.TZ-Zt.TOP,z1:Zt.TZ-Zt.WELL0}}function Th(i){let e=n=>n>11?n:.55*Math.log1p(Math.exp(n/.55));return Zt.SLOPE*(e(i-Zt.E0)-e(i-Zt.E1))}function bh(i,t,e){let n=Ne(Math.round(i*300),Math.round(t*300),e,{aniso:8});return new Jt(new me(i,t),new he({map:n,fog:!1}))}function Eh(i,t,e){return(n,s,r)=>{n.fillStyle=_t(D.royal),n.fillRect(0,0,s,r),n.strokeStyle=_t(D.white,.9),n.lineWidth=Math.max(3,r*.025),n.strokeRect(r*.05,r*.05,s-r*.1,r-r*.1),n.fillStyle=_t(D.white),n.textBaseline="middle";let o=e==="right"?s-r*.62:r*.62,a=r/2,l=r*.28;n.beginPath(),e==="right"?(n.moveTo(o-l,a-l*.36),n.lineTo(o,a-l*.36),n.lineTo(o,a-l*.8),n.lineTo(o+l*.9,a),n.lineTo(o,a+l*.8),n.lineTo(o,a+l*.36),n.lineTo(o-l,a+l*.36)):(n.moveTo(o-l*.36,a+l),n.lineTo(o-l*.36,a),n.lineTo(o-l*.8,a),n.lineTo(o,a-l*.9),n.lineTo(o+l*.8,a),n.lineTo(o+l*.36,a),n.lineTo(o+l*.36,a+l)),n.closePath(),n.fill();let c=e==="right"?r*.32:r*1.15;n.font=`600 ${Math.round(r*.36)}px ${Ie}`,n.textAlign="left",n.fillText(i,c,r*.42),n.font=`500 ${Math.round(r*.16)}px ${Le}`,n.fillStyle=_t(D.white,.78),n.fillText(t.toUpperCase(),c,r*.76)}}function Cl(i){let{HW:t,H:e,AZ:n,END:s,BZ:r,BZD:o,E0:a,E1:l,TOP:c,RISE:h,SLOPE:u}=Zt,f=new le,d=new ue,m=i?c+.05:8.2,y=D.n2,g=D.n3,p=D.navy,_=s,M=n,v=(_+M)/2,E=M-_;d.box(2*t+.2,.1,-s+.2,0,-.05,s/2+.1-.1,p,0);{let z=i?a+.1:m;d.box(z-t+.1,.1,E+.2,(t+z)/2,-.05,v,p,0)}let S=[];for(let z=0;z>=s;z-=1.2)S.push(-t,.012,z,t,.012,z);for(let z=-t+1.2;z<t;z+=1.2)S.push(z,.012,0,z,.012,s);for(let z=t;z<=Math.min(m,a);z+=1.2)S.push(z,.012,_,z,.012,M);for(let z of[_+1.2,_+2.4,_+3.6])S.push(t,.012,z,Math.min(m,a),.012,z);d.seg(S,.12),d.box(.3,.03,11.4,0,.03,-5.7,D.royal,0);let x=[],T=[[0,0],[0,-11.4],[.15,-12.4],[.7,-13.1],[1.6,r],[Math.min(m,a-.4),r]];for(let z of[-.15,.15])for(let O=0;O<T.length-1;O++){let[Z,ct]=T[O],[Y,et]=T[O+1],ot=Y-Z,ft=et-ct,st=Math.hypot(ot,ft),St=-ft/st*z,Ot=ot/st*z;x.push(Z+St,.048,ct+Ot,Y+St,.048,et+Ot)}d.seg(x,.55);{let z=T.slice(1);for(let O=0;O<z.length-1;O++){let[Z,ct]=z[O],[Y,et]=z[O+1],ot=(Z+Y)/2,ft=(ct+et)/2,st=Math.hypot(Y-Z,et-ct),St=Math.atan2(Y-Z,et-ct),Ot=new Pe(.3,.03,st+.02);Ot.rotateY(St),Ot.translate(ot,.03,ft),d.fill(Ot,D.royal)}}{let z=[];for(let O=-.4;O>-11.2;O-=.6)for(let Z of[-.08,.08])z.push(Z-.03,.05,O,Z+.03,.05,O);for(let O=1.9;O<Math.min(m,a-.5);O+=.6)for(let Z of[r-.08,r+.08])z.push(O,.05,Z-.03,O,.05,Z+.03);d.seg(z,.6)}let P=(z,O,Z,ct,Y,et)=>{let ot=Math.hypot(Z-z,ct-O),ft=new Pe(ot+.2,et-Y,.1);ft.rotateY(-Math.atan2(ct-O,Z-z)),ft.translate((z+Z)/2,(Y+et)/2,(O+ct)/2),d.fill(ft,y)},A=.05;P(-t-A,0,-t-A,s-.05,-.1,e+.1),P(t+A,0,t+A,n-A,-.1,e+.1),P(-t-.1,s-A,m,s-A,-.1,i?h-.01:e+.1),P(t,n+A,m,n+A,-.1,i?h-.01:e+.1),i?(P(-t-.1,A,t+.1,A,-.1,e+.1),P(m,_-.1,m,M+.1,-.1,h)):P(m,_,m,M,-.1,e+.1);let b=[],C=[],R=(z,O,Z,ct,Y)=>{let et=Math.hypot(Z-z,ct-O),ot=(Z-z)/et,ft=(ct-O)/et,st=Y[0]*.002,St=Y[1]*.002;for(let At of[.12,1,2.62])b.push(z+st,At,O+St,Z+st,At,ct+St);for(let At=1.2;At<et-.1;At+=2.4)b.push(z+ot*At+st,.12,O+ft*At+St,z+ot*At+st,2.62,O+ft*At+St);let Ot=new Pe(et,.14,.01);Ot.rotateY(-Math.atan2(ct-O,Z-z)),Ot.translate((z+Z)/2+Y[0]*.006,2.74,(O+ct)/2+Y[1]*.006),C.push(Ot)};R(-t,-.05,-t,s,[1,0]),R(t,-.05,t,n,[-1,0]),R(-t,s,Math.min(m,a-.6),s,[0,1]),R(t,n,Math.min(m,a-.6),n,[0,-1]),d.seg(b,.26);for(let z of C)d.fill(z,D.royal);let w=[];for(let[z,O,Z]of[[-t+.003,-3.4,1],[-t+.003,-8.2,1],[t-.003,-5.8,-1]]){let ct=[z,1.15,O-.55],Y=[z,2.35,O-.55],et=[z,2.35,O+.55],ot=[z,1.15,O+.55];w.push(...ct,...Y,...Y,...et,...et,...ot,...ot,...ct);let ft=.06;w.push(z,1.15+ft,O-.55+ft,z,2.35-ft,O-.55+ft,z,2.35-ft,O-.55+ft,z,2.35-ft,O+.55-ft,z,2.35-ft,O+.55-ft,z,1.15+ft,O+.55-ft,z,1.15+ft,O+.55-ft,z,1.15+ft,O-.55+ft)}d.seg(w,.6),d.box(2*t+.3,.1,-s+.3,0,e+.05,s/2,g,0);let L=i?a+.4/u+.02:m;d.box(L-t+.1,.1,E+.2,(t+L)/2,e+.05,v,g,0);let U=[];for(let z=-1.2;z>s;z-=2.4)U.push(-t,e-.003,z,t,e-.003,z);for(let z=t+1.2;z<L;z+=2.4)U.push(z,e-.003,_,z,e-.003,M);d.seg(U,.15);for(let z of[-.65,.65])d.box(.12,.04,-s-1.6,z,e-.02,s/2-.2,Me(.78),.9);for(let z of[r+.65,o-.65])d.box(L-t-1,.04,.12,(t+.6+L)/2,e-.02,z,Me(.78),.9);let B=bh(2.6,.5,Eh("Track 7","Bullet Train \xB7 Platform","up"));B.position.set(0,2.55,-4.17),f.add(B),d.seg([-.9,2.8,-4.2,-.9,e,-4.2,.9,2.8,-4.2,.9,e,-4.2],.7),d.box(2.66,.56,.04,0,2.55,-4.23,D.black,.8);let X=bh(2.4,1,Eh("Track 7","Bullet Train","right"));X.position.set(-.1,1.85,s+.06),f.add(X),d.box(2.48,1.08,.04,-.1,1.85,s+.025,D.black,.8);let k=null;if(i){let z=Math.atan(u),O=(l-a)/Math.cos(z),Z=(a+l)/2,ct=h/2,Y=(ht,dt,Ft,Ct,Vt,zt)=>{let Xt=new Pe(O+.4,dt,ht);Xt.rotateZ(z),Xt.translate(Z+Math.sin(z)*Ct,ct-Math.cos(z)*Ct,Ft),d.solid(Xt,Vt,zt)};Y(E,.2,v,.5,D.n2,.55),d.box(a-t+.02,.04,E,(t+a)/2,.02,v,p,0),d.box(c-l+.05,.12,E,(l+c)/2,h-.06,v,D.n3,.6);let et=(ht,dt)=>Th(ht)+dt;for(let ht of[r,o]){Y(1.04,.3,ht,.42,D.n3,.5);for(let Vt of[-1,1])Y(.09,.1,ht+Vt*.62,.02,D.n4,.6);Y(.24,.16,ht+(ht===r?-.74:.74),.04,D.n3,.5),Y(.8,.16,ht+(ht===r?1:-1),.04,D.n3,.5),d.box(.7,.05,1.04,a-.35,.03,ht,D.n4,.75),d.box(.7,.05,1.04,l+.35,h+.01,ht,D.n4,.75);{let Vt=[];for(let zt=-5;zt<=5;zt++){let Xt=ht+zt*.09;Vt.push(a-.7,.06,Xt,a,.06,Xt,l,h+.04,Xt,l+.7,h+.04,Xt)}d.seg(Vt,.35)}for(let Vt of[-1,1]){let zt=ht+Vt*.62,Xt=[],V=[];for(let $t=a-.9;$t<=l+.9;$t+=.25)Xt.push([$t,et($t,.98),zt]),V.push([$t,et($t,.12),zt]);d.poly(Xt,.95),d.poly(Xt.map(([$t,Et,Te])=>[$t,Et-.06,Te]),.5),d.poly(V,.6);for(let[$t,Et]of[[a-.9,-1],[l+.9,1]]){let Te=[];for(let qt=0;qt<=10;qt++){let Kt=qt/10*Math.PI;Te.push([$t+Et*Math.sin(Kt)*.32,et($t,.98)-.43+Math.cos(Kt)*.43,zt])}d.poly(Te,.95)}let ge=[];for(let $t=a-.4;$t<=l+.5;$t+=1.2)ge.push($t,et($t,.12),zt,$t,et($t,.92),zt);d.seg(ge,.28);let ne=[];for(let $t=a+.6;$t<=l;$t+=2.4)ne.push($t,et($t,.3),zt,$t+.5,et($t+.5,.8),zt);d.seg(ne,.18)}let dt=[],Ft=a-1.4,Ct=ht===r;for(let Vt of[0,1]){let zt=Ft-Vt*.5,Xt=Ct?zt+.25:zt-.25,V=Ct?zt-.15:zt+.15;dt.push(V,.05,ht-.2,Xt,.05,ht,Xt,.05,ht,V,.05,ht+.2)}d.seg(dt,.8)}let ot=Zt.WELL0,ft=L,st=e,St=(ot-ft)/Math.cos(z);{let ht=new Pe(St+.1,.1,E+.2);ht.rotateZ(z),ht.translate((ft+ot)/2,(st+h-1.15)/2+.05,v),d.fill(ht,g)}d.seg([ot,h-1.15,_,ot,h-1.15,M,ot,h-1.15,_,ot,h+.01,_,ot,h-1.15,M,ot,h+.01,M],.7);{let ht=new Pe(.1,1.25,E+.2);ht.translate(ot,h-.57,v),d.fill(ht,D.n3)}for(let ht of[r+.65,o-.65]){let dt=new Pe(St-.6,.04,.12);dt.rotateZ(z),dt.translate((ft+ot)/2-.05,(st+h-1.15)/2-.02,ht),d.solid(dt,Me(.78),.9)}for(let ht of[_+.004,M-.004]){let dt=[];for(let Ft=a-.6;Ft<=c;Ft+=.5)dt.push([Ft,Math.min(h-.05,et(Ft,2.2)),ht]);d.poly(dt,.3)}let Ot=h,At=1.1;for(let ht of[_+.05,M-.05]){d.seg([ot,Ot+At,ht,l-.3,Ot+At,ht,ot,Ot+.08,ht,l-.3,Ot+.08,ht],.85);let dt=[];for(let Ct=ot;Ct<=l-.29;Ct+=1.25)dt.push(Ct,Ot,ht,Ct,Ot+At,ht);d.seg(dt,.5);let Ft=[];for(let Ct=ot+.4;Ct<l-.8;Ct+=2.5)Ft.push(Ct,Ot+.3,ht,Ct+.35,Ot+.85,ht);d.seg(Ft,.2)}d.seg([ot-.05,Ot+At,_,ot-.05,Ot+At,M,ot-.05,Ot+.08,_,ot-.05,Ot+.08,M,ot-.05,Ot,v,ot-.05,Ot+At,v],.85);let Tt=bh(1.8,.42,Eh("Track 7","Platform","up"));Tt.position.set(a-1.1,2.62,r),Tt.rotation.y=-Math.PI/2,f.add(Tt),d.box(.03,.48,1.86,a-1.08,2.62,r,D.black,.8),d.seg([a-1.08,2.86,r-.6,a-1.08,e,r-.6,a-1.08,2.86,r+.6,a-1.08,e,r+.6],.7);let Bt=.4,rt=.5,wt=Math.floor((l-a)/Bt)-1,Mt=ht=>{let dt=new ue,Ft=[];for(let Vt=-1;Vt<wt;Vt++){let zt=a+Vt*Bt,Xt=(zt-a)*u,V=zt+Bt;for(let ge of[ht-rt,ht+rt])Ft.push(zt,Xt,ge,V,Xt,ge,V,Xt,ge,V,Xt+Bt*u,ge);Ft.push(zt,Xt,ht-rt,zt,Xt,ht+rt);for(let ge=1;ge<8;ge++){let ne=zt+ge/8*Bt;Ft.push(ne,Xt+.002,ht-rt,ne,Xt+.002,ht+rt)}}dt.seg(Ft,.38);let Ct=dt.build(!1);return f.add(Ct),Ct};k=[Mt(r),Mt(o)]}return f.add(d.build()),{group:f,update(z){if(!k)return;let O=.4,Z=(z*Zt.RIDE%O+O)%O,ct=O-Z;k[0].position.set(Z,Z*Zt.SLOPE,0),k[1].position.set(ct-O,(ct-O)*Zt.SLOPE,0)}}}Zt.RIDE=2.9;var je={W:13,H:13,Z0:-40,Z1:40,BOARD_Z:-39.2,BOARD_Y:7.2,BOARD_W:18,BOARD_H:7.2,GATE_Z:-32};function cd(){let i=new Wn;i.background=new Qt(D.bg),i.fog=new pi(D.bg,60,150);let{W:t,H:e,Z0:n,Z1:s}=je,r=s-n,o=new ue,a=new Jt(new me(2*t,r),new he({map:sd(1,2*t/12,r/12,D.navy)}));a.rotation.x=-Math.PI/2,i.add(a),o.poly([[-t+1.2,.01,n+1.2],[t-1.2,.01,n+1.2],[t-1.2,.01,s-1.2],[-t+1.2,.01,s-1.2]],.35,!0),o.poly([[-2.4,.01,n+4],[2.4,.01,n+4],[2.4,.01,s-2],[-2.4,.01,s-2]],.22,!0);for(let p of[-1,1]){let _=new me(r,e);_.rotateY(-p*Math.PI/2),_.translate(p*t,e/2,0),o.fill(_,D.n2);for(let M=n+8;M<s-4;M+=8){let v=p*(t-.02),E=M-2.2,S=M+2.2,x=3.2,T=10.2,P=new me(4.4,T-x);P.rotateY(-p*Math.PI/2),P.translate(v,(x+T)/2,M),o.fill(P,Me(.42)),o.poly([[v,x,E],[v,x,S],[v,T,S],[v,T,E]],.8,!0);for(let A=1;A<4;A++)o.seg([v,x,E+A*1.1,v,T,E+A*1.1],.35);for(let A=x+1.4;A<T;A+=1.4)o.seg([v,A,E,v,A,S],.35)}for(let M=n+4;M<=s-4;M+=8){let v=p*(t-2.6),E=new Je(.85,.95,e-2.4,20,1);E.translate(v,1.2+(e-2.4)/2,M),o.solid(E,D.n3,.85,30);for(let S=0;S<8;S++){let x=S/8*Math.PI*2;o.seg([v+Math.cos(x)*.95,1.2,M+Math.sin(x)*.95,v+Math.cos(x)*.85,e-1.2,M+Math.sin(x)*.85],.28)}o.box(2.3,1.2,2.3,v,.6,M,D.n4,.85),o.box(2.4,.5,2.4,v,e-1,M,D.n4,.85),o.box(2,.3,2,v,e-.6,M,D.n4,.6)}o.box(3.6,1.1,r,p*(t-1.8),e-.05,0,D.n3,.85);for(let M=n;M<s;M+=2)o.seg([p*(t-3.6),e-.6,M,p*(t-3.6),e+.5,M],.25)}let l=t,c=36,h=new me(r,Math.PI,1,c),u=h.attributes.position;for(let p=0;p<u.count;p++){let _=u.getX(p),M=u.getY(p)+Math.PI/2;u.setXYZ(p,Math.cos(M)*l,e+.5+Math.sin(M)*l,_)}o.fill(h,D.n2);for(let p=0;p<=18;p++){let _=p/18*Math.PI,M=Math.cos(_)*l,v=e+.5+Math.sin(_)*l;o.seg([M,v,n,M,v,s],p%3?.18:.4)}for(let p=n;p<=s;p+=3.2){let _=[];for(let M=0;M<=36;M++){let v=M/36*Math.PI;_.push([Math.cos(v)*l,e+.5+Math.sin(v)*l,p])}o.poly(_,Math.round((p-n)/3.2)%5?.18:.45)}for(let p of[n,s]){let _=p<0?1:-1,M=new yn;if(M.moveTo(-t,0),p===n){let b=Zt.HW,C=Zt.H;M.lineTo(-b,0),M.lineTo(-b,C),M.lineTo(b,C),M.lineTo(b,0)}M.lineTo(t,0),M.lineTo(t,e+.5);for(let b=0;b<=36;b++){let C=b/36*Math.PI;M.lineTo(Math.cos(C)*l,e+.5+Math.sin(C)*l)}M.lineTo(-t,0);let v=new zi(M,24);v.translate(0,0,p),o.fill(v,D.n2);let E=8.5,S=13.5,x=p+_*.04,T=new yn;T.moveTo(-E,3.5),T.lineTo(E,3.5),T.lineTo(E,S);for(let b=0;b<=32;b++){let C=b/32*Math.PI;T.lineTo(Math.cos(C)*E,S+Math.sin(C)*E)}let P=new zi(T,24);P.translate(0,0,x),o.fill(P,Me(.5));let A=[[-E,3.5,x],[E,3.5,x],[E,S,x]];for(let b=0;b<=32;b++){let C=b/32*Math.PI;A.push([Math.cos(C)*E,S+Math.sin(C)*E,x])}o.poly(A,.9,!0);for(let b=-E+1.7;b<E;b+=1.7){let C=S+Math.sqrt(Math.max(0,E*E-b*b));o.seg([b,3.5,x,b,C,x],.4)}for(let b=3.5+1.6;b<S+E;b+=1.6){let C=b<=S?E:Math.sqrt(Math.max(0,E*E-(b-S)**2));o.seg([-C,b,x,C,b,x],.4)}for(let b=1;b<8;b++){let C=b/8*Math.PI;o.seg([0,S,x,Math.cos(C)*E,S+Math.sin(C)*E,x],.4)}for(let b of[-8.5,8.5])o.poly([[b-1.6,0,x],[b-1.6,4.2,x],[b+1.6,4.2,x],[b+1.6,0,x]],.7)}for(let p=n+12;p<=s-10;p+=16){let M=e+.5+l;o.seg([0,9.8+1.2,p,0,M-.3,p],.35);for(let[v,E,S]of[[1.6,0,.85],[1.1,.7,.6],[.6,1.2,.5]]){let x=[];for(let T=0;T<=32;T++){let P=T/32*Math.PI*2;x.push([Math.cos(P)*v,9.8+E,p+Math.sin(P)*v])}o.poly(x,S)}for(let v=0;v<8;v++){let E=v/8*Math.PI*2;o.seg([Math.cos(E)*1.6,9.8,p+Math.sin(E)*1.6,0,9.8+1.2,p],.35)}}{let p=n+.16,_=Zt.HW,M=Zt.H;o.poly([[-_,0,p+.13],[-_,M,p+.13],[_,M,p+.13],[_,0,p+.13]],.95),o.poly([[-_-.3,0,p+.13],[-_-.3,M+.3,p+.13],[_+.3,M+.3,p+.13],[_+.3,0,p+.13]],.5),o.box(2*_+.6,.3,.24,0,M+.15,p,D.n4,.6);for(let v of[-1,1])o.box(.3,M,.24,v*(_+.15),M/2,p,D.n4,.6)}for(let p=n+10;p<=s-12;p+=8){let _=t-4.6;o.box(1,1.1,6.2,_,.55,p,D.n4,.8),o.box(1.2,.08,6.4,_,1.14,p,D.n3,.8);let M=[];for(let v=-3;v<=3;v++)M.push(_-.1,1.18,p+v*.9,_-.1,2.5,p+v*.9);o.seg(M,.45),o.seg([_-.1,2.5,p-2.7,_-.1,2.5,p+2.7,_-.1,1.9,p-2.7,_-.1,1.9,p+2.7],.6),o.box(.06,.5,4.2,_-.1,2.85,p,D.royal,.8)}for(let p=n+12;p<=s-10;p+=7)for(let _ of[-.35,.35]){let M=-t+5.2+_,v=Math.sign(_);o.box(.55,.08,4.4,M,.46,p,D.n4,.8),o.box(.08,.5,4.4,M-v*.25,.8,p,D.n4,.8);for(let E of[-2.1,2.1])o.box(.6,.46,.08,M,.23,p+E,D.n3,.7)}{for(let M of[3.2,2.7,1.2]){let v=[];for(let E=0;E<=64;E++){let S=E/64*Math.PI*2;v.push([Math.cos(S)*M,.012,6+Math.sin(S)*M])}o.poly(v,M>3?.5:.35)}let _=[];for(let M=0;M<16;M++){let v=M/16*Math.PI*2,E=M%4?1.9:2.7;_.push(0,.012,6,Math.cos(v)*E,.012,6+Math.sin(v)*E)}o.seg(_,.3)}for(let p of[-1,1]){for(let M=n+4;M<=s-4;M+=8){let v=p*(t-.05);o.box(.12,.7,.34,v,2.7,M+4,D.n4,.7),o.box(.22,.12,.5,v-p*.12,3.1,M+4,Me(.85),.6)}o.box(.08,.9,r-2,p*(t-.06),e-1.6,0,D.n3,.75);let _=[];for(let M=n+1;M<s-1;M+=.6)_.push(p*(t-.11),e-2.05,M,p*(t-.11),e-1.85,M);o.seg(_,.3)}K_(o,t-9.5,22),i.add(o.build());let f=Cl(!1);f.group.position.z=n,i.add(f.group);let d=Q_();d.group.position.set(0,je.BOARD_Y,je.BOARD_Z+.6),i.add(d.group);let m=j_();m.group.position.set(0,je.BOARD_Y+je.BOARD_H/2+2,je.BOARD_Z+.6),i.add(m.group);let y=ty();y.group.position.z=je.GATE_Z,i.add(y.group);function g(p){d.update(p),m.update()}return{scene:i,board:d,gates:y,update:g}}function K_(i,t,e){let n=(s,r)=>{let o=[];for(let a=0;a<8;a++){let l=a/8*Math.PI*2+Math.PI/8;o.push([t+Math.cos(l)*s,r,e+Math.sin(l)*s])}return o};i.prism(n(1.5,0).map(([s,,r])=>[s,r]),0,1.05,D.n4,.8,0),i.prism(n(1.6,0).map(([s,,r])=>[s,r]),1.05,1.15,D.n3,.8,0);for(let s of n(1.45,0))i.seg([s[0],1.15,s[2],s[0],2.6,s[2]],.5);i.prism(n(1.7,0).map(([s,,r])=>[s,r]),2.6,2.9,D.n3,.8,0),i.prism(n(.7,0).map(([s,,r])=>[s,r]),2.9,3.6,D.n4,.8,0),i.poly(n(.71,3.25),.7,!0)}var hd=[];function ud(i){hd=i}function Q_(){let s=103.66666666666667,r=-1,o=-1,a=Ne(2048,820,()=>{o=-1},{aniso:16}),l=a.userData.ctx,c=new le,{BOARD_W:h,BOARD_H:u}=je,f=new ue;f.box(h+.6,u+.6,.5,0,0,-.3,D.black,.9);for(let P of[-h/2+1,h/2-1])f.seg([P,u/2+.3,-.3,P,u/2+3.4,-.3],.5);c.add(f.build());let d=new Jt(new me(h,u),new he({map:a}));d.position.z=.01,c.add(d);let m="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",y=["ON TIME","ON TIME","DELAYED","CANCELLED"],g=[],p=(P,A)=>{let b=y.filter(C=>C!==P.status);P.status=b[Math.floor(Math.random()*b.length)],P.flap=A,P.next=A+4+Math.random()*6};function _(P){let A=hd.slice(1,7);for(;g.length<A.length;){let b={status:"ON TIME",flap:-1,next:0};g.push(b)}return A.forEach((b,C)=>{let R=g[C];if(R.st=b,b.id==="gta"){R.status="BOARDING";return}R.next||(R.status=y[Math.floor(Math.random()*y.length)],R.next=P+2+Math.random()*6)}),A}function M(P,A,b,C){if(P<0)return b;let R=C-P-A*.06,w="";for(let L=0;L<b.length;L++){let U=L*.035+.25;R>U||b[L]===" "?w+=b[L]:w+=R<0?" ":m[Math.floor(bt(L*31+Math.floor(C*30)+A)*m.length)]}return w}let v=_t(D.white),E="rgba(244,246,255,.62)";function S(P,A,b,C,R){let w=b;for(l.font=`${A} ${w}px ${C}`;l.measureText(P).width>R&&w>26;)w-=2,l.font=`${A} ${w}px ${C}`}let x={gta:"7"};function T(P){let A=_(P);l.fillStyle=_t(D.black),l.fillRect(0,0,2048,820),l.fillStyle=_t(D.royal),l.fillRect(0,0,2048,128),l.fillStyle=v,l.font=`600 64px ${Ie}`,l.textBaseline="middle",l.textAlign="left",l.fillText("Departures",48,128/2+2);let b=new Date,C=String(b.getHours()).padStart(2,"0"),R=String(b.getMinutes()).padStart(2,"0");l.font=`600 58px ${Le}`,l.fillStyle=v,l.textAlign="right",l.fillText(`${C}:${R}`,2e3,128/2+4),l.textAlign="left";let w=[60,300,1488,1988],L=192;l.font=`500 30px ${Le}`,l.fillStyle=E,l.fillText("TIME",w[0],162),l.fillText("DESTINATION",w[1],162),l.fillText("TRACK",w[2],162),l.textAlign="right",l.fillText("STATUS",w[3],162),l.textAlign="left";let U=b.getHours()*60+b.getMinutes();A.forEach((B,X)=>{let k=g[X],z=L+X*s,O=z+s/2+2;X%2&&(l.fillStyle=_t(D.navy,.9),l.fillRect(24,z+3,2e3,s-6)),B.id==="gta"&&(l.fillStyle=_t(D.royal,.55),l.fillRect(24,z+3,2e3,s-6),l.fillStyle=v,l.fillRect(24,z+3,8,s-6));let Z=U+2+X*7,ct=`${String(Math.floor(Z/60)%24).padStart(2,"0")}:${String(Z%60).padStart(2,"0")}`;l.font=`500 44px ${Le}`,l.fillStyle=v,l.fillText(M(r,X,ct,P),w[0],O),S(B.name,600,60,Ie,w[2]-w[1]-60),l.fillText(M(r,X,B.name,P),w[1],O),l.font=`600 48px ${Le}`,l.fillText(M(r,X,x[B.id]||String([5,6,8,9,4][X%5]),P),w[2]+30,O);let Y=Math.max(r,k.flap);l.font=`600 40px ${Le}`,l.textAlign="right",l.fillStyle=k.status==="BOARDING"?v:k.status==="CANCELLED"?"rgba(244,246,255,.5)":k.status==="DELAYED"?_t(D.r2):E;let et=M(Y,X,k.status,P);if(l.fillText(et,w[3],O),k.status==="BOARDING"){let ot=l.measureText("BOARDING").width;Math.floor(P*1.6)%2&&(l.fillStyle=v,l.fillRect(w[3]-ot-34,O-8,16,16))}l.textAlign="left",l.fillStyle="rgba(244,246,255,.1)",l.fillRect(24,z+s-2,2e3,2)}),a.needsUpdate=!0}return{group:c,face:d,flap(P){r=P,o=-1},update(P){let A=r>=0&&P-r<2.4;for(let C of g)C.st&&C.st.id!=="gta"&&C.next&&P>C.next&&p(C,P),C.flap>=0&&P-C.flap<1&&(A=!0);let b=A?-2:Math.floor(P*1.6)*1e3+Math.floor(Date.now()/3e4);(A||b!==o)&&(T(P),o=b)}}}function j_(){let i=new le,t=new ue,e=(l,c)=>{let h=[];for(let u=0;u<=64;u++){let f=u/64*Math.PI*2;h.push([Math.cos(f)*l,Math.sin(f)*l,.02])}t.poly(h,c)},n=new Ui(1.3,64);t.fill(n,D.navy),e(1.3,.95),e(1.12,.4);for(let l=0;l<12;l++){let c=l/12*Math.PI*2,h=l%3?1:.88;t.seg([Math.sin(c)*h,Math.cos(c)*h,.02,Math.sin(c)*1.1,Math.cos(c)*1.1,.02],.9)}i.add(t.build(!1));let s=new he({color:D.white}),r=new Jt(new me(.08,.6),s);r.geometry.translate(0,.26,0),r.position.z=.04,i.add(r);let o=new Jt(new me(.05,.92),s);o.geometry.translate(0,.42,0),o.position.z=.05,i.add(o);let a=new Jt(new me(.02,1),new he({color:D.r2}));return a.geometry.translate(0,.38,0),a.position.z=.06,i.add(a),{group:i,update(){let l=new Date,c=l.getSeconds(),h=l.getMinutes()+c/60,u=l.getHours()%12+h/60;a.rotation.z=-c/60*Math.PI*2,o.rotation.z=-h/60*Math.PI*2,r.rotation.z=-u/12*Math.PI*2}}}function ty(){let i=new le,t=new ue,e=[-4.55,-3.25,-1.95,-.65,.65,1.95,3.25,4.55];for(let l of e)if(t.box(.26,1.05,1.7,l,.525,0,D.n3,.9),t.box(.28,.06,1.72,l,1.08,0,D.black,.6),t.seg([l,1.115,-.7,l,1.115,.7],.9),l>-4.5){let c=l-.02;t.box(.2,.09,.22,c,1.155,.6,D.n4,.95),t.box(.11,.016,.006,c,1.168,.712,D.black,.9),t.box(.11,.008,.004,c,1.19,.712,D.royal,0),t.seg([c-.03,1.204,.74,c,1.204,.7,c,1.204,.7,c+.03,1.204,.74],.9)}for(let l of[-1,1])t.box(7,1.1,.05,l*8.6,.55,0,Me(.3),.6);for(let l=0;l<e.length-1;l++){let c=(e[l]+e[l+1])/2;t.poly([[c-.25,.01,2.2],[c,.01,1.7],[c+.25,.01,2.2]],.5)}i.add(t.build());let n=[],s=new he({color:Me(.55),transparent:!0,opacity:.55,side:Ye,depthWrite:!1}),r=new On({color:D.white,transparent:!0,opacity:.85}),o=new me(.46,.75),a=new Fi(o);for(let l=0;l<e.length-1;l++)for(let c of[0,1]){let h=new le;h.position.set(c?e[l+1]-.13:e[l]+.13,.85,0);let u=new Jt(o,s);u.position.x=c?-.23:.23,h.add(u);let f=new ei(a,r);f.position.x=u.position.x,h.add(f),i.add(h),n.push({pivot:h,side:c,lane:l})}return{group:i,slot:new G(.63,1.168,.716),open(l){for(let c of n)c.lane===3&&(c.pivot.rotation.y=(c.side?1:-1)*l*1.45)}}}var yt={LEN:104,NOSE:17,A:1.7,CY:2.35,B:1.85,N:4,DOOR_Z:50.6,DOOR_W:1.1,DOOR_Y0:1.2,DOOR_Y1:3.3,FLOOR:1.2,ROW0:28.5,PITCH:1.22,ROWS:17,SEAT_ROW:13,CAR:[26,52]},ao=yt.ROW0+yt.SEAT_ROW*yt.PITCH;function oo(i){let t=Math.min(Pn(i/yt.NOSE,0,1),Pn((yt.LEN-i)/yt.NOSE,0,1)),e=yt.A*(.16+.84*Math.pow(t,.45)),n=1.22+(yt.CY+yt.B-1.22)*(1-Math.pow(1-t,2.3)),s=yt.CY-yt.B+.6*Math.pow(1-t,1.6);return{hw:e,cy:(n+s)/2,hh:(n-s)/2}}function fd(i){let t=(i-yt.CY)/yt.B;return Math.sign(t)*Math.asin(Math.pow(Math.abs(t),yt.N/2))}function dd(i,t){return Math.sign(i)*Math.pow(Math.abs(i),t)}function ro(i,t,e=0){let n=oo(i);return[(n.hw+e)*dd(Math.cos(t),2/yt.N),n.cy+(n.hh+e)*dd(Math.sin(t),2/yt.N),i]}function Oe(i,t,e=.004){let n=oo(i),s=(t-n.cy)/n.hh;return Math.abs(s)>=.999?null:[(n.hw+e)*Math.pow(1-Math.pow(Math.abs(s),yt.N),1/yt.N),t,i]}function pd(i,t,e){let n=[],s=[],r=[],o=t.length;for(let l of i)for(let c of t){let h=ro(l,c);n.push(...h),s.push(l/yt.LEN,(h[1]-.5)/3.7)}for(let l=0;l<i.length-1;l++)for(let c=0;c<o-1;c++){if(e&&!e(i[l],i[l+1],t[c],t[c+1]))continue;let h=l*o+c,u=h+1,f=h+o,d=f+1;r.push(h,u,f,u,d,f)}let a=new ve;return a.setAttribute("position",new ie(n,3)),a.setAttribute("uv",new ie(s,2)),a.setIndex(r),a}var qi=[[0,26],[26,52],[52,78],[78,yt.LEN]];function ey(){let i=[];for(let[t,e]of qi){let n=Math.max(t+3.2,yt.NOSE-1),s=Math.min(e-3.2,yt.LEN-yt.NOSE+1);for(let r=n;r<s;r+=yt.PITCH)i.push(r)}return i}function Js(){let i=[];for(let[t,e]of qi)t>1&&i.push(t+1.4),e<yt.LEN-1&&i.push(e-1.4);return i}function ny(){let e=s=>s/yt.LEN*4096,n=s=>512-(s-.5)/3.7*512;return Ne(4096,512,s=>{s.fillStyle=_t(D.n3),s.fillRect(0,0,4096,512),s.fillStyle=_t(D.navy),s.fillRect(0,n(.95),4096,512-n(.95)),s.fillStyle=_t(D.royal),s.fillRect(0,n(1.78),4096,n(1.5)-n(1.78));for(let r of Js())s.fillStyle=_t(D.n4),s.fillRect(e(r-.55),n(3.3),e(1.1),n(1.2)-n(3.3));for(let[r,o]of[[7.2,13.4],[yt.LEN-13.4,yt.LEN-7.2]]){s.fillStyle=_t(D.black),s.beginPath();let a=r<50,l=a?r:o,c=a?o:r;s.moveTo(e(l),n(3.02)),s.quadraticCurveTo(e((l+c)/2),n(3.5),e(c),n(4.3)),s.lineTo(e(c),n(4.4)),s.lineTo(e(l),n(4.4)),s.closePath(),s.fill()}s.fillStyle=_t(D.white),s.fillRect(e(1.2),n(1.62),e(2.6),n(1.38)-n(1.62)),s.fillRect(e(yt.LEN-3.8),n(1.62),e(2.6),n(1.38)-n(1.62)),s.font=`600 44px ${Ie}`,s.textBaseline="middle",s.fillStyle=_t(D.white);for(let r of[18.5,70.5])s.save(),s.scale(1,1.6),s.fillText("BULLET TRAIN",e(r),n(1.2)/1.6),s.restore()},{aniso:16})}function md(){let i=new le,t=[];for(let R=0;R<yt.NOSE;R+=.3)t.push(R);for(let R=yt.NOSE;R<=yt.LEN-yt.NOSE;R+=1)t.push(R);for(let R=yt.LEN-yt.NOSE+.3;R<yt.LEN;R+=.3)t.push(R);t.push(yt.LEN);let e=yt.DOOR_Z-yt.DOOR_W/2,n=yt.DOOR_Z+yt.DOOR_W/2,s=Js();for(let R of s)t.push(R-yt.DOOR_W/2,R+yt.DOOR_W/2);t.sort((R,w)=>R-w);let r=fd(yt.DOOR_Y0),o=fd(yt.DOOR_Y1),a=[];for(let R=0;R<=64;R++)a.push(-Math.PI+R/64*Math.PI*2);a.push(r,o),a.sort((R,w)=>R-w);let l=(R,w)=>s.some(L=>R>=L-yt.DOOR_W/2-1e-6&&w<=L+yt.DOOR_W/2+1e-6),c=(R,w,L,U)=>!(l(R,w)&&L>=r-1e-6&&U<=o+1e-6),h=new he({map:ny(),polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});i.add(new Jt(pd(t,a,c),h));for(let R of[0,yt.LEN]){let w=oo(R),L=new Jt(new qn(1,20,12),new he({color:D.n3}));L.scale.set(w.hw,w.hh,.25),L.position.set(0,w.cy,R),i.add(L)}let u=new ue,f=(R,w,L=.006)=>{let U=[];for(let B=0;B<=48;B++)U.push(ro(R,-Math.PI+B/48*Math.PI*2,L));u.poly(U,w)};for(let R=.6;R<yt.NOSE;R+=1.2)f(R,.4),f(yt.LEN-R,.4);for(let[R]of qi.slice(1))f(R-.18,.75),f(R+.18,.75);let d=[];for(let R=.15;R<=yt.LEN-.15;R+=.5)d.push(R);for(let R of[Math.PI/2,1.05,Math.PI-1.05,0,Math.PI,-.7,-Math.PI+.7])u.poly(d.map(w=>ro(w,R,.006)),R===Math.PI/2?.7:.4);for(let R of[.95,1.5,1.78,2.05,2.95])for(let w of[-1,1]){let L=[];for(let U of d){let B=Oe(U,R);B?L.push([w*B[0],B[1],B[2]]):L.length&&(L.length>1&&u.poly(L,R===2.05||R===2.95?.22:.6),L=[])}L.length>1&&u.poly(L,R===2.05||R===2.95?.22:.6)}let m=(R,w,L,U,B,X)=>{let k=[];for(let z=0;z<=4;z++){let O=Oe(R+(w-R)*z/4,L);O&&k.push([B*O[0],L,O[2]])}for(let z=0;z<=4;z++){let O=L+(U-L)*z/4,Z=Oe(w,O);Z&&k.push([B*Z[0],O,w])}for(let z=0;z<=4;z++){let O=Oe(w-(w-R)*z/4,U);O&&k.push([B*O[0],U,O[2]])}for(let z=0;z<=4;z++){let O=U-(U-L)*z/4,Z=Oe(R,O);Z&&k.push([B*Z[0],O,R])}k.length>2&&u.poly(k,X,!0)},y=[],g=(R,w,L,U,B)=>{let z=[];for(let O=0;O<=3;O++){let Z=[];for(let ct=0;ct<=2;ct++){let Y=R+(w-R)*O/3,et=L+(U-L)*ct/2,ot=Oe(Y,et,.012);Z.push(ot?[B*ot[0],et,Y]:null)}z.push(Z)}for(let O=0;O<3;O++)for(let Z=0;Z<2;Z++){let ct=z[O][Z],Y=z[O+1][Z],et=z[O][Z+1],ot=z[O+1][Z+1];ct&&Y&&et&&ot&&y.push(...ct,...Y,...et,...Y,...ot,...et)}};for(let R of ey())for(let w of[-1,1])m(R-.31,R+.31,2.05,2.95,w,.75),g(R-.3,R+.3,2.06,2.94,w);for(let R of Js())for(let w of[-1,1])w>0||(m(R-.2,R+.2,2.3,2.95,w,.6),g(R-.19,R+.19,2.31,2.94,w));{let R=new ve;R.setAttribute("position",new ie(y,3)),u.fill(R,Me(.45))}for(let R of Js())for(let w of[-1,1])w>0||m(R-.55,R+.55,1.2,3.3,w,.8);for(let R of[-1,1])for(let[w,L]of[[7.2,13.4],[yt.LEN-7.2,yt.LEN-13.4]]){let U=[];for(let B=0;B<=10;B++){let X=w+(L-w)*B/10,k=3.02+(4.3-3.02)*Math.pow(B/10,1.6),z=Oe(X,k,.01);z&&U.push([R*z[0],k,X])}u.poly(U,.85)}u.box(2.6,.5,yt.LEN-18,0,.62,yt.LEN/2,D.black,.5);for(let R of[[6,22],[30,48],[56,74],[82,98]])for(let w of R){u.box(2.3,.4,2.6,0,.5,w,D.black,.7);for(let L of[-.85,.85])for(let U of[-1,1]){let B=[];for(let X=0;X<=20;X++){let k=X/20*Math.PI*2;B.push([U*1.2,.43+Math.sin(k)*.43,w+L+Math.cos(k)*.43])}u.poly(B,.7)}}let p=yt.CY+yt.B-.05;u.box(1.6,.3,3.4,0,p+.1,64,D.n4,.8),u.poly([[0,p+.25,65.3],[0,p+1,64.2],[0,p+1.6,64.9]],.85),u.seg([-.7,p+1.6,64.9,.7,p+1.6,64.9],.85);let _=(R,w,L,U,B,X)=>m(R,w,L,U,B,X);for(let R of[-1,1]){for(let[L,U]of[[2.4,4],[yt.LEN-4,yt.LEN-2.4]]){let B=[];for(let k=0;k<=16;k++){let z=k/16*Math.PI*2,O=(L+U)/2+Math.cos(z)*(U-L)/2,Z=1.62+Math.sin(z)*.09,ct=Oe(O,Z,.01);ct&&B.push([R*ct[0],Z,O])}B.length>4&&u.poly(B,.95,!0);let X=[];for(let k=0;k<=8;k++){let z=L+.2+(U-L-.4)*k/8,O=Oe(z,1.62,.012);O&&X.push([R*O[0],1.62,z])}X.length>1&&u.poly(X,.6)}let w=[];for(let L=yt.NOSE-4;L<=yt.LEN-yt.NOSE+4;L+=.5){let U=Oe(L,1.86,.006);U&&w.push([R*U[0],1.86,L])}u.poly(w,.45);for(let[L,U]of qi)for(let B=L+6.5;B<U-3;B+=6.5)if(!(B<yt.NOSE||B>yt.LEN-yt.NOSE))for(let[X,k]of[[.98,1.48],[1.8,2.02],[2.98,3.5]]){let z=Oe(B,X),O=Oe(B,k);z&&O&&u.seg([R*z[0],X,B,R*O[0],k,B],.3)}for(let[L,U]of[[23.6,28.4],[49.6,54.4],[75.6,80.4]])_(L,U,.62,.92,R,.35);for(let L=10;L<yt.LEN-10;L+=2.2){let U=Oe(L,.62),B=Oe(L,.92);U&&B&&!qi.some(([X])=>Math.abs(L-X)<1.6)&&u.seg([R*U[0],.62,L,R*B[0],.92,L],.18)}for(let L of Js()){let U=L+.64,B=Oe(U,2,.01),X=Oe(U,2.32,.01);B&&X&&u.seg([R*B[0],2,U,R*X[0],2.32,U],.8)}}for(let R of[21.5,38,72,82.5]){let w=oo(R).cy+oo(R).hh;u.box(1.3,.32,4.6,0,w+.12,R,D.n4,.75),u.seg([-.5,w+.29,R-2,.5,w+.29,R-2,-.5,w+.29,R+2,.5,w+.29,R+2],.4)}for(let R of[-1.2,1.2]){let w=[];for(let L=0;L<=6;L++)w.push(.45,p+.25+L*.05,64+R,.55,p+.25+L*.05,64+R);u.seg(w,.5)}for(let R of[[6,22],[30,48],[56,74],[82,98]])for(let w of R)for(let L of[-1,1]){let U=L*1.27;u.seg([U,.36,w-1.45,U,.36,w+1.45,U,.74,w-1.2,U,.74,w+1.2,U,.36,w-1.45,U,.74,w-1.2,U,.36,w+1.45,U,.74,w+1.2],.75);for(let B of[-.85,.85]){u.box(.18,.2,.32,U,.43,w+B,D.n3,.6);let X=[];for(let k=0;k<6;k++)X.push(U,.74+k*.04,w+B-.12,U,.76+k*.04,w+B+.12);u.seg(X,.5)}}let M=u.build();i.add(M);let v=[];for(let R=0;R<=12;R++)v.push(r+(o-r)*R/12);let E=new he({color:D.n4,side:Ye,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),S=[],x=new ue;for(let R of s){let w=R-yt.DOOR_W/2,L=R+yt.DOOR_W/2,U=new le;U.add(new Jt(pd([w,R,L],v,null),E));let B=new ue,X=[];for(let st=0;st<=12;st++)X.push(ro(w,v[st],.008));for(let st=12;st>=0;st--)X.push(ro(L,v[st],.008));B.poly(X,.95,!0);let k=[Oe(R-.2,2.3),Oe(R+.2,2.3),Oe(R+.2,2.95),Oe(R-.2,2.95)];B.poly(k,.8,!0);let z=Oe(R+.4,2,.012),O=Oe(R+.4,2.32,.012);if(B.seg([z[0],2,R+.4,O[0],2.32,R+.4],.8),U.add(B.build()),i.add(U),S.push(U),R>yt.CAR[0]&&R<yt.CAR[1])continue;let Z=-.9,ct=1.62,Y=yt.FLOOR,et=yt.DOOR_Y1+.15,ot=R-1.05,ft=R+1.05;x.box(.06,et-Y,ft-ot,Z,(Y+et)/2,R,Me(.3),.6);for(let st of[ot,ft])x.box(ct-Z,et-Y,.06,(Z+ct)/2,(Y+et)/2,st,Me(.24),.6);x.box(ct-Z,.06,ft-ot,(Z+ct)/2,Y,R,D.navy,.5),x.box(ct-Z,.06,ft-ot,(Z+ct)/2,et,R,Me(.16),.5),x.box(.04,.05,.9,Z+.04,2.95,R,Me(.75),0),x.seg([Z+.04,1.3,R-.6,Z+.04,2.6,R-.6,Z+.04,1.3,R+.6,Z+.04,2.6,R+.6],.4)}i.add(x.build());function T(R){let w=Pn(R/.25,0,1)*.07,L=Pn((R-.25)/.75,0,1);for(let U of S)U.position.set(w,0,L*(yt.DOOR_W+.05))}let P=R=>Ne(256,256,(w,L,U)=>{w.clearRect(0,0,L,U),w.fillStyle=_t(D.white),w.font=`700 200px ${Ie}`,w.textAlign="center",w.textBaseline="middle",w.fillText(String(R),L/2,U/2+10)},{aniso:16});qi.forEach(([R],w)=>{let L=new he({map:P(w+6),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),U=Math.max(R+3.8,yt.NOSE+1.5);for(let B of[-1,1]){let k=Oe(U,3.45,.02),z=Oe(U,3.45+.1,.02);if(!k||!z)continue;let O=Math.atan2(k[0]-z[0],.1),Z=new Jt(new me(.5,.5),L);Z.position.set(B*k[0],3.45,U),Z.rotation.order="YXZ",Z.rotation.y=B*Math.PI/2,Z.rotation.x=-O,i.add(Z)}});let A=R=>Ne(256,256,(w,L,U)=>{w.clearRect(0,0,L,U),w.fillStyle=_t(D.royal),w.beginPath(),w.roundRect(8,8,L-16,U-16,28),w.fill(),w.strokeStyle=_t(D.white),w.lineWidth=8,w.stroke(),w.fillStyle=_t(D.white),w.font=`700 170px ${Ie}`,w.textAlign="center",w.textBaseline="middle",w.fillText(String(R),L/2,U/2+10)},{aniso:16}),b=qi.map((R,w)=>new he({map:A(w+6),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));for(let R of Js()){let w=qi.findIndex(([z,O])=>R>=z&&R<O);if(w<0)continue;let L=3.62,U=Oe(R,L,.03),B=Oe(R,L+.1,.03);if(!U||!B)continue;let X=Math.atan2(U[0]-B[0],.1),k=new Jt(new me(.34,.34),b[w]);k.position.set(U[0],L,R),k.rotation.order="YXZ",k.rotation.y=Math.PI/2,k.rotation.x=-X,i.add(k)}let C=iy();return i.add(C.group),{group:i,setDoor:T,inside:C,shell:M}}function iy(){let i=new le,[t,e]=yt.CAR,n=yt.FLOOR,s=1.52,r=28,o=49.2,a=new ue;a.box(2*s,.1,e-t,0,n-.05,(t+e)/2,D.navy,.5);for(let A=t+.5;A<e;A+=1.04)a.seg([-.32,n+.002,A,.32,n+.002,A],.12);a.seg([-.33,n+.003,t,-.33,n+.003,e,.33,n+.003,t,.33,n+.003,e],.35);let l=1.96,c=3.02,h=.46,u=[];for(let A=0;A<yt.ROWS;A++)u.push(yt.ROW0+A*yt.PITCH-.12);let f=Me(.3),d=Me(.2);for(let A of[-1,1]){a.box(.08,l-n,o-r,A*s,(n+l)/2,(r+o)/2,d,.6),a.box(.08,3.22-c,o-r,A*s,(c+3.22)/2,(r+o)/2,f,.6);let b=r;for(let C of u){let R=C-h;R>b&&a.box(.08,c-l,R-b,A*s,(l+c)/2,(b+R)/2,f,.7),b=C+h,a.box(.2,.04,2*h+.1,A*(s-.08),l-.03,C,D.n4,.6)}a.box(.08,c-l,o-b,A*s,(l+c)/2,(b+o)/2,f,.7);for(let C of u){let R=A*(s-.05),w=C-h,L=C+h;a.box(.1,.05,2*h+.1,R,c-.025,C,D.navy,.95),a.box(.1,.05,2*h+.1,R,l+.025,C,D.navy,.95),a.box(.1,c-l,.05,R,(l+c)/2,w+.025,D.navy,.95),a.box(.1,c-l,.05,R,(l+c)/2,L-.025,D.navy,.95);let U=A*(s+.01);a.seg([U,l+.25,w+.12,U,l+.55,w+.32,U,l+.2,w+.3,U,l+.42,w+.45],.16)}for(let[C,R]of[[t,r],[o,e]])if(A>0){let w=C===o?yt.DOOR_Z:t+1.4,L=w-yt.DOOR_W/2,U=w+yt.DOOR_W/2;a.box(.08,3.22-n,L-C,A*s,(n+3.22)/2,(C+L)/2,d,.6),a.box(.08,3.22-n,R-U,A*s,(n+3.22)/2,(U+R)/2,d,.6),a.box(.08,3.22-yt.DOOR_Y1,U-L,A*s,(yt.DOOR_Y1+3.22)/2,w,d,.6);for(let B of[L,U])a.box(.3,yt.DOOR_Y1-n,.04,A*(s+.12),(n+yt.DOOR_Y1)/2,B,D.n4,.7);a.box(.3,.04,U-L,A*(s+.12),n,w,D.n4,.7),a.box(.3,.04,U-L,A*(s+.12),yt.DOOR_Y1,w,D.n4,.7)}else a.box(.08,3.22-n,R-C,A*s,(n+3.22)/2,(C+R)/2,d,.6);a.box(.42,.04,o-r-.4,A*(s-.22),3.1,(r+o)/2,null,.55)}for(let A of[r,o,t+.05,e-.05])a.box(s-.45,3.6-n,.08,-(s+.45)/2,(n+3.6)/2,A,f,.7),a.box(s-.45,3.6-n,.08,(s+.45)/2,(n+3.6)/2,A,f,.7),a.box(.9,3.6-3.32,.08,0,3.46,A,f,.7);for(let A of[-1,1]){let b=A*.58,C=A*1.4,R=o+.045;a.poly([[b,n+.12,R],[C,n+.12,R],[C,3.36,R],[b,3.36,R]],.5,!0),a.poly([[b+A*.08,n+.22,R],[C-A*.08,n+.22,R],[C-A*.08,2.3,R],[b+A*.08,2.3,R]],.25,!0),a.box(Math.abs(C-b)-.04,.05,.03,(b+C)/2,1.02+n*0,R,D.navy,.6)}a.seg([-.45,n,o+.045,-.45,3.32,o+.045,.45,n,o+.045,.45,3.32,o+.045,-.45,3.32,o+.045,.45,3.32,o+.045],.8);{let A=Ne(512,256,(C,R,w)=>{C.fillStyle=_t(D.royal),C.fillRect(0,0,R,w),C.strokeStyle=_t(D.white),C.lineWidth=6,C.strokeRect(8,8,R-16,w-16),C.fillStyle=_t(D.white),C.textBaseline="middle",C.font=`700 150px ${Ie}`,C.fillText("7",40,w/2+6),C.font=`600 44px ${Ie}`,C.fillText("Car 7",170,w/2-28),C.font=`500 32px ${Le}`,C.fillStyle=_t(D.white,.8),C.fillText("SEATS 1\u201317",170,w/2+30)},{aniso:8}),b=new Jt(new me(.44,.22),new he({map:A,fog:!1}));b.position.set(.9,2.78,o+.05),i.add(b)}let m=3.09,y=Math.asin(s/m),g=new me(e-t,2*y,1,12),p=g.attributes.position;for(let A=0;A<p.count;A++){let b=p.getX(A)+(t+e)/2,C=Math.PI/2+p.getY(A);p.setXYZ(A,Math.cos(C)*m,3.62-m+Math.sin(C)*m,b)}a.fill(g,Me(.16));for(let A of[-.62,.62])a.box(.1,.03,o-r-.6,A,3.47,(r+o)/2,Me(.75),.9);let _=[-1.16,-.61,.61,1.16],M=new ue;for(let A=0;A<yt.ROWS;A++){let b=yt.ROW0+A*yt.PITCH;for(let C of _){a.box(.48,.14,.52,C,n+.44,b,D.n4,.55);let R=A===yt.SEAT_ROW&&C===-1.16,w=R?M:a,L=new Pe(.46,.78,.13);L.rotateX(.2),L.translate(C,n+.8,b+.3),w.solid(L,Me(.5),.6);let U=new Pe(.38,.22,.05);U.rotateX(.2),U.translate(C,n+1.04,b+.255),w.solid(U,D.white,0);let B=new Pe(.34,.24,.012);B.translate(0,.12,.072),B.rotateX(.2),B.translate(C,n+.8,b+.3),w.solid(B,D.n4,.55);let X=new Pe(.34,.16,.012);X.translate(0,-.2,.072),X.rotateX(.2),X.translate(C,n+.8,b+.3),w.solid(X,null,.35),a.box(.4,.38,.3,C,n+.19,b+.05,D.navy,.35)}for(let C of[-1.42,-.885,-.35,.35,.885,1.42])a.box(.06,.06,.5,C,n+.66,b+.02,D.black,.4)}i.add(a.build(!1));let v=M.build(!1);i.add(v);let E=Ne(1024,96,()=>{},{aniso:8}),S=new he({map:E,fog:!1});for(let[A,b]of[[r+.06,0],[o-.06,Math.PI]]){let C=new Jt(new me(1.5,.15),S);C.position.set(0,3.16,A),C.rotation.y=b,i.add(C)}let x="",T=-1;function P(A){let b=E.userData.ctx,C=1024,R=96;b.fillStyle=_t(D.black),b.fillRect(0,0,C,R),b.font=`600 58px ${Ie}`,b.textBaseline="middle",b.fillStyle=_t(D.white);let w=b.measureText(x).width+160,L=C-A*160%(w+C);b.fillText(x,L,R/2+2),E.needsUpdate=!0}return{group:i,mySeat:v,setLed(A){x=A},update(A){let b=Math.floor(A*30);x&&b!==T&&(T=b,P(A))}}}var sy={brookfield:800,ridc:1300,gta:1700,zc:1500,waterloo:2800,contact:2600},ls={L:1e3,POS:[0]};function Ch(i){ls.POS=[0];for(let t=1;t<i.length;t++)ls.POS.push(ls.POS[t-1]+(sy[i[t].id]||ls.L))}var as=i=>-(ls.POS[i]!=null?ls.POS[i]:i*ls.L),ry=-5.54,vd=-.82;function oy(i){let t=new ve;return t.setAttribute("position",new ie(i,3)),t}function dn(i,t,e,{op:n=.3,verts:s=[],vop:r=.7,ringOps:o=null,capTop:a=!0,capBottom:l=!1}={}){let c=[],h=t[0].length;for(let f=0;f<t.length-1;f++){let d=t[f],m=t[f+1];for(let y=0;y<h;y++){let g=(y+1)%h;c.push(...d[y],...d[g],...m[y],...d[g],...m[g],...m[y])}}let u=f=>{let d=[0,0,0];for(let m of f)d[0]+=m[0]/h,d[1]+=m[1]/h,d[2]+=m[2]/h;for(let m=0;m<h;m++)c.push(...d,...f[m],...f[(m+1)%h])};a&&u(t[t.length-1]),l&&u(t[0]),e!=null&&i.fill(oy(c),e),t.forEach((f,d)=>{let m=o?o[d]:n;m>0&&i.poly(f,m,!0)});for(let f of s)i.poly(t.map(d=>d[f]),r)}var co=(i,t,e,n,s=40,r=0)=>{let o=[];for(let a=0;a<s;a++){let l=r+a/s*Math.PI*2;o.push([i+Math.cos(l)*e,n,t+Math.sin(l)*e])}return o};function Si(i,t,e,n,s,r={}){let o=r.n||40;dn(i,n.map(([a,l])=>co(t,e,Math.max(a,.01),l,o)),s,r)}function oe(i,t,e,n,s=0){let r=Math.cos(s),o=Math.sin(s);return[[-e/2,-n/2],[e/2,-n/2],[e/2,n/2],[-e/2,n/2]].map(([a,l])=>[i+a*r+l*o,t-a*o+l*r])}function Yi(i,t,e,n,s,r=0){let o=Math.cos(r),a=Math.sin(r),l=e/2,c=n/2;return[[-l+s,-c],[l-s,-c],[l,-c+s],[l,c-s],[l-s,c],[-l+s,c],[-l,c-s],[-l,-c+s]].map(([h,u])=>[i+h*o+u*a,t-h*a+u*o])}function ce(i,t,e,n,s,{floor:r=4,floorOp:o=.13,mull:a=0,mullOp:l=.1,op:c=.8,roof:h=!0}={}){if(i.prism(t,e,n,s,c,r,o),h&&r>0&&n-e>12){let u=0,f=0;for(let[p,_]of t)u+=p/t.length,f+=_/t.length;let d=t.map(([p,_])=>[u+(p-u)*.9,n+1.1,f+(_-f)*.9]);i.poly(d,Math.min(.5,c*.5),!0);let m=.34+bt(u*.37+f*.11)*.14,y=3+bt(u+f)*3,g=t.map(([p,_])=>[u+(p-u)*m+(p-u)*.08,f+(_-f)*m]);if(i.prism(g,n,n+y,D.n3,c*.8,0),n-e>110){let p=8+bt(u*.9)*14;i.seg([u,n+y,f,u,n+y+p,f,u-2,n+y+p*.6,f,u+2,n+y+p*.6,f],.6)}}if(a>0)for(let u=0;u<t.length;u++){let[f,d]=t[u],[m,y]=t[(u+1)%t.length],g=Math.hypot(m-f,y-d),p=Math.floor(g/a),_=[];for(let M=1;M<p;M++){let v=M/p,E=f+(m-f)*v,S=d+(y-d)*v;_.push(E,e,S,E,n,S)}_.length&&i.seg(_,l)}}var de=(i,t,e)=>{let n=Cn.degToRad(e);return[vd-t*Math.cos(n),i-t*Math.sin(n)]};function Nl(i,t,e,n,s,r,{rings:o=9,color:a=D.n2,op:l=.28}={}){let h=[];for(let f=0;f<56;f++){let d=f/56*Math.PI*2;h.push(1+.16*Math.sin(d*2+r)+.09*Math.sin(d*3+r*2.3)+.05*Math.sin(d*5+r*4.1))}let u=[];for(let f=0;f<=o;f++){let d=f/o,m=s*d,y=n*Math.pow(1-d,.62)*(f===o?.04:1)+.5,g=Math.sin(r+d*2)*n*.08*d,p=Math.cos(r*1.7+d*2)*n*.08*d;u.push(h.map((_,M)=>{let v=M/56*Math.PI*2;return[t+g+Math.cos(v)*y*_,m,e+p+Math.sin(v)*y*_]}))}dn(i,u,a,{op:l,ringOps:u.map((f,d)=>d===0?.45:d===o?0:l)})}function ay(i,t,e,n){return Ne(1024,384,(s,r,o)=>{s.fillStyle=_t(D.white),s.fillRect(0,0,r,o),s.fillStyle=_t(D.royal),s.fillRect(0,0,r,14),s.fillStyle=_t(D.navy),s.textAlign="center",s.textBaseline="middle";let a=120;for(s.font=`600 ${a}px ${Ie}`;s.measureText(i).width>r-120&&a>60;)a-=4,s.font=`600 ${a}px ${Ie}`;s.fillText(i,r/2,126),s.font=`500 32px ${Le}`,s.fillStyle=_t(D.navy,.62),s.fillText(t.toUpperCase(),r/2,210),s.fillStyle=_t(D.royal),s.fillRect(0,262,r,122),s.fillStyle=_t(D.white),s.font=`500 40px ${Ie}`,s.textAlign="left",s.fillText(e?"\u2190  "+e:"",34,323),s.textAlign="right",s.font=`600 44px ${Ie}`,s.fillText(n?"Next stop: "+n+"  \u2192":"Last stop",r-34,323)},{aniso:16})}function ly(i,t){return Ne(2048,256,(e,n,s)=>{e.fillStyle=_t(D.navy),e.fillRect(0,0,n,s),e.strokeStyle=_t(D.white,.6),e.lineWidth=3,e.strokeRect(6,6,n-12,s-12),e.fillStyle=_t(D.royal),e.fillRect(6,s-30,n-12,24),e.fillStyle=_t(D.white),e.font=`600 140px ${Ie}`,e.textBaseline="middle",e.fillText(i,70,s/2-10),e.font=`500 48px ${Le}`,e.fillStyle=_t(D.white,.7),e.textAlign="right",e.fillText(t.toUpperCase(),n-70,s/2-8)})}function Ah(i,t,e,n=!0){return new Jt(new me(t,e),new he({map:i,fog:n,transparent:!0}))}function cy(i,t,e,n){let s=function(o,a,l,c,{lift:h=.12,size:u=.03,pin:f=!1}={}){f&&n.push(new G(a,l>60?l*.5:l*.8,c));let d=Math.hypot(a-vd,c-e),m=l+Math.max(8,d*h),y=Ne(1024,96,(v,E,S)=>{v.font=`600 44px ${Le}`;let x=Math.min(E-40,v.measureText(o).width+64);v.clearRect(0,0,E,S),v.fillStyle=_t(D.bg,.78),v.fillRect((E-x)/2,8,x,S-16),v.strokeStyle=_t(D.white,.85),v.lineWidth=2,v.strokeRect((E-x)/2+1,9,x-2,S-18),v.fillStyle=_t(D.royal),v.fillRect((E-x)/2+16,S/2-7,14,14),v.fillStyle=_t(D.white),v.textBaseline="middle",v.textAlign="left",v.fillText(o,(E-x)/2+44,S/2+2)},{aniso:4}),g=new Us({map:y,fog:!1,depthWrite:!1,transparent:!0}),p=new Tr(g);p.center.set(.5,0);let _=d*u;p.scale.set(_*1024/96,_,1),p.position.set(a,m,c),p.renderOrder=5,i.add(p),t.seg([a,l,c,a,m,c],.55);let M=d*.004;t.poly(co(a,c,M,l,12),.8,!0)};return s.pin=(r,o,a)=>n.push(new G(r,o,a)),s}var gd={home(i,t,e,n){let[s,r]=de(e,820,30),o=(M,v)=>{let E=[];for(let S=0;S<3;S++){let x=Math.PI/2+S*2*Math.PI/3,T=[Math.cos(x),Math.sin(x)],P=[-Math.sin(x),Math.cos(x)],A=v/Math.sin(Math.PI/3),b=x+Math.PI/3;E.push([M*T[0]-v*P[0],M*T[1]-v*P[1]],[M*T[0]+v*P[0],M*T[1]+v*P[1]],[A*Math.cos(b),A*Math.sin(b)])}return E},a=[];for(let M=0;M<=14;M++){let v=M/14*334,E=1-v/334,S=9+25*Math.pow(E,1.7),x=4.6+3*E;a.push(o(S,x).map(([T,P])=>[s+T,v,r+P]))}dn(i,a,D.n4,{op:.16,verts:[0,1,3,4,6,7],vop:.85,ringOps:a.map((M,v)=>v===0?.7:.16),capTop:!1}),Si(i,s,r,[[9,330],[17,333],[22.5,338],[23,343],[21,349],[16,353],[8,356]],D.n3,{op:.75}),i.poly(co(s,r,23.1,340.5,40),.9,!0),Si(i,s,r,[[6.6,356],[6.2,444],[9,446],[9,452],[5,454]],D.n4,{op:.5}),Si(i,s,r,[[3.4,454],[2.6,500],[1.6,530],[.7,553]],D.n3,{op:.4,n:10,verts:[0,5],vop:.7}),n("CN TOWER \xB7 553 M",s,553,r,{lift:.04});let[l,c]=de(e,900,12),h=102,u=[];for(let M=0;M<=10;M++){let v=M/10*Math.PI/2,E=h*Math.cos(v)*(M===10?.02:1),S=32+54*Math.sin(v);u.push(co(l,c,E,S,64))}Si(i,l,c,[[h+2,0],[h+2,22],[h,32]],D.n3,{op:.7,n:64,capTop:!1}),dn(i,u,D.n2,{op:0,ringOps:u.map((M,v)=>v===0?.8:0)});for(let M of[-.62,-.18,.28]){let v=[];for(let E=0;E<=30;E++){let S=-1+2*E/30,x=Math.sqrt(Math.max(0,1-M*M-S*S*(1-M*M))),T=M*h,P=Math.sqrt(Math.max(0,h*h-T*T)),A=S*P,b=Math.sqrt(Math.max(0,h*h-T*T-A*A));v.push([l+T,32+54*b/h,c+A])}i.poly(v,.6)}for(let M=0;M<24;M++){let v=M/24*Math.PI*2,E=[];for(let S=0;S<=10;S++){let x=S/10*Math.PI/2;E.push([l+Math.cos(v)*h*Math.cos(x),32+54*Math.sin(x),c+Math.sin(v)*h*Math.cos(x)])}i.poly(E,.14)}for(let M=0;M<48;M++){let v=M/48*Math.PI*2;i.seg([l+Math.cos(v)*(h+2.1),0,c+Math.sin(v)*(h+2.1),l+Math.cos(v)*(h+2.1),22,c+Math.sin(v)*(h+2.1)],.25)}n("ROGERS CENTRE",l,86,c,{lift:.05});let f=-95,d=e+70,m=230,y=d-m/2;ce(i,oe(f-14,y,28,m),0,22,D.n3,{floor:0,mull:0}),i.box(3,2,m,f-.5,23,y,D.n4,.8),ce(i,oe(f-14,y,22,86),22,34,D.n3,{floor:0});for(let M=0;M<22;M++){let v=y+40-M*3.8095238095238093;i.box(1.3,15,1.3,f+2.2,4.5+7.5,v,D.n4,.7)}i.box(4,1.2,86,f+2,4,y,D.n4,.7),i.box(4.6,2.4,86,f+2.2,20.2,y,D.n4,.8);for(let M of[-1,1])for(let v=0;v<12;v++){let E=y+M*(50+v*5.5);i.seg([f+.02,6,E,f+.02,18,E,f+.02,6,E+2.4,f+.02,18,E+2.4],.3)}n("UNION STATION \xB7 1927",f-14,34,y,{lift:.1});let[g,p]=de(e,300,40);ce(i,oe(g,p,80,46),0,62,D.n2,{floor:4.3,mull:5}),ce(i,oe(g,p,40,30),62,104,D.n2,{floor:4.3,mull:4});let _=[];for(let[M,v,E]of[[40,30,104],[26,16,118],[6,4,124]])_.push(oe(g,p,M,v).map(([S,x])=>[S,E,x]));dn(i,_,D.n4,{op:.8,verts:[0,1,2,3],vop:.8}),n("ROYAL YORK \xB7 124 M",g,124,p,{lift:.08}),Il(i,e,21,22,[520,1400],[46,78],[70,300]),hy(i,e,n)},waterloo(i,t,e,n){let[s,r]=de(e,420,30);for(let f of[0,9]){let d=[];for(let m=0;m<=80;m++){let y=m/80*Math.PI*2;d.push([s+Math.cos(y)*(330+f),.2,r+Math.sin(y)*(260+f)])}i.poly(d,.5)}let[o,a]=de(e,260,22);ce(i,oe(o,a,46,46),0,8,D.n3,{floor:0}),ce(i,oe(o,a,36,36),8,46,D.n4,{floor:3.8,floorOp:.2,mull:2.4,mullOp:.22}),i.box(38,2,38,o,47,a,D.n3,.8),n("DANA PORTER LIBRARY",o,48,a,{lift:.12,pin:!0});let[l,c]=de(e,170,4);ce(i,oe(l,c,70,34,.12),0,14,D.n3,{floor:4.5,mull:3,mullOp:.14}),ce(i,oe(l-6,c-26,30,18,.12),0,18,D.n2,{floor:4.5}),n("HAGEY HALL \xB7 AFM",l,14,c,{lift:.14,pin:!0});let[h,u]=de(e,430,35);ce(i,oe(h,u,150,90,.3),0,16,D.n2,{floor:5,mull:6});for(let f=0;f<8;f++){let d=-60+f*17,m=h+Math.cos(.3)*d,y=u-Math.sin(.3)*d;Si(i,m,y,[[3,16],[3,24],[3.6,25]],D.n4,{op:.6,n:12})}n("DAVIS CENTRE",h,25,u,{lift:.08,pin:!0});{let[f,d]=de(e,260,-13);ce(i,oe(f,d,80,44),0,11,D.n3,{floor:5.5,mull:4}),i.box(30,11.4,6,f+25,5.7,d,Me(.4),.8),n("STUDENT LIFE CENTRE",f,11,d,{lift:.14,pin:!0})}lo(i,e,46,[110,520],[-40,-22],61),lo(i,e,30,[470,700],[-10,70],63)},zc(i,t,e,n){Pl(i,e,13,{off:40,len:700,cross:[-330,70,300]});let[s,r]=de(e,120,8);ce(i,oe(s,r,34,70),0,15,D.n4,{floor:3.8,floorOp:.3,mull:1.6,mullOp:.1}),i.box(36,.8,72,s,15.4,r,D.n3,.8),i.box(4,4.2,10,s+18.5,2.1,r+8,D.royal,.8);for(let o=0;o<9;o++){let a=s+30,l=r-32+o*8;i.seg([a-6,.1,l,a+6,.1,l],.35)}i.poly(oe(s+30,r,14,72).map(([o,a])=>[o,.1,a]),.45,!0),n("Z&C CPA",s,16,r,{lift:.16}),n.pin(s+14,12,r-20),n.pin(s+14,7,r+18),n.pin(s+17,3,r+8),n.pin(s+14,10,r);{let[o,a]=de(e,210,-18);ce(i,oe(o,a,26,110,.05),0,7,D.n3,{floor:0});for(let l=0;l<11;l++)i.box(.4,.8,8,o+13.2,5.4,a-50+l*10,l%3?D.n4:D.royal,.7)}{let[o,a]=de(e,260,30);ce(i,Yi(o,a,46,30,6),0,9,D.n2,{floor:4.2,mull:3})}xd(i,e,31,30,[300,620],[-30,20]);for(let[o,a,l,c]of[[46,520,30,44],[58,640,26,62],[66,760,30,80]]){let[h,u]=de(e,a,o);ce(i,Yi(h,u,l,l*.8,4),0,c,D.n2,{floor:3.1,mull:3.5})}lo(i,e,60,[60,480],[-40,60],7);{let[o,a]=de(e,900,40);n("RICHMOND HILL",o,30,a,{lift:.05})}},ridc(i,t,e,n){Pl(i,e,17,{off:40,len:760});let[s,r]=de(e,160,10);ce(i,oe(s,r,46,80),0,9,D.n4,{floor:4.5,floorOp:.3,mull:2,mullOp:.18}),ce(i,oe(s-4,r,32,64),9,52,D.n3,{floor:3.6,floorOp:.16,mull:2.4,mullOp:.12}),i.box(34,1.2,66,s-4,52.6,r,D.n4,.8),n.pin(s+12,46,r-18),n.pin(s+12,30,r+14),n.pin(s+23,6,r+22),n.pin(s+12,18,r-6);{let[o,a]=de(e,240,-20);ce(i,oe(o,a,18,40),0,14,D.n2,{floor:0}),dn(i,[oe(o,a,18,40).map(([c,h])=>[c,14,h]),oe(o,a,2,40).map(([c,h])=>[c,22,h])],D.n3,{op:.6,verts:[0,1,2,3],vop:.7});let l=a+24;ce(i,oe(o,l,9,9),0,26,D.n2,{floor:0}),dn(i,[oe(o,l,9,9).map(([c,h])=>[c,26,h]),oe(o,l,.4,.4).map(([c,h])=>[c,52,h])],D.n4,{op:.7,verts:[0,1,2,3],vop:.8})}{let[o,a]=de(e,330,24);i.poly(oe(o,a,140,110,.4).map(([l,c])=>[l,.1,c]),.4,!0),i.seg([o-60,.12,a-40,o+60,.12,a+40,o-50,.12,a+45,o+55,.12,a-35],.3)}lo(i,e,40,[270,400],[12,36],23);for(let o=0;o<9;o++){let[a,l]=de(e,420+bt(o*2.7)*380,-30+o*9+bt(o)*4),c=70+bt(o*4.1)*90,h=18+bt(o*1.3)*8,u=o%3===0?Yi(a,l,h,h,4):o%3===1?oe(a,l,h,h*.7,.3):null;u?ce(i,u,0,c,o%2?D.n3:D.n2,{floor:3,floorOp:.1,mull:2.8,op:.65}):Si(i,a,l,[[h*.55,0],[h*.55,c],[h*.4,c+6]],D.n3,{op:.6,n:24,ringOps:[.6,.6,.6]})}{let[o,a]=de(e,900,30);n("TORONTO",o,0,a,{lift:.3})}},brookfield(i,t,e,n){Pl(i,e,29,{off:40,len:760,cross:[-200,60,280]});let[s,r]=de(e,760,18),[o,a]=de(e,700,32),l=(M,v,E,S,x,T)=>{ce(i,Yi(M,v,E,S,4),0,x,D.n4,{floor:x/(T?53:49),floorOp:.13,mull:3,mullOp:.12}),ce(i,Yi(M,v,E-6,S-6,3),x,x+6,D.n3,{floor:0}),ce(i,Yi(M,v,E-14,S-14,2),x+6,x+12,D.n3,{floor:0})};l(s,r,46,40,249,!0),l(o,a,40,36,195,!1),n("TD CANADA TRUST TOWER \xB7 261 M",s,261,r,{lift:.04,pin:!0}),n("BAY WELLINGTON TOWER \xB7 207 M",o,207,a,{lift:.05,pin:!0});let c=(s+o)/2,h=(r+a)/2,u=o-s,f=a-r,d=Math.hypot(u,f),m=u/d,y=f/d,g=-y,p=m,_=[];for(let M=0;M<=26;M++){let v=-d/2+20+M*((d-40)/26),E=[];for(let S=0;S<=14;S++){let x=-1+2*S/14,T=27*(1-x*x*.55)-0,P=c+m*v+g*x*7,A=h+y*v+p*x*7;E.push([P,S===0||S===14?0:T,A])}_.push(E),i.poly(E,.7)}dn(i,_.map(M=>M.slice(1,14)),Me(.32),{op:0,capTop:!1}),n("ALLEN LAMBERT GALLERIA",c,27,h,{lift:.09,pin:!0});for(let[M,v,E,S]of[[2,360,36,223],[-12,420,34,179],[54,700,40,239]]){let[x,T]=de(e,v,M);ce(i,oe(x,T,E,E*.6),0,S,D.black,{floor:S/56,floorOp:.1,mull:3,mullOp:.08,op:.65})}{let[M,v]=de(e,360,2);n("TD CENTRE",M,223,v,{lift:.05,pin:!0})}Il(i,e,51,12,[900,1500],[60,85],[60,200])},hk(i,t,e,n){let[s,r]=de(e,900,30);i.box(2330,.4,2600,-1235,.2,r,Me(.28),0);let o=[];for(let c=0;c<90;c++){let h=-60-bt(c*3.1)*1500,u=r-1300+bt(c*7.3)*2600,f=8+bt(c)*30;o.push(h,.5,u-f/2,h,.5,u+f/2)}i.seg(o,.3),i.seg([-70,.5,r-1300,-70,.5,r+1300],.6);{let[c,h]=de(e,420,12);n("TOLO HARBOUR",c,0,h,{lift:.06})}let[a,l]=de(e,1900,24);Nl(i,a,l,620,702,2.1,{rings:14,color:D.n3,op:.45}),Nl(i,a+200,l+700,480,678,5.3,{rings:13,color:D.n3,op:.45}),n("MA ON SHAN \xB7 702 M",a,702,l,{lift:.03});for(let c=0;c<16;c++){let[h,u]=de(e,520+bt(c*4.3)*200,-4+c*2.6);ce(i,oe(h,u,20,20),0,110+bt(c)*60,D.n3,{floor:3,floorOp:.08,mull:4})}Nl(i,560,e-120,380,180,.7,{rings:9});for(let c=0;c<12;c++){let h=120+bt(c*2.2)*160,u=-1.6+bt(c*5.1)*1.5,f=560+Math.cos(u)*h*.85,d=e-120+Math.sin(u)*h*.85,m=180*Math.pow(Math.max(0,1-h*.85/390),1.2);ce(i,oe(f,d,30,18,u),m-2,m+18+bt(c)*20,D.n4,{floor:3.6,mull:3})}n("CUHK",560,180,e-120,{lift:.1})},gta(i,t,e,n){Pl(i,e,11,{off:40,len:760,cross:[-260,70,300]});for(let o=0;o<14;o++){let[a,l]=de(e,560+bt(o*3.3)*160,6+o*2.4),c=90+bt(o*5.1)*70,h=22+bt(o)*10;ce(i,o%3?oe(a,l,h,h*.8,bt(o*2)*.6):Yi(a,l,h,h,4),0,c,o%2?D.n3:D.n4,{floor:3,floorOp:.1,mull:3.2,mullOp:.08,op:.7})}{let[o,a]=de(e,600,22);n("NORTH YORK CENTRE",o,160,a,{lift:.05,pin:!0})}Il(i,e,41,12,[1200,1700],[-9,4],[30,110]);{let[o,a]=de(e,1400,-3);n("MARKHAM",o,80,a,{lift:.04,pin:!0})}let[s,r]=de(e,190,-14);for(let o=0;o<12;o++){let a=r-60+o*10.4,l=7+o%3*3;ce(i,oe(s,a,14,9.6),0,l,o%2?D.n3:D.n2,{floor:3.4,floorOp:.2,mull:2.4,mullOp:.2}),i.box(.4,.5,9,s+7.2,3.6,a,D.royal,.7)}n("NEWMARKET \xB7 MAIN ST",s,13,r,{lift:.12,pin:!0}),xd(i,e,7,34,[90,420],[14,46]),lo(i,e,70,[70,460],[-20,60],19);{let[o,a]=de(e,320,34);n("AURORA",o,10,a,{lift:.1,pin:!0})}},contact(i,t,e,n,s){let[r,o]=de(e,70,-2),a=Ah(Ne(2048,512,(l,c,h)=>{l.clearRect(0,0,c,h),l.fillStyle=_t(D.white),l.font=`600 300px ${Ie}`,l.textBaseline="middle",l.textAlign="center",l.fillText("Let's talk.",c/2,h/2)}),60,15);a.position.set(r,24,o),a.scale.setScalar(.62),a.rotation.y=Math.PI/2-.24,s.add(a),i.box(46,.8,2.4,r-1.5,18,o,D.n4,.8,Math.PI/2-.24);for(let l of[-19,-7,7,19]){let c=r-1.5,h=o+l;i.seg([c,0,h,c,18,h],.6)}i.box(3.4,1.4,1.2,0,1,e-120,D.royal,.9),Il(i,e,71,16,[400,1100],[0,70],[40,160])}};function Md(i,t,e,n=0,s=D.n4){let r=Math.cos(n),o=Math.sin(n),a=(u,f)=>[t+u*r+f*o,e-u*o+f*r];i.box(1.8,.7,4.4,t,.65,e,s,.7,n);let l=[[-.78,-1.1],[.78,-1.1],[.78,.9],[-.78,.9]].map(([u,f])=>a(u,f)),c=[[-.66,-.6],[.66,-.6],[.66,.55],[-.66,.55]].map(([u,f])=>a(u,f));dn(i,[l.map(([u,f])=>[u,1,f]),c.map(([u,f])=>[u,1.48,f])],D.n3,{op:.6,verts:[0,1,2,3],vop:.6});let h=[];for(let[u,f]of[[-.92,-1.4],[.92,-1.4],[-.92,1.4],[.92,1.4]]){let[d,m]=a(u,f);h.push(d,.05,m,d,.6,m)}i.seg(h,.5)}function Pl(i,t,e,{off:n=40,len:s=700,cross:r=[-180,40,260],lanes:o=2}={}){let a=-n,l=o*3.5,c=t-s/2,h=t+s/2,u=[];for(let m of[0,2*l])u.push(a-m,.06,c,a-m,.06,h);for(let m of[-3,2*l+3])u.push(a-m,.06,c,a-m,.06,h);i.seg(u,.45);let f=[];for(let m=c;m<h;m+=9)for(let y=1;y<2*o;y++)y!==o&&f.push(a-y*3.5,.06,m,a-y*3.5,.06,m+4);i.seg(f,.22),i.seg([a-l+.12,.06,c,a-l+.12,.06,h,a-l-.12,.06,c,a-l-.12,.06,h],.55);for(let m of r){let y=t+m;i.seg([a+3,.06,y-l,-1600,.06,y-l,a+3,.06,y+l,-1600,.06,y+l],.4);let g=[];for(let _=a-2*l-12;_>-1600;_-=10)g.push(_,.06,y,_-5,.06,y);i.seg(g,.2);let p=[];for(let _=-l+.6;_<l;_+=1.1)p.push(a-2*l-1,.06,y+_,a-2*l-5,.06,y+_);i.seg(p,.4)}let d=[];for(let m=c+6;m<h;m+=32)for(let[y,g]of[[a+1.5,-1],[a-2*l-1.5,1]])d.push(y,0,m,y,8,m,y,8,m,y+g*2.2,8.3,m);i.seg(d,.55);for(let m=0;m<Math.round(s/28);m++){let y=Math.floor(bt(e+m*3.7)*2*o),g=c+bt(e+m*5.3)*s;if(r.some(_=>Math.abs(g-t-_)<l+3))continue;let p=a-(y+.5)*3.5;Md(i,p,g,0,bt(e+m)>.5?D.n4:D.n2)}}function xd(i,t,e,n,[s,r],[o,a]){for(let l=0;l<n;l++){let[c,h]=de(t,s+bt(e+l*3.1)*(r-s),o+bt(e+l*4.7)*(a-o)),u=9+bt(e+l)*5,f=5+bt(e+l*2.3)*3,d=Math.round(bt(e+l*6.1))*Math.PI/2,m=oe(c,h,u,u*.75,d);ce(i,m,0,f,D.n3,{floor:0,op:.55}),dn(i,[m.map(([y,g])=>[y,f,g]),m.map(([y,g])=>[c+(y-c)*.15,f+u*.3,h+(g-h)*.15])],D.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}function Il(i,t,e,n,[s,r],[o,a],[l,c]){for(let h=0;h<n;h++){let u=s+bt(e+h*3.1)*(r-s),f=o+bt(e+h*5.7)*(a-o),d=l+Math.pow(bt(e+h*7.3),1.6)*(c-l),[m,y]=de(t,u,f),g=24+bt(e+h)*22,p=Math.floor(bt(e+h*9.1)*6),_=bt(e+h*2)*.5,M=[D.n3,D.n2,D.n4][h%3],v={floor:4,floorOp:.09,mull:4,mullOp:.07,op:.6};if(p===0)ce(i,Yi(m,y,g,g*.8,5,_),0,d,M,v);else if(p===1)ce(i,oe(m,y,g*1.3,g,_),0,d*.45,M,v),ce(i,oe(m,y,g,g*.75,_),d*.45,d*.8,M,v),ce(i,oe(m,y,g*.6,g*.5,_),d*.8,d,M,v);else if(p===2){Si(i,m,y,[[g*.5,0],[g*.5,d],[g*.36,d+5]],M,{op:.55,n:28,ringOps:[.6,.6,.6]});let E=[];for(let S=4;S<d;S+=4)E.push(co(m,y,g*.5+.05,S,28));E.forEach(S=>i.poly(S,.08,!0))}else if(p===3)ce(i,oe(m,y,g*1.8,g*1.4,_),0,14,D.n4,{...v,floor:4.6,floorOp:.2}),ce(i,oe(m,y,g,g*.45,_),14,d,M,v);else if(p===4){let E=oe(m,y,g,g*.7,_);ce(i,E,0,d,M,{...v,roof:!1}),dn(i,[E.map(([S,x])=>[S,d,x]),E.map(([S,x],T)=>[S,d+(T<2?18:2),x])],D.n4,{op:.6,verts:[0,1,2,3],vop:.7})}else{ce(i,oe(m,y,g*1.6,g*.8,_),0,10,D.n4,v);for(let E of[-1,1]){let[S,x]=[m+E*g*.45*Math.cos(_),y-E*g*.45*Math.sin(_)];ce(i,oe(S,x,g*.5,g*.5,_),10,d*(E>0?1:.86),M,v)}}}}function hy(i,t,e){{let[n,s]=de(t,640,48);ce(i,oe(n,s,46,46,.2),0,260,D.n2,{floor:4.4,mull:3,op:.7});let r=[];for(let o=0;o<4;o++)r.push(oe(n,s,46-o*9,46-o*9,.2).map(([a,l])=>[a,260+o*8,l]));dn(i,r,D.n3,{op:.6,verts:[0,1,2,3],vop:.7}),e("SCOTIA PLAZA \xB7 275 M",n,275,s,{lift:.04})}{let[n,s]=de(t,760,56);ce(i,oe(n,s,50,50,.2),0,298,D.n4,{floor:4,floorOp:.12,mull:2.4,op:.7}),e("FIRST CANADIAN PLACE \xB7 298 M",n,298,s,{lift:.04})}{let[n,s]=de(t,380,36),r=(o,a,l,c)=>[0,1,2].map(h=>[o+Math.cos(c+h*2.094)*l,a+Math.sin(c+h*2.094)*l]);ce(i,r(n,s,34,.3),0,180,D.royal,{floor:4.5,floorOp:.2,mull:3,op:.55}),ce(i,r(n+40,s+30,26,2.4),0,112,D.royal,{floor:4.5,floorOp:.2,mull:3,op:.55}),e("ROYAL BANK PLAZA",n,180,s,{lift:.06})}{let[n,s]=de(t,520,-6);for(let[r,o]of[[0,240],[80,200]]){let a=oe(n,s+r,40,30,.1);ce(i,a,0,o,D.n3,{floor:4,mull:2.6,op:.65,roof:!1}),dn(i,[a.map(([l,c])=>[l,o,c]),a.map(([l,c],h)=>[l,o+(h===0||h===3?14:0),c])],D.n4,{op:.7,verts:[0,1,2,3],vop:.7})}e("CIBC SQUARE",n,254,s,{lift:.05})}}function uy(i,t,e,n){let s=[],r=[];for(let o of[-1,1])for(let a=t;a>e;){let l=140+bt(n+a*.01)*160,c=o*(30+bt(n+a)*30);for(let h=0;h<6;h++){let u=110+bt(n+a*.3+h)*180,f=c,d=c+o*u,m=a,y=a-l,g=bt(n+h*7+a)>.5;if(r.push(f,.06,m,d,.06,m,d,.06,m,d,.06,y,d,.06,y,f,.06,y,f,.06,y,f,.06,m),g)for(let p=m-6;p>y;p-=9)s.push(f,.05,p,d,.05,p);else for(let p=9;p<u;p+=9)s.push(f+o*p,.05,m,f+o*p,.05,y);if(bt(n+h*3.3+a*.7)>.8){let p=(f+d)/2,_=(m+y)/2,M=oe(p,_,14,24);ce(i,M,0,7,D.n3,{floor:0,op:.6}),dn(i,[M.map(([v,E])=>[v,7,E]),oe(p,_,.6,24).map(([v,E])=>[v,12,E])],D.n2,{op:.5,verts:[0,1,2,3],vop:.6}),Si(i,p+13,_,[[3.2,0],[3.2,16],[2.6,18.4],[.3,19.6]],D.n4,{op:.5,n:16,ringOps:[.6,.4,.5,0]})}if(c=d+o*8,Math.abs(c)>1100)break}a-=l+8}i.seg(s,.1),i.seg(r,.26)}function _d(i,t,e,n,s){let r=(f,d)=>{let m=1.69*d,y=1.85*(.4+.6*d),g=1+y,p=[];for(let _=0;_<14;_++){let M=_/14*Math.PI*2,v=Math.cos(M),E=Math.sin(M);p.push([t+m*Math.sign(v)*Math.pow(Math.abs(v),.5),Math.max(1.05,g+y*Math.sign(E)*Math.pow(Math.abs(E),.5)),f])}return p},o=[],a=[];for(let f=0;f<=8;f++){let d=f/8;o.push(e+s*15*d),a.push(.08+.92*Math.sin(d*Math.PI/2))}o.push(e+s*(n-15)),a.push(1);for(let f=1;f<=8;f++){let d=1-f/8;o.push(e+s*(n-15*d)),a.push(.08+.92*Math.sin(d*Math.PI/2))}let c=o.map((f,d)=>r(f,a[d]));dn(i,c,D.n4,{op:0,ringOps:c.map((f,d)=>d===0||d===c.length-1?.6:d%4===0?.25:0),verts:[0,3,7,11],vop:.6});let h=e+s*15,u=e+s*(n-15);for(let f of[-1,1]){i.seg([t+f*1.7,2.75,h,t+f*1.7,2.75,u,t+f*1.7,2.25,h,t+f*1.7,2.25,u],.5),i.box(.04,.16,Math.abs(u-h),t+f*1.71,1.75,(h+u)/2,D.royal,0);for(let d=0;d<n-2*15;d+=26){let m=h+s*d;i.seg([t+f*1.71,1.2,m,t+f*1.71,3.3,m],.45)}}}function lo(i,t,e,[n,s],[r,o],a){for(let l=0;l<e;l++){let[c,h]=de(t,n+bt(a+l*1.7)*(s-n),r+bt(a+l*4.9)*(o-r)),u=7+bt(a+l)*6,f=2.6+bt(a+l*3)*1.6;Si(i,c,h,[[.2,0],[.2,u*.35],[f,u*.45],[f*.9,u*.75],[.2,u]],D.n3,{op:.22,n:10,ringOps:[0,0,.5,.25,0]})}}function yd(i,t,e,n,s,r=null){let o=t*(1.85+s/2),a=t*1.85,l=t*(1.85+s);if(!r)i.box(s,1.15,n,o,.575,e,D.n3,.75);else{let f=new yn([[a,e-n/2],[l,e-n/2],[l,e+n/2],[a,e+n/2]].map(([m,y])=>new xt(m,-y)));f.holes.push(new Bi([[r.x0,r.z0],[r.x0,r.z1],[r.x1,r.z1],[r.x1,r.z0]].map(([m,y])=>new xt(m,-y))));let d=new gi(f,{depth:1.15,bevelEnabled:!1});d.rotateX(-Math.PI/2),i.solid(d,D.n3,.75,30)}let c=[];for(let f=e-n/2;f<=e+n/2;f+=2.4)r&&f>r.z0-.01&&f<r.z1+.01?c.push(a,1.152,f,Math.min(a,l)===a?r.x0:r.x1,1.152,f,r.x1,1.152,f,l,1.152,f):c.push(a,1.152,f,l,1.152,f);i.seg(c,.12),i.box(.32,.02,n,t*2.35,1.16,e,D.royal,0),i.seg([t*2.19,1.172,e-n/2,t*2.19,1.172,e+n/2,t*2.51,1.172,e-n/2,t*2.51,1.172,e+n/2],.7);let h=5.6,u=5.4;i.box(u,.3,n-10,t*(1.6+u/2),h,e,D.n4,.8),i.box(.12,.55,n-10,t*1.58,h-.05,e,D.n3,.8);for(let f=e-n/2+10;f<=e+n/2-10;f+=16)i.box(.24,h-1.15,.24,t*(1.6+u*.62),(h+1.15)/2,f,D.n4,.7);i.seg([t*2.6,h-.16,e-n/2+7,t*2.6,h-.16,e+n/2-7],.9)}var Sd=[[-26,6],[-23.2,7],[0,7],[2.8,8],[26,8],[28.8,9]],Ll=null;function fy(){return Ll||(Ll=Ne(1024,512,(i,t,e)=>{i.clearRect(0,0,t,e),[6,7,8,9].forEach((o,a)=>{let l=a*256;i.fillStyle=_t(D.royal),i.beginPath(),i.roundRect(l+24,24,208,208,28),i.fill(),i.strokeStyle=_t(D.white,.9),i.lineWidth=6,i.beginPath(),i.roundRect(l+40,40,176,176,18),i.stroke(),i.fillStyle=_t(D.white),i.font=`600 120px ${Ie}`,i.textAlign="center",i.textBaseline="middle",i.fillText(String(o),l+128,122),i.font=`500 26px ${Le}`,i.fillText("CAR",l+128,196)}),i.fillStyle=_t(D.white),i.beginPath(),i.arc(128,384,118,0,Math.PI*2),i.fill(),i.strokeStyle=_t(D.black),i.lineWidth=8,i.beginPath(),i.arc(128,384,110,0,Math.PI*2),i.stroke();for(let o=0;o<60;o++){let a=o/60*Math.PI*2,l=o%5?98:84;i.lineWidth=o%5?3:8,i.beginPath(),i.moveTo(128+Math.sin(a)*l,384-Math.cos(a)*l),i.lineTo(128+Math.sin(a)*104,384-Math.cos(a)*104),i.stroke()}let n=(o,a,l,c)=>{i.strokeStyle=c,i.lineWidth=l,i.lineCap="round",i.beginPath(),i.moveTo(128-Math.sin(o)*14,384+Math.cos(o)*14),i.lineTo(128+Math.sin(o)*a,384-Math.cos(o)*a),i.stroke()};n((10+9/60)/12*Math.PI*2,58,10,_t(D.black)),n(9/60*Math.PI*2,88,7,_t(D.black)),n(32/60*Math.PI*2,92,3,_t(D.royal));let s=256,r=256;i.fillStyle=_t(D.black),i.fillRect(s,r,768,256),i.strokeStyle=_t(D.white,.6),i.lineWidth=4,i.strokeRect(s+8,r+8,752,240),i.fillStyle=_t(D.royal),i.fillRect(s+8,r+8,752,58),i.fillStyle=_t(D.white),i.textBaseline="middle",i.textAlign="left",i.font=`600 34px ${Ie}`,i.fillText("Bullet Train",s+30,r+38),i.textAlign="right",i.font=`500 26px ${Le}`,i.fillText("TRACK 7",s+740,r+38),i.textAlign="left",i.font=`500 30px ${Le}`,i.fillStyle=_t(D.white,.75),i.fillText("CARS",s+30,r+116),i.fillStyle=_t(D.white),i.font=`600 64px ${Ie}`,i.fillText("6  \xB7  7  \xB7  8  \xB7  9",s+150,r+118),i.font=`500 26px ${Le}`,i.fillStyle=_t(D.white,.75),i.fillText("ALL SEATS RESERVED  \xB7  STAND BEHIND THE GATES",s+30,r+196)}),Ll)}function dy(i){let t=[],e=[];for(let[s,r,o,a,l,c,h,u,f,d]of i){let m;d==="up"?m=[[s+a/2,r,o+l/2],[s+a/2,r,o-l/2],[s-a/2,r,o-l/2],[s-a/2,r,o+l/2]]:d==="+x"?m=[[s,r-l/2,o+a/2],[s,r-l/2,o-a/2],[s,r+l/2,o-a/2],[s,r+l/2,o+a/2]]:m=[[s,r-l/2,o-a/2],[s,r-l/2,o+a/2],[s,r+l/2,o+a/2],[s,r+l/2,o-a/2]];let y=[[c,h],[u,h],[u,f],[c,f]];for(let g of[0,1,2,0,2,3])t.push(...m[g]),e.push(...y[g])}let n=new ve;return n.setAttribute("position",new ie(t,3)),n.setAttribute("uv",new ie(e,2)),n.computeBoundingSphere(),new Jt(n,new he({map:fy(),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function Rh(i,t,e,n){let s=t-n*.1;i.box(.5,.06,2.4,s,1.6,e,D.n4,.75),i.box(.06,.45,2.4,s-n*.25,1.9,e,D.n4,.7);for(let r of[-1,1])i.box(.42,.45,.06,s,1.37,e+r*1,D.n3,.7)}function Dl(i,t,e,n){i.box(.75,1.85,1,t,1.15+.925,e,D.n3,.8);let s=t+n*.376;i.seg([s,1.5,e-.42,s,2.85,e-.42,s,2.85,e-.42,s,2.85,e+.2,s,2.85,e+.2,s,1.5,e+.2,s,1.5,e+.2,s,1.5,e-.42],.8);let r=[];for(let o=1.75;o<2.8;o+=.27)r.push(s,o,e-.42,s,o,e+.2);i.seg(r,.35),i.box(.02,.18,.18,s,2.2,e+.32,D.royal,.6),i.box(.02,.12,.5,s,1.3,e-.1,D.black,.6)}function wh(i,t,e,n){let s=t*2.05,r=1.15,o=1.15+1.25,a=e-56,l=e+58,c=.82,h=Sd.map(([_])=>e+_),u=[],f=a;for(let _ of h)u.push([f,_-c-.32]),f=_+c+.32;u.push([f,l]);for(let[_,M]of u){if(M-_<.2)continue;i.box(.08,.14,M-_,s,r+.07,(_+M)/2,D.n4,.6),i.box(.12,.05,M-_,s,o,(_+M)/2,D.royal,.85);let v=[];for(let E=_;E<=M+.01;E+=1.6)v.push(s,r+.14,E,s,o,E);i.seg(v,.55),i.seg([s,r+.7,_,s,r+.7,M],.14)}for(let _ of h)for(let M of[-1,1]){let v=_+M*(c+.16);i.box(.3,1.3,.32,s+t*.05,r+.65,v,D.n4,.85),i.box(.02,.06,.12,s-t*.1,o-.12,v,D.white,0)}let d=()=>new ue,m=d(),y=d();for(let _ of h)for(let[M,v]of[[m,-1],[y,1]]){let E=_+v*c,S=_;M.seg([s,r+.15,E,s,o-.08,E,s,o-.08,E,s,o-.08,S,s,o-.08,S,s,r+.15,S,s,r+.15,S,s,r+.15,E],.75),M.seg([s,r+.6,E+v*-.1,s,r+1,E+v*-.35],.3)}if(!n){for(let _ of[m,y])for(let[M,v]of _.lines)v.forEach(E=>i.seg(Array.from(E),M));return null}let g=m.build(),p=y.build();return{groups:[g,p],set(_){let M=c*_;g.position.z=-M,p.position.z=M}}}function py(i,t,e,n,s){wh(i,-1,n,!1);let r=e===0?wh(i,1,n,!0):(wh(i,1,n,!1),null);for(let[a,l]of Sd){let c=(l-6)*.25,h=[c,.5,c+.25,1];t.push([2.95,1.162,n+a,.9,.9,...h,"up"]),t.push([-2.95,1.162,n+a,.9,.9,...h,"up"])}for(let a of[-1,1]){for(let c of[n+18,n-21])t.push([a*4.31,4.65,c,2.4,.8,.25,0,1,.5,a<0?"+x":"-x"]),i.box(.08,.86,2.48,a*4.36,4.65,c,D.black,.8),i.seg([a*4.36,5.08,c-.9,a*4.36,5.6,c-.9,a*4.36,5.08,c+.9,a*4.36,5.6,c+.9],.6);let l=n-7.5;t.push([a*4.31,4.5,l,.62,.62,0,0,.25,.5,a<0?"+x":"-x"]),i.seg([a*4.36,4.81,l,a*4.36,5.6,l],.6)}let o=-1;for(let a of[6.5,-11,26,-32])Rh(i,o*6.7,s+a,1);if(Dl(i,o*8.5,s+15,1),Dl(i,o*8.5,s+16.1,1),e===0){for(let h of[22,38,-14,-30])Rh(i,9.6,h,-1);Dl(i,11.3,-8,-1),Dl(i,11.3,-9.1,-1);let a=s+44,l=-6.6;i.box(3.6,2.7,9,l,1.15+1.35,a,D.n2,.8);let c=[];for(let h=a-4.5;h<=a+4.5;h+=1.5)c.push(l+1.81,1.2,h,l+1.81,3.8,h);i.seg(c,.55),i.box(3.8,.12,9.2,l,3.9,a,D.n4,.8)}else{let a=s+38,l=-5.4;i.box(2.8,2.6,8,l,1.15+1.3,a,D.n2,.8);let c=[];for(let h=a-4;h<=a+4;h+=1.6)c.push(l+1.41,1.2,h,l+1.41,3.75,h);i.seg(c,.55),i.box(3,.12,8.2,l,3.8,a,D.n4,.8)}return r}function bd(i){let t=new Wn;t.background=new Qt(D.bg),t.fog=new pi(D.bg,320,3400),Ch(i);let e=i.length,n=as(e-1)-1600,s=1200,r=i.map((b,C)=>as(C)),o=(b,C)=>r.some(R=>Math.abs(b-R)<C),a=Ne(8,512,(b,C,R)=>{let w=b.createLinearGradient(0,0,0,R);w.addColorStop(0,_t(D.bg)),w.addColorStop(.34,_t(D.bg)),w.addColorStop(.47,_t(D.n3)),w.addColorStop(.5,_t(D.n4)),w.addColorStop(.52,_t(D.bg)),w.addColorStop(1,_t(D.bg)),b.fillStyle=w,b.fillRect(0,0,C,R)}),l=new Jt(new qn(5e3,32,32),new he({map:a,side:We,fog:!1,depthWrite:!1}));l.renderOrder=-10,t.add(l);let c=new le,h=new Jt(new me(9e3,9e3),new he({color:D.navy,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}));h.rotation.x=-Math.PI/2,h.position.y=-.03,c.add(h);let u=ld(),f=new yn([[-4500,-4500],[4500,-4500],[4500,4500],[-4500,4500]].map(([b,C])=>new xt(b,C)));f.holes.push(new Bi([[u.x0,-u.z0],[u.x0,-u.z1],[u.x1,-u.z1],[u.x1,-u.z0]].map(([b,C])=>new xt(b,C))));let d=new Jt(new zi(f),h.material);d.rotation.x=-Math.PI/2,d.position.y=-.03,d.visible=!1,c.add(d);let m=!1;{let b=new ue,C=4e3,R=[],w=[];for(let L=-C;L<=C;L+=25)(L%100===0?w:R).push(L,0,-C,L,0,C,-C,0,L,C,0,L);b.seg(R,.07),b.seg(w,.16),c.add(b.build())}t.add(c);let y=new ue,g=s-n,p=(s+n)/2;y.box(3.6,.3,g,0,.15,p,D.n2,0),y.seg([-1.8,.3,s,-1.8,.3,n,1.8,.3,s,1.8,.3,n],.4),y.seg([-.72,.42,s,-.72,.42,n,.72,.42,s,.72,.42,n],.9);let _=[];for(let b=s;b>n;b-=.65)_.push(-1.25,.31,b,1.25,.31,b);y.seg(_,.22);let M=[],v=[];for(let b=s;b>n;b-=50)if(!o(b,125)){M.push(-3.6,0,b,-3.6,7.4,b,-3.6,6.5,b,.6,6.5,b,-3.6,7,b,.2,6.5,b);for(let C=0;C<50;C+=10)M.push(0,5.45,b-C,0,6.5-Math.sin(C/50*Math.PI)*.4,b-C)}y.seg(M,.55),y.seg([0,5.45,s,0,5.45,n],.5);for(let b=s;b>n;b-=4)o(b,125)||v.push(-6.2,0,b,-6.2,1.3,b,6.2,0,b,6.2,1.3,b);y.seg(v,.25);for(let b of[-6.2,6.2])for(let C of[.6,1.3])y.seg([b,C,s,b,C,n],.22);for(let b=0;b<70;b++){let C=260+bt(b*3.3)*420,R=bt(b*2.3)>.4?-1:1,w=s-bt(b*5.1)*g,L=R*(C*1.4+80+bt(b*7.7)*1500);o(w,900)&&Math.abs(L)<1500||Nl(y,L,w,C,70+bt(b*9.1)*260,b*1.37,{rings:8+Math.floor(bt(b)*5)})}for(let b=0;b<46;b++){let C=bt(b*3.3)>.45?-1:1,R=s-bt(b*7.9)*g,w=C*(70+bt(b*5.1)*380);if(o(R,520)||bt(b*1.9)>.55)continue;let L=4+Math.floor(bt(b*2.2)*9);for(let U=0;U<L;U++){let B=w+(bt(b*9+U)-.5)*90,X=R+(bt(b*11+U*3)-.5)*140;if(Math.abs(B)<14)continue;let k=9+bt(U*4.7+b)*7,z=5+bt(U*3.1+b)*5,O=bt(U+b)*3,Z=oe(B,X,k,k*.75,O);ce(y,Z,0,z,D.n3,{floor:0,op:.55}),dn(y,[Z.map(([ct,Y])=>[ct,z,Y]),Z.map(([ct,Y])=>[B+(ct-B)*.15,z+k*.3,X+(Y-X)*.15])],D.n2,{op:.4,verts:[0,1,2,3],vop:.5})}}for(let b=1;b<e;b++){let C=as(b-1),R=as(b);C-R>2400&&uy(y,C-600,R+600,b*13.7)}y.seg([-140,.05,s,-140,.05,n,-156,.05,s,-156,.05,n],.35);{let b=[];for(let C=s;C>n;C-=24)b.push(-148,.05,C,-148,.05,C-10);y.seg(b,.2)}for(let b=0;b<160;b++){let C=s-bt(b*2.9+.3)*g;o(C,160)||Md(y,bt(b*1.3)>.5?-144:-152,C,0,bt(b*7.1)>.5?D.n4:D.n3)}t.add(y.build());let E=[],S=null;i.forEach((b,C)=>{let R=as(C),w=new le,L=new ue,U=C>0?i[C-1].name:"",B=C<e-1?i[C+1].name:"",X=R+ry;yd(L,-1,R-10,230,7.2),yd(L,1,R-10,230,C===0?10:6,C===0?u:null);let k=new he({map:ay(b.name,C===0?"Start of the line":b.kick.indexOf(b.when)>=0?b.kick:b.when+" \xB7 "+b.kick,U,B)});k.color.setScalar(.92);for(let et of[X+7.5,X-42,X+36,X-80,X+74]){let ft=new Jt(new me(2.1,.79),k);ft.rotation.y=Math.PI/2,ft.position.set(-4.27,3.2,et),w.add(ft),L.box(.06,.87,2.18,-4.31,3.2,et,D.n4,.8),L.seg([-4.31,1.15,et-.9,-4.31,3.2-.44,et-.9,-4.31,1.15,et+.9,-4.31,3.2-.44,et+.9],.8)}for(let et of[X-1.95,X+36,X-42]){let ot=new Jt(new me(3.3,1.24),k);ot.rotation.y=-Math.PI/2,ot.position.set(4.27,3.15,et),w.add(ot),L.box(.06,1.34,3.42,4.31,3.15,et,D.n4,.8),L.seg([4.31,1.15,et-1.5,4.31,2.48,et-1.5,4.31,1.15,et+1.5,4.31,2.48,et+1.5],.8)}let z=new he({map:ly(b.name,C===0?"Bullet Train \xB7 Track 7":"Stop "+C+" \xB7 "+b.when)});for(let et of[X-22,X+58]){let ot=new Jt(new me(9,1.12),z);ot.rotation.y=Math.PI/2,ot.position.set(-1.5,4.75,et),w.add(ot);let ft=new Jt(new me(9,1.12),z);ft.rotation.y=-Math.PI/2,ft.position.set(1.5,4.75,et+14),w.add(ft)}if(C===0){for(let st=-120;st<=100;st+=9){let St=[];for(let Ot=0;Ot<=40;Ot++){let At=Ot/40*Math.PI;St.push([1.6+Math.cos(At)*29,4.2+Math.sin(At)*15,st])}L.poly(St,.42);for(let Ot of[-27.4,-11.8,12.9,30.6])L.seg([Ot,1.15,st,Ot,4.2+15*Math.sqrt(Math.max(0,1-((Ot-1.6)/29)**2))-.2,st],.3)}for(let st=1;st<20;st++){let St=st/20*Math.PI;L.seg([1.6+Math.cos(St)*29,4.2+Math.sin(St)*15,-120,1.6+Math.cos(St)*29,4.2+Math.sin(St)*15,100],st%5?.12:.3)}for(let st of[-11.8,-27.4,13.9,29.5]){L.box(3.6,.3,340,st,.15,-10,D.n2,0),L.seg([st-.72,.42,160,st-.72,.42,-180,st+.72,.42,160,st+.72,.42,-180],.8);let St=[];for(let Ot=160;Ot>-180;Ot-=.65)St.push(st-1.25,.31,Ot,st+1.25,.31,Ot);L.seg(St,.16)}for(let[st,St]of[[-13.65,-25.55],[15.75,27.65]]){let Ot=Math.abs(St-st),At=(st+St)/2;L.box(Ot,1.15,230,At,.575,-10,D.n3,.75);for(let Tt of[st,St]){let Bt=[];for(let rt=104;rt>-124;rt-=.6)Bt.push(Tt-Math.sign(Tt-At)*.5,1.16,rt,Tt-Math.sign(Tt-At)*.5,1.16,rt-.3);L.seg(Bt,.35)}for(let Tt=90;Tt>-120;Tt-=24)L.box(.5,3.4,.5,At,2.85,Tt,D.n4,.6),Rh(L,At,Tt+6,1)}_d(L,-11.8,66,104,-1),_d(L,29.5,-70,104,1);for(let[st,St,Ot]of[[3.2,-9,"7"],[12,-9,"8"],[3.2,30,"7"],[12,30,"8"]]){let At=Ah(Ne(256,256,(Tt,Bt,rt)=>{Tt.fillStyle=_t(D.royal),Tt.fillRect(0,0,Bt,rt),Tt.strokeStyle=_t(D.white),Tt.lineWidth=8,Tt.strokeRect(10,10,Bt-20,rt-20),Tt.fillStyle=_t(D.white),Tt.font=`700 170px ${Ie}`,Tt.textAlign="center",Tt.textBaseline="middle",Tt.fillText(Ot,Bt/2,rt/2+8)},{aniso:16}),1.3,1.3);for(let Tt of[-1,1]){let Bt=Tt>0?At:At.clone();Bt.position.set(st+Tt*.03,5.2,St),Bt.rotation.y=Tt*Math.PI/2,w.add(Bt)}L.box(.04,1.36,1.36,st,5.2,St,D.black,.8),L.seg([st,5.85,St-.5,st,7.6,St-.5,st,5.85,St+.5,st,7.6,St+.5],.6)}for(let[st,St,Ot]of[[13,"Bullet Train","Track 7"],[-16,"Next: "+(i[1]?i[1].name:""),"Now boarding"]]){let At=Ah(Ne(1024,256,(Tt,Bt,rt)=>{Tt.fillStyle=_t(D.black),Tt.fillRect(0,0,Bt,rt),Tt.strokeStyle=_t(D.white,.7),Tt.lineWidth=4,Tt.strokeRect(6,6,Bt-12,rt-12),Tt.fillStyle=_t(D.white),Tt.font=`600 96px ${Ie}`,Tt.textBaseline="middle",Tt.fillText(St,44,rt/2-6),Tt.font=`500 44px ${Le}`,Tt.fillStyle=_t(D.white,.75),Tt.textAlign="right",Tt.fillText(Ot.toUpperCase(),Bt-44,rt/2-2),Tt.fillStyle=_t(D.royal),Tt.fillRect(6,rt-22,Bt-12,16)}),5.6,1.4);At.position.set(4.6,5,st),At.rotation.y=-Math.PI/2,w.add(At),L.seg([4.6,5.7,st-2.4,4.6,7.4,st-2.4,4.6,5.7,st+2.4,4.6,7.4,st+2.4],.6)}}let O=[],Z=py(L,O,C,R,X);Z&&(Z.groups.forEach(et=>w.add(et)),S=Z),w.add(dy(O));let ct=[],Y=cy(w,L,X,ct);gd[b.id]&&gd[b.id](L,R,X,Y,w),L._extra&&L._extra.forEach(et=>w.add(et)),w.add(L.build()),t.add(w),E.push({g:w,zc:R,pins:ct})});let x=Cl(!0);x.group.rotation.y=Math.PI/2,x.group.position.set(Zt.TX,Zt.TY,Zt.TZ),t.add(x.group);let T=new Jt(new Pe(u.x1-u.x0,.06,u.z1-u.z0),new he({color:D.n3}));T.position.set((u.x0+u.x1)/2,1.12,(u.z0+u.z1)/2),t.add(T);function P(b){m=!!b,x.group.visible=m,T.visible=!m,h.visible=!m,d.visible=m}P(!1);function A(b,C,R){l.position.copy(R.position),m?(c.position.x=0,c.position.z=0,x.update(b)):(c.position.x=Math.round(R.position.x/100)*100,c.position.z=Math.round(R.position.z/100)*100);for(let w of E)w.g.visible=Math.abs(R.position.z-w.zc)<3600}return{scene:t,update:A,setWell:P,setGate:b=>S&&S.set(b),pins:b=>E[b]?E[b].pins:[]}}var In=(i,t,e)=>i<t?t:i>e?e:i,Ks=i=>(i=In(i,0,1),i*i*(3-2*i)),Ln=i=>(i=In(i,0,1),i*i*i*(i*(i*6-15)+10)),Ed=i=>1-Math.pow(1-In(i,0,1),3),Ph=(i,t,e)=>i+(t-i)*e;var Ol=Math.PI/180;function Td(i,t){let e=i.length,n=[],s=new Array(e).fill(0);for(let r=0;r<e-1;r++)n.push((t[r+1]-t[r])/Math.max(1e-6,i[r+1]-i[r]));for(let r=1;r<e-1;r++)s[r]=n[r-1]*n[r]<=0?0:(n[r-1]+n[r])/2;for(let r=0;r<e-1;r++){if(n[r]===0){s[r]=0,s[r+1]=0;continue}let o=s[r]/n[r],a=s[r+1]/n[r],l=o*o+a*a;if(l>9){let c=3/Math.sqrt(l);s[r]=c*o*n[r],s[r+1]=c*a*n[r]}}return r=>{if(r<=i[0])return t[0];if(r>=i[e-1])return t[e-1];let o=0;for(;o<e-2&&r>i[o+1];)o++;let a=i[o+1]-i[o],l=(r-i[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*s[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*s[o+1]}}var Ih=9.2;function wd(i,t,e,n){let s=ad(e),r=n.clone().sub(e),o=new G(-r.z,r.y,r.x),a=Math.atan2(-o.x,-o.z)/Ol,l=Math.atan2(o.y,Math.hypot(o.x,o.z))/Ol,c=Zt.BZ,h=1.7,u=Zt.RISE+1.62,f=[[0,h,i+40,0,t],[0,h,15,0,1.5],[0,h,Ih,0,-4],[0,h,7.6,0,-3],[0,h,2.2,0,-2],[0,h,-3.8,0,0],[0,h,-8.4,0,0],[.42,h,-11.8,-36,0],[2.3,h,c+.18,-80,1.5],[4.6,h,c,-90,5]];for(let O=6;O<=Zt.E1+.9;O+=.75){let Z=In((O-Zt.E0)/(Zt.E1-Zt.E0),0,1),ct=O<Zt.E0?5+3*Ln((O-5)/2):8-8*Ln((Z-.72)/.28);f.push([O,Th(O)+1.66,c,-90,ct])}f.push([Zt.TOP-.2,u,c-.05,-91,-.5]),f.push([Zt.TOP+1.5,u,c-.55,-72,-1]),f.push([Zt.TOP+3,u,c-1.85,-40,-1]),f.push([s.x,u,s.z,a,l]);let d=f.map(O=>new G(O[0],O[1],O[2])),m=new ks(d,!1,"centripetal"),y=4e3,g=m.getLengths(y),p=g[y],_=f.map((O,Z)=>{let ct=Z/(f.length-1);return g[Math.round(ct*y)]}),M=Td(_,f.map(O=>O[3])),v=Td(_,f.map(O=>O[4])),E=.02,S=Math.ceil(p/E)+1,x=new Float32Array(S),T=new Float32Array(S),P=new G,A=O=>O.z>.5?6.2:O.x<Zt.E0-.6?4.4:O.x<=Zt.E1+.4?Zt.RIDE/Math.cos(Math.PI/6):3.1,b=new Float32Array(S);for(let O=0;O<S;O++)m.getPointAt(Math.min(1,O*E/p),P),b[O]=A(P);let C=Math.round(1.6/E),R=0,w=new Float64Array(S+1);for(let O=0;O<S;O++)R+=b[O],w[O+1]=R;for(let O=0;O<S;O++){let Z=Math.max(0,O-C),ct=Math.min(S,O+C+1);x[O]=(w[ct]-w[Z])/(ct-Z)}for(let O=0;O<S;O++){m.getPointAt(Math.min(1,O*E/p),P);let Z=Math.abs(P.z-Ih);x[O]*=.06+.94*Ln(Z/2.6)}for(let O=0;O<S;O++){let Z=O*E;x[O]=Math.max(.02,Math.min(x[O],.45+Math.sqrt(2*2.4*Z),Math.sqrt(2*1.5*Math.max(0,p-Z))))}T[0]=0;for(let O=1;O<S;O++)T[O]=T[O-1]+E*2/(x[O]+x[O-1]);let L=T[S-1],U=L;for(let O=0;O<S;O++)if(m.getPointAt(Math.min(1,O*E/p),P),P.z<=Ih){U=T[O];break}let B=p,X=p;for(let O=0;O<S;O++)if(m.getPointAt(Math.min(1,O*E/p),P),B===p&&P.z<Zt.CUT_Z&&P.x<.5&&(B=O*E),X===p&&P.x>Zt.E0){X=O*E;break}let k=new G,z=new G;return{T:L,L:p,sCut:B,sEsc:X,tStop:U,at(O){let Z;if(O>=L)Z=p;else{let et=0,ot=S-1;for(;ot-et>1;){let st=et+ot>>1;T[st]<=O?et=st:ot=st}let ft=(O-T[et])/Math.max(1e-6,T[ot]-T[et]);Z=(et+ft)*E}Z=In(Z,0,p),m.getPointAt(Z/p,k);let ct=M(Z)*Ol,Y=v(Z)*Ol;return z.set(-Math.sin(ct)*Math.cos(Y),Math.sin(Y),-Math.cos(ct)*Math.cos(Y)),{s:Z,pos:k,dir:z,done:O>=L}}}}var ho=new G;function Fn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ho.copy(t),ho[n]=0,ho.normalize();let c=.5*o/(o+a),h=1-ho.angleTo(i)/l;return Math.sign(ho[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ul=class i extends Pe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new G,c=new G,h=new G(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,y=new G,g=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:y.set(1,0,0),d[_+0]=Fn(y,c,"z","y",r,n),d[_+1]=1-Fn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[_+0]=1-Fn(y,c,"z","y",r,n),d[_+1]=1-Fn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[_+0]=1-Fn(y,c,"x","z",r,t),d[_+1]=Fn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[_+0]=1-Fn(y,c,"x","z",r,t),d[_+1]=1-Fn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[_+0]=1-Fn(y,c,"x","y",r,t),d[_+1]=1-Fn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[_+0]=Fn(y,c,"x","y",r,t),d[_+1]=1-Fn(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Fl=.16,Bl=.0747,bi=2771912;var my=990546,gy=1253722,cs=.0021;function xy(i,t,e){let n=Ne(1200,560,(o,a,l)=>s(o,a,l,e.stamped),{aniso:16});return n.userData.redraw=()=>{let o=n.userData.ctx;s(o,1200,560,e.stamped),n.needsUpdate=!0},n;function s(o,a,l,c){o.clearRect(0,0,a,l);let h=46;o.fillStyle=_t(D.white),o.beginPath(),o.roundRect(0,0,a,l,h),o.fill(),o.globalCompositeOperation="destination-out";for(let d of[0,a])o.beginPath(),o.arc(d,l*.6,26,0,Math.PI*2),o.fill();o.globalCompositeOperation="source-over",o.strokeStyle=_t(D.royal),o.lineWidth=8,o.beginPath(),o.roundRect(14,14,a-28,l-28,h-12),o.stroke(),o.fillStyle=_t(D.royal),o.fillRect(14,14,26,l-28);let u=84;o.textBaseline="alphabetic",o.font=`600 34px ${Le}`,o.fillStyle=_t(D.royal),o.textAlign="left",o.fillText("BULLET TRAIN",u,92),o.textAlign="right",o.fillText("ONE WAY",a-64,92),o.setLineDash([14,12]),o.strokeStyle=_t(D.navy,.25),o.lineWidth=4,o.beginPath(),o.moveTo(u,122),o.lineTo(a-64,122),o.moveTo(u,448),o.lineTo(a-64,448),o.stroke(),o.setLineDash([]),o.textAlign="left",o.font=`500 28px ${Le}`,o.fillStyle=_t(D.navy,.6),o.fillText("FROM",u,196),o.fillText("TO",700,196),o.fillStyle=_t(D.navy),o.font=`700 70px ${Ie}`,o.fillText(r(o,i,520),u,282),o.fillText(r(o,t,420),700,282),o.fillStyle=_t(D.royal),o.font=`700 64px ${Ie}`,o.fillText("\u2192",600,280),o.font=`500 30px ${Le}`,o.fillStyle=_t(D.navy,.7),o.fillText("TRACK 7",u,510),o.textAlign="center",o.fillText("CAR 7",a/2-40,510),o.textAlign="right",o.fillText("SEAT 7A \xB7 WINDOW",a-64,510),o.fillStyle=_t(D.navy,.85);let f=u;for(let d=0;d<46;d++){let m=3+d*7%5*2;if(o.fillRect(f,330,m,80),f+=m+6,f>560)break}c&&(o.save(),o.translate(880,380),o.rotate(-.24),o.strokeStyle=_t(D.royal),o.lineWidth=9,o.beginPath(),o.roundRect(-160,-52,320,104,16),o.stroke(),o.fillStyle=_t(D.royal),o.font=`700 58px ${Le}`,o.textAlign="center",o.textBaseline="middle",o.fillText("BOARDED",0,4),o.restore())}function r(o,a,l){for(;o.measureText(a).width>l&&o.font.match(/(\d+)px/);){let c=+o.font.match(/(\d+)px/)[1]-2;o.font=o.font.replace(/\d+px/,c+"px")}return a}}function Ei(i,t,e,n,s,r){let o=new G().subVectors(e,t),a=o.length(),l=new Ze().setFromUnitVectors(new G(0,1,0),o.clone().normalize()),c=t.clone().add(e).multiplyScalar(.5),h=new Jt(new Hs(n,a,6,14),r.get(s));h.position.copy(c),h.quaternion.copy(l),i.add(h);let u=new Jt(new Hs(n+cs,a,6,14),r.out);return u.position.copy(c),u.quaternion.copy(l),i.add(u),h}function _y(i,t,e,n,s,r){let o=new qn(1,24,16),a=new Jt(o,r.get(s));a.position.copy(t),a.scale.copy(e),a.rotation.set(...n),i.add(a);let l=new Jt(o,r.out);return l.position.copy(t),l.scale.set(e.x+cs,e.y+cs,e.z+cs),l.rotation.set(...n),i.add(l),a}var ze=(i,t,e)=>new G(i,t,e),yy=new he({color:6258672,fog:!1}),vy=new he({color:3824344,fog:!1});function Ad(i,t,e,n,s){let r=new Jt(new Ui(1,20),vy);r.scale.set(e+9e-4,n+9e-4,1),r.position.copy(t),r.rotation.z=s,i.add(r);let o=new Jt(new Ui(1,20),yy);o.scale.set(e,n,1),o.position.copy(t),o.position.z+=2e-4,o.rotation.z=s,i.add(o)}function Rd(i,t){let e=new Wn;e.add(new kr(16777215,661056,1.9));let n=new Xr(16777215,1.6);n.position.set(-.6,1,.9),e.add(n);let s=new Map,r={get(w){return s.has(w)||s.set(w,new zr({color:w,fog:!1})),s.get(w)},out:new he({color:D.white,side:We,fog:!1})},o=new le;o.matrixAutoUpdate=!1,e.add(o);let a=new le;o.add(a);let l={stamped:!1},c=xy(i,t,l),h=new Tn(new G(0,0,1),1e6),u=new he({map:c,transparent:!0,side:Ye,fog:!1,clippingPlanes:[h],toneMapped:!1}),f=new Jt(new me(Fl,Bl),u);f.position.set(-Fl/2+.022,Bl/2-.026,0),a.add(f);let d=new Jt(new me(Fl+.003,Bl+.003),new he({color:D.royal,side:We,fog:!1,clippingPlanes:[h]}));d.position.copy(f.position),d.position.z-=6e-4,a.add(d);let m=new le;a.add(m);let y=new le;y.rotation.z=.55,y.position.set(.002,.02,0),m.add(y);{let w=new Ul(.084,.092,.026,4,.011),L=new Jt(w,r.get(bi));L.position.set(-.006,-.083,-.012),L.rotation.z=.05,y.add(L);let U=new Jt(w,r.out);U.position.copy(L.position),U.rotation.copy(L.rotation),U.scale.set(1+cs/.042,1+cs/.046,1+cs/.013),y.add(U)}_y(y,ze(.022,-.092,.002),ze(.022,.034,.012),[0,0,.35],bi,r);let g=-.0115,p=[{x:.022,y:-.038,len:[.046,.027,.02],r:.0094},{x:.002,y:-.035,len:[.049,.03,.021],r:.0096},{x:-.018,y:-.038,len:[.046,.028,.02],r:.0091},{x:-.036,y:-.046,len:[.036,.022,.018],r:.0082,flat:!0}];for(let w of p){let L=ze(w.x,w.y,g),U=L.clone().add(ze(-.002,w.len[0],0)),B=U.clone().add(ze(-.001,w.len[1]*(w.flat?1:.99),w.len[1]*(w.flat?-.05:.12))),X=B.clone().add(w.flat?ze(0,w.len[2],-.004):ze(0,w.len[2]*.8,w.len[2]*.6));Ei(y,L,U,w.r,bi,r),Ei(y,U,B,w.r*.93,bi,r),Ei(y,B,X,w.r*.86,bi,r),w.flat||Ad(y,X.clone().add(ze(0,8e-4,w.r*.86)),w.r*.58,w.r*.5,0)}let _=ze(.034,-.104,-.002),M=ze(.044,-.066,.012),v=ze(.027,-.032,.0125),E=ze(.009,-.012,.0105);Ei(y,_,M,.0135,bi,r),Ei(y,M,v,.0112,bi,r),Ei(y,v,E,.0102,bi,r),Ad(y,E.clone().add(ze(.002,-.002,.0095)),.0068,.0052,Math.atan2(E.y-v.y,E.x-v.x)-Math.PI/2),Ei(y,ze(-.004,-.128,-.012),ze(-.006,-.17,-.02),.027,bi,r),Ei(y,ze(-.006,-.165,-.02),ze(-.05,-.72,-.17),.042,my,r),Ei(y,ze(-.006,-.16,-.019),ze(-.007,-.175,-.022),.045,gy,r);let S={p:ze(0,0,0),q:new Ze},x=new be,T=new be,P=new Ze,A=ze(0,0,0),b=ze(1,1,1),C={show:0,showTo:0,showT0:0,from:0,gate:null,stamped:!1};function R(w,L){let U=w.aspect<.9,B=U?.78:.5,X=B*Math.tan(Cn.degToRad(w.fov/2)),k=X*w.aspect;return L.p.set(U?k*.42:Math.min(k*.56,.17),-X*(U?.56:.42),-B),L.q.setFromEuler(new vn(-.12,-.32,-.62)),L}return{scene:e,ticket:f,show(w,L,U){if(L){C.show=C.showTo=w?1:0;return}C.from=C.show,C.showTo=w?1:0,C.showT0=U},gate(w){C.gate=w},stamp(){l.stamped||(l.stamped=!0,c.userData.redraw())},visible(){return C.show>.001||C.showTo>0},update(w,L){let U=Math.min(1,(L-C.showT0)/(C.showTo?1.1:.9)),B=C.showTo?1-Math.pow(1-U,3):U*U;C.show=C.from+(C.showTo-C.from)*B,R(w,S),A.copy(S.p),P.copy(S.q),A.y-=(1-C.show)*.34,A.x+=(1-C.show)*.08,P.multiply(new Ze().setFromAxisAngle(ze(0,0,1),(1-C.show)*-.35)),h.constant=1e6,h.normal.set(0,0,1);let X=C.gate;if(X){let k=L-X.t0;w.updateMatrixWorld(),T.copy(w.matrixWorld).invert();let z=X.dir.clone().negate(),O=X.up.clone(),Z=new G().crossVectors(O,z).normalize();O.crossVectors(z,Z).normalize();let ct=new be().makeBasis(z,Z,O),Y=new Ze().setFromRotationMatrix(ct),et=rt=>{let Mt=ze(-Fl+.022,Bl/2-.026,0).clone().applyQuaternion(Y);return X.slot.clone().addScaledVector(X.dir,rt).sub(Mt)},ot=Qs((k-.9)/.6),ft=Qs((k-2.3)/.5),st=-.012+.1*ot-.1*ft,Ot=et(st).applyMatrix4(T),At=new Ze().setFromRotationMatrix(x.extractRotation(T)).multiply(Y),Tt=Qs(k/.9)*(1-Qs((k-2.8)/.9)),Bt=Qs((k-1.5)/.4)*(1-Qs((k-2.55)/.3));A.lerp(Ot,Tt),P.slerp(At,Tt),m.position.set(.04*Bt,-.05*Bt,.03*Bt),k>1.9&&this.stamp(),ot>0&&ft<1&&(h.normal.copy(X.dir).negate(),h.constant=-h.normal.dot(X.slot)+5e-4),k>3.8&&(C.gate=null)}else m.position.set(0,0,0);o.matrix.compose(A,P,b).premultiply(w.matrixWorld),o.matrixWorldNeedsUpdate=!0,o.visible=C.show>.001}}}function Qs(i){return i=Math.min(1,Math.max(0,i)),i*i*i*(i*(i*6-15)+10)}var ke=(i,t,e)=>new G(i,t,e),Ti=(i,t,e)=>{let n=Pn((e-i)/(t-i),0,1);return n*n*(3-2*n)},ri=(i,t,e)=>i+(t-i)*e,Ld=new Qt(D.bg),Cd=new Qt(D.white);function Dh(i){let t=new ve;return t.setAttribute("position",new ie(i,3)),t}function Bn(i,t,e,{op:n=.3,ringOps:s=null,verts:r=[],vop:o=.7,capA:a=!1,capB:l=!0}={}){let c=[],h=t[0].length;for(let f=0;f<t.length-1;f++){let d=t[f],m=t[f+1];for(let y=0;y<h;y++){let g=(y+1)%h;c.push(...d[y],...d[g],...m[y],...d[g],...m[g],...m[y])}}let u=f=>{let d=[0,0,0];for(let m of f)d[0]+=m[0]/h,d[1]+=m[1]/h,d[2]+=m[2]/h;for(let m=0;m<h;m++)c.push(...d,...f[m],...f[(m+1)%h])};a&&u(t[0]),l&&u(t[t.length-1]),e!=null&&i.fill(Dh(c),e),t.forEach((f,d)=>{let m=s?s[d]:n;m>0&&i.poly(f,m,!0)});for(let f of r)i.poly(t.map(d=>d[f]),o)}var Sn=(i,t,e,n,s,r,o="x")=>{let a=[];for(let l=0;l<r;l++){let c=l/r*Math.PI*2,h=Math.cos(c)*n,u=Math.sin(c)*s;a.push(o==="x"?[i,t+u,e+h]:o==="y"?[i+h,t,e+u]:[i+h,t+u,e])}return a};function Lh(i,t,e,n,s,r,o=.8){let a=new yn(t.map(([c,h])=>new xt(c,h))),l=new gi(a,{depth:s,bevelEnabled:!1});e==="xz"?(l.rotateX(Math.PI/2),l.translate(0,n+s/2,0)):l.translate(0,0,n-s/2),i.solid(l,r,o,30)}function Nh(i,t,e=4e3){let n=Ne(4,256,(r,o,a)=>{let l=r.createLinearGradient(0,0,0,a);l.addColorStop(0,_t(i)),l.addColorStop(.5,_t(t)),l.addColorStop(1,_t(t)),r.fillStyle=l,r.fillRect(0,0,o,a)},{aniso:1}),s=new Jt(new qn(e,32,16),new he({map:n,side:We,fog:!1,depthWrite:!1}));return s.renderOrder=-10,s}var Pd=null,My=()=>Pd||(Pd=Ne(64,64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(244,246,255,.85)"),e.addColorStop(1,"rgba(244,246,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)},{aniso:1}));function js(i,t,e=1,n=!0){let s=new ve;s.setAttribute("position",new sn(new Float32Array(i*3),3));let r=new zs({color:D.white,map:My(),size:t,transparent:!0,opacity:e,depthWrite:!1,blending:n?Yr:Wi}),o=new wr(s,r);return o.frustumCulled=!1,o}var uo=class{constructor(t,e=Ld,n=!0){this.max=t,this.bg=new Qt(e),this.n=0;let s=new ve;s.setAttribute("position",new sn(new Float32Array(t*6),3)),s.setAttribute("color",new sn(new Float32Array(t*6),3)),this.obj=new ei(s,new On({vertexColors:!0,fog:n})),this.obj.frustumCulled=!1,this.p=s.attributes.position.array,this.c=s.attributes.color.array,this.tmp=new Qt}begin(){this.n=0}add(t,e,n,s,r,o,a,l){if(this.n>=this.max)return;let c=this.n*6;this.n++,this.p[c]=t,this.p[c+1]=e,this.p[c+2]=n,this.p[c+3]=r,this.p[c+4]=o,this.p[c+5]=a,this.tmp.copy(this.bg).lerp(Cd,Pn(s,0,1)),this.c[c]=this.tmp.r,this.c[c+1]=this.tmp.g,this.c[c+2]=this.tmp.b,this.tmp.copy(this.bg).lerp(Cd,Pn(l,0,1)),this.c[c+3]=this.tmp.r,this.c[c+4]=this.tmp.g,this.c[c+5]=this.tmp.b}end(){let t=this.obj.geometry;t.setDrawRange(0,this.n*2),t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0}};function Id(i,t,e,n){let s=Ne(1024,Math.round(1024*e/t),(o,a,l)=>{o.clearRect(0,0,a,l),o.fillStyle=_t(D.bg,.8),o.fillRect(0,0,a,l),o.strokeStyle=_t(D.white,.85),o.lineWidth=4,o.strokeRect(2,2,a-4,l-4),o.fillStyle=_t(D.royal),o.fillRect(24,l/2-12,24,24),o.fillStyle=_t(D.white),o.textBaseline="middle",o.font=`600 ${Math.round(l*.42)}px ${Le}`,o.fillText(i,70,n?l*.36:l/2+2),n&&(o.fillStyle=_t(D.white,.65),o.font=`500 ${Math.round(l*.2)}px ${Le}`,o.fillText(n,70,l*.74))},{aniso:4}),r=new Jt(new me(t,e),new he({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.renderOrder=4,r}function Dd(i,t,e,n,s,r,o,a,l=5,c=a*2){let h=[],u=[];for(let f=t,d=0;f<=e+1e-6;f+=r,d++)(d%l?h:u).push(f,o,n,f,o,s);for(let f=n,d=0;f<=s+1e-6;f+=r,d++)(d%l?h:u).push(t,o,f,e,o,f);i.seg(h,a),i.seg(u,c)}function tr(i,t,e){let n=new Wn;return n.background=new Qt(i),e&&(n.fog=new pi(i,t,e)),n}function Sy(){let i=new ue,t=new le,n=[[7.6,.02,.02,.1],[7,.22,.24,.12],[6,.42,.46,.1],[4.8,.58,.62,.12],[3.4,.84,.7,.1],[1.6,.98,.74,.05],[-1,1,.76,.02],[-3.8,.92,.72,.05],[-6.2,.7,.62,.05],[-7.4,.56,.52,.05]].map(([r,o,a,l])=>Sn(r,l,0,o,a,16));Bn(i,n,D.n4,{op:0,ringOps:n.map((r,o)=>o===0||o===n.length-1?.8:o%3===0?.25:0),verts:[0,4,8,12],vop:.85,capB:!1});let s=[[5.4,.02,.02],[4.9,.32,.26],[3.9,.38,.36],[2.8,.3,.3],[2.2,.05,.06]].map(([r,o,a])=>{let l=[];for(let c=0;c<=10;c++){let h=c/10*Math.PI;l.push([r,.56+Math.sin(h)*a,Math.cos(h)*o])}return l});Bn(i,s.map(r=>r.slice(0,10)),D.black,{op:0,ringOps:[0,.6,.6,.6,0],verts:[5],vop:.8});for(let r of[-1,1])i.box(2.4,.66,.42,2.4,-.04,r*.98,D.n3,.8),i.box(.06,.6,.38,3.62,-.04,r*.98,D.black,.9);for(let r of[-1,1]){Lh(i,[[1,.8*r],[-4.6,4.25*r],[-5.7,4.25*r],[-6.1,.8*r]].map(([a,l])=>[a,l]),"xz",-.18,.12,D.n3),i.seg([-5.1,-.06,.8*r,-5.6,-.06,4.2*r],.35),Lh(i,[[3.5,.86*r],[2.2,2.45*r],[1.6,2.45*r],[1.9,.86*r]],"xz",.12,.07,D.n4);let o=[-1.4,-1.6,-4.2,-4.4].map((a,l)=>Sn(a,-.12,4.38*r,l===0?.01:.09,l===0?.01:.09,8));Bn(i,o,D.n2,{op:.5,ringOps:[0,.5,.5,.5]}),i.box(1.6,.12,.08,-2.6,-.34,2.4*r,D.n2,.6)}return Lh(i,[[-3.4,.7],[-7.2,.7],[-7.5,3.55],[-6.5,3.55]],"xy",0,.12,D.n4),i.seg([-6.2,.8,0,-6.9,3.4,0],.4),Bn(i,[Sn(-7.4,.05,0,.5,.48,16),Sn(-8,.05,0,.44,.42,16)],D.black,{op:.8,capB:!1}),t.add(i.build(!1)),t}function by(){let i=tr(D.bg,400,2600),t=new Ve(42,1.6,.5,9e3);i.add(Nh(330276,1253722));let e=new ue;for(let p=0;p<26;p++){let _=-900+bt(p*3.1)*1800,M=-500-bt(p*5.7)*1400,v=-70+bt(p*2.3)*70,E=60+bt(p)*160;for(let S=0;S<3;S++){let x=[];for(let T=0;T<=40;T++){let P=T/40*Math.PI*2;x.push([_+Math.cos(P)*E*(1-S*.22)*(1+.12*Math.sin(P*5+p)),v+S*6+Math.abs(Math.sin(P))*8,M+Math.sin(P)*E*.28])}e.poly(x,.16-S*.04)}}Dd(e,-3e3,3e3,-3e3,600,100,-420,.12,5,.22),i.add(e.build(!0));let n=Sy();i.add(n);let s=js(1,3.2,.9);i.add(s);let r=js(16,3,1);i.add(r);let o=new uo(16*20+40,792646);i.add(o.obj);let a=22,l=-95,c=9.5,h=p=>ke(l+a*p,14+.9*p+1.2*Math.sin(p*.7),0),u=[];for(let p=0;p<8;p++)u.push(2.7+p*.24);let f=ke(0,-16,0),d=1.25,m=2.4,y=ke(0,0,0),g=(p,_,M,v)=>{let E=h(p).add(ke(-6.2,-.7,_*.5)),S=ke(a*.55,-7,_*(7+bt(p*9)*3)),x=(1-Math.exp(-d*M))/d;return v.set(E.x+f.x*M+(S.x-f.x)*x,E.y+f.y*M+(S.y-f.y)*x,E.z+(S.z-f.z)*x)};return{scene:i,cam:t,hfov:70,caption:"JAS 39E Gripen E \xB7 flares away",update(p){let _=p%c,M=h(_);n.position.copy(M),n.rotation.set(.12*Math.sin(_*.9),0,.07+.02*Math.sin(_*.7));let v=s.geometry.attributes.position.array;y.set(-8.1,.05,0).applyEuler(n.rotation).add(M),v[0]=y.x,v[1]=y.y,v[2]=y.z,s.geometry.attributes.position.needsUpdate=!0;let E=r.geometry.attributes.position.array;o.begin();let S=0;for(let T of u)for(let P of[-1,1]){let A=_-T;if(A<0||A>m?(E[S*3+1]=-1e5,S++):(g(T,P,A,y),E[S*3]=y.x,E[S*3+1]=y.y,E[S*3+2]=y.z,S++),A>0){let b=Math.min(A,m),C=Math.max(0,A-3.4),R=18,w=null;for(let L=0;L<=R;L++){let U=ri(C,b,L/R),B=g(T,P,U,ke(0,0,0)),X=A-U;B.y+=X*1.4,B.x+=X*1;let k=(1-X/3.4)*.75*(1-Ti(c-1.2,c,_));w&&o.add(w.x,w.y,w.z,w.a,B.x,B.y,B.z,k),w={x:B.x,y:B.y,z:B.z,a:k}}}}for(let T of[-1,1])y.set(-5.6,-.12,T*4.4).applyEuler(n.rotation).add(M),o.add(y.x,y.y,y.z,.32,y.x-16,y.y-.3,y.z,0);o.end(),r.geometry.attributes.position.needsUpdate=!0,r.material.opacity=1,r.material.size=3.2+.6*Math.sin(p*40);let x=Pn(M.x*.6,-40,70);t.position.set(-14+(M.x+7)*.5,2,44),t.lookAt(x,M.y-4,0)}}}function Ey(i,t,e,n,s){let o=[[.001,.016],[.012,.0155],[.019,.0135],[.0215,.0105],[.022,.009]];((l,c)=>{let h=o.map(([u,f])=>Sn(t,l+c*(f-.009),n,u,u,18,"y"));Bn(i,h.reverse(),s,{op:0,ringOps:h.map((u,f)=>f===h.length-1?.5:0),capB:!1})})(e+.0115,1),i.solid(new Je(.021*1.04,.021*1.04,.0024,18).translate(t,e+.0103,n),Me(.7),.55),i.solid(new Je(.021*.9,.021*.9,.006,18).translate(t,e+.0062,n),D.white,0),i.solid(new Je(.021*1.04,.021*1.04,.0024,18).translate(t,e+.0021,n),Me(.7),.55),i.solid(new Je(.021,.021*.96,.002,18).translate(t,e+0,n),s,.3)}function Ty(){let i=tr(528950,3,9),t=new Ve(45,1.6,.01,60),e=new ue,n=.9,s=.76,r=.72,o=.3;for(let[m,y,g,p]of[[.8,2.4,-.8,1.2],[.8,2.4,.8,1.2],[.8,n,0,n/2],[.8,2.4-n-.6,0,(2.4+n+.6)/2]])e.box(m,y,.62,g,p,0,D.n2,0);for(let[m,y]of[[1.6,-2],[1.6,2]])e.box(m,.9,.62,y,.45,0,D.n3,.7),e.box(m+.02,.04,.66,y,.92,.02,D.n4,.8);{let m=[];for(let y=.94;y<1.9;y+=.1)m.push(-2.8,y,-.3,-1.2,y,-.3,1.2,y,-.3,2.8,y,-.3);for(let y=-2.8;y<=-1.2;y+=.15)m.push(y,.94,-.3,y,1.9,-.3);for(let y=1.2;y<=2.8;y+=.15)m.push(y,.94,-.3,y,1.9,-.3);e.seg(m,.14)}e.box(5.6,1.2,.02,0,1.5,-.31,726853,0),e.seg([-1.2,0,.311,-1.2,2.4,.311,1.2,0,.311,1.2,2.4,.311,-1.2,n-.06,.311,1.2,n-.06,.311,-1.2,n+r+.26,.311,1.2,n+r+.26,.311,0,0,.311,0,n-.06,.311,0,n+r+.26,.311,0,2.4,.311],.5),e.box(.16,.02,.02,-.12,n-.12,.33,D.n4,.7),e.box(.16,.02,.02,.12,n-.12,.33,D.n4,.7),e.poly([[-.4,n,o+.012],[.4,n,o+.012],[.4,n+.6,o+.012],[-.4,n+.6,o+.012]],.8,!0);let a=.7,l=n+.03,c=n+.58,h=-.22;e.box(a,c-l,.005,0,(l+c)/2,h,Me(.32),.5);for(let m of[-1,1])e.box(.005,c-l,o-h,m*a/2,(l+c)/2,(o+h)/2,Me(.26),.5);e.box(a,.005,o-h,0,l,(o+h)/2,Me(.22),.5),e.box(a,.005,o-h,0,c,(o+h)/2,Me(.22),.5);{let m=[];for(let y of[l+.14,l+.32])for(let g of[-1,1])m.push(g*a/2-g*.004,y,h+.02,g*a/2-g*.004,y,o-.02);e.seg(m,.6)}{let m=[];for(let y=0;y<=12;y++)m.push([-.27+y*.045,c-.02,y%2?h+.05:o-.05]);e.poly(m,.9)}e.box(s,.12,.03,0,n+r-.04,o+.02,D.n3,.7);for(let m of[-.26,.26])e.solid(new Je(.03,.03,.03,16).rotateX(Math.PI/2).translate(m,n+r-.04,o+.05),D.n4,.8);i.add(e.build(!0));let u=new le;u.position.set(0,n+.02,o+.03),i.add(u);{let m=new ue;m.box(s-.02,.56,.04,0,.28,0,D.n4,.85),m.box(.5,.3,.01,0,.27,.021,D.black,.7),m.seg([-.22,.17,.027,.22,.17,.027],.2),m.solid(new Je(.012,.012,.6,12).rotateZ(Math.PI/2).translate(0,.5,.07),D.n2,.8),m.box(.02,.02,.05,-.27,.5,.045,D.n2,.7),m.box(.02,.02,.05,.27,.5,.045,D.n2,.7),u.add(m.build(!0))}let f=new le;i.add(f);{let m=new ue,y=l+.15;m.box(.56,.006,.4,0,y,0,D.n3,.8);for(let[p,_,M,v]of[[.56,.01,0,-.2],[.56,.01,0,.2],[.01,.4,-.28,0],[.01,.4,.28,0]])m.box(p,.016,_,M,y+.008,v,D.n3,.8);m.box(.52,.002,.36,0,y+.004,0,Me(.4),.3);let g=[D.royal,D.r2,Me(.75)];for(let p=0;p<5;p++)for(let _=0;_<4;_++)Ey(m,-.2+p*.1,y+.005,-.135+_*.09,g[(p+_)%3]);f.add(m.build(!0))}let d=10;return{scene:i,cam:t,hfov:58,caption:"Macarons \xB7 out of the oven",update(m){let y=m%d,g=Ti(.5,1.8,y)*(1-Ti(8.6,9.7,y)),p=Ti(2,3.8,y)*(1-Ti(7.4,8.5,y));u.rotation.x=g*Math.PI/2,f.position.set(0,0,p*.42),t.position.set(.32+Math.sin(m*.2)*.03,1.62,1.75),t.lookAt(0,n+.24,.2)}}}function wy(){let i=new le,t=new ue,e=(r,o,a,l=D.n4,c=.75)=>{let h=ke(...r),u=ke(...o),f=h.distanceTo(u),d=new Je(a,a*.9,f,10);d.translate(0,f/2,0);let m=new Ze().setFromUnitVectors(ke(0,1,0),u.clone().sub(h).normalize());d.applyQuaternion(m),d.translate(h.x,h.y,h.z),t.solid(d,l,c,40)};for(let r of[-1,1]){let o=r*.13;t.box(.09,.02,1.62,o,.01,.1,D.n2,.85),t.poly([[o-.045,.02,.91],[o-.045,.06,1],[o-.045,.12,1.05]],.85),t.poly([[o+.045,.02,.91],[o+.045,.06,1],[o+.045,.12,1.05]],.85),t.box(.13,.22,.3,o,.13,0,D.black,.8),e([o,.22,.02],[o*.9,.56,.2],.065),e([o*.9,.56,.2],[o*.8,.86,-.06],.08),e([r*.22,1.28,.08],[r*.3,1.02,.3],.05),e([r*.3,1.02,.3],[r*.3,1.04,.52],.045),t.box(.08,.1,.1,r*.3,1.04,.56,D.black,.8),e([r*.32,1.1,.56],[r*.5,.06,-.4],.01,D.white,.9),t.poly(Sn(r*.48,.16,-.32,.05,.05,10,"y"),.8,!0)}let n=[[.86,.2,.15,-.06],[1.1,.22,.14,.02],[1.32,.24,.13,.08],[1.38,.16,.1,.1]].map(([r,o,a,l])=>Sn(0,r,l,o,a,14,"y"));Bn(t,n,D.royal,{op:0,ringOps:[.6,0,.5,0],verts:[0,7],vop:.5});let s=[];for(let r=0;r<=6;r++){let o=-Math.PI/2+r/6*Math.PI,a=Math.cos(o)*.12+.005;s.push(Sn(0,1.55+Math.sin(o)*.13,.14,a,a,16,"y"))}return Bn(t,s,D.n4,{op:0,ringOps:s.map((r,o)=>o===3?.6:0)}),t.box(.2,.06,.06,0,1.56,.25,D.black,.9),t.box(.24,.02,.02,0,1.56,.22,D.r2,.7),i.add(t.build(!0)),i}function Ay(){let i=tr(726856,30,420),t=new Ve(55,1.6,.05,6e3);i.add(Nh(528950,1912701,4500));{let g=new ue;for(let _=0;_<9;_++){let M=-1800+_*450+bt(_)*200,v=-1800-bt(_*2)*600,E=300+bt(_*3)*380,S=500+bt(_*5)*300,x=[[M-S,-60,v],[M-S*.3,E*.6,v],[M,E,v],[M+S*.25,E*.7,v],[M+S,-60,v]];g.fill(Dh([...x[0],...x[1],...x[2],...x[0],...x[2],...x[4],...x[2],...x[3],...x[4]]),_%2?D.n3:D.n2),g.poly(x,.5),g.poly([[M-S*.2,E*.72,v+1],[M,E*.6,v+1],[M+S*.18,E*.75,v+1]],.4)}let p=g.build(!1);i.add(p)}let e=new le;e.rotation.x=.24,i.add(e);{let g=new ue;g.box(400,.1,900,0,-.06,-250,D.n3,0),e.add(g.build(!0))}let n=new le;e.add(n);{let g=new ue,p=[];for(let M=-60;M<=60;M+=4)p.push(M,.01,-400,M,.01,60);g.seg(p,.1);let _=[];for(let M=-400;M<=60;M+=4)_.push(-60,.01,M,60,.01,M);g.seg(_,.16),n.add(g.build(!0))}let s=[];for(let g=0;g<46;g++){let p=new ue,_=5+bt(g*3)*6,M=_*.3;for(let S=0;S<3;S++){let x=_*(.2+S*.26),T=M*(1-S*.25);Bn(p,[Sn(0,x,0,T,T,10,"y"),Sn(0,x+_*.42,0,.02,.02,10,"y")],S%2?D.n2:D.n3,{op:0,ringOps:[.7,0],verts:[0,5],vop:.55})}p.box(.25,_*.25,.25,0,_*.12,0,D.black,.6);let v=p.build(!0);e.add(v);let E=g%2?1:-1;s.push({g:v,x:E*(11+bt(g*7.1)*26),z0:bt(g*2.9)*300})}let r=wy();e.add(r);let o=js(260,.11,.8,!0);e.add(o);let a=new uo(160,D.n3,!0);e.add(a.obj),a.obj.material.vertexColors=!0;let l=15,c=1.15,h=2.2,u=g=>h*Math.sin(c*g),f=g=>h*c*Math.cos(c*g),d=g=>-h*c*c*Math.sin(c*g),m=ke(0,0,0),y=ke(0,0,0);return{scene:i,cam:t,hfov:76,caption:"Downhill \xB7 camera leading the way",update(g){let p=g,_=u(p),M=Math.atan2(f(p),l),v=Pn(d(p)*.11,-.38,.38);r.position.set(_,.02+Math.abs(Math.sin(c*p))*.05,0),r.rotation.set(0,M,0,"YXZ"),r.rotation.z=-v;for(let S of s){let x=(S.z0+l*p)%300-260;S.g.position.set(S.x,0,x)}n.position.z=l*p%4,a.begin();for(let S of[-.13,.13])for(let x=0;x<70;x++){let T=x*.6,P=(x+1)*.6;a.add(u(p-T/l)+S,.02,-.7-T,.85-x/90,u(p-P/l)+S,.02,-.7-P,.85-(x+1)/90)}a.end();let E=o.geometry.attributes.position.array;for(let S=0;S<260;S++){let T=(p+bt(S)*.9)%.9,P=p-T,A=d(P),b=Math.abs(A)/(h*c*c);if(b<.35){E[S*3+1]=-100;continue}let C=Math.sign(A)*-1,R=C*(3+bt(S*3)*4)*b,w=2.5+bt(S*5)*3,L=-2+bt(S*7)*3;E[S*3]=u(P)+C*.4+R*T,E[S*3+1]=.1+w*T-4.9*T*T,E[S*3+2]=-.2+(L-l)*T,E[S*3+1]<0&&(E[S*3+1]=-100)}o.geometry.attributes.position.needsUpdate=!0,m.set(u(p-.25)*.7,1.35,4.6),y.set(u(p)*.85,.95,0),e.updateMatrixWorld(),t.position.copy(e.localToWorld(m)),t.lookAt(e.localToWorld(y))}}}function Ry(){let i=tr(D.bg,20,120),t=new Ve(45,1.6,.1,500),e=16,n=8,s=new ue,r=new le;r.rotation.y=.12,i.add(r),s.box(e+1.2,n+2.6,.1,e/2,n/2+.8,-.1,D.n2,.6);{let x=[],T=[];for(let P=0;P<=16;P++)(P%4?x:T).push(P,0,0,P,n,0);for(let P=0;P<=8;P++)(P%2?x:T).push(0,P,0,e,P,0);s.seg(x,.1),s.seg(T,.25)}s.seg([0,0,.01,e,0,.01,0,0,.01,0,n,.01],.85),r.add(s.build(!0));let o=160,a=[],l=1;for(let x=0;x<o;x++)l+=.045+(bt(x*1.37)-.5)*.34+(x>60&&x<75?-.06:0),a.push(Math.max(.3,l));let c=Math.max(...a),h=a.map((x,T)=>ke(T/(o-1)*e,x/c*(n-.8),.02)),u=new ve().setFromPoints(h),f=new Bs(u,new On({color:D.white}));r.add(f);let d=[];for(let x=0;x<o-1;x++){let T=h[x],P=h[x+1];d.push(T.x,0,.01,P.x,0,.01,P.x,P.y,.01,T.x,0,.01,P.x,P.y,.01,T.x,T.y,.01)}let m=Dh(d),y=new Jt(m,new he({color:D.royal,transparent:!0,opacity:.4,depthWrite:!1,side:Ye}));r.add(y);let g=[];for(let x=0;x<o;x+=4){let T=.2+bt(x*2.1)*.9,P=new Jt(new Pe(.28,1,.05),new he({color:D.n4}));P.position.set(x/(o-1)*e,0,.03),P.userData={h:T,i:x},r.add(P),g.push(P)}let p=js(1,.9,1);r.add(p);let _=Id("CCJ \xB7 CAMECO CORPORATION",6.4,.95,"URANIUM \xB7 SASKATOON, SASKATCHEWAN");_.position.set(3.2,n+.95,.05),r.add(_);let M=Id("ILLUSTRATIVE \xB7 NOT REAL PRICES",4.6,.45);M.position.set(e-2.3,-.5,.05),r.add(M);let v=new le;v.position.set(e-1.6,n+1.9,.3),v.scale.setScalar(.5),r.add(v);{let x=new ue;for(let T=0;T<3;T++){let P=[];for(let b=0;b<64;b++){let C=b/64*Math.PI*2;P.push([Math.cos(C)*2.1,Math.sin(C)*.7,0])}let A=new vn(0,0,T*Math.PI/3);x.poly(P.map(b=>ke(...b).applyEuler(A).toArray()),.6,!0)}x.solid(new Br(.35,1),D.royal,.6),v.add(x.build(!0))}let E=js(3,.5,1);v.add(E);let S=11;return{scene:i,cam:t,hfov:66,caption:"Cameco (CCJ) \xB7 illustrative chart, not real prices",update(x){let T=x%S,P=Ti(.6,6.5,T),A=Math.max(2,Math.floor(P*(o-1))+1),b=1-Ti(10,10.9,T);u.setDrawRange(0,A),m.setDrawRange(0,(A-1)*6),f.material.color.setScalar(1).lerp(Ld,1-b),y.material.opacity=.4*b;for(let L of g){let U=Ti(0,.4,(P*(o-1)-L.userData.i)/6)*b;L.scale.y=Math.max(.001,L.userData.h*U),L.position.y=L.scale.y/2}let C=p.geometry.attributes.position.array,R=h[A-1];C[0]=R.x,C[1]=R.y,C[2]=.05,p.geometry.attributes.position.needsUpdate=!0,p.material.opacity=b,v.rotation.set(x*.3,x*.5,0);let w=E.geometry.attributes.position.array;for(let L=0;L<3;L++){let U=x*2.2+L*2.1,B=ke(Math.cos(U)*2.1,Math.sin(U)*.7,0).applyEuler(new vn(0,0,L*Math.PI/3));w[L*3]=B.x,w[L*3+1]=B.y,w[L*3+2]=B.z}E.geometry.attributes.position.needsUpdate=!0,t.position.set(6.5+Math.sin(x*.15)*1.5,5+Math.sin(x*.11)*.5,21),t.lookAt(7.6,4.6,0)}}}function Cy(){let i=tr(660544,80,700),t=new Ve(45,1.6,.2,5e3);i.add(Nh(396328,1912701,3500)),i.fog.color.set(1385322);{let y=new ue;for(let g=0;g<12;g++){let p=-1500+g*280+bt(g)*120,_=-900-bt(g*2)*500,M=120+bt(g*3)*180,v=50+bt(g*5)*120;y.prism([[p-M,_-30],[p+M,_-30],[p+M*.8,_+30],[p-M*.8,_+30]],0,v,g%2?D.n2:D.n3,.5,v/4,.12)}i.add(y.build(!0))}let e=new le;i.add(e);{let y=new ue;y.box(2e3,.1,2e3,0,-.06,0,793170,0),Dd(y,-400,400,-400,400,5,.01,.1,5,.22);for(let g=0;g<60;g++){let p=-400+bt(g*3.7)*800,_=-120+bt(g*1.9)*160,M=.6+bt(g)*2.4;Math.abs(_)<9||y.prism(Array.from({length:6},(v,E)=>[p+Math.cos(E*1.05+g)*M,_+Math.sin(E*1.05+g)*M*.8]),0,M*.6,D.n3,.6)}e.add(y.build(!0))}let n=new le;i.add(n);{let y=new ue,g=(M,v,E,S)=>[[M,S-E/2,-v/2],[M,S-E/2,v/2],[M,S+E/2,v*.36],[M,S+E/2,-v*.36]],p=[g(-6.4,3.4,1.6,5.2),g(-5.6,4.2,2.4,5.3),g(3.6,4.4,2.5,5.3),g(5.2,3.6,2,5.1)];Bn(y,p,D.n4,{op:0,ringOps:[.85,.5,.5,.85],verts:[0,1,2,3],vop:.85,capA:!0,capB:!0});let _=[g(5.2,3,1.9,5.1),g(7.6,2,1.2,4.9),g(8.1,1.2,.6,4.8)];Bn(y,_,D.n3,{op:0,ringOps:[.7,.8,.8],verts:[0,1,2,3],vop:.8,capB:!0}),y.seg([7.3,5.2,-.8,7.3,5.2,.8,6.9,5.35,-.9,6.9,5.35,.9],.9),y.box(1.2,.3,4.6,-1,4.1,0,D.n2,.6);for(let M=-4.8;M<=3.2;M+=1.6)y.seg([M,4.1,2.2,M,6.5,1.58,M,4.1,-2.2,M,6.5,-1.58],.3);Bn(y,[Sn(-.6,6.55,0,1.3,1.3,12,"y"),Sn(-.6,7.3,0,1,1,12,"y")],D.n3,{op:.7}),y.solid(new Je(.16,.2,3.6,10).rotateZ(Math.PI/2).translate(1.2,7,0),D.n2,.8),y.box(1.2,.6,.8,-4.6,6.6,0,D.n3,.7),n.add(y.build(!0))}let s=3.8,r=5.4,a=[[3,1],[0,1],[-3,1],[3,-1],[0,-1],[-3,-1]].map(([y,g],p)=>{let _=new le,M=new le,v=new ue,E=new ue;v.box(s,.7,.8,s/2,0,0,D.n3,.85),v.solid(new Je(.45,.45,1,14).rotateX(Math.PI/2),D.n2,.8),_.add(v.build(!0)),E.box(r-.4,.55,.6,(r-.4)/2,0,0,D.n4,.85),E.solid(new Je(.42,.42,.9,14).rotateX(Math.PI/2),D.n2,.8),M.add(E.build(!0));let S=new le,x=new ue;return x.solid(new Je(.7,.95,.4,14).translate(0,.2,0),D.n2,.85),S.add(x.build(!0)),i.add(S),M.userData.foot=S,i.add(_,M),{up:_,lo:M,hip:ke(y,4.6,g*2),side:g,group:p%2===0==g>0?0:1,foot:ke(0,0,0)}});a[0].group=0,a[2].group=0,a[4].group=0,a[1].group=1,a[3].group=1,a[5].group=1;let l=js(80,.6,.5,!1);i.add(l);let c=2.4,h=1.7,u=c*h/2,f=ke(0,0,0),d=ke(0,0,0),m=[];return{scene:i,cam:t,hfov:72,caption:"Six-legged walker \xB7 an original design",update(y){let g=Math.sin(y*(Math.PI*4/h))*.08;n.position.set(0,g,0),n.rotation.z=Math.sin(y*Math.PI*2/h)*.012,e.position.x=-(c*y%5),m.length=0;for(let _ of a){let M=(y/h+_.group*.5)%1,v=_.hip.clone();v.y+=g;let E=_.hip.x+.6,S=_.side*6.4,x,T;if(M<.5){let U=M/.5;x=E-u/2+u*U,T=Math.sin(U*Math.PI)*1.4}else{let U=(M-.5)/.5;x=E+u/2-u*U,T=0,U<.08&&m.push([x,S,U])}let P=ke(x,T+.55,S);d.subVectors(P,v);let A=Math.hypot(d.x,d.z),b=ke(d.x/A,0,d.z/A),C=Math.min(d.length(),s+r-.01),R=Math.acos(Pn((s*s+C*C-r*r)/(2*s*C),-1,1)),w=Math.atan2(d.y,A)+R,L=v.clone().addScaledVector(b,Math.cos(w)*s);L.y+=Math.sin(w)*s,_.up.position.copy(v),_.up.quaternion.setFromUnitVectors(ke(1,0,0),f.subVectors(L,v).normalize()),_.lo.position.copy(L),_.lo.quaternion.setFromUnitVectors(ke(1,0,0),f.subVectors(P,L).normalize()),_.lo.userData.foot.position.set(P.x,P.y-.5,P.z)}let p=l.geometry.attributes.position.array;for(let _=0;_<80;_++){let M=(y*.9+bt(_))%1,v=a[_%6],E=((y-M*1)/h+v.group*.5)%1;if(E<.5||E>.62){p[_*3+1]=-50;continue}let S=v.hip.x+.6+u/2-c*M;p[_*3]=S+(bt(_*3)-.5)*2*M,p[_*3+1]=.2+M*1.4,p[_*3+2]=v.side*6.4+(bt(_*5)-.5)*2.4*M}l.geometry.attributes.position.needsUpdate=!0,t.position.set(15+Math.sin(y*.12)*2,2.2,19),t.lookAt(1,4.3,0)}}}function Py(){let i=tr(D.bg,30,110),t=new Ve(45,1.6,.1,600);i.add(t);let e=2,n=6,s=[],r=new ue,o=(S,x)=>[e*Math.sqrt(3)*(S+x/2),e*1.5*x],a=(S,x,T)=>Array.from({length:6},(P,A)=>{let b=Math.PI/6+A*Math.PI/3;return[S+Math.cos(b)*T,x+Math.sin(b)*T]});for(let S=-n;S<=n;S++)for(let x=Math.max(-n,-S-n);x<=Math.min(n,-S+n);x++){let[T,P]=o(S,x),A=bt(S*7.1+x*3.3),b=A<.12&&Math.abs(S)+Math.abs(x)>2,C=b?.15:.4+Math.floor(A*3)*.35;r.prism(a(T,P,e*.96),0,C,b?Me(.5):A>.66?D.n4:A>.33?D.n3:D.n2,.5),A>.9&&!b&&(r.prism(a(T,P,e*.4),C,C+2.2,D.n4,.75),r.prism(a(T,P,e*.55),C+2.2,C+2.5,D.n3,.75)),s.push({q:S,r:x,x:T,z:P,h:C})}i.add(r.build(!0));let l=(S,x)=>s.find(T=>T.q===S&&T.r===x)||s[0],c=new le;i.add(c);{let S=new ue;S.poly(a(0,0,e*1.6).map(([x,T])=>[x,l(0,0).h+.05,T]),.9,!0),S.poly(a(0,0,e*1.85).map(([x,T])=>[x,l(0,0).h+.05,T]),.4,!0),c.add(S.build(!0))}let h=S=>{let x=new ue;return S?Bn(x,[Sn(0,0,0,.55,.55,3,"y"),Sn(0,1.4,0,.05,.05,3,"y")],D.white,{op:0,ringOps:[0,0],verts:[0,1,2],vop:.4}):(x.solid(new Je(.5,.6,.9,12).translate(0,.45,0),D.royal,.9),x.solid(new Je(.2,.2,.5,8).translate(0,1.1,0),D.r2,.8)),x.build(!0)},f=[[[-5,2],[-4,2],[-3,1],[-2,1],[-1,0],[0,0],[-1,1],[-2,2],[-3,2],[-4,2]],[[-3,-2],[-2,-2],[-1,-1],[0,-1],[1,-1],[0,-1],[-1,-1],[-2,-2]],[[-6,4],[-5,3],[-4,3],[-3,3],[-2,2],[-3,3],[-4,3],[-5,3]],[[5,-2],[4,-2],[3,-1],[2,-1],[1,0],[0,0],[1,-1],[2,-2],[3,-2],[4,-2]],[[3,2],[2,2],[1,1],[1,0],[2,0],[3,0],[3,1],[3,2]],[[6,-4],[5,-3],[4,-3],[3,-3],[2,-2],[3,-3],[4,-3],[5,-3]]].map((S,x)=>{let T=h(x>=3);return i.add(T),{g:T,p:S,off:x*.37}}),d=new uo(400,D.bg);i.add(d.obj);let m=(S,x)=>{let T=S.p.length,P=(x/.9+S.off*T)%T,A=Math.floor(P),b=l(...S.p[A]),C=l(...S.p[(A+1)%T]),R=Ti(.15,.85,P-A);return ke(ri(b.x,C.x,R),ri(b.h,C.h,R)+Math.sin(R*Math.PI)*.8,ri(b.z,C.z,R))},y=new le;t.add(y),y.position.set(0,0,-2);let g=S=>new On({color:D.white,transparent:!0,opacity:S,depthTest:!1,fog:!1}),p=(S,x)=>{let T=new ve;T.setAttribute("position",new ie(S,3));let P=new ei(T,g(x));return P.renderOrder=10,y.add(P),P},_=(S,x,T,P=40,A=0,b=Math.PI*2)=>{let C=[];for(let R=0;R<P;R++){let w=A+(b-A)*R/P,L=A+(b-A)*(R+1)/P;C.push(S+Math.cos(w)*T,x+Math.sin(w)*T,0,S+Math.cos(L)*T,x+Math.sin(L)*T,0)}return C},M=p([..._(0,0,.045),-.09,0,0,-.06,0,0,.06,0,0,.09,0,0,0,-.09,0,0,-.06,0,0,.06,0,0,.09,0],.85),v=[0,1,2].map(S=>p(_(-.12+S*.12,-.36,.045),.5)),E=[0,1,2].map(S=>p([],.95));return{scene:i,cam:t,hfov:72,caption:"Strategy map \xB7 competitive play",hud(S){let x=Math.tan(Cn.degToRad(t.fov/2))*2*S;y.userData.w=x,v.forEach((T,P)=>{T.position.x=0})},update(S){f.forEach(T=>{let P=m(T,S);T.g.position.copy(P),T.g.rotation.y=S*.5}),c.scale.setScalar(1+.06*Math.sin(S*3)),c.rotation.y=S*.2,d.begin();{let T=f[1],P=S%3.2/3.2;if(P<.35){let A=m(T,S-.6),b=m(T,S),C=1-P/.35;for(let R=0;R<6;R++){let w=(R-2.5)*.18;d.add(A.x+w,A.y+.4,A.z,0,b.x+w,b.y+.4,b.z,C*.9)}}}for(let T=0;T<3;T++){let P=(S+T*.8)%2.4/2.4;if(P>.2)continue;let A=m(f[T],S),b=m(f[3+T],S),C=P/.2,R=Math.min(1,C+.25);d.add(ri(A.x,b.x,C),ri(A.y,b.y,C)+.9,ri(A.z,b.z,C),.2,ri(A.x,b.x,R),ri(A.y,b.y,R)+.9,ri(A.z,b.z,R),1)}d.end(),E.forEach((T,P)=>{let A=(S*.35+P*.33)%1;T.geometry.dispose(),T.geometry=new ve,T.geometry.setAttribute("position",new ie(_(-.12+P*.12,-.36,.055,30,Math.PI/2,Math.PI/2-A*Math.PI*2),3)),T.material.opacity=A>.97?1:.7}),M.scale.setScalar(1+.15*Math.max(0,Math.sin(S*6))**8);let x=.6+S*.05;t.position.set(Math.sin(x)*30,22,Math.cos(x)*30),t.lookAt(0,0,0)}}}var zl={aviation:by,baking:Ty,skiing:Ay,investing:Ry,starwars:Cy,gaming:Py};function Nd(){let i={},t=e=>i[e]||(i[e]=zl[e]());return{has:e=>!!zl[e],caption:e=>zl[e]?t(e).caption:"",prewarm:e=>{zl[e]&&t(e)},render(e,n,s,r,o,a){let l=t(n),c=l.cam,h=(a?a.x0:0)*r,u=(a?a.y0:0)*o,f=Math.max(8,(a?a.x1-a.x0:1)*r),d=Math.max(8,(a?a.y1-a.y0:1)*o),m=f/d,y=Cn.degToRad(l.hfov||70),g=2*Math.atan(Math.tan(y/2)/m);g=Math.min(g,Cn.degToRad(m<.9?92:75)),c.fov=Cn.radToDeg(g),c.aspect=m,c.setViewOffset(f,d,-h,-u,r,o),c.updateProjectionMatrix(),l.hud&&l.hud(m),l.update(s),e.render(l.scene,c)}}}var Fe=(i,t,e)=>new G(i,t,e),zn=i=>as(i)-yt.DOOR_Z,Hl=Fe(-.82,2.5,ao+.12),Fd=Fe(-5,2.44,ao-1.6),Iy=Fe(-2,2.4,0),Ly=[[0,Fe(6.2,2.77,yt.DOOR_Z+.4),Fe(-2,2.4,yt.DOOR_Z)],[.2,Fe(2.6,2.77,yt.DOOR_Z),Fe(-6,2.55,yt.DOOR_Z)],[.34,Fe(1,2.8,yt.DOOR_Z),Fe(-.4,2.7,yt.DOOR_Z-6)],[.47,Fe(.15,2.8,50),Fe(0,2.68,40)],[.64,Fe(0,2.8,47.2),Fe(-.2,2.6,38)],[.82,Fe(-.3,2.7,ao+.5),Fe(-3.5,2.55,ao-1.8)],[1,Hl.clone(),Fd.clone()]],Od=Fe(6.2,2.77,.4),Ud=Fe(-12,2.5,-4.5),Gl=.9,Uh=3.8,Bd=.9,Oh=Gl+Uh+Bd,Dy=1.4;function xS({root:i,stops:t,interests:e=[],onExit:n,debug:s}){Ch(t);let r=t.length,o=r-1;ud(t);let a=Ny(i,t),l=Rd(t[0].name,t[o].name),c=new wl({antialias:!0,powerPreference:"high-performance"}),h=Math.min(window.devicePixelRatio||1,2);c.setPixelRatio(h),c.setSize(i.clientWidth,i.clientHeight),c.toneMapping=Un,c.outputColorSpace=an,c.localClippingEnabled=!0,c.domElement.className="t3-gl",i.insertBefore(c.domElement,i.firstChild);let u=new Ve(55,i.clientWidth/i.clientHeight,.12,12e3),f=cd(),d=bd(t),m=md();d.scene.add(m.group),d.scene.add(u);let y=Nd(),g=new _n(4,4,{type:Rn,samples:4}),p=new Jt(new me(1,1),new he({map:g.texture,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}));p.renderOrder=20,p.visible=!1,p.frustumCulled=!1,u.add(p);let _=22;function M(){let $=2*_*Math.tan(Cn.degToRad(u.fov/2))*1.02;p.scale.set($*u.aspect,$,1),p.position.set(0,0,-_);let q=Math.min(h,1.5);g.setSize(Math.max(4,Math.round(i.clientWidth*q)),Math.max(4,Math.round(i.clientHeight*q)))}let v={};e.forEach($=>{y.has($.id)&&(v[$.leg]=v[$.leg]||[]).push($)});let E="hall",S=0,x=0,T=!1,P=0,A=null,b=!1,C=0,R=0,w=55,L=null,U=!1,B=!1,X=!1,k=!1,z=()=>u.aspect<.9?75:60,O=zn(0)+360;function Z(){let $=u.aspect;u.fov=$<.9?68:55,u.updateProjectionMatrix();let q=Math.atan(Math.tan(Cn.degToRad(u.fov/2))*$),J=In((je.BOARD_W/2+.8)/Math.tan(q)/.66,29,62);R=je.BOARD_Z+J,C=Math.min(R+40,37.5),w=u.fov}function ct(){let $=u.position.z,q=Math.atan2(je.BOARD_Y-.4-1.7,$-je.BOARD_Z)*180/Math.PI;L=wd($,q,Od,Ud),O=zn(0)+360,Y(0),m.shell.visible=!0,m.inside.mySeat.visible=!0,m.group.position.z=O,d.setWell(!0)}function Y($){m.setDoor($),d.setGate($)}function et($,q=0){E=$,S=q,a.phase($)}let ot=Fe(0,0,0),ft=Fe(0,0,0);function st($,q){let J=0;for(;J<$.length-2&&q>$[J+1][0];)J++;let at=$[Math.max(0,J-1)],H=$[J],K=$[J+1],tt=$[Math.min($.length-1,J+2)],ut=In((q-H[0])/(K[0]-H[0]),0,1),pt=gt=>{let Lt=at[gt],te=H[gt],mt=K[gt],Wt=tt[gt],se=ut*ut,Dt=se*ut;return Fe(.5*(2*te.x+(-Lt.x+mt.x)*ut+(2*Lt.x-5*te.x+4*mt.x-Wt.x)*se+(-Lt.x+3*te.x-3*mt.x+Wt.x)*Dt),.5*(2*te.y+(-Lt.y+mt.y)*ut+(2*Lt.y-5*te.y+4*mt.y-Wt.y)*se+(-Lt.y+3*te.y-3*mt.y+Wt.y)*Dt),.5*(2*te.z+(-Lt.z+mt.z)*ut+(2*Lt.z-5*te.z+4*mt.z-Wt.z)*se+(-Lt.z+3*te.z-3*mt.z+Wt.z)*Dt))};return[pt(1),pt(2)]}function St($){let q=In($/10,50,89),J=In(q/16,3.2,5.5),at=In(q/13,4.2,6.8),H=.5*q*J,K=.5*q*at;if(H+K>$){let tt=Math.sqrt(2*$/(J/q+at/q));return{D:$,vmax:tt,ta:J*tt/q,td:at*tt/q,tc:0,total:(J+at)*tt/q}}return{D:$,vmax:q,ta:J,td:at,tc:($-H-K)/q,total:J+at+($-H-K)/q}}function Ot($,q){let{vmax:J,ta:at,td:H,tc:K}=$;if(q<=0)return 0;if(q<at)return .5*J/at*q*q;let tt=.5*J*at;if(q<at+K)return tt+J*(q-at);let ut=Math.min(q-at-K,H);return tt+J*K+J*ut-.5*J/H*ut*ut}function At($,q){let{vmax:J,ta:at,td:H,tc:K}=$;return q<=0?0:q<at?J*q/at:q<at+K?J:Math.max(0,J*(1-(q-at-K)/H))}function Tt($,q){let J=v[t[$].id]||[];if(!J.length)return[];let at=q.ta+.6,H=q.total-q.td-.4,K=Math.max(Oh+Dy,(H-at)/J.length);return J.map((tt,ut)=>({it:tt,at:at+ut*K+Math.max(0,(K-Oh)/2)}))}function Bt($){if(A||E!=="ride"||$!==P+1||$>o)return;let q=Math.abs(zn($)-zn(P)),J=St(q);A={from:P,to:$,p:J,t:0,plan:Tt($,J),arriving:!1},a.card(null),a.pins(null),a.route(P,$),a.led(`Next stop: ${t[$].name}`)}function rt(){let $=t[P];a.led($.name),a.card(P,P<o?t[P+1]:null),a.route(P,P),a.pins(d.pins(P).length?($.facts||[]).slice(0,d.pins(P).length):null)}let wt=performance.now(),Mt=0,ht=0,dt=0,Ft=null,Ct=0,Vt=Fe(0,0,0),zt=f.gates.slot.clone().add(Fe(0,0,je.GATE_Z));function Xt($){if(b)return;let q=Math.min(.05,($-wt)/1e3);wt=$;let J=T?0:q;x+=J,S+=J;let at=f.scene;if(dt=0,Ft=null,E==="hall"){let K=Ed(S/9);u.position.set(0,1.7,Ph(C,R,K)),ft.set(0,je.BOARD_Y-.4,je.BOARD_Z),u.lookAt(ft),S>.4&&!a.flapped&&(f.board.flap(x),a.flapped=!0),S>2.2&&!B&&(B=!0,l.show(!0,!1,x)),S>3.4&&!k&&(k=!0,a.prompt("Board the train",()=>ge()))}else if(E==="gate"){let tt=L.tStop-.6,ut=S<=L.tStop?S:S<L.tStop+2.9?L.tStop:S-2.9,pt=L.at(ut),gt=pt.s>=L.sCut;if(!U&&S>=tt&&L.tStop<L.T&&(U=!0,l.gate({t0:x-(S-tt),slot:zt,dir:Fe(0,-.14,-1).normalize(),up:Fe(0,1,0)})),gt)at=d.scene,u.position.copy(rd(pt.pos)),ft.copy(od(pt.dir)).add(u.position);else{u.position.set(pt.pos.x,pt.pos.y,pt.pos.z+je.Z0);let te=Ln((S-(L.tStop-1.4))/1.2)*(1-Ln((S-(L.tStop+2.2))/1));Vt.copy(zt).sub(u.position).normalize(),ft.copy(pt.dir).lerp(Vt,(u.aspect<.9?.95:.5)*te).normalize().add(u.position)}u.lookAt(ft);let Lt=gt?Ph(w,z(),Ln((pt.s-L.sCut)/Math.max(1,L.sEsc-L.sCut))):w;Math.abs(u.fov-Lt)>1e-4&&(u.fov=Lt,u.updateProjectionMatrix(),M()),f.gates.open(Ks((S-(L.tStop+1.3))/.7)),m.group.position.z=O,pt.done&&et("platform")}if(E==="platform"||E==="board"){if(at=d.scene,E==="platform"){let ut=In((S-2.3)/8.6,0,1);O=zn(0)+360*Math.pow(1-ut,3);let pt=O;u.position.copy(Od);let gt=Fe(1.2,2.1,70),Lt=Ln((S-1.7)/1.6);ot.lerpVectors(Ud,gt,Lt),ot.lerp(Iy,Ln((22-pt)/34)),u.lookAt(ot),S>.5&&a.caption(!0),S>2.3+8.6*.55&&a.caption(!1),S>2.3+8.6+.2&&Y(Ks((S-2.3-8.6-.2)/1.2)),S>2.3+8.6+1.5&&!X&&(X=!0,a.prompt("Take your seat",()=>ne()))}else{O=zn(0),Y(S<4?1:1-Ks((S-5.2)/1));let K=Ln(S/6.4),[tt,ut]=st(Ly,K);m.shell.visible=K<.5,m.inside.mySeat.visible=K<.9,u.position.set(tt.x,tt.y,tt.z+O),u.lookAt(ut.x,ut.y,ut.z+O),S>6.6&&(et("ride"),d.setWell(!1),P=0,a.led(`Next stop: ${t[1].name}`),a.rideIn(),V=T?1/0:x+1.4)}m.group.position.z=O}if(E==="ride"){at=d.scene,!A&&P===0&&x>=V&&(V=1/0,Bt(1));let K=0;if(A){A.t+=J;let ut=Ot(A.p,A.t);K=At(A.p,A.t),O=zn(A.from)-ut,A.p.total-A.t<5&&!A.arriving&&(A.arriving=!0,a.led(`Now arriving: ${t[A.to].name}`));for(let gt of A.plan){let Lt=A.t-gt.at;Lt<-1.5&&!gt.warm&&(gt.warm=!0,y.prewarm(gt.it.id)),Lt>=0&&Lt<Oh&&(Ft=gt.it.id,Ct=Lt,dt=Ln(Lt/Gl)*(1-Ln((Lt-Gl-Uh)/Bd)))}A.t>=A.p.total&&(P=A.to,O=zn(P),A=null,rt())}a.icap(Ft&&Ct>.5&&Ct<Gl+Uh+.2?e.find(ut=>ut.id===Ft):null),m.group.position.z=O,m.shell.visible=!1,m.inside.mySeat.visible=!1,u.position.set(Hl.x,Hl.y,Hl.z+O),ot.copy(Fd),ot.z+=O;let tt=Math.abs(O-zn(0));ot.y+=1.5*Ks((tt-60)/160)*(1-Ks((tt-380)/260)),u.lookAt(ot),a.speed(K)}m.inside.update(x),at===f.scene?f.update(x,J):d.update(x,J,u);function H(){return i.clientWidth>i.clientHeight?{x0:.11,y0:.05,x1:.7,y1:.58}:{x0:0,y0:.2,x1:1,y1:.56}}if(Ft&&dt>.001?(c.setRenderTarget(g),y.render(c,Ft,Ct+.8,g.width,g.height,H()),c.setRenderTarget(null),p.visible=!0,p.material.opacity=dt):p.visible=!1,c.render(at,u),(E==="hall"||E==="gate"||E==="platform"||E==="board")&&(u.updateMatrixWorld(),l.update(u,x),l.visible()&&(c.autoClear=!1,c.clearDepth(),c.render(l.scene,u),c.autoClear=!0)),E==="ride"&&!A&&a.pinsOn()){let K=i.clientWidth,tt=i.clientHeight;a.placePins(d.pins(P).map(ut=>(Vt.copy(ut).project(u),Vt.z<1&&Math.abs(Vt.x)<.96&&Math.abs(Vt.y)<.92?[(Vt.x+1)/2*K,(1-Vt.y)/2*tt]:null)))}ht++,!T&&ht>30&&(q>.034?Mt++:Mt=Math.max(0,Mt-1),Mt>40&&h>1&&(h=Math.max(1,h-.25),c.setPixelRatio(h),M(),Mt=0)),Rt=requestAnimationFrame(Xt)}let V=1/0;function ge(){E==="hall"&&(a.prompt(null),ct(),et("gate"))}function ne(){E==="platform"&&(a.prompt(null),l.show(!1,!1,x),et("board"))}function $t(){E==="ride"&&!A&&P<o&&Bt(P+1)}let Et=0,Te=0;function qt($){if(E==="ride"){if($.preventDefault(),A||performance.now()<Te){Et=0;return}Et+=$.deltaY*($.deltaMode===1?16:1),Et>60?(Et=0,Te=performance.now()+900,$t()):Et<0&&(Et=0)}}i.addEventListener("wheel",qt,{passive:!1});let Kt=null,F=null;i.addEventListener("touchstart",$=>{let q=$.touches[0];F=q.clientX,Kt=q.clientY},{passive:!0}),i.addEventListener("touchend",$=>{if(F==null||E!=="ride")return;if($.target&&$.target.closest&&$.target.closest("button,a,.t3-card")){F=Kt=null;return}let q=$.changedTouches[0],J=q.clientX-F,at=q.clientY-Kt;F=Kt=null,(Math.abs(J)>Math.abs(at)?-J:-at)>50&&$t()},{passive:!0});function I($){if($.key==="Escape"){$.preventDefault(),lt();return}let q=$.target&&$.target.closest&&$.target.closest("button,a");E==="ride"?["ArrowRight","ArrowDown","PageDown"," "].includes($.key)&&!(q&&$.key===" ")&&($.preventDefault(),$t()):$.key==="Enter"&&!q&&(E==="hall"&&k?($.preventDefault(),ge()):E==="platform"&&X&&($.preventDefault(),ne()))}i.addEventListener("keydown",I);function Q(){let $=i.clientWidth,q=i.clientHeight;u.aspect=$/q,c.setSize($,q),E==="hall"||E==="gate"?Z():(u.fov=z(),u.updateProjectionMatrix()),M()}window.addEventListener("resize",Q);function vt(){wt=performance.now()}document.addEventListener("visibilitychange",vt),a.on({next:$t,exit:()=>lt(),ledText:$=>m.inside.setLed($)});function lt(){n&&n()}if(Z(),M(),u.position.set(0,1.7,C),u.lookAt(0,je.BOARD_Y,je.BOARD_Z),a.phase("hall"),s){window.__dbg={world:d,hall:f,train:m},window.__trainInfo=()=>({calls:c.info.render.calls,tris:c.info.render.triangles,lines:c.info.render.lines,pr:c.getPixelRatio()});let[$,q,J]=s.split(":"),at=parseFloat(q)||0;T=!0,x=at+3;let H=()=>{u.fov=z(),u.updateProjectionMatrix(),M()};if($==="hall")et("hall",at),at>2.2&&(B=!0,l.show(!0,!0,x)),at>3.4&&(k=!0,a.prompt("Board the train",()=>ge(),!0));else if($==="gate")u.position.set(0,1.7,R),B=!0,l.show(!0,!0,x),ct(),et("gate",at);else if($==="platform")B=!0,l.show(!0,!0,x),ct(),H(),et("platform",at);else if($==="board")H(),et("board",at);else if($==="vig"||$==="ride"||$==="station"){H(),et("ride"),a.rideIn();let K=parseInt(J||"1",10);if($==="station")P=K,O=zn(K),rt();else{P=K-1;let tt=St(Math.abs(zn(K)-zn(K-1)));if(A={from:K-1,to:K,p:tt,t:at,plan:Tt(K,tt),arriving:!1},$==="vig"){let ut=A.plan[0];ut&&(A.t=ut.at+at)}a.led(`Next stop: ${t[K].name}`),a.route(K-1,K)}}f.board.flap(-10),a.flapped=!0}let Rt=requestAnimationFrame(Xt);return setTimeout(()=>{try{i.focus({preventScroll:!0})}catch{i.focus()}},50),function(){b=!0,cancelAnimationFrame(Rt),window.removeEventListener("resize",Q),document.removeEventListener("visibilitychange",vt),i.removeEventListener("wheel",qt),i.removeEventListener("keydown",I),g.dispose(),c.dispose(),c.forceContextLoss&&c.forceContextLoss(),a.destroy()}}function Ae(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n}function Ny(i,t){let e=t.length-1,n={},s=Ae("div","t3-ui");i.appendChild(s);let r=Ae("div","t3-top"),o=Ae("div","t3-led");o.setAttribute("aria-live","polite");let a=Ae("div","t3-ledin");o.appendChild(a);let l=Ae("button","t3-exit","Back to the site");l.type="button",l.addEventListener("click",()=>n.exit()),r.append(o,l),s.appendChild(r);let c=Ae("button","t3-prompt");c.type="button",s.appendChild(c);let h=null;c.addEventListener("click",()=>h&&h());let u=Ae("div","t3-cap");u.innerHTML=`<p class="t3-k">Track 7 \xB7 Now arriving</p><h2>Bullet Train to ${t[e].name}</h2><p class="t3-p">Look left. Your train is coming in.</p>`,s.appendChild(u);let f=Ae("div","t3-pins");s.appendChild(f);let d=Ae("div","t3-card");s.appendChild(d);let m=Ae("div","t3-route");m.setAttribute("aria-hidden","true");let y=t.map(b=>{let C=Ae("span","t3-stop");return C.innerHTML=`<i></i><span>${b.name}</span>`,m.appendChild(C),C});s.appendChild(m);let g=Ae("div","t3-rhint","Scroll, swipe or press \u2192 for the next stop");s.appendChild(g);let p=Ae("div","t3-spd");p.innerHTML="<b>0</b><span>km/h</span>",s.appendChild(p);let _=Ae("div","t3-icap");_.innerHTML="<span></span><p></p>",s.appendChild(_);let M=Ae("div","t3-fade");s.appendChild(M);let v=[],E=[],S=null,x=null,T=null;function P(b){if(!S||S[b]){v[b]&&v[b].classList.add("pulse");return}S[b]=!0,v[b]&&v[b].classList.add("done"),E[b]&&(E[b].classList.add("open"),E[b].setAttribute("aria-expanded","true"));let C=S.filter(Boolean).length;x&&(x.textContent=C===S.length?"All found":`${C} of ${S.length} found`)}return{flapped:!1,on(b){Object.assign(n,b)},phase(b){i.setAttribute("data-phase",b)},prompt(b,C){if(h=C||null,!b){c.classList.remove("in");return}c.textContent=b,c.classList.add("in"),setTimeout(()=>{try{c.focus({preventScroll:!0})}catch{}},60)},caption(b){u.classList.toggle("in",b)},fade(b){M.classList.toggle("in",b)},rideIn(){i.setAttribute("data-phase","ride")},led(b){n.ledText&&n.ledText(b),a.textContent=b,o.classList.remove("in"),o.offsetWidth,o.classList.add("in")},speed(b){p.firstChild.textContent=Math.round(b*3.6),p.classList.toggle("in",b>1)},route(b,C){y.forEach((R,w)=>{R.classList.toggle("here",w===b&&b===C),R.classList.toggle("past",w<Math.min(b,C)||b===C&&w<b),R.classList.toggle("to",w===C&&b!==C)}),m.classList.add("in")},icap(b){let C=b?b.id:null;if(C!==T){if(T=C,!b){_.classList.remove("in");return}_.firstChild.textContent=b.h,_.lastChild.textContent=b.t,_.classList.add("in")}},card(b,C){if(b==null){d.classList.remove("in");return}g.style.visibility=C?"":"hidden";let R=t[b],w=R.facts||[];if(d.innerHTML="",d.appendChild(Ae("p","t3-k",R.kick)),d.appendChild(Ae("h2","",R.h||R.name)),E=[],S=w.length?w.map(()=>!1):null,x=null,w.length){let U=Ae("div","t3-fhead");U.appendChild(Ae("span","","Tap the numbers out the window")),x=Ae("b","",`0 of ${w.length} found`),U.appendChild(x),d.appendChild(U);let B=Ae("ol","t3-facts");w.forEach(([X,k],z)=>{let O=Ae("li"),Z=Ae("button","t3-fact");Z.type="button",Z.setAttribute("aria-expanded","false"),Z.innerHTML=`<em>${z+1}</em><strong></strong>${k?"<span></span>":""}`,Z.querySelector("strong").textContent=X,k&&(Z.querySelector("span").textContent=k),Z.addEventListener("click",()=>P(z)),O.appendChild(Z),B.appendChild(O),E.push(Z)}),d.appendChild(B)}else if(R.chips&&R.chips.length){let U=Ae("div","t3-chips");R.chips.forEach(B=>U.appendChild(Ae("span","",B))),d.appendChild(U)}let L=Ae("div","t3-btns");if(R.go&&R.go[2]){let U=Ae("a","t3-btn ghost",R.go[0]);U.href=R.go[1],U.target="_blank",U.rel="noopener",L.appendChild(U)}if(C){let U=Ae("button","t3-btn solid",`Next stop: ${C.name} \u2192`);U.type="button",U.addEventListener("click",()=>n.next()),L.appendChild(U)}else{let U=Ae("button","t3-btn solid","Back to the site");U.type="button",U.addEventListener("click",()=>n.exit()),L.appendChild(U)}d.appendChild(L),d.classList.remove("in"),d.offsetWidth,d.classList.add("in")},pins(b){if(f.innerHTML="",v=[],!b){f.classList.remove("in");return}b.forEach(([C],R)=>{let w=Ae("button","t3-pin",String(R+1));w.type="button",w.setAttribute("aria-label",`Show ${C}`),w.addEventListener("click",()=>P(R)),f.appendChild(w),v.push(w)}),f.classList.add("in")},pinsOn(){return v.length>0},placePins(b){v.forEach((C,R)=>{let w=b[R];if(!w){C.style.visibility="hidden";return}C.style.visibility="",C.style.transform=`translate(${w[0].toFixed(1)}px, ${w[1].toFixed(1)}px)`})},destroy(){s.remove()}}}export{xS as start};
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
