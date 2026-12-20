(()=>{var $u=0,qc=1,Ku=2;var Xr=1,Na=2,Qs=3,ts=0,Ye=1,we=2,vs=0,tr=1,hn=2,Yc=3,Zc=4,Ju=5;var ys=100,ju=101,Qu=102,td=103,ed=104,nd=200,id=201,sd=202,rd=203,$c=204,Kc=205,od=206,ad=207,ld=208,cd=209,hd=210,ud=211,dd=212,fd=213,pd=214,ea=0,na=1,ia=2,Gs=3,sa=4,ra=5,oa=6,aa=7,Jc=0,md=1,gd=2,ai=0,jc=1,Qc=2,th=3,qr=4,eh=5,nh=6,ih=7;var sh=300,Ms=301,er=302,Da=303,Ba=304,ii=1e3,Dn=1001,la=1002,Ge=1003,xd=1004;var Yr=1005;var ln=1006,Fa=1007;var Ci=1008;var fn=1009,rh=1010,oh=1011,nr=1012,Oa=1013,qn=1014,Yn=1015,Zn=1016,Ua=1017,za=1018,Ss=1020,ah=35902,lh=35899,ch=1021,hh=1022,$n=1023,wi=1026,Pi=1027,uh=1028,ka=1029,es=1030,Ha=1031;var Ga=1033,Zr=33776,$r=33777,Kr=33778,Jr=33779,Va=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Za=37492,$a=37496,Ka=37488,Ja=37489,jr=37490,ja=37491,Qa=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,ll=37817,cl=37818,hl=37819,ul=37820,dl=37821,fl=36492,pl=36494,ml=36495,gl=36283,xl=36284,Qr=36285,_l=36286;var Er=2300,ca=2301,Qo=2302,Uc=2303,zc=2400,kc=2401,Hc=2402;var _d=3200;var vl=0,vd=1,Ii="",Ce="srgb",wr="srgb-linear",Tr="linear",le="srgb";var ta=7680;var yd=519,Md=512,Sd=513,bd=514,dh=515,Ed=516,wd=517,fh=518,ph=519,Td=35044;var mh="300 es",Bn=2e3,Vs=2001;function Tp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ap(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ad(){let s=Ar("canvas");return s.style.display="block",s}var Su={},Ws=null;function gh(...s){let t="THREE."+s.shift();Ws?Ws("log",t,...s):console.log(t,...s)}function Rd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=Rd(s);let t="THREE."+s.shift();if(Ws)Ws("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function zt(...s){s=Rd(s);let t="THREE."+s.shift();if(Ws)Ws("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Mr(...s){let t=s.join(" ");t in Su||(Su[t]=!0,Bt(...s))}function Cd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Pd={[ea]:ea,[ia]:oa,[sa]:sa,[Gs]:ra,[na]:na,[oa]:ia,[aa]:aa,[ra]:Gs},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,Sr=Math.PI/180,Xs=180/Math.PI;function ir(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[s&255]+je[s>>8&255]+je[s>>16&255]+je[s>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function xh(s,t){return(s%t+t)%t}function Rp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Cp(s,t,e){return s!==t?(e-s)/(t-s):0}function br(s,t,e){return(1-e)*s+e*t}function Pp(s,t,e,n){return br(s,t,1-Math.exp(-e*n))}function Ip(s,t=1){return t-Math.abs(xh(s,t*2)-t)}function Lp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Np(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Dp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Bp(s,t){return s+Math.random()*(t-s)}function Fp(s){return s*(.5-Math.random())}function Op(s){s!==void 0&&(bu=s);let t=bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Up(s){return s*Sr}function zp(s){return s*Xs}function kp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Hp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _h(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Gp(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Id(s,t){if(t.constructor===Float32Array)return s;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ld(s,t){if(t.constructor===Float32Array)return s;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ne={DEG2RAD:Sr,RAD2DEG:Xs,generateUUID:ir,clamp:Qt,euclideanModulo:xh,mapLinear:Rp,inverseLerp:Cp,lerp:br,damp:Pp,pingpong:Ip,smoothstep:Lp,smootherstep:Np,randInt:Dp,randFloat:Bp,randFloatSpread:Fp,seededRandom:Op,degToRad:Up,radToDeg:zp,isPowerOfTwo:kp,ceilPowerOfTwo:Hp,floorPowerOfTwo:_h,setQuaternionFromProperEuler:Gp,normalize:Ld,denormalize:Id},qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);g=Math.sin(g*x)/S,a=Math.sin(a*x)/S,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+_*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+_*a;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gc.copy(this).projectOnVector(t),this.sub(gc)}reflect(t){return this.sub(gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new H,Eu=new dn,kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=i[0],m=i[3],g=i[6],x=i[1],S=i[4],y=i[7],b=i[2],E=i[5],v=i[8];return r[0]=o*_+a*x+l*b,r[3]=o*m+a*S+l*E,r[6]=o*g+a*y+l*v,r[1]=c*_+h*x+d*b,r[4]=c*m+h*S+d*E,r[7]=c*g+h*y+d*v,r[2]=u*_+f*x+p*b,r[5]=u*m+f*S+p*E,r[8]=u*g+f*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(t,e)),this}rotate(t){return Mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return Mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new kt,wu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let s={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(i.r=Hs(i.r),i.g=Hs(i.g),i.b=Hs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?Tr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[wr]:{primaries:t,whitePoint:n,transfer:Tr,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:le,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),s}var jt=Vp();function Ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Rs,ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=Ar("canvas")),Rs.width=t.width,Rs.height=t.height;let i=Rs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wp=0,qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(_c(i[o].image)):r.push(_c(i[o]))}else r=_c(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function _c(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ha.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Xp=0,vc=new H,cn=class s extends si{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=ln,o=Ci,a=$n,l=fn,c=s.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ir(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=sh;cn.DEFAULT_ANISOTROPY=1;var Ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(f+1)/2,b=(g+1)/2,E=(h+u)/4,v=(d+_)/4,M=(p+m)/4;return S>y&&S>b?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=E/n,r=v/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=M/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=v/r,i=M/r),this.set(n,i,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new qs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,_,m)}set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Yp)}lookAt(t,e,n){let i=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Vi.crossVectors(n,yn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Vi.crossVectors(n,yn)),Vi.normalize(),Po.crossVectors(yn,Vi),i[0]=Vi.x,i[4]=Po.x,i[8]=yn.x,i[1]=Vi.y,i[5]=Po.y,i[9]=yn.y,i[2]=Vi.z,i[6]=Po.z,i[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],x=n[3],S=n[7],y=n[11],b=n[15],E=i[0],v=i[4],M=i[8],P=i[12],C=i[1],L=i[5],D=i[9],N=i[13],R=i[2],B=i[6],F=i[10],z=i[14],Y=i[3],V=i[7],K=i[11],Q=i[15];return r[0]=o*E+a*C+l*R+c*Y,r[4]=o*v+a*L+l*B+c*V,r[8]=o*M+a*D+l*F+c*K,r[12]=o*P+a*N+l*z+c*Q,r[1]=h*E+d*C+u*R+f*Y,r[5]=h*v+d*L+u*B+f*V,r[9]=h*M+d*D+u*F+f*K,r[13]=h*P+d*N+u*z+f*Q,r[2]=p*E+_*C+m*R+g*Y,r[6]=p*v+_*L+m*B+g*V,r[10]=p*M+_*D+m*F+g*K,r[14]=p*P+_*N+m*z+g*Q,r[3]=x*E+S*C+y*R+b*Y,r[7]=x*v+S*L+y*B+b*V,r[11]=x*M+S*D+y*F+b*K,r[15]=x*P+S*N+y*z+b*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],x=l*f-c*u,S=a*f-c*d,y=a*u-l*d,b=o*f-c*h,E=o*u-l*h,v=o*d-a*h;return e*(_*x-m*S+g*y)-n*(p*x-m*b+g*E)+i*(p*S-_*b+g*v)-r*(p*y-_*E+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],x=e*a-n*o,S=e*l-i*o,y=e*c-r*o,b=n*l-i*a,E=n*c-r*a,v=i*c-r*l,M=h*_-d*p,P=h*m-u*p,C=h*g-f*p,L=d*m-u*_,D=d*g-f*_,N=u*g-f*m,R=x*N-S*D+y*L+b*C-E*P+v*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/R;return t[0]=(a*N-l*D+c*L)*B,t[1]=(i*D-n*N-r*L)*B,t[2]=(_*v-m*E+g*b)*B,t[3]=(u*E-d*v-f*b)*B,t[4]=(l*C-o*N-c*P)*B,t[5]=(e*N-i*C+r*P)*B,t[6]=(m*y-p*v-g*S)*B,t[7]=(h*v-u*y+f*S)*B,t[8]=(o*D-a*C+c*M)*B,t[9]=(n*C-e*D-r*M)*B,t[10]=(p*E-_*y+g*x)*B,t[11]=(d*y-h*E-f*x)*B,t[12]=(a*P-o*L-l*M)*B,t[13]=(e*L-n*P+i*M)*B,t[14]=(_*S-p*b-m*x)*B,t[15]=(h*b-d*S+u*x)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,_=o*h,m=o*d,g=a*d,x=l*c,S=l*h,y=l*d,b=n.x,E=n.y,v=n.z;return i[0]=(1-(_+g))*b,i[1]=(f+y)*b,i[2]=(p-S)*b,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(u+g))*E,i[6]=(m+x)*E,i[7]=0,i[8]=(p+S)*v,i[9]=(m-x)*v,i[10]=(1-(u+_))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cs.set(i[0],i[1],i[2]).length(),a=Cs.set(i[4],i[5],i[6]).length(),l=Cs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Hn.copy(this);let c=1/o,h=1/a,d=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,e.setFromRotationMatrix(Hn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Bn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Bn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Vs)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Bn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Bn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Vs)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cs=new H,Hn=new me,qp=new H(0,0,0),Yp=new H(1,1,1),Vi=new H,Po=new H,yn=new H,Au=new me,Ru=new dn,Xn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zp=0,Cu=new H,Ps=new dn,vi=new me,Io=new H,gr=new H,$p=new H,Kp=new dn,Pu=new H(1,0,0),Iu=new H(0,1,0),Lu=new H(0,0,1),Nu={type:"added"},Jp={type:"removed"},Is={type:"childadded",child:null},yc={type:"childremoved",child:null},Ve=class s extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new Xn,n=new dn,i=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new kt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Pu,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Lu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pu,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Io.copy(t):Io.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(gr,Io,this.up):vi.lookAt(Io,gr,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),Ps.setFromRotationMatrix(vi),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nu),Is.child=t,this.dispatchEvent(Is),Is.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new H(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ue=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},jp={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Mc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=xh(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mc(o,r,t+1/3),this.g=Mc(o,r,t),this.b=Mc(o,r,t-1/3)}return jt.colorSpaceToWorking(this,i),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return jt.workingToColorSpace(Qe.copy(this),t),Math.round(Qt(Qe.r*255,0,255))*65536+Math.round(Qt(Qe.g*255,0,255))*256+Math.round(Qt(Qe.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,i=Qe.g,r=Qe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Ce){jt.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,i=Qe.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(Lo);let n=br(Wi.h,Lo.h,e),i=br(Wi.s,Lo.s,e),r=br(Wi.l,Lo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Lt;Lt.NAMES=Nd;var Pr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ir=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new H,yi=new H,Sc=new H,Mi=new H,Ls=new H,Ns=new H,Du=new H,bc=new H,Ec=new H,wc=new H,Tc=new Ee,Ac=new Ee,Rc=new Ee,Zi=class s{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gn.subVectors(t,e),i.cross(Gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Gn.subVectors(i,e),yi.subVectors(n,e),Sc.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(yi),l=Gn.dot(Sc),c=yi.dot(yi),h=yi.dot(Sc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Tc.setScalar(0),Ac.setScalar(0),Rc.setScalar(0),Tc.fromBufferAttribute(t,e),Ac.fromBufferAttribute(t,n),Rc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Tc,r.x),o.addScaledVector(Ac,r.y),o.addScaledVector(Rc,r.z),o}static isFrontFacing(t,e,n,i){return Gn.subVectors(n,e),yi.subVectors(t,e),Gn.cross(yi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Gn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ls.subVectors(i,n),Ns.subVectors(r,n),bc.subVectors(t,n);let l=Ls.dot(bc),c=Ns.dot(bc);if(l<=0&&c<=0)return e.copy(n);Ec.subVectors(t,i);let h=Ls.dot(Ec),d=Ns.dot(Ec);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ls,o);wc.subVectors(t,r);let f=Ls.dot(wc),p=Ns.dot(wc);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ns,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Du.subVectors(r,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Du,a);let g=1/(m+_+u);return o=_*g,a=u*g,e.copy(n).addScaledVector(Ls,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$i=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),No.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(t.matrixWorld),this.union(No)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),Do.subVectors(this.max,xr),Ds.subVectors(t.a,xr),Bs.subVectors(t.b,xr),Fs.subVectors(t.c,xr),Xi.subVectors(Bs,Ds),qi.subVectors(Fs,Bs),ds.subVectors(Ds,Fs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ds.z,ds.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ds.z,0,-ds.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ds.y,ds.x,0];return!Cc(e,Ds,Bs,Fs,Do)||(e=[1,0,0,0,1,0,0,0,1],!Cc(e,Ds,Bs,Fs,Do))?!1:(Bo.crossVectors(Xi,qi),e=[Bo.x,Bo.y,Bo.z],Cc(e,Ds,Bs,Fs,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new H,new H,new H,new H,new H,new H,new H,new H],Vn=new H,No=new $i,Ds=new H,Bs=new H,Fs=new H,Xi=new H,qi=new H,ds=new H,xr=new H,Do=new H,Bo=new H,fs=new H;function Cc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){fs.fromArray(s,r);let a=i.x*Math.abs(fs.x)+i.y*Math.abs(fs.y)+i.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ie=new H,Fo=new qt,Qp=0,ni=class extends si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Td,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?vh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Id(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ld(t,this.array)}};var Lr=class extends ni{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Nr=class extends ni{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends ni{constructor(t,e,n){super(new Float32Array(t),e,n)}},tm=new $i,_r=new H,Pc=new H,gs=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(_r,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(Pc)),this.expandByPoint(_r.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},em=0,Nn=new me,Ic=new Ve,Os=new H,Mn=new $i,vr=new $i,He=new H,en=class s extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tp(t)?Nr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Ic.lookAt(t),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(Mn.min,vr.min),Mn.expandByPoint(He),He.addVectors(Mn.max,vr.max),Mn.expandByPoint(He)):(Mn.expandByPoint(vr.min),Mn.expandByPoint(vr.max))}Mn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(t,c),He.add(Os)),i=Math.max(i,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new H,l[P]=new H;let h=new H,d=new H,u=new H,f=new qt,p=new qt,_=new qt,m=new H,g=new H;function x(P,C,L){c[P]=c[C]=c[L]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(D),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(D),a[P].add(m),a[C].add(m),a[L].add(m),l[P].add(g),l[C].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,C=S.length;P<C;++P){let L=S[P],D=L.start,N=L.count;for(let R=D,B=D+N;R<B;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new H,b=new H,E=new H,v=new H;function M(P){E.fromBufferAttribute(i,P),v.copy(E);let C=a[P];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),b.crossVectors(v,C);let D=b.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,C=n.count;P<C;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ni(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new ni(u,h,d)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new H,nm=new H,im=new kt,Wn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Lc.subVectors(n,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Lc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||im.getNormalMatrix(t),i=this.coplanarPoint(Lc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sm=0,Ti=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=tr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Kc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bi=new H,Nc=new H,Oo=new H,Uo=new H,Dr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Nc.copy(t).add(e).multiplyScalar(.5),Oo.copy(e).sub(t).normalize(),Uo.copy(this.origin).sub(Nc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Oo),a=Uo.dot(this.direction),l=-Uo.dot(Oo),c=Uo.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Nc).addScaledVector(Oo,u),f}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),i=bi.dot(bi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,x=n.y-o.y,S=n.z-o.z,y=Math.abs(l),b=Math.abs(c),E=Math.abs(h),v,M,P,C,L,D,N,R,B,F,z,Y;if(y>=b&&y>=E?(P=l,D=d,B=p,Y=g,l>=0?(v=c,M=h,C=u,L=f,N=_,R=m,F=x,z=S):(v=h,M=c,C=f,L=u,N=m,R=_,F=S,z=x)):b>=E?(P=c,D=u,B=_,Y=x,c>=0?(v=h,M=l,C=f,L=d,N=m,R=p,F=S,z=g):(v=l,M=h,C=d,L=f,N=p,R=m,F=g,z=S)):(P=h,D=f,B=m,Y=S,h>=0?(v=l,M=c,C=d,L=u,N=p,R=_,F=g,z=x):(v=c,M=l,C=u,L=d,N=_,R=p,F=x,z=g)),P===0)return null;let V=v/P,K=M/P,Q=1/P,it=C-V*D,Et=L-K*D,$=N-V*B,ot=R-K*B,St=F-V*Y,Pt=z-K*Y,xt=St*ot-Pt*$,Ot=it*Pt-Et*St,_e=$*Et-ot*it;if(i){if(xt<0||Ot<0||_e<0)return null}else if((xt<0||Ot<0||_e<0)&&(xt>0||Ot>0||_e>0))return null;let Nt=xt+Ot+_e;if(Nt===0)return null;let re=Q*(xt*D+Ot*B+_e*Y);return(Nt>0?re<0:re>0)?null:this.at(re/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bu=new me,ps=new Dr,zo=new gs,Fu=new H,ko=new H,Ho=new H,Go=new H,Dc=new H,Vo=new H,Ou=new H,Wo=new H,lt=class extends Ve{constructor(t=new en,e=new ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Dc.fromBufferAttribute(d,t),o?Vo.addScaledVector(Dc,h):Vo.addScaledVector(Dc.sub(e),h))}e.add(Vo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(zo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(zo,Fu)===null||ps.origin.distanceToSquared(Fu)>(t.far-t.near)**2))&&(Bu.copy(r).invert(),ps.copy(t.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,b=S;y<b;y+=3){let E=a.getX(y),v=a.getX(y+1),M=a.getX(y+2);i=Xo(this,g,t,n,c,h,d,E,v,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let x=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);i=Xo(this,o,t,n,c,h,d,x,S,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,b=S;y<b;y+=3){let E=y,v=y+1,M=y+2;i=Xo(this,g,t,n,c,h,d,E,v,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let x=m,S=m+1,y=m+2;i=Xo(this,o,t,n,c,h,d,x,S,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function rm(s,t,e,n,i,r,o,a){let l;if(t.side===Ye?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ts,a),l===null)return null;Wo.copy(a),Wo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Wo);return c<e.near||c>e.far?null:{distance:c,point:Wo.clone(),object:s}}function Xo(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,ko),s.getVertexPosition(l,Ho),s.getVertexPosition(c,Go);let h=rm(s,t,e,n,ko,Ho,Go,Ou);if(h){let d=new H;Zi.getBarycoord(Ou,ko,Ho,Go,d),i&&(h.uv=Zi.getInterpolatedAttribute(i,a,l,c,d,new qt)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,a,l,c,d,new qt)),o&&(h.normal=Zi.getInterpolatedAttribute(o,a,l,c,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};Zi.getNormal(ko,Ho,Go,u.normal),h.face=u,h.barycoord=d}return h}var fa=class extends cn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ge,h=Ge,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=new gs,om=new qt(.5,.5),qo=new H,Ki=class{constructor(t=new Wn,e=new Wn,n=new Wn,i=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],S=r[13],y=r[14],b=r[15];if(i[0].setComponents(c-o,f-h,g-p,b-x).normalize(),i[1].setComponents(c+o,f+h,g+p,b+x).normalize(),i[2].setComponents(c+a,f+d,g+_,b+S).normalize(),i[3].setComponents(c-a,f-d,g-_,b-S).normalize(),n)i[4].setComponents(l,u,m,y).normalize(),i[5].setComponents(c-l,f-u,g-m,b-y).normalize();else if(i[4].setComponents(c-l,f-u,g-m,b-y).normalize(),e===Bn)i[5].setComponents(c+l,f+u,g+m,b+y).normalize();else if(e===Vs)i[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=om.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(qo.x=i.normal.x>0?t.max.x:t.min.x,qo.y=i.normal.y>0?t.max.y:t.min.y,qo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uu=new me,pa=class s{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ki),n[i].setFromProjectionMatrix(Uu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ki),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Br=class extends Ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ma=new H,ga=new H,zu=new me,yr=new Dr,Yo=new gs,Bc=new H,ku=new H,xa=class extends Ve{constructor(t=new en,e=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ma.fromBufferAttribute(e,i-1),ga.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ma.distanceTo(ga);t.setAttribute("lineDistance",new se(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(i),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;zu.copy(i).invert(),yr.copy(t.ray).applyMatrix4(zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=h.getX(_),x=h.getX(_+1),S=Zo(this,t,yr,l,g,x,_);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),g=Zo(this,t,yr,l,_,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=Zo(this,t,yr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Zo(this,t,yr,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zo(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(ma.fromBufferAttribute(a,i),ga.fromBufferAttribute(a,r),e.distanceSqToSegment(ma,ga,Bc,ku)>n)return;Bc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Bc);if(!(c<t.near||c>t.far))return{distance:c,point:ku.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Fr=class extends cn{constructor(t=[],e=Ms,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bn=class extends cn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends cn{constructor(t,e,n=qn,i,r,o,a=Ge,l=Ge,c,h=wi,d=1){if(h!==wi&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Or=class extends Ai{constructor(t,e=qn,n=Ms,i,r,o=Ge,a=Ge,l,c=wi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ur=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},te=class s extends en{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function p(_,m,g,x,S,y,b,E,v,M,P){let C=y/v,L=b/M,D=y/2,N=b/2,R=E/2,B=v+1,F=M+1,z=0,Y=0,V=new H;for(let K=0;K<F;K++){let Q=K*L-N;for(let it=0;it<B;it++){let Et=it*C-D;V[_]=Et*x,V[m]=Q*S,V[g]=R,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[g]=E>0?1:-1,h.push(V.x,V.y,V.z),d.push(it/v),d.push(1-K/M),z+=1}}for(let K=0;K<M;K++)for(let Q=0;Q<v;Q++){let it=u+Q+B*K,Et=u+Q+B*(K+1),$=u+(Q+1)+B*(K+1),ot=u+(Q+1)+B*K;l.push(it,Et,ot),l.push(Et,$,ot),Y+=6}a.addGroup(f,Y,P),f+=Y,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ri=class s extends en{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new qt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Le=class s extends en{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],m=n/2,g=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function x(){let y=new H,b=new H,E=0,v=(e-t)/n;for(let M=0;M<=r;M++){let P=[],C=M/r,L=C*(e-t)+t;for(let D=0;D<=i;D++){let N=D/i,R=N*l+a,B=Math.sin(R),F=Math.cos(R);b.x=L*B,b.y=-C*n+m,b.z=L*F,d.push(b.x,b.y,b.z),y.set(B,v,F).normalize(),u.push(y.x,y.y,y.z),f.push(N,1-C),P.push(p++)}_.push(P)}for(let M=0;M<i;M++)for(let P=0;P<r;P++){let C=_[P][M],L=_[P+1][M],D=_[P+1][M+1],N=_[P][M+1];(t>0||P!==0)&&(h.push(C,L,N),E+=3),(e>0||P!==r-1)&&(h.push(L,D,N),E+=3)}c.addGroup(g,E,0),g+=E}function S(y){let b=p,E=new qt,v=new H,M=0,P=y===!0?t:e,C=y===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;let L=p;for(let D=0;D<=i;D++){let R=D/i*l+a,B=Math.cos(R),F=Math.sin(R);v.x=P*F,v.y=m*C,v.z=P*B,d.push(v.x,v.y,v.z),u.push(0,C,0),E.x=B*.5+.5,E.y=F*.5*C+.5,f.push(E.x,E.y),p++}for(let D=0;D<i;D++){let N=b+D,R=L+D;y===!0?h.push(R,R+1,N):h.push(R+1,R,N),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zs=class s extends Le{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_a=class s extends en{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new H,y=new H,b=new H;for(let E=0;E<e.length;E+=3)f(e[E+0],S),f(e[E+1],y),f(e[E+2],b),l(S,y,b,x)}function l(x,S,y,b){let E=b+1,v=[];for(let M=0;M<=E;M++){v[M]=[];let P=x.clone().lerp(y,M/E),C=S.clone().lerp(y,M/E),L=E-M;for(let D=0;D<=L;D++)D===0&&M===E?v[M][D]=P:v[M][D]=P.clone().lerp(C,D/L)}for(let M=0;M<E;M++)for(let P=0;P<2*(E-M)-1;P++){let C=Math.floor(P/2);P%2===0?(u(v[M][C+1]),u(v[M+1][C]),u(v[M][C])):(u(v[M][C+1]),u(v[M+1][C+1]),u(v[M+1][C]))}}function c(x){let S=new H;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let x=new H;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=m(x)/2/Math.PI+.5,b=g(x)/Math.PI+.5;o.push(y,1-b)}p(),d()}function d(){for(let x=0;x<o.length;x+=6){let S=o[x+0],y=o[x+2],b=o[x+4],E=Math.max(S,y,b),v=Math.min(S,y,b);E>.9&&v<.1&&(S<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,S){let y=x*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let x=new H,S=new H,y=new H,b=new H,E=new qt,v=new qt,M=new qt;for(let P=0,C=0;P<r.length;P+=9,C+=6){x.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),E.set(o[C+0],o[C+1]),v.set(o[C+2],o[C+3]),M.set(o[C+4],o[C+5]),b.copy(x).add(S).add(y).divideScalar(3);let L=m(b);_(E,C+0,x,L),_(v,C+2,S,L),_(M,C+4,y,L)}}function _(x,S,y,b){b<0&&x.x===1&&(o[S]=x.x-1),y.x===0&&y.z===0&&(o[S]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var zr=class s extends _a{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},qe=class s extends en{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let x=g*u-o;for(let S=0;S<c;S++){let y=S*d-r;p.push(y,-x,0),_.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let S=x+c*g,y=x+c*(g+1),b=x+1+c*(g+1),E=x+1+c*g;f.push(S,y,E),f.push(y,b,E)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ri=class s extends en{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new H,p=new qt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<i;_++){let m=_*(n+1);for(let g=0;g<n;g++){let x=g+m,S=x,y=x+n+1,b=x+n+2,E=x+1;a.push(S,y,E),a.push(y,b,E)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var nn=class s extends en{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new H,u=new H,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let x=[],S=g/n,y=o+S*a,b=t*Math.cos(y),E=Math.sqrt(t*t-b*b),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let P=M/e,C=i+P*r;d.x=-E*Math.cos(C),d.y=b,d.z=E*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(P+v,1-S),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let S=h[g][x+1],y=h[g][x],b=h[g+1][x],E=h[g+1][x+1];(g!==0||o>0)&&f.push(S,y,E),(g!==n-1||l<Math.PI)&&f.push(y,b,E)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xs=class s extends en{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new H,f=new H,p=new H;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=i;g++){let x=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let g=(i+1)*_+m-1,x=(i+1)*(_-1)+m-1,S=(i+1)*(_-1)+m,y=(i+1)*_+m;l.push(g,x,y),l.push(x,S,y)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function bs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Hu(i))i.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Hu(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function sn(s){let t={};for(let e=0;e<s.length;e++){let n=bs(s[e]);for(let i in n)t[i]=n[i]}return t}function Hu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function am(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Dd={clone:bs,merge:sn},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},va=class extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ee=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ya=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ma=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Us(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function $o(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ji=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends Ji{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case kc:r=t,a=2*e-n;break;case Hc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kc:o=t,l=2*n-e;break;case Hc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,x=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,S=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+x*o[c+b]+S*o[l+b]+y*o[d+b];return r}},ba=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ea=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},wa=class extends Ji{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*u+p*2,x=d[g],S=d[g+1],y=t*u+p*2,b=h[y],E=h[y+1],v=um(n,e,x,b,i);r[p]=Bd(v,_,S,E,m)}return r}};function Bd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function hm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function um(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Bd(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=hm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var En=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),$o(t.settings)&&(n.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break;case Uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;$o(this.settings)&&(Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;$o(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Ap(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[u+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,$o(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Gu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Vu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ca;var ji=class extends En{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Er;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};Ta.prototype.ValueTypeName="color";var Aa=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};Aa.prototype.ValueTypeName="number";var Ra=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},kr=class extends En{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends En{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Er;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};Ca.prototype.ValueTypeName="vector";var Pa=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fd=new Pa,Ia=class{constructor(t){this.manager=t!==void 0?t:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Hr=class extends $s{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fc=new me,Wu=new H,Xu=new H,Gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wu),Xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Vs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ko=new H,Jo=new dn,ei=new H,Vr=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ko,Jo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Jo,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ko,Jo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Jo,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new H,qu=new qt,Yu=new qt,tn=class extends Vr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,qu,Yu),e.subVectors(Yu,qu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gc=class extends Gr{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},_s=class extends $s{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Wr=class extends Vr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends Gr{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends $s{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zs=-90,ks=1,Js=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(zs,ks,t,e);i.layers=this.layers,this.add(i);let r=new tn(zs,ks,t,e);r.layers=this.layers,this.add(r);let o=new tn(zs,ks,t,e);o.layers=this.layers,this.add(o);let a=new tn(zs,ks,t,e);a.layers=this.layers,this.add(a);let l=new tn(zs,ks,t,e);l.layers=this.layers,this.add(l);let c=new tn(zs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},La=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",dm=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",fm="[^"+Mh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",Sh),mm=/(WCOD+)?/.source.replace("WCOD",fm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),_m=new RegExp("^"+pm+mm+gm+xm+"$"),vm=["material","materials","bones","map"],Wc=class{constructor(t,e,n){let i=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=_m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Wc;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TS=new Float32Array(1);var Xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};var Zu=new H,jo,Oc,js=class extends Ve{constructor(t=new H(0,0,1),e=new H(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",jo===void 0&&(jo=new en,jo.setAttribute("position",new se([0,0,0,0,1,0],3)),Oc=new Zs(.5,1,5,1),Oc.translate(0,-.5,0)),this.position.copy(e),this.line=new xa(jo,new Br({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new lt(Oc,new ae({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Zu.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Zu,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};function bh(s,t,e,n){let i=ym(n);switch(e){case ch:return s*t;case uh:return s*t/i.components*i.byteLength;case ka:return s*t/i.components*i.byteLength;case es:return s*t*2/i.components*i.byteLength;case Ha:return s*t*2/i.components*i.byteLength;case hh:return s*t*3/i.components*i.byteLength;case $n:return s*t*4/i.components*i.byteLength;case Ga:return s*t*4/i.components*i.byteLength;case Zr:case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wa:case qa:return Math.max(s,16)*Math.max(t,8)/4;case Va:case Xa:return Math.max(s,8)*Math.max(t,8)/2;case Ya:case Za:case Ka:case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $a:case jr:case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fl:case pl:case ml:return Math.ceil(s/4)*Math.ceil(t/4)*16;case gl:case xl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Qr:case _l:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(s){switch(s){case fn:case rh:return{byteLength:1,components:1};case nr:case oh:case Zn:return{byteLength:2,components:1};case Ua:case za:return{byteLength:2,components:4};case qn:case Oa:case Yn:return{byteLength:4,components:1};case ah:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rf(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Sm(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let _=d[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,y0=`uniform sampler2D dfgLUT;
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
}`,M0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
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
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Vg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,$g=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:bm,alphahash_pars_fragment:Em,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Pm,batching_pars_vertex:Im,batching_vertex:Lm,begin_vertex:Nm,beginnormal_vertex:Dm,bsdfs:Bm,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Um,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Hm,color_fragment:Gm,color_pars_fragment:Vm,color_pars_vertex:Wm,color_vertex:Xm,common:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:$m,emissivemap_fragment:Km,emissivemap_pars_fragment:Jm,colorspace_fragment:jm,colorspace_pars_fragment:Qm,envmap_fragment:t0,envmap_common_pars_fragment:e0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:o0,fog_fragment:a0,fog_pars_fragment:l0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:d0,lights_pars_begin:f0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:x0,lights_phong_pars_fragment:_0,lights_physical_fragment:v0,lights_physical_pars_fragment:y0,lights_fragment_begin:M0,lights_fragment_maps:S0,lights_fragment_end:b0,lightprobes_pars_fragment:E0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:P0,map_particle_fragment:I0,map_particle_pars_fragment:L0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:D0,morphinstance_vertex:B0,morphcolor_vertex:F0,morphnormal_vertex:O0,morphtarget_pars_vertex:U0,morphtarget_vertex:z0,normal_fragment_begin:k0,normal_fragment_maps:H0,normal_pars_fragment:G0,normal_pars_vertex:V0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:$0,opaque_fragment:K0,packing:J0,premultiplied_alpha_fragment:j0,project_vertex:Q0,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:dg,specularmap_pars_fragment:fg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:_g,uv_pars_vertex:vg,uv_vertex:yg,worldpos_vertex:Mg,background_vert:Sg,background_frag:bg,backgroundCube_vert:Eg,backgroundCube_frag:wg,cube_vert:Tg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distance_vert:Pg,distance_frag:Ig,equirect_vert:Lg,equirect_frag:Ng,linedashed_vert:Dg,linedashed_frag:Bg,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:Ug,meshlambert_frag:zg,meshmatcap_vert:kg,meshmatcap_frag:Hg,meshnormal_vert:Gg,meshnormal_frag:Vg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:Zg,meshtoon_frag:$g,points_vert:Kg,points_frag:Jg,shadow_vert:jg,shadow_frag:Qg,sprite_vert:tx,sprite_frag:ex},yt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},ci={basic:{uniforms:sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:sn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:sn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:sn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:sn([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:sn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:sn([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:sn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:sn([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:sn([yt.common,yt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:sn([yt.lights,yt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ci.physical={uniforms:sn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var yl={r:0,b:0,g:0},nx=new me,of=new kt;of.set(-1,0,0,0,1,0,0,0,1);function ix(s,t,e,n,i,r){let o=new Lt(0),a=i===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let y=x.backgroundBlurriness>0;S=t.get(S,y)}return S}function p(x){let S=!1,y=f(x);y===null?m(o,a):y&&y.isColor&&(m(y,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(x,S){let y=f(S);y&&y.isCubeTexture?(c===void 0&&(c=new lt(new te(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:bs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(of),c.material.toneMapped=jt.getTransfer(y.colorSpace)!==le,(h!==y||d!==y.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new lt(new qe(2,2),new oi({name:"BackgroundMaterial",uniforms:bs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=jt.getTransfer(y.colorSpace)!==le,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,S){x.getRGB(yl,yh(s)),e.buffers.color.setClear(yl.r,yl.g,yl.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:_,dispose:g}}function sx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(L,D,N,R,B){let F=!1,z=d(L,R,N,D);r!==z&&(r=z,c(r.object)),F=f(L,R,N,B),F&&p(L,R,N,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(L,D,N,R),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function d(L,D,N,R){let B=R.wireframe===!0,F=n[D.id];F===void 0&&(F={},n[D.id]=F);let z=L.isInstancedMesh===!0?L.id:0,Y=F[z];Y===void 0&&(Y={},F[z]=Y);let V=Y[N.id];V===void 0&&(V={},Y[N.id]=V);let K=V[B];return K===void 0&&(K=u(l()),V[B]=K),K}function u(L){let D=[],N=[],R=[];for(let B=0;B<e;B++)D[B]=0,N[B]=0,R[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,D,N,R){let B=r.attributes,F=D.attributes,z=0,Y=N.getAttributes();for(let V in Y)if(Y[V].location>=0){let Q=B[V],it=F[V];if(it===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),Q===void 0||Q.attribute!==it||it&&Q.data!==it.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function p(L,D,N,R){let B={},F=D.attributes,z=0,Y=N.getAttributes();for(let V in Y)if(Y[V].location>=0){let Q=F[V];Q===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let it={};it.attribute=Q,Q&&Q.data&&(it.data=Q.data),B[V]=it,z++}r.attributes=B,r.attributesNum=z,r.index=R}function _(){let L=r.newAttributes;for(let D=0,N=L.length;D<N;D++)L[D]=0}function m(L){g(L,0)}function g(L,D){let N=r.newAttributes,R=r.enabledAttributes,B=r.attributeDivisors;N[L]=1,R[L]===0&&(s.enableVertexAttribArray(L),R[L]=1),B[L]!==D&&(s.vertexAttribDivisor(L,D),B[L]=D)}function x(){let L=r.newAttributes,D=r.enabledAttributes;for(let N=0,R=D.length;N<R;N++)D[N]!==L[N]&&(s.disableVertexAttribArray(N),D[N]=0)}function S(L,D,N,R,B,F,z){z===!0?s.vertexAttribIPointer(L,D,N,B,F):s.vertexAttribPointer(L,D,N,R,B,F)}function y(L,D,N,R){_();let B=R.attributes,F=N.getAttributes(),z=D.defaultAttributeValues;for(let Y in F){let V=F[Y];if(V.location>=0){let K=B[Y];if(K===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let Q=K.normalized,it=K.itemSize,Et=t.get(K);if(Et===void 0)continue;let $=Et.buffer,ot=Et.type,St=Et.bytesPerElement,Pt=ot===s.INT||ot===s.UNSIGNED_INT||K.gpuType===Oa;if(K.isInterleavedBufferAttribute){let xt=K.data,Ot=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,_e=K.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Nt=0;Nt<V.locationSize;Nt++)g(V.location+Nt,xt.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Nt=0;Nt<V.locationSize;Nt++)m(V.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Nt=0;Nt<V.locationSize;Nt++)S(V.location+Nt,it/V.locationSize,ot,Q,Ot*St,(_e+it/V.locationSize*Nt)*St,Pt)}else{if(K.isInstancedBufferAttribute){for(let xt=0;xt<V.locationSize;xt++)g(V.location+xt,K.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<V.locationSize;xt++)m(V.location+xt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let xt=0;xt<V.locationSize;xt++)S(V.location+xt,it/V.locationSize,ot,Q,it*St,it/V.locationSize*xt*St,Pt)}}else if(z!==void 0){let Q=z[Y];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(V.location,Q);break;case 3:s.vertexAttrib3fv(V.location,Q);break;case 4:s.vertexAttrib4fv(V.location,Q);break;default:s.vertexAttrib1fv(V.location,Q)}}}}x()}function b(){P();for(let L in n){let D=n[L];for(let N in D){let R=D[N];for(let B in R){let F=R[B];for(let z in F)h(F[z].object),delete F[z];delete R[B]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let N in D){let R=D[N];for(let B in R){let F=R[B];for(let z in F)h(F[z].object),delete F[z];delete R[B]}}delete n[L.id]}function v(L){for(let D in n){let N=n[D];for(let R in N){let B=N[R];if(B[L.id]===void 0)continue;let F=B[L.id];for(let z in F)h(F[z].object),delete F[z];delete B[L.id]}}}function M(L){for(let D in n){let N=n[D],R=L.isInstancedMesh===!0?L.id:0,B=N[R];if(B!==void 0){for(let F in B){let z=B[F];for(let Y in z)h(z[Y].object),delete z[Y];delete B[F]}delete N[R],Object.keys(N).length===0&&delete n[D]}}}function P(){C(),o=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function rx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ox(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==$n&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==fn&&v!==Yn&&!M&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:E}}function ax(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Wn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,S=x*4,y=g.clippingState||null;l.value=y,y=h(p,u,S,f);for(let b=0;b!==S;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=f;S!==_;++S,y+=4)o.copy(d[S]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var no=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:vs});r.uniforms.tEquirect.value=e;let o=new lt(i,r),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=ln),new Js(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Od=256,lx=3,cx=20,af=256,lf=16,hx=3,ux=new H,dx=new Lt,Sl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Js(1,10,null),this._boxMesh=new lt(new te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=ux}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(dx));let m=new Js(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Od,_h(t))}_fromTexture(t,e){t.mapping===Ms||t.mapping===er?this._setSize(t.image.length===0?Od:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ud(t,!1,!1),n=Math.log2(t)-lx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ud(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ms||t.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fx(),this._integrationMaterial=px());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lf);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-hx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(af*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ud(s,t,e){return new no(s,{minFilter:Ci,generateMipmaps:t,type:Zn,colorSpace:wr,depthBuffer:e})}function io(s,t,e){return new oi({name:s,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:Ye,blending:vs,depthTest:!1,depthWrite:!1})}function fx(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${af}u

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
	`)}function px(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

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
	`)}function mx(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cx}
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
	`)}function zd(){return io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kd(){return io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Da||f===Ba)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new no(p.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Da||f===Ba,_=f===Ms||f===er;if(p||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Sl(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Sl(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Da?u.mapping=Ms:f===Ba&&(u.mapping=er),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function xx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Mr("WebGLRenderer: "+n+" extension not supported."),i}}}function _x(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],s.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?Nr:Lr,y=new S(Math.ceil(x/3)*6,1),b=y.array;if(_!==null){let v=_.array;g=_.version;for(let M=0,P=0;M<x;M+=3){let C=v[M+0],L=v[M+1],D=v[M+2];b[P++]=C,b[P++]=L,b[P++]=L,b[P++]=D,b[P++]=D,b[P++]=C}}else{g=m.version;for(let v=0,M=0;v<x;v+=3){let P=v+0,C=v+1,L=v+2;b[M++]=P,b[M++]=C,b[M++]=C,b[M++]=L,b[M++]=L,b[M++]=P}}y.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,y)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function vx(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:zt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Mx(s,t,e){let n=new WeakMap,i=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*b*4*d),v=new Rr(E,y,b,d);v.type=Yn,v.needsUpdate=!0;let M=S*4;for(let C=0;C<d;C++){let L=m[C],D=g[C],N=x[C],R=y*b*4*C;for(let B=0;B<L.count;B++){let F=B*M;f===!0&&(i.fromBufferAttribute(L,B),E[R+F+0]=i.x,E[R+F+1]=i.y,E[R+F+2]=i.z,E[R+F+3]=0),p===!0&&(i.fromBufferAttribute(D,B),E[R+F+4]=i.x,E[R+F+5]=i.y,E[R+F+6]=i.z,E[R+F+7]=0),_===!0&&(i.fromBufferAttribute(N,B),E[R+F+8]=i.x,E[R+F+9]=i.y,E[R+F+10]=i.z,E[R+F+11]=N.itemSize===4?i.w:1)}}u={count:d,texture:v,size:new qt(y,b)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Sx(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var bx={[jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[qr]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function Ex(s,t,e,n,i,r){let o=new Sn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new en;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let d=new va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new lt(h,d),f=new Wr(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,x=null,S=[],y=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let v=0;v<S.length;v++){let M=S[v];M.setSize&&M.setSize(b,E)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let E=o.width,v=o.height;S.length>0&&a===null&&(a=new Sn(E,v,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(E,v,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&S.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ai(E,v),r===!0&&(c.format=Pi,c.type=Ss)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<S.length;P++){let C=S[P];C.setSize&&C.setSize(E,v),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,E){if(m||b.toneMapping===ai&&S.length===0)return!1;if(x=E,E!==null){let v=E.width,M=E.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=ai,!0},this.hasRenderPass=function(){return y},this.end=function(b,E){b.toneMapping=g,m=!0;let v=o,M=a;for(let P=0;P<S.length;P++){let C=S[P];C.enabled!==!1&&(C.render(b,M,v,E),C.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,d.defines={},jt.getTransfer(p)===le&&(d.defines.SRGB_TRANSFER="");let P=bx[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(x),b.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var cf=new cn,hf=new Ai(1,1),uf=new Or(1),df=new Rr,ff=new da,pf=new Fr,Hd=[],Gd=[],Vd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function rr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Hd[i];if(r===void 0&&(r=new Float32Array(i),Hd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function El(s,t){let e=Gd[t];e===void 0&&(e=new Int32Array(t),Gd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function wx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function Cx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(De(e,n))return;Xd.set(n),s.uniformMatrix2fv(this.addr,!1,Xd),Be(e,n)}}function Px(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(De(e,n))return;Wd.set(n),s.uniformMatrix3fv(this.addr,!1,Wd),Be(e,n)}}function Ix(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(De(e,n))return;Vd.set(n),s.uniformMatrix4fv(this.addr,!1,Vd),Be(e,n)}}function Lx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Nx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function Dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function Bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function Fx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function Ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function wl(s){return s.version===0&&(s.compareFunction=ph,s.needsUpdate=!0),s}function kx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=wl(hf):r=cf,e.setTexture2D(t||r,i)}function Hx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ff,i)}function Gx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=wl(uf):r=pf,e.setTextureCube(t||r,i)}function Vx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||df,i)}function Wx(s){switch(s){case 5126:return wx;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Lx;case 35667:case 35671:return Nx;case 35668:case 35672:return Dx;case 35669:case 35673:return Bx;case 5125:return Fx;case 36294:return Ox;case 36295:return Ux;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Vx}}function Xx(s,t){s.uniform1fv(this.addr,t)}function qx(s,t){let e=rr(t,this.size,2);s.uniform2fv(this.addr,e)}function Yx(s,t){let e=rr(t,this.size,3);s.uniform3fv(this.addr,e)}function Zx(s,t){let e=rr(t,this.size,4);s.uniform4fv(this.addr,e)}function $x(s,t){let e=rr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Kx(s,t){let e=rr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jx(s,t){let e=rr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function jx(s,t){s.uniform1iv(this.addr,t)}function Qx(s,t){s.uniform2iv(this.addr,t)}function t_(s,t){s.uniform3iv(this.addr,t)}function e_(s,t){s.uniform4iv(this.addr,t)}function n_(s,t){s.uniform1uiv(this.addr,t)}function i_(s,t){s.uniform2uiv(this.addr,t)}function s_(s,t){s.uniform3uiv(this.addr,t)}function r_(s,t){s.uniform4uiv(this.addr,t)}function o_(s,t,e){let n=this.cache,i=t.length,r=El(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=wl(hf):o=cf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function a_(s,t,e){let n=this.cache,i=t.length,r=El(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ff,r[o])}function l_(s,t,e){let n=this.cache,i=t.length,r=El(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=wl(uf):o=pf;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function c_(s,t,e){let n=this.cache,i=t.length,r=El(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||df,r[o])}function h_(s){switch(s){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return $x;case 35675:return Kx;case 35676:return Jx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wx(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function qd(s,t){s.seq.push(t),s.map[t.id]=t}function u_(s,t,e){let n=s.name,i=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),o=Eh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){qd(e,c===void 0?new Th(a,s,t):new Ah(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Rh(a),qd(e,d)),e=d}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);u_(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Yd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var d_=37297,f_=0;function p_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zd=new kt;function m_(s){jt._getMatrix(Zd,jt.workingColorSpace,s);let t=`mat3( ${Zd.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case Tr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function $d(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+p_(s.getShaderSource(t),a)}else return r}function g_(s,t){let e=m_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x_={[jc]:"Linear",[Qc]:"Reinhard",[th]:"Cineon",[qr]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[eh]:"Custom"};function __(s,t){let e=x_[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ml=new H;function v_(){jt.getLuminanceCoefficients(Ml);let s=Ml.x.toFixed(4),t=Ml.y.toFixed(4),e=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function M_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function eo(s){return s!==""}function Kd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(s){return s.replace(b_,E_)}function E_(s,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ch(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(s){return s.replace(w_,T_)}function T_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Qd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var A_={[Xr]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function R_(s){return A_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C_={[er]:"ENVMAP_MODE_REFRACTION"};function P_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I_={[Jc]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function L_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":I_[s.combine]||"ENVMAP_BLENDING_NONE"}function N_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=R_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=P_(e),d=L_(e),u=y_(e),f=M_(r),p=i.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(eo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(eo).join(`
`),m.length>0&&(m+=`
`)):(_=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),m=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ai?__("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),v_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),o=Ch(o),o=Kd(o,e),o=Jd(o,e),a=Ch(a),a=Kd(a,e),a=Jd(a,e),o=jd(o),a=jd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+_+o,S=g+m+a,y=Yd(i,i.VERTEX_SHADER,x),b=Yd(i,i.FRAGMENT_SHADER,S);i.attachShader(p,y),i.attachShader(p,b),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(C){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(y)||"",N=i.getShaderInfoLog(b)||"",R=L.trim(),B=D.trim(),F=N.trim(),z=!0,Y=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,b);else{let V=$d(i,y,"vertex"),K=$d(i,b,"fragment");zt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+V+`
`+K)}else R!==""?Bt("WebGLProgram: Program Info Log:",R):(B===""||F==="")&&(Y=!1);Y&&(C.diagnostics={runnable:z,programLog:R,vertexShader:{log:B,prefix:_},fragmentShader:{log:F,prefix:m}})}i.deleteShader(y),i.deleteShader(b),v=new sr(i,p),M=S_(i,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,d_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}var D_=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}};function B_(s){return s===es||s===jr||s===Qr}function F_(s,t,e,n,i,r){let o=new Cr,a=new Ph,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,P,C,L,D){let N=C.fog,R=L.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||B,F),Y=u[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&Bt("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Q=K!==void 0?K.length:0,it=0;R.morphAttributes.position!==void 0&&(it=1),R.morphAttributes.normal!==void 0&&(it=2),R.morphAttributes.color!==void 0&&(it=3);let Et,$,ot,St;if(Y){let vt=ci[Y];Et=vt.vertexShader,$=vt.fragmentShader}else{Et=v.vertexShader,$=v.fragmentShader;let vt=a.getVertexShaderStage(v),he=a.getFragmentShaderStage(v);a.update(v,vt,he),ot=vt.id,St=he.id}let Pt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Ot=L.isInstancedMesh===!0,_e=L.isBatchedMesh===!0,Nt=!!v.map,re=!!v.matcap,Ut=!!z,Ft=Ut&&z.isPMREMTexture===!0,fe=!!v.aoMap,Me=!!v.lightMap,We=!!v.bumpMap&&v.wireframe===!1,Te=!!v.normalMap,ti=!!v.displacementMap,Ue=!!v.emissiveMap,Cn=!!v.metalnessMap,Pn=!!v.roughnessMap,In=v.anisotropy>0,G=v.clearcoat>0,Ln=v.diffuseRoughness>0,Se=v.dispersion>0,be=v.retroreflectivity>0,_t=v.iridescence>0,Ne=v.sheen>0,Dt=v.transmission>0,Gt=In&&!!v.anisotropyMap,I=G&&!!v.clearcoatMap,w=G&&!!v.clearcoatNormalMap,X=G&&!!v.clearcoatRoughnessMap,st=Ln&&!!v.diffuseRoughnessMap,nt=_t&&!!v.iridescenceMap,ht=_t&&!!v.iridescenceThicknessMap,mt=Ne&&!!v.sheenColorMap,j=Ne&&!!v.sheenRoughnessMap,tt=!!v.specularMap,dt=!!v.specularColorMap,O=!!v.specularIntensityMap,et=Dt&&!!v.transmissionMap,J=Dt&&!!v.thicknessMap,ft=!!v.gradientMap,at=!!v.alphaMap,ut=v.alphaTest>0,Ct=!!v.alphaHash,Yt=!!v.extensions,rt=ai;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(rt=s.toneMapping);let It=Ft?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:Et,fragmentShader:$,defines:v.defines,customVertexShaderID:ot,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:_e,batchingColor:_e&&L._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&L.instanceColor!==null,instancingMorph:Ot&&L.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Nt,matcap:re,envMap:Ut,envMapMode:Ut&&z.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?It.length-1:null,envMapSize:Ft?It[0].width:null,aoMap:fe,lightMap:Me,bumpMap:We,normalMap:Te,displacementMap:ti,emissiveMap:Ue,normalMapObjectSpace:Te&&v.normalMapType===vd,normalMapTangentSpace:Te&&v.normalMapType===vl,packedNormalMap:Te&&v.normalMapType===vl&&B_(v.normalMap.format),metalnessMap:Cn,roughnessMap:Pn,anisotropy:In,anisotropyMap:Gt,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Ln,diffuseRoughnessMap:st,dispersion:Se,retroreflection:be,iridescence:_t,iridescenceMap:nt,iridescenceThicknessMap:ht,sheen:Ne,sheenColorMap:mt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:dt,specularIntensityMap:O,transmission:Dt,transmissionMap:et,thicknessMap:J,gradientMap:ft,opaque:v.transparent===!1&&v.blending===tr&&v.alphaToCoverage===!1,alphaMap:at,alphaTest:ut,alphaHash:Ct,combine:v.combine,mapUv:Nt&&f(v.map.channel),aoMapUv:fe&&f(v.aoMap.channel),lightMapUv:Me&&f(v.lightMap.channel),bumpMapUv:We&&f(v.bumpMap.channel),normalMapUv:Te&&f(v.normalMap.channel),displacementMapUv:ti&&f(v.displacementMap.channel),emissiveMapUv:Ue&&f(v.emissiveMap.channel),metalnessMapUv:Cn&&f(v.metalnessMap.channel),roughnessMapUv:Pn&&f(v.roughnessMap.channel),anisotropyMapUv:Gt&&f(v.anisotropyMap.channel),clearcoatMapUv:I&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(v.sheenRoughnessMap.channel),specularMapUv:tt&&f(v.specularMap.channel),specularColorMapUv:dt&&f(v.specularColorMap.channel),specularIntensityMapUv:O&&f(v.specularIntensityMap.channel),transmissionMapUv:et&&f(v.transmissionMap.channel),thicknessMapUv:J&&f(v.thicknessMap.channel),alphaMapUv:at&&f(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Te||In),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Nt||at),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&Te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:it,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Nt&&v.map.isVideoTexture===!0&&jt.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:Ue&&v.emissiveMap.isVideoTexture===!0&&jt.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===we,flipSided:v.side===Ye,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Yt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&v.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function _(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)M.push(P),M.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(M,v),g(M,v),M.push(s.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let M=u[v.type],P;if(M){let C=ci[M];P=Dd.clone(C.uniforms)}else P=v.uniforms;return P}function S(v,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new N_(s,M,v,i),c.push(P),h.set(M,P)),P}function y(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){a.remove(v)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:E}}function O_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function U_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function tf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ef(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,_,m,g){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},s[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=o(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=m,x.group=g),t++,x}function l(u,f,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);let S=a(u,f,p,_,m,g);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):e.push(S)}function c(u,f,p,_,m,g){let x=a(u,f,p,_,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?i.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||U_),n.length>1&&n.sort(f||tf),i.length>1&&i.sort(f||tf)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function z_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new ef,s.set(n,[o])):i>=r.length?(o=new ef,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function k_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Lt};break;case"SpotLight":e={position:new H,direction:new H,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function H_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var G_=0;function V_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function W_(s){let t=new k_,e=H_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let i=new H,r=new me,o=new me;function a(c){let h=0,d=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,x=0,S=0,y=0,b=0,E=0,v=0,M=0,P=0,C=0;c.sort(V_);for(let D=0,N=c.length;D<N;D++){let R=c[D],B=R.color,F=R.intensity,z=R.distance,Y=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===es?Y=R.shadow.map.texture:Y=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=B.r*F,d+=B.g*F,u+=B.b*F;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],F);C++}else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,Q=e.get(R);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=Y;let it=K.getViewportCount();for(let Et=0;Et<it;Et++)n.sunShadowMatrix[_+Et]=K.getMatrix(Et),n.sunShadowCascade[_+Et]=K._cascadeData[Et];_+=it,p++}n.sun[f]=V,f++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,Q=e.get(R);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=R.shadow.matrix,b++}n.directional[m]=V,m++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(B).multiplyScalar(F),V.distance=z,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[x]=V;let K=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,K.updateMatrices(R),R.castShadow&&P++),n.spotLightMatrix[x]=K.matrix,R.castShadow){let Q=e.get(R);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=Y,v++}x++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(B).multiplyScalar(F),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=V,S++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let K=R.shadow,Q=e.get(R);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=R.shadow.matrix,E++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(F),V.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[y]=V,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==S||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==b||L.numPointShadows!==E||L.numSpotShadows!==v||L.numSpotMaps!==M||L.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=x,L.rectAreaLength=S,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=b,L.numPointShadows=E,L.numSpotShadows=v,L.numSpotMaps=M,L.numLightProbes=C,n.version=G_++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let y=c[x];if(y.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),u++}else if(y.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function nf(s){let t=new W_(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function X_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new nf(s),t.set(i,[a])):r>=o.length?(a=new nf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`,Z_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],$_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],sf=new me,to=new H,wh=new H;function K_(s,t,e){let n=new Ki,i=new qt,r=new qt,o=new Ee,a=new ya,l=new Ma,c={},h=e.maxTextureSize,d={[ts]:Ye,[Ye]:ts,[we]:we},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:q_,fragmentShader:Y_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new en;p.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new lt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let g=this.type;this.render=function(E,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Na&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let P=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(vs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=g!==this.type;N&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(B=>B.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,B=E.length;R<B;R++){let F=E[R],z=F.shadow;if(z===void 0){Bt("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let Y=z.getFrameExtents();i.multiply(Y),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,z.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Qs){if(F.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Sn(i.x,i.y,{format:es,type:Zn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new Ai(i.x,i.y,Yn),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=wi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ge,z.map.depthTexture.magFilter=Ge}else F.isPointLight?(z.map=new no(i.x),z.map.depthTexture=new Or(i.x,qn)):(z.map=new Sn(i.x,i.y),z.map.depthTexture=new Ai(i.x,i.y,qn)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=wi,this.type===Xr?(z.map.depthTexture.compareFunction=V?fh:dh,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ge,z.map.depthTexture.magFilter=Ge);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,M);let Q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let it=0;it<K;it++){let Et=z.getCamera(it);if(F.isPointLight){let $=z.camera,ot=z.matrix,St=F.distance||$.far;St!==$.far&&($.far=St,$.updateProjectionMatrix()),to.setFromMatrixPosition(F.matrixWorld),$.position.copy(to),wh.copy($.position),wh.add(Z_[it]),$.up.copy($_[it]),$.lookAt(wh),$.updateMatrixWorld(),ot.makeTranslation(-to.x,-to.y,-to.z),sf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(sf,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,it),s.clear();else{it===0&&(s.setRenderTarget(z.map),s.clear());let $=z.getViewport(it);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(o)}n=z.getFrustum(it),y(v,M,Et,F,Q,this.type)}z.isPointLightShadow!==!0&&this.type===Qs&&x(z,M),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,C,L)};function x(E,v){let M=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Sn(i.x,i.y,{format:es,type:Zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(v,null,M,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(v,null,M,f,_,null)}function S(E,v,M,P){let C=null,L=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)C=L;else if(C=M.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=C.uuid,N=v.uuid,R=c[D];R===void 0&&(R={},c[D]=R);let B=R[N];B===void 0&&(B=C.clone(),R[N]=B,v.addEventListener("dispose",b)),C=B}if(C.visible=v.visible,C.wireframe=v.wireframe,P===Qs?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=s.properties.get(C);D.light=M}return C}function y(E,v,M,P,C,L){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Qs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let R=t.update(E),B=E.material;if(Array.isArray(B)){let F=R.groups;for(let z=0,Y=F.length;z<Y;z++){let V=F[z],K=B[V.materialIndex];if(K&&K.visible){let Q=S(E,K,P,L);E.onBeforeShadow(s,E,v,M,R,Q,V),s.renderBufferDirect(M,null,R,Q,E,V),E.onAfterShadow(s,E,v,M,R,Q,V)}}}else if(B.visible){let F=S(E,B,P,L);E.onBeforeShadow(s,E,v,M,R,F,null),s.renderBufferDirect(M,null,R,F,E,null),E.onAfterShadow(s,E,v,M,R,F,null)}}let N=E.children;for(let R=0,B=N.length;R<B;R++)y(N[R],v,M,P,C,L)}function b(E){E.target.removeEventListener("dispose",b);for(let M in c){let P=c[M],C=E.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function J_(s,t){function e(){let O=!1,et=new Ee,J=null,ft=new Ee(0,0,0,0);return{setMask:function(at){J!==at&&!O&&(s.colorMask(at,at,at,at),J=at)},setLocked:function(at){O=at},setClear:function(at,ut,Ct,Yt,rt){rt===!0&&(at*=Yt,ut*=Yt,Ct*=Yt),et.set(at,ut,Ct,Yt),ft.equals(et)===!1&&(s.clearColor(at,ut,Ct,Yt),ft.copy(et))},reset:function(){O=!1,J=null,ft.set(-1,0,0,0)}}}function n(){let O=!1,et=!1,J=null,ft=null,at=null;return{setReversed:function(ut){if(et!==ut){let Ct=t.get("EXT_clip_control");ut?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),et=ut;let Yt=at;at=null,this.setClear(Yt)}},getReversed:function(){return et},setTest:function(ut){ut?xt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(ut){J!==ut&&!O&&(s.depthMask(ut),J=ut)},setFunc:function(ut){if(et&&(ut=Pd[ut]),ft!==ut){switch(ut){case ea:s.depthFunc(s.NEVER);break;case na:s.depthFunc(s.ALWAYS);break;case ia:s.depthFunc(s.LESS);break;case Gs:s.depthFunc(s.LEQUAL);break;case sa:s.depthFunc(s.EQUAL);break;case ra:s.depthFunc(s.GEQUAL);break;case oa:s.depthFunc(s.GREATER);break;case aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=ut}},setLocked:function(ut){O=ut},setClear:function(ut){at!==ut&&(at=ut,et&&(ut=1-ut),s.clearDepth(ut))},reset:function(){O=!1,J=null,ft=null,at=null,et=!1}}}function i(){let O=!1,et=null,J=null,ft=null,at=null,ut=null,Ct=null,Yt=null,rt=null;return{setTest:function(It){O||(It?xt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(It){et!==It&&!O&&(s.stencilMask(It),et=It)},setFunc:function(It,Xt,vt){(J!==It||ft!==Xt||at!==vt)&&(s.stencilFunc(It,Xt,vt),J=It,ft=Xt,at=vt)},setOp:function(It,Xt,vt){(ut!==It||Ct!==Xt||Yt!==vt)&&(s.stencilOp(It,Xt,vt),ut=It,Ct=Xt,Yt=vt)},setLocked:function(It){O=It},setClear:function(It){rt!==It&&(s.clearStencil(It),rt=It)},reset:function(){O=!1,et=null,J=null,ft=null,at=null,ut=null,Ct=null,Yt=null,rt=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,S=null,y=null,b=null,E=null,v=null,M=new Lt(0,0,0),P=0,C=!1,L=null,D=null,N=null,R=null,B=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=Y>=2);let K=null,Q={},it=s.getParameter(s.SCISSOR_BOX),Et=s.getParameter(s.VIEWPORT),$=new Ee().fromArray(it),ot=new Ee().fromArray(Et);function St(O,et,J,ft){let at=new Uint8Array(4),ut=s.createTexture();s.bindTexture(O,ut),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ct=0;Ct<J;Ct++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(et+Ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return ut}let Pt={};Pt[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(s.DEPTH_TEST),o.setFunc(Gs),We(!1),Te(qc),xt(s.CULL_FACE),fe(vs);function xt(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Ot(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function _e(O,et){return u[O]!==et?(s.bindFramebuffer(O,et),u[O]=et,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=et),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=et),!0):!1}function Nt(O,et){let J=p,ft=!1;if(O){J=f.get(et),J===void 0&&(J=[],f.set(et,J));let at=O.textures;if(J.length!==at.length||J[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Ct=at.length;ut<Ct;ut++)J[ut]=s.COLOR_ATTACHMENT0+ut;J.length=at.length,ft=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,ft=!0);ft&&s.drawBuffers(J)}function re(O){return _!==O?(s.useProgram(O),_=O,!0):!1}let Ut={[ys]:s.FUNC_ADD,[ju]:s.FUNC_SUBTRACT,[Qu]:s.FUNC_REVERSE_SUBTRACT};Ut[td]=s.MIN,Ut[ed]=s.MAX;let Ft={[nd]:s.ZERO,[id]:s.ONE,[sd]:s.SRC_COLOR,[$c]:s.SRC_ALPHA,[hd]:s.SRC_ALPHA_SATURATE,[ld]:s.DST_COLOR,[od]:s.DST_ALPHA,[rd]:s.ONE_MINUS_SRC_COLOR,[Kc]:s.ONE_MINUS_SRC_ALPHA,[cd]:s.ONE_MINUS_DST_COLOR,[ad]:s.ONE_MINUS_DST_ALPHA,[ud]:s.CONSTANT_COLOR,[dd]:s.ONE_MINUS_CONSTANT_COLOR,[fd]:s.CONSTANT_ALPHA,[pd]:s.ONE_MINUS_CONSTANT_ALPHA};function fe(O,et,J,ft,at,ut,Ct,Yt,rt,It){if(O===vs){m===!0&&(Ot(s.BLEND),m=!1);return}if(m===!1&&(xt(s.BLEND),m=!0),O!==Ju){if(O!==g||It!==C){if((x!==ys||b!==ys)&&(s.blendEquation(s.FUNC_ADD),x=ys,b=ys),It)switch(O){case tr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hn:s.blendFunc(s.ONE,s.ONE);break;case Yc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:zt("WebGLState: Invalid blending: ",O);break}else switch(O){case tr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yc:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",O);break}S=null,y=null,E=null,v=null,M.set(0,0,0),P=0,g=O,C=It}return}at=at||et,ut=ut||J,Ct=Ct||ft,(et!==x||at!==b)&&(s.blendEquationSeparate(Ut[et],Ut[at]),x=et,b=at),(J!==S||ft!==y||ut!==E||Ct!==v)&&(s.blendFuncSeparate(Ft[J],Ft[ft],Ft[ut],Ft[Ct]),S=J,y=ft,E=ut,v=Ct),(Yt.equals(M)===!1||rt!==P)&&(s.blendColor(Yt.r,Yt.g,Yt.b,rt),M.copy(Yt),P=rt),g=O,C=!1}function Me(O,et){O.side===we?Ot(s.CULL_FACE):xt(s.CULL_FACE);let J=O.side===Ye;et&&(J=!J),We(J),O.blending===tr&&O.transparent===!1?fe(vs):fe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ft=O.stencilWrite;a.setTest(ft),ft&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ue(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function We(O){L!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),L=O)}function Te(O){O!==$u?(xt(s.CULL_FACE),O!==D&&(O===qc?s.cullFace(s.BACK):O===Ku?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),D=O}function ti(O){O!==N&&(z&&s.lineWidth(O),N=O)}function Ue(O,et,J){O?(xt(s.POLYGON_OFFSET_FILL),(R!==et||B!==J)&&(R=et,B=J,o.getReversed()&&(et=-et,J=-J),s.polygonOffset(et,J))):Ot(s.POLYGON_OFFSET_FILL)}function Cn(O){O?xt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function Pn(O){O===void 0&&(O=s.TEXTURE0+F-1),K!==O&&(s.activeTexture(O),K=O)}function In(O,et,J){J===void 0&&(K===null?J=s.TEXTURE0+F-1:J=K);let ft=Q[J];ft===void 0&&(ft={type:void 0,texture:void 0},Q[J]=ft),(ft.type!==O||ft.texture!==et)&&(K!==J&&(s.activeTexture(J),K=J),s.bindTexture(O,et||Pt[O]),ft.type=O,ft.texture=et)}function G(){let O=Q[K];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ln(){try{s.compressedTexImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function be(){try{s.texSubImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function _t(){try{s.texSubImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function Ne(){try{s.compressedTexSubImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function Gt(){try{s.texStorage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function I(){try{s.texStorage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function w(){try{s.texImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function X(){try{s.texImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function st(O){return d[O]!==void 0?d[O]:s.getParameter(O)}function nt(O,et){d[O]!==et&&(s.pixelStorei(O,et),d[O]=et)}function ht(O){$.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function mt(O){ot.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ot.copy(O))}function j(O,et){let J=c.get(et);J===void 0&&(J=new WeakMap,c.set(et,J));let ft=J.get(O);ft===void 0&&(ft=s.getUniformBlockIndex(et,O.name),s.uniformBlockBinding(et,ft,ft),J.set(O,ft))}function tt(O,et,J){let at=c.get(et).get(O);l[at]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,at,J),l[at]=J)}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,Q={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,S=null,y=null,b=null,E=null,v=null,M=new Lt(0,0,0),P=0,C=!1,L=null,D=null,N=null,R=null,B=null,$.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Ot,bindFramebuffer:_e,drawBuffers:Nt,useProgram:re,setBlending:fe,setMaterial:Me,setFlipSided:We,setCullFace:Te,setLineWidth:ti,setPolygonOffset:Ue,setScissorTest:Cn,activeTexture:Pn,bindTexture:In,unbindTexture:G,compressedTexImage2D:Ln,compressedTexImage3D:Se,texImage2D:w,texImage3D:X,pixelStorei:nt,getParameter:st,updateUBOMapping:j,uniformBlockBinding:tt,texStorage2D:Gt,texStorage3D:I,texSubImage2D:be,texSubImage3D:_t,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Dt,scissor:ht,viewport:mt,reset:dt}}function j_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):Ar("canvas")}function x(I,w,X){let st=1,nt=Gt(I);if((nt.width>X||nt.height>X)&&(st=X/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ht=Math.floor(st*nt.width),mt=Math.floor(st*nt.height);u===void 0&&(u=g(ht,mt));let j=w?g(ht,mt):u;return j.width=ht,j.height=mt,j.getContext("2d").drawImage(I,0,0,ht,mt),Bt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ht+"x"+mt+")."),j}else return"data"in I&&Bt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function S(I){return I.generateMipmaps}function y(I){s.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(I,w,X,st,nt,ht=!1){if(I!==null){if(s[I]!==void 0)return s[I];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let mt;st&&(mt=t.get("EXT_texture_norm16"),mt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===s.RED&&(X===s.FLOAT&&(j=s.R32F),X===s.HALF_FLOAT&&(j=s.R16F),X===s.UNSIGNED_BYTE&&(j=s.R8),X===s.UNSIGNED_SHORT&&mt&&(j=mt.R16_EXT),X===s.SHORT&&mt&&(j=mt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.R8UI),X===s.UNSIGNED_SHORT&&(j=s.R16UI),X===s.UNSIGNED_INT&&(j=s.R32UI),X===s.BYTE&&(j=s.R8I),X===s.SHORT&&(j=s.R16I),X===s.INT&&(j=s.R32I)),w===s.RG&&(X===s.FLOAT&&(j=s.RG32F),X===s.HALF_FLOAT&&(j=s.RG16F),X===s.UNSIGNED_BYTE&&(j=s.RG8),X===s.UNSIGNED_SHORT&&mt&&(j=mt.RG16_EXT),X===s.SHORT&&mt&&(j=mt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.RG8UI),X===s.UNSIGNED_SHORT&&(j=s.RG16UI),X===s.UNSIGNED_INT&&(j=s.RG32UI),X===s.BYTE&&(j=s.RG8I),X===s.SHORT&&(j=s.RG16I),X===s.INT&&(j=s.RG32I)),w===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.RGB8UI),X===s.UNSIGNED_SHORT&&(j=s.RGB16UI),X===s.UNSIGNED_INT&&(j=s.RGB32UI),X===s.BYTE&&(j=s.RGB8I),X===s.SHORT&&(j=s.RGB16I),X===s.INT&&(j=s.RGB32I)),w===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),X===s.UNSIGNED_INT&&(j=s.RGBA32UI),X===s.BYTE&&(j=s.RGBA8I),X===s.SHORT&&(j=s.RGBA16I),X===s.INT&&(j=s.RGBA32I)),w===s.RGB&&(X===s.UNSIGNED_SHORT&&mt&&(j=mt.RGB16_EXT),X===s.SHORT&&mt&&(j=mt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),w===s.RGBA){let tt=ht?Tr:jt.getTransfer(nt);X===s.FLOAT&&(j=s.RGBA32F),X===s.HALF_FLOAT&&(j=s.RGBA16F),X===s.UNSIGNED_BYTE&&(j=tt===le?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&mt&&(j=mt.RGBA16_EXT),X===s.SHORT&&mt&&(j=mt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(I,w){let X;return I?w===null||w===qn||w===Ss?X=s.DEPTH24_STENCIL8:w===Yn?X=s.DEPTH32F_STENCIL8:w===nr&&(X=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qn||w===Ss?X=s.DEPTH_COMPONENT24:w===Yn?X=s.DEPTH_COMPONENT32F:w===nr&&(X=s.DEPTH_COMPONENT16),X}function M(I,w){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ge&&I.minFilter!==ln?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),_.register(I,w,w)}function C(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function L(I){N(I.target)}function D(I){R(I.target)}function N(I){I.removeEventListener("dispose",L),C(I),F(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function R(I){I.removeEventListener("dispose",D),C(I),Y(I)}function B(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):N(w))}p.clear(),d.clear()}function F(I){let w=n.get(I);if(w.__webglInit===void 0)return;let X=I.source,st=f.get(X);if(st){let nt=st[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&z(I),Object.keys(st).length===0&&f.delete(X)}n.remove(I)}function z(I){let w=n.get(I);s.deleteTexture(w.__webglTexture);let X=I.source,st=f.get(X);delete st[w.__cacheKey],o.memory.textures--}function Y(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&N(X),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let ht=0;ht<w.__webglFramebuffer[nt].length;ht++)s.deleteFramebuffer(w.__webglFramebuffer[nt][ht]);else s.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)s.deleteFramebuffer(w.__webglFramebuffer[nt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let st=I.textures;for(let nt=0,ht=st.length;nt<ht;nt++){let mt=n.get(st[nt]);mt.__webglTexture&&(s.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(st[nt])}n.remove(I)}let V=0;function K(){V=0}function Q(){return V}function it(I){V=I}function Et(){let I=V;return I>=i.maxTextures&&Bt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,I}function $(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ot(I,w){let X=n.get(I);if(I.isVideoTexture&&Ne(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let st=I.image;if(st===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(X,I,w);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+w)}function St(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Me(X,I,w);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+w)}function Pt(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Me(X,I,w);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+w)}function xt(I,w){let X=n.get(I);if(I.version>0&&X.__version!==I.version){We(X,I,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+w)}let Ot={[ii]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[la]:s.MIRRORED_REPEAT},_e={[Ge]:s.NEAREST,[xd]:s.NEAREST_MIPMAP_NEAREST,[Yr]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[Fa]:s.LINEAR_MIPMAP_NEAREST,[Ci]:s.LINEAR_MIPMAP_LINEAR},Nt={[Md]:s.NEVER,[ph]:s.ALWAYS,[Sd]:s.LESS,[dh]:s.LEQUAL,[bd]:s.EQUAL,[fh]:s.GEQUAL,[Ed]:s.GREATER,[wd]:s.NOTEQUAL};function re(I,w){if(w.type===Yn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ln||w.magFilter===Fa||w.magFilter===Yr||w.magFilter===Ci||w.minFilter===ln||w.minFilter===Fa||w.minFilter===Yr||w.minFilter===Ci)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Ot[w.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Ot[w.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Ot[w.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,_e[w.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,_e[w.minFilter]),w.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ge||w.minFilter!==Yr&&w.minFilter!==Ci||w.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ut(I,w){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",L),P(w));let st=w.source,nt=f.get(st);nt===void 0&&(nt={},f.set(st,nt));let ht=$(w);if(ht!==I.__cacheKey){nt[ht]===void 0&&(nt[ht]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),nt[ht].usedTimes++;let mt=nt[I.__cacheKey];mt!==void 0&&(nt[I.__cacheKey].usedTimes--,mt.usedTimes===0&&z(w)),I.__cacheKey=ht,I.__webglTexture=nt[ht].texture}return X}function Ft(I,w,X){return Math.floor(Math.floor(I/X)/w)}function fe(I,w,X,st){let ht=I.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,X,st,w.data);else{ht.sort((O,et)=>O.start-et.start);let mt=0;for(let O=1;O<ht.length;O++){let et=ht[mt],J=ht[O],ft=et.start+et.count,at=Ft(J.start,w.width,4),ut=Ft(et.start,w.width,4);J.start<=ft+1&&at===ut&&Ft(J.start+J.count-1,w.width,4)===at?et.count=Math.max(et.count,J.start+J.count-et.start):(++mt,ht[mt]=J)}ht.length=mt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let O=0,et=ht.length;O<et;O++){let J=ht[O],ft=Math.floor(J.start/4),at=Math.ceil(J.count/4),ut=ft%w.width,Ct=Math.floor(ft/w.width),Yt=at,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(s.TEXTURE_2D,0,ut,Ct,Yt,rt,X,st,w.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function Me(I,w,X){let st=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=s.TEXTURE_3D);let nt=Ut(I,w),ht=w.source;e.bindTexture(st,I.__webglTexture,s.TEXTURE0+X);let mt=n.get(ht);if(ht.version!==mt.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let rt=jt.getPrimaries(jt.workingColorSpace),It=w.colorSpace===Ii?null:jt.getPrimaries(w.colorSpace),Xt=w.colorSpace===Ii||rt===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let tt=x(w.image,!1,i.maxTextureSize);tt=Dt(w,tt);let dt=r.convert(w.format,w.colorSpace),O=r.convert(w.type),et=E(w.internalFormat,dt,O,w.normalized,w.colorSpace,w.isVideoTexture);re(st,w);let J,ft=w.mipmaps,at=w.isVideoTexture!==!0,ut=mt.__version===void 0||nt===!0,Ct=ht.dataReady,Yt=M(w,tt);if(w.isDepthTexture)et=v(w.format===Pi,w.type),ut&&(at?e.texStorage2D(s.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,dt,O,null));else if(w.isDataTexture)if(ft.length>0){at&&ut&&e.texStorage2D(s.TEXTURE_2D,Yt,et,ft[0].width,ft[0].height);for(let rt=0,It=ft.length;rt<It;rt++)J=ft[rt],at?Ct&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,J.width,J.height,dt,O,J.data):e.texImage2D(s.TEXTURE_2D,rt,et,J.width,J.height,0,dt,O,J.data);w.generateMipmaps=!1}else at?(ut&&e.texStorage2D(s.TEXTURE_2D,Yt,et,tt.width,tt.height),Ct&&fe(w,tt,dt,O)):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,dt,O,tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){at&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,et,ft[0].width,ft[0].height,tt.depth);for(let rt=0,It=ft.length;rt<It;rt++)if(J=ft[rt],w.format!==$n)if(dt!==null)if(at){if(Ct)if(w.layerUpdates.size>0){let Xt=bh(J.width,J.height,w.format,w.type);for(let vt of w.layerUpdates){let he=J.data.subarray(vt*Xt/J.data.BYTES_PER_ELEMENT,(vt+1)*Xt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,vt,J.width,J.height,1,dt,he)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,tt.depth,dt,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,et,J.width,J.height,tt.depth,0,J.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,tt.depth,dt,O,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,et,J.width,J.height,tt.depth,0,dt,O,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{at&&ut&&e.texStorage2D(s.TEXTURE_2D,Yt,et,ft[0].width,ft[0].height);for(let rt=0,It=ft.length;rt<It;rt++)J=ft[rt],w.format!==$n?dt!==null?at?Ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,J.width,J.height,dt,J.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,et,J.width,J.height,0,J.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Ct&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,J.width,J.height,dt,O,J.data):e.texImage2D(s.TEXTURE_2D,rt,et,J.width,J.height,0,dt,O,J.data)}else if(w.isDataArrayTexture)if(at){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,et,tt.width,tt.height,tt.depth),Ct)if(w.layerUpdates.size>0){let rt=bh(tt.width,tt.height,w.format,w.type);for(let It of w.layerUpdates){let Xt=tt.data.subarray(It*rt/tt.data.BYTES_PER_ELEMENT,(It+1)*rt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,It,tt.width,tt.height,1,dt,O,Xt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,O,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,dt,O,tt.data);else if(w.isData3DTexture)at?(ut&&e.texStorage3D(s.TEXTURE_3D,Yt,et,tt.width,tt.height,tt.depth),Ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,O,tt.data)):e.texImage3D(s.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,dt,O,tt.data);else if(w.isFramebufferTexture){if(ut)if(at)e.texStorage2D(s.TEXTURE_2D,Yt,et,tt.width,tt.height);else{let rt=tt.width,It=tt.height;for(let Xt=0;Xt<Yt;Xt++)e.texImage2D(s.TEXTURE_2D,Xt,et,rt,It,0,dt,O,null),rt>>=1,It>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let rt=s.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),tt.parentNode!==rt){rt.appendChild(tt),d.add(w),rt.onpaint=It=>{let Xt=It.changedElements;for(let vt of d)Xt.includes(vt.image)&&(vt.needsUpdate=!0)},rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let Xt=s.RGBA,vt=s.RGBA,he=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Xt,vt,he,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(at&&ut){let rt=Gt(ft[0]);e.texStorage2D(s.TEXTURE_2D,Yt,et,rt.width,rt.height)}for(let rt=0,It=ft.length;rt<It;rt++)J=ft[rt],at?Ct&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,dt,O,J):e.texImage2D(s.TEXTURE_2D,rt,et,dt,O,J);w.generateMipmaps=!1}else if(at){if(ut){let rt=Gt(tt);e.texStorage2D(s.TEXTURE_2D,Yt,et,rt.width,rt.height)}Ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,O,tt)}else e.texImage2D(s.TEXTURE_2D,0,et,dt,O,tt);S(w)&&w.mipmapsAutoUpdate===!0&&y(st),mt.__version=ht.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function We(I,w,X){if(w.image.length!==6)return;let st=Ut(I,w),nt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+X);let ht=n.get(nt);if(nt.version!==ht.__version||st===!0){e.activeTexture(s.TEXTURE0+X);let mt=jt.getPrimaries(jt.workingColorSpace),j=w.colorSpace===Ii?null:jt.getPrimaries(w.colorSpace),tt=w.colorSpace===Ii||mt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let dt=w.isCompressedTexture||w.image[0].isCompressedTexture,O=w.image[0]&&w.image[0].isDataTexture,et=[];for(let vt=0;vt<6;vt++)!dt&&!O?et[vt]=x(w.image[vt],!0,i.maxCubemapSize):et[vt]=O?w.image[vt].image:w.image[vt],et[vt]=Dt(w,et[vt]);let J=et[0],ft=r.convert(w.format,w.colorSpace),at=r.convert(w.type),ut=E(w.internalFormat,ft,at,w.normalized,w.colorSpace),Ct=w.isVideoTexture!==!0,Yt=ht.__version===void 0||st===!0,rt=nt.dataReady,It=M(w,J);re(s.TEXTURE_CUBE_MAP,w);let Xt;if(w.isDepthTexture){if(ut=v(w.format===Pi,w.type),Yt)if(Ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,J.width,J.height,0,ft,at,null)}else if(dt){Ct&&Yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,It,ut,J.width,J.height);for(let vt=0;vt<6;vt++){Xt=et[vt].mipmaps;for(let he=0;he<Xt.length;he++){let ze=Xt[he];w.format!==$n?ft!==null?Ct?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,0,0,ze.width,ze.height,ft,ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,ut,ze.width,ze.height,0,ze.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,0,0,ze.width,ze.height,ft,at,ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,ut,ze.width,ze.height,0,ft,at,ze.data)}}}else{if(Xt=w.mipmaps,Ct&&Yt){Xt.length>0&&It++;let vt=Gt(et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,It,ut,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(O){Ct?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et[vt].width,et[vt].height,ft,at,et[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,et[vt].width,et[vt].height,0,ft,at,et[vt].data);for(let he=0;he<Xt.length;he++){let Hi=Xt[he].image[vt].image;Ct?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,0,0,Hi.width,Hi.height,ft,at,Hi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,ut,Hi.width,Hi.height,0,ft,at,Hi.data)}}else{Ct?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ft,at,et[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,ft,at,et[vt]);for(let he=0;he<Xt.length;he++){let ze=Xt[he];Ct?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,0,0,ft,at,ze.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,ut,ft,at,ze.image[vt])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ht.__version=nt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Te(I,w,X,st,nt,ht){let mt=r.convert(X.format,X.colorSpace),j=r.convert(X.type),tt=E(X.internalFormat,mt,j,X.normalized,X.colorSpace),dt=n.get(w),O=n.get(X);if(O.__renderTarget=w,!dt.__hasExternalTextures){let et=Math.max(1,w.width>>ht),J=Math.max(1,w.height>>ht);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,ht,tt,et,J,w.depth,0,mt,j,null):e.texImage2D(nt,ht,tt,et,J,0,mt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),_t(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,nt,O.__webglTexture,0,be(w)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,nt,O.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ti(I,w,X){if(s.bindRenderbuffer(s.RENDERBUFFER,I),w.depthBuffer){let st=w.depthTexture,nt=st&&st.isDepthTexture?st.type:null,ht=v(w.stencilBuffer,nt),mt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_t(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(w),ht,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(w),ht,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ht,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,I)}else{let st=w.textures;for(let nt=0;nt<st.length;nt++){let ht=st[nt],mt=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),tt=E(ht.internalFormat,mt,j,ht.normalized,ht.colorSpace);_t(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(w),tt,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(w),tt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,tt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(I,w,X){let st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(w.depthTexture);nt.__renderTarget=w;let ht=st?w.depthTexture.image[0]:w.depthTexture.image;(!nt.__webglTexture||ht.width!==w.width||ht.height!==w.height)&&(ht.width=w.width,ht.height=w.height,w.depthTexture.needsUpdate=!0),st?xt(w.depthTexture,0):ot(w.depthTexture,0);let mt=nt.__webglTexture,j=be(w),tt=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,dt=w.depthTexture.format===Pi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===wi)_t(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,tt,mt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,dt,tt,mt,0);else if(w.depthTexture.format===Pi)_t(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,tt,mt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,dt,tt,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Cn(I){let w=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=st}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let st=0;st<6;st++)Ue(w.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?Ue(w.__webglFramebuffer[0],I,0):Ue(w.__webglFramebuffer,I,0);else if(X){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=s.createRenderbuffer(),ti(w.__webglDepthbuffer[st],I,!1);else{let nt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,ht)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ti(w.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pn(I,w,X){let st=n.get(I);w!==void 0&&Te(st.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Cn(I)}function In(I){let w=I.texture,X=n.get(I),st=n.get(w);I.addEventListener("dispose",D),P(I);let nt=I.textures,ht=I.isWebGLCubeRenderTarget===!0,mt=nt.length>1;if(mt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=w.version,o.memory.textures++),ht){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let tt=0;tt<w.mipmaps.length;tt++)X.__webglFramebuffer[j][tt]=s.createFramebuffer()}else X.__webglFramebuffer[j]=s.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)X.__webglFramebuffer[j]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(mt)for(let j=0,tt=nt.length;j<tt;j++){let dt=n.get(nt[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&_t(I)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let tt=nt[j];X.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let dt=r.convert(tt.format,tt.colorSpace),O=r.convert(tt.type),et=E(tt.internalFormat,dt,O,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),J=be(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,et,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,X.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ti(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),re(s.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)Te(X.__webglFramebuffer[j][tt],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else Te(X.__webglFramebuffer[j],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(w)?y(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let j=0,tt=nt.length;j<tt;j++){let dt=nt[j],O=n.get(dt),et=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,O.__webglTexture),re(et,dt),Te(X.__webglFramebuffer,I,dt,s.COLOR_ATTACHMENT0+j,et,0),S(dt)&&y(et)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),re(j,w),w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)Te(X.__webglFramebuffer[tt],I,w,s.COLOR_ATTACHMENT0,j,tt);else Te(X.__webglFramebuffer,I,w,s.COLOR_ATTACHMENT0,j,0);S(w)?y(j):w.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Cn(I)}function G(I){let w=I.textures;for(let X=0,st=w.length;X<st;X++){let nt=w[X];if(S(nt)&&nt.mipmapsAutoUpdate===!0){let ht=b(I),mt=n.get(nt).__webglTexture;e.bindTexture(ht,mt),y(ht),e.unbindTexture()}}}let Ln=[];function Se(I){if(I.samples>0){if(_t(I)===!1){let w=I.textures,X=I.width,st=I.height,nt=s.COLOR_BUFFER_BIT,ht=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=n.get(I),j=w.length>1;if(j)for(let dt=0;dt<w.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let dt=0;dt<w.length;dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let O=n.get(w[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,X,st,0,0,X,st,nt,s.NEAREST),l===!0&&(Ln.length=0,Ln.push(s.COLOR_ATTACHMENT0+dt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ln.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ln))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<w.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let O=n.get(w[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,O,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function be(I){return Math.min(i.maxSamples,I.samples)}function _t(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ne(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Dt(I,w){let X=I.colorSpace,st=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==wr&&X!==Ii&&(jt.getTransfer(X)===le?(st!==$n||nt!==fn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",X)),w}function Gt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=K,this.getTextureUnits=Q,this.setTextureUnits=it,this.setTexture2D=ot,this.setTexture2DArray=St,this.setTexture3D=Pt,this.setTextureCube=xt,this.rebindTextures=Pn,this.setupRenderTarget=In,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Cn,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=_t,this.dispose=B}function Q_(s,t){function e(n,i=Ii){let r,o=jt.getTransfer(i);if(n===fn)return s.UNSIGNED_BYTE;if(n===Ua)return s.UNSIGNED_SHORT_4_4_4_4;if(n===za)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return s.BYTE;if(n===oh)return s.SHORT;if(n===nr)return s.UNSIGNED_SHORT;if(n===Oa)return s.INT;if(n===qn)return s.UNSIGNED_INT;if(n===Yn)return s.FLOAT;if(n===Zn)return s.HALF_FLOAT;if(n===ch)return s.ALPHA;if(n===hh)return s.RGB;if(n===$n)return s.RGBA;if(n===wi)return s.DEPTH_COMPONENT;if(n===Pi)return s.DEPTH_STENCIL;if(n===uh)return s.RED;if(n===ka)return s.RED_INTEGER;if(n===es)return s.RG;if(n===Ha)return s.RG_INTEGER;if(n===Ga)return s.RGBA_INTEGER;if(n===Zr||n===$r||n===Kr||n===Jr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Za||n===$a||n===Ka||n===Ja||n===jr||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===Za)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ka)return r.COMPRESSED_R11_EAC;if(n===Ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===pl||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===xl||n===Qr||n===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ev=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new oi({vertexShader:tv,fragmentShader:ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new lt(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends si{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Lh,g={},x=e.getContextAttributes(),S=null,y=null,b=[],E=[],v=new qt,M=null,P=null,C=new tn;C.viewport=new Ee;let L=new tn;L.viewport=new Ee;let D=[C,L],N=new La,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ot=b[$];return ot===void 0&&(ot=new Ys,b[$]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function($){let ot=b[$];return ot===void 0&&(ot=new Ys,b[$]=ot),ot.getGripSpace()},this.getHand=function($){let ot=b[$];return ot===void 0&&(ot=new Ys,b[$]=ot),ot.getHandSpace()};function F($){let ot=E.indexOf($.inputSource);if(ot===-1)return;let St=b[ot];St!==void 0&&(St.update($.inputSource,$.frame,c||o),St.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Y);for(let $=0;$<b.length;$++){let ot=E[$];ot!==null&&(E[$]=null,b[$].disconnect(ot))}R=null,B=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(S),f=null,u=null,d=null,i=null,y=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Pt=null,xt=null;x.depth&&(xt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=x.stencil?Pi:wi,Pt=x.stencil?Ss:qn);let Ot={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ot),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Sn(u.textureWidth,u.textureHeight,{format:$n,type:fn,depthTexture:new Ai(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sn(f.framebufferWidth,f.framebufferHeight,{format:$n,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Et.setContext(i),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y($){for(let ot=0;ot<$.removed.length;ot++){let St=$.removed[ot],Pt=E.indexOf(St);Pt>=0&&(E[Pt]=null,b[Pt].disconnect(St))}for(let ot=0;ot<$.added.length;ot++){let St=$.added[ot],Pt=E.indexOf(St);if(Pt===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=E.length){E.push(St),Pt=Ot;break}else if(E[Ot]===null){E[Ot]=St,Pt=Ot;break}if(Pt===-1)break}let xt=b[Pt];xt&&xt.connect(St)}}function V($,ot){ot===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ot.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ot=$.near,St=$.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(St=m.depthFar)),N.near=L.near=C.near=ot,N.far=L.far=C.far=St,(R!==N.near||B!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),R=N.near,B=N.far),N.layers.mask=$.layers.mask|6,C.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Pt=$.parent,xt=N.cameras;V(N,Pt);for(let Ot=0;Ot<xt.length;Ot++)V(xt[Ot],Pt);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),K($,N,Pt)};function K($,ot,St){St===null?$.matrix.copy(ot.matrixWorld):($.matrix.copy(St.matrixWorld),$.matrix.invert(),$.matrix.multiply(ot.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Xs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return g[$]};let Q=null;function it($,ot){if(h=ot.getViewerPose(c||o),p=ot,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Pt=!1;St.length!==N.cameras.length&&(N.cameras.length=0,Pt=!0);for(let Nt=0;Nt<St.length;Nt++){let re=St[Nt],Ut=null;if(f!==null)Ut=f.getViewport(re);else{let fe=d.getViewSubImage(u,re);Ut=fe.viewport,Nt===0&&(t.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),t.setRenderTarget(y))}let Ft=D[Nt];Ft===void 0&&(Ft=new tn,Ft.layers.enable(Nt),Ft.viewport=new Ee,D[Nt]=Ft),Ft.matrix.fromArray(re.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(re.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Nt===0&&(N.matrix.copy(Ft.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Pt===!0&&N.cameras.push(Ft)}let xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Nt=d.getDepthInformation(St[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,i.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<St.length;Nt++){let re=St[Nt].camera;if(re){let Ut=g[re];Ut||(Ut=new Ur,g[re]=Ut);let Ft=d.getCameraImage(re);Ut.sourceTexture=Ft}}}}for(let St=0;St<b.length;St++){let Pt=E[St],xt=b[St];Pt!==null&&xt!==void 0&&xt.update(Pt,ot,c||o)}Q&&Q($,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),p=null}let Et=new rf;Et.setAnimationLoop(it),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}},nv=new me,mf=new kt;mf.set(-1,0,0,0,1,0,0,0,1);function iv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,yh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,x,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ye&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ye&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),S=x.envMap,y=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function sv(s,t,e,n){let i={},r={};function o(x,S){let y=S.program;n.uniformBlockBinding(x,y,i[x.id])}function a(x,S){let y=i[x.id];y===void 0&&(p(x),y=l(x),i[x.id]=y,x.addEventListener("dispose",m));let b=S.program;n.updateUBOMapping(x,b);let E=t.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let S=s.createBuffer(),y=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(x){let S=i[x.id],y=x.uniforms,b=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,v=y.length;E<v;E++){let M=y[E];if(Array.isArray(M))for(let P=0,C=M.length;P<C;P++)h(M[P],E,P,b);else h(M,E,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,S,y,b){if(u(x,S,y,b)===!0){let E=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let P=0;P<v.length;P++){let C=v[P],L=_(C,!0);d(C,x.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,x.__data)}}function d(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function u(x,S,y,b){let E=x.value,v=S+"_"+y;if(Array.isArray(E)){b[v]===void 0&&(b[v]=[]);let M=b[v],P=!1;for(let C=0;C<E.length;C++)f(E[C],M,C)===!0&&(P=!0);return P}return f(E,b,v)}function f(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let b=S[y];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function p(x){let S=x.uniforms,y=0,b=16;for(let v=0,M=S.length;v<M;v++){let P=Array.isArray(S[v])?S[v]:[S[v]];for(let C=0,L=P.length;C<L;C++){let D=P[C],N=Array.isArray(D.value)?D.value:[D.value],R=Array.isArray(S[v])||Array.isArray(D.value),B=y;for(let z=0,Y=N.length;z<Y;z++){let V=N[z],K=_(V,R),Q=y%b,it=Q%K.boundary,Et=Q+it;y+=it,Et!==0&&b-Et<K.storage&&(y+=b-Et),z===0&&(B=y),y+=K.storage}let F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((y-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let E=y%b;return E>0&&(y+=b-E),x.__size=y,x.__cache={},this}function _(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let S=x.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function g(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:o,update:a,dispose:g}}var rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function ov(){return li===null&&(li=new fa(rv,16,16,es,Zn),li.name="DFG_LUT",li.minFilter=ln,li.magFilter=ln,li.wrapS=Dn,li.wrapT=Dn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var bl=class{constructor(t={}){let{canvas:e=Ad(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([Ga,Ha,ka]),g=new Set([fn,qn,nr,Ss,Ua,za]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,E=null,v=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,D=null,N=null,R=null,B=null;this._outputColorSpace=Ce;let F=0,z=0,Y=null,V=-1,K=null,Q=new Ee,it=new Ee,Et=null,$=new Lt(0),ot=0,St=e.width,Pt=e.height,xt=1,Ot=null,_e=null,Nt=new Ee(0,0,St,Pt),re=new Ee(0,0,St,Pt),Ut=!1,Ft=new Ki,fe=new pa,Me=!1,We=!1,Te=new me,ti=new H,Ue=new Ee,Cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function In(){return Y===null?xt:1}let G=n;function Ln(T,U){return e.getContext(T,U)}let Se,be,_t,Ne,Dt,Gt,I,w,X,st,nt,ht,mt,j,tt,dt,O,et,J,ft,at,ut,Ct;try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),G===null){let U="webgl2";if(G=Ln(U,T),G===null)throw Ln(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(T){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),zt("WebGLRenderer: "+T.message),T}function Yt(){Se=new xx(G),Se.init(),at=new Q_(G,Se),be=new ox(G,Se,t,at),_t=new J_(G,Se),be.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),N=G.createFramebuffer(),R=G.createFramebuffer(),B=G.createFramebuffer(),Ne=new yx(G),Dt=new O_,Gt=new j_(G,Se,_t,Dt,be,at,Ne),I=new gx(C),w=new Sm(G),ut=new sx(G,w),X=new _x(G,w,Ne,ut),st=new Sx(G,X,w,ut,Ne),et=new Mx(G,be,Gt),tt=new ax(Dt),nt=new F_(C,I,Se,be,ut,tt),ht=new iv(C,Dt),mt=new z_,j=new X_(Se),O=new ix(C,I,_t,st,p,l),dt=new K_(C,st,be),Ct=new sv(G,Ne,be,_t),J=new rx(G,Se,Ne),ft=new vx(G,Se,Ne),Ne.programs=nt.programs,C.capabilities=be,C.extensions=Se,C.properties=Dt,C.renderLists=mt,C.shadowMap=dt,C.state=_t,C.info=Ne}_!==fn&&(P=new Ex(_,e.width,e.height,a,i,r));let rt=new Nh(C,G);this.xr=rt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=Se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T!==void 0&&(xt=T,this.setSize(St,Pt,!1))},this.getSize=function(T){return T.set(St,Pt)},this.setSize=function(T,U,Z=!0){if(rt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Pt=U,e.width=Math.floor(T*xt),e.height=Math.floor(U*xt),Z===!0&&(e.style.width=T+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(St*xt,Pt*xt).floor()},this.setDrawingBufferSize=function(T,U,Z){St=T,Pt=U,xt=Z,e.width=Math.floor(T*Z),e.height=Math.floor(U*Z),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(_===fn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(Nt)},this.setViewport=function(T,U,Z,W){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,U,Z,W),_t.viewport(Q.copy(Nt).multiplyScalar(In()).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,U,Z,W){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,U,Z,W),_t.scissor(it.copy(re).multiplyScalar(In()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(T){_t.setScissorTest(Ut=T)},this.setOpaqueSort=function(T){Ot=T},this.setTransparentSort=function(T){_e=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,Z=!0){let W=0;if(T){let q=!1;if(Y!==null){let gt=Y.texture.format;q=m.has(gt)}if(q){let gt=Y.texture.type,wt=g.has(gt),pt=O.getClearColor(),Mt=O.getClearAlpha(),Rt=pt.r,Wt=pt.g,Kt=pt.b;wt?(x[0]=Rt,x[1]=Wt,x[2]=Kt,x[3]=Mt,G.clearBufferuiv(G.COLOR,0,x)):(S[0]=Rt,S[1]=Wt,S[2]=Kt,S[3]=Mt,G.clearBufferiv(G.COLOR,0,S))}else W|=G.COLOR_BUFFER_BIT}U&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),O.dispose(),mt.dispose(),j.dispose(),Gt.dispose(),Dt.dispose(),I.dispose(),st.dispose(),X.dispose(),ut.dispose(),Ct.dispose(),nt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",du),rt.removeEventListener("sessionend",fu),cs.stop()};function It(T){T.preventDefault(),gh("WebGLRenderer: Context Lost."),L=!0}function Xt(){gh("WebGLRenderer: Context Restored."),L=!1;let T=Ne.autoReset,U=dt.enabled,Z=dt.autoUpdate,W=dt.needsUpdate,q=dt.type;Yt(),Ne.autoReset=T,dt.enabled=U,dt.autoUpdate=Z,dt.needsUpdate=W,dt.type=q}function vt(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function he(T){let U=T.target;U.removeEventListener("dispose",he),ze(U)}function ze(T){Hi(T),Dt.remove(T)}function Hi(T){let U=Dt.get(T).programs;U!==void 0&&(U.forEach(function(Z){nt.releaseProgram(Z)}),T.isShaderMaterial&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,Z,W,q,gt){U===null&&(U=Cn);let wt=q.isMesh&&q.matrixWorld.determinantAffine()<0,pt=bp(T,U,Z,W,q);_t.setMaterial(W,wt);let Mt=Z.index,Rt=1;if(W.wireframe===!0){if(Mt=X.getWireframeAttribute(Z),Mt===void 0)return;Rt=2}let Wt=Z.drawRange,Kt=Z.attributes.position,Tt=Wt.start*Rt,Jt=(Wt.start+Wt.count)*Rt;gt!==null&&(Tt=Math.max(Tt,gt.start*Rt),Jt=Math.min(Jt,(gt.start+gt.count)*Rt)),Mt!==null?(Tt=Math.max(Tt,0),Jt=Math.min(Jt,Mt.count)):Kt!=null&&(Tt=Math.max(Tt,0),Jt=Math.min(Jt,Kt.count));let Pe=Jt-Tt;if(Pe<0||Pe===1/0)return;ut.setup(q,W,pt,Z,Mt);let ge,pe=J;if(Mt!==null&&(ge=w.get(Mt),pe=ft,pe.setIndex(ge)),q.isMesh)W.wireframe===!0?(_t.setLineWidth(W.wireframeLinewidth*In()),pe.setMode(G.LINES)):pe.setMode(G.TRIANGLES);else if(q.isLine){let Ke=W.linewidth;Ke===void 0&&(Ke=1),_t.setLineWidth(Ke*In()),q.isLineSegments?pe.setMode(G.LINES):q.isLineLoop?pe.setMode(G.LINE_LOOP):pe.setMode(G.LINE_STRIP)}else q.isPoints?pe.setMode(G.POINTS):q.isSprite&&pe.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ke=q._multiDrawStarts,At=q._multiDrawCounts,an=q._multiDrawCount,oe=Mt?w.get(Mt).bytesPerElement:1,hs=Dt.get(W).currentProgram.getUniforms();for(let Je=0;Je<an;Je++)hs.setValue(G,"_gl_DrawID",Je),pe.render(Ke[Je]/oe,At[Je])}else if(q.isInstancedMesh)pe.renderInstances(Tt,Pe,q.count);else if(Z.isInstancedBufferGeometry){let Ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,At=Math.min(Z.instanceCount,Ke);pe.renderInstances(Tt,Pe,At)}else pe.render(Tt,Pe)};function uu(T,U,Z,W){D!==null&&T.isNodeMaterial&&D.setObject(W,T),Me===!0&&tt.setState(T,Z,!1),T.transparent===!0&&T.side===we&&T.forceSinglePass===!1?(T.side=Ye,T.needsUpdate=!0,mr(T,U,W),T.side=ts,T.needsUpdate=!0,mr(T,U,W),T.side=we):mr(T,U,W)}this.compile=function(T,U,Z=null){Z===null&&(Z=T),D!==null&&D.renderStart(T,U,Z),E=j.get(Z),E.init(U),M.push(E),Z.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),We=this.localClippingEnabled,Me=tt.init(this.clippingPlanes,We),Me===!0&&tt.setGlobalState(this.clippingPlanes,U),D!==null&&dt.render(E.state.shadowsArray,Z,U);let W=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let gt=q.material;if(gt)if(Array.isArray(gt))for(let wt=0;wt<gt.length;wt++){let pt=gt[wt];uu(pt,Z,U,q),W.add(pt)}else uu(gt,Z,U,q),W.add(gt)}),E=M.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(T,U,Z=null){let W=this.compile(T,U,Z);return new Promise(q=>{function gt(){if(W.forEach(function(wt){let Mt=Dt.get(wt).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(wt)}),W.size===0){q(T);return}setTimeout(gt,10)}Se.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let pc=null;function Mp(T){pc&&pc(T)}function du(){cs.stop()}function fu(){cs.start()}let cs=new rf;cs.setAnimationLoop(Mp),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(T){pc=T,rt.setAnimationLoop(T),T===null?cs.stop():cs.start()},rt.addEventListener("sessionstart",du),rt.addEventListener("sessionend",fu),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(T,U);let Z=rt.enabled===!0&&rt.isPresenting===!0,W=P!==null&&(Y===null||Z)&&P.begin(C,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,U,Y),E=j.get(T,M.length),E.init(U),E.state.textureUnits=Gt.getTextureUnits(),M.push(E),Te.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?fe.setFromArrayCamera(U):Ft.setFromProjectionMatrix(Te,Bn,U.reversedDepth),We=this.localClippingEnabled,Me=tt.init(this.clippingPlanes,We),b=mt.get(T,v.length),b.init(),v.push(b),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let wt=C.xr.getDepthSensingMesh();wt!==null&&mc(wt,U,-1/0,C.sortObjects)}mc(T,U,0,C.sortObjects),b.finish(),D!==null&&D.updateLights(E.state.lightsArray),C.sortObjects===!0&&b.sort(Ot,_e),Pn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Pn&&O.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),Me===!0&&tt.beginShadows();let q=E.state.shadowsArray;if(dt.render(q,T,U),Me===!0&&tt.endShadows(),(W&&P.hasRenderPass())===!1){let wt=b.opaque,pt=b.transmissive;if(E.setupLights(),U.isArrayCamera){let Mt=U.cameras;if(pt.length>0)for(let Rt=0,Wt=Mt.length;Rt<Wt;Rt++){let Kt=Mt[Rt];mu(wt,pt,T,Kt)}Pn&&O.render(T);for(let Rt=0,Wt=Mt.length;Rt<Wt;Rt++){let Kt=Mt[Rt];pu(b,T,Kt,Kt.viewport)}}else pt.length>0&&mu(wt,pt,T,U),Pn&&O.render(T),pu(b,T,U)}Y!==null&&z===0&&(Gt.updateMultisampleRenderTarget(Y),Gt.updateRenderTargetMipmap(Y)),W&&P.end(C),T.isScene===!0&&T.onAfterRender(C,T,U),ut.resetDefaultState(),V=-1,K=null,M.pop(),M.length>0?(E=M[M.length-1],Gt.setTextureUnits(E.state.textureUnits),Me===!0&&tt.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,D!==null&&D.renderEnd()};function mc(T,U,Z,W){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let wt=U.isArrayCamera?fe:Ft;if(!T.frustumCulled||T.intersectsFrustum(wt)){W&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);let pt=st.update(T),Mt=T.material;Mt.visible&&b.push(T,pt,Mt,Z,Ue.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let wt=U.isArrayCamera?fe:Ft;if(!T.frustumCulled||T.intersectsFrustum(wt)){let pt=st.update(T),Mt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ue.copy(pt.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(Mt)){let Rt=pt.groups;for(let Wt=0,Kt=Rt.length;Wt<Kt;Wt++){let Tt=Rt[Wt],Jt=Mt[Tt.materialIndex];Jt&&Jt.visible&&b.push(T,pt,Jt,Z,Ue.z,Tt,U)}}else Mt.visible&&b.push(T,pt,Mt,Z,Ue.z,null,U)}}}let gt=T.children;for(let wt=0,pt=gt.length;wt<pt;wt++)mc(gt[wt],U,Z,W)}function pu(T,U,Z,W){let{opaque:q,transmissive:gt,transparent:wt}=T;E.setupLightsView(Z),Me===!0&&tt.setGlobalState(C.clippingPlanes,Z),W&&_t.viewport(Q.copy(W)),q.length>0&&Ro(q,U,Z),gt.length>0&&Ro(gt,U,Z),wt.length>0&&Ro(wt,U,Z),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function mu(T,U,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Tt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Sn(1,1,{generateMipmaps:!0,type:Tt?Zn:fn,minFilter:Ci,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let gt=E.state.transmissionRenderTarget[W.id],wt=W.viewport||Q;gt.setSize(wt.z*C.transmissionResolutionScale,wt.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),Rt=C.getActiveMipmapLevel();C.setRenderTarget(gt),C.getClearColor($),ot=C.getClearAlpha(),ot<1&&C.setClearColor(16777215,.5),C.clear(),Pn&&O.render(Z);let Wt=C.toneMapping;C.toneMapping=ai;let Kt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Me===!0&&tt.setGlobalState(C.clippingPlanes,W),Ro(T,Z,W),Gt.updateMultisampleRenderTarget(gt),Gt.updateRenderTargetMipmap(gt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Jt=0,Pe=U.length;Jt<Pe;Jt++){let ge=U[Jt],{object:pe,geometry:Ke,material:At,group:an}=ge;if(At.side===we&&pe.layers.test(W.layers)){let oe=At.side;At.side=Ye,At.needsUpdate=!0,gu(pe,Z,W,Ke,At,an),At.side=oe,At.needsUpdate=!0,Tt=!0}}Tt===!0&&(Gt.updateMultisampleRenderTarget(gt),Gt.updateRenderTargetMipmap(gt))}C.setRenderTarget(pt,Mt,Rt),C.setClearColor($,ot),Kt!==void 0&&(W.viewport=Kt),C.toneMapping=Wt}function Ro(T,U,Z){let W=U.isScene===!0?U.overrideMaterial:null;for(let q=0,gt=T.length;q<gt;q++){let wt=T[q],{object:pt,geometry:Mt,group:Rt}=wt,Wt=wt.material;Wt.allowOverride===!0&&W!==null&&(Wt=W),pt.layers.test(Z.layers)&&gu(pt,U,Z,Mt,Wt,Rt)}}function gu(T,U,Z,W,q,gt){D!==null&&q.isNodeMaterial&&D.setObject(T,q),T.onBeforeRender(C,U,Z,W,q,gt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(C,U,Z,W,T,gt),q.transparent===!0&&q.side===we&&q.forceSinglePass===!1?(q.side=Ye,q.needsUpdate=!0,C.renderBufferDirect(Z,U,W,q,T,gt),q.side=ts,q.needsUpdate=!0,C.renderBufferDirect(Z,U,W,q,T,gt),q.side=we):C.renderBufferDirect(Z,U,W,q,T,gt),T.onAfterRender(C,U,Z,W,q,gt)}function xu(T){let U=0;for(let Z of T)Z.texture!==null&&U++;return U}function mr(T,U,Z){U.isScene!==!0&&(U=Cn);let W=Dt.get(T),q=E.state.lights,gt=E.state.shadowsArray,wt=q.state.version,pt=nt.getParameters(T,q.state,gt,U,Z,E.state.lightProbeGridArray),Mt=nt.getProgramCacheKey(pt),Rt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let Wt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=I.get(T.envMap||W.environment,Wt),W.envMapRotation=W.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Rt===void 0&&(T.addEventListener("dispose",he),Rt=new Map,W.programs=Rt,W.programVariants=new Map);let Kt=Rt.get(Mt);if(Kt!==void 0){if(W.currentProgram===Kt&&W.lightsStateVersion===wt)return vu(T,pt),Kt}else pt.uniforms=nt.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Z,pt),T.onBeforeCompile(pt,C),Kt=nt.acquireProgram(pt,Mt),Rt.set(Mt,Kt),W.uniforms=pt.uniforms;let Tt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=tt.uniform),vu(T,pt),W.needsLights=wp(T),W.lightsStateVersion=wt,W.needsLights&&(Tt.ambientLightColor.value=q.state.ambient,Tt.lightProbe.value=q.state.probe,Tt.sunLights.value=q.state.sun,Tt.sunLightShadows.value=q.state.sunShadow,Tt.directionalLights.value=q.state.directional,Tt.directionalLightShadows.value=q.state.directionalShadow,Tt.spotLights.value=q.state.spot,Tt.spotLightShadows.value=q.state.spotShadow,Tt.rectAreaLights.value=q.state.rectArea,Tt.ltc_1.value=q.state.rectAreaLTC1,Tt.ltc_2.value=q.state.rectAreaLTC2,Tt.pointLights.value=q.state.point,Tt.pointLightShadows.value=q.state.pointShadow,Tt.hemisphereLights.value=q.state.hemi,Tt.sunShadowMatrix.value=q.state.sunShadowMatrix,Tt.sunShadowCascade.value=q.state.sunShadowCascade,Tt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Tt.spotLightMatrix.value=q.state.spotLightMatrix,Tt.spotLightMap.value=q.state.spotLightMap,Tt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=xu(E.state.lightProbeGridArray),W.currentProgram=Kt,W.uniformsList=null,Kt}function Sp(T,U,Z,W,q){let gt=Dt.get(T),wt=gt.currentProgram.id+","+W+","+q,pt=gt.programVariants.get(wt);return pt===void 0?(pt=mr(T,U,Z),gt.programVariants.set(wt,pt)):(gt.currentProgram=pt,gt.uniformsList=null,gt.outputColorSpace=W,gt.toneMapping=q),pt}function _u(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=sr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function vu(T,U){let Z=Dt.get(T);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function bp(T,U,Z,W,q){U.isScene!==!0&&(U=Cn),Gt.resetTextureUnits();let gt=U.fog,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,pt=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:jt.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Rt=I.get(W.envMap||wt,Mt),Wt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Kt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!Z.morphAttributes.position,Jt=!!Z.morphAttributes.normal,Pe=!!Z.morphAttributes.color,ge=ai;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ge=C.toneMapping);let pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ke=pe!==void 0?pe.length:0,At=Dt.get(W),an=E.state.lights;if(Me===!0&&(We===!0||T!==K)){let Ae=T===K&&W.id===V;tt.setState(W,T,Ae)}let oe=!1,hs=!1;W.version===At.__version?At.needsLights&&At.lightsStateVersion!==an.state.version||q.isBatchedMesh&&At.batching===!1||!q.isBatchedMesh&&At.batching===!0||q.isBatchedMesh&&At.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&At.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&At.instancing===!1||!q.isInstancedMesh&&At.instancing===!0||q.isSkinnedMesh&&At.skinning===!1||!q.isSkinnedMesh&&At.skinning===!0||q.isInstancedMesh&&At.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&At.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&At.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&At.instancingMorph===!1&&q.morphTexture!==null||At.envMap!==Rt||W.fog===!0&&At.fog!==gt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==tt.numPlanes||At.numIntersection!==tt.numIntersection)||At.vertexAlphas!==Wt||At.vertexTangents!==Kt||At.morphTargets!==Tt||At.morphNormals!==Jt||At.morphColors!==Pe||At.morphTargetsCount!==Ke||At.numLightProbeGrids!==xu(E.state.lightProbeGridArray)?oe=!0:(At.outputColorSpace!==pt||At.toneMapping!==ge)&&(hs=!0):(oe=!0,At.__version=W.version);let Je=At.currentProgram;(oe===!0||hs===!0)&&(Je=hs===!0?Sp(W,U,q,pt,ge):mr(W,U,q),D&&W.isNodeMaterial&&D.onUpdateProgram(W,Je,At));let Co=!1,Gi=!1,us=!1,ie=Je.getUniforms(),Xe=At.uniforms;if(_t.useProgram(Je.program)&&(Co=!0,Gi=!0,us=!0),W.id!==V&&(V=W.id,Gi=!0),Co||K!==T){_t.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ie.setValue(G,"projectionMatrix",T.projectionMatrix),ie.setValue(G,"viewMatrix",T.matrixWorldInverse);let ke=ie.map.cameraPosition;ke!==void 0&&ke.setValue(G,ti.setFromMatrixPosition(T.matrixWorld)),be.logarithmicDepthBuffer&&ie.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ie.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,Gi=!0,us=!0)}if(At.needsLights&&(an.state.sunShadowMap.length>0&&ie.setValue(G,"sunShadowMap",an.state.sunShadowMap,Gt),an.state.directionalShadowMap.length>0&&ie.setValue(G,"directionalShadowMap",an.state.directionalShadowMap,Gt),an.state.spotShadowMap.length>0&&ie.setValue(G,"spotShadowMap",an.state.spotShadowMap,Gt),an.state.pointShadowMap.length>0&&ie.setValue(G,"pointShadowMap",an.state.pointShadowMap,Gt)),q.isSkinnedMesh){ie.setOptional(G,q,"bindMatrix"),ie.setOptional(G,q,"bindMatrixInverse");let Ae=q.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ie.setValue(G,"boneTexture",Ae.boneTexture,Gt))}q.isBatchedMesh&&(ie.setOptional(G,q,"batchingTexture"),ie.setValue(G,"batchingTexture",q._matricesTexture,Gt),ie.setOptional(G,q,"batchingIdTexture"),ie.setValue(G,"batchingIdTexture",q._indirectTexture,Gt),ie.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&ie.setValue(G,"batchingColorTexture",q._colorsTexture,Gt));let kn=Z.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&et.update(q,Z,Je),(Gi||At.receiveShadow!==q.receiveShadow)&&(At.receiveShadow=q.receiveShadow,ie.setValue(G,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(Xe.envMapIntensity.value=U.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=ov()),Gi){if(ie.setValue(G,"toneMappingExposure",C.toneMappingExposure),At.needsLights&&Ep(Xe,us),gt&&W.fog===!0&&ht.refreshFogUniforms(Xe,gt),ht.refreshMaterialUniforms(Xe,W,xt,Pt,E.state.transmissionRenderTarget[T.id]),At.needsLights&&At.numLightProbeGrids>0){let Ae=y,ke=0;for(let _i of E.state.lightProbeGridArray)_i.texture!==null&&(Ae.textures[ke]=_i.texture,Ae.min[ke]=_i.boundingBox.min,Ae.max[ke]=_i.boundingBox.max,Ae.resolution[ke]=_i.resolution,ke++);for(let _i in Ae)Ae[_i].length=ke;Xe.probesSH.value=Ae.textures,Xe.probesMin.value=Ae.min,Xe.probesMax.value=Ae.max,Xe.probesResolution.value=Ae.resolution}sr.upload(G,_u(At),Xe,Gt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(sr.upload(G,_u(At),Xe,Gt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ie.setValue(G,"center",q.center),ie.setValue(G,"modelViewMatrix",q.modelViewMatrix),ie.setValue(G,"normalMatrix",q.normalMatrix),ie.setValue(G,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ae=W.uniformsGroups;for(let ke=0,_i=Ae.length;ke<_i;ke++){let Mu=Ae[ke];Ct.update(Mu,Je),Ct.bind(Mu,Je)}}return Je}function Ep(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function wp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,U,Z){let W=Dt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Dt.get(T.texture).__webglTexture=U,Dt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let Z=Dt.get(T);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,Z=0){Y=T,F=U,z=Z;let W=null,q=!1,gt=!1;if(T){let pt=Dt.get(T);if(pt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(G.FRAMEBUFFER,pt.__webglFramebuffer),Q.copy(T.viewport),it.copy(T.scissor),Et=T.scissorTest,_t.viewport(Q),_t.scissor(it),_t.setScissorTest(Et),V=-1;return}else if(pt.__webglFramebuffer===void 0)Gt.setupRenderTarget(T);else if(pt.__hasExternalTextures)Gt.rebindTextures(T,Dt.get(T.texture).__webglTexture,Dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Wt=T.depthTexture;if(pt.__boundDepthTexture!==Wt){if(Wt!==null&&Dt.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(T)}}let Mt=T.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(gt=!0);let Rt=Dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Rt[U])?W=Rt[U][Z]:W=Rt[U],q=!0):T.samples>0&&Gt.useMultisampledRTT(T)===!1?W=Dt.get(T).__webglMultisampledFramebuffer:Array.isArray(Rt)?W=Rt[Z]:W=Rt,Q.copy(T.viewport),it.copy(T.scissor),Et=T.scissorTest}else Q.copy(Nt).multiplyScalar(xt).floor(),it.copy(re).multiplyScalar(xt).floor(),Et=Ut;if(Z!==0&&(W=N),_t.bindFramebuffer(G.FRAMEBUFFER,W)&&_t.drawBuffers(T,W),_t.viewport(Q),_t.scissor(it),_t.setScissorTest(Et),q){let pt=Dt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,Z)}else if(gt){let pt=U;for(let Mt=0;Mt<T.textures.length;Mt++){let Rt=Dt.get(T.textures[Mt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Mt,Rt.__webglTexture,Z,pt)}}else if(T!==null&&Z!==0){let pt=Dt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pt.__webglTexture,Z)}V=-1};function yu(T){let U=Dt.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=be.textureFormatReadable(T.format),U.__typeReadable=be.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,Z,W,q,gt,wt,pt=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Mt=Mt[wt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){_t.bindFramebuffer(G.FRAMEBUFFER,Mt);try{let Rt=T.textures[pt],Wt=Rt.format,Kt=Rt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+pt);let Tt=yu(Rt);if(Tt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-W&&Z>=0&&Z<=T.height-q&&G.readPixels(U,Z,W,q,at.convert(Wt),at.convert(Kt),gt)}finally{let Rt=Y!==null?Dt.get(Y).__webglFramebuffer:null;_t.bindFramebuffer(G.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(T,U,Z,W,q,gt,wt,pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Mt=Mt[wt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(U>=0&&U<=T.width-W&&Z>=0&&Z<=T.height-q){_t.bindFramebuffer(G.FRAMEBUFFER,Mt);let Rt=T.textures[pt],Wt=Rt.format,Kt=Rt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+pt);let Tt=yu(Rt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Jt),G.bufferData(G.PIXEL_PACK_BUFFER,gt.byteLength,G.STREAM_READ),G.readPixels(U,Z,W,q,at.convert(Wt),at.convert(Kt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Pe=Y!==null?Dt.get(Y).__webglFramebuffer:null;_t.bindFramebuffer(G.FRAMEBUFFER,Pe);let ge=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Cd(G,ge,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Jt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,gt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Jt),G.deleteSync(ge),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(T.image.width*W),gt=Math.floor(T.image.height*W),wt=U!==null?U.x:0,pt=U!==null?U.y:0;Gt.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,wt,pt,q,gt),_t.unbindTexture()},this.copyTextureToTexture=function(T,U,Z=null,W=null,q=0,gt=0){let wt,pt,Mt,Rt,Wt,Kt,Tt,Jt,Pe,ge=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(Z!==null)wt=Z.max.x-Z.min.x,pt=Z.max.y-Z.min.y,Mt=Z.isBox3?Z.max.z-Z.min.z:1,Rt=Z.min.x,Wt=Z.min.y,Kt=Z.isBox3?Z.min.z:0;else{let ie=Math.pow(2,-q);wt=Math.floor(ge.width*ie),pt=Math.floor(ge.height*ie),T.isDataArrayTexture?Mt=ge.depth:T.isData3DTexture?Mt=Math.floor(ge.depth*ie):Mt=1,Rt=0,Wt=0,Kt=0}W!==null?(Tt=W.x,Jt=W.y,Pe=W.z):(Tt=0,Jt=0,Pe=0);let pe=at.convert(U.format),Ke=at.convert(U.type),At;U.isData3DTexture?(Gt.setTexture3D(U,0),At=G.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Gt.setTexture2DArray(U,0),At=G.TEXTURE_2D_ARRAY):(Gt.setTexture2D(U,0),At=G.TEXTURE_2D),_t.activeTexture(G.TEXTURE0),_t.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,U.flipY),_t.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_t.pixelStorei(G.UNPACK_ALIGNMENT,U.unpackAlignment);let an=_t.getParameter(G.UNPACK_ROW_LENGTH),oe=_t.getParameter(G.UNPACK_IMAGE_HEIGHT),hs=_t.getParameter(G.UNPACK_SKIP_PIXELS),Je=_t.getParameter(G.UNPACK_SKIP_ROWS),Co=_t.getParameter(G.UNPACK_SKIP_IMAGES);_t.pixelStorei(G.UNPACK_ROW_LENGTH,ge.width),_t.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ge.height),_t.pixelStorei(G.UNPACK_SKIP_PIXELS,Rt),_t.pixelStorei(G.UNPACK_SKIP_ROWS,Wt),_t.pixelStorei(G.UNPACK_SKIP_IMAGES,Kt);let Gi=T.isDataArrayTexture||T.isData3DTexture,us=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let ie=Dt.get(T),Xe=Dt.get(U),kn=Dt.get(ie.__renderTarget),Ae=Dt.get(Xe.__renderTarget);_t.bindFramebuffer(G.READ_FRAMEBUFFER,kn.__webglFramebuffer),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ke=0;ke<Mt;ke++)Gi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.get(T).__webglTexture,q,Kt+ke),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.get(U).__webglTexture,gt,Pe+ke)),G.blitFramebuffer(Rt,Wt,Rt+wt,Wt+pt,Tt,Jt,Tt+wt,Jt+pt,G.DEPTH_BUFFER_BIT,G.NEAREST);_t.bindFramebuffer(G.READ_FRAMEBUFFER,null),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Dt.has(T)){let ie=Dt.get(T),Xe=Dt.get(U);_t.bindFramebuffer(G.READ_FRAMEBUFFER,R),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,B);for(let kn=0;kn<Mt;kn++)Gi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ie.__webglTexture,q,Kt+kn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ie.__webglTexture,q),us?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.__webglTexture,gt,Pe+kn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Xe.__webglTexture,gt),q!==0?G.blitFramebuffer(Rt,Wt,Rt+wt,Wt+pt,Tt,Jt,Tt+wt,Jt+pt,G.COLOR_BUFFER_BIT,G.NEAREST):us?G.copyTexSubImage3D(At,gt,Tt,Jt,Pe+kn,Rt,Wt,wt,pt):G.copyTexSubImage2D(At,gt,Tt,Jt,Rt,Wt,wt,pt);_t.bindFramebuffer(G.READ_FRAMEBUFFER,null),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else us?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(At,gt,Tt,Jt,Pe,wt,pt,Mt,pe,Ke,ge.data):U.isCompressedArrayTexture?G.compressedTexSubImage3D(At,gt,Tt,Jt,Pe,wt,pt,Mt,pe,ge.data):G.texSubImage3D(At,gt,Tt,Jt,Pe,wt,pt,Mt,pe,Ke,ge):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,gt,Tt,Jt,wt,pt,pe,Ke,ge.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,gt,Tt,Jt,ge.width,ge.height,pe,ge.data):G.texSubImage2D(G.TEXTURE_2D,gt,Tt,Jt,wt,pt,pe,Ke,ge);_t.pixelStorei(G.UNPACK_ROW_LENGTH,an),_t.pixelStorei(G.UNPACK_IMAGE_HEIGHT,oe),_t.pixelStorei(G.UNPACK_SKIP_PIXELS,hs),_t.pixelStorei(G.UNPACK_SKIP_ROWS,Je),_t.pixelStorei(G.UNPACK_SKIP_IMAGES,Co),gt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&G.generateMipmap(At),_t.unbindTexture()},this.initRenderTarget=function(T){Dt.get(T).__webglFramebuffer===void 0&&Gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Gt.setTextureCube(T,0):T.isData3DTexture?Gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Gt.setTexture2DArray(T,0):Gt.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){F=0,z=0,Y=null,_t.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var Tl=class{constructor({fixedDt:t=1/60,onFixedUpdate:e,onRender:n}){this.fixedDt=t,this.onFixedUpdate=e,this.onRender=n,this.running=!1,this.rafId=null,this.lastTime=0,this.accumulator=0,this.timeScale=1,this.fps=60,this.frameCount=0,this.fpsTimer=0,this.ticksThisFrame=0}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now(),this.accumulator=0;let t=e=>{if(!this.running)return;this.rafId=requestAnimationFrame(t);let n=Math.min((e-this.lastTime)/1e3,.05);this.lastTime=e,this.frameCount+=1,this.fpsTimer+=n,this.fpsTimer>=.5&&(this.fps=Math.round(this.frameCount/this.fpsTimer),this.frameCount=0,this.fpsTimer=0);let i=n*this.timeScale;this.accumulator+=i;let r=0,o=4;for(;this.accumulator>=this.fixedDt&&r<o;)this.onFixedUpdate(this.fixedDt,n),this.accumulator-=this.fixedDt,r+=1;this.ticksThisFrame=r;let a=this.accumulator/this.fixedDt;this.onRender(n,a)};this.rafId=requestAnimationFrame(t)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}};var or=["ANGLE_CURL","ARC_DRAW","HOOK_FLICK"],Li={active:"#e0f2fe",MARSEILLE_TURN:"#facc15",PHANTOM_DRIBBLE:"#e879f9",SHOOT_STRAIGHT:"#22d3ee",SHOOT_CURL:"#fb923c",CUT:"#34d399",NONE:"#cbd5e1"};function hi(s,t,e){return Math.max(t,Math.min(e,s))}function av(s){return s?s.type==="MARSEILLE_TURN"?Li.MARSEILLE_TURN:s.type==="PHANTOM_DRIBBLE"?Li.PHANTOM_DRIBBLE:s.type==="CUT"?Li.CUT:s.type==="SHOOT"?s.curve===0?Li.SHOOT_STRAIGHT:Li.SHOOT_CURL:Li.NONE:Li.NONE}function lv(s){let t=[],e=s[0].x,n=s[0].x,i=0;for(let r=1;r<s.length;r++){let o=s[r].x;if(i===0){let a=o-e;Math.abs(a)>=6&&(i=a>0?1:-1,n=o)}else i>0?o>=n?n=o:n-o>=6&&(t.push(n-e),e=n,n=o,i=-1):o<=n?n=o:o-n>=6&&(t.push(n-e),e=n,n=o,i=1)}return i!==0&&t.push(n-e),t}function gf(s,t,e,n){let i=e*e+n*n,r=0;if(i>0)for(let o=1;o<s.length-1;o++){let a=s[o],l=hi(((a.x-t.x)*e+(a.y-t.y)*n)/i,0,1),c=t.x+e*l,h=a.x-c;Math.abs(h)>Math.abs(r)&&(r=h)}return r}function cv(s,t=null,e=0,n={}){if(!Array.isArray(s)||s.length<2)return null;let i=or.includes(n?.shotStyle)?n.shotStyle:"ANGLE_CURL",r=s[0],o=s[s.length-1],a=o.x-r.x,l=o.y-r.y,c=Math.hypot(a,l),h=r.x,d=r.x,u=r.y,f=r.y,p=0;for(let y=1;y<s.length;y++){let b=s[y],E=s[y-1];b.x<h&&(h=b.x),b.x>d&&(d=b.x),b.y<u&&(u=b.y),b.y>f&&(f=b.y),p+=Math.hypot(b.x-E.x,b.y-E.y)}let _=d-h,m=f-u,g=(h+d)*.5,x=(u+f)*.5;if(s.length>=8&&p>=120&&_>0&&m>0){let y=_/m,b=Math.max(_,m);if(y>=.38&&y<=2.6&&c<=.78*b){let E=0,v=null;for(let M=0;M<s.length;M++){let P=s[M].x-g,C=s[M].y-x;if(Math.hypot(P,C)<4)continue;let L=Math.atan2(C,P);if(v!==null){let D=L-v;for(;D>Math.PI;)D-=Math.PI*2;for(;D<-Math.PI;)D+=Math.PI*2;E+=D}v=L}if(Math.abs(E)>=3.8)return{type:"MARSEILLE_TURN",spinDir:E>=0?1:-1}}}if(_>=60&&_>=m*.85){let y=lv(s).filter(b=>Math.abs(b)>=26);for(let b=0;b<y.length-1;b++)if(y[b]*y[b+1]<0)return{type:"PHANTOM_DRIBBLE",firstDir:y[b]>=0?1:-1}}let S=Math.abs(a)>=42&&Math.abs(a)>Math.abs(l)*1.05;if(S){let y=a>0?1:-1;if(t&&typeof t.time=="number"&&e-t.time>=0&&e-t.time<=420&&y===-t.direction)return{type:"PHANTOM_DRIBBLE",firstDir:t.direction}}if(i==="ARC_DRAW"){if(l<=-55&&Math.abs(l)>=Math.abs(a)*.45){let b=hi(a/Math.max(100,Math.abs(l)),-1.15,1.15)*.92,E=Math.abs(b)<.08?0:hi(b,-1,1),v=gf(s,r,a,l);return{type:"SHOOT",curve:Math.abs(v)<12?0:hi(-v/48,-1,1),aimOffset:E,shotStyle:i}}}else if(i==="HOOK_FLICK"){let y=Math.max(1,Math.min(s.length-2,Math.floor(s.length*.55))),b=s[y],E=b.y-r.y,v=b.x-r.x;if(l<=-50&&(Math.abs(l)>=Math.abs(a)*.42||E<=-35&&Math.abs(E)>=Math.abs(v)*.6)){let P=Math.atan2(b.x-r.x,Math.max(20,r.y-b.y)),L=Math.atan2(o.x-b.x,Math.max(12,b.y-o.y))-P,D=Math.abs(L)<.16?0:hi(L/.65,-1,1),N=Math.abs(P)<.1?0:hi(P/.65,-1,1);return{type:"SHOOT",curve:D,aimOffset:N,shotStyle:i}}}else if(l<=-55&&Math.abs(l)>=Math.abs(a)*.5){let y=hi(a/Math.max(100,Math.abs(l)),-1.15,1.15),b=gf(s,r,a,l),E=y*.85+hi(b/70,-1,1)*.45;return{type:"SHOOT",curve:Math.abs(E)<.16?0:hi(E,-1,1),aimOffset:0,shotStyle:i}}return S?{type:"CUT",direction:a>0?1:-1}:null}var Al=class{constructor(t,e,n={}){this.canvasEl=t||null,this.onGesture=typeof e=="function"?e:()=>{},this.options={enableKeyboard:n.enableKeyboard!==!1,fadeDurationMs:n.fadeDurationMs??.28*1e3},this.enabled=!0,this.shotStyle=or.includes(n.shotStyle)?n.shotStyle:"ANGLE_CURL",this.points=[],this.trails=[],this._lastCut=null,this._activePointerId=null,this._width=0,this._height=0,this._dpr=1,this._ctx=this.canvasEl&&typeof this.canvasEl.getContext=="function"?this.canvasEl.getContext("2d"):null,this._onPointerDown=i=>this._handlePointerDown(i),this._onPointerMove=i=>this._handlePointerMove(i),this._onPointerUp=i=>this._handlePointerUp(i),this._onPointerCancel=i=>this._handlePointerCancel(i),this._onKeyDown=i=>this._handleKeyDown(i),this.canvasEl&&typeof this.canvasEl.addEventListener=="function"&&(this.canvasEl.addEventListener("pointerdown",this._onPointerDown),this.canvasEl.addEventListener("pointermove",this._onPointerMove),this.canvasEl.addEventListener("pointerup",this._onPointerUp),this.canvasEl.addEventListener("pointercancel",this._onPointerCancel),this.resize()),this.options.enableKeyboard&&typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("keydown",this._onKeyDown)}_nowMs(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now()}_getCanvasPoint(t){let e=this.canvasEl&&typeof this.canvasEl.getBoundingClientRect=="function"?this.canvasEl.getBoundingClientRect():{left:0,top:0};return{x:t.clientX-e.left,y:t.clientY-e.top,t:this._nowMs()}}_pushTrail(t,e){!t||t.length<2||this.trails.push({points:t.slice(),color:e,age:0,duration:Math.max(.05,this.options.fadeDurationMs/1e3)})}_handlePointerDown(t){if(!(!this.enabled||this._activePointerId!==null)){this._activePointerId=t.pointerId;try{this.canvasEl?.setPointerCapture?.(t.pointerId)}catch{}this.points=[this._getCanvasPoint(t)]}}_handlePointerMove(t){if(!this.enabled||t.pointerId!==this._activePointerId)return;let e=this._getCanvasPoint(t),n=this.points[this.points.length-1];(!n||Math.hypot(e.x-n.x,e.y-n.y)>=2)&&this.points.push(e)}_handlePointerUp(t){if(t.pointerId!==this._activePointerId)return;try{this.canvasEl?.releasePointerCapture?.(t.pointerId)}catch{}let e=this._getCanvasPoint(t),n=this.points[this.points.length-1];(!n||e.x!==n.x||e.y!==n.y)&&this.points.push(e);let i=this.points;if(this.points=[],this._activePointerId=null,!this.enabled)return;let r=this._nowMs(),o=cv(i,this._lastCut,r,{shotStyle:this.shotStyle});this._pushTrail(i,av(o)),o&&(o.type==="CUT"?this._lastCut={direction:o.direction,time:r}:this._lastCut=null,this.onGesture(o))}_handlePointerCancel(t){if(t.pointerId===this._activePointerId){try{this.canvasEl?.releasePointerCapture?.(t.pointerId)}catch{}this._pushTrail(this.points,Li.NONE),this.points=[],this._activePointerId=null}}_handleKeyDown(t){if(!this.enabled||t.repeat)return;let e=t.target;if(e&&(e.isContentEditable||e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"))return;let n=null;switch(t.code){case"KeyA":case"ArrowLeft":n={type:"CUT",direction:-1};break;case"KeyD":case"ArrowRight":n={type:"CUT",direction:1};break;case"KeyO":n={type:"MARSEILLE_TURN",spinDir:1};break;case"KeyF":n={type:"PHANTOM_DRIBBLE",firstDir:1};break;case"KeyW":case"ArrowUp":n={type:"SHOOT",curve:0,aimOffset:0,shotStyle:this.shotStyle};break;case"KeyQ":n={type:"SHOOT",curve:-.78,aimOffset:0,shotStyle:this.shotStyle};break;case"KeyE":n={type:"SHOOT",curve:.78,aimOffset:0,shotStyle:this.shotStyle};break;default:return}(t.code==="ArrowLeft"||t.code==="ArrowRight"||t.code==="ArrowUp")&&t.preventDefault?.(),this.onGesture(n)}setEnabled(t){this.enabled=!!t,this.enabled||(this.points=[],this._activePointerId=null,this._lastCut=null)}setShotStyle(t){return or.includes(t)&&(this.shotStyle=t),this.shotStyle}getShotStyle(){return this.shotStyle}resize(){if(!this.canvasEl)return;let t=typeof this.canvasEl.getBoundingClientRect=="function"?this.canvasEl.getBoundingClientRect():null,e=t&&t.width>0?t.width:this.canvasEl.clientWidth||(typeof window<"u"?window.innerWidth:0),n=t&&t.height>0?t.height:this.canvasEl.clientHeight||(typeof window<"u"?window.innerHeight:0),i=hi(typeof window<"u"&&window.devicePixelRatio||1,1,2);this._width=e,this._height=n,this._dpr=i,e>0&&n>0&&(this.canvasEl.width=Math.round(e*i),this.canvasEl.height=Math.round(n*i),this._ctx?.setTransform?.(i,0,0,i,0,0))}_drawSmoothStroke(t,e,n,i,r){if(!e||e.length<2)return;let o=()=>{t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let l=1;l<e.length-1;l++){let c=(e[l].x+e[l+1].x)*.5,h=(e[l].y+e[l+1].y)*.5;t.quadraticCurveTo(e[l].x,e[l].y,c,h)}let a=e[e.length-1];t.lineTo(a.x,a.y)};t.save(),t.lineCap="round",t.lineJoin="round",t.globalAlpha=i*.85,t.strokeStyle=n,t.shadowColor=n,t.shadowBlur=18,t.lineWidth=r*1.65,o(),t.stroke(),t.globalAlpha=i,t.strokeStyle="#ffffff",t.shadowBlur=6,t.lineWidth=Math.max(1.5,r*.52),o(),t.stroke(),t.restore()}renderTrail(t=0){let e=this._ctx;if(!e)return;let n=Math.max(0,Number.isFinite(t)?t:0);e.clearRect(0,0,this._width,this._height);let i=[];for(let r=0;r<this.trails.length;r++){let o=this.trails[r];if(o.age+=n,o.age<o.duration){let a=1-o.age/o.duration,l=Math.pow(a,1.5);this._drawSmoothStroke(e,o.points,o.color,l,2+5*a),i.push(o)}}if(this.trails=i,this.points.length>=2&&this._drawSmoothStroke(e,this.points,Li.active,.95,6),this.points.length>=1){let r=this.points[this.points.length-1];e.save(),e.fillStyle="#ffffff",e.shadowColor="#38bdf8",e.shadowBlur=16,e.beginPath(),e.arc(r.x,r.y,5,0,Math.PI*2),e.fill(),e.restore()}}destroy(){this.canvasEl&&typeof this.canvasEl.removeEventListener=="function"&&(this.canvasEl.removeEventListener("pointerdown",this._onPointerDown),this.canvasEl.removeEventListener("pointermove",this._onPointerMove),this.canvasEl.removeEventListener("pointerup",this._onPointerUp),this.canvasEl.removeEventListener("pointercancel",this._onPointerCancel)),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("keydown",this._onKeyDown),this._ctx&&this._ctx.clearRect(0,0,this._width,this._height),this.points=[],this.trails=[],this._activePointerId=null,this._lastCut=null}};var xf=[523.25,587.33,659.25,783.99,880,1046.5],Rl=class{constructor(){this.ctx=null,this.muted=!1}unlock(){if(!(typeof window>"u")){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t}catch{this.ctx=null}}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}toggleMute(){return this.muted=!this.muted,this.muted}haptic(t=20){if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(t)}catch{}}_ready(){return this.muted?!1:(this.unlock(),!!this.ctx)}_createNoiseBuffer(t){let e=this.ctx.sampleRate,n=Math.max(1,Math.floor(e*t)),i=this.ctx.createBuffer(1,n,e),r=i.getChannelData(0);for(let o=0;o<n;o++)r[o]=Math.random()*2-1;return i}playKick(t=.6){if(!this._ready())return;let e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle";let r=135+t*78;n.frequency.setValueAtTime(r,e),n.frequency.exponentialRampToValueAtTime(42,e+.11),i.gain.setValueAtTime(.28+t*.24,e),i.gain.exponentialRampToValueAtTime(.001,e+.13),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.14);let o=this.ctx.createBufferSource();o.buffer=this._createNoiseBuffer(.06);let a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1400+t*600,e),a.Q.setValueAtTime(1.1,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.11+t*.08,e),l.gain.exponentialRampToValueAtTime(.001,e+.055),o.connect(a),a.connect(l),l.connect(this.ctx.destination),o.start(e)}playPostHit(){if(!this._ready())return;let t=this.ctx.currentTime;[420,695,1180,1740].forEach((e,n)=>{let i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type=n===0?"triangle":"sine",i.frequency.setValueAtTime(e,t),r.gain.setValueAtTime(.18/(n+1),t),r.gain.exponentialRampToValueAtTime(.001,t+(n===0?.5:.42)),i.connect(r),r.connect(this.ctx.destination),i.start(t),i.stop(t+.52)})}playTackle(){if(!this._ready())return;let t=this.ctx.currentTime,e=this._createNoiseBuffer(.16),n=e.getChannelData(0);for(let a=0;a<n.length;a++)n[a]*=1-a/n.length;let i=this.ctx.createBufferSource();i.buffer=e;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(950,t),r.frequency.exponentialRampToValueAtTime(320,t+.15);let o=this.ctx.createGain();o.gain.setValueAtTime(.24,t),o.gain.exponentialRampToValueAtTime(.001,t+.16),i.connect(r),r.connect(o),o.connect(this.ctx.destination),i.start(t)}playWhistle(t="kickoff"){if(!this._ready())return;let e=this.ctx.currentTime,n=t==="fulltime"?[[0,.16],[.22,.16],[.44,.42]]:[[0,.24]];for(let[i,r]of n){let o=this.ctx.createOscillator(),a=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(2750,e+i),a.frequency.setValueAtTime(34,e+i),l.gain.setValueAtTime(95,e+i),a.connect(l),l.connect(o.frequency),c.gain.setValueAtTime(.001,e+i),c.gain.linearRampToValueAtTime(.11,e+i+.02),c.gain.setValueAtTime(.11,e+i+r-.03),c.gain.exponentialRampToValueAtTime(.001,e+i+r),o.connect(c),c.connect(this.ctx.destination),o.start(e+i),a.start(e+i),o.stop(e+i+r+.02),a.stop(e+i+r+.02)}}playGoalCheer(){if(!this._ready())return;let t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((o,a)=>{let l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="triangle";let h=t+a*.055;l.frequency.setValueAtTime(o,h),c.gain.setValueAtTime(.001,h),c.gain.linearRampToValueAtTime(.12,h+.04),c.gain.exponentialRampToValueAtTime(.001,h+.78),l.connect(c),c.connect(this.ctx.destination),l.start(h),l.stop(h+.8)});let n=this.ctx.createBufferSource();n.buffer=this._createNoiseBuffer(1.1);let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(720,t),i.frequency.exponentialRampToValueAtTime(1180,t+.35),i.frequency.exponentialRampToValueAtTime(520,t+1.08),i.Q.setValueAtTime(.7,t);let r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.14,t+.14),r.gain.exponentialRampToValueAtTime(.001,t+1.08),n.connect(i),i.connect(r),r.connect(this.ctx.destination),n.start(t)}playComboChime(t=1){if(!this._ready())return;let e=this.ctx.currentTime,n=Math.max(0,Math.min(xf.length-1,Math.floor(t)-1)),i=xf[n],r=this.ctx.createOscillator(),o=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(i,e),o.type="triangle",o.frequency.setValueAtTime(i*2,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.06,e),l.gain.exponentialRampToValueAtTime(.001,e+.12),a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.18,e+.012),a.gain.exponentialRampToValueAtTime(.001,e+.34),r.connect(a),o.connect(l),l.connect(a),a.connect(this.ctx.destination),r.start(e),o.start(e),r.stop(e+.36),o.stop(e+.15)}playWhoosh(t="CUT"){if(!this._ready())return;let e=this.ctx.currentTime,n=String(t).toUpperCase(),i=n.includes("MARSEILLE")?.24:n.includes("PHANTOM")?.19:.14,r=n.includes("PHANTOM")?1650:n.includes("MARSEILLE")?760:1200,o=n.includes("MARSEILLE")?2100:380,a=this.ctx.createBufferSource();a.buffer=this._createNoiseBuffer(i);let l=this.ctx.createBiquadFilter();l.type="bandpass",l.Q.setValueAtTime(n.includes("MARSEILLE")?2.2:1.5,e),l.frequency.setValueAtTime(r,e),l.frequency.exponentialRampToValueAtTime(o,e+i);let c=this.ctx.createGain();c.gain.setValueAtTime(.001,e),c.gain.linearRampToValueAtTime(n.includes("CUT")?.16:.21,e+i*.3),c.gain.exponentialRampToValueAtTime(.001,e+i),a.connect(l),l.connect(c),c.connect(this.ctx.destination),a.start(e)}playBlock(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(118,t),e.frequency.exponentialRampToValueAtTime(38,t+.14),n.gain.setValueAtTime(.32,t),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.17)}playSave(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this._createNoiseBuffer(.09);let n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1850,t),n.Q.setValueAtTime(1.2,t);let i=this.ctx.createGain();i.gain.setValueAtTime(.28,t),i.gain.exponentialRampToValueAtTime(.001,t+.085),e.connect(n),n.connect(i),i.connect(this.ctx.destination),e.start(t);let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(210,t),r.frequency.exponentialRampToValueAtTime(75,t+.08),o.gain.setValueAtTime(.18,t),o.gain.exponentialRampToValueAtTime(.001,t+.09),r.connect(o),o.connect(this.ctx.destination),r.start(t),r.stop(t+.1)}playZoneStart(){if(!this._ready())return;let t=this.ctx.currentTime;[261.63,392,523.25].forEach((e,n)=>{let i=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),o=this.ctx.createGain();i.type=n===0?"sawtooth":"triangle",i.frequency.setValueAtTime(e,t),i.frequency.exponentialRampToValueAtTime(e*2,t+.48),r.type="lowpass",r.frequency.setValueAtTime(600,t),r.frequency.exponentialRampToValueAtTime(3800,t+.45),o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(n===0?.09:.075,t+.12),o.gain.exponentialRampToValueAtTime(.001,t+.56),i.connect(r),r.connect(o),o.connect(this.ctx.destination),i.start(t),i.stop(t+.58)})}};var is=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new A);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new A);let n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],f=n[7],p=n[8],_=i[0],m=i[1],g=i[2],x=i[3],S=i[4],y=i[5],b=i[6],E=i[7],v=i[8];return r[0]=o*_+a*x+l*b,r[1]=o*m+a*S+l*E,r[2]=o*g+a*y+l*v,r[3]=c*_+h*x+d*b,r[4]=c*m+h*S+d*E,r[5]=c*g+h*y+d*v,r[6]=u*_+f*x+p*b,r[7]=u*m+f*S+p*E,r[8]=u*g+f*y+p*v,e}scale(t,e){e===void 0&&(e=new s);let n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new A);let n=3,i=4,r=[],o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3,c=l,h,d=4,u;do{if(o=c-l,r[o+i*o]===0){for(a=o+1;a<c;a++)if(r[o+i*a]!==0){h=d;do u=d-h,r[u+i*o]+=r[u+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<c;a++){let f=r[o+i*a]/r[o+i*o];h=d;do u=d-h,r[u+i*a]=u<=o?0:r[u+i*a]-r[u+i*o]*f;while(--h)}}while(--l);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new s);let e=3,n=6,i=hv,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,d;do{if(r=l-a,i[r+n*r]===0){for(o=r+1;o<l;o++)if(i[r+n*o]!==0){c=h;do d=h-c,i[d+n*r]+=i[d+n*o];while(--c);break}}if(i[r+n*r]!==0)for(o=r+1;o<l;o++){let u=i[r+n*o]/i[r+n*r];c=h;do d=h-c,i[d+n*o]=d<=r?0:i[d+n*o]-i[d+n*r]*u;while(--c)}}while(--a);r=2;do{o=r-1;do{let u=i[r+n*o]/i[r+n*r];c=n;do d=n-c,i[d+n*o]=i[d+n*o]-i[d+n*r]*u;while(--c)}while(o--)}while(--r);r=2;do{let u=1/i[r+n*r];c=n;do d=n-c,i[d+n*r]=i[d+n*r]*u;while(--c)}while(r--);r=2;do{o=2;do{if(d=i[e+o+n*r],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,d)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,d=e*l,u=n*a,f=n*l,p=i*l,_=r*o,m=r*a,g=r*l,x=this.elements;return x[0]=1-(u+p),x[1]=h-g,x[2]=d+m,x[3]=h+g,x[4]=1-(c+p),x[5]=f-_,x[6]=d-m,x[7]=f+_,x[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},hv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],A=class s{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new s);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*i,e.y=l*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new is([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new s),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=uv,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let o=dv;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(_f),_f.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};A.ZERO=new A(0,0,0);A.UNIT_X=new A(1,0,0);A.UNIT_Y=new A(0,1,0);A.UNIT_Z=new A(0,0,1);var uv=new A,dv=new A,_f=new A,wn=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new A,this.upperBound=new A,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,vf),c=vf),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,l=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=yf,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=yf,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(p<0||f>p)}},vf=new A,yf=[new A,new A,new A,new A,new A,new A,new A,new A],Dl=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){let o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Bl=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}},un=class s{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new A),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=fv,i=pv;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-r*l,e.y=i*h+o*l+r*a-n*c,e.z=r*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-r*c,e}inverse(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new A);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*i,d=c*i+l*n-o*r,u=c*r+o*i-a*n,f=-o*n-a*i-l*r;return e.x=h*c+f*-o+d*-l-u*-a,e.y=d*c+f*-a+u*-o-h*-l,e.z=u*c+f*-l+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,r=0),n===void 0){let d=o*o,u=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*u-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new s);let i=this.x,r=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,d=t.w,u,f,p,_,m;return f=i*l+r*c+o*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),p=Math.sin(u),_=Math.sin((1-e)*u)/p,m=Math.sin(e*u)/p):(_=1-e,m=e),n.x=_*i+m*l,n.y=_*r+m*c,n.z=_*o+m*h,n.w=_*a+m*d,n}integrate(t,e,n,i){i===void 0&&(i=new s);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(r*d+o*h-a*c),i.y+=u*(o*d+a*l-r*h),i.z+=u*(a*d+r*c-o*l),i.w+=u*(-r*l-o*c-a*h),i}},fv=new A,pv=new A,mv={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},bt=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};bt.idCounter=0;bt.types=mv;var ce=class s{constructor(t){t===void 0&&(t={}),this.position=new A,this.quaternion=new un,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new A),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new A),n.vsub(t,i),e.conjugate(Mf),Mf.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new A),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new A),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new A),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Mf=new un,Fl=class s extends bt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:bt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new A;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new A;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];s.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){let r=new A,o=new A;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,l,c){let h=new A,d=-1,u=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){h.copy(n.faceNormals[p]),r.vmult(h,h);let _=h.dot(o);_>u&&(u=_,d=p)}let f=[];for(let p=0;p<n.faces[d].length;p++){let _=n.vertices[n.faces[d][p]],m=new A;m.copy(_),r.vmult(m,m),i.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,r,o,a,l){let c=new A,h=new A,d=new A,u=new A,f=new A,p=new A,_=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let x=m.testSepAxis(c,t,e,n,i,r);if(x===!1)return!1;x<_&&(_=x,o.copy(c))}else{let g=a?a.length:m.faces.length;for(let x=0;x<g;x++){let S=a?a[x]:x;c.copy(m.faceNormals[S]),n.vmult(c,c);let y=m.testSepAxis(c,t,e,n,i,r);if(y===!1)return!1;y<_&&(_=y,o.copy(c))}}if(t.uniqueAxes)for(let g=0;g!==t.uniqueAxes.length;g++){r.vmult(t.uniqueAxes[g],h);let x=m.testSepAxis(h,t,e,n,i,r);if(x===!1)return!1;x<_&&(_=x,o.copy(h))}else{let g=l?l.length:t.faces.length;for(let x=0;x<g;x++){let S=l?l[x]:x;h.copy(t.faceNormals[S]),r.vmult(h,h);let y=m.testSepAxis(h,t,e,n,i,r);if(y===!1)return!1;y<_&&(_=y,o.copy(h))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],u);for(let x=0;x!==t.uniqueEdges.length;x++)if(r.vmult(t.uniqueEdges[x],f),u.cross(f,p),!p.almostZero()){p.normalize();let S=m.testSepAxis(p,t,e,n,i,r);if(S===!1)return!1;S<_&&(_=S,o.copy(p))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){let a=this;s.project(a,t,n,i,Dh),s.project(e,t,r,o,Bh);let l=Dh[0],c=Dh[1],h=Bh[0],d=Bh[1];if(l<d||h<c)return!1;let u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){let n=new A,i=new A;this.computeLocalAABB(i,n);let r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){let l=new A,c=new A,h=new A,d=new A,u=new A,f=new A,p=new A,_=new A,m=this,g=[],x=i,S=g,y=-1,b=Number.MAX_VALUE;for(let C=0;C<m.faces.length;C++){l.copy(m.faceNormals[C]),n.vmult(l,l);let L=l.dot(t);L<b&&(b=L,y=C)}if(y<0)return;let E=m.faces[y];E.connectedFaces=[];for(let C=0;C<m.faces.length;C++)for(let L=0;L<m.faces[C].length;L++)E.indexOf(m.faces[C][L])!==-1&&C!==y&&E.connectedFaces.indexOf(C)===-1&&E.connectedFaces.push(C);let v=E.length;for(let C=0;C<v;C++){let L=m.vertices[E[C]],D=m.vertices[E[(C+1)%v]];L.vsub(D,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[y]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(L),n.vmult(f,f),e.vadd(f,f);let N=E.connectedFaces[C];p.copy(this.faceNormals[N]);let R=this.getPlaneConstantOfFace(N);_.copy(p),n.vmult(_,_);let B=R-_.dot(e);for(this.clipFaceAgainstPlane(x,S,_,B);x.length;)x.shift();for(;S.length;)x.push(S.shift())}p.copy(this.faceNormals[y]);let M=this.getPlaneConstantOfFace(y);_.copy(p),n.vmult(_,_);let P=M-_.dot(e);for(let C=0;C<x.length;C++){let L=_.dot(x[C])+P;if(L<=r&&(console.log(`clamped: depth=${L} to minDist=${r}`),L=r),L<=o){let D=x[C];if(L<=1e-6){let N={point:D,normal:_,depth:L};a.push(N)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,r<0)if(o<0){let d=new A;d.copy(c),e.push(d)}else{let d=new A;l.lerp(c,r/(r-o),d),e.push(d)}else if(o<0){let d=new A;l.lerp(c,r/(r-o),d),e.push(d),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new A);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new A);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=this.vertices,o,a,l,c,h,d,u=new A;for(let f=0;f<r.length;f++){u.copy(r[f]),e.vmult(u,u),t.vadd(u,u);let p=u;(o===void 0||p.x<o)&&(o=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(h===void 0||p.y>h)&&(h=p.y),(l===void 0||p.z<l)&&(l=p.z),(d===void 0||p.z>d)&&(d=p.z)}n.set(o,a,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new A);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){let o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=i[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,r=null,o=new A;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new A;t.vsub(c,h);let d=l.dot(h),u=new A;o.vsub(c,u);let f=l.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return r?1:-1}static project(t,e,n,i,r){let o=t.vertices.length,a=xv,l=0,c=0,h=_v,d=t.vertices;h.setZero(),ce.vectorToLocalFrame(n,i,e,a),ce.pointToLocalFrame(n,i,h,h);let u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){let p=d[f].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=u,l-=u,c>l){let f=c;c=l,l=f}r[0]=l,r[1]=c}},Dh=[],Bh=[],gv=new A,xv=new A,_v=new A,Ui=class s extends bt{constructor(t){super({type:bt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=A,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Fl({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new A),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)ns.set(r[o][0],r[o][1],r[o][2]),e.vmult(ns,ns),t.vadd(ns,ns),n(ns.x,ns.y,ns.z)}calculateWorldAABB(t,e,n,i){let r=this.halfExtents;ui[0].set(r.x,r.y,r.z),ui[1].set(-r.x,r.y,r.z),ui[2].set(-r.x,-r.y,r.z),ui[3].set(-r.x,-r.y,-r.z),ui[4].set(r.x,-r.y,-r.z),ui[5].set(r.x,r.y,-r.z),ui[6].set(-r.x,r.y,-r.z),ui[7].set(r.x,-r.y,r.z);let o=ui[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=ui[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},ns=new A,ui=[new A,new A,new A,new A,new A,new A,new A,new A],$h={DYNAMIC:1,STATIC:2,KINEMATIC:4},Kh={AWAKE:0,SLEEPY:1,SLEEPING:2},Ht=class s extends Bl{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new A,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new A,this.previousPosition=new A,this.interpolatedPosition=new A,this.initPosition=new A,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new A,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new A,this.force=new A;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new A,this.quaternion=new un,this.initQuaternion=new un,this.previousQuaternion=new un,this.interpolatedQuaternion=new un,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new A,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new A,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new A,this.invInertia=new A,this.invInertiaWorld=new is,this.invMassSolve=0,this.invInertiaSolve=new A,this.invInertiaWorldSolve=new is,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new A(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new A(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new wn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new A,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&n>i?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new A),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new A),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new A),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new A),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new A,r=new un;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=vv,o=yv,a=this.quaternion,l=this.aabb,c=Mv;for(let h=0;h!==i;h++){let d=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),d.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=Sv,i=bv;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=wv;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;let n=Tv,i=Av;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=e,i=Rv;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=Cv;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;let n=Pv,i=Iv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=Lv;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Ui.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new A;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let p=d.elements,_=this.angularFactor,m=l.x*_.x,g=l.y*_.y,x=l.z*_.z;r.x+=t*(p[0]*m+p[1]*g+p[2]*x),r.y+=t*(p[3]*m+p[4]*g+p[5]*x),r.z+=t*(p[6]*m+p[7]*g+p[8]*x),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Ht.idCounter=0;Ht.COLLIDE_EVENT_NAME="collide";Ht.DYNAMIC=$h.DYNAMIC;Ht.STATIC=$h.STATIC;Ht.KINEMATIC=$h.KINEMATIC;Ht.AWAKE=Kh.AWAKE;Ht.SLEEPY=Kh.SLEEPY;Ht.SLEEPING=Kh.SLEEPING;Ht.wakeupEvent={type:"wakeup"};Ht.sleepyEvent={type:"sleepy"};Ht.sleepEvent={type:"sleep"};var vv=new A,yv=new un,Mv=new wn,Sv=new is,bv=new is,Ev=new is,wv=new A,Tv=new A,Av=new A,Rv=new A,Cv=new A,Pv=new A,Iv=new A,Lv=new A,Ol=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Ht.STATIC)!==0||t.sleepState===Ht.SLEEPING)&&((e.type&Ht.STATIC)!==0||e.sleepState===Ht.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let r=Nv;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=Dv,i=Bv,r=Fv,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=i[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(r[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new A;t.position.vsub(e.position,n);let i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},Nv=new A;new A;new un;new A;var Dv={keys:[]},Bv=[],Fv=[];new A;var Qw=new A;new A;var kh=class extends Ol{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,r=i.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},cr=class{constructor(){this.rayFromWorld=new A,this.rayToWorld=new A,this.hitNormalWorld=new A,this.hitPointWorld=new A,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}},Nf,Df,Bf,Ff,Of,Uf,zf,Jh={CLOSEST:1,ANY:2,ALL:4};Nf=bt.types.SPHERE;Df=bt.types.PLANE;Bf=bt.types.BOX;Ff=bt.types.CYLINDER;Of=bt.types.CONVEXPOLYHEDRON;Uf=bt.types.HEIGHTFIELD;zf=bt.types.TRIMESH;var Fn=class s{get[Nf](){return this._intersectSphere}get[Df](){return this._intersectPlane}get[Bf](){return this._intersectBox}get[Ff](){return this._intersectConvex}get[Of](){return this._intersectConvex}get[Uf](){return this._intersectHeightfield}get[zf](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new A),e===void 0&&(e=new A),this.from=t.clone(),this.to=e.clone(),this.direction=new A,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new cr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new cr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Sf),Fh.length=0,t.broadphase.aabbQuery(t,Sf,Fh),this.intersectBodies(Fh),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=Ov,r=Uv;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let r=this.from;if(ty(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){let o=this.from,a=this.to,l=this.direction,c=new A(0,0,1);e.vmult(c,c);let h=new A;o.vsub(n,h);let d=h.dot(c);a.vsub(n,h);let u=h.dot(c);if(d*u>0||o.distanceTo(a)<d)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let p=new A,_=new A,m=new A;o.vsub(n,p);let g=-c.dot(p)/f;l.scale(g,_),o.vadd(_,m),this.reportIntersection(c,m,r,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;let o=zv;o.from.copy(this.from),o.to.copy(this.to),ce.pointToLocalFrame(n,e,o.from,o.from),ce.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=kv,l,c,h,d;l=c=0,h=d=t.data.length-1;let u=new wn;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let p=c;p<d;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,p,!1),ce.pointToWorldFrame(n,e,t.pillarOffset,Cl),this._intersectConvex(t.pillarConvex,e,Cl,i,r,bf),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),ce.pointToWorldFrame(n,e,t.pillarOffset,Cl),this._intersectConvex(t.pillarConvex,e,Cl,i,r,bf)}}}_intersectSphere(t,e,n,i,r){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,u=h**2-4*c*d,f=Hv,p=Gv;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1);else{let _=(-h-Math.sqrt(u))/(2*c),m=(-h+Math.sqrt(u))/(2*c);if(_>=0&&_<=1&&(o.lerp(a,_,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){let a=Vv,l=Ef,c=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,p=this.from,_=this.to,m=p.distanceTo(_),g=c?c.length:h.length,x=this.result;for(let S=0;!x.shouldStop&&S<g;S++){let y=c?c[S]:S,b=h[y],E=u[y],v=e,M=n;l.copy(d[b[0]]),v.vmult(l,l),l.vadd(M,l),l.vsub(p,l),v.vmult(E,a);let P=f.dot(a);if(Math.abs(P)<this.precision)continue;let C=a.dot(l)/P;if(!(C<0)){f.scale(C,pn),pn.vadd(p,pn),Kn.copy(d[b[0]]),v.vmult(Kn,Kn),M.vadd(Kn,Kn);for(let L=1;!x.shouldStop&&L<b.length-1;L++){di.copy(d[b[L]]),fi.copy(d[b[L+1]]),v.vmult(di,di),v.vmult(fi,fi),M.vadd(di,di),M.vadd(fi,fi);let D=pn.distanceTo(p);!(s.pointInTriangle(pn,Kn,di,fi)||s.pointInTriangle(pn,di,Kn,fi))||D>m||this.reportIntersection(a,pn,r,i,y)}}}}_intersectTrimesh(t,e,n,i,r,o){let a=qv,l=jv,c=Qv,h=Ef,d=Yv,u=Zv,f=$v,p=Jv,_=Kv,m=t.indices;t.vertices;let g=this.from,x=this.to,S=this.direction;c.position.copy(n),c.quaternion.copy(e),ce.vectorToLocalFrame(n,e,S,d),ce.pointToLocalFrame(n,e,g,u),ce.pointToLocalFrame(n,e,x,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();let y=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let b=0,E=l.length;!this.result.shouldStop&&b!==E;b++){let v=l[b];t.getNormal(v,a),t.getVertex(m[v*3],Kn),Kn.vsub(u,h);let M=d.dot(a),P=a.dot(h)/M;if(P<0)continue;d.scale(P,pn),pn.vadd(u,pn),t.getVertex(m[v*3+1],di),t.getVertex(m[v*3+2],fi);let C=pn.distanceSquared(u);!(s.pointInTriangle(pn,di,Kn,fi)||s.pointInTriangle(pn,Kn,di,fi))||C>y||(ce.vectorToWorldFrame(e,a,_),ce.pointToWorldFrame(n,e,pn,p),this.reportIntersection(_,p,r,i,v))}l.length=0}reportIntersection(t,e,n,i,r){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case s.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case s.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,ws),n.vsub(e,ro),t.vsub(e,Oh);let r=ws.dot(ws),o=ws.dot(ro),a=ws.dot(Oh),l=ro.dot(ro),c=ro.dot(Oh),h,d;return(h=l*a-o*c)>=0&&(d=r*c-o*a)>=0&&h+d<r*l-o*o}};Fn.CLOSEST=Jh.CLOSEST;Fn.ANY=Jh.ANY;Fn.ALL=Jh.ALL;var Sf=new wn,Fh=[],ro=new A,Oh=new A,Ov=new A,Uv=new un,pn=new A,Kn=new A,di=new A,fi=new A;new A;new cr;var bf={faceList:[0]},Cl=new A,zv=new Fn,kv=[],Hv=new A,Gv=new A,Vv=new A,Wv=new A,Xv=new A,Ef=new A,qv=new A,Yv=new A,Zv=new A,$v=new A,Kv=new A,Jv=new A;new wn;var jv=[],Qv=new ce,ws=new A,Pl=new A;function ty(s,t,e){e.vsub(s,ws);let n=ws.dot(t);return t.scale(n,Pl),Pl.vadd(s,Pl),e.distanceTo(Pl)}var Ul=class s extends Ol{static checkBounds(t,e,n){let i,r;n===0?(i=t.position.x,r=e.position.x):n===1?(i=t.position.y,r=e.position.y):n===2&&(i=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=i+o;return r-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,r=i.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=i[a];for(l=a+1;l<r;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!s.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let r=t[i];r.aabbNeedsUpdate&&r.updateAABB()}e===0?s.insertionSortX(t):e===1?s.insertionSortY(t):e===2&&s.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let p=a[f],_=p.position.x;t+=_,e+=_*_;let m=p.position.y;n+=m,i+=m*m;let g=p.position.z;r+=g,o+=g*g}let h=e-t*t*c,d=i-n*n*c,u=o-r*r*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,r="x";i===1&&(r="y"),i===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},zl=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},Hh=class s{constructor(t,e,n){n===void 0&&(n={}),n=zl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Hh.idCounter=0;var kl=class{constructor(){this.spatial=new A,this.rotational=new A}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},co=class s{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new kl,this.jacobianElementB=new kl,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return r.scale(c,wf),a.scale(h,Tf),n.invInertiaWorldSolve.vmult(o,Af),i.invInertiaWorldSolve.vmult(l,Rf),t.multiplyVectors(wf,Af)+e.multiplyVectors(Tf,Rf)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=r+o;return a.vmult(t.rotational,Il),c+=Il.dot(t.rotational),l.vmult(e.rotational,Il),c+=Il.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=ey;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};co.idCounter=0;var wf=new A,Tf=new A,Af=new A,Rf=new A,Il=new A,ey=new A,Gh=class extends co{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new A,this.rj=new A,this.ni=new A}computeB(t){let e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,l=ny,c=iy,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=r.velocity,f=r.angularVelocity;r.force,r.torque;let p=sy,_=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;o.cross(g,l),a.cross(g,c),g.negate(_.spatial),l.negate(_.rotational),m.spatial.copy(g),m.rotational.copy(c),p.copy(r.position),p.vadd(a,p),p.vsub(i.position,p),p.vsub(o,p);let x=g.dot(p),S=this.restitution+1,y=S*u.dot(g)-S*h.dot(g)+f.dot(c)-d.dot(l),b=this.computeGiMf();return-x*e-y*n-t*b}getImpactVelocityAlongNormal(){let t=ry,e=oy,n=ay,i=ly,r=cy;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}},ny=new A,iy=new A,sy=new A,ry=new A,oy=new A,ay=new A,ly=new A,cy=new A;var tT=new A,eT=new A;var nT=new A,iT=new A;new A;new A;var sT=new A,rT=new A;var oT=new A,aT=new A,Hl=class extends co{constructor(t,e,n){super(t,e,-n,n),this.ri=new A,this.rj=new A,this.t=new A}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=hy,o=uy,a=this.t;n.cross(a,r),i.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},hy=new A,uy=new A,pi=class s{constructor(t,e,n){n=zl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};pi.idCounter=0;var Jn=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Jn.idCounter=0;var lT=new A,cT=new A,hT=new A,uT=new A,dT=new A,fT=new A,pT=new A,mT=new A,gT=new A,xT=new A,_T=new A;var vT=new A,yT=new A;new A;new A;new A;var MT=new A,ST=new A,bT=new A;new Fn;new A;var ET=new A,wT=new A,TT=[new A(1,0,0),new A(0,1,0),new A(0,0,1)],AT=new A;var RT=new A,CT=new A,PT=new A;var IT=new A,LT=new A,NT=new A,DT=new A;var BT=new A,FT=new A,OT=new A;var ho=class extends bt{constructor(t){if(super({type:bt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new A);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=t[l]-r,i[l]=t[l]+r}}};var UT=new A,zT=new A;var kT=new A,HT=new A,GT=new A,VT=new A,WT=new A,XT=new A,qT=new A,uo=class extends Fl{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=i,o=[],a=[],l=[],c=[],h=[],d=Math.cos,u=Math.sin;o.push(new A(-e*u(0),-n*.5,e*d(0))),c.push(0),o.push(new A(-t*u(0),n*.5,t*d(0))),h.push(1);for(let p=0;p<r;p++){let _=2*Math.PI/r*(p+1),m=2*Math.PI/r*(p+.5);p<r-1?(o.push(new A(-e*u(_),-n*.5,e*d(_))),c.push(2*p+2),o.push(new A(-t*u(_),n*.5,t*d(_))),h.push(2*p+3),l.push([2*p,2*p+1,2*p+3,2*p+2])):l.push([2*p,2*p+1,1,0]),(r%2===1||p<r/2)&&a.push(new A(-u(m),0,d(m)))}l.push(c),a.push(new A(0,1,0));let f=[];for(let p=0;p<h.length;p++)f.push(h[h.length-p-1]);l.push(f),super({vertices:o,faces:l,axes:a}),this.type=bt.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}};var Gl=class extends bt{constructor(){super({type:bt.types.PLANE}),this.worldNormal=new A,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new A),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){Ni.set(0,0,1),e.vmult(Ni,Ni);let r=Number.MAX_VALUE;n.set(-r,-r,-r),i.set(r,r,r),Ni.x===1?i.x=t.x:Ni.x===-1&&(n.x=t.x),Ni.y===1?i.y=t.y:Ni.y===-1&&(n.y=t.y),Ni.z===1?i.z=t.z:Ni.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Ni=new A;var YT=new A,ZT=new A,$T=new A,KT=new A,JT=new A,jT=new A,QT=new A,t1=new A,e1=new A;var n1=new A,i1=new wn;var s1=new A,r1=new wn,o1=new A,a1=new A,l1=new A,c1=new A,h1=new A,u1=new A,d1=new A,f1=new wn,p1=new A,m1=new ce,g1=new wn,Vh=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Wh=class extends Vh{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,d,u,f,p,_,m;if(a!==0)for(let y=0;y!==c;y++)l[y].updateSolveMassProperties();let g=fy,x=py,S=dy;g.length=a,x.length=a,S.length=a;for(let y=0;y!==a;y++){let b=o[y];S[y]=0,x[y]=b.computeB(h),g[y]=1/b.computeC()}if(a!==0){for(let E=0;E!==c;E++){let v=l[E],M=v.vlambda,P=v.wlambda;M.set(0,0,0),P.set(0,0,0)}for(n=0;n!==i;n++){p=0;for(let E=0;E!==a;E++){let v=o[E];d=x[E],u=g[E],m=S[E],_=v.computeGWlambda(),f=u*(d-_-v.eps*m),m+f<v.minForce?f=v.minForce-m:m+f>v.maxForce&&(f=v.maxForce-m),S[E]+=f,p+=f>0?f:-f,v.addToWlambda(f)}if(p*p<r)break}for(let E=0;E!==c;E++){let v=l[E],M=v.velocity,P=v.angularVelocity;v.vlambda.vmul(v.linearFactor,v.vlambda),M.vadd(v.vlambda,M),v.wlambda.vmul(v.angularFactor,v.wlambda),P.vadd(v.wlambda,P)}let y=o.length,b=1/h;for(;y--;)o[y].multiplier=S[y]*b}return n}},dy=[],fy=[],py=[];var x1=Ht.STATIC;var Xh=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},qh=class extends Xh{constructor(){super(...arguments),this.type=A}constructObject(){return new A}},ye={sphereSphere:bt.types.SPHERE,spherePlane:bt.types.SPHERE|bt.types.PLANE,boxBox:bt.types.BOX|bt.types.BOX,sphereBox:bt.types.SPHERE|bt.types.BOX,planeBox:bt.types.PLANE|bt.types.BOX,convexConvex:bt.types.CONVEXPOLYHEDRON,sphereConvex:bt.types.SPHERE|bt.types.CONVEXPOLYHEDRON,planeConvex:bt.types.PLANE|bt.types.CONVEXPOLYHEDRON,boxConvex:bt.types.BOX|bt.types.CONVEXPOLYHEDRON,sphereHeightfield:bt.types.SPHERE|bt.types.HEIGHTFIELD,boxHeightfield:bt.types.BOX|bt.types.HEIGHTFIELD,convexHeightfield:bt.types.CONVEXPOLYHEDRON|bt.types.HEIGHTFIELD,sphereParticle:bt.types.PARTICLE|bt.types.SPHERE,planeParticle:bt.types.PLANE|bt.types.PARTICLE,boxParticle:bt.types.BOX|bt.types.PARTICLE,convexParticle:bt.types.PARTICLE|bt.types.CONVEXPOLYHEDRON,cylinderCylinder:bt.types.CYLINDER,sphereCylinder:bt.types.SPHERE|bt.types.CYLINDER,planeCylinder:bt.types.PLANE|bt.types.CYLINDER,boxCylinder:bt.types.BOX|bt.types.CYLINDER,convexCylinder:bt.types.CONVEXPOLYHEDRON|bt.types.CYLINDER,heightfieldCylinder:bt.types.HEIGHTFIELD|bt.types.CYLINDER,particleCylinder:bt.types.PARTICLE|bt.types.CYLINDER,sphereTrimesh:bt.types.SPHERE|bt.types.TRIMESH,planeTrimesh:bt.types.PLANE|bt.types.TRIMESH},Yh=class{get[ye.sphereSphere](){return this.sphereSphere}get[ye.spherePlane](){return this.spherePlane}get[ye.boxBox](){return this.boxBox}get[ye.sphereBox](){return this.sphereBox}get[ye.planeBox](){return this.planeBox}get[ye.convexConvex](){return this.convexConvex}get[ye.sphereConvex](){return this.sphereConvex}get[ye.planeConvex](){return this.planeConvex}get[ye.boxConvex](){return this.boxConvex}get[ye.sphereHeightfield](){return this.sphereHeightfield}get[ye.boxHeightfield](){return this.boxHeightfield}get[ye.convexHeightfield](){return this.convexHeightfield}get[ye.sphereParticle](){return this.sphereParticle}get[ye.planeParticle](){return this.planeParticle}get[ye.boxParticle](){return this.boxParticle}get[ye.convexParticle](){return this.convexParticle}get[ye.cylinderCylinder](){return this.convexConvex}get[ye.sphereCylinder](){return this.sphereConvex}get[ye.planeCylinder](){return this.planeConvex}get[ye.boxCylinder](){return this.boxConvex}get[ye.convexCylinder](){return this.convexConvex}get[ye.heightfieldCylinder](){return this.heightfieldCylinder}get[ye.particleCylinder](){return this.particleCylinder}get[ye.sphereTrimesh](){return this.sphereTrimesh}get[ye.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new qh,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Gh(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let p=this.frictionEquationPool,_=p.length?p.pop():new Hl(n,i,u*f),m=p.length?p.pop():new Hl(n,i,u*f);return _.bi=m.bi=n,_.bj=m.bj=i,_.minForce=m.minForce=-u*f,_.maxForce=m.maxForce=u*f,_.ri.copy(t.ri),_.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(_.t,m.t),_.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),_.enabled=m.enabled=t.enabled,e.push(_,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Es.setZero(),ar.setZero(),lr.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Es.vadd(e.ni,Es),ar.vadd(e.ri,ar),lr.vadd(e.rj,lr)):(Es.vsub(e.ni,Es),ar.vadd(e.rj,ar),lr.vadd(e.ri,lr));let o=1/t;ar.scale(o,n.ri),lr.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Es.normalize(),Es.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let l=xy,c=_y,h=my,d=gy;for(let u=0,f=t.length;u!==f;u++){let p=t[u],_=e[u],m=null;p.material&&_.material&&(m=n.getContactMaterial(p.material,_.material)||null);let g=p.type&Ht.KINEMATIC&&_.type&Ht.STATIC||p.type&Ht.STATIC&&_.type&Ht.KINEMATIC||p.type&Ht.KINEMATIC&&_.type&Ht.KINEMATIC;for(let x=0;x<p.shapes.length;x++){p.quaternion.mult(p.shapeOrientations[x],l),p.quaternion.vmult(p.shapeOffsets[x],h),h.vadd(p.position,h);let S=p.shapes[x];for(let y=0;y<_.shapes.length;y++){_.quaternion.mult(_.shapeOrientations[y],c),_.quaternion.vmult(_.shapeOffsets[y],d),d.vadd(_.position,d);let b=_.shapes[y];if(!(S.collisionFilterMask&b.collisionFilterGroup&&b.collisionFilterMask&S.collisionFilterGroup)||h.distanceTo(d)>S.boundingSphereRadius+b.boundingSphereRadius)continue;let E=null;S.material&&b.material&&(E=n.getContactMaterial(S.material,b.material)||null),this.currentContactMaterial=E||m||n.defaultContactMaterial;let v=S.type|b.type,M=this[v];if(M){let P=!1;S.type<b.type?P=M.call(this,S,b,h,d,l,c,p,_,S,b,g):P=M.call(this,b,S,d,h,c,l,_,p,S,b,g),P&&g&&(n.shapeOverlapKeeper.set(S.id,b.id),n.bodyOverlapKeeper.set(p.id,_.id))}}}}}sphereSphere(t,e,n,i,r,o,a,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,l,c,h,d){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Ll),u.ni.scale(u.ni.dot(Ll),Cf),Ll.vsub(Cf,u.rj),-Ll.dot(u.ni)<=t.radius){if(d)return!0;let f=u.ri,p=u.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(i,p),p.vsub(l.position,p),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,l,t,e,d)}sphereBox(t,e,n,i,r,o,a,l,c,h,d){let u=this.v3pool,f=Wy;n.vsub(i,Nl),e.getSideNormals(f,o);let p=t.radius,_=!1,m=qy,g=Yy,x=Zy,S=null,y=0,b=0,E=0,v=null;for(let F=0,z=f.length;F!==z&&_===!1;F++){let Y=Hy;Y.copy(f[F]);let V=Y.length();Y.normalize();let K=Nl.dot(Y);if(K<V+p&&K>0){let Q=Gy,it=Vy;Q.copy(f[(F+1)%3]),it.copy(f[(F+2)%3]);let Et=Q.length(),$=it.length();Q.normalize(),it.normalize();let ot=Nl.dot(Q),St=Nl.dot(it);if(ot<Et&&ot>-Et&&St<$&&St>-$){let Pt=Math.abs(K-V-p);if((v===null||Pt<v)&&(v=Pt,b=ot,E=St,S=V,m.copy(Y),g.copy(Q),x.copy(it),y++,d))return!0}}}if(y){_=!0;let F=this.createContactEquation(a,l,t,e,c,h);m.scale(-p,F.ri),F.ni.copy(m),F.ni.negate(F.ni),m.scale(S,m),g.scale(b,g),m.vadd(g,m),x.scale(E,x),m.vadd(x,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),F.rj.vadd(i,F.rj),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}let M=u.get(),P=Xy;for(let F=0;F!==2&&!_;F++)for(let z=0;z!==2&&!_;z++)for(let Y=0;Y!==2&&!_;Y++)if(M.set(0,0,0),F?M.vadd(f[0],M):M.vsub(f[0],M),z?M.vadd(f[1],M):M.vsub(f[1],M),Y?M.vadd(f[2],M):M.vsub(f[2],M),i.vadd(M,P),P.vsub(n,P),P.lengthSquared()<p*p){if(d)return!0;_=!0;let V=this.createContactEquation(a,l,t,e,c,h);V.ri.copy(P),V.ri.normalize(),V.ni.copy(V.ri),V.ri.scale(p,V.ri),V.rj.copy(M),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),V.rj.vadd(i,V.rj),V.rj.vsub(l.position,V.rj),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}u.release(M),M=null;let C=u.get(),L=u.get(),D=u.get(),N=u.get(),R=u.get(),B=f.length;for(let F=0;F!==B&&!_;F++)for(let z=0;z!==B&&!_;z++)if(F%3!==z%3){f[z].cross(f[F],C),C.normalize(),f[F].vadd(f[z],L),D.copy(n),D.vsub(L,D),D.vsub(i,D);let Y=D.dot(C);C.scale(Y,N);let V=0;for(;V===F%3||V===z%3;)V++;R.copy(n),R.vsub(N,R),R.vsub(L,R),R.vsub(i,R);let K=Math.abs(Y),Q=R.length();if(K<f[V].length()&&Q<p){if(d)return!0;_=!0;let it=this.createContactEquation(a,l,t,e,c,h);L.vadd(N,it.rj),it.rj.copy(it.rj),R.negate(it.ni),it.ni.normalize(),it.ri.copy(it.rj),it.ri.vadd(i,it.ri),it.ri.vsub(n,it.ri),it.ri.normalize(),it.ri.scale(p,it.ri),it.ri.vadd(n,it.ri),it.ri.vsub(a.position,it.ri),it.rj.vadd(i,it.rj),it.rj.vsub(l.position,it.rj),this.result.push(it),this.createFrictionEquationsFromContact(it,this.frictionResult)}}u.release(C,L,D,N,R)}planeBox(t,e,n,i,r,o,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,l,t,e,d)}convexConvex(t,e,n,i,r,o,a,l,c,h,d,u,f){let p=cM;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,p,u,f)){let _=[],m=hM;t.clipAgainstHull(n,r,e,i,o,p,-100,100,_);let g=0;for(let x=0;x!==_.length;x++){if(d)return!0;let S=this.createContactEquation(a,l,t,e,c,h),y=S.ri,b=S.rj;p.negate(S.ni),_[x].normal.negate(m),m.scale(_[x].depth,m),_[x].point.vadd(m,y),b.copy(_[x].point),y.vsub(n,y),b.vsub(i,b),y.vadd(n,y),y.vsub(a.position,y),b.vadd(i,b),b.vsub(l.position,b),this.result.push(S),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(S,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(t,e,n,i,r,o,a,l,c,h,d){let u=this.v3pool;n.vsub(i,$y);let f=e.faceNormals,p=e.faces,_=e.vertices,m=t.radius,g=!1;for(let x=0;x!==_.length;x++){let S=_[x],y=Qy;o.vmult(S,y),i.vadd(y,y);let b=jy;if(y.vsub(n,b),b.lengthSquared()<m*m){if(d)return!0;g=!0;let E=this.createContactEquation(a,l,t,e,c,h);E.ri.copy(b),E.ri.normalize(),E.ni.copy(E.ri),E.ri.scale(m,E.ri),y.vsub(i,E.rj),E.ri.vadd(n,E.ri),E.ri.vsub(a.position,E.ri),E.rj.vadd(i,E.rj),E.rj.vsub(l.position,E.rj),this.result.push(E),this.createFrictionEquationsFromContact(E,this.frictionResult);return}}for(let x=0,S=p.length;x!==S&&g===!1;x++){let y=f[x],b=p[x],E=tM;o.vmult(y,E);let v=eM;o.vmult(_[b[0]],v),v.vadd(i,v);let M=nM;E.scale(-m,M),n.vadd(M,M);let P=iM;M.vsub(v,P);let C=P.dot(E),L=sM;if(n.vsub(v,L),C<0&&L.dot(E)>0){let D=[];for(let N=0,R=b.length;N!==R;N++){let B=u.get();o.vmult(_[b[N]],B),i.vadd(B,B),D.push(B)}if(ky(D,E,n)){if(d)return!0;g=!0;let N=this.createContactEquation(a,l,t,e,c,h);E.scale(-m,N.ri),E.negate(N.ni);let R=u.get();E.scale(-C,R);let B=u.get();E.scale(-m,B),n.vsub(i,N.rj),N.rj.vadd(B,N.rj),N.rj.vadd(R,N.rj),N.rj.vadd(i,N.rj),N.rj.vsub(l.position,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),u.release(R),u.release(B),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult);for(let F=0,z=D.length;F!==z;F++)u.release(D[F]);return}else for(let N=0;N!==b.length;N++){let R=u.get(),B=u.get();o.vmult(_[b[(N+1)%b.length]],R),o.vmult(_[b[(N+2)%b.length]],B),i.vadd(R,R),i.vadd(B,B);let F=Ky;B.vsub(R,F);let z=Jy;F.unit(z);let Y=u.get(),V=u.get();n.vsub(R,V);let K=V.dot(z);z.scale(K,Y),Y.vadd(R,Y);let Q=u.get();if(Y.vsub(n,Q),K>0&&K*K<F.lengthSquared()&&Q.lengthSquared()<m*m){if(d)return!0;let it=this.createContactEquation(a,l,t,e,c,h);Y.vsub(i,it.rj),Y.vsub(n,it.ni),it.ni.normalize(),it.ni.scale(m,it.ri),it.rj.vadd(i,it.rj),it.rj.vsub(l.position,it.rj),it.ri.vadd(n,it.ri),it.ri.vsub(a.position,it.ri),this.result.push(it),this.createFrictionEquationsFromContact(it,this.frictionResult);for(let Et=0,$=D.length;Et!==$;Et++)u.release(D[Et]);u.release(R),u.release(B),u.release(Y),u.release(Q),u.release(V);return}u.release(R),u.release(B),u.release(Y),u.release(Q),u.release(V)}for(let N=0,R=D.length;N!==R;N++)u.release(D[N])}}}planeConvex(t,e,n,i,r,o,a,l,c,h,d){let u=rM,f=oM;f.set(0,0,1),r.vmult(f,f);let p=0,_=aM;for(let m=0;m!==e.vertices.length;m++)if(u.copy(e.vertices[m]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,_),f.dot(_)<=0){if(d)return!0;let x=this.createContactEquation(a,l,t,e,c,h),S=lM;f.scale(f.dot(_),S),u.vsub(S,S),S.vsub(n,x.ri),x.ni.copy(f),u.vsub(i,x.rj),x.ri.vadd(n,x.ri),x.ri.vsub(a.position,x.ri),x.rj.vadd(i,x.rj),x.rj.vsub(l.position,x.rj),this.result.push(x),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(x,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,d)}sphereHeightfield(t,e,n,i,r,o,a,l,c,h,d){let u=e.data,f=t.radius,p=e.elementSize,_=SM,m=MM;ce.pointToLocalFrame(i,o,n,m);let g=Math.floor((m.x-f)/p)-1,x=Math.ceil((m.x+f)/p)+1,S=Math.floor((m.y-f)/p)-1,y=Math.ceil((m.y+f)/p)+1;if(x<0||y<0||g>u.length||S>u[0].length)return;g<0&&(g=0),x<0&&(x=0),S<0&&(S=0),y<0&&(y=0),g>=u.length&&(g=u.length-1),x>=u.length&&(x=u.length-1),y>=u[0].length&&(y=u[0].length-1),S>=u[0].length&&(S=u[0].length-1);let b=[];e.getRectMinMax(g,S,x,y,b);let E=b[0],v=b[1];if(m.z-f>v||m.z+f<E)return;let M=this.result;for(let P=g;P<x;P++)for(let C=S;C<y;C++){let L=M.length,D=!1;if(e.getConvexTrianglePillar(P,C,!1),ce.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.sphereConvex(t,e.pillarConvex,n,_,r,o,a,l,t,e,d)),d&&D||(e.getConvexTrianglePillar(P,C,!0),ce.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.sphereConvex(t,e.pillarConvex,n,_,r,o,a,l,t,e,d)),d&&D))return!0;if(M.length-L>2)return}}boxHeightfield(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,d)}convexHeightfield(t,e,n,i,r,o,a,l,c,h,d){let u=e.data,f=e.elementSize,p=t.boundingSphereRadius,_=vM,m=yM,g=_M;ce.pointToLocalFrame(i,o,n,g);let x=Math.floor((g.x-p)/f)-1,S=Math.ceil((g.x+p)/f)+1,y=Math.floor((g.y-p)/f)-1,b=Math.ceil((g.y+p)/f)+1;if(S<0||b<0||x>u.length||y>u[0].length)return;x<0&&(x=0),S<0&&(S=0),y<0&&(y=0),b<0&&(b=0),x>=u.length&&(x=u.length-1),S>=u.length&&(S=u.length-1),b>=u[0].length&&(b=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);let E=[];e.getRectMinMax(x,y,S,b,E);let v=E[0],M=E[1];if(!(g.z-p>M||g.z+p<v))for(let P=x;P<S;P++)for(let C=y;C<b;C++){let L=!1;if(e.getConvexTrianglePillar(P,C,!1),ce.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,_,r,o,a,l,null,null,d,m,null)),d&&L||(e.getConvexTrianglePillar(P,C,!0),ce.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,_,r,o,a,l,null,null,d,m,null)),d&&L))return!0}}sphereParticle(t,e,n,i,r,o,a,l,c,h,d){let u=pM;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let p=this.createContactEquation(l,a,e,t,c,h);u.normalize(),p.rj.copy(u),p.rj.scale(t.radius,p.rj),p.ni.copy(u),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,l,c,h,d){let u=uM;u.set(0,0,1),a.quaternion.vmult(u,u);let f=dM;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let _=this.createContactEquation(l,a,e,t,c,h);_.ni.copy(u),_.ni.negate(_.ni),_.ri.set(0,0,0);let m=fM;u.scale(u.dot(i),m),i.vsub(m,m),_.rj.copy(m),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,d)}convexParticle(t,e,n,i,r,o,a,l,c,h,d){let u=-1,f=gM,p=xM,_=null,m=mM;if(m.copy(i),m.vsub(n,m),r.conjugate(Pf),Pf.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let g=0,x=t.faces.length;g!==x;g++){let S=[t.worldVertices[t.faces[g][0]]],y=t.worldFaceNormals[g];i.vsub(S[0],If);let b=-y.dot(If);if(_===null||Math.abs(b)<Math.abs(_)){if(d)return!0;_=b,u=g,f.copy(y)}}if(u!==-1){let g=this.createContactEquation(l,a,e,t,c,h);f.scale(_,p),p.vadd(i,p),p.vsub(n,p),g.rj.copy(p),f.negate(g.ni),g.ri.set(0,0,0);let x=g.ri,S=g.rj;x.vadd(i,x),x.vsub(l.position,x),S.vadd(n,S),S.vsub(a.position,S),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,l,c,h,d){return this.convexHeightfield(e,t,i,n,o,r,l,a,c,h,d)}particleCylinder(t,e,n,i,r,o,a,l,c,h,d){return this.convexParticle(e,t,i,n,o,r,l,a,c,h,d)}sphereTrimesh(t,e,n,i,r,o,a,l,c,h,d){let u=Ty,f=Ay,p=Ry,_=Cy,m=Py,g=Iy,x=By,S=wy,y=by,b=Fy;ce.pointToLocalFrame(i,o,n,m);let E=t.radius;x.lowerBound.set(m.x-E,m.y-E,m.z-E),x.upperBound.set(m.x+E,m.y+E,m.z+E),e.getTrianglesInAABB(x,b);let v=Ey,M=t.radius*t.radius;for(let N=0;N<b.length;N++)for(let R=0;R<3;R++)if(e.getVertex(e.indices[b[N]*3+R],v),v.vsub(m,y),y.lengthSquared()<=M){if(S.copy(v),ce.pointToWorldFrame(i,o,S,v),v.vsub(n,y),d)return!0;let B=this.createContactEquation(a,l,t,e,c,h);B.ni.copy(y),B.ni.normalize(),B.ri.copy(B.ni),B.ri.scale(t.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),B.rj.copy(v),B.rj.vsub(l.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}for(let N=0;N<b.length;N++)for(let R=0;R<3;R++){e.getVertex(e.indices[b[N]*3+R],u),e.getVertex(e.indices[b[N]*3+(R+1)%3],f),f.vsub(u,p),m.vsub(f,g);let B=g.dot(p);m.vsub(u,g);let F=g.dot(p);if(F>0&&B<0&&(m.vsub(u,g),_.copy(p),_.normalize(),F=g.dot(_),_.scale(F,g),g.vadd(u,g),g.distanceTo(m)<t.radius)){if(d)return!0;let Y=this.createContactEquation(a,l,t,e,c,h);g.vsub(m,Y.ni),Y.ni.normalize(),Y.ni.scale(t.radius,Y.ri),Y.ri.vadd(n,Y.ri),Y.ri.vsub(a.position,Y.ri),ce.pointToWorldFrame(i,o,g,g),g.vsub(l.position,Y.rj),ce.vectorToWorldFrame(o,Y.ni,Y.ni),ce.vectorToWorldFrame(o,Y.ri,Y.ri),this.result.push(Y),this.createFrictionEquationsFromContact(Y,this.frictionResult)}}let P=Ly,C=Ny,L=Dy,D=Sy;for(let N=0,R=b.length;N!==R;N++){e.getTriangleVertices(b[N],P,C,L),e.getNormal(b[N],D),m.vsub(P,g);let B=g.dot(D);if(D.scale(B,g),m.vsub(g,g),B=g.distanceTo(m),Fn.pointInTriangle(g,P,C,L)&&B<t.radius){if(d)return!0;let F=this.createContactEquation(a,l,t,e,c,h);g.vsub(m,F.ni),F.ni.normalize(),F.ni.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),ce.pointToWorldFrame(i,o,g,g),g.vsub(l.position,F.rj),ce.vectorToWorldFrame(o,F.ni,F.ni),ce.vectorToWorldFrame(o,F.ri,F.ri),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}}b.length=0}planeTrimesh(t,e,n,i,r,o,a,l,c,h,d){let u=new A,f=vy;f.set(0,0,1),r.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,u);let _=new A;_.copy(u),ce.pointToWorldFrame(i,o,_,u);let m=yy;if(u.vsub(n,m),f.dot(m)<=0){if(d)return!0;let x=this.createContactEquation(a,l,t,e,c,h);x.ni.copy(f);let S=My;f.scale(m.dot(f),S),u.vsub(S,S),x.ri.copy(S),x.ri.vsub(a.position,x.ri),x.rj.copy(u),x.rj.vsub(l.position,x.rj),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}}},Es=new A,ar=new A,lr=new A,my=new A,gy=new A,xy=new un,_y=new un,vy=new A,yy=new A,My=new A,Sy=new A,by=new A;new A;var Ey=new A,wy=new A,Ty=new A,Ay=new A,Ry=new A,Cy=new A,Py=new A,Iy=new A,Ly=new A,Ny=new A,Dy=new A,By=new wn,Fy=[],Ll=new A,Cf=new A,Oy=new A,Uy=new A,zy=new A;function ky(s,t,e){let n=null,i=s.length;for(let r=0;r!==i;r++){let o=s[r],a=Oy;s[(r+1)%i].vsub(o,a);let l=Uy;a.cross(t,l);let c=zy;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Nl=new A,Hy=new A,Gy=new A,Vy=new A,Wy=[new A,new A,new A,new A,new A,new A],Xy=new A,qy=new A,Yy=new A,Zy=new A,$y=new A,Ky=new A,Jy=new A,jy=new A,Qy=new A,tM=new A,eM=new A,nM=new A,iM=new A,sM=new A;new A;new A;var rM=new A,oM=new A,aM=new A,lM=new A,cM=new A,hM=new A,uM=new A,dM=new A,fM=new A,pM=new A,Pf=new un,mM=new A;new A;var gM=new A,If=new A,xM=new A,_M=new A,vM=new A,yM=[0],MM=new A,SM=new A,Vl=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,r=n.length,o=i.length,a=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||Lf(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||Lf(e,h)}}};function Lf(s,t){s.push((t&4294901760)>>16,t&65535)}var Uh=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,Zh=class{constructor(){this.data={keys:[]}}get(t,e){let n=Uh(t,e);return this.data[n]}set(t,e,n){let i=Uh(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=Uh(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Wl=class extends Bl{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new A,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new A,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new kh,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Wh,this.constraints=[],this.narrowphase=new Yh(this),this.collisionMatrix=new Dl,this.collisionMatrixPrevious=new Dl,this.bodyOverlapKeeper=new Vl,this.shapeOverlapKeeper=new Vl,this.contactmaterials=[],this.contactMaterialTable=new Zh,this.defaultMaterial=new Jn("default"),this.defaultContactMaterial=new pi(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof cr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Fn.ALL,n.from=t,n.to=e,n.callback=i,zh.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Fn.ANY,n.from=t,n.to=e,n.result=i,zh.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Fn.CLOSEST,n.from=t,n.to=e,n.result=i,zh.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Ht&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let r=0;r<i.length;r++){let o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Fe.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Fe.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Fe.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=AM,i=RM,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=Ht.DYNAMIC,u=-1/0,f=this.constraints,p=TM;l.length();let _=l.x,m=l.y,g=l.z,x=0;for(c&&(u=Fe.now()),x=0;x!==r;x++){let N=o[x];if(N.type===d){let R=N.force,B=N.mass;R.x+=B*_,R.y+=B*m,R.z+=B*g}}for(let N=0,R=this.subsystems.length;N!==R;N++)this.subsystems[N].update();c&&(u=Fe.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Fe.now()-u);let S=f.length;for(x=0;x!==S;x++){let N=f[x];if(!N.collideConnected)for(let R=n.length-1;R>=0;R-=1)(N.bodyA===n[R]&&N.bodyB===i[R]||N.bodyB===n[R]&&N.bodyA===i[R])&&(n.splice(R,1),i.splice(R,1))}this.collisionMatrixTick(),c&&(u=Fe.now());let y=wM,b=e.length;for(x=0;x!==b;x++)y.push(e[x]);e.length=0;let E=this.frictionEquations.length;for(x=0;x!==E;x++)p.push(this.frictionEquations[x]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,y,this.frictionEquations,p),c&&(h.narrowphase=Fe.now()-u),c&&(u=Fe.now()),x=0;x<this.frictionEquations.length;x++)a.addEquation(this.frictionEquations[x]);let v=e.length;for(let N=0;N!==v;N++){let R=e[N],B=R.bi,F=R.bj,z=R.si,Y=R.sj,V;if(B.material&&F.material?V=this.getContactMaterial(B.material,F.material)||this.defaultContactMaterial:V=this.defaultContactMaterial,V.friction,B.material&&F.material&&(B.material.friction>=0&&F.material.friction>=0&&B.material.friction*F.material.friction,B.material.restitution>=0&&F.material.restitution>=0&&(R.restitution=B.material.restitution*F.material.restitution)),a.addEquation(R),B.allowSleep&&B.type===Ht.DYNAMIC&&B.sleepState===Ht.SLEEPING&&F.sleepState===Ht.AWAKE&&F.type!==Ht.STATIC){let K=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),Q=F.sleepSpeedLimit**2;K>=Q*2&&(B.wakeUpAfterNarrowphase=!0)}if(F.allowSleep&&F.type===Ht.DYNAMIC&&F.sleepState===Ht.SLEEPING&&B.sleepState===Ht.AWAKE&&B.type!==Ht.STATIC){let K=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),Q=B.sleepSpeedLimit**2;K>=Q*2&&(F.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(B,F,!0),this.collisionMatrixPrevious.get(B,F)||(oo.body=F,oo.contact=R,B.dispatchEvent(oo),oo.body=B,F.dispatchEvent(oo)),this.bodyOverlapKeeper.set(B.id,F.id),this.shapeOverlapKeeper.set(z.id,Y.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Fe.now()-u,u=Fe.now()),x=0;x!==r;x++){let N=o[x];N.wakeUpAfterNarrowphase&&(N.wakeUp(),N.wakeUpAfterNarrowphase=!1)}for(S=f.length,x=0;x!==S;x++){let N=f[x];N.update();for(let R=0,B=N.equations.length;R!==B;R++){let F=N.equations[R];a.addEquation(F)}}a.solve(t,this),c&&(h.solve=Fe.now()-u),a.removeAllEquations();let M=Math.pow;for(x=0;x!==r;x++){let N=o[x];if(N.type&d){let R=M(1-N.linearDamping,t),B=N.velocity;B.scale(R,B);let F=N.angularVelocity;if(F){let z=M(1-N.angularDamping,t);F.scale(z,F)}}}this.dispatchEvent(EM),c&&(u=Fe.now());let C=this.stepnumber%(this.quatNormalizeSkip+1)===0,L=this.quatNormalizeFast;for(x=0;x!==r;x++)o[x].integrate(t,C,L);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Fe.now()-u),this.stepnumber+=1,this.dispatchEvent(bM);let D=!0;if(this.allowSleep)for(D=!1,x=0;x!==r;x++){let N=o[x];N.sleepTick(this.time),N.sleepState!==Ht.SLEEPING&&(D=!0)}this.hasActiveBodies=D}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Di,Bi),t){for(let r=0,o=Di.length;r<o;r+=2)ao.bodyA=this.getBodyById(Di[r]),ao.bodyB=this.getBodyById(Di[r+1]),this.dispatchEvent(ao);ao.bodyA=ao.bodyB=null}if(e){for(let r=0,o=Bi.length;r<o;r+=2)lo.bodyA=this.getBodyById(Bi[r]),lo.bodyB=this.getBodyById(Bi[r+1]),this.dispatchEvent(lo);lo.bodyA=lo.bodyB=null}Di.length=Bi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Di,Bi),n){for(let r=0,o=Di.length;r<o;r+=2){let a=this.getShapeById(Di[r]),l=this.getShapeById(Di[r+1]);Fi.shapeA=a,Fi.shapeB=l,a&&(Fi.bodyA=a.body),l&&(Fi.bodyB=l.body),this.dispatchEvent(Fi)}Fi.bodyA=Fi.bodyB=Fi.shapeA=Fi.shapeB=null}if(i){for(let r=0,o=Bi.length;r<o;r+=2){let a=this.getShapeById(Bi[r]),l=this.getShapeById(Bi[r+1]);Oi.shapeA=a,Oi.shapeB=l,a&&(Oi.bodyA=a.body),l&&(Oi.bodyB=l.body),this.dispatchEvent(Oi)}Oi.bodyA=Oi.bodyB=Oi.shapeA=Oi.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new wn;var zh=new Fn,Fe=globalThis.performance||{};if(!Fe.now){let s=Date.now();Fe.timing&&Fe.timing.navigationStart&&(s=Fe.timing.navigationStart),Fe.now=()=>Date.now()-s}new A;var bM={type:"postStep"},EM={type:"preStep"},oo={type:Ht.COLLIDE_EVENT_NAME,body:null,contact:null},wM=[],TM=[],AM=[],RM=[],Di=[],Bi=[],ao={type:"beginContact",bodyA:null,bodyB:null},lo={type:"endContact",bodyA:null,bodyB:null},Fi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Oi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var ct={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},fo=27.5,PM=5.6,kf=-12.5,IM=.08,LM=.23,NM=18,ss=1,Ts=2,jh=4,Hf=8,Gf=1/120,DM=4,Vf=.45,BM=.1,FM=.18,OM=.15,UM=3.2,Qh=-20,hr={turf:{friction:.38,restitution:.62},post:{friction:.1,restitution:.85},net:{friction:.8,restitution:.12},defender:{friction:.3,restitution:.55},gk:{friction:.35,restitution:.55}};function Xl(s,t,e){return Math.max(t,Math.min(e,s))}var ql=class{constructor(){this.world=new Wl,this.world.broadphase=new Ul(this.world),this.world.gravity.set(0,kf,0),this.world.allowSleep=!1,this.world.solver.iterations=10,this.modifiers={gravityScale:1,frictionScale:1,restitutionScale:1,curveScale:1},this.materials={ball:new Jn("ball"),turf:new Jn("turf"),post:new Jn("post"),net:new Jn("net"),defender:new Jn("defender"),gk:new Jn("gk")},this.contactMaterials={turf:new pi(this.materials.ball,this.materials.turf,{...hr.turf}),post:new pi(this.materials.ball,this.materials.post,{...hr.post}),net:new pi(this.materials.ball,this.materials.net,{...hr.net}),defender:new pi(this.materials.ball,this.materials.defender,{...hr.defender}),gk:new pi(this.materials.ball,this.materials.gk,{...hr.gk})};for(let t of Object.values(this.contactMaterials))this.world.addContactMaterial(t);this.world.defaultContactMaterial.friction=.35,this.world.defaultContactMaterial.restitution=.5,this.inFlight=!1,this.hitPost=!1,this.resolved=!1,this.shotCurve=0,this.shotAimOffset=0,this.shotDistance=0,this.feverBoost=!1,this.flightTime=0,this._simTime=0,this._lastPostTime=-1,this._pendingEvents=[],this.defenderBodies=new Map,this.gkBody=null,this._gkDims={width:1.35,height:2,depth:.95},this._buildEnvironment(),this._buildBall(),this._buildGoalkeeper(),this._onPreStep=()=>this._applyMagnusForce(),this.world.addEventListener("preStep",this._onPreStep),this.resetRun([])}_buildEnvironment(){let t=new Ht({mass:0,material:this.materials.turf,collisionFilterGroup:Ts,collisionFilterMask:ss});t.addShape(new Gl),t.quaternion.setFromEuler(-Math.PI/2,0,0),t.userData={role:"turf"},this.world.addBody(t);let e=new uo(ct.postRadius,ct.postRadius,ct.goalHeight,12),n=(d,u,f,p,_)=>{let m=new Ht({mass:0,material:this.materials.post,collisionFilterGroup:Ts,collisionFilterMask:ss});return m.addShape(p),m.position.set(d,u,f),_&&m.quaternion.setFromEuler(_[0],_[1],_[2]),m.userData={role:"post"},this.world.addBody(m),m};n(-ct.halfGoalWidth,ct.goalHeight/2,ct.goalZ,e),n(ct.halfGoalWidth,ct.goalHeight/2,ct.goalZ,e);let i=new uo(ct.postRadius,ct.postRadius,ct.halfGoalWidth*2,12);n(0,ct.goalHeight,ct.goalZ,i,[0,0,Math.PI/2]);let r=new ho(ct.postRadius);n(-ct.halfGoalWidth,ct.goalHeight,ct.goalZ,r),n(ct.halfGoalWidth,ct.goalHeight,ct.goalZ,r);let o=.125,a=(d,u,f,p,_,m)=>{let g=new Ht({mass:0,material:this.materials.net,collisionFilterGroup:Ts,collisionFilterMask:ss});g.addShape(new Ui(new A(d,u,f))),g.position.set(p,_,m),g.userData={role:"net"},this.world.addBody(g)};a(ct.halfGoalWidth+o*2,ct.goalHeight/2+o,o,0,ct.goalHeight/2,ct.goalZ-ct.goalDepth-o),a(ct.halfGoalWidth+o*2,o,ct.goalDepth/2+o,0,ct.goalHeight+o,ct.goalZ-ct.goalDepth/2),a(o,ct.goalHeight/2+o,ct.goalDepth/2+o,-ct.halfGoalWidth-o,ct.goalHeight/2,ct.goalZ-ct.goalDepth/2),a(o,ct.goalHeight/2+o,ct.goalDepth/2+o,ct.halfGoalWidth+o,ct.goalHeight/2,ct.goalZ-ct.goalDepth/2);let l=.4,c=(d,u,f,p,_,m)=>{let g=new Ht({mass:0,material:this.materials.turf,collisionFilterGroup:Ts,collisionFilterMask:ss});g.addShape(new Ui(new A(d,u,f))),g.position.set(p,_,m),g.userData={role:"board"},this.world.addBody(g)},h=Math.max(Math.abs(ct.startZ),Math.abs(ct.goalZ))+7;c(l,1.5,h,-ct.halfWidth-l,1.5,0),c(l,1.5,h,ct.halfWidth+l,1.5,0),c(ct.halfWidth+l*2,4,l,0,4,ct.goalZ-6-l),c(ct.halfWidth+l*2,2,l,0,2,ct.startZ+6+l)}_buildBall(){this.ballBody=new Ht({mass:Vf,material:this.materials.ball,linearDamping:BM,angularDamping:FM,collisionFilterGroup:ss,collisionFilterMask:Ts}),this.ballBody.addShape(new ho(ct.ballRadius)),this.ballBody.userData={role:"ball"},this.world.addBody(this.ballBody),this.ballBody.addEventListener("collide",t=>this._handleBallCollide(t))}_buildGoalkeeper(){let{width:t,height:e,depth:n}=this._gkDims;this.gkBody=new Ht({mass:0,type:Ht.KINEMATIC,material:this.materials.gk,collisionFilterGroup:0,collisionFilterMask:0}),this.gkBody.addShape(new Ui(new A(t/2,e/2,n/2))),this.gkBody.position.set(0,Qh,0),this.gkBody.userData={role:"gk"},this.world.addBody(this.gkBody)}_replaceBoxShape(t,e,n,i){for(;t.shapes.length>0;)t.removeShape(t.shapes[0]);t.addShape(new Ui(new A(e/2,n/2,i/2))),t.updateBoundingRadius()}_handleBallCollide(t){let e=t.body,n=e?.userData?.role;if(n){if(n==="post"){if(this._simTime-this._lastPostTime>=OM){this._lastPostTime=this._simTime,this.hitPost=!0;let i=t.contact?Math.abs(t.contact.getImpactVelocityAlongNormal()):0,r=Math.max(i,this.ballBody.velocity.length());this._pendingEvents.push({type:"post",speed:r})}return}!this.inFlight||this.resolved||(n==="defender"?(this.resolved=!0,this._pendingEvents.push({type:"blocked",defenderId:e.userData.defenderId})):n==="gk"&&(this.resolved=!0,this._pendingEvents.push({type:"saved"})))}}_applyMagnusForce(){if(!this.inFlight||this.resolved||this.ballBody.position.y<=ct.ballRadius+.05||Math.abs(this.shotCurve)<=.01)return;let t=this.ballBody.velocity.x,e=this.ballBody.velocity.z,n=Math.hypot(t,e);if(n<.5)return;let i=-e/n,r=t/n,o=this.shotCurve*NM*(this.feverBoost?1.35:1)*(n/fo)*Vf*this.modifiers.curveScale;this.ballBody.force.x+=i*o,this.ballBody.force.z+=r*o}_computeMissCm(t,e){let n=Math.max(0,Math.abs(t)-ct.halfGoalWidth),i=Math.max(0,e-ct.goalHeight);return Math.max(1,Math.round(Math.hypot(n,i)*100))}setModifiers({gravityScale:t=1,frictionScale:e=1,restitutionScale:n=1,curveScale:i=1}={}){this.modifiers={gravityScale:t,frictionScale:e,restitutionScale:n,curveScale:i},this.world.gravity.set(0,kf*t,0);for(let[r,o]of Object.entries(this.contactMaterials)){let a=hr[r];o.friction=Math.max(0,a.friction*e),o.restitution=Xl(a.restitution*n,0,.98)}}resetRun(t=[]){for(let e of this.defenderBodies.values())this.world.removeBody(e.body);this.defenderBodies.clear();for(let e of t)this.syncDefenderBody(e.id,e.x??0,e.z??0,e.radius??.62,e.height??1.85,e.active!==!1);this.gkBody.position.set(0,Qh,0),this.gkBody.velocity.set(0,0,0),this.gkBody.collisionFilterGroup=0,this.gkBody.collisionFilterMask=0,this.gkBody.updateAABB(),this.ballBody.position.set(0,ct.ballRadius,ct.startZ-1.2),this.ballBody.velocity.set(0,0,0),this.ballBody.angularVelocity.set(0,0,0),this.ballBody.force.set(0,0,0),this.ballBody.torque.set(0,0,0),this.ballBody.quaternion.set(0,0,0,1),this.ballBody.collisionFilterMask=Ts,this.ballBody.updateAABB(),this.ballBody.wakeUp(),this.inFlight=!1,this.hitPost=!1,this.resolved=!1,this.shotCurve=0,this.shotAimOffset=0,this.shotDistance=0,this.feverBoost=!1,this.flightTime=0,this._lastPostTime=-1,this._pendingEvents=[]}setBallDribbleTarget(t,e,n=1/60){if(this.inFlight)return;let i=Math.max(n,Gf),r=t-this.ballBody.position.x,o=e-this.ballBody.position.z,a=Math.max(i,.065),l=r/a,c=o/a,h=24,d=Math.hypot(l,c);if(d>h){let u=h/d;l*=u,c*=u}this.ballBody.velocity.x=l,this.ballBody.velocity.z=c,this.ballBody.position.y<ct.ballRadius&&(this.ballBody.position.y=ct.ballRadius,this.ballBody.velocity.y=Math.max(0,this.ballBody.velocity.y)),this.ballBody.angularVelocity.set(c/ct.ballRadius,0,-l/ct.ballRadius),this.ballBody.wakeUp()}shootFixedPower(t,e=0,n=!1,i=0,r=0){let o=Number.isFinite(i)?i:0,a=Xl(Number.isFinite(e)?e:0,-1,1),l=Xl(Number.isFinite(r)?r:0,-1,1),c=o-l*LM,h=-Math.sin(c),d=-Math.cos(c);this.inFlight=!0,this.resolved=!1,this.hitPost=!1,this.shotCurve=a,this.shotAimOffset=l,this.feverBoost=!!n,this.shotDistance=Math.hypot(t.x,Math.max(0,t.z-ct.goalZ)),this.flightTime=0,this._lastPostTime=-1,this._pendingEvents=[],this.ballBody.collisionFilterMask=Ts|jh|Hf,this.ballBody.position.set(t.x+h*.9,ct.ballRadius+.06,t.z+d*.9),this.ballBody.force.set(0,0,0),this.ballBody.torque.set(0,0,0);let u=c+a*IM,f=-Math.sin(u)*fo,p=PM,_=-Math.cos(u)*fo;this.ballBody.velocity.set(f,p,_),this.ballBody.angularVelocity.set(0,-a*18,0),this.ballBody.updateAABB(),this.ballBody.wakeUp()}syncDefenderBody(t,e,n,i=.62,r=1.85,o=!0){let a=i*2.05,l=.9,c=this.defenderBodies.get(t);if(c)(Math.abs(c.width-a)>.01||Math.abs(c.height-r)>.01)&&(this._replaceBoxShape(c.body,a,r,l),c.width=a,c.height=r,c.depth=l);else{let h=new Ht({mass:0,type:Ht.KINEMATIC,material:this.materials.defender,collisionFilterGroup:o?jh:0,collisionFilterMask:o?ss:0});h.addShape(new Ui(new A(a/2,r/2,l/2))),h.userData={role:"defender",defenderId:t},this.world.addBody(h),c={body:h,width:a,height:r,depth:l},this.defenderBodies.set(t,c)}o?(c.body.position.set(e,r/2,n),c.body.collisionFilterGroup=jh,c.body.collisionFilterMask=ss):(c.body.position.set(e,Qh,n),c.body.collisionFilterGroup=0,c.body.collisionFilterMask=0),c.body.velocity.set(0,0,0),c.body.updateAABB()}syncGoalkeeperBody(t,e,n,i=1.35,r=2){(Math.abs(this._gkDims.width-i)>.01||Math.abs(this._gkDims.height-r)>.01)&&(this._replaceBoxShape(this.gkBody,i,r,.95),this._gkDims={width:i,height:r,depth:.95}),this.gkBody.position.set(t,e,n),this.gkBody.velocity.set(0,0,0),this.gkBody.collisionFilterGroup=Hf,this.gkBody.collisionFilterMask=ss,this.gkBody.updateAABB()}step(t){let e=Xl(Number.isFinite(t)?t:0,0,.1);this._pendingEvents=[],e>0&&(this.world.step(Gf,e,DM),this._simTime+=e,this.inFlight&&!this.resolved&&(this.flightTime+=e));let n=this._pendingEvents;if(this._pendingEvents=[],this.inFlight&&!this.resolved){let i=this.ballBody.position,r=this.ballBody.velocity,o=i.z<ct.goalZ-ct.ballRadius*.4,a=Math.abs(i.x)<ct.halfGoalWidth-ct.ballRadius*.1,l=i.y<ct.goalHeight-ct.ballRadius*.1;if(o&&a&&l){this.resolved=!0;let c=i.x,h=i.y,d=Math.abs(c)>ct.halfGoalWidth-1.35&&h>ct.goalHeight-1.15;n.push({type:"goal",meta:{distance:this.shotDistance,curve:this.shotCurve,aimOffset:this.shotAimOffset,topCorner:d,postAndIn:this.hitPost,impactX:c,impactY:h}})}else i.z<ct.goalZ-.55?(this.resolved=!0,n.push({type:this.hitPost?"post_miss":"wide",missCm:this._computeMissCm(i.x,i.y)})):this.hitPost&&r.z>.5&&i.z>ct.goalZ+.2?(this.resolved=!0,n.push({type:"post_miss",missCm:this._computeMissCm(i.x,i.y)})):this.flightTime>UM&&(this.resolved=!0,n.push({type:"wide",missCm:100}))}return n}getBallTransform(){let t=this.ballBody.position,e=this.ballBody.quaternion,n=this.ballBody.velocity;return{pos:{x:t.x,y:t.y,z:t.z},quat:{x:e.x,y:e.y,z:e.z,w:e.w},vel:{x:n.x,y:n.y,z:n.z},spinY:this.shotCurve,inFlight:this.inFlight}}};var po={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,ballRadius:.34},tu={PRESSER:{color:"#ef4444"},MARKER:{color:"#f97316"},BLOCKER:{color:"#a855f7"},GK:{color:"#facc15"}};function xe(s,t,e){return Math.max(t,Math.min(e,s))}function zM(s,t,e,n,i,r){let o=i-e,a=r-n,l=o*o+a*a;if(l<1e-8)return Math.hypot(s-e,t-n);let c=xe(((s-e)*o+(t-n)*a)/l,0,1);return Math.hypot(s-(e+o*c),t-(n+a*c))}var Yl=class{constructor(t=po){this.pitch={...po,...t},this.wave=1,this.isSpecialWave=null,this.isShotLab=!1,this.labTime=0,this.defenders=[],this.gk=null,this.spawnWave(1)}_makeDefender(t,e,n,i,r,o=null){return{id:t,role:e,number:n,color:tu[e].color,x:i,y:0,z:r,vx:0,vz:0,facing:0,active:!1,warning:!1,beaten:!1,stunTimer:0,stunVelX:0,runCycle:0,wallOffsetX:o}}_snapshotDefender(t){return{id:t.id,role:t.role,number:t.number,color:t.color,x:t.x,y:t.y,z:t.z,vx:t.vx,vz:t.vz,facing:t.facing,active:t.active,warning:t.warning,beaten:t.beaten,stunTimer:t.stunTimer,stunVelX:t.stunVelX,runCycle:t.runCycle}}spawnWave(t=1){if(this.wave=Math.max(1,Math.floor(t)),this.isShotLab=!1,this.labTime=0,this.wave%3===0?this.isSpecialWave=this.wave/3%2===1?"GOLDEN":"WALL":this.isSpecialWave=null,this.isSpecialWave==="WALL"){let e=[-2.2,-.75,.75,2.2],n=[3,4,5,6];this.defenders=e.map((i,r)=>this._makeDefender(`def-wall-${r+1}`,"BLOCKER",n[r],i,-13,i))}else this.wave===1?this.defenders=[this._makeDefender("def-1","PRESSER",4,.4,16),this._makeDefender("def-2","MARKER",5,-1.6,2),this._makeDefender("def-3","BLOCKER",6,.8,-11)]:this.wave===2?this.defenders=[this._makeDefender("def-1","PRESSER",4,.5,18),this._makeDefender("def-2","MARKER",5,-1.8,6),this._makeDefender("def-3","PRESSER",3,2,-4),this._makeDefender("def-4","BLOCKER",6,-.6,-15)]:this.wave<5?this.defenders=[this._makeDefender("def-1","PRESSER",4,-.6,20),this._makeDefender("def-2","MARKER",5,1.8,11),this._makeDefender("def-3","PRESSER",3,-2,2),this._makeDefender("def-4","MARKER",2,1.2,-7),this._makeDefender("def-5","BLOCKER",6,-.5,-16)]:this.defenders=[this._makeDefender("def-1","PRESSER",4,-.8,20),this._makeDefender("def-2","MARKER",5,2.1,13),this._makeDefender("def-3","PRESSER",3,-2.2,6),this._makeDefender("def-4","MARKER",2,1.6,-1),this._makeDefender("def-5","PRESSER",8,-1.5,-9),this._makeDefender("def-6","BLOCKER",6,.4,-16)];return this.gk={id:"gk-1",role:"GK",number:1,color:tu.GK.color,x:0,y:0,z:this.pitch.goalZ+1.8,vx:0,vz:0,facing:0,diveDir:0,diveProgress:0,reactionTimer:0,reacting:!1,rushActive:!1,diveSpeed:7.2,startDiveX:0,targetDiveX:0,beaten:!1,stunTimer:0,runCycle:0},{defenders:this.getDefenders(),goalkeeper:this.getGoalkeeper(),isSpecialWave:this.isSpecialWave}}spawnShotLab({strikerX:t=0,distance:e=20,defenderMode:n="SWAY"}={}){this.isShotLab=!0,this.isSpecialWave=null,this.labTime=0,this.wave=2;let i=xe(Number.isFinite(t)?t:0,-8.5,8.5),r=xe(this.pitch.goalZ+(Number.isFinite(e)?e:20),this.pitch.goalZ+10,this.pitch.startZ);if(n==="NONE")this.defenders=[];else{let o=Math.min(.65,5.8/Math.max(6,r-this.pitch.goalZ)),a=i*(1-o),l=r+(this.pitch.goalZ-r)*o,c=n==="STATIC",h=c?xe(a+.65,-4.5,4.5):a,d=c?h:xe(a,-5.5,5.5),u=this._makeDefender("lab-blocker-1","BLOCKER",6,d,l);u.labMode=c?"STATIC":"SWAY",u.labBaseX=h,u.labAmp=c?0:2.35,u.facing=Math.atan2(i-d,r-l),this.defenders=[u]}return this.gk={id:"gk-1",role:"GK",number:1,color:tu.GK.color,x:0,y:0,z:this.pitch.goalZ+1.8,vx:0,vz:0,facing:0,diveDir:0,diveProgress:0,reactionTimer:0,reacting:!1,rushActive:!1,diveSpeed:7.8,startDiveX:0,targetDiveX:0,beaten:!1,stunTimer:0,runCycle:0},{defenders:this.getDefenders(),goalkeeper:this.getGoalkeeper(),isSpecialWave:null}}applyPhantomStun(t,e,n=1){let i=this.defenders.filter(h=>h.beaten||h.z>=e?!1:Math.hypot(h.x-t,h.z-e)<=8.5);if(i.length===0)return[];let r=i.filter(h=>h.role==="BLOCKER"),o=r.length>0?r:i,a=o[0],l=Math.hypot(a.x-t,a.z-e);for(let h=1;h<o.length;h+=1){let d=Math.hypot(o[h].x-t,o[h].z-e);d<l&&(l=d,a=o[h])}let c=n<0?1:-1;return a.stunTimer=1.15,a.stunVelX=c*6.6,a.active=!1,a.warning=!1,[a.id]}onShotFired(t,e,n=0,i=27.5,r=0,o=0){let a=Number.isFinite(r)?r:0,l=xe(Number.isFinite(o)?o:0,-1,1),c=Number.isFinite(n)?n:0,h=Math.max(8,Number.isFinite(i)?i:27.5),u=a-l*.23+c*.08,f=-Math.sin(u)*h,p=-Math.cos(u)*h,_=this.pitch.goalZ+1.8,m=Math.max(.05,(_-e)/Math.min(-1,p)),g=Math.hypot(f,p),x=g>1e-6?-p/g:1,S=c*18,y=t+f*m+.5*S*.78*x*m*m;this.gk.reactionTimer=this.isShotLab?.16:Math.max(.11,.18-(this.wave-1)*.015),this.gk.diveSpeed=this.isShotLab?7.8:Math.min(9.4,7.2+(this.wave-1)*.4),this.gk.startDiveX=this.gk.x,this.gk.targetDiveX=xe(y,-3.5,3.5),this.gk.diveDir=Math.sign(this.gk.targetDiveX-this.gk.x),this.gk.diveProgress=0,this.gk.reacting=!0,this.gk.rushActive=!1}update(t,e,n=!1,i=null){let r=[];if(t<=0)return r;let o=-this.pitch.halfWidth+.8,a=this.pitch.halfWidth-.8,l=this.pitch.goalZ+2.5,c=this.pitch.startZ+4,h=e.skill==="MARSEILLE"&&e.elapsed-e.lastSkillTime<=.25;this.isShotLab&&(this.labTime+=t);for(let d of this.defenders){if(d.stunTimer>0)d.stunTimer=Math.max(0,d.stunTimer-t),d.active=!1,d.warning=!1,d.x=xe(d.x+d.stunVelX*t,o,a),d.vx=d.stunVelX,d.vz=0,d.stunVelX*=Math.exp(-2.6*t);else if(this.isShotLab)if(d.labMode==="SWAY"){let u=xe(d.labBaseX+Math.sin(this.labTime*1.65)*d.labAmp,-5.5,5.5);d.vx=(u-d.x)/Math.max(t,1e-4),d.x=u,d.vz=0,d.facing=Math.atan2(e.x-d.x,e.z-d.z),d.runCycle+=Math.abs(d.vx)*t*.9}else d.labMode==="STATIC"&&(d.vx=0,d.vz=0,d.facing=Math.atan2(e.x-d.x,e.z-d.z));else if(d.beaten){d.active=!1,d.warning=!1,d.vx*=Math.exp(-5*t),d.vz*=Math.exp(-5*t),d.x=xe(d.x+d.vx*t,o,a),d.z=xe(d.z+d.vz*t,l,c);continue}else if(!n&&!e.hasShot){let u=e.z-d.z,f=e.x-d.x,p=Math.hypot(f,u);if(d.role==="PRESSER")if(d.active=u<15&&u>-1,d.warning=d.active&&p<6.5,d.active){let _=4+this.wave*.25;d.vx=xe(f*3.5,-2.8,2.8),d.vz=u>0?Math.min(_,Math.max(1.5,u*2.5)):0,d.facing=Math.atan2(f,u),d.runCycle+=Math.hypot(d.vx,d.vz)*t*.95}else d.vx=0,d.vz=0;else if(d.role==="MARKER")d.active=u<16&&u>-1,d.warning=p<5,d.active?(d.vx=xe(f*6,-5.4,5.4),d.vz=p<14&&u>0?2.4+this.wave*.18:0,d.facing=Math.atan2(f,u),d.runCycle+=Math.hypot(d.vx,d.vz)*t*.95):(d.vx=0,d.vz=0);else if(d.role==="BLOCKER"){d.active=u<22&&u>-1,d.warning=p<5.5;let _=d.wallOffsetX!==null,m=_?xe(e.x*.35+d.wallOffsetX,-7.5,7.5):e.x*.72,g=_?3.2:4.2;d.vx=xe((m-d.x)*4.5,-g,g),!_&&d.z>-18&&u<18?d.vz=-Math.min(2.3,(d.z+18)*1.4):d.vz=0,d.facing=Math.atan2(f,u),d.runCycle+=Math.hypot(d.vx,d.vz)*t*.9}d.x=xe(d.x+d.vx*t,o,a),d.z=xe(d.z+d.vz*t,l,c)}else d.warning=!1,d.vx*=Math.exp(-6*t),d.vz*=Math.exp(-6*t);if(!this.isShotLab&&!e.hasShot&&!d.beaten)if(e.z<d.z-.85){d.beaten=!0,d.active=!1,d.warning=!1;let u=e.elapsed-e.lastSkillTime<=.45&&e.lastSkillType!=="NONE",f=Math.abs(e.x-d.x)<1.35;r.push({type:"dodged",defender:this._snapshotDefender(d),perfectTiming:u,closeShave:f,skill:e.lastSkillType})}else d.stunTimer<=0&&!(d.role==="PRESSER"&&(e.skill==="CUT"||e.skill==="MARSEILLE")||d.role==="MARKER"&&e.skill==="MARSEILLE"||d.role==="BLOCKER"&&h)&&Math.hypot(e.x-d.x,e.z-d.z)<1.05&&r.push({type:"tackled",defender:this._snapshotDefender(d)})}return this._updateGoalkeeper(t,e,n,i,r),r}_updateGoalkeeper(t,e,n,i,r){let o=this.gk,a=this.pitch.goalZ+1.8;if(!n){let h=e.x-o.x,d=e.z-o.z;if(o.facing=Math.atan2(h,d),!this.isShotLab&&!e.hasShot&&e.z-this.pitch.goalZ<8.5){o.rushActive=!0;let u=Math.hypot(h,d);u>.01&&(o.vx=h/u*5.8,o.vz=d/u*5.8,o.x=xe(o.x+o.vx*t,-3.6,3.6),o.z=xe(o.z+o.vz*t,a,this.pitch.goalZ+9),o.runCycle+=5.8*t*.95),Math.hypot(e.x-o.x,e.z-o.z)<1.05&&r.push({type:"tackled",defender:this.getGoalkeeper()})}else{o.rushActive=!1;let u=xe(e.x*.45,-2.6,2.6),f=xe((u-o.x)*5,-4.5,4.5);o.vx=f,o.vz=xe((a-o.z)*4,-4,4),o.x=xe(o.x+o.vx*t,-2.6,2.6),o.z=o.z+o.vz*t,o.runCycle+=Math.abs(o.vx)*t*.8}return}if(o.rushActive=!1,o.reactionTimer>0){o.reactionTimer=Math.max(0,o.reactionTimer-t),o.vx=0,o.vz=0,i&&(o.facing=Math.atan2(i.x-o.x,i.z-o.z));return}let l=o.targetDiveX-o.x;if(Math.abs(l)>.01){let h=Math.sign(l)*Math.min(Math.abs(l),o.diveSpeed*t);o.x=xe(o.x+h,-3.5,3.5),o.vx=h/t,o.diveDir=Math.sign(l)}else o.vx=0;let c=Math.abs(o.targetDiveX-o.startDiveX);c>.15?o.diveProgress=xe(Math.abs(o.x-o.startDiveX)/c,0,1):o.diveProgress=xe(o.diveProgress+t*3,0,1)}getDefenders(){return this.defenders.map(t=>this._snapshotDefender(t))}getGoalkeeper(){let t=this.gk;return{id:t.id,role:"GK",number:1,color:t.color,x:t.x,y:t.y,z:t.z,facing:t.facing,diveDir:t.diveDir,diveProgress:t.diveProgress,rushActive:t.rushActive,beaten:!1,stunTimer:0,runCycle:t.runCycle}}getLaneTelemetry(t,e){let n=0,i=[];for(let o of this.defenders)!o.beaten&&o.z<e&&(n+=1,o.stunTimer<=0&&i.push(o));let r=o=>{for(let a of i)if(zM(a.x,a.z,t,e,o,this.pitch.goalZ)<=1.15)return!1;return!0};return{defendersAhead:n,distanceToGoal:Math.round(Math.hypot(t,Math.max(0,e-this.pitch.goalZ))*10)/10,openAngles:{left:r(-2.4),center:r(0),right:r(2.4)}}}};function jn(s,t,e){return Math.max(t,Math.min(e,s))}function eu(s){return s<0?-1:1}var Zl=class{constructor(t=po){this.pitch={...po,...t},this.reset(1)}reset(t=1){let e=Math.max(1,Math.floor(t));this.wave=e,this.x=0,this.z=this.pitch.startZ,this.baseSpeed=8.2+Math.min(1.4,(e-1)*.25),this.vx=0,this.vz=-this.baseSpeed,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,this.skillDir=1,this.targetX=0,this.hasShot=!1,this.runCycle=0,this.lastSkillTime=-99,this.lastSkillType="NONE",this.elapsed=0,this.facingYaw=0,this.shotLabStationary=!1}setupShotLabSpot({x:t=0,distance:e=20,gkX:n=0}={}){this.shotLabStationary=!0,this.hasShot=!1,this.x=jn(Number.isFinite(t)?t:0,-8.5,8.5),this.targetX=this.x,this.z=jn(this.pitch.goalZ+(Number.isFinite(e)?e:20),this.pitch.goalZ+10,this.pitch.startZ),this.vx=0,this.vz=0,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,this.lastSkillTime=-99,this.lastSkillType="NONE",this.elapsed=0;let i=jn((Number.isFinite(n)?n:0)*.3,-1.8,1.8);this.facingYaw=Math.atan2(this.x-i,Math.max(4.5,this.z-this.pitch.goalZ))}triggerGesture(t,e=null){if(!t||this.hasShot)return{accepted:!1,skill:this.skill,stunnedIds:[]};switch(t.type){case"CUT":{let n=eu(t.direction??1);return this.targetX=jn(this.x+n*3.1,-8.5,8.5),this.skill="CUT",this.skillDuration=.28,this.skillTimer=.28,this.skillDir=n,this.lastSkillTime=this.elapsed,this.lastSkillType="CUT",{accepted:!0,skill:"CUT",stunnedIds:[]}}case"MARSEILLE_TURN":{let n=eu(t.spinDir??t.direction??1);return this.skill="MARSEILLE",this.skillDuration=.48,this.skillTimer=.48,this.skillDir=n,this.targetX=jn(this.x+n*1.6,-8.5,8.5),this.lastSkillTime=this.elapsed,this.lastSkillType="MARSEILLE",{accepted:!0,skill:"MARSEILLE",stunnedIds:[]}}case"PHANTOM_DRIBBLE":{let n=eu(t.firstDir??t.direction??1);return this.skill="PHANTOM",this.skillDuration=.46,this.skillTimer=.46,this.skillDir=n,this.targetX=jn(this.x+n*1.4,-8.5,8.5),this.lastSkillTime=this.elapsed,this.lastSkillType="PHANTOM",{accepted:!0,skill:"PHANTOM",stunnedIds:e?.applyPhantomStun?e.applyPhantomStun(this.x,this.z,n):[]}}case"SHOOT":return this.hasShot=!0,this.vx=0,this.vz=0,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,{accepted:!0,skill:"SHOOT",stunnedIds:[],curve:t.curve??0,aimYaw:this.facingYaw,aimOffset:t.aimOffset??0,shotStyle:t.shotStyle??"ANGLE_CURL",originPos:{x:this.x,y:0,z:this.z}};default:return{accepted:!1,skill:this.skill,stunnedIds:[]}}}update(t,e=0){if(t<=0)return;if(this.elapsed+=t,this.hasShot){this.vx=0,this.vz=0;return}let n=this.x,i=this.z;if(!this.shotLabStationary){let u=1;this.skill==="MARSEILLE"?u=.78:this.skill==="PHANTOM"&&(u=.8);let f=this.baseSpeed*u,p=this.pitch.goalZ+2.2;this.z=Math.max(p,this.z-f*t),this.z<-14&&this.skill!=="CUT"&&(this.targetX*=Math.exp(-.28*t))}let r=this.skill==="CUT"?14:9.5,o=1-Math.exp(-r*t),a=this.pitch.halfWidth-1;this.x=jn(this.x+(this.targetX-this.x)*o,-a,a);let l=this.skillDuration>0?jn(1-this.skillTimer/this.skillDuration,0,1):0,c=jn((Number.isFinite(e)?e:0)*.3,-1.8,1.8),h=Math.atan2(this.x-c,Math.max(4.5,this.z-this.pitch.goalZ)),d=this.skill==="CUT"?h-this.skillDir*.14*Math.sin(l*Math.PI):h;this.facingYaw+=(d-this.facingYaw)*(1-Math.exp(-8.5*t)),this.vx=(this.x-n)/t,this.vz=this.shotLabStationary?0:(this.z-i)/t,this.runCycle+=this.shotLabStationary?Math.abs(this.vx)*t*.8:Math.abs(this.vz)*t*.9,this.skillTimer>0&&(this.skillTimer=Math.max(0,this.skillTimer-t),this.skillTimer===0&&(this.skill="NONE",this.skillDuration=0))}getBallDribbleTarget(){let t=this.skillDuration>0?jn(1-this.skillTimer/this.skillDuration,0,1):0,e=0,n=1.32;this.skill==="CUT"?e=this.skillDir*.28*Math.sin(t*Math.PI):this.skill==="PHANTOM"?e=this.skillDir*.34*Math.sin(t*Math.PI*2):this.skill==="MARSEILLE"&&(e=this.skillDir*.16*Math.sin(t*Math.PI*2),n=1.12);let i=-Math.sin(this.facingYaw),r=-Math.cos(this.facingYaw),o=Math.cos(this.facingYaw),a=-Math.sin(this.facingYaw);return{x:this.x+i*n+o*e,z:this.z+r*n+a*e}}getState(){return{x:this.x,z:this.z,vx:this.vx,vz:this.vz,facingYaw:this.facingYaw,skill:this.skill,skillProgress:this.skillDuration>0?jn(1-this.skillTimer/this.skillDuration,0,1):0,skillDir:this.skillDir,hasShot:this.hasShot,runCycle:this.runCycle,lastSkillTime:this.lastSkillTime,lastSkillType:this.lastSkillType,elapsed:this.elapsed}}};var mn={CUT:120,MARSEILLE:220,PHANTOM:280,PERFECT_TIMING:150,CLOSE_SHAVE:150,GOAL_BASE:500,DEFENDER_THREADED:180,CURVE_GOAL:250,TOP_CORNER:300,POST_AND_IN:400},Wf="striker_pov_leaderboard_v1",Xf=10;function kM(s){if(s&&typeof s.getItem=="function")return s;try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{return null}return null}function qf(s){return{name:((s?.name?String(s.name).trim():"")||"PLAYER").slice(0,20),score:Math.max(0,Math.round(Number(s?.score)||0)),wave:Math.max(1,Math.floor(Number(s?.wave)||1)),maxCombo:Math.max(0,Math.floor(Number(s?.maxCombo)||0)),longestGoal:Math.max(0,Math.round((Number(s?.longestGoal)||0)*10)/10),date:s?.date||new Date().toISOString()}}var mo=class{constructor(t=null){this._storage=kM(t),this._memoryEntries=[],this._entries=this._load()}_load(){if(!this._storage)return this._memoryEntries.map(t=>({...t}));try{let t=this._storage.getItem(Wf);if(!t)return[];let e=JSON.parse(t);return Array.isArray(e)?e.map(qf).sort((n,i)=>i.score-n.score||i.wave-n.wave).slice(0,Xf):[]}catch{return[]}}_save(){if(!this._storage){this._memoryEntries=this._entries.map(t=>({...t}));return}try{this._storage.setItem(Wf,JSON.stringify(this._entries))}catch{this._memoryEntries=this._entries.map(t=>({...t}))}}getEntries(){return this._entries.map(t=>({...t}))}addEntry(t){let e=this._entries.length>0?this._entries[0].score:0,n=this._entries.length>0,i=qf(t),o=[...this._entries,i].sort((h,d)=>d.score-h.score||d.wave-h.wave).slice(0,Xf);this._entries=o,this._save();let a=o.indexOf(i),l=a>=0?a+1:null,c=l===1&&(n?i.score>e:i.score>0);return{rank:l,isNewBest:c,entries:this.getEntries()}}getTargetToBeat(t=0){if(this._entries.length===0)return null;let e=this._entries[0];if(t>e.score)return{targetName:e.name,targetScore:e.score,diff:t-e.score,isLeading:!0};let n=e;for(let i=this._entries.length-1;i>=0;i-=1)if(this._entries[i].score>=t){n=this._entries[i];break}return{targetName:n.name,targetScore:n.score,diff:Math.max(0,n.score-t),isLeading:!1}}},$l=class{constructor(t=null){this.leaderboard=t||new mo,this.maxHearts=3,this.startNewGame("STRIKER")}startNewGame(t="STRIKER"){let e=t?String(t).trim():"";this.playerName=e||"STRIKER",this.hearts=this.maxHearts,this.wave=1,this.score=0,this.comboCount=0,this.maxCombo=0,this.comboMultiplier=1,this.inZone=!1,this.longestGoal=0,this.goalsScored=0,this.skillsLanded=0,this.passedRecordMidRun=!1,this.lastMissReason=null;let n=this.leaderboard.getEntries();return this._initialRecordScore=n.length>0?n[0].score:0,this.getSnapshot()}startNextWave(){return this.getSnapshot()}_checkBeatRecordNow(){return!this.passedRecordMidRun&&this._initialRecordScore>0&&this.score>this._initialRecordScore?(this.passedRecordMidRun=!0,!0):!1}recordDodge({skill:t="NONE",perfectTiming:e=!1,closeShave:n=!1}={}){let i=[],r=0;if(t&&Object.prototype.hasOwnProperty.call(mn,t)){let d=mn[t];r+=d,i.push({label:t,points:d}),this.skillsLanded+=1}e&&(r+=mn.PERFECT_TIMING,i.push({label:"PERFECT_TIMING",points:mn.PERFECT_TIMING})),n&&(r+=mn.CLOSE_SHAVE,i.push({label:"CLOSE_SHAVE",points:mn.CLOSE_SHAVE}));let o=this.inZone?2:1,a=Math.round(r*this.comboMultiplier*o);this.score+=a,this.comboCount+=1,this.comboCount>this.maxCombo&&(this.maxCombo=this.comboCount),this.comboMultiplier=Math.min(4,1+Math.floor(this.comboCount)*.5);let l=this.inZone;this.comboCount>=3&&(this.inZone=!0);let c=!l&&this.inZone,h=this._checkBeatRecordNow();return{points:a,breakdown:i,comboCount:this.comboCount,comboMultiplier:this.comboMultiplier,inZone:this.inZone,enteredZone:c,beatRecordNow:h}}recordGoal({distance:t=0,defendersAheadAtShot:e=0,curve:n=0,topCorner:i=!1,postAndIn:r=!1,isSpecialWave:o=null}={}){let a=Math.max(0,Number(t)||0),l=[{label:"GOAL_BASE",points:mn.GOAL_BASE}],c=mn.GOAL_BASE,h=a>18?Math.round((a-18)*30):0;h>0&&(c+=h,l.push({label:"LONG_RANGE",points:h}));let d=Math.max(0,Math.floor(e))*mn.DEFENDER_THREADED;d>0&&(c+=d,l.push({label:"DEFENDER_THREADED",points:d}));let u=Math.abs(n)>.2?mn.CURVE_GOAL:0;u>0&&(c+=u,l.push({label:"CURVE_GOAL",points:u})),i&&(c+=mn.TOP_CORNER,l.push({label:"TOP_CORNER",points:mn.TOP_CORNER})),r&&(c+=mn.POST_AND_IN,l.push({label:"POST_AND_IN",points:mn.POST_AND_IN}));let f=o==="WALL"?2:1,p=this.inZone?2:1,_=this.comboMultiplier*p*f,m=Math.round(c*_);this.score+=m,this.goalsScored+=1,this.longestGoal=Math.max(this.longestGoal,Math.round(a*10)/10);let g=!1;o==="GOLDEN"&&this.hearts<this.maxHearts&&(this.hearts+=1,g=!0),this.wave+=1;let x=this._checkBeatRecordNow();return{points:m,basePoints:c,totalMultiplier:_,waveMult:f,zoneMult:p,breakdown:l,healedHeart:g,hearts:this.hearts,wave:this.wave,score:this.score,beatRecordNow:x}}recordMiss(t="MISS"){return this.hearts=Math.max(0,this.hearts-1),this.comboCount=0,this.comboMultiplier=1,this.inZone=!1,this.lastMissReason=t,{hearts:this.hearts,gameOver:this.hearts===0,reason:t}}finalizeGame(){let t={name:this.playerName,score:this.score,wave:this.wave,maxCombo:this.maxCombo,longestGoal:this.longestGoal,goalsScored:this.goalsScored,skillsLanded:this.skillsLanded},e=this.leaderboard.addEntry({name:this.playerName,score:this.score,wave:this.wave,maxCombo:this.maxCombo,longestGoal:this.longestGoal});return{rank:e.rank,isNewBest:e.isNewBest,entries:e.entries,summary:t}}getSnapshot(){return{playerName:this.playerName,hearts:this.hearts,maxHearts:this.maxHearts,wave:this.wave,score:this.score,comboCount:this.comboCount,maxCombo:this.maxCombo,comboMultiplier:this.comboMultiplier,inZone:this.inZone,longestGoal:this.longestGoal,goalsScored:this.goalsScored,skillsLanded:this.skillsLanded,passedRecordMidRun:this.passedRecordMidRun,targetToBeat:this.leaderboard.getTargetToBeat(this.score)}}};var Yf={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},Kl=Math.PI/180,HM=1.66,GM=68,VM=-11.2*Kl,nu=.82,iu=8*Kl,Jl=class{constructor(t,e,n=Yf){this.camera=t,this.scene=e,this.pitch={...Yf,...n},this.baseHeight=HM,this.baseFov=GM,this.basePitch=VM,this.camera.rotation.order="YXZ",this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.rigGroup=new ue,this.rigGroup.name="FirstPersonCleatsRig";let i=Zf("left"),r=Zf("right");this.leftFoot=i.group,this.rightFoot=r.group,this._leftAccentMats=i.accentMats,this._rightAccentMats=r.accentMats,this.leftFoot.position.set(-.32,0,-.6),this.rightFoot.position.set(.32,0,-.6),this.rigGroup.add(this.leftFoot,this.rightFoot),this.scene.add(this.rigGroup),this._leftShadow=$f(),this._rightShadow=$f(),this.rigGroup.add(this._leftShadow,this._rightShadow),this._time=0,this._runCycle=0,this._shake=0,this._fovPunch=0,this._currentFov=this.baseFov,this._currentRoll=0,this._currentYaw=0,this._currentPitch=this.basePitch,this._currentCamPos=new H(0,this.baseHeight,this.pitch.startZ+nu),this._currentLook=new H(0,.72,this.pitch.startZ-14),this._desiredCamPos=new H,this._desiredLook=new H,this._tmpForward=new H,this._euler=new Xn(0,0,0,"YXZ"),this._lookMatrix=new me,this._lookQuat=new dn,this._up=new H(0,1,0),this._lastSkill=null,this._skillElapsed=0,this._skillDir=1,this._lastHasShot=!1,this._kickElapsed=-1,this._kickSide=1,this._lastMode="TITLE",this._zoneGlow=0,this._hasSnapped=!1}addShake(t=.25){let e=Number.isFinite(t)?Math.max(0,t):.25;this._shake=Math.min(1,Math.max(this._shake,e)+e*.25)}triggerFovPunch(t=8){let e=Number.isFinite(t)?t:8;this._fovPunch=Math.min(16,Math.max(-8,Math.max(this._fovPunch,e)))}reset(){this._shake=0,this._fovPunch=0,this._currentRoll=0,this._currentYaw=0,this._currentPitch=this.basePitch,this._lastSkill=null,this._skillElapsed=0,this._lastHasShot=!1,this._kickElapsed=-1,this._hasSnapped=!1}update(t,e={},n=null,i="DRIBBLE",r=!1){let o=Math.min(Math.max(t||0,0),.05);this._time+=o;let a=e.pos?.x??e.x??0,l=e.pos?.y??e.y??0,c=e.pos?.z??e.z??this.pitch.startZ,h=e.vel?.x??e.vx??0,d=e.vel?.z??e.vz??-7.5,u=e.speed??Math.hypot(h,d),f=ne.clamp(u/9.5,0,1.35);Number.isFinite(e.runCycle)?this._runCycle=e.runCycle:i==="DRIBBLE"&&(this._runCycle+=o*Math.max(2.2,u*1.12));let p=e.activeSkill??e.skill??e.move??null,_=typeof p=="string"?p.toUpperCase():null;_!==this._lastSkill?(this._lastSkill=_,this._skillElapsed=0,_==="CUT_LEFT"||_==="LEFT"?this._skillDir=-1:_==="CUT_RIGHT"||_==="RIGHT"?this._skillDir=1:Number.isFinite(e.skillDir)&&e.skillDir!==0?this._skillDir=Math.sign(e.skillDir):Math.abs(h)>.4?this._skillDir=Math.sign(h):this._skillDir=-this._skillDir):_&&(this._skillElapsed+=o);let g=Number.isFinite(e.skillDir)&&e.skillDir!==0?Math.sign(e.skillDir):Number.isFinite(e.cutDir)&&e.cutDir!==0?Math.sign(e.cutDir):this._skillDir,x=Number.isFinite(e.skillTimer)&&Number.isFinite(e.skillDuration)&&e.skillDuration>0,S=_!==null&&_.includes("MARSEILLE"),y=_!==null&&_.includes("PHANTOM"),b=_!==null&&(_.includes("CUT")||_==="FEINT")||Number.isFinite(e.cutTimer)&&e.cutTimer>0,E=S?.56:y?.44:.34,v=x?ne.clamp(1-e.skillTimer/e.skillDuration,0,1):ne.clamp(this._skillElapsed/E,0,1),M=!!e.hasShot;if(M&&!this._lastHasShot){this._kickElapsed=0;let K=n?.spin?.y??n?.angVel?.y??e.lastCurve??0;this._kickSide=K<-.5?-1:1}else!M&&i==="DRIBBLE"&&(this._kickElapsed=-1);this._lastHasShot=M,this._kickElapsed>=0&&(this._kickElapsed+=o),this._shake=Math.max(0,this._shake-o*2.9),this._fovPunch*=Math.exp(-o*7.5),Math.abs(this._fovPunch)<.05&&(this._fovPunch=0);let P=r?1:0;this._zoneGlow=ne.lerp(this._zoneGlow,P,1-Math.exp(-o*6));let C=.5+.5*Math.sin(this._time*10),L=this._zoneGlow>.02?2282478:3718648,D=this._zoneGlow>.02?16436245:3718648;for(let K of this._leftAccentMats)K.emissive.setHex(L),K.emissiveIntensity=.25+this._zoneGlow*(.95+C*.45);for(let K of this._rightAccentMats)K.emissive.setHex(D),K.emissiveIntensity=.25+this._zoneGlow*(.95+C*.45);i!==this._lastMode&&(i==="TITLE"||i==="DRIBBLE"?this._hasSnapped=!1:i==="SHOT_CAM"&&(this._currentCamPos.copy(this.camera.position),this._tmpForward.set(0,0,-1).applyQuaternion(this.camera.quaternion),this._currentLook.copy(this.camera.position).addScaledVector(this._tmpForward,18),this._euler.setFromQuaternion(this.camera.quaternion,"YXZ"),this._currentRoll=this._euler.z),this._lastMode=i);let N=Number.isFinite(e.facingYaw)?e.facingYaw:Math.atan2(a,Math.max(4.5,c-this.pitch.goalZ)),R=this._shake*this._shake,B=Math.sin(this._time*67.3)*.16*R,F=Math.cos(this._time*83.1)*.14*R,z=Math.sin(this._time*54.7)*.045*R;i==="TITLE"?(this._updateTitleCamera(o,B,F,z),this.rigGroup.visible=!1):i==="DRIBBLE"?(this._updateDribbleCamera(o,a,l,c,h,N,f,S,y,b,g,v,e,r,B,F,z),this.rigGroup.visible=!0,this._updateCleats(a,l,c,N,n,f,S,y,b,g,v)):(this._updateShotCamera(o,a,l,c,N,n,r,B,F,z),this.rigGroup.visible=this._kickElapsed>=0&&this._kickElapsed<.7,this.rigGroup.visible&&this._updateCleats(a,l,c,N,n,.25,!1,!1,!1,1,0));let Y=r&&i!=="TITLE"?3.5:0,V=i==="TITLE"?58:i==="SHOT_CAM"?62+this._fovPunch*.6+Y*.5:this.baseFov+this._fovPunch+Y;this._currentFov=ne.lerp(this._currentFov,V,1-Math.exp(-o*12)),Math.abs(this.camera.fov-this._currentFov)>.02&&(this.camera.fov=this._currentFov,this.camera.updateProjectionMatrix())}_updateTitleCamera(t,e,n,i){let r=this._time,o=Math.sin(r*.26)*.62,a=Math.sin(o)*12.5,l=2.4+Math.sin(r*.42)*.48,c=6.5+Math.cos(o)*10.5;if(this._desiredCamPos.set(a+e,l+n,c),this._desiredLook.set(Math.sin(r*.26)*1.4,1.35,this.pitch.goalZ+2.5),!this._hasSnapped)this._currentCamPos.copy(this._desiredCamPos),this._currentLook.copy(this._desiredLook),this._hasSnapped=!0;else{let h=1-Math.exp(-t*4.5);this._currentCamPos.lerp(this._desiredCamPos,h),this._currentLook.lerp(this._desiredLook,h)}this.camera.position.copy(this._currentCamPos),this.camera.lookAt(this._currentLook),this.camera.rotation.z+=i}_updateDribbleCamera(t,e,n,i,r,o,a,l,c,h,d,u,f,p,_,m,g){let x=a*(p?.052:.044),S=Math.abs(Math.sin(this._runCycle))*x,y=Math.cos(this._runCycle)*x*.55,b=0,E=0;if(c){let Q=Math.sin(u*Math.PI);b=Math.sin(u*Math.PI*2)*.22*d*Q,E=-Math.sin(u*Math.PI*2)*(5.5*Kl)*d*Q}let v=l?(.5-.5*Math.cos(u*Math.PI))*Math.PI*2*d:0,M=l?o+v:o,P=0;if(h){let Q=Math.sin(u*Math.PI);P=-d*iu*Math.max(.55,Q)}else l?P=-d*(6.5*Kl)*Math.sin(u*Math.PI):c?P=E:P=ne.clamp(-r*.014,-iu*.72,iu*.72);let C=Math.sin(this._runCycle*2)*.008*a,L=this._kickElapsed>=0&&this._kickElapsed<.25?Math.sin(this._kickElapsed/.25*Math.PI)*.055:0,D=this.basePitch+C+L,R=(Number.isFinite(f.stunTimer)&&f.stunTimer>0?1:0)?Math.sin(this._time*24)*.08:0,B=-Math.sin(o),F=-Math.cos(o),z=Math.cos(o),Y=-Math.sin(o),V=y+b+_;if(this._desiredCamPos.set(e-B*nu+z*V,n+this.baseHeight+S+m,i-F*nu+Y*V),!this._hasSnapped||this._currentCamPos.distanceTo(this._desiredCamPos)>5)this._currentCamPos.copy(this._desiredCamPos),this._currentYaw=M,this._currentPitch=D,this._currentRoll=P,this._hasSnapped=!0;else{let Q=1-Math.exp(-t*18);this._currentCamPos.lerp(this._desiredCamPos,Q),l?this._currentYaw=M:this._currentYaw=WM(this._currentYaw,M,1-Math.exp(-t*12)),this._currentPitch=ne.lerp(this._currentPitch,D,1-Math.exp(-t*12)),this._currentRoll=ne.lerp(this._currentRoll,P,1-Math.exp(-t*14))}let K=l?M:this._currentYaw;this.camera.position.copy(this._currentCamPos),this._euler.set(this._currentPitch,K,this._currentRoll+R+g,"YXZ"),this.camera.quaternion.setFromEuler(this._euler)}_updateShotCamera(t,e,n,i,r,o,a,l,c,h){let d=o?.pos?.x??e,u=o?.pos?.y??.34,f=o?.pos?.z??i-4,p=Math.max(0,f-this.pitch.goalZ),_=ne.clamp(1-p/Math.max(6,i-this.pitch.goalZ),0,1),m=-Math.sin(r),g=-Math.cos(r),x=ne.clamp(-d*.28,-2.2,2.2),S=d*.44+x*.35,y=ne.lerp(5.2,9.8,_),b=ne.lerp(1.4,3.6,_),E=e-m*b,v=i-g*b,M=Math.max(this.pitch.goalZ+12.2,Math.min(i+3.4,f+y)),P=ne.smoothstep(_,0,.62),C=ne.lerp(E,S,P*.85),L=2+Math.min(1.45,Math.max(0,u*.32))+_*.45,D=ne.lerp(v,M,P);this._desiredCamPos.set(C+l,Math.max(1.5,L+c),D);let N=ne.lerp(d*.72,d*.36,_),R=ne.clamp(ne.lerp(Math.max(.85,u*.75+.5),1.4,_),.75,2.65),B=ne.lerp(Math.min(f-5,this.pitch.goalZ+6),this.pitch.goalZ,.65);this._desiredLook.set(N,R,B);let F=1-Math.exp(-t*5.2),z=1-Math.exp(-t*8);this._currentCamPos.lerp(this._desiredCamPos,F),this._currentLook.lerp(this._desiredLook,z),this.camera.position.copy(this._currentCamPos),this._lookMatrix.lookAt(this._currentCamPos,this._currentLook,this._up),this._lookQuat.setFromRotationMatrix(this._lookMatrix),this._euler.setFromQuaternion(this._lookQuat,"YXZ");let Y=a?ne.clamp(-d*.008,-.04,.04):0;this._currentRoll=ne.lerp(this._currentRoll,Y,1-Math.exp(-t*7)),this._euler.z=this._currentRoll+h,this.camera.quaternion.setFromEuler(this._euler)}_updateCleats(t,e,n,i,r,o,a,l,c,h,d){this.rigGroup.position.set(t,e,n);let u=a?(.5-.5*Math.cos(d*Math.PI))*Math.PI*2*h:0;this.rigGroup.rotation.y=a?i+u:i;let f=-.6;if(r?.pos){let R=r.pos.x-t,B=r.pos.z-n,F=R*Math.sin(i)+B*Math.cos(i);f=ne.clamp(Math.max(-.6,F+.56),-.6,-.2)}let p=this._runCycle,_=Math.sin(p)*.14*Math.min(1,o),m=Math.max(0,Math.cos(p))*.11*Math.min(1,o),g=Math.max(0,-Math.cos(p))*.11*Math.min(1,o),x=-.32,S=m,y=f+_,b=-Math.max(0,Math.cos(p))*.18*o,E=.08,v=0,M=.32,P=g,C=f-_,L=-Math.max(0,-Math.cos(p))*.18*o,D=-.08,N=0;if(c){let R=Math.sin(d*Math.PI),B=R*.22;h<0?(M-=B*.9,P+=R*.1,C-=R*.1,D=.42*R,N=.28*R,x-=R*.12):(x+=B*.9,S+=R*.1,y-=R*.1,E=-.42*R,v=-.28*R,M+=R*.12)}else if(a){let R=Math.sin(d*Math.PI),B=Math.sin(d*Math.PI*2);x=-.28+B*.2*h,M=.28+B*.2*h,S=Math.max(0,B)*.13,P=Math.max(0,-B)*.13,y=f-R*.1,C=f+R*.08,b=-.26*R,L=-.24*R,E=.35*h*R,D=-.35*h*R}else if(l){let R=Math.sin(d*Math.PI),B=Math.max(0,Math.sin(d*Math.PI*2)),F=Math.max(0,-Math.sin(d*Math.PI*2));x=-.3+B*.2*h,M=.3-F*.2*h,S=B*.12,P=F*.12,y=f-(B*.12+.04*R),C=f-(F*.12+.04*R),E=-.38*B*h,D=.38*F*h,v=-.22*B*h,N=.22*F*h}if(this._kickElapsed>=0&&this._kickElapsed<.65){let R=this._kickElapsed/.65,B=Math.sin(Math.min(1,R*1.65)*Math.PI),F=R<.2?-Math.sin(R/.2*Math.PI)*.38:0,z=R>=.15?Math.sin(Math.min(1,(R-.15)/.5)*Math.PI*.72):0;this._kickSide>=0?(M=.24-z*.24,P=.04+B*.34+z*.18,C=f+F-z*.78,L=.52*z-.38*Math.max(0,-F),D=.38*z,N=.22*z,x=-.36,S=0,y=f+.05,b=.04):(x=-.24+z*.24,S=.04+B*.34+z*.18,y=f+F-z*.78,b=.52*z-.38*Math.max(0,-F),E=-.38*z,v=-.22*z,M=.36,P=0,C=f+.05,L=.04)}this.leftFoot.position.set(x,S,y),this.leftFoot.rotation.set(b,E,v,"YXZ"),this.rightFoot.position.set(M,P,C),this.rightFoot.rotation.set(L,D,N,"YXZ"),this._leftShadow.position.set(x,.025,y),this._leftShadow.scale.setScalar(Math.max(.62,1-S*1.1)),this._leftShadow.material.opacity=Math.max(.12,.36-S*.65),this._rightShadow.position.set(M,.025,C),this._rightShadow.scale.setScalar(Math.max(.62,1-P*1.1)),this._rightShadow.material.opacity=Math.max(.12,.36-P*.65)}dispose(){this.rigGroup.parent?.remove(this.rigGroup),this.rigGroup.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}};function WM(s,t,e){let n=(t-s+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),s+n*e}function Zf(s){let t=new ue;t.name=s==="left"?"LeftCleat":"RightCleat";let e=new ee({color:1920728,roughness:.3,metalness:.2}),n=new ee({color:16317180,roughness:.36,metalness:.06}),i=new ee({color:3718648,emissive:3718648,emissiveIntensity:.25,roughness:.25,metalness:.35}),r=new ee({color:988970,roughness:.55,metalness:.25}),o=new ee({color:14870768,roughness:.2,metalness:.85}),a=new ee({color:15857145,roughness:.78}),l=new lt(new te(.145,.028,.35),r);l.position.set(0,.032,0),l.castShadow=!0,t.add(l);let c=new Le(.011,.008,.024,6),h=[[-.046,.012,-.125],[.046,.012,-.125],[-.05,.012,-.02],[.05,.012,-.02],[-.042,.012,.115],[.042,.012,.115]];for(let[b,E,v]of h){let M=new lt(c,o);M.position.set(b,E,v),t.add(M)}let d=new lt(new te(.14,.088,.28),e);d.position.set(0,.082,.025),d.castShadow=!0,t.add(d);let u=new nn(.072,12,10);u.scale(.98,.62,1.38);let f=new lt(u,n);f.position.set(0,.07,-.115),f.castShadow=!0,t.add(f);let p=new lt(new te(.148,.022,.17),n);p.position.set(0,.084,-.01),p.rotation.x=.09,t.add(p);let _=s==="left"?-1:1;for(let b of[-1,1]){let E=new lt(new te(.012,.026,.21),i);E.position.set(b*.072,.095,.02),E.rotation.x=-.14,t.add(E)}let m=new lt(new te(.146,.105,.075),n);m.position.set(0,.092,.135),t.add(m);let g=new lt(new te(.068,.018,.135),i);g.position.set(0,.128,-.025),g.rotation.x=.28,t.add(g);let x=new lt(new Le(.062,.072,.052,12),i);x.position.set(_*-.002,.132,.11),t.add(x);let S=new lt(new Le(.062,.056,.14,12),a);S.position.set(0,.18,.15),S.rotation.x=.42,t.add(S);let y=new lt(new Le(.064,.062,.028,12),e);return y.position.set(0,.228,.171),y.rotation.x=.42,t.add(y),{group:t,accentMats:[i]}}function $f(){let s=new Ri(.19,16);s.scale(.85,1.45,1);let t=new ae({color:330260,transparent:!0,opacity:.34,depthWrite:!1}),e=new lt(s,t);return e.rotation.x=-Math.PI/2,e.position.y=.025,e}var Kf={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},jl=32,Jf=-44,XM=44,Ql=XM-Jf;function jf(s,t=Kf){let e={...Kf,...t},n=new ue;n.name="StrikerStadium",n.add(qM());let i=new qe(160,180),r=new ee({color:726563,roughness:.96,metalness:0}),o=new lt(i,r);o.rotation.x=-Math.PI/2,o.position.y=-.04,o.receiveShadow=!0,n.add(o);let a=YM(1024,2048,e);a.anisotropy=8,a.colorSpace=Ce;let l=new qe(jl,Ql),c=new ee({map:a,roughness:.86,metalness:.02}),h=new lt(l,c);h.rotation.x=-Math.PI/2,h.position.y=0,h.receiveShadow=!0,n.add(h);let d=[];for(let Et of[-1,1]){let{group:$,cloth:ot}=ZM(Et*e.halfWidth,e.goalZ);n.add($),d.push({cloth:ot,phase:Et>0?1.4:0})}let u=$M(e);n.add(u.group);let f=JM(e);n.add(f.group);let p=QM(e);n.add(p.group);let _=[[-17.2,-39.5],[17.2,-39.5],[-17.2,16],[17.2,16]],m=[];for(let[Et,$]of _){let{tower:ot,beamMat:St}=eS(Et,$,e.goalZ);n.add(ot),m.push(St)}let g=new _s(2282478,1.4,26,1.5);g.position.set(-e.halfGoalWidth-2,5.2,e.goalZ+2.5);let x=new _s(1096065,1.4,26,1.5);x.position.set(e.halfGoalWidth+2,5.2,e.goalZ+2.5);let S=new _s(16498468,0,48,1.2);S.position.set(0,12,e.goalZ+12),n.add(g,x,S),s.add(n);let y=!1,b=null,E={left:0,center:0,right:0},v={left:0,center:0,right:0},M=0,P=0,C=new Lt(1096065),L=new Lt(2282478),D=new Lt(16436245),N=new Lt(16096779),R=new Lt(3462041),B=new Lt(16638023),F=new Lt(3718648),z=new Lt,Y=new Lt;function V(Et={}){for(let $ of["left","center","right"]){let ot=Et[$];typeof ot=="boolean"?E[$]=ot?1:0:Number.isFinite(ot)?E[$]=ne.clamp(ot,0,1):E[$]=0}}function K(Et){y=!!Et}function Q(Et){b=typeof Et=="string"?Et.toUpperCase():null}function it(Et=.016,$=0){let ot=Math.min(Math.max(Et||0,0),.08),St=1-Math.exp(-ot*6.5);M=ne.lerp(M,y?1:0,St),P=ne.lerp(P,b==="GOLDEN"?1:0,St);let Pt=1-Math.exp(-ot*8.5),xt=.5+.5*Math.sin($*5.2),Ot=.5+.5*Math.sin($*9);for(let Ut of["left","center","right"]){v[Ut]=ne.lerp(v[Ut],E[Ut],Pt);let Ft=v[Ut],fe=u.openStrips[Ut],Me=u.openCrossbars[Ut],We=u.openSheets[Ut];z.copy(R).lerp(B,Math.max(M,P*.8)),fe.material.color.copy(z),fe.material.opacity=Ft*(.58+xt*.24),Me.material.color.copy(z),Me.material.opacity=Ft*(.55+xt*.26),We.material.color.copy(z),We.material.opacity=Ft*(.1+xt*.06)}let _e=Math.max(M,P*.72);for(let Ut=0;Ut<u.targetRings.length;Ut++){let Ft=u.targetRings[Ut],fe=Ut===0?z:Y;M>.1?fe.copy(L).lerp(D,.5+.5*Math.sin($*7+Ut*Math.PI)):P>.1?fe.copy(F).lerp(D,P):fe.copy(F),Ft.outer.material.color.copy(fe),Ft.outer.material.emissive.copy(fe),Ft.outer.material.emissiveIntensity=.35+_e*(1.55+Ot*.9),Ft.outer.material.opacity=.36+_e*.58,Ft.inner.material.color.copy(fe),Ft.inner.material.opacity=.14+_e*(.34+Ot*.16);let Me=1+_e*(.04+Ot*.08);Ft.group.scale.setScalar(Me)}let Nt=Math.max(P*.55,M*.32);u.postMat.emissive.copy(P>M?N:L),u.postMat.emissiveIntensity=Nt*(.65+xt*.35),f.scrollTex.offset.x=$*(y?.18:.085)%1,z.copy(L).lerp(D,Math.max(M,P)),Y.copy(C).lerp(M>P?L:N,Math.max(M,P)),f.boardMat.emissive.copy(z),f.boardMat.emissiveIntensity=.55+M*.45+P*.5,p.fasciaMat.color.copy(Y),p.fasciaMat.emissive.copy(Y),p.fasciaMat.emissiveIntensity=.85+M*.6+P*.7,g.color.copy(L).lerp(D,Math.max(M*.75,P)),x.color.copy(C).lerp(M>P?L:N,Math.max(M,P)),g.intensity=1.35+M*1.1+P*1,x.intensity=1.35+M*1.1+P*1,S.intensity=P*2.8+M*1.35,S.color.copy(N).lerp(D,.5+.5*xt);let re=z.setHex(14742270).lerp(D,P*.45);for(let Ut of m)Ut.color.copy(re),Ut.opacity=.055+M*.02+P*.028;for(let Ut of d)Ut.cloth.rotation.y=Math.sin($*4.2+Ut.phase)*.28+.15}return it(0,0),{stadiumGroup:n,setOpenAngles:V,setZoneMode:K,setSpecialWave:Q,update:it}}function qM(){let s=document.createElement("canvas");s.width=64,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#040914"),e.addColorStop(.32,"#09152c"),e.addColorStop(.56,"#132a4f"),e.addColorStop(.72,"#1e3a5f"),e.addColorStop(1,"#0b1623"),t.fillStyle=e,t.fillRect(0,0,64,256);let n=new bn(s);n.colorSpace=Ce;let i=new lt(new nn(125,24,16),new ae({map:n,side:Ye,fog:!1,depthWrite:!1}));return i.name="TwilightSkyDome",i}function YM(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t;let i=n.getContext("2d"),r=v=>(v+jl/2)/jl*s,o=v=>(v-Jf)/Ql*t,a=18,l=t/a;for(let v=0;v<a;v++)i.fillStyle=v%2===0?"#1b7f46":"#156c3b",i.fillRect(0,v*l,s,l+1);let c=i.createLinearGradient(r(-e.halfGoalWidth-2),0,r(e.halfGoalWidth+2),0);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,"rgba(134,239,172,0.08)"),c.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=c,i.fillRect(0,0,s,t),i.fillStyle="rgba(5, 22, 16, 0.36)",i.fillRect(0,0,r(-e.halfWidth),t),i.fillRect(r(e.halfWidth),0,s-r(e.halfWidth),t),i.fillRect(0,0,s,o(e.goalZ)),i.fillRect(0,o(e.startZ+6),s,t-o(e.startZ+6)),i.fillStyle="rgba(255,255,255,0.028)";for(let v=0;v<6500;v++){let M=Math.random()*s,P=Math.random()*t;i.fillRect(M,P,2,3)}i.strokeStyle="rgba(248, 252, 250, 0.92)",i.lineWidth=7;let h=r(-e.halfWidth),d=r(e.halfWidth),u=o(e.goalZ),f=o(e.startZ+6);i.strokeRect(h,u,d-h,f-u);let p=Math.min(e.halfWidth-2.2,10.2);i.strokeRect(r(-p),u,r(p)-r(-p),o(e.goalZ+16.5)-u);let m=e.halfGoalWidth+2.1;i.strokeRect(r(-m),u,r(m)-r(-m),o(e.goalZ+5.5)-u);let x=o(e.goalZ+11);i.fillStyle="rgba(248, 252, 250, 0.95)",i.beginPath(),i.arc(r(0),x,9,0,Math.PI*2),i.fill();let S=o(e.goalZ+19.6)-o(e.goalZ+11);i.beginPath(),i.arc(r(0),x,S,.56,Math.PI-.56),i.stroke();let y=o(6);i.beginPath(),i.moveTo(h,y),i.lineTo(d,y),i.stroke(),i.beginPath(),i.arc(r(0),y,128,0,Math.PI*2),i.stroke();let b=26;i.beginPath(),i.arc(h,u,b,0,Math.PI/2),i.stroke(),i.beginPath(),i.arc(d,u,b,Math.PI/2,Math.PI),i.stroke(),i.fillStyle="rgba(255, 255, 255, 0.7)",i.beginPath(),i.arc(r(0),o(e.startZ),12,0,Math.PI*2),i.fill();let E=[{dist:30,z:e.goalZ+30,tint:"rgba(226, 232, 240, 0.34)",label:"30M"},{dist:20,z:e.goalZ+20,tint:"rgba(125, 211, 252, 0.42)",label:"20M"},{dist:12,z:e.goalZ+12,tint:"rgba(253, 224, 71, 0.44)",label:"12M"}];for(let v of E){let M=o(v.z);i.save(),i.strokeStyle=v.tint,i.lineWidth=v.dist===12?6:5,i.setLineDash([22,18]),i.beginPath(),i.moveTo(h+16,M),i.lineTo(d-16,M),i.stroke(),i.restore(),i.save(),i.fillStyle=v.tint,i.font="800 38px system-ui, -apple-system, sans-serif",i.textAlign="center",i.textBaseline="bottom",i.fillText(v.label,r(-9.2),M-10),i.fillText(v.label,r(9.2),M-10),i.restore()}return new bn(n)}function ZM(s,t){let e=new ue;e.position.set(s,0,t);let n=new lt(new Le(.035,.04,1.55,8),new ee({color:16707722,roughness:.4}));n.position.y=.775,e.add(n);let i=new qe(.46,.3);i.translate(.23,0,0);let r=new lt(i,new ae({color:16347926,side:we}));return r.position.y=1.38,e.add(r),{group:e,cloth:r}}function $M(s){let t=new ue;t.name="TargetGoal";let e=s.postRadius,n=s.halfGoalWidth,i=s.goalHeight,r=s.goalDepth,o=s.goalZ,a=new ee({color:16317180,roughness:.22,metalness:.48,emissive:2282478,emissiveIntensity:0}),l=new Le(e,e,i,16);for(let P of[-1,1]){let C=new lt(l,a);C.position.set(P*n,i/2,o),C.castShadow=!0,t.add(C);let L=new lt(new nn(e*1.04,12,10),a);L.position.set(P*n,i,o),t.add(L)}let c=new Le(e,e,n*2,16),h=new lt(c,a);h.rotation.z=Math.PI/2,h.position.set(0,i,o),h.castShadow=!0,t.add(h);let d=new ee({color:9741240,roughness:.35,metalness:.6}),u=o-r;for(let P of[-1,1]){let C=new lt(new Le(.06,.06,i,10),d);C.position.set(P*n,i/2,u),t.add(C);let L=new lt(new Le(.06,.06,r,10),d);L.rotation.x=Math.PI/2,L.position.set(P*n,i,o-r/2),t.add(L);let D=new lt(new Le(.055,.055,r,8),d);D.rotation.x=Math.PI/2,D.position.set(P*n,.055,o-r/2),t.add(D)}let f=new lt(new Le(.055,.055,n*2,10),d);f.rotation.z=Math.PI/2,f.position.set(0,.055,u),t.add(f);let p=KM();p.wrapS=ii,p.wrapT=ii,p.repeat.set(9,4);let _=new ee({map:p,transparent:!0,opacity:.72,side:we,roughness:.9,depthWrite:!1}),m=new lt(new qe(n*2,i),_);m.position.set(0,i/2,u),t.add(m);let g=new lt(new qe(n*2,r),_);g.rotation.x=Math.PI/2,g.position.set(0,i,o-r/2),t.add(g);let x=new qe(r,i);for(let P of[-1,1]){let C=new lt(x,_);C.rotation.y=Math.PI/2,C.position.set(P*n,i/2,o-r/2),t.add(C)}let S=(n*2-e*2)/3,y={},b={},E={},v=[{key:"left",cx:-S},{key:"center",cx:0},{key:"right",cx:S}];for(let{key:P,cx:C}of v){let L=new lt(new qe(S-.16,.24),new ae({color:3462041,transparent:!0,opacity:0,blending:hn,depthWrite:!1,side:we}));L.rotation.x=-Math.PI/2,L.position.set(C,.032,o+.16),t.add(L),y[P]=L;let D=new lt(new te(S-.14,.085,.12),new ae({color:3462041,transparent:!0,opacity:0,blending:hn,depthWrite:!1}));D.position.set(C,i-e-.06,o+.06),t.add(D),b[P]=D;let N=new lt(new qe(S-.2,i-e*1.4),new ae({color:3462041,transparent:!0,opacity:0,blending:hn,depthWrite:!1,side:we}));N.position.set(C,(i-e)/2,o-.06),t.add(N),E[P]=N}let M=[];for(let P of[-1,1]){let C=new ue;C.position.set(P*(n-.78),i-.72,o+.05);let L=new lt(new xs(.54,.052,12,28),new ee({color:3718648,emissive:3718648,emissiveIntensity:.35,transparent:!0,opacity:.36,roughness:.2}));C.add(L);let D=new lt(new ri(.18,.26,20),new ae({color:3718648,transparent:!0,opacity:.14,side:we,blending:hn,depthWrite:!1}));C.add(D),t.add(C),M.push({group:C,outer:L,inner:D})}return{group:t,postMat:a,openStrips:y,openCrossbars:b,openSheets:E,targetRings:M}}function KM(){let s=document.createElement("canvas");s.width=128,s.height=128;let t=s.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(241, 245, 249, 0.88)",t.lineWidth=4;let e=32;for(let n=0;n<=128;n+=e)t.beginPath(),t.moveTo(n,0),t.lineTo(n,128),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(128,n),t.stroke();return new bn(s)}function JM(s){let t=new ue;t.name="LEDBoards";let e=jM();e.wrapS=ii,e.wrapT=Dn,e.repeat.set(8,1),e.colorSpace=Ce;let n=new ee({map:e,emissive:2282478,emissiveMap:e,emissiveIntensity:.55,roughness:.35,metalness:.25}),i=.88,r=.28,o=new te(r,i,Ql);for(let c of[-1,1]){let h=new lt(o,n);h.position.set(c*(s.halfWidth+1.45),i/2,0),h.receiveShadow=!0,t.add(h)}let a=s.halfWidth+1.45-(s.halfGoalWidth+.85),l=new te(a,i,r);for(let c of[-1,1]){let h=new lt(l,n);h.position.set(c*(s.halfGoalWidth+.85+a/2),i/2,s.goalZ-3),t.add(h)}return{group:t,scrollTex:e,boardMat:n}}function jM(){let s=document.createElement("canvas");s.width=512,s.height=96;let t=s.getContext("2d");return t.fillStyle="#071324",t.fillRect(0,0,512,96),t.fillStyle="#0ea5e9",t.fillRect(0,0,512,10),t.fillStyle="#10b981",t.fillRect(0,86,512,10),t.fillStyle="#e0f2fe",t.font="800 34px system-ui, -apple-system, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STRIKER POV  \u2022  BEND IT",256,50),new bn(s)}function QM(s){let t=new ue;t.name="Grandstands";let e=tS();e.wrapS=ii,e.wrapT=ii,e.repeat.set(4,1),e.colorSpace=Ce;let n=new ee({map:e,roughness:.9,metalness:.05}),i=new ee({color:1976635,roughness:.88}),r=jl+10;for(let h=0;h<4;h++){let d=1.45*(h+1),u=new lt(new te(r,d,1.9),h===0?i:n);u.position.set(0,d/2,-40.2-h*1.9),u.receiveShadow=!0,t.add(u)}let o=new lt(new te(r+3,.5,9.6),new ee({color:988970,roughness:.55,metalness:.35}));o.position.set(0,9.4,-43.2),o.rotation.x=.09,t.add(o);let a=new ee({color:1096065,emissive:1096065,emissiveIntensity:.9,roughness:.25}),l=new lt(new te(r+3.1,.28,.35),a);l.position.set(0,8.95,-38.4),t.add(l);let c=Ql-6;for(let h of[-1,1]){for(let u=0;u<3;u++){let f=1.3*(u+1),p=new lt(new te(1.75,f,c),u===0?i:n);p.position.set(h*(s.halfWidth+3.1+u*1.75),f/2,0),t.add(p)}let d=new lt(new te(.24,.22,c),a);d.position.set(h*(s.halfWidth+2.3),1.48,0),t.add(d)}return{group:t,fasciaMat:a}}function tS(){let s=document.createElement("canvas");s.width=512,s.height=128;let t=s.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,512,128);let e=["#1d4ed8","#e11d48","#f8fafc","#0ea5e9","#f59e0b","#334155","#475569"];for(let n=0;n<12;n++){let i=n*10.5+4;for(let r=0;r<64;r++){let o=r*8+n%2*3;Math.random()>.12&&(t.fillStyle=e[(n*7+r*13+Math.floor(Math.random()*5))%e.length],t.fillRect(o,i,5.5,6.5))}}return new bn(s)}function eS(s,t,e){let n=new ue;n.position.set(s,0,t);let i=new ee({color:3359061,roughness:.42,metalness:.72}),r=new lt(new Le(.22,.42,18.5,10),i);r.position.y=9.25,n.add(r);let o=new lt(new te(3.6,1.5,.45),new ee({color:16317180,emissive:14742270,emissiveIntensity:1.7,roughness:.2}));o.position.y=18.5,o.lookAt(0,1,e*.45),n.add(o);let a=new ae({color:14742270,transparent:!0,opacity:.055,blending:hn,depthWrite:!1,side:we}),l=new Zs(8.2,26,14,1,!0);l.translate(0,-13,0);let c=new lt(l,a);c.position.y=18.3;let h=0-s,d=e*.35-t,u=-18.3,f=new H(h,u,d).normalize();return c.quaternion.setFromUnitVectors(new H(0,-1,0),f),n.add(c),{tower:n,beamMat:a}}var nS=.34,rs=22,tc=class{constructor(t,e=nS){this.scene=t,this.radius=e,this.group=new ue,this.group.name="SoccerBall";let n=iS();n.colorSpace=Ce,n.anisotropy=4;let i=new nn(this.radius,28,22),r=new ee({map:n,roughness:.28,metalness:.06});this.mesh=new lt(i,r),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.group.add(this.mesh),this.auraMesh=new lt(new nn(this.radius*1.24,18,14),new ae({color:2282478,transparent:!0,opacity:0,blending:hn,depthWrite:!1})),this.group.add(this.auraMesh);let o=new ri(.12,this.radius*1.18,24),a=new ae({color:330518,transparent:!0,opacity:.42,side:we,depthWrite:!1});this.groundRing=new lt(o,a),this.groundRing.rotation.x=-Math.PI/2,this.groundRing.position.y=.028;let l=new lt(new Ri(this.radius*.72,20),new ae({color:132631,transparent:!0,opacity:.28,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.026,this._groundCore=l,t.add(this.group),t.add(this.groundRing),t.add(this._groundCore),this.trailGroup=new ue,this.trailGroup.name="BallFlightTrail",this._trailSegGeo=new Le(1,.86,1,8,1,!1),this._trailSegments=[],this._trailPoints=[],this._trailSampleTimer=0;for(let c=0;c<rs;c++){let h=new ae({color:3718648,transparent:!0,opacity:0,blending:hn,depthWrite:!1}),d=new lt(this._trailSegGeo,h);d.visible=!1,this.trailGroup.add(d),this._trailSegments.push(d),this._trailPoints.push(new H)}this._trailHead=0,this._trailLength=0,this._wasInFlight=!1,this._lastPos=new H(0,this.radius,32),this._hasLastPos=!1,t.add(this.trailGroup),this._showVectors=!1,this.velArrow=new js(new H(0,0,-1),new H,1.5,2278750,.42,.22),this.magnusArrow=new js(new H(1,0,0),new H,1,16096779,.36,.2),this.velArrow.visible=!1,this.magnusArrow.visible=!1,t.add(this.velArrow,this.magnusArrow),this._upAxis=new H(0,1,0),this._tmpA=new H,this._tmpB=new H,this._tmpDir=new H,this._tmpVel=new H,this._tmpSpin=new H,this._tmpMagnus=new H,this._rotAxis=new H,this._deltaQuat=new dn,this._colorA=new Lt,this._colorB=new Lt}setShowVectors(t){this._showVectors=!!t,this._showVectors||(this.velArrow.visible=!1,this.magnusArrow.visible=!1)}clearTrail(){this._trailHead=0,this._trailLength=0,this._trailSampleTimer=0;for(let t=0;t<rs;t++)this._trailSegments[t].visible=!1,this._trailSegments[t].material.opacity=0}sync(t,e=.016,{inZone:n=!1,isGoldenWave:i=!1}={}){if(!t?.pos)return;let r=Math.min(Math.max(e||0,0),.08),{pos:o,quat:a,vel:l}=t,c=t.radius??this.radius;if(this._hasLastPos&&Math.hypot(o.x-this._lastPos.x,o.y-this._lastPos.y,o.z-this._lastPos.z)>4.2&&this.clearTrail(),this._lastPos.set(o.x,o.y,o.z),this._hasLastPos=!0,this.group.position.set(o.x,o.y,o.z),a&&Number.isFinite(a.w))this.mesh.quaternion.set(a.x,a.y,a.z,a.w);else if(l&&r>0){let x=Math.hypot(l.x,l.z);x>.08&&(this._rotAxis.set(l.z,0,-l.x).normalize(),this._deltaQuat.setFromAxisAngle(this._rotAxis,x*r/c),this.mesh.quaternion.premultiply(this._deltaQuat))}this.groundRing.position.set(o.x,.028,o.z),this._groundCore.position.set(o.x,.026,o.z);let h=Math.max(0,o.y-c),d=Math.max(.42,1-h*.11);this.groundRing.scale.setScalar(d),this._groundCore.scale.setScalar(Math.max(.38,1-h*.13)),this.groundRing.material.opacity=Math.max(.1,.42-h*.045),this._groundCore.material.opacity=Math.max(.06,.28-h*.038),n?(this.auraMesh.material.color.setHex(2282478),this.auraMesh.material.opacity=t.inFlight?.34:.18,this.auraMesh.scale.setScalar(t.inFlight?1.12:1)):i?(this.auraMesh.material.color.setHex(16498468),this.auraMesh.material.opacity=t.inFlight?.28:.14,this.auraMesh.scale.setScalar(1.04)):this.auraMesh.material.opacity=0;let u=t.spin??t.angVel??t.omega,f=u?.x??0,p=u?.y??t.curve??0,_=u?.z??0,m=Math.abs(p)>1.2||Math.abs(t.curve??0)>.2,g=!!t.inFlight;if(g){this._wasInFlight||(this.clearTrail(),this._pushTrailPoint(o.x,o.y,o.z),this._trailSampleTimer=0),this._trailSampleTimer+=r;let x=this._getTrailPoint(0),S=x?Math.hypot(o.x-x.x,o.y-x.y,o.z-x.z):1;(this._trailSampleTimer>=.016||S>=.42)&&(this._pushTrailPoint(o.x,o.y,o.z),this._trailSampleTimer=0),this._updateTrailMeshes(o,n,i,m)}else(this._wasInFlight||this._trailLength>0)&&this.clearTrail();if(this._wasInFlight=g,this._showVectors&&l){this._tmpVel.set(l.x,l.y,l.z);let x=this._tmpVel.length();if(x>.35){this.velArrow.visible=!0,this.velArrow.position.set(o.x,o.y,o.z),this._tmpDir.copy(this._tmpVel).divideScalar(x),this.velArrow.setDirection(this._tmpDir);let y=ne.clamp(x*.14,.85,4.2);this.velArrow.setLength(y,Math.min(.45,y*.28),.22)}else this.velArrow.visible=!1;t.magnusForce?this._tmpMagnus.set(t.magnusForce.x,t.magnusForce.y,t.magnusForce.z):(this._tmpSpin.set(f,p,_),this._tmpMagnus.crossVectors(this._tmpSpin,this._tmpVel));let S=this._tmpMagnus.length();if(S>.6&&x>1.2){this.magnusArrow.visible=!0,this.magnusArrow.position.set(o.x,o.y,o.z),this._tmpMagnus.divideScalar(S),this.magnusArrow.setDirection(this._tmpMagnus);let y=ne.clamp(Math.sqrt(S)*.18,.7,3);this.magnusArrow.setLength(y,Math.min(.38,y*.3),.2)}else this.magnusArrow.visible=!1}else this.velArrow.visible=!1,this.magnusArrow.visible=!1}_pushTrailPoint(t,e,n){this._trailHead=(this._trailHead+1)%rs,this._trailPoints[this._trailHead].set(t,e,n),this._trailLength<rs&&this._trailLength++}_getTrailPoint(t){if(t>=this._trailLength)return null;let e=(this._trailHead-t+rs*2)%rs;return this._trailPoints[e]}_updateTrailMeshes(t,e,n,i){e?(this._colorA.setHex(16638023),this._colorB.setHex(2282478)):n?(this._colorA.setHex(16707722),this._colorB.setHex(16096779)):i?(this._colorA.setHex(16486972),this._colorB.setHex(15680580)):(this._colorA.setHex(8246268),this._colorB.setHex(165063));for(let r=0;r<rs;r++){let o=this._trailSegments[r],a=r===0?this._tmpA.set(t.x,t.y,t.z):this._getTrailPoint(r-1),l=r===0?this._getTrailPoint(0):this._getTrailPoint(r);if(!a||!l){o.visible=!1;continue}this._tmpDir.subVectors(a,l);let c=this._tmpDir.length();if(c<.04){o.visible=!1;continue}let h=r/Math.max(1,rs-1),d=this.radius*ne.lerp(e?.78:.62,.09,h);o.visible=!0,this._tmpB.addVectors(a,l).multiplyScalar(.5),o.position.copy(this._tmpB),this._tmpDir.divideScalar(c),o.quaternion.setFromUnitVectors(this._upAxis,this._tmpDir),o.scale.set(d,c*1.12,d),o.material.color.copy(this._colorA).lerp(this._colorB,h),o.material.opacity=(1-h)*(1-h)*(e?.78:i?.68:.56)}}dispose(){this.group.parent?.remove(this.group),this.groundRing.parent?.remove(this.groundRing),this._groundCore.parent?.remove(this._groundCore),this.trailGroup.parent?.remove(this.trailGroup),this.velArrow.parent?.remove(this.velArrow),this.magnusArrow.parent?.remove(this.magnusArrow),this.mesh.material.map&&this.mesh.material.map.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.auraMesh.geometry.dispose(),this.auraMesh.material.dispose(),this.groundRing.geometry.dispose(),this.groundRing.material.dispose(),this._groundCore.geometry.dispose(),this._groundCore.material.dispose(),this._trailSegGeo.dispose();for(let t of this._trailSegments)t.material.dispose();this.velArrow.line.geometry.dispose(),this.velArrow.line.material.dispose(),this.velArrow.cone.geometry.dispose(),this.velArrow.cone.material.dispose(),this.magnusArrow.line.geometry.dispose(),this.magnusArrow.line.material.dispose(),this.magnusArrow.cone.geometry.dispose(),this.magnusArrow.cone.material.dispose()}};function iS(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d");t.fillStyle="#f8fafc",t.fillRect(0,0,512,256),t.strokeStyle="#94a3b8",t.lineWidth=3;for(let n=0;n<=512;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke();t.beginPath(),t.moveTo(0,64),t.lineTo(512,64),t.moveTo(0,128),t.lineTo(512,128),t.moveTo(0,192),t.lineTo(512,192),t.stroke(),t.strokeStyle="#0ea5e9",t.lineWidth=6,t.beginPath(),t.moveTo(0,128);for(let n=0;n<=512;n+=16)t.lineTo(n,128+Math.sin(n/512*Math.PI*4)*34);t.stroke(),t.fillStyle="#0f172a";let e=[[64,52],[192,52],[320,52],[448,52],[0,128],[128,128],[256,128],[384,128],[512,128],[64,204],[192,204],[320,204],[448,204]];for(let[n,i]of e)sS(t,n,i,24,5);return t.fillRect(0,0,512,14),t.fillRect(0,242,512,14),new bn(s)}function sS(s,t,e,n,i){s.beginPath();for(let r=0;r<i;r++){let o=r/i*Math.PI*2-Math.PI/2,a=t+Math.cos(o)*n,l=e+Math.sin(o)*n;r===0?s.moveTo(a,l):s.lineTo(a,l)}s.closePath(),s.fill()}var su={PRESSER:{jersey:15680580,jerseyHex:"#ef4444",accent:16557477,accentHex:"#ffffff",shorts:1973038,socks:14427686,scale:1,shoulderScale:1},MARKER:{jersey:16347926,jerseyHex:"#f97316",accent:16701354,accentHex:"#0f172a",shorts:1579035,socks:15357964,scale:.99,shoulderScale:.98},BLOCKER:{jersey:11032055,jerseyHex:"#a855f7",accent:15324671,accentHex:"#ffffff",shorts:988970,socks:9647082,scale:1.07,shoulderScale:1.15},GK:{jersey:16436245,jerseyHex:"#facc15",accent:1120295,accentHex:"#0f172a",shorts:988970,socks:15381256,scale:1.05,shoulderScale:1.08}},Qf=[15843995,14723456,13010524,9262372],go=class{constructor(t,e="PRESSER",n=4){this.scene=t,this.role=typeof e=="string"&&su[e.toUpperCase()]?e.toUpperCase():"PRESSER",this.number=n;let i=su[this.role];this.root=new ue,this.root.name=`Defender_${this.role}_${n}`,this.bodyPivot=new ue,this.bodyPivot.scale.setScalar(i.scale),this.root.add(this.bodyPivot);let r=Qf[Math.abs(Math.floor(n))%Qf.length],o=new ee({color:r,roughness:.72}),a=new ee({color:n%2===0?988970:4136203,roughness:.85}),l=new ee({color:i.jersey,roughness:.52,metalness:.08}),c=new ee({color:i.accent,roughness:.45}),h=new ee({color:i.shorts,roughness:.72}),d=new ee({color:i.socks,roughness:.7}),u=new ee({color:988970,roughness:.4,metalness:.2});this._jerseyMat=l,this._textures=[];let f=.56*i.shoulderScale,p=new lt(new te(f,.74,.36),l);p.position.y=1.18,p.castShadow=!0,this.bodyPivot.add(p);let _=new lt(new te(f+.03,.1,.38),c);_.position.y=1.48,this.bodyPivot.add(_);let m=rS(n,i.jerseyHex,i.accentHex);m.colorSpace=Ce,this._textures.push(m);let g=new ae({map:m}),x=new lt(new qe(.36,.42),g);x.position.set(0,1.16,.186),this.bodyPivot.add(x);let S=new lt(new qe(.36,.42),g);S.rotation.y=Math.PI,S.position.set(0,1.16,-.186),this.bodyPivot.add(S);let y=new lt(new te(.52*i.shoulderScale*.96,.31,.35),h);y.position.y=.72,y.castShadow=!0,this.bodyPivot.add(y),this.headGroup=new ue,this.headGroup.position.set(0,1.78,0);let b=new lt(new nn(.23,14,12),o);b.castShadow=!0,this.headGroup.add(b);let E=new lt(new nn(.244,14,10,0,Math.PI*2,0,Math.PI*.56),a);E.position.set(0,.03,-.02),this.headGroup.add(E);let v=new ae({color:16317180}),M=new ae({color:988970}),P=new nn(.038,8,8),C=new nn(.022,8,8);for(let z of[-.078,.078]){let Y=new lt(P,v);Y.position.set(z,.02,.195),this.headGroup.add(Y);let V=new lt(C,M);V.position.set(z,.018,.222),this.headGroup.add(V)}this.bodyPivot.add(this.headGroup);let L=this.role==="GK"?new ee({color:16777215,roughness:.35}):o,D=f/2+.095;this.leftArmPivot=tp(-D,l,L,this.role==="GK"),this.rightArmPivot=tp(D,l,L,this.role==="GK"),this.bodyPivot.add(this.leftArmPivot,this.rightArmPivot),this.leftLegPivot=ep(-.14,o,d,u,c),this.rightLegPivot=ep(.14,o,d,u,c),this.bodyPivot.add(this.leftLegPivot,this.rightLegPivot),this._shadow=new lt(new Ri(.46,18),new ae({color:264466,transparent:!0,opacity:.38,depthWrite:!1})),this._shadow.rotation.x=-Math.PI/2,this._shadow.position.y=.024,this.root.add(this._shadow);let N=this.role==="BLOCKER"?12616956:16707722;this.warningRing=new lt(new ri(.62,.86,28),new ae({color:N,transparent:!0,opacity:0,side:we,blending:hn,depthWrite:!1})),this.warningRing.rotation.x=-Math.PI/2,this.warningRing.position.y=.042,this.warningRing.visible=!1,this.root.add(this.warningRing),this._warningPulseRing=new lt(new ri(.84,.96,28),new ae({color:i.jersey,transparent:!0,opacity:0,side:we,blending:hn,depthWrite:!1})),this._warningPulseRing.rotation.x=-Math.PI/2,this._warningPulseRing.position.y=.038,this._warningPulseRing.visible=!1,this.root.add(this._warningPulseRing),this.dizzyHalo=new ue,this.dizzyHalo.position.set(0,2.26,0);let R=new lt(new xs(.32,.022,8,22),new ae({color:3718648,transparent:!0,opacity:.82}));R.rotation.x=Math.PI/2,this.dizzyHalo.add(R);let B=new ae({color:16638023}),F=new zr(.085,0);for(let z=0;z<3;z++){let Y=z/3*Math.PI*2,V=new lt(F,B);V.position.set(Math.cos(Y)*.34,.04,Math.sin(Y)*.34),this.dizzyHalo.add(V)}this.dizzyHalo.visible=!1,this.root.add(this.dizzyHalo),this._runCycle=Math.random()*Math.PI*2,this._lastTime=0,t.add(this.root)}sync(t={},e=0){let n=t.pos?.x??t.x??0,i=t.pos?.y??t.y??0,r=t.pos?.z??t.z??0;this.root.position.set(n,i,r),Number.isFinite(t.facing)?this.root.rotation.y=t.facing:this.root.rotation.y=0;let o=this._lastTime>0?Math.min(.08,Math.max(0,e-this._lastTime)):.016;this._lastTime=e;let a=t.vel?.x??t.vx??0,l=t.vel?.z??t.vz??0,c=t.speed??Math.hypot(a,l),h=ne.clamp(c/6.5,0,1.2);Number.isFinite(t.runCycle)?this._runCycle=t.runCycle:this._runCycle+=o*(2.5+h*9.5);let d=t.stunTimer??0,u=!!t.beaten,f=!!t.warning,p=ne.clamp(t.diveProgress??0,0,1),_=t.diveDir?Math.sign(t.diveDir):1;if(this.bodyPivot.position.set(0,0,0),this.bodyPivot.rotation.set(0,0,0),this.headGroup.rotation.set(0,0,0),this.leftArmPivot.rotation.set(0,0,0),this.rightArmPivot.rotation.set(0,0,0),this.leftLegPivot.rotation.set(0,0,0),this.rightLegPivot.rotation.set(0,0,0),this._jerseyMat.emissive.setHex(f?su[this.role].jersey:0),this._jerseyMat.emissiveIntensity=f?.25+.2*Math.sin(e*16):0,this.role==="GK"&&p>.01){let g=Math.sin(p*Math.PI);this.bodyPivot.position.y=.28+g*.62,this.bodyPivot.rotation.z=-_*(1.28*Math.min(1,p*1.35)),this.bodyPivot.rotation.x=.14,this.leftArmPivot.rotation.x=-2.85,this.rightArmPivot.rotation.x=-2.85,this.leftArmPivot.rotation.z=.14,this.rightArmPivot.rotation.z=-.14,this.leftLegPivot.rotation.x=.22,this.rightLegPivot.rotation.x=-.12,this._shadow.scale.set(1.85,.72,1),this._shadow.material.opacity=Math.max(.14,.36-g*.16),this.dizzyHalo.visible=!1}else if(d>0){let g=Math.sin(e*13.5),x=Number.isFinite(t.stunDir)&&t.stunDir!==0?Math.sign(t.stunDir):1;this.bodyPivot.position.y=-.16+Math.abs(g)*.04,this.bodyPivot.rotation.z=x*.34+g*.14,this.bodyPivot.rotation.x=-.24,this.headGroup.rotation.z=-g*.22,this.leftArmPivot.rotation.z=-.95-g*.25,this.rightArmPivot.rotation.z=.95-g*.25,this.leftArmPivot.rotation.x=-.4,this.rightArmPivot.rotation.x=.35,this.leftLegPivot.rotation.x=.32,this.rightLegPivot.rotation.x=-.36,this.leftLegPivot.rotation.z=-.18,this.rightLegPivot.rotation.z=.22,this.dizzyHalo.visible=!0,this.dizzyHalo.rotation.y=e*6.5,this.dizzyHalo.position.set(x*.24,2.08+g*.04,-.18),this._shadow.scale.setScalar(1),this._shadow.material.opacity=.34}else if(u)this.bodyPivot.position.y=-.26,this.bodyPivot.rotation.x=.42,this.headGroup.rotation.x=.38,this.leftArmPivot.rotation.x=-.58,this.rightArmPivot.rotation.x=-.58,this.leftArmPivot.rotation.z=-.18,this.rightArmPivot.rotation.z=.18,this.leftLegPivot.rotation.x=-.28,this.rightLegPivot.rotation.x=-.28,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(.95),this._shadow.material.opacity=.26;else if(this.role==="BLOCKER"){let g=Math.sin(this._runCycle*1.1)*.045;this.bodyPivot.position.y=-.06+Math.abs(g),this.bodyPivot.rotation.x=.14,this.leftArmPivot.rotation.z=-1.12,this.rightArmPivot.rotation.z=1.12,this.leftArmPivot.rotation.x=-.26+Math.sin(e*5)*.1,this.rightArmPivot.rotation.x=-.26-Math.sin(e*5)*.1;let x=Math.sin(this._runCycle)*.32*Math.max(.25,h);this.leftLegPivot.rotation.x=x,this.rightLegPivot.rotation.x=-x,this.leftLegPivot.rotation.z=-.18,this.rightLegPivot.rotation.z=.18,this.dizzyHalo.visible=!1,this._shadow.scale.set(1.18,.96,1),this._shadow.material.opacity=.4}else if(this.role==="GK"){let g=Math.abs(Math.sin(e*5.2))*.06;this.bodyPivot.position.y=-.08+g,this.bodyPivot.rotation.x=.18,this.leftArmPivot.rotation.z=-.68,this.rightArmPivot.rotation.z=.68,this.leftArmPivot.rotation.x=-.82,this.rightArmPivot.rotation.x=-.82;let x=Math.sin(this._runCycle)*.25*h;this.leftLegPivot.rotation.x=x,this.rightLegPivot.rotation.x=-x,this.leftLegPivot.rotation.z=-.16,this.rightLegPivot.rotation.z=.16,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(1.08),this._shadow.material.opacity=.38}else{let g=Math.sin(this._runCycle)*.78*Math.max(.18,h);this.bodyPivot.position.y=Math.abs(Math.sin(this._runCycle))*.08*h,this.bodyPivot.rotation.x=.16*h+(f?.16:0),this.leftArmPivot.rotation.x=-g*.85,this.rightArmPivot.rotation.x=g*.85,this.leftArmPivot.rotation.z=f?-.35:-.1,this.rightArmPivot.rotation.z=f?.35:.1,this.leftLegPivot.rotation.x=g,this.rightLegPivot.rotation.x=-g,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(1),this._shadow.material.opacity=.38}let m=f&&d<=0&&!u;if(this.warningRing.visible=m,this._warningPulseRing.visible=m,m){let g=.5+.5*Math.sin(e*18);this.warningRing.scale.setScalar(.95+g*.18),this.warningRing.material.opacity=.55+g*.4;let x=e*2.6%1;this._warningPulseRing.scale.setScalar(.85+x*.85),this._warningPulseRing.material.opacity=(1-x)*.65}}dispose(){this.root.parent?.remove(this.root);let t=new Set,e=new Set;this.root.traverse(n=>{n.geometry&&t.add(n.geometry),n.material&&(Array.isArray(n.material)?n.material.forEach(i=>e.add(i)):e.add(n.material))});for(let n of t)n.dispose();for(let n of e)n.dispose();for(let n of this._textures)n.dispose();this._textures.length=0}};function tp(s,t,e,n){let i=new ue;i.position.set(s,1.44,0);let r=new lt(new te(.17,.28,.17),t);r.position.y=-.14,r.castShadow=!0,i.add(r);let o=new lt(new te(.145,.3,.145),e);if(o.position.y=-.41,o.castShadow=!0,i.add(o),n){let a=new lt(new te(.2,.19,.19),e);a.position.set(0,-.58,.02),i.add(a)}return i}function ep(s,t,e,n,i){let r=new ue;r.position.set(s,.62,0);let o=new lt(new te(.19,.26,.19),t);o.position.y=-.13,o.castShadow=!0,r.add(o);let a=new lt(new te(.175,.28,.175),e);a.position.y=-.39,a.castShadow=!0,r.add(a);let l=new lt(new te(.184,.05,.184),i);l.position.y=-.29,r.add(l);let c=new lt(new te(.19,.12,.32),n);return c.position.set(0,-.56,.06),c.castShadow=!0,r.add(c),r}function rS(s,t,e){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");return i.fillStyle=t,i.fillRect(0,0,128,128),i.fillStyle="rgba(255, 255, 255, 0.14)",i.fillRect(50,0,28,128),i.fillStyle=e,i.font="900 78px system-ui, -apple-system, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(String(s),64,68),new bn(n)}var sp="striker_pov_player_name_v1",rp="striker_pov_shot_style_v1",os={ANGLE_CURL:{shortLabel:"A \uBC29\uD5A5\uCEE4\uBE0C",hint:"\u2191 \uC9C1\uC120 \xB7 \u2197 \uC6B0\uCE21 \uAC10\uC544\uCC28\uAE30 \xB7 \u2196 \uC88C\uCE21 \uAC10\uC544\uCC28\uAE30",strip:"\u25CB \uD134 \xB7 \u2190\u2192 \uAEBE\uAE30 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2191/\u2196/\u2197 \uCEE4\uBE0C\uC29B"},ARC_DRAW:{shortLabel:"B \uADA4\uC801",hint:"\u2197 \uB300\uAC01 \uC9C1\uC120\uAC15\uC29B \xB7 ( \uC6B0\uCE21 \uAC10\uAE30 \xB7 ) \uC88C\uCE21 \uAC10\uAE30",strip:"\u25CB \uD134 \xB7 \u2190\u2192 \uAEBE\uAE30 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2197 \uC870\uC900 \xB7 ( ) \uAC10\uC544\uCC28\uAE30"},HOOK_FLICK:{shortLabel:"C \uB05D\uAEBE\uAE30",hint:"\uC704\uB85C \uAE0B\uB2E4 \uB05D\uC5D0\uC11C \u2192 \uC6B0\uCE21\uAC10\uAE30 \xB7 \u2190 \uC88C\uCE21\uAC10\uAE30",strip:"\u25CB \uD134 \xB7 \u2190\u2192 \uAEBE\uAE30 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2191\u2192/\u2190 \uB05D\uAEBE\uAE30 \uC29B"}},oS={gravityScale:1,frictionScale:1,restitutionScale:1,curveScale:1},aS=document.getElementById("canvas-container"),ou=document.getElementById("gesture-canvas"),Rn=new Ir;Rn.background=new Lt(396572);Rn.fog=new Pr(529190,.0082);var sc=new tn(68,window.innerWidth/Math.max(1,window.innerHeight),.2,180),lS=()=>window.innerWidth<768,xi=new bl({antialias:!0,powerPreference:"high-performance"});xi.setSize(window.innerWidth,window.innerHeight);xi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));xi.shadowMap.enabled=!0;xi.shadowMap.type=Na;xi.toneMapping=qr;xi.toneMappingExposure=1.12;aS.appendChild(xi.domElement);var cS=new Hr(14412542,995100,.95);Rn.add(cS);var zn=new Ks(16317180,1.48);zn.position.set(14,34,24);zn.castShadow=!0;var op=lS()?1024:2048;zn.shadow.mapSize.width=op;zn.shadow.mapSize.height=op;zn.shadow.camera.near=4;zn.shadow.camera.far=110;zn.shadow.camera.left=-22;zn.shadow.camera.right=22;zn.shadow.camera.top=42;zn.shadow.camera.bottom=-42;zn.shadow.bias=-5e-4;Rn.add(zn);var ap=new Ks(3718648,.52);ap.position.set(-18,16,-28);Rn.add(ap);var _n=jf(Rn,ct),Vt=new Rl,Oe=new ql,Ze=new Zl(ct),$e=new Yl(ct),lp=new mo,Re=new $l(lp),on=new Jl(sc,Rn,ct),pr=new tc(Rn,ct.ballRadius),rc=new Map,As=null;function hS(){for(let s of rc.values())s.dispose();rc.clear(),As&&(As.dispose(),As=null)}function au(s,t){hS();for(let e of s){let n=new go(Rn,e.role,e.number);n.sync({...e,stunDir:e.stunVelX?Math.sign(e.stunVelX):1},xo),rc.set(e.id,n)}t&&(As=new go(Rn,"GK",t.number),As.sync(t,xo))}function uS(s){let t=$e.getDefenders();for(let e of t){let n=rc.get(e.id);n&&n.sync({...e,stunDir:e.stunVelX?Math.sign(e.stunVelX):1},s)}As&&As.sync($e.getGoalkeeper(),s)}function Mo(){let s=$e.getDefenders();for(let e of s)Oe.syncDefenderBody(e.id,e.x,e.z,.62,1.85,e.active&&!e.beaten&&e.stunTimer<=0);let t=$e.getGoalkeeper();Oe.syncGoalkeeperBody(t.x,1,t.z,1.45,2.05)}function dS(s){let t=s.spinY||0;return{...s,curve:t,spin:{x:0,y:-t*18,z:0}}}var ec=[],fS=new te(.22,.22,.05);function np(s=0,t=1.6,e=!1){let n=e?[16436245,16096779,2282478,16317180,16707722]:[2282478,3462041,16436245,16317180,3718648];for(let i=0;i<48;i++){let r=new ae({color:n[i%n.length],side:we}),o=new lt(fS,r);o.position.set(s+(Math.random()-.5)*4.2,Math.max(.8,t)+(Math.random()-.3)*1.6,ct.goalZ+(Math.random()-.5)*1.8),Rn.add(o),ec.push({mesh:o,vx:(Math.random()-.5)*9.5,vy:4.5+Math.random()*8.5,vz:2+Math.random()*8.5,rx:(Math.random()-.5)*11,ry:(Math.random()-.5)*11,life:1.9+Math.random()*.6})}}function pS(s){for(let t=ec.length-1;t>=0;t--){let e=ec[t];if(e.life-=s,e.life<=0){Rn.remove(e.mesh),e.mesh.material.dispose(),ec.splice(t,1);continue}e.vy-=12.5*s,e.mesh.position.x+=e.vx*s,e.mesh.position.y+=e.vy*s,e.mesh.position.z+=e.vz*s,e.mesh.rotation.x+=e.rx*s,e.mesh.rotation.y+=e.ry*s}}var k={zoneVignette:document.getElementById("zone-vignette"),impactFlash:document.getElementById("impact-flash"),hudTop:document.getElementById("hud-top"),scoreValue:document.getElementById("score-value"),beatTarget:document.getElementById("beat-target"),comboPill:document.getElementById("combo-pill"),comboValue:document.getElementById("combo-value"),comboMult:document.getElementById("combo-mult"),waveBadge:document.getElementById("wave-badge"),btnWavePrev:document.getElementById("btn-wave-prev"),btnWaveNext:document.getElementById("btn-wave-next"),defAhead:document.getElementById("def-ahead"),defChip:document.querySelector(".tele-def"),goalDist:document.getElementById("goal-dist"),heartsRow:document.getElementById("hearts-row"),btnMute:document.getElementById("btn-mute"),btnLab:document.getElementById("btn-lab"),btnRestart:document.getElementById("btn-restart"),btnHudHome:document.getElementById("btn-hud-home"),shotLabTop:document.getElementById("shot-lab-top"),shotLabTelemetry:document.getElementById("shot-lab-telemetry"),btnLabMute:document.getElementById("btn-lab-mute"),btnLabPhysics:document.getElementById("btn-lab-physics"),btnShotLabHome:document.getElementById("btn-shot-lab-home"),shotLabPanel:document.getElementById("shot-lab-panel"),shotStyleHint:document.getElementById("shot-style-hint"),shotStyleBtns:Array.from(document.querySelectorAll("[data-shot-style]")),labPosBtns:Array.from(document.querySelectorAll("[data-lab-pos]")),labDistBtns:Array.from(document.querySelectorAll("[data-lab-dist]")),labDefBtns:Array.from(document.querySelectorAll("[data-lab-def]")),btnLabVec:document.getElementById("btn-lab-vec"),physicsLab:document.getElementById("physics-lab"),btnLabClose:document.getElementById("btn-lab-close"),btnLabReset:document.getElementById("btn-lab-reset"),sliderGravity:document.getElementById("slider-gravity"),valGravity:document.getElementById("val-gravity"),sliderFriction:document.getElementById("slider-friction"),valFriction:document.getElementById("val-friction"),sliderRestitution:document.getElementById("slider-restitution"),valRestitution:document.getElementById("val-restitution"),sliderCurve:document.getElementById("slider-curve"),valCurve:document.getElementById("val-curve"),toggleVectors:document.getElementById("toggle-vectors"),waveBanner:document.getElementById("wave-banner"),waveBannerKicker:document.getElementById("wave-banner-kicker"),waveBannerTitle:document.getElementById("wave-banner-title"),skillToast:document.getElementById("skill-toast"),resolutionCard:document.getElementById("resolution-card"),resKicker:document.getElementById("res-kicker"),resTitle:document.getElementById("res-title"),resPoints:document.getElementById("res-points"),resSub:document.getElementById("res-sub"),resChips:document.getElementById("res-chips"),recordToast:document.getElementById("record-toast"),gestureStrip:document.getElementById("gesture-strip"),overlayTitle:document.getElementById("overlay-title"),profileChips:Array.from(document.querySelectorAll(".profile-chip")),playerNameInput:document.getElementById("player-name-input"),btnStart:document.getElementById("btn-start"),btnPractice:document.getElementById("btn-practice"),btnShotLab:document.getElementById("btn-shot-lab"),titleLeaderboard:document.getElementById("title-leaderboard"),overlayGameOver:document.getElementById("overlay-gameover"),goRecordBadge:document.getElementById("go-record-badge"),goScore:document.getElementById("go-score"),goRankPill:document.getElementById("go-rank-pill"),goName:document.getElementById("go-name"),goStatWave:document.getElementById("go-stat-wave"),goStatGoals:document.getElementById("go-stat-goals"),goStatCombo:document.getElementById("go-stat-combo"),goStatLongest:document.getElementById("go-stat-longest"),gameoverLeaderboard:document.getElementById("gameover-leaderboard"),btnRematch:document.getElementById("btn-rematch"),btnShare:document.getElementById("btn-share"),btnHome:document.getElementById("btn-home"),toast:document.getElementById("toast")},de="MATCH",$t="TITLE",mi=0,xo=0,An=1,zi=null,So=0,gn=0,Qn=null,gi=0,ki=0,_o=0,nc=0,ic=0,vo=0,xn=!1,bo=3,ac=null,ur={...oS},Tn=mS(),Un={x:0,distance:20,defenderMode:"SWAY"},oc=null;function mS(){try{let s=window.localStorage?.getItem(rp);return or.includes(s)?s:"ANGLE_CURL"}catch{return"ANGLE_CURL"}}function gS(s){try{window.localStorage?.setItem(rp,s)}catch{}}function xS(){try{let s=window.localStorage?.getItem(sp);return s?s.slice(0,12):"\uD615"}catch{return"\uD615"}}function lu(s){try{window.localStorage?.setItem(sp,s)}catch{}}function cp(){return(k.playerNameInput.value.trim()||"\uD615").slice(0,12)}function lc(s){for(let t of k.profileChips)t.classList.toggle("active",t.dataset.name===s)}function cu(s,t){s.classList.remove(t),s.offsetWidth,s.classList.add(t)}function Eo(s){k.impactFlash.className="",k.impactFlash.offsetWidth,k.impactFlash.className=`flash-${s}`}function On(s,t="cyan",e=.85){k.skillToast.textContent=s,k.skillToast.className=`skill-toast ${t}`,cu(k.skillToast,t),_o=e}function as(){k.skillToast.classList.add("hidden"),_o=0}function hp(s=1.6){k.recordToast.classList.remove("hidden"),cu(k.recordToast,"record-banner"),nc=s}function up(s,t=2){k.toast.textContent=s,k.toast.classList.remove("hidden"),ic=t}function cc(){k.waveBanner.classList.add("hidden")}function _S(s,t,e){k.waveBanner.className="wave-banner";let n=de==="PRACTICE";t==="GOLDEN"?(k.waveBanner.classList.add("golden"),k.waveBannerKicker.textContent=n?"PRACTICE \xB7 \u2605 GOLDEN":"\u2605 GOLDEN WAVE",k.waveBannerTitle.textContent=n?`WAVE ${s} \xB7 ${e} DEF`:"\uACE8 \uB123\uC73C\uBA74 +1\u2665"):t==="WALL"?(k.waveBanner.classList.add("wall"),k.waveBannerKicker.textContent=n?"PRACTICE \xB7 \u{1F9F1} THE WALL":"\u{1F9F1} THE WALL",k.waveBannerTitle.textContent=`\uC810\uC218 x2 \xB7 WAVE ${s}`):(k.waveBannerKicker.textContent=n?`PRACTICE \xB7 WAVE ${s}`:`WAVE ${s}`,k.waveBannerTitle.textContent=`${e} DEF`)}function hc(){k.resolutionCard.classList.add("hidden")}function yo({variant:s,kicker:t,title:e,points:n=null,sub:i="",chips:r=[]}){k.resolutionCard.className=`resolution-card ${s}`,k.resKicker.textContent=t,k.resTitle.textContent=e,n!==null?(k.resPoints.textContent=`+${n.toLocaleString()}`,k.resPoints.classList.remove("hidden")):k.resPoints.classList.add("hidden"),i?(k.resSub.textContent=i,k.resSub.classList.remove("hidden")):k.resSub.classList.add("hidden"),k.resChips.replaceChildren();for(let o of r){let a=document.createElement("span");a.className=`bonus-chip ${o.tone||""}`.trim(),a.textContent=o.label,k.resChips.appendChild(a)}}function dp(s,t,e=!1){let n=e?s-bo:0;k.heartsRow.replaceChildren();for(let i=0;i<t;i++){let r=document.createElement("span");r.className="heart-icon",i<s||r.classList.add("empty"),n>0&&i===s-1&&r.classList.add("heal"),n<0&&i===s&&r.classList.add("lost"),r.textContent="\u2764\uFE0F",k.heartsRow.appendChild(r)}bo=s}function fp(){k.heartsRow.replaceChildren();let s=document.createElement("span");s.className="infinity-badge",s.textContent="\u221E \uBB34\uD55C",k.heartsRow.appendChild(s)}function pp(s,t,e=null){if(s.replaceChildren(),!t||t.length===0){let i=document.createElement("li");i.className="board-empty",i.textContent="\uCCAB \uAE30\uB85D\uC744 \uC138\uC6CC\uBCF4\uC138\uC694!",s.appendChild(i);return}let n=["\u{1F947}","\u{1F948}","\u{1F949}"];t.forEach((i,r)=>{let o=r+1,a=document.createElement("li");a.className="board-row",o===1&&a.classList.add("top-one"),e!==null&&o===e&&a.classList.add("current-run");let l=document.createElement("span");l.className="board-rank",l.textContent=n[r]||String(o);let c=document.createElement("span");c.className="board-name",c.textContent=i.name;let h=document.createElement("span");h.className="board-meta",h.textContent=`W${i.wave}`;let d=document.createElement("span");d.className="board-score",d.textContent=i.score.toLocaleString(),a.append(l,c,h,d),s.appendChild(a)})}function mp(s){let t=Re.getSnapshot();if(k.scoreValue.textContent=t.score.toLocaleString(),de==="PRACTICE")k.beatTarget.classList.remove("hidden","leading"),k.beatTarget.textContent="\u267E\uFE0F PRACTICE";else{let n=t.targetToBeat;n?(k.beatTarget.classList.remove("hidden"),n.isLeading?(k.beatTarget.classList.add("leading"),k.beatTarget.textContent=`\u{1F451} #1 +${n.diff.toLocaleString()}`):(k.beatTarget.classList.remove("leading"),k.beatTarget.textContent=n.diff===0?`TIED ${n.targetName}`:`Beat ${n.targetName} \xB7 ${n.diff.toLocaleString()}`)):k.beatTarget.classList.add("hidden")}t.comboCount>0||t.inZone?(k.comboPill.classList.remove("hidden"),k.comboValue.textContent=String(t.comboCount),k.comboMult.textContent=t.inZone?"ZONE x2":`x${t.comboMultiplier.toFixed(1)}`,k.comboPill.classList.toggle("zone",t.inZone)):(k.comboPill.classList.add("hidden"),k.comboPill.classList.remove("zone")),k.zoneVignette.classList.toggle("active",t.inZone&&$t!=="TITLE"&&$t!=="GAME_OVER"),zi==="GOLDEN"?(k.waveBadge.className="tele-chip tele-wave golden",k.waveBadge.textContent=`\u2605 GOLDEN W${An}`):zi==="WALL"?(k.waveBadge.className="tele-chip tele-wave wall",k.waveBadge.textContent=`WALL x2 W${An}`):(k.waveBadge.className="tele-chip tele-wave",k.waveBadge.textContent=`W${An}`);let e=s.defendersAhead;e===0?(k.defChip.classList.add("one-v-one"),k.defAhead.textContent="1v1!"):(k.defChip.classList.remove("one-v-one"),k.defAhead.textContent=String(e)),k.goalDist.textContent=`${Math.round(s.distanceToGoal)}m`,de==="PRACTICE"?k.heartsRow.querySelector(".infinity-badge")||fp():t.hearts!==bo&&dp(t.hearts,t.maxHearts,!0)}function fr(s){gi=0,ki=0,rn.timeScale=1,Qn=null,So=0,gn=0,vo=0,hc(),as();let t=$e.spawnWave(s);An=s,zi=t.isSpecialWave,_n.setSpecialWave(zi),_n.setZoneMode(Re.inZone),Oe.resetRun(t.defenders),Ze.reset(s),pr.clearTrail(),on.reset(),au(t.defenders,t.goalkeeper),Mo();let e=$e.getLaneTelemetry(Ze.x,Ze.z);_n.setOpenAngles(e.openAngles),mp(e),$t="WAVE_INTRO",mi=.55,vn.setEnabled(!1),k.hudTop.classList.remove("hidden"),k.gestureStrip.classList.remove("hidden"),_S(s,zi,t.defenders.length),Vt.playWhistle("kickoff")}function wo(s,{announce:t=!1}={}){Tn=or.includes(s)?s:"ANGLE_CURL",gS(Tn),typeof vn<"u"&&vn&&vn.setShotStyle(Tn);let e=os[Tn]||os.ANGLE_CURL;for(let n of k.shotStyleBtns)n.classList.toggle("active",n.dataset.shotStyle===Tn);k.shotStyleHint&&(k.shotStyleHint.textContent=e.hint),k.gestureStrip&&(k.gestureStrip.textContent=e.strip),de==="SHOT_LAB"&&$t==="DRIBBLE"&&k.shotLabTelemetry&&(k.shotLabTelemetry.textContent=`${e.shortLabel} \xB7 SWIPE TO SHOOT`),t&&On(e.shortLabel,"cyan",.65)}function uc(){for(let s of k.labPosBtns)s.classList.toggle("active",Number(s.dataset.labPos)===Un.x);for(let s of k.labDistBtns)s.classList.toggle("active",Number(s.dataset.labDist)===Un.distance);for(let s of k.labDefBtns)s.classList.toggle("active",s.dataset.labDef===Un.defenderMode);k.btnLabVec&&k.btnLabVec.classList.toggle("active",!!k.toggleVectors?.checked)}function To(){gi=0,ki=0,rn.timeScale=1,Qn=null,So=0,gn=0,vo=0,oc=null,cc(),hc(),as(),_n.setSpecialWave(null),_n.setZoneMode(!1);let s=$e.spawnShotLab({strikerX:Un.x,distance:Un.distance,defenderMode:Un.defenderMode});Ze.setupShotLabSpot({x:Un.x,distance:Un.distance,gkX:$e.getGoalkeeper().x}),Oe.resetRun(s.defenders);let t=Ze.getBallDribbleTarget();Oe.ballBody.position.set(t.x,ct.ballRadius,t.z),Oe.ballBody.velocity.set(0,0,0),Oe.ballBody.angularVelocity.set(0,0,0),Oe.ballBody.updateAABB(),au(s.defenders,s.goalkeeper),Mo(),pr.clearTrail(),on.reset();let e=$e.getLaneTelemetry(Ze.x,Ze.z);_n.setOpenAngles(e.openAngles),$t="DRIBBLE",vn.setEnabled(!xn);let n=os[Tn]||os.ANGLE_CURL;k.shotLabTelemetry.textContent=`${n.shortLabel} \xB7 SWIPE TO SHOOT`}function gp(){Vt.unlock(),de="SHOT_LAB",ls(!1),k.overlayTitle.classList.add("hidden"),k.overlayGameOver.classList.add("hidden"),k.hudTop.classList.add("hidden"),k.gestureStrip.classList.add("hidden"),k.recordToast.classList.add("hidden"),k.zoneVignette.classList.remove("active"),k.shotLabTop.classList.remove("hidden"),k.shotLabPanel.classList.remove("hidden"),wo(Tn),uc(),To()}function dc(s=1){Vt.unlock(),de="PRACTICE",ls(!1),k.overlayTitle.classList.add("hidden"),k.overlayGameOver.classList.add("hidden"),k.shotLabTop.classList.add("hidden"),k.shotLabPanel.classList.add("hidden"),k.recordToast.classList.add("hidden"),k.hudTop.classList.remove("hidden"),k.gestureStrip.classList.remove("hidden"),k.btnHudHome.classList.remove("hidden"),k.btnWavePrev.classList.remove("hidden"),k.btnWaveNext.classList.remove("hidden"),wo(Tn),Re.startNewGame(cp()),bo=Re.maxHearts,fp(),ac=null,fr(s)}function dr(){Vt.unlock(),de="MATCH",ls(!1);let s=cp();lu(s),k.playerNameInput.value=s,lc(s),k.shotLabTop.classList.add("hidden"),k.shotLabPanel.classList.add("hidden"),k.overlayTitle.classList.add("hidden"),k.overlayGameOver.classList.add("hidden"),k.recordToast.classList.add("hidden"),k.btnHudHome.classList.add("hidden"),k.btnWavePrev.classList.add("hidden"),k.btnWaveNext.classList.add("hidden"),wo(Tn);let t=Re.startNewGame(s);bo=t.hearts,dp(t.hearts,t.maxHearts,!1),ac=null,fr(1)}function fc(){de="MATCH",$t="TITLE",ls(!1),rn.timeScale=1,gi=0,ki=0,Qn=null,vn.setEnabled(!1),cc(),hc(),as(),k.recordToast.classList.add("hidden"),k.zoneVignette.classList.remove("active"),k.hudTop.classList.add("hidden"),k.btnHudHome.classList.add("hidden"),k.btnWavePrev.classList.add("hidden"),k.btnWaveNext.classList.add("hidden"),k.shotLabTop.classList.add("hidden"),k.shotLabPanel.classList.add("hidden"),k.gestureStrip.classList.add("hidden"),k.overlayGameOver.classList.add("hidden"),k.overlayTitle.classList.remove("hidden");let s=$e.spawnWave(1);An=1,zi=null,_n.setSpecialWave(null),_n.setZoneMode(!1),Oe.resetRun(s.defenders),Ze.reset(1),pr.clearTrail(),on.reset(),au(s.defenders,s.goalkeeper),Mo(),pp(k.titleLeaderboard,lp.getEntries())}function vS(){let s=Re.finalizeGame();ac=s,$t="GAME_OVER",rn.timeScale=1,gi=0,vn.setEnabled(!1),cc(),hc(),as(),k.zoneVignette.classList.remove("active"),k.gestureStrip.classList.add("hidden"),k.overlayGameOver.classList.remove("hidden"),k.goRecordBadge.classList.toggle("hidden",!s.isNewBest),k.goScore.textContent=s.summary.score.toLocaleString(),k.goRankPill.textContent=s.rank?`#${s.rank}`:"TOP 10+",k.goName.textContent=s.summary.name,k.goStatWave.textContent=`W${s.summary.wave}`,k.goStatGoals.textContent=String(s.summary.goalsScored),k.goStatCombo.textContent=`${s.summary.maxCombo}x`,k.goStatLongest.textContent=`${s.summary.longestGoal.toFixed(1)}m`,pp(k.gameoverLeaderboard,s.entries,s.rank),Vt.playWhistle("fulltime")}function yS(s){if(Vt.unlock(),$t!=="DRIBBLE"||xn)return;let t=Ze.triggerGesture(s,$e);if(t.accepted){if(s.type==="CUT")Vt.playWhoosh("CUT"),Vt.haptic(16),on.triggerFovPunch(3.5),On("CUT!","emerald",.65);else if(s.type==="MARSEILLE_TURN")Vt.playWhoosh("MARSEILLE"),Vt.haptic([18,22,20]),on.triggerFovPunch(6.5),On("MARSEILLE 360\xB0!","gold",.85);else if(s.type==="PHANTOM_DRIBBLE")Vt.playWhoosh("PHANTOM"),Vt.haptic([16,18,16]),on.triggerFovPunch(7.5),t.stunnedIds&&t.stunnedIds.length>0?(on.addShake(.2),On("ANKLE BREAKER!","magenta",.95)):On("PHANTOM!","magenta",.78);else if(s.type==="SHOOT"){So=$e.getLaneTelemetry(t.originPos.x,t.originPos.z).defendersAhead,gn=Math.max(-1,Math.min(1,t.curve??0));let n=t.aimOffset??0,i=de!=="SHOT_LAB"&&Re.inZone;Oe.shootFixedPower(t.originPos,gn,i,t.aimYaw,n),$e.onShotFired(t.originPos.x,t.originPos.z,gn,fo,t.aimYaw,n);let r=Math.round(n*(.23*180/Math.PI)),o=Math.abs(gn)<.05?"STRAIGHT":gn>0?"RIGHT CURL":"LEFT CURL",a=`aim ${r>0?"+":""}${r}\xB0`,l=`curve ${gn>=0?"+":""}${gn.toFixed(2)}`,c=t.shotStyle||Tn,h=(os[c]||os.ANGLE_CURL).shortLabel;oc={styleShort:h,curveText:o,aimDeg:r,aimStr:a,curveStr:l,distM:Math.round(Math.hypot(t.originPos.x,Math.max(0,t.originPos.z-ct.goalZ)))},de==="SHOT_LAB"&&(k.shotLabTelemetry.textContent=`${h} \xB7 ${o} \xB7 ${a} \xB7 ${l}`),$t="SHOT_FLIGHT",vn.setEnabled(!1),Vt.playKick(i?1:.78),Vt.haptic(i?[28,18,22]:26),on.addShake(i?.24:.14),on.triggerFovPunch(i?9.5:5.5),Math.abs(gn)>=.05?On(gn<0?"\u2190 CURVE SHOT!":"CURVE SHOT! \u2192","amber",.75):Math.abs(r)>=3?On(`AIM ${r>0?"+":""}${r}\xB0!`,"cyan",.65):de==="SHOT_LAB"&&On("STRAIGHT SHOT!","cyan",.65)}}}function MS(s){let t=Re.recordDodge({skill:s.skill,perfectTiming:s.perfectTiming,closeShave:s.closeShave});Vt.playComboChime(t.comboCount),cu(k.comboPill,"pop"),t.enteredZone?(Vt.playZoneStart(),_n.setZoneMode(!0),on.triggerFovPunch(10),Eo("zone"),On("\u26A1 ZONE MODE x2!","gold",1.15)):s.perfectTiming?(gi=.16,rn.timeScale=.35,on.triggerFovPunch(8),Vt.haptic([20,18,28]),On(s.closeShave?`PERFECT & CLOSE! +${t.points}`:`PERFECT! +${t.points}`,"cyan",.85)):s.closeShave&&(Vt.haptic(20),On(`CLOSE SHAVE! +${t.points}`,"emerald",.78)),t.beatRecordNow&&de!=="PRACTICE"&&hp(1.65)}function xp(s=null){if(oc)return oc;let t=s?.curve??gn,e=s?.aimOffset??0,n=Math.round(e*(.23*180/Math.PI)),i=Math.abs(t)<.05?"STRAIGHT":t>0?"RIGHT CURL":"LEFT CURL";return{styleShort:(os[Tn]||os.ANGLE_CURL).shortLabel,curveText:i,aimDeg:n,aimStr:`aim ${n>0?"+":""}${n}\xB0`,curveStr:`curve ${t>=0?"+":""}${t.toFixed(2)}`,distM:Math.round(s?.distance??Un.distance)}}function ru(s,t={}){vn.setEnabled(!1),gi=0,ki=0,rn.timeScale=1;let e="MISS",n="WIDE!",i="",r=.32,o="miss",a="WIDE";if(s==="blocked")Vt.playBlock(),e="DEFLECTED",n="BLOCKED!",i="\uC218\uBE44\uC218\uC5D0\uAC8C \uB9C9\uD614\uC5B4\uC694",r=.35,a="BLOCKED";else if(s==="saved")Vt.playSave(),e="KEEPER",n="SUPER SAVE!",i="\uACE8\uD0A4\uD37C \uC120\uBC29!",r=.35,a="SAVED";else if(s==="tackled")Vt.playTackle(),e="DISPOSSESSED",n="TACKLED!",i="\uD0C0\uC774\uBC0D\uC744 \uB193\uCCE4\uC5B4\uC694",r=.42,a="TACKLED";else if(s==="post_miss")o="post",e="POST CLANG!!",n="SO CLOSE!",i=t.missCm?`${t.missCm}cm OFF!`:"\uACE8\uB300\uB97C \uB9DE\uACE0 \uD295\uACBC\uC5B4\uC694",r=.38,a="POST";else{let c=Math.max(1,Math.round(t.missCm||100));e=c<=90?"RAZOR CLOSE":"OFF TARGET",n=c<=90?"SO CLOSE!":"WIDE!",i=c<=90?`${c}cm OFF!`:`${(c/100).toFixed(1)}m OFF`,r=.28,a="WIDE"}if(on.addShake(r),Vt.haptic([50,28,50]),Eo(s==="post_miss"?"post":"miss"),as(),de==="SHOT_LAB"){let c=xp();k.shotLabTelemetry.textContent=`${c.styleShort} \xB7 ${c.curveText} \xB7 ${c.aimStr} \xB7 ${c.curveStr} \xB7 ${a}`,yo({variant:o,kicker:`SHOT LAB \xB7 ${a}`,title:n,sub:`${c.curveText} \xB7 ${i}`,chips:[{label:c.aimStr,tone:"cyan"},{label:c.curveStr,tone:"amber"},{label:`${c.distM}m`,tone:"emerald"},{label:a,tone:o==="post"?"gold":"magenta"}]}),$t="RESOLUTION",mi=1.15,Qn={kind:"RESET_SHOT_LAB"};return}if(de==="PRACTICE"){Re.comboCount=0,Re.comboMultiplier=1,Re.inZone=!1,Re.hearts=Re.maxHearts,_n.setZoneMode(!1),yo({variant:o,kicker:e,title:n,sub:i,chips:[{label:"\u221E RETRY",tone:"cyan"}]}),$t="RESOLUTION",mi=1,Qn={kind:"RETRY_WAVE",wave:An};return}let l=Re.recordMiss(s.toUpperCase());_n.setZoneMode(!1),yo({variant:o,kicker:e,title:n,sub:i,chips:l.gameOver?[{label:"GAME OVER",tone:"magenta"}]:[]}),$t="RESOLUTION",mi=1.25,Qn=l.gameOver?{kind:"GAME_OVER"}:{kind:"RETRY_WAVE",wave:Re.wave}}function SS(s){if(vn.setEnabled(!1),gi=0,de==="SHOT_LAB"){Vt.playGoalCheer(),Vt.haptic([40,20,50,20,85]),on.addShake(.42),Eo("goal"),np(s.impactX,s.impactY,!1);let o=xp(s),a=Math.round(s.distance??o.distM);k.shotLabTelemetry.textContent=`${o.styleShort} \xB7 ${o.curveText} \xB7 ${o.aimStr} \xB7 ${o.curveStr} \xB7 GOAL!`;let l=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":"GOAL!!";as(),yo({variant:"goal",kicker:"SHOT LAB \xB7 GOAL",title:l,sub:`${o.curveText} \xB7 ${o.aimStr} \xB7 ${o.curveStr}`,chips:[{label:o.aimStr,tone:"cyan"},{label:o.curveStr,tone:"amber"},{label:`${a}m`,tone:"emerald"},{label:"GOAL!",tone:"gold"}]}),$t="RESOLUTION",mi=1.15,ki=.35,rn.timeScale=.55,Qn={kind:"RESET_SHOT_LAB"};return}let t=Re.recordGoal({distance:s.distance,defendersAheadAtShot:So,curve:s.curve,topCorner:s.topCorner,postAndIn:s.postAndIn,isSpecialWave:zi}),e=de==="PRACTICE";e&&(Re.hearts=Re.maxHearts),Vt.playGoalCheer(),Vt.haptic([40,20,50,20,85]),on.addShake(.42),Eo("goal"),np(s.impactX,s.impactY,zi==="GOLDEN"||Re.inZone);let n=Math.round(s.distance),i=[];for(let o of t.breakdown)o.label==="GOAL_BASE"?i.push({label:`GOAL +${o.points}`,tone:"emerald"}):o.label==="DEFENDER_THREADED"?i.push({label:`${So} THREADED +${o.points}`,tone:"cyan"}):o.label==="LONG_RANGE"?i.push({label:`${n}M SNIPE! +${o.points}`,tone:"gold"}):o.label==="CURVE_GOAL"?i.push({label:`CURVE +${o.points}`,tone:"amber"}):o.label==="TOP_CORNER"?i.push({label:`TOP CORNER! +${o.points}`,tone:"gold"}):o.label==="POST_AND_IN"&&i.push({label:`POST & IN! +${o.points}`,tone:"gold"});t.zoneMult===2&&i.push({label:"ZONE x2!",tone:"cyan"}),t.waveMult===2&&i.push({label:"WALL x2!",tone:"magenta"}),!e&&t.healedHeart&&i.push({label:"+1 HEART!",tone:"gold"}),!e&&t.beatRecordNow&&(i.push({label:"NEW #1 RECORD!",tone:"gold"}),hp(1.8));let r=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":n>=24?`${n}M ROCKET!`:"GOAL!!";as(),yo({variant:"goal",kicker:e?`PRACTICE \xB7 W${An} CLEAR`:`WAVE ${An} CLEAR`,title:r,points:t.points,sub:t.totalMultiplier>1?`MULTIPLIER x${t.totalMultiplier.toFixed(1)}`:"",chips:i}),$t="RESOLUTION",mi=1.65,ki=.45,rn.timeScale=.48,Qn={kind:"NEXT_WAVE",wave:e?An+1:t.wave}}function bS(s){for(let t of s)t.type==="post"?(Vt.playPostHit(),on.addShake(.45),Vt.haptic([45,25,45]),Eo("post"),On("POST CLANG!!","gold",.9)):$t==="SHOT_FLIGHT"&&(t.type==="goal"?SS(t.meta):(t.type==="blocked"||t.type==="saved"||t.type==="wide"||t.type==="post_miss")&&ru(t.type,t))}var rn=new Tl({fixedDt:1/60,onFixedUpdate:s=>{if(!xn)if($t==="DRIBBLE"){let t=$e.getGoalkeeper().x;Ze.update(s,t);let e=Ze.getState(),n=Ze.getBallDribbleTarget();Oe.setBallDribbleTarget(n.x,n.z,s);let i=Oe.getBallTransform(),r=$e.update(s,e,!1,i.pos);for(let o of r)if(o.type==="dodged")MS(o);else if(o.type==="tackled"&&$t==="DRIBBLE"){ru("tackled");break}Mo(),Oe.step(s),de!=="SHOT_LAB"&&$t==="DRIBBLE"&&Ze.z<=ct.goalZ+2.45?(vo+=s,vo>.55&&ru("tackled")):vo=0}else if($t==="SHOT_FLIGHT"){let t=Ze.getState(),e=Oe.getBallTransform();$e.update(s,t,!0,e.pos),Mo();let n=Oe.step(s);bS(n)}else $t==="RESOLUTION"&&Oe.step(s)},onRender:s=>{let t=xn?0:s;if(!xn){if(xo+=s,$t==="WAVE_INTRO")mi-=s,mi<=0&&(cc(),$t="DRIBBLE",vn.setEnabled(!0));else if($t==="RESOLUTION"&&(mi-=s,mi<=0&&Qn)){let c=Qn;Qn=null,c.kind==="NEXT_WAVE"?(Re.startNextWave(),fr(c.wave)):c.kind==="RETRY_WAVE"?fr(c.wave):c.kind==="GAME_OVER"?vS():c.kind==="RESET_SHOT_LAB"&&To()}if(gi>0)gi=Math.max(0,gi-s),rn.timeScale=.35;else if($t==="SHOT_FLIGHT"){let c=Oe.getBallTransform(),h=c.pos.z<ct.goalZ+10&&c.pos.z>ct.goalZ-1.5,d=Math.abs(gn)>.15||de!=="SHOT_LAB"&&Re.inZone,u=h&&d?.42:1;rn.timeScale+=(u-rn.timeScale)*Math.min(1,s*9)}else $t==="RESOLUTION"&&ki>0?(ki=Math.max(0,ki-s),rn.timeScale+=(1-rn.timeScale)*Math.min(1,s*5)):rn.timeScale=1;_o>0&&(_o-=s,_o<=0&&as()),nc>0&&(nc-=s,nc<=0&&k.recordToast.classList.add("hidden"))}ic>0&&(ic-=s,ic<=0&&k.toast.classList.add("hidden"));let e=Oe.getBallTransform(),n=dS(e),i=Ze.getState(),r={...i,skillDuration:1,skillTimer:1-(i.skillProgress??0),lastCurve:gn},o=$t==="TITLE"||$t==="GAME_OVER"?"TITLE":$t==="SHOT_FLIGHT"||$t==="RESOLUTION"&&i.hasShot?"SHOT_CAM":"DRIBBLE",a=de!=="SHOT_LAB"&&Re.inZone&&o!=="TITLE";on.update(t,r,n,o,a),pr.sync(n,t*rn.timeScale,{inZone:a,isGoldenWave:de!=="SHOT_LAB"&&zi==="GOLDEN"}),uS(xo);let l=$e.getLaneTelemetry(Ze.x,Ze.z);$t==="DRIBBLE"||$t==="WAVE_INTRO"?_n.setOpenAngles(l.openAngles):$t==="TITLE"&&_n.setOpenAngles({left:.4,center:.7,right:.4}),_n.update(t,xo),xn||pS(s),(de==="MATCH"||de==="PRACTICE")&&$t!=="TITLE"&&$t!=="GAME_OVER"&&mp(l),vn.renderTrail(t),xi.render(Rn,sc)}}),vn=new Al(ou,yS,{shotStyle:Tn}),_p=s=>{s.preventDefault()};ou.addEventListener("touchstart",_p,{passive:!1});ou.addEventListener("touchmove",_p,{passive:!1});var vp=xS();k.playerNameInput.value=vp;lc(vp);for(let s of k.profileChips)s.addEventListener("click",()=>{let t=s.dataset.name||"\uD615";k.playerNameInput.value=t,lu(t),lc(t),Vt.unlock(),Vt.haptic(12)});k.playerNameInput.addEventListener("input",()=>{let s=k.playerNameInput.value.trim();lc(s),s&&lu(s)});k.btnStart.addEventListener("click",dr);k.btnPractice.addEventListener("click",()=>dc(1));k.btnShotLab.addEventListener("click",gp);k.btnShotLabHome.addEventListener("click",fc);k.btnHudHome.addEventListener("click",fc);k.btnWavePrev.addEventListener("click",()=>{de==="PRACTICE"&&(Vt.unlock(),Vt.haptic(12),fr(Math.max(1,An-1)))});k.btnWaveNext.addEventListener("click",()=>{de==="PRACTICE"&&(Vt.unlock(),Vt.haptic(12),fr(Math.min(12,An+1)))});k.btnRematch.addEventListener("click",dr);k.btnHome.addEventListener("click",fc);k.btnRestart.addEventListener("click",()=>{de==="PRACTICE"?dc(An):dr()});function ES(s){let t=s?"\u{1F507}":"\u{1F50A}";k.btnMute.textContent=t,k.btnMute.classList.toggle("active",s),k.btnLabMute&&(k.btnLabMute.textContent=t,k.btnLabMute.classList.toggle("active",s))}function hu(){let s=Vt.toggleMute();ES(s)}k.btnMute.addEventListener("click",hu);k.btnLabMute.addEventListener("click",hu);function ls(s){xn=!!s,k.physicsLab.classList.toggle("hidden",!xn),k.btnLab.classList.toggle("active",xn),k.btnLabPhysics&&k.btnLabPhysics.classList.toggle("active",xn),vn.setEnabled(!xn&&$t==="DRIBBLE")}k.btnLab.addEventListener("click",()=>ls(!xn));k.btnLabPhysics.addEventListener("click",()=>ls(!xn));k.btnLabClose.addEventListener("click",()=>ls(!1));function Ao(){ur={gravityScale:parseFloat(k.sliderGravity.value),frictionScale:parseFloat(k.sliderFriction.value),restitutionScale:parseFloat(k.sliderRestitution.value),curveScale:parseFloat(k.sliderCurve.value)},k.valGravity.textContent=`${ur.gravityScale.toFixed(2)}x`,k.valFriction.textContent=`${ur.frictionScale.toFixed(2)}x`,k.valRestitution.textContent=`${ur.restitutionScale.toFixed(2)}x`,k.valCurve.textContent=`${ur.curveScale.toFixed(2)}x`,Oe.setModifiers(ur)}k.sliderGravity.addEventListener("input",Ao);k.sliderFriction.addEventListener("input",Ao);k.sliderRestitution.addEventListener("input",Ao);k.sliderCurve.addEventListener("input",Ao);k.toggleVectors.addEventListener("change",()=>{let s=!!k.toggleVectors.checked;pr.setShowVectors(s),k.btnLabVec&&k.btnLabVec.classList.toggle("active",s)});k.btnLabVec.addEventListener("click",()=>{Vt.unlock(),Vt.haptic(12);let s=!k.toggleVectors.checked;k.toggleVectors.checked=s,pr.setShowVectors(s),k.btnLabVec.classList.toggle("active",s)});for(let s of k.shotStyleBtns)s.addEventListener("click",()=>{Vt.unlock(),Vt.haptic(12),wo(s.dataset.shotStyle,{announce:!0})});for(let s of k.labPosBtns)s.addEventListener("click",()=>{Vt.unlock(),Vt.haptic(12),Un.x=Number(s.dataset.labPos)||0,uc(),To()});for(let s of k.labDistBtns)s.addEventListener("click",()=>{Vt.unlock(),Vt.haptic(12),Un.distance=Number(s.dataset.labDist)||20,uc(),To()});for(let s of k.labDefBtns)s.addEventListener("click",()=>{Vt.unlock(),Vt.haptic(12),Un.defenderMode=s.dataset.labDef||"SWAY",uc(),To()});k.btnLabReset.addEventListener("click",()=>{k.sliderGravity.value="1",k.sliderFriction.value="1",k.sliderRestitution.value="1",k.sliderCurve.value="1",Ao(),up("\uBB3C\uB9AC \uC124\uC815 \uCD08\uAE30\uD654 \uC644\uB8CC",1.4)});async function wS(){let s=ac?.summary||Re.getSnapshot(),e=`\u26BD STRIKER POV
${s.name||s.playerName||"STRIKER"} \xB7 ${s.score.toLocaleString()} PTS
Wave ${s.wave} \xB7 ${s.goalsScored}\uACE8 \xB7 Best ${s.maxCombo}x \xB7 ${Number(s.longestGoal||0).toFixed(1)}m`;try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")await navigator.clipboard.writeText(e);else throw new Error("Clipboard unavailable")}catch{let n=document.createElement("textarea");n.value=e,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select();try{document.execCommand("copy")}catch{}document.body.removeChild(n)}up("\u{1F4CB} \uC810\uC218\uAC00 \uBCF5\uC0AC\uB410\uC5B4\uC694!",2)}k.btnShare.addEventListener("click",wS);window.addEventListener("keydown",s=>{let t=s.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT"){s.key==="Enter"&&$t==="TITLE"&&(s.preventDefault(),dr());return}s.code==="KeyL"?ls(!xn):s.code==="KeyM"?hu():s.code==="KeyR"&&de==="PRACTICE"&&$t!=="TITLE"?dc(An):(s.code==="KeyR"&&de==="MATCH"&&$t==="GAME_OVER"||s.code==="Enter"&&de==="MATCH"&&($t==="TITLE"||$t==="GAME_OVER"))&&dr()});function yp(){let s=window.innerWidth,t=Math.max(1,window.innerHeight);sc.aspect=s/t,sc.updateProjectionMatrix(),xi.setSize(s,t),xi.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),vn.resize()}window.addEventListener("resize",yp);yp();wo(Tn);var ip=new URLSearchParams(window.location.search).get("mode");ip==="shotlab"?gp():ip==="practice"?dc(1):fc();rn.start();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
