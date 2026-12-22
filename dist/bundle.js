(()=>{var wu=0,mh=1,Au=2;var fo=1,ja=2,dr=3,ps=0,ii=1,Le=2,Ls=0,ur=1,vi=2,gh=3,xh=4,Ru=5;var Ns=100,Cu=101,Pu=102,Iu=103,Lu=104,Nu=200,Bu=201,Du=202,Fu=203,yh=204,_h=205,Ou=206,Uu=207,zu=208,ku=209,Hu=210,Gu=211,Vu=212,Wu=213,Xu=214,va=0,Ma=1,Sa=2,tr=3,ba=4,Ea=5,Ta=6,wa=7,vh=0,qu=1,Yu=2,xn=0,Mh=1,Sh=2,bh=3,po=4,Eh=5,Th=6,wh=7;var Ah=300,Bs=301,fr=302,Qa=303,tl=304,fn=1e3,Vi=1001,Aa=1002,je=1003,Zu=1004;var mo=1005;var yi=1006,el=1007;var kn=1008;var Ai=1009,Rh=1010,Ch=1011,pr=1012,il=1013,sn=1014,rn=1015,on=1016,nl=1017,sl=1018,Ds=1020,Ph=35902,Ih=35899,Lh=1021,Nh=1022,an=1023,Fn=1026,Hn=1027,Bh=1028,rl=1029,ms=1030,ol=1031;var al=1033,go=33776,xo=33777,yo=33778,_o=33779,ll=35840,cl=35841,hl=35842,dl=35843,ul=36196,fl=37492,pl=37496,ml=37488,gl=37489,vo=37490,xl=37491,yl=37808,_l=37809,vl=37810,Ml=37811,Sl=37812,bl=37813,El=37814,Tl=37815,wl=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Il=37821,Ll=36492,Nl=36494,Bl=36495,Dl=36283,Fl=36284,Mo=36285,Ol=36286;var Xr=2300,Ra=2301,ya=2302,ah=2303,lh=2400,ch=2401,hh=2402;var Ku=3200;var Ul=0,$u=1,Gn="",Be="srgb",qr="srgb-linear",Yr="linear",ue="srgb";var _a=7680;var Ju=519,ju=512,Qu=513,tf=514,Dh=515,ef=516,nf=517,Fh=518,Oh=519,sf=35044;var Uh="300 es",Wi=2e3,er=2001;function cm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function hm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rf(){let s=Zr("canvas");return s.style.display="block",s}var Qd={},ir=null;function zh(...s){let t="THREE."+s.shift();ir?ir("log",t,...s):console.log(t,...s)}function of(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=of(s);let t="THREE."+s.shift();if(ir)ir("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Vt(...s){s=of(s);let t="THREE."+s.shift();if(ir)ir("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Gr(...s){let t=s.join(" ");t in Qd||(Qd[t]=!0,zt(...s))}function af(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var lf={[va]:va,[Sa]:Ta,[ba]:ba,[tr]:Ea,[Ma]:Ma,[Ta]:Sa,[wa]:wa,[Ea]:tr},pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,Vr=Math.PI/180,nr=180/Math.PI;function mr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function kh(s,t){return(s%t+t)%t}function dm(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function um(s,t,e){return s!==t?(e-s)/(t-s):0}function Wr(s,t,e){return(1-e)*s+e*t}function fm(s,t,e,i){return Wr(s,t,1-Math.exp(-e*i))}function pm(s,t=1){return t-Math.abs(kh(s,t*2)-t)}function mm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function gm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function xm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ym(s,t){return s+Math.random()*(t-s)}function _m(s){return s*(.5-Math.random())}function vm(s){s!==void 0&&(tu=s);let t=tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mm(s){return s*Vr}function Sm(s){return s*nr}function bm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Em(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Hh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tm(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(n){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Gh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cf(s,t){if(t.constructor===Float32Array)return s;let e=Gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function hf(s,t){if(t.constructor===Float32Array)return s;let e=Gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var se={DEG2RAD:Vr,RAD2DEG:nr,generateUUID:mr,clamp:ee,euclideanModulo:kh,mapLinear:dm,inverseLerp:um,lerp:Wr,damp:fm,pingpong:pm,smoothstep:mm,smootherstep:gm,randInt:xm,randFloat:ym,randFloatSpread:_m,seededRandom:vm,degToRad:Mm,radToDeg:Sm,isPowerOfTwo:bm,ceilPowerOfTwo:Em,floorPowerOfTwo:Hh,setQuaternionFromProperEuler:Tm,normalize:hf,denormalize:cf},Kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let x=1-a;if(g<.9995){let p=Math.acos(g),S=Math.sin(p);x=Math.sin(x*p)/S,a=Math.sin(a*p)/S,l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+_*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+_*a;let p=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=p,c*=p,h*=p,u*=p}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zc.copy(this).projectOnVector(t),this.sub(zc)}reflect(t){return this.sub(zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zc=new H,eu=new hi,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=n[0],g=n[3],x=n[6],p=n[1],S=n[4],v=n[7],E=n[2],b=n[5],y=n[8];return r[0]=o*_+a*p+l*E,r[3]=o*g+a*S+l*b,r[6]=o*x+a*v+l*y,r[1]=c*_+h*p+u*E,r[4]=c*g+h*S+u*b,r[7]=c*x+h*v+u*y,r[2]=d*_+f*p+m*E,r[5]=d*g+f*S+m*b,r[8]=d*x+f*v+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(n*c-h*i)*_,t[2]=(a*i-n*o)*_,t[3]=d*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(t,e)),this}rotate(t){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kc=new Xt,iu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let s={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(n.r=Dn(n.r),n.g=Dn(n.g),n.b=Dn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(n.r=Qs(n.r),n.g=Qs(n.g),n.b=Qs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gn?Yr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[qr]:{primaries:t,whitePoint:i,transfer:Yr,toXYZ:iu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:iu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),s}var te=wm();function Dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ks,Ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=Zr("canvas")),ks.width=t.width,ks.height=t.height;let n=ks.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Dn(e[i]/255)*255):e[i]=Dn(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Am=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Hc(n[o].image)):r.push(Hc(n[o]))}else r=Hc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Hc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ca.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Rm=0,Gc=new H,_i=class s extends pn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Vi,n=Vi,r=yi,o=kn,a=an,l=Ai,c=s.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=mr(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fn:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fn:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=Ah;_i.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(f+1)/2,E=(x+1)/2,b=(h+d)/4,y=(u+_)/4,M=(m+g)/4;return S>v&&S>E?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=b/i,r=y/i):v>E?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=b/n,r=M/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=y/r,n=M/r),this.set(i,n,r,e),this}let p=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(p)<.001&&(p=1),this.x=(g-m)/p,this.y=(u-_)/p,this.z=(d-h)/p,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends pn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new _i({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends Pa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Kr=class extends _i{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends _i{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,m,_,g)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,m,_,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=m,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Pm)}lookAt(t,e,i){let n=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),ns.crossVectors(i,Ii),ns.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),ns.crossVectors(i,Ii)),ns.normalize(),Ko.crossVectors(Ii,ns),n[0]=ns.x,n[4]=Ko.x,n[8]=Ii.x,n[1]=ns.y,n[5]=Ko.y,n[9]=Ii.y,n[2]=ns.z,n[6]=Ko.z,n[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],x=i[14],p=i[3],S=i[7],v=i[11],E=i[15],b=n[0],y=n[4],M=n[8],C=n[12],A=n[1],L=n[5],D=n[9],F=n[13],P=n[2],B=n[6],O=n[10],k=n[14],X=n[3],W=n[7],$=n[11],j=n[15];return r[0]=o*b+a*A+l*P+c*X,r[4]=o*y+a*L+l*B+c*W,r[8]=o*M+a*D+l*O+c*$,r[12]=o*C+a*F+l*k+c*j,r[1]=h*b+u*A+d*P+f*X,r[5]=h*y+u*L+d*B+f*W,r[9]=h*M+u*D+d*O+f*$,r[13]=h*C+u*F+d*k+f*j,r[2]=m*b+_*A+g*P+x*X,r[6]=m*y+_*L+g*B+x*W,r[10]=m*M+_*D+g*O+x*$,r[14]=m*C+_*F+g*k+x*j,r[3]=p*b+S*A+v*P+E*X,r[7]=p*y+S*L+v*B+E*W,r[11]=p*M+S*D+v*O+E*$,r[15]=p*C+S*F+v*k+E*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],x=t[15],p=l*f-c*d,S=a*f-c*u,v=a*d-l*u,E=o*f-c*h,b=o*d-l*h,y=o*u-a*h;return e*(_*p-g*S+x*v)-i*(m*p-g*E+x*b)+n*(m*S-_*E+x*y)-r*(m*v-_*b+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],x=t[15],p=e*a-i*o,S=e*l-n*o,v=e*c-r*o,E=i*l-n*a,b=i*c-r*a,y=n*c-r*l,M=h*_-u*m,C=h*g-d*m,A=h*x-f*m,L=u*g-d*_,D=u*x-f*_,F=d*x-f*g,P=p*F-S*D+v*L+E*A-b*C+y*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(a*F-l*D+c*L)*B,t[1]=(n*D-i*F-r*L)*B,t[2]=(_*y-g*b+x*E)*B,t[3]=(d*b-u*y-f*E)*B,t[4]=(l*A-o*F-c*C)*B,t[5]=(e*F-n*A+r*C)*B,t[6]=(g*v-m*y-x*S)*B,t[7]=(h*y-d*v+f*S)*B,t[8]=(o*D-a*A+c*M)*B,t[9]=(i*A-e*D-r*M)*B,t[10]=(m*b-_*v+x*p)*B,t[11]=(u*v-h*b-f*p)*B,t[12]=(a*C-o*L-l*M)*B,t[13]=(e*L-i*C+n*M)*B,t[14]=(_*S-m*E-g*p)*B,t[15]=(h*E-u*S+d*p)*B,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,x=a*u,p=l*c,S=l*h,v=l*u,E=i.x,b=i.y,y=i.z;return n[0]=(1-(_+x))*E,n[1]=(f+v)*E,n[2]=(m-S)*E,n[3]=0,n[4]=(f-v)*b,n[5]=(1-(d+x))*b,n[6]=(g+p)*b,n[7]=0,n[8]=(m+S)*y,n[9]=(g-p)*y,n[10]=(1-(d+_))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Hs.set(n[0],n[1],n[2]).length(),a=Hs.set(n[4],n[5],n[6]).length(),l=Hs.set(n[8],n[9],n[10]).length();r<0&&(o=-o),ji.copy(this);let c=1/o,h=1/a,u=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=u,ji.elements[9]*=u,ji.elements[10]*=u,e.setFromRotationMatrix(ji),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Wi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Wi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===er)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Wi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Wi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===er)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Hs=new H,ji=new be,Cm=new H(0,0,0),Pm=new H(1,1,1),ns=new H,Ko=new H,Ii=new H,su=new be,ru=new hi,nn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Im=0,ou=new H,Gs=new hi,Pn=new be,$o=new H,Or=new H,Lm=new H,Nm=new hi,au=new H(1,0,0),lu=new H(0,1,0),cu=new H(0,0,1),hu={type:"added"},Bm={type:"removed"},Vs={type:"childadded",child:null},Vc={type:"childremoved",child:null},Qe=class s extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new nn,i=new hi,n=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new be},normalMatrix:{value:new Xt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$o.copy(t):$o.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Or,$o,this.up):Pn.lookAt($o,Or,this.up),this.quaternion.setFromRotationMatrix(Pn),n&&(Pn.extractRotation(n.matrixWorld),Gs.setFromRotationMatrix(Pn),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bm),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,Lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new H(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ye=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dm={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Wc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Dt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=kh(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Wc(o,r,t+1/3),this.g=Wc(o,r,t),this.b=Wc(o,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=df[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return te.workingToColorSpace(li.copy(this),t),Math.round(ee(li.r*255,0,255))*65536+Math.round(ee(li.g*255,0,255))*256+Math.round(ee(li.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(li.copy(this),e);let i=li.r,n=li.g,r=li.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=Be){te.workingToColorSpace(li.copy(this),t);let e=li.r,i=li.g,n=li.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(Jo);let i=Wr(ss.h,Jo.h,e),n=Wr(ss.s,Jo.s,e),r=Wr(ss.l,Jo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new Dt;Dt.NAMES=df;var Jr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var jr=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qi=new H,In=new H,Xc=new H,Ln=new H,Ws=new H,Xs=new H,du=new H,qc=new H,Yc=new H,Zc=new H,Kc=new Ie,$c=new Ie,Jc=new Ie,ls=class s{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Qi.subVectors(t,e),n.cross(Qi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Qi.subVectors(n,e),In.subVectors(i,e),Xc.subVectors(t,e);let o=Qi.dot(Qi),a=Qi.dot(In),l=Qi.dot(Xc),c=In.dot(In),h=In.dot(Xc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Kc.setScalar(0),$c.setScalar(0),Jc.setScalar(0),Kc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,i),Jc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(t,e,i,n){return Qi.subVectors(i,e),In.subVectors(t,e),Qi.cross(In).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qi.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Qi.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Ws.subVectors(n,i),Xs.subVectors(r,i),qc.subVectors(t,i);let l=Ws.dot(qc),c=Xs.dot(qc);if(l<=0&&c<=0)return e.copy(i);Yc.subVectors(t,n);let h=Ws.dot(Yc),u=Xs.dot(Yc);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ws,o);Zc.subVectors(t,r);let f=Ws.dot(Zc),m=Xs.dot(Zc);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Xs,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return du.subVectors(r,n),a=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(du,a);let x=1/(g+_+d);return o=_*x,a=d*x,e.copy(i).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cs=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),Qo.subVectors(this.max,Ur),qs.subVectors(t.a,Ur),Ys.subVectors(t.b,Ur),Zs.subVectors(t.c,Ur),rs.subVectors(Ys,qs),os.subVectors(Zs,Ys),Ts.subVectors(qs,Zs);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ts.z,Ts.y,rs.z,0,-rs.x,os.z,0,-os.x,Ts.z,0,-Ts.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ts.y,Ts.x,0];return!jc(e,qs,Ys,Zs,Qo)||(e=[1,0,0,0,1,0,0,0,1],!jc(e,qs,Ys,Zs,Qo))?!1:(ta.crossVectors(rs,os),e=[ta.x,ta.y,ta.z],jc(e,qs,Ys,Zs,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new H,new H,new H,new H,new H,new H,new H,new H],tn=new H,jo=new cs,qs=new H,Ys=new H,Zs=new H,rs=new H,os=new H,Ts=new H,Ur=new H,Qo=new H,ta=new H,ws=new H;function jc(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){ws.fromArray(s,r);let a=n.x*Math.abs(ws.x)+n.y*Math.abs(ws.y)+n.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),h=i.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var He=new H,ea=new Kt,Fm=0,un=class extends pn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?Gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hf(t,this.array)}};var Qr=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var to=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var le=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},Om=new cs,zr=new H,Qc=new H,Cs=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Om.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(zr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Qc)),this.expandByPoint(zr.copy(t.center).sub(Qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Um=0,Gi=new be,th=new Qe,Ks=new H,Li=new cs,kr=new cs,Je=new H,di=class s extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cm(t)?to:Qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,i){return Gi.makeTranslation(t,e,i),this.applyMatrix4(Gi),this}scale(t,e,i){return Gi.makeScale(t,e,i),this.applyMatrix4(Gi),this}lookAt(t){return th.lookAt(t),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Li.min,kr.min),Li.expandByPoint(Je),Je.addVectors(Li.max,kr.max),Li.expandByPoint(Je)):(Li.expandByPoint(kr.min),Li.expandByPoint(kr.max))}Li.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(t,c),Je.add(Ks)),n=Math.max(n,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new H,l[C]=new H;let h=new H,u=new H,d=new H,f=new Kt,m=new Kt,_=new Kt,g=new H,x=new H;function p(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,L),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),_.sub(f);let D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(D),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(D),a[C].add(g),a[A].add(g),a[L].add(g),l[C].add(x),l[A].add(x),l[L].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,A=S.length;C<A;++C){let L=S[C],D=L.start,F=L.count;for(let P=D,B=D+F;P<B;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new H,E=new H,b=new H,y=new H;function M(C){b.fromBufferAttribute(n,C),y.copy(b);let A=a[C];v.copy(A),v.sub(b.multiplyScalar(b.dot(A))).normalize(),E.crossVectors(y,A);let D=E.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,A=i.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let x=0;x<h;x++)d[m++]=c[f++]}return new un(d,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eh=new H,zm=new H,km=new Xt,en=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=eh.subVectors(i,e).cross(zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(eh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||km.getNormalMatrix(t),n=this.coplanarPoint(eh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hm=0,On=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=ur,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=_h,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new en().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bn=new H,ih=new H,ia=new H,na=new H,eo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ih.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),na.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=na.dot(this.direction),l=-na.dot(ia),c=na.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ih).addScaledVector(ia,d),f}intersectSphere(t,e){if(t.radius<0)return null;Bn.subVectors(t.center,this.origin);let i=Bn.dot(this.direction),n=Bn.dot(Bn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,_=e.y-o.y,g=e.z-o.z,x=i.x-o.x,p=i.y-o.y,S=i.z-o.z,v=Math.abs(l),E=Math.abs(c),b=Math.abs(h),y,M,C,A,L,D,F,P,B,O,k,X;if(v>=E&&v>=b?(C=l,D=u,B=m,X=x,l>=0?(y=c,M=h,A=d,L=f,F=_,P=g,O=p,k=S):(y=h,M=c,A=f,L=d,F=g,P=_,O=S,k=p)):E>=b?(C=c,D=d,B=_,X=p,c>=0?(y=h,M=l,A=f,L=u,F=g,P=m,O=S,k=x):(y=l,M=h,A=u,L=f,F=m,P=g,O=x,k=S)):(C=h,D=f,B=g,X=S,h>=0?(y=l,M=c,A=u,L=d,F=m,P=_,O=x,k=p):(y=c,M=l,A=d,L=u,F=_,P=m,O=p,k=x)),C===0)return null;let W=y/C,$=M/C,j=1/C,nt=A-W*D,Et=L-$*D,Z=F-W*B,ot=P-$*B,_t=O-W*X,Pt=k-$*X,gt=_t*ot-Pt*Z,kt=nt*Pt-Et*_t,me=Z*Et-ot*nt;if(n){if(gt<0||kt<0||me<0)return null}else if((gt<0||kt<0||me<0)&&(gt>0||kt>0||me>0))return null;let Lt=gt+kt+me;if(Lt===0)return null;let oe=j*(gt*D+kt*B+me*X);return(Lt>0?oe<0:oe>0)?null:this.at(oe/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uu=new be,As=new eo,sa=new Cs,fu=new H,ra=new H,oa=new H,aa=new H,nh=new H,la=new H,pu=new H,ca=new H,ht=class extends Qe{constructor(t=new di,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(nh.fromBufferAttribute(u,t),o?la.addScaledVector(nh,h):la.addScaledVector(nh.sub(e),h))}e.add(la)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(sa.containsPoint(As.origin)===!1&&(As.intersectSphere(sa,fu)===null||As.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(uu.copy(r).invert(),As.copy(t.ray).applyMatrix4(uu),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],x=o[g.materialIndex],p=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=p,E=S;v<E;v+=3){let b=a.getX(v),y=a.getX(v+1),M=a.getX(v+2);n=ha(this,x,t,i,c,h,u,b,y,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,x=_;g<x;g+=3){let p=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);n=ha(this,o,t,i,c,h,u,p,S,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],x=o[g.materialIndex],p=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=p,E=S;v<E;v+=3){let b=v,y=v+1,M=v+2;n=ha(this,x,t,i,c,h,u,b,y,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,x=_;g<x;g+=3){let p=g,S=g+1,v=g+2;n=ha(this,o,t,i,c,h,u,p,S,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Gm(s,t,e,i,n,r,o,a){let l;if(t.side===ii?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===ps,a),l===null)return null;ca.copy(a),ca.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:s}}function ha(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,ra),s.getVertexPosition(l,oa),s.getVertexPosition(c,aa);let h=Gm(s,t,e,i,ra,oa,aa,pu);if(h){let u=new H;ls.getBarycoord(pu,ra,oa,aa,u),n&&(h.uv=ls.getInterpolatedAttribute(n,a,l,c,u,new Kt)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,l,c,u,new Kt)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};ls.getNormal(ra,oa,aa,d.normal),h.face=d,h.barycoord=u}return h}var La=class extends _i{constructor(t=null,e=1,i=1,n,r,o,a,l,c=je,h=je,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=new Cs,Vm=new Kt(.5,.5),da=new H,hs=class{constructor(t=new en,e=new en,i=new en,n=new en,r=new en,o=new en){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],x=r[11],p=r[12],S=r[13],v=r[14],E=r[15];if(n[0].setComponents(c-o,f-h,x-m,E-p).normalize(),n[1].setComponents(c+o,f+h,x+m,E+p).normalize(),n[2].setComponents(c+a,f+u,x+_,E+S).normalize(),n[3].setComponents(c-a,f-u,x-_,E-S).normalize(),i)n[4].setComponents(l,d,g,v).normalize(),n[5].setComponents(c-l,f-d,x-g,E-v).normalize();else if(n[4].setComponents(c-l,f-d,x-g,E-v).normalize(),e===Wi)n[5].setComponents(c+l,f+d,x+g,E+v).normalize();else if(e===er)n[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=Vm.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(da.x=n.normal.x>0?t.max.x:t.min.x,da.y=n.normal.y>0?t.max.y:t.min.y,da.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mu=new be,Na=class s{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new hs),i[n].setFromProjectionMatrix(mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new hs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var io=class extends On{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ba=new H,Da=new H,gu=new be,Hr=new eo,ua=new Cs,sh=new H,xu=new H,Fa=class extends Qe{constructor(t=new di,e=new io){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Ba.fromBufferAttribute(e,n-1),Da.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ba.distanceTo(Da);t.setAttribute("lineDistance",new le(i,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(n),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;gu.copy(n).invert(),Hr.copy(t.ray).applyMatrix4(gu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let x=h.getX(_),p=h.getX(_+1),S=fa(this,t,Hr,l,x,p,_);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),x=fa(this,t,Hr,l,_,g,m-1);x&&e.push(x)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let x=fa(this,t,Hr,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=fa(this,t,Hr,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fa(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(Ba.fromBufferAttribute(a,n),Da.fromBufferAttribute(a,r),e.distanceSqToSegment(Ba,Da,sh,xu)>i)return;sh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(sh);if(!(c<t.near||c>t.far))return{distance:c,point:xu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var no=class extends _i{constructor(t=[],e=Bs,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bi=class extends _i{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends _i{constructor(t,e,i=sn,n,r,o,a=je,l=je,c,h=Fn,u=1){if(h!==Fn&&h!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},so=class extends Un{constructor(t,e=sn,i=Bs,n,r,o=je,a=je,l,c=Fn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ro=class extends _i{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ie=class s extends di{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function m(_,g,x,p,S,v,E,b,y,M,C){let A=v/y,L=E/M,D=v/2,F=E/2,P=b/2,B=y+1,O=M+1,k=0,X=0,W=new H;for(let $=0;$<O;$++){let j=$*L-F;for(let nt=0;nt<B;nt++){let Et=nt*A-D;W[_]=Et*p,W[g]=j*S,W[x]=P,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[x]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(nt/y),u.push(1-$/M),k+=1}}for(let $=0;$<M;$++)for(let j=0;j<y;j++){let nt=d+j+B*$,Et=d+j+B*($+1),Z=d+(j+1)+B*($+1),ot=d+(j+1)+B*$;l.push(nt,Et,ot),l.push(Et,Z,ot),X+=6}a.addGroup(f,X,C),f+=X,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zn=class s extends di{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new Kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ge=class s extends di{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=i/2,x=0;p(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function p(){let v=new H,E=new H,b=0,y=(e-t)/i;for(let M=0;M<=r;M++){let C=[],A=M/r,L=A*(e-t)+t;for(let D=0;D<=n;D++){let F=D/n,P=F*l+a,B=Math.sin(P),O=Math.cos(P);E.x=L*B,E.y=-A*i+g,E.z=L*O,u.push(E.x,E.y,E.z),v.set(B,y,O).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-A),C.push(m++)}_.push(C)}for(let M=0;M<n;M++)for(let C=0;C<r;C++){let A=_[C][M],L=_[C+1][M],D=_[C+1][M+1],F=_[C][M+1];(t>0||C!==0)&&(h.push(A,L,F),b+=3),(e>0||C!==r-1)&&(h.push(L,D,F),b+=3)}c.addGroup(x,b,0),x+=b}function S(v){let E=m,b=new Kt,y=new H,M=0,C=v===!0?t:e,A=v===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),m++;let L=m;for(let D=0;D<=n;D++){let P=D/n*l+a,B=Math.cos(P),O=Math.sin(P);y.x=C*O,y.y=g*A,y.z=C*B,u.push(y.x,y.y,y.z),d.push(0,A,0),b.x=B*.5+.5,b.y=O*.5*A+.5,f.push(b.x,b.y),m++}for(let D=0;D<n;D++){let F=E+D,P=L+D;v===!0?h.push(P,P+1,F):h.push(P+1,P,F),M+=3}c.addGroup(x,M,v===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},or=class s extends Ge{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class s extends di{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(p){let S=new H,v=new H,E=new H;for(let b=0;b<e.length;b+=3)f(e[b+0],S),f(e[b+1],v),f(e[b+2],E),l(S,v,E,p)}function l(p,S,v,E){let b=E+1,y=[];for(let M=0;M<=b;M++){y[M]=[];let C=p.clone().lerp(v,M/b),A=S.clone().lerp(v,M/b),L=b-M;for(let D=0;D<=L;D++)D===0&&M===b?y[M][D]=C:y[M][D]=C.clone().lerp(A,D/L)}for(let M=0;M<b;M++)for(let C=0;C<2*(b-M)-1;C++){let A=Math.floor(C/2);C%2===0?(d(y[M][A+1]),d(y[M+1][A]),d(y[M][A])):(d(y[M][A+1]),d(y[M+1][A+1]),d(y[M+1][A]))}}function c(p){let S=new H;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(p),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let p=new H;for(let S=0;S<r.length;S+=3){p.x=r[S+0],p.y=r[S+1],p.z=r[S+2];let v=g(p)/2/Math.PI+.5,E=x(p)/Math.PI+.5;o.push(v,1-E)}m(),u()}function u(){for(let p=0;p<o.length;p+=6){let S=o[p+0],v=o[p+2],E=o[p+4],b=Math.max(S,v,E),y=Math.min(S,v,E);b>.9&&y<.1&&(S<.2&&(o[p+0]+=1),v<.2&&(o[p+2]+=1),E<.2&&(o[p+4]+=1))}}function d(p){r.push(p.x,p.y,p.z)}function f(p,S){let v=p*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function m(){let p=new H,S=new H,v=new H,E=new H,b=new Kt,y=new Kt,M=new Kt;for(let C=0,A=0;C<r.length;C+=9,A+=6){p.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),b.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),E.copy(p).add(S).add(v).divideScalar(3);let L=g(E);_(b,A+0,p,L),_(y,A+2,S,L),_(M,A+4,v,L)}}function _(p,S,v,E){E<0&&p.x===1&&(o[S]=p.x-1),v.x===0&&v.z===0&&(o[S]=E/2/Math.PI+.5)}function g(p){return Math.atan2(p.z,-p.x)}function x(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var oo=class s extends Oa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ei=class s extends di{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],_=[],g=[];for(let x=0;x<h;x++){let p=x*d-o;for(let S=0;S<c;S++){let v=S*u-r;m.push(v,-p,0),_.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let p=0;p<a;p++){let S=p+c*x,v=p+c*(x+1),E=p+1+c*(x+1),b=p+1+c*x;f.push(S,v,b),f.push(v,E,b)}this.setIndex(f),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},mn=class s extends di{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new H,m=new Kt;for(let _=0;_<=n;_++){for(let g=0;g<=i;g++){let x=r+g/i*o;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<n;_++){let g=_*(i+1);for(let x=0;x<i;x++){let p=x+g,S=p,v=p+i+1,E=p+i+2,b=p+1;a.push(S,v,b),a.push(v,E,b)}}this.setIndex(a),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ui=class s extends di{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,d=new H,f=[],m=[],_=[],g=[];for(let x=0;x<=i;x++){let p=[],S=x/i,v=o+S*a,E=t*Math.cos(v),b=Math.sqrt(t*t-E*E),y=0;x===0&&o===0?y=.5/e:x===i&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let C=M/e,A=n+C*r;u.x=-b*Math.cos(A),u.y=E,u.z=b*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(C+y,1-S),p.push(c++)}h.push(p)}for(let x=0;x<i;x++)for(let p=0;p<e;p++){let S=h[x][p+1],v=h[x][p],E=h[x+1][p],b=h[x+1][p+1];(x!==0||o>0)&&f.push(S,v,b),(x!==i-1||l<Math.PI)&&f.push(v,E,b)}this.setIndex(f),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ps=class s extends di{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new H,f=new H,m=new H;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let x=0;x<=n;x++){let p=x/n*r;f.x=(t+e*Math.cos(g))*Math.cos(p),f.y=(t+e*Math.cos(g))*Math.sin(p),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(p),d.y=t*Math.sin(p),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/n),u.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=n;g++){let x=(n+1)*_+g-1,p=(n+1)*(_-1)+g-1,S=(n+1)*(_-1)+g,v=(n+1)*_+g;l.push(x,p,v),l.push(p,S,v)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Fs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(yu(n))n.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(yu(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function fi(s){let t={};for(let e=0;e<s.length;e++){let i=Fs(s[e]);for(let n in i)t[n]=i[n]}return t}function yu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Wm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Vh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var uf={clone:Fs,merge:fi},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Dt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Kt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new H().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ie().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new be().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ua=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ne=class extends On{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var za=class extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ka=class extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function pa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ds=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ha=class extends ds{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case ch:r=t,a=2*e-i;break;case hh:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:o=t,l=2*i-e;break;case hh:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),_=m*m,g=_*m,x=-d*g+2*d*_-d*m,p=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,S=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+p*o[c+E]+S*o[l+E]+v*o[u+E];return r}},Ga=class extends ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Va=class extends ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends ds{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(n-e),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}let d=a*2,f=t-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],x=f*d+m*2,p=u[x],S=u[x+1],v=t*d+m*2,E=h[v],b=h[v+1],y=Zm(i,e,p,E,n);r[m]=ff(y,_,S,b,g)}return r}};function ff(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Ym(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Zm(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=ff(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=Ym(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Di=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),pa(t.settings)&&(i.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Ra:e=this.InterpolantFactoryMethodLinear;break;case ya:e=this.InterpolantFactoryMethodSmooth;break;case ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return ya;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;pa(this.settings)&&(_u(this.settings.inTangents,t),_u(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;pa(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Vt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&hm(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ya,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,pa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _u(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function vu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Ra;var us=class extends Di{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Xr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};Xa.prototype.ValueTypeName="color";var qa=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};qa.prototype.ValueTypeName="number";var Ya=class extends ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)hi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ao=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Di{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Xr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};Za.prototype.ValueTypeName="vector";var Ka=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new Ka,$a=class{constructor(t){this.manager=t!==void 0?t:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},lo=class extends ar{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},rh=new be,Mu=new H,Su=new H,co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(rh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new H,ga=new hi,dn=new H,ho=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ma,ga,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new H,bu=new Kt,Eu=new Kt,ci=class extends ho{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,bu,Eu),e.subVectors(Eu,bu)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var dh=class extends co{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}},Is=class extends ar{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new dh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},uo=class extends ho{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uh=class extends co{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=-90,js=1,cr=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ci(Js,js,t,e);n.layers=this.layers,this.add(n);let r=new ci(Js,js,t,e);r.layers=this.layers,this.add(r);let o=new ci(Js,js,t,e);o.layers=this.layers,this.add(o);let a=new ci(Js,js,t,e);a.layers=this.layers,this.add(a);let l=new ci(Js,js,t,e);l.layers=this.layers,this.add(l);let c=new ci(Js,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ja=class extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wh="\\[\\]\\.:\\/",Km=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",$m="[^"+Wh.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",Xh),jm=/(WCOD+)?/.source.replace("WCOD",$m),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),e0=new RegExp("^"+Jm+jm+Qm+t0+"$"),i0=["material","materials","bones","map"],fh=class{constructor(t,e,i){let n=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(t){let e=e0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);i0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=fh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wb=new Float32Array(1);var ph=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};var Tu=new H,xa,oh,hr=class extends Qe{constructor(t=new H(0,0,1),e=new H(0,0,0),i=1,n=16776960,r=i*.2,o=r*.2){super(),this.type="ArrowHelper",xa===void 0&&(xa=new di,xa.setAttribute("position",new le([0,0,0,0,1,0],3)),oh=new or(.5,1,5,1),oh.translate(0,-.5,0)),this.position.copy(e),this.line=new Fa(xa,new io({color:n,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ht(oh,new de({color:n,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Tu.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Tu,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};function qh(s,t,e,i){let n=n0(i);switch(e){case Lh:return s*t;case Bh:return s*t/n.components*n.byteLength;case rl:return s*t/n.components*n.byteLength;case ms:return s*t*2/n.components*n.byteLength;case ol:return s*t*2/n.components*n.byteLength;case Nh:return s*t*3/n.components*n.byteLength;case an:return s*t*4/n.components*n.byteLength;case al:return s*t*4/n.components*n.byteLength;case go:case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yo:case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cl:case dl:return Math.max(s,16)*Math.max(t,8)/4;case ll:case hl:return Math.max(s,8)*Math.max(t,8)/2;case ul:case fl:case ml:case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case pl:case vo:case xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Nl:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Dl:case Fl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Mo:case Ol:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n0(s){switch(s){case Ai:case Rh:return{byteLength:1,components:1};case pr:case Ch:case on:return{byteLength:2,components:1};case nl:case sl:return{byteLength:2,components:4};case sn:case il:case rn:return{byteLength:4,components:1};case Ph:case Ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ff(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function r0(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,f0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,v0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,J0=`#ifdef USE_ENVMAP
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,ng=`uniform sampler2D dfgLUT;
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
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
#endif`,vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,ux=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,vx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,bx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,wx=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:d0,aomap_fragment:u0,aomap_pars_fragment:f0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:y0,iridescence_fragment:_0,bumpmap_pars_fragment:v0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:E0,color_fragment:T0,color_pars_fragment:w0,color_pars_vertex:A0,color_vertex:R0,common:C0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:N0,emissivemap_pars_fragment:B0,colorspace_fragment:D0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:U0,envmap_pars_fragment:z0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:J0,envmap_vertex:H0,fog_vertex:G0,fog_pars_vertex:V0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:K0,lights_pars_begin:$0,lights_toon_fragment:j0,lights_toon_pars_fragment:Q0,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ig,lights_physical_pars_fragment:ng,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:og,lightprobes_pars_fragment:ag,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:dg,map_fragment:ug,map_pars_fragment:fg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:yg,morphcolor_vertex:_g,morphnormal_vertex:vg,morphtarget_pars_vertex:Mg,morphtarget_vertex:Sg,normal_fragment_begin:bg,normal_fragment_maps:Eg,normal_pars_fragment:Tg,normal_pars_vertex:wg,normal_vertex:Ag,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Lg,opaque_fragment:Ng,packing:Bg,premultiplied_alpha_fragment:Dg,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:Ug,roughnessmap_fragment:zg,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:Kg,specularmap_pars_fragment:$g,tonemapping_fragment:Jg,tonemapping_pars_fragment:jg,transmission_fragment:Qg,transmission_pars_fragment:tx,uv_pars_fragment:ex,uv_pars_vertex:ix,uv_vertex:nx,worldpos_vertex:sx,background_vert:rx,background_frag:ox,backgroundCube_vert:ax,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:dx,depth_frag:ux,distance_vert:fx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:yx,meshbasic_vert:_x,meshbasic_frag:vx,meshlambert_vert:Mx,meshlambert_frag:Sx,meshmatcap_vert:bx,meshmatcap_frag:Ex,meshnormal_vert:Tx,meshnormal_frag:wx,meshphong_vert:Ax,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Px,meshtoon_vert:Ix,meshtoon_frag:Lx,points_vert:Nx,points_frag:Bx,shadow_vert:Dx,shadow_frag:Fx,sprite_vert:Ox,sprite_frag:Ux},Mt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},_n={basic:{uniforms:fi([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:fi([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:fi([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:fi([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:fi([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:fi([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:fi([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:fi([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:fi([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:fi([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:fi([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:fi([Mt.common,Mt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:fi([Mt.lights,Mt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};_n.physical={uniforms:fi([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var zl={r:0,b:0,g:0},zx=new be,Of=new Xt;Of.set(-1,0,0,0,1,0,0,0,1);function kx(s,t,e,i,n,r){let o=new Dt(0),a=n===!0?0:1,l,c,h=null,u=0,d=null;function f(p){let S=p.isScene===!0?p.background:null;if(S&&S.isTexture){let v=p.backgroundBlurriness>0;S=t.get(S,v)}return S}function m(p){let S=!1,v=f(p);v===null?g(o,a):v&&v.isColor&&(g(v,1),S=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(p,S){let v=f(S);v&&v.isCubeTexture?(c===void 0&&(c=new ht(new ie(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Fs(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Of),c.material.toneMapped=te.getTransfer(v.colorSpace)!==ue,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ht(new ei(2,2),new gn({name:"BackgroundMaterial",uniforms:Fs(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=te.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function g(p,S){p.getRGB(zl,Vh(s)),e.buffers.color.setClear(zl.r,zl.g,zl.b,S,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,S=1){o.set(p),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(p){a=p,g(o,a)},render:m,addToRenderList:_,dispose:x}}function Hx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(L,D,F,P,B){let O=!1,k=u(L,P,F,D);r!==k&&(r=k,c(r.object)),O=f(L,P,F,B),O&&m(L,P,F,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(L,D,F,P),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,D,F,P){let B=P.wireframe===!0,O=i[D.id];O===void 0&&(O={},i[D.id]=O);let k=L.isInstancedMesh===!0?L.id:0,X=O[k];X===void 0&&(X={},O[k]=X);let W=X[F.id];W===void 0&&(W={},X[F.id]=W);let $=W[B];return $===void 0&&($=d(l()),W[B]=$),$}function d(L){let D=[],F=[],P=[];for(let B=0;B<e;B++)D[B]=0,F[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:P,object:L,attributes:{},index:null}}function f(L,D,F,P){let B=r.attributes,O=D.attributes,k=0,X=F.getAttributes();for(let W in X)if(X[W].location>=0){let j=B[W],nt=O[W];if(nt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor)),j===void 0||j.attribute!==nt||nt&&j.data!==nt.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function m(L,D,F,P){let B={},O=D.attributes,k=0,X=F.getAttributes();for(let W in X)if(X[W].location>=0){let j=O[W];j===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let nt={};nt.attribute=j,j&&j.data&&(nt.data=j.data),B[W]=nt,k++}r.attributes=B,r.attributesNum=k,r.index=P}function _(){let L=r.newAttributes;for(let D=0,F=L.length;D<F;D++)L[D]=0}function g(L){x(L,0)}function x(L,D){let F=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;F[L]=1,P[L]===0&&(s.enableVertexAttribArray(L),P[L]=1),B[L]!==D&&(s.vertexAttribDivisor(L,D),B[L]=D)}function p(){let L=r.newAttributes,D=r.enabledAttributes;for(let F=0,P=D.length;F<P;F++)D[F]!==L[F]&&(s.disableVertexAttribArray(F),D[F]=0)}function S(L,D,F,P,B,O,k){k===!0?s.vertexAttribIPointer(L,D,F,B,O):s.vertexAttribPointer(L,D,F,P,B,O)}function v(L,D,F,P){_();let B=P.attributes,O=F.getAttributes(),k=D.defaultAttributeValues;for(let X in O){let W=O[X];if(W.location>=0){let $=B[X];if($===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let j=$.normalized,nt=$.itemSize,Et=t.get($);if(Et===void 0)continue;let Z=Et.buffer,ot=Et.type,_t=Et.bytesPerElement,Pt=ot===s.INT||ot===s.UNSIGNED_INT||$.gpuType===il;if($.isInterleavedBufferAttribute){let gt=$.data,kt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,me=$.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Lt=0;Lt<W.locationSize;Lt++)x(W.location+Lt,gt.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Lt=0;Lt<W.locationSize;Lt++)g(W.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Lt=0;Lt<W.locationSize;Lt++)S(W.location+Lt,nt/W.locationSize,ot,j,kt*_t,(me+nt/W.locationSize*Lt)*_t,Pt)}else{if($.isInstancedBufferAttribute){for(let gt=0;gt<W.locationSize;gt++)x(W.location+gt,$.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let gt=0;gt<W.locationSize;gt++)g(W.location+gt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let gt=0;gt<W.locationSize;gt++)S(W.location+gt,nt/W.locationSize,ot,j,nt*_t,nt/W.locationSize*gt*_t,Pt)}}else if(k!==void 0){let j=k[X];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(W.location,j);break;case 3:s.vertexAttrib3fv(W.location,j);break;case 4:s.vertexAttrib4fv(W.location,j);break;default:s.vertexAttrib1fv(W.location,j)}}}}p()}function E(){C();for(let L in i){let D=i[L];for(let F in D){let P=D[F];for(let B in P){let O=P[B];for(let k in O)h(O[k].object),delete O[k];delete P[B]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let D=i[L.id];for(let F in D){let P=D[F];for(let B in P){let O=P[B];for(let k in O)h(O[k].object),delete O[k];delete P[B]}}delete i[L.id]}function y(L){for(let D in i){let F=i[D];for(let P in F){let B=F[P];if(B[L.id]===void 0)continue;let O=B[L.id];for(let k in O)h(O[k].object),delete O[k];delete B[L.id]}}}function M(L){for(let D in i){let F=i[D],P=L.isInstancedMesh===!0?L.id:0,B=F[P];if(B!==void 0){for(let O in B){let k=B[O];for(let X in k)h(k[X].object),delete k[X];delete B[O]}delete F[P],Object.keys(F).length===0&&delete i[D]}}}function C(){A(),o=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:p}}function Gx(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Vx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(y){return!(y!==an&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let M=y===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ai&&y!==rn&&!M&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:b}}function Wx(s){let t=this,e=null,i=0,n=!1,r=!1,o=new en,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,x=s.get(u);if(!n||m===null||m.length===0||r&&!g)r?h(null):c();else{let p=r?0:i,S=p*4,v=x.clippingState||null;l.value=v,v=h(m,d,S,f);for(let E=0;E!==S;++E)v[E]=e[E];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let x=f+_*4,p=d.matrixWorldInverse;a.getNormalMatrix(p),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,v=f;S!==_;++S,v+=4)o.copy(u[S]).applyMatrix4(p,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Eo=class extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new no(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ie(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:Ls});r.uniforms.tEquirect.value=e;let o=new ht(n,r),a=e.minFilter;return e.minFilter===kn&&(e.minFilter=yi),new cr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},mf=256,Xx=3,qx=20,Uf=256,zf=16,Yx=3,Zx=new H,Kx=new Dt,Hl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cr(1,10,null),this._boxMesh=new ht(new ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Zx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Kx));let g=new cr(i,n,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mf,Hh(t))}_fromTexture(t,e){t.mapping===Bs||t.mapping===fr?this._setSize(t.image.length===0?mf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=gf(t,!1,!1),i=Math.log2(t)-Xx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Bs||t.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$x(),this._integrationMaterial=Jx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zf);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-Yx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Uf*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function gf(s,t,e){return new Eo(s,{minFilter:kn,generateMipmaps:t,type:on,colorSpace:qr,depthBuffer:e})}function To(s,t,e){return new gn({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:ii,blending:Ls,depthTest:!1,depthWrite:!1})}function $x(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uf}u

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
	`)}function Jx(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zf}},`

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
	`)}function jx(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qx}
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
	`)}function xf(){return To("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yf(){return To("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Qa||f===tl)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Eo(m.height);return _.fromEquirectangularTexture(s,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Qa||f===tl,_=f===Bs||f===fr;if(m||_){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Hl(s)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let p=d.image;return m&&p&&p.height>0||_&&p&&l(p)?(i===null&&(i=new Hl(s)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===Qa?d.mapping=Bs:f===tl&&(d.mapping=fr),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function ty(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Gr("WebGLRenderer: "+i+" extension not supported."),n}}}function ey(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(m=>delete n[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete n[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return n[_.id]!==void 0||(_.addEventListener("dispose",a),n[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],s.ARRAY_BUFFER)}function u(m){let _=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let p=_!==null?_.array.length:g.array.length/3-1,S=g.count>=65535?to:Qr,v=new S(Math.ceil(p/3)*6,1),E=v.array;if(_!==null){let y=_.array;x=_.version;for(let M=0,C=0;M<p;M+=3){let A=y[M+0],L=y[M+1],D=y[M+2];E[C++]=A,E[C++]=L,E[C++]=L,E[C++]=D,E[C++]=D,E[C++]=A}}else{x=g.version;for(let y=0,M=0;y<p;y+=3){let C=y+0,A=y+1,L=y+2;E[M++]=C,E[M++]=A,E[M++]=A,E[M++]=L,E[M++]=L,E[M++]=C}}v.version=x;let b=r.get(m);b&&t.remove(b),r.set(m,v)}function d(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in n){let _=n[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function iy(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ny(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function sy(s,t,e){let i=new WeakMap,n=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let C=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],p=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*E*4*u),y=new Kr(b,v,E,u);y.type=rn,y.needsUpdate=!0;let M=S*4;for(let A=0;A<u;A++){let L=g[A],D=x[A],F=p[A],P=v*E*4*A;for(let B=0;B<L.count;B++){let O=B*M;f===!0&&(n.fromBufferAttribute(L,B),b[P+O+0]=n.x,b[P+O+1]=n.y,b[P+O+2]=n.z,b[P+O+3]=0),m===!0&&(n.fromBufferAttribute(D,B),b[P+O+4]=n.x,b[P+O+5]=n.y,b[P+O+6]=n.z,b[P+O+7]=0),_===!0&&(n.fromBufferAttribute(F,B),b[P+O+8]=n.x,b[P+O+9]=n.y,b[P+O+10]=n.z,b[P+O+11]=F.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new Kt(v,E)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function ry(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var oy={[Mh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[wh]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function ay(s,t,e,i,n,r){let o=new Ni(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new di;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let u=new Ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(h,u),f=new uo(-1,1,1,-1,0,1),m=null,_=null,g=!1,x,p=null,S=[],v=!1;this.setSize=function(E,b){o.setSize(E,b),a!==null&&a.setSize(E,b),l!==null&&l.setSize(E,b);for(let y=0;y<S.length;y++){let M=S[y];M.setSize&&M.setSize(E,b)}},this.setEffects=function(E){S=E,v=S.length>0&&S[0].isRenderPass===!0;let b=o.width,y=o.height;S.length>0&&a===null&&(a=new Ni(b,y,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new Ni(b,y,{type:on,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&S.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Un(b,y),r===!0&&(c.format=Hn,c.type=Ds)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<S.length;C++){let A=S[C];A.setSize&&A.setSize(b,y),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,b){if(g||E.toneMapping===xn&&S.length===0)return!1;if(p=b,b!==null){let y=b.width,M=b.height;(o.width!==y||o.height!==M)&&this.setSize(y,M)}return v===!1&&E.setRenderTarget(o),x=E.toneMapping,E.toneMapping=xn,!0},this.hasRenderPass=function(){return v},this.end=function(E,b){E.toneMapping=x,g=!0;let y=o,M=a;for(let C=0;C<S.length;C++){let A=S[C];A.enabled!==!1&&(A.render(E,M,y,b),A.needsSwap!==!1&&(y=M,M=M===a?l:a))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,u.defines={},te.getTransfer(m)===ue&&(u.defines.SRGB_TRANSFER="");let C=oy[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(p),E.render(d,f),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var kf=new _i,Hf=new Un(1,1),Gf=new so(1),Vf=new Kr,Wf=new Ia,Xf=new no,_f=[],vf=[],Mf=new Float32Array(16),Sf=new Float32Array(9),bf=new Float32Array(4);function xr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=_f[n];if(r===void 0&&(r=new Float32Array(n),_f[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function qe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ye(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Vl(s,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function ly(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2fv(this.addr,t),Ye(e,t)}}function hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;s.uniform3fv(this.addr,t),Ye(e,t)}}function dy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4fv(this.addr,t),Ye(e,t)}}function uy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;bf.set(i),s.uniformMatrix2fv(this.addr,!1,bf),Ye(e,i)}}function fy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Sf.set(i),s.uniformMatrix3fv(this.addr,!1,Sf),Ye(e,i)}}function py(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Mf.set(i),s.uniformMatrix4fv(this.addr,!1,Mf),Ye(e,i)}}function my(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function gy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2iv(this.addr,t),Ye(e,t)}}function xy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3iv(this.addr,t),Ye(e,t)}}function yy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4iv(this.addr,t),Ye(e,t)}}function _y(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2uiv(this.addr,t),Ye(e,t)}}function My(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3uiv(this.addr,t),Ye(e,t)}}function Sy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4uiv(this.addr,t),Ye(e,t)}}function Wl(s){return s.version===0&&(s.compareFunction=Oh,s.needsUpdate=!0),s}function by(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Wl(Hf):r=kf,e.setTexture2D(t||r,n)}function Ey(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Wf,n)}function Ty(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Wl(Gf):r=Xf,e.setTextureCube(t||r,n)}function wy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Vf,n)}function Ay(s){switch(s){case 5126:return ly;case 35664:return cy;case 35665:return hy;case 35666:return dy;case 35674:return uy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return yy;case 5125:return _y;case 36294:return vy;case 36295:return My;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return wy}}function Ry(s,t){s.uniform1fv(this.addr,t)}function Cy(s,t){let e=xr(t,this.size,2);s.uniform2fv(this.addr,e)}function Py(s,t){let e=xr(t,this.size,3);s.uniform3fv(this.addr,e)}function Iy(s,t){let e=xr(t,this.size,4);s.uniform4fv(this.addr,e)}function Ly(s,t){let e=xr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ny(s,t){let e=xr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function By(s,t){let e=xr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Dy(s,t){s.uniform1iv(this.addr,t)}function Fy(s,t){s.uniform2iv(this.addr,t)}function Oy(s,t){s.uniform3iv(this.addr,t)}function Uy(s,t){s.uniform4iv(this.addr,t)}function zy(s,t){s.uniform1uiv(this.addr,t)}function ky(s,t){s.uniform2uiv(this.addr,t)}function Hy(s,t){s.uniform3uiv(this.addr,t)}function Gy(s,t){s.uniform4uiv(this.addr,t)}function Vy(s,t,e){let i=this.cache,n=t.length,r=Vl(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Wl(Hf):o=kf;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function Wy(s,t,e){let i=this.cache,n=t.length,r=Vl(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Wf,r[o])}function Xy(s,t,e){let i=this.cache,n=t.length,r=Vl(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Wl(Gf):o=Xf;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function qy(s,t,e){let i=this.cache,n=t.length,r=Vl(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Vf,r[o])}function Yy(s){switch(s){case 5126:return Ry;case 35664:return Cy;case 35665:return Py;case 35666:return Iy;case 35674:return Ly;case 35675:return Ny;case 35676:return By;case 5124:case 35670:return Dy;case 35667:case 35671:return Fy;case 35668:case 35672:return Oy;case 35669:case 35673:return Uy;case 5125:return zy;case 36294:return ky;case 36295:return Hy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}var Kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ay(e.type)}},$h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yy(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function Ef(s,t){s.seq.push(t),s.map[t.id]=t}function Zy(s,t,e){let i=s.name,n=i.length;for(Yh.lastIndex=0;;){let r=Yh.exec(i),o=Yh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Ef(e,c===void 0?new Kh(a,s,t):new $h(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Jh(a),Ef(e,u)),e=u}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Zy(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Tf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Ky=37297,$y=0;function Jy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var wf=new Xt;function jy(s){te._getMatrix(wf,te.workingColorSpace,s);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case Yr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Af(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jy(s.getShaderSource(t),a)}else return r}function Qy(s,t){let e=jy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t_={[Mh]:"Linear",[Sh]:"Reinhard",[bh]:"Cineon",[po]:"ACESFilmic",[Th]:"AgX",[wh]:"Neutral",[Eh]:"Custom"};function e_(s,t){let e=t_[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kl=new H;function i_(){te.getLuminanceCoefficients(kl);let s=kl.x.toFixed(4),t=kl.y.toFixed(4),e=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function s_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function r_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function bo(s){return s!==""}function Rf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o_=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(s){return s.replace(o_,a_)}function a_(s,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(s){return s.replace(l_,c_)}function c_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function If(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var h_={[fo]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function d_(s){return h_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u_={[fr]:"ENVMAP_MODE_REFRACTION"};function f_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":u_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p_={[vh]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function m_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":p_[s.combine]||"ENVMAP_BLENDING_NONE"}function g_(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=d_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f_(e),u=m_(e),d=n_(e),f=s_(r),m=n.createProgram(),_,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(bo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(bo).join(`
`),g.length>0&&(g+=`
`)):(_=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),g=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xn?"#define TONE_MAPPING":"",e.toneMapping!==xn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==xn?e_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Qy("linearToOutputTexel",e.outputColorSpace),i_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),o=jh(o),o=Rf(o,e),o=Cf(o,e),a=jh(a),a=Rf(a,e),a=Cf(a,e),o=Pf(o),a=Pf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let p=x+_+o,S=x+g+a,v=Tf(n,n.VERTEX_SHADER,p),E=Tf(n,n.FRAGMENT_SHADER,S);n.attachShader(m,v),n.attachShader(m,E),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function b(A){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(m)||"",D=n.getShaderInfoLog(v)||"",F=n.getShaderInfoLog(E)||"",P=L.trim(),B=D.trim(),O=F.trim(),k=!0,X=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,v,E);else{let W=Af(n,v,"vertex"),$=Af(n,E,"fragment");Vt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+W+`
`+$)}else P!==""?zt("WebGLProgram: Program Info Log:",P):(B===""||O==="")&&(X=!1);X&&(A.diagnostics={runnable:k,programLog:P,vertexShader:{log:B,prefix:_},fragmentShader:{log:O,prefix:g}})}n.deleteShader(v),n.deleteShader(E),y=new gr(n,m),M=r_(n,m)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(m,Ky)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$y++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=E,this}var x_=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new td(t),e.set(t,i)),i}},td=class{constructor(t){this.id=x_++,this.code=t,this.usedTimes=0}};function y_(s){return s===ms||s===vo||s===Mo}function __(s,t,e,i,n,r){let o=new $r,a=new Qh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,C,A,L,D){let F=A.fog,P=L.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||B,O),X=d[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&zt("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=$!==void 0?$.length:0,nt=0;P.morphAttributes.position!==void 0&&(nt=1),P.morphAttributes.normal!==void 0&&(nt=2),P.morphAttributes.color!==void 0&&(nt=3);let Et,Z,ot,_t;if(X){let vt=_n[X];Et=vt.vertexShader,Z=vt.fragmentShader}else{Et=y.vertexShader,Z=y.fragmentShader;let vt=a.getVertexShaderStage(y),ge=a.getFragmentShaderStage(y);a.update(y,vt,ge),ot=vt.id,_t=ge.id}let Pt=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),kt=L.isInstancedMesh===!0,me=L.isBatchedMesh===!0,Lt=!!y.map,oe=!!y.matcap,Ht=!!k,Ut=Ht&&k.isPMREMTexture===!0,ce=!!y.aoMap,ve=!!y.lightMap,Oe=!!y.bumpMap&&y.wireframe===!1,we=!!y.normalMap,Hi=!!y.displacementMap,Xe=!!y.emissiveMap,Ti=!!y.metalnessMap,wi=!!y.roughnessMap,gi=y.anisotropy>0,V=y.clearcoat>0,si=y.diffuseRoughness>0,Me=y.dispersion>0,Ee=y.retroreflectivity>0,yt=y.iridescence>0,Ae=y.sheen>0,Nt=y.transmission>0,Gt=gi&&!!y.anisotropyMap,N=V&&!!y.clearcoatMap,T=V&&!!y.clearcoatNormalMap,G=V&&!!y.clearcoatRoughnessMap,st=si&&!!y.diffuseRoughnessMap,it=yt&&!!y.iridescenceMap,ct=yt&&!!y.iridescenceThicknessMap,dt=Ae&&!!y.sheenColorMap,Q=Ae&&!!y.sheenRoughnessMap,tt=!!y.specularMap,ft=!!y.specularColorMap,U=!!y.specularIntensityMap,et=Nt&&!!y.transmissionMap,J=Nt&&!!y.thicknessMap,pt=!!y.gradientMap,lt=!!y.alphaMap,ut=y.alphaTest>0,It=!!y.alphaHash,$t=!!y.extensions,at=xn;y.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(at=s.toneMapping);let Bt=Ut?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Zt={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:Et,fragmentShader:Z,defines:y.defines,customVertexShaderID:ot,customFragmentShaderID:_t,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:me,batchingColor:me&&L._colorsTexture!==null,instancing:kt,instancingColor:kt&&L.instanceColor!==null,instancingMorph:kt&&L.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Lt,matcap:oe,envMap:Ht,envMapMode:Ht&&k.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?Bt.length-1:null,envMapSize:Ut?Bt[0].width:null,aoMap:ce,lightMap:ve,bumpMap:Oe,normalMap:we,displacementMap:Hi,emissiveMap:Xe,normalMapObjectSpace:we&&y.normalMapType===$u,normalMapTangentSpace:we&&y.normalMapType===Ul,packedNormalMap:we&&y.normalMapType===Ul&&y_(y.normalMap.format),metalnessMap:Ti,roughnessMap:wi,anisotropy:gi,anisotropyMap:Gt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:si,diffuseRoughnessMap:st,dispersion:Me,retroreflection:Ee,iridescence:yt,iridescenceMap:it,iridescenceThicknessMap:ct,sheen:Ae,sheenColorMap:dt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:ft,specularIntensityMap:U,transmission:Nt,transmissionMap:et,thicknessMap:J,gradientMap:pt,opaque:y.transparent===!1&&y.blending===ur&&y.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:It,combine:y.combine,mapUv:Lt&&f(y.map.channel),aoMapUv:ce&&f(y.aoMap.channel),lightMapUv:ve&&f(y.lightMap.channel),bumpMapUv:Oe&&f(y.bumpMap.channel),normalMapUv:we&&f(y.normalMap.channel),displacementMapUv:Hi&&f(y.displacementMap.channel),emissiveMapUv:Xe&&f(y.emissiveMap.channel),metalnessMapUv:Ti&&f(y.metalnessMap.channel),roughnessMapUv:wi&&f(y.roughnessMap.channel),anisotropyMapUv:Gt&&f(y.anisotropyMap.channel),clearcoatMapUv:N&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(y.sheenRoughnessMap.channel),specularMapUv:tt&&f(y.specularMap.channel),specularColorMapUv:ft&&f(y.specularColorMap.channel),specularIntensityMapUv:U&&f(y.specularIntensityMap.channel),transmissionMapUv:et&&f(y.transmissionMap.channel),thicknessMapUv:J&&f(y.thicknessMap.channel),alphaMapUv:lt&&f(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(we||gi),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Lt||lt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&we===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:nt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:Xe&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Le,flipSided:y.side===ii,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$t&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&y.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function _(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)M.push(C),M.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(M,y),x(M,y),M.push(s.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function p(y){let M=d[y.type],C;if(M){let A=_n[M];C=uf.clone(A.uniforms)}else C=y.uniforms;return C}function S(y,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new g_(s,M,y,n),c.push(C),h.set(M,C)),C}function v(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:p,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:b}}function v_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function M_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Lf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Nf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,g,x){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:x},s[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.materialVariant=o(d),p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=g,p.group=x),t++,p}function l(d,f,m,_,g,x,p){p.reversedDepth===!0&&(g=-g);let S=a(d,f,m,_,g,x);m.transmission>0?i.push(S):m.transparent===!0?n.push(S):e.push(S)}function c(d,f,m,_,g,x){let p=a(d,f,m,_,g,x);m.transmission>0?i.unshift(p):m.transparent===!0?n.unshift(p):e.unshift(p)}function h(d,f){e.length>1&&e.sort(d||M_),i.length>1&&i.sort(f||Lf),n.length>1&&n.sort(f||Lf)}function u(){for(let d=t,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function S_(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Nf,s.set(i,[o])):n>=r.length?(o=new Nf,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function b_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Dt};break;case"SpotLight":e={position:new H,direction:new H,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function E_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var T_=0;function w_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function A_(s){let t=new b_,e=E_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let n=new H,r=new be,o=new be;function a(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,m=0,_=0,g=0,x=0,p=0,S=0,v=0,E=0,b=0,y=0,M=0,C=0,A=0;c.sort(w_);for(let D=0,F=c.length;D<F;D++){let P=c[D],B=P.color,O=P.intensity,k=P.distance,X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ms?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*O,u+=B.g*O,d+=B.b*O;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],O);A++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=X;let nt=$.getViewportCount();for(let Et=0;Et<nt;Et++)i.sunShadowMatrix[_+Et]=$.getMatrix(Et),i.sunShadowCascade[_+Et]=$._cascadeData[Et];_+=nt,m++}i.sun[f]=W,f++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=P.shadow.matrix,E++}i.directional[g]=W,g++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(O),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[p]=W;let $=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,$.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[p]=$.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.spotShadow[p]=j,i.spotShadowMap[p]=X,y++}p++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(B).multiplyScalar(O),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=W,S++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=P.shadow.matrix,b++}i.point[x]=W,x++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[v]=W,v++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==x||L.spotLength!==p||L.rectAreaLength!==S||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==E||L.numPointShadows!==b||L.numSpotShadows!==y||L.numSpotMaps!==M||L.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=g,i.spot.length=p,i.rectArea.length=S,i.point.length=x,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,L.sunLength=f,L.directionalLength=g,L.pointLength=x,L.spotLength=p,L.rectAreaLength=S,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=E,L.numPointShadows=b,L.numSpotShadows=y,L.numSpotMaps=M,L.numLightProbes=A,i.version=T_++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=0,x=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let v=c[p];if(v.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),u++}else if(v.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(x),d++}else if(v.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(x),m++}else if(v.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),f++}else if(v.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function Bf(s){let t=new A_(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function R_(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Bf(s),t.set(n,[a])):r>=o.length?(a=new Bf(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var C_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`,I_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],L_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Df=new be,So=new H,Zh=new H;function N_(s,t,e){let i=new hs,n=new Kt,r=new Kt,o=new Ie,a=new za,l=new ka,c={},h=e.maxTextureSize,u={[ps]:ii,[ii]:ps,[Le]:Le},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:C_,fragmentShader:P_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new di;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ht(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let x=this.type;this.render=function(b,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===ja&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fo);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Ls),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=x!==this.type;F&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=b.length;P<B;P++){let O=b[P],k=O.shadow;if(k===void 0){zt("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let X=k.getFrameExtents();n.multiply(X),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/X.x),n.x=r.x*X.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/X.y),n.y=r.y*X.y,k.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===dr){if(O.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ni(n.x,n.y,{format:ms,type:on,minFilter:yi,magFilter:yi,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new Un(n.x,n.y,rn),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=Fn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je}else O.isPointLight?(k.map=new Eo(n.x),k.map.depthTexture=new so(n.x,sn)):(k.map=new Ni(n.x,n.y),k.map.depthTexture=new Un(n.x,n.y,sn)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=Fn,this.type===fo?(k.map.depthTexture.compareFunction=W?Fh:Dh,k.map.depthTexture.minFilter=yi,k.map.depthTexture.magFilter=yi):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,M);let j=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let nt=0;nt<$;nt++){let Et=k.getCamera(nt);if(O.isPointLight){let Z=k.camera,ot=k.matrix,_t=O.distance||Z.far;_t!==Z.far&&(Z.far=_t,Z.updateProjectionMatrix()),So.setFromMatrixPosition(O.matrixWorld),Z.position.copy(So),Zh.copy(Z.position),Zh.add(I_[nt]),Z.up.copy(L_[nt]),Z.lookAt(Zh),Z.updateMatrixWorld(),ot.makeTranslation(-So.x,-So.y,-So.z),Df.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Df,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,nt),s.clear();else{nt===0&&(s.setRenderTarget(k.map),s.clear());let Z=k.getViewport(nt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(o)}i=k.getFrustum(nt),v(y,M,Et,O,j,this.type)}k.isPointLightShadow!==!0&&this.type===dr&&p(k,M),k.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(C,A,L)};function p(b,y){let M=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ni(n.x,n.y,{format:ms,type:on}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(y,null,M,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(y,null,M,f,_,null)}function S(b,y,M,C){let A=null,L=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?l:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=A.uuid,F=y.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let B=P[F];B===void 0&&(B=A.clone(),P[F]=B,y.addEventListener("dispose",E)),A=B}if(A.visible=y.visible,A.wireframe=y.wireframe,C===dr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=s.properties.get(A);D.light=M}return A}function v(b,y,M,C,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===dr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let P=t.update(b),B=b.material;if(Array.isArray(B)){let O=P.groups;for(let k=0,X=O.length;k<X;k++){let W=O[k],$=B[W.materialIndex];if($&&$.visible){let j=S(b,$,C,L);b.onBeforeShadow(s,b,y,M,P,j,W),s.renderBufferDirect(M,null,P,j,b,W),b.onAfterShadow(s,b,y,M,P,j,W)}}}else if(B.visible){let O=S(b,B,C,L);b.onBeforeShadow(s,b,y,M,P,O,null),s.renderBufferDirect(M,null,P,O,b,null),b.onAfterShadow(s,b,y,M,P,O,null)}}let F=b.children;for(let P=0,B=F.length;P<B;P++)v(F[P],y,M,C,A,L)}function E(b){b.target.removeEventListener("dispose",E);for(let M in c){let C=c[M],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function B_(s,t){function e(){let U=!1,et=new Ie,J=null,pt=new Ie(0,0,0,0);return{setMask:function(lt){J!==lt&&!U&&(s.colorMask(lt,lt,lt,lt),J=lt)},setLocked:function(lt){U=lt},setClear:function(lt,ut,It,$t,at){at===!0&&(lt*=$t,ut*=$t,It*=$t),et.set(lt,ut,It,$t),pt.equals(et)===!1&&(s.clearColor(lt,ut,It,$t),pt.copy(et))},reset:function(){U=!1,J=null,pt.set(-1,0,0,0)}}}function i(){let U=!1,et=!1,J=null,pt=null,lt=null;return{setReversed:function(ut){if(et!==ut){let It=t.get("EXT_clip_control");ut?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),et=ut;let $t=lt;lt=null,this.setClear($t)}},getReversed:function(){return et},setTest:function(ut){ut?gt(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(ut){J!==ut&&!U&&(s.depthMask(ut),J=ut)},setFunc:function(ut){if(et&&(ut=lf[ut]),pt!==ut){switch(ut){case va:s.depthFunc(s.NEVER);break;case Ma:s.depthFunc(s.ALWAYS);break;case Sa:s.depthFunc(s.LESS);break;case tr:s.depthFunc(s.LEQUAL);break;case ba:s.depthFunc(s.EQUAL);break;case Ea:s.depthFunc(s.GEQUAL);break;case Ta:s.depthFunc(s.GREATER);break;case wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=ut}},setLocked:function(ut){U=ut},setClear:function(ut){lt!==ut&&(lt=ut,et&&(ut=1-ut),s.clearDepth(ut))},reset:function(){U=!1,J=null,pt=null,lt=null,et=!1}}}function n(){let U=!1,et=null,J=null,pt=null,lt=null,ut=null,It=null,$t=null,at=null;return{setTest:function(Bt){U||(Bt?gt(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Bt){et!==Bt&&!U&&(s.stencilMask(Bt),et=Bt)},setFunc:function(Bt,Zt,vt){(J!==Bt||pt!==Zt||lt!==vt)&&(s.stencilFunc(Bt,Zt,vt),J=Bt,pt=Zt,lt=vt)},setOp:function(Bt,Zt,vt){(ut!==Bt||It!==Zt||$t!==vt)&&(s.stencilOp(Bt,Zt,vt),ut=Bt,It=Zt,$t=vt)},setLocked:function(Bt){U=Bt},setClear:function(Bt){at!==Bt&&(s.clearStencil(Bt),at=Bt)},reset:function(){U=!1,et=null,J=null,pt=null,lt=null,ut=null,It=null,$t=null,at=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],_=null,g=!1,x=null,p=null,S=null,v=null,E=null,b=null,y=null,M=new Dt(0,0,0),C=0,A=!1,L=null,D=null,F=null,P=null,B=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=X>=2);let $=null,j={},nt=s.getParameter(s.SCISSOR_BOX),Et=s.getParameter(s.VIEWPORT),Z=new Ie().fromArray(nt),ot=new Ie().fromArray(Et);function _t(U,et,J,pt){let lt=new Uint8Array(4),ut=s.createTexture();s.bindTexture(U,ut),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<J;It++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(et+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return ut}let Pt={};Pt[s.TEXTURE_2D]=_t(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=_t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=_t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=_t(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(s.DEPTH_TEST),o.setFunc(tr),Oe(!1),we(mh),gt(s.CULL_FACE),ce(Ls);function gt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function kt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function me(U,et){return d[U]!==et?(s.bindFramebuffer(U,et),d[U]=et,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=et),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=et),!0):!1}function Lt(U,et){let J=m,pt=!1;if(U){J=f.get(et),J===void 0&&(J=[],f.set(et,J));let lt=U.textures;if(J.length!==lt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,It=lt.length;ut<It;ut++)J[ut]=s.COLOR_ATTACHMENT0+ut;J.length=lt.length,pt=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,pt=!0);pt&&s.drawBuffers(J)}function oe(U){return _!==U?(s.useProgram(U),_=U,!0):!1}let Ht={[Ns]:s.FUNC_ADD,[Cu]:s.FUNC_SUBTRACT,[Pu]:s.FUNC_REVERSE_SUBTRACT};Ht[Iu]=s.MIN,Ht[Lu]=s.MAX;let Ut={[Nu]:s.ZERO,[Bu]:s.ONE,[Du]:s.SRC_COLOR,[yh]:s.SRC_ALPHA,[Hu]:s.SRC_ALPHA_SATURATE,[zu]:s.DST_COLOR,[Ou]:s.DST_ALPHA,[Fu]:s.ONE_MINUS_SRC_COLOR,[_h]:s.ONE_MINUS_SRC_ALPHA,[ku]:s.ONE_MINUS_DST_COLOR,[Uu]:s.ONE_MINUS_DST_ALPHA,[Gu]:s.CONSTANT_COLOR,[Vu]:s.ONE_MINUS_CONSTANT_COLOR,[Wu]:s.CONSTANT_ALPHA,[Xu]:s.ONE_MINUS_CONSTANT_ALPHA};function ce(U,et,J,pt,lt,ut,It,$t,at,Bt){if(U===Ls){g===!0&&(kt(s.BLEND),g=!1);return}if(g===!1&&(gt(s.BLEND),g=!0),U!==Ru){if(U!==x||Bt!==A){if((p!==Ns||E!==Ns)&&(s.blendEquation(s.FUNC_ADD),p=Ns,E=Ns),Bt)switch(U){case ur:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vi:s.blendFunc(s.ONE,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Vt("WebGLState: Invalid blending: ",U);break}else switch(U){case ur:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gh:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",U);break}S=null,v=null,b=null,y=null,M.set(0,0,0),C=0,x=U,A=Bt}return}lt=lt||et,ut=ut||J,It=It||pt,(et!==p||lt!==E)&&(s.blendEquationSeparate(Ht[et],Ht[lt]),p=et,E=lt),(J!==S||pt!==v||ut!==b||It!==y)&&(s.blendFuncSeparate(Ut[J],Ut[pt],Ut[ut],Ut[It]),S=J,v=pt,b=ut,y=It),($t.equals(M)===!1||at!==C)&&(s.blendColor($t.r,$t.g,$t.b,at),M.copy($t),C=at),x=U,A=!1}function ve(U,et){U.side===Le?kt(s.CULL_FACE):gt(s.CULL_FACE);let J=U.side===ii;et&&(J=!J),Oe(J),U.blending===ur&&U.transparent===!1?ce(Ls):ce(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let pt=U.stencilWrite;a.setTest(pt),pt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Xe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(U){L!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),L=U)}function we(U){U!==wu?(gt(s.CULL_FACE),U!==D&&(U===mh?s.cullFace(s.BACK):U===Au?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),D=U}function Hi(U){U!==F&&(k&&s.lineWidth(U),F=U)}function Xe(U,et,J){U?(gt(s.POLYGON_OFFSET_FILL),(P!==et||B!==J)&&(P=et,B=J,o.getReversed()&&(et=-et,J=-J),s.polygonOffset(et,J))):kt(s.POLYGON_OFFSET_FILL)}function Ti(U){U?gt(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function wi(U){U===void 0&&(U=s.TEXTURE0+O-1),$!==U&&(s.activeTexture(U),$=U)}function gi(U,et,J){J===void 0&&($===null?J=s.TEXTURE0+O-1:J=$);let pt=j[J];pt===void 0&&(pt={type:void 0,texture:void 0},j[J]=pt),(pt.type!==U||pt.texture!==et)&&($!==J&&(s.activeTexture(J),$=J),s.bindTexture(U,et||Pt[U]),pt.type=U,pt.texture=et)}function V(){let U=j[$];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function si(){try{s.compressedTexImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Me(){try{s.compressedTexImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Ee(){try{s.texSubImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function yt(){try{s.texSubImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Ae(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Gt(){try{s.texStorage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function N(){try{s.texStorage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function T(){try{s.texImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function G(){try{s.texImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function st(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function it(U,et){u[U]!==et&&(s.pixelStorei(U,et),u[U]=et)}function ct(U){Z.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function dt(U){ot.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ot.copy(U))}function Q(U,et){let J=c.get(et);J===void 0&&(J=new WeakMap,c.set(et,J));let pt=J.get(U);pt===void 0&&(pt=s.getUniformBlockIndex(et,U.name),s.uniformBlockBinding(et,pt,pt),J.set(U,pt))}function tt(U,et,J){let lt=c.get(et).get(U);l[lt]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,lt,J),l[lt]=J)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,j={},d={},l={},f=new WeakMap,m=[],_=null,g=!1,x=null,p=null,S=null,v=null,E=null,b=null,y=null,M=new Dt(0,0,0),C=0,A=!1,L=null,D=null,F=null,P=null,B=null,Z.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:kt,bindFramebuffer:me,drawBuffers:Lt,useProgram:oe,setBlending:ce,setMaterial:ve,setFlipSided:Oe,setCullFace:we,setLineWidth:Hi,setPolygonOffset:Xe,setScissorTest:Ti,activeTexture:wi,bindTexture:gi,unbindTexture:V,compressedTexImage2D:si,compressedTexImage3D:Me,texImage2D:T,texImage3D:G,pixelStorei:it,getParameter:st,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:Gt,texStorage3D:N,texSubImage2D:Ee,texSubImage3D:yt,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Nt,scissor:ct,viewport:dt,reset:ft}}function D_(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,T){return g?new OffscreenCanvas(N,T):Zr("canvas")}function p(N,T,G){let st=1,it=Gt(N);if((it.width>G||it.height>G)&&(st=G/Math.max(it.width,it.height)),st<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ct=Math.floor(st*it.width),dt=Math.floor(st*it.height);d===void 0&&(d=x(ct,dt));let Q=T?x(ct,dt):d;return Q.width=ct,Q.height=dt,Q.getContext("2d").drawImage(N,0,0,ct,dt),zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ct+"x"+dt+")."),Q}else return"data"in N&&zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),N;return N}function S(N){return N.generateMipmaps}function v(N){s.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(N,T,G,st,it,ct=!1){if(N!==null){if(s[N]!==void 0)return s[N];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===s.RED&&(G===s.FLOAT&&(Q=s.R32F),G===s.HALF_FLOAT&&(Q=s.R16F),G===s.UNSIGNED_BYTE&&(Q=s.R8),G===s.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),G===s.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.R8UI),G===s.UNSIGNED_SHORT&&(Q=s.R16UI),G===s.UNSIGNED_INT&&(Q=s.R32UI),G===s.BYTE&&(Q=s.R8I),G===s.SHORT&&(Q=s.R16I),G===s.INT&&(Q=s.R32I)),T===s.RG&&(G===s.FLOAT&&(Q=s.RG32F),G===s.HALF_FLOAT&&(Q=s.RG16F),G===s.UNSIGNED_BYTE&&(Q=s.RG8),G===s.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),G===s.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RG8UI),G===s.UNSIGNED_SHORT&&(Q=s.RG16UI),G===s.UNSIGNED_INT&&(Q=s.RG32UI),G===s.BYTE&&(Q=s.RG8I),G===s.SHORT&&(Q=s.RG16I),G===s.INT&&(Q=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),G===s.UNSIGNED_INT&&(Q=s.RGB32UI),G===s.BYTE&&(Q=s.RGB8I),G===s.SHORT&&(Q=s.RGB16I),G===s.INT&&(Q=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),G===s.UNSIGNED_INT&&(Q=s.RGBA32UI),G===s.BYTE&&(Q=s.RGBA8I),G===s.SHORT&&(Q=s.RGBA16I),G===s.INT&&(Q=s.RGBA32I)),T===s.RGB&&(G===s.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),G===s.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),T===s.RGBA){let tt=ct?Yr:te.getTransfer(it);G===s.FLOAT&&(Q=s.RGBA32F),G===s.HALF_FLOAT&&(Q=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Q=tt===ue?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),G===s.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(N,T){let G;return N?T===null||T===sn||T===Ds?G=s.DEPTH24_STENCIL8:T===rn?G=s.DEPTH32F_STENCIL8:T===pr&&(G=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===sn||T===Ds?G=s.DEPTH_COMPONENT24:T===rn?G=s.DEPTH_COMPONENT32F:T===pr&&(G=s.DEPTH_COMPONENT16),G}function M(N,T){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==je&&N.minFilter!==yi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function C(N){let T=new WeakRef(N);i.get(N).__ref=T,m.add(T),_.register(N,T,T)}function A(N){let T=i.get(N).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function L(N){F(N.target)}function D(N){P(N.target)}function F(N){N.removeEventListener("dispose",L),A(N),O(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function P(N){N.removeEventListener("dispose",D),A(N),X(N)}function B(){for(let N of m){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):F(T))}m.clear(),u.clear()}function O(N){let T=i.get(N);if(T.__webglInit===void 0)return;let G=N.source,st=f.get(G);if(st){let it=st[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(N),Object.keys(st).length===0&&f.delete(G)}i.remove(N)}function k(N){let T=i.get(N);s.deleteTexture(T.__webglTexture);let G=N.source,st=f.get(G);delete st[T.__cacheKey],o.memory.textures--}function X(N){let T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=N.depthTexture;if(G&&G.renderTarget===N&&F(G),N.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ct=0;ct<T.__webglFramebuffer[it].length;ct++)s.deleteFramebuffer(T.__webglFramebuffer[it][ct]);else s.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)s.deleteFramebuffer(T.__webglFramebuffer[it]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let st=N.textures;for(let it=0,ct=st.length;it<ct;it++){let dt=i.get(st[it]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(st[it])}i.remove(N)}let W=0;function $(){W=0}function j(){return W}function nt(N){W=N}function Et(){let N=W;return N>=n.maxTextures&&zt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,N}function Z(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function ot(N,T){let G=i.get(N);if(N.isVideoTexture&&Ae(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&G.__version!==N.version){let st=N.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(G,N,T);return}}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function _t(N,T){let G=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){ve(G,N,T);return}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function Pt(N,T){let G=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){ve(G,N,T);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function gt(N,T){let G=i.get(N);if(N.version>0&&G.__version!==N.version){Oe(G,N,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}let kt={[fn]:s.REPEAT,[Vi]:s.CLAMP_TO_EDGE,[Aa]:s.MIRRORED_REPEAT},me={[je]:s.NEAREST,[Zu]:s.NEAREST_MIPMAP_NEAREST,[mo]:s.NEAREST_MIPMAP_LINEAR,[yi]:s.LINEAR,[el]:s.LINEAR_MIPMAP_NEAREST,[kn]:s.LINEAR_MIPMAP_LINEAR},Lt={[ju]:s.NEVER,[Oh]:s.ALWAYS,[Qu]:s.LESS,[Dh]:s.LEQUAL,[tf]:s.EQUAL,[Fh]:s.GEQUAL,[ef]:s.GREATER,[nf]:s.NOTEQUAL};function oe(N,T){if(T.type===rn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===yi||T.magFilter===el||T.magFilter===mo||T.magFilter===kn||T.minFilter===yi||T.minFilter===el||T.minFilter===mo||T.minFilter===kn)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,kt[T.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,kt[T.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,kt[T.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,me[T.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,me[T.minFilter]),T.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===je||T.minFilter!==mo&&T.minFilter!==kn||T.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ht(N,T){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",L),C(T));let st=T.source,it=f.get(st);it===void 0&&(it={},f.set(st,it));let ct=Z(T);if(ct!==N.__cacheKey){it[ct]===void 0&&(it[ct]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[ct].usedTimes++;let dt=it[N.__cacheKey];dt!==void 0&&(it[N.__cacheKey].usedTimes--,dt.usedTimes===0&&k(T)),N.__cacheKey=ct,N.__webglTexture=it[ct].texture}return G}function Ut(N,T,G){return Math.floor(Math.floor(N/G)/T)}function ce(N,T,G,st){let ct=N.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,G,st,T.data);else{ct.sort((U,et)=>U.start-et.start);let dt=0;for(let U=1;U<ct.length;U++){let et=ct[dt],J=ct[U],pt=et.start+et.count,lt=Ut(J.start,T.width,4),ut=Ut(et.start,T.width,4);J.start<=pt+1&&lt===ut&&Ut(J.start+J.count-1,T.width,4)===lt?et.count=Math.max(et.count,J.start+J.count-et.start):(++dt,ct[dt]=J)}ct.length=dt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let U=0,et=ct.length;U<et;U++){let J=ct[U],pt=Math.floor(J.start/4),lt=Math.ceil(J.count/4),ut=pt%T.width,It=Math.floor(pt/T.width),$t=lt,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,It),e.texSubImage2D(s.TEXTURE_2D,0,ut,It,$t,at,G,st,T.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function ve(N,T,G){let st=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=s.TEXTURE_3D);let it=Ht(N,T),ct=T.source;e.bindTexture(st,N.__webglTexture,s.TEXTURE0+G);let dt=i.get(ct);if(ct.version!==dt.__version||it===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let at=te.getPrimaries(te.workingColorSpace),Bt=T.colorSpace===Gn?null:te.getPrimaries(T.colorSpace),Zt=T.colorSpace===Gn||at===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=p(T.image,!1,n.maxTextureSize);tt=Nt(T,tt);let ft=r.convert(T.format,T.colorSpace),U=r.convert(T.type),et=b(T.internalFormat,ft,U,T.normalized,T.colorSpace,T.isVideoTexture);oe(st,T);let J,pt=T.mipmaps,lt=T.isVideoTexture!==!0,ut=dt.__version===void 0||it===!0,It=ct.dataReady,$t=M(T,tt);if(T.isDepthTexture)et=y(T.format===Hn,T.type),ut&&(lt?e.texStorage2D(s.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,ft,U,null));else if(T.isDataTexture)if(pt.length>0){lt&&ut&&e.texStorage2D(s.TEXTURE_2D,$t,et,pt[0].width,pt[0].height);for(let at=0,Bt=pt.length;at<Bt;at++)J=pt[at],lt?It&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,J.width,J.height,ft,U,J.data):e.texImage2D(s.TEXTURE_2D,at,et,J.width,J.height,0,ft,U,J.data);T.generateMipmaps=!1}else lt?(ut&&e.texStorage2D(s.TEXTURE_2D,$t,et,tt.width,tt.height),It&&ce(T,tt,ft,U)):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,ft,U,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){lt&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,et,pt[0].width,pt[0].height,tt.depth);for(let at=0,Bt=pt.length;at<Bt;at++)if(J=pt[at],T.format!==an)if(ft!==null)if(lt){if(It)if(T.layerUpdates.size>0){let Zt=qh(J.width,J.height,T.format,T.type);for(let vt of T.layerUpdates){let ge=J.data.subarray(vt*Zt/J.data.BYTES_PER_ELEMENT,(vt+1)*Zt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,vt,J.width,J.height,1,ft,ge)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,tt.depth,ft,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,et,J.width,J.height,tt.depth,0,J.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?It&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,tt.depth,ft,U,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,et,J.width,J.height,tt.depth,0,ft,U,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{lt&&ut&&e.texStorage2D(s.TEXTURE_2D,$t,et,pt[0].width,pt[0].height);for(let at=0,Bt=pt.length;at<Bt;at++)J=pt[at],T.format!==an?ft!==null?lt?It&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,J.width,J.height,ft,J.data):e.compressedTexImage2D(s.TEXTURE_2D,at,et,J.width,J.height,0,J.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?It&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,J.width,J.height,ft,U,J.data):e.texImage2D(s.TEXTURE_2D,at,et,J.width,J.height,0,ft,U,J.data)}else if(T.isDataArrayTexture)if(lt){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,et,tt.width,tt.height,tt.depth),It)if(T.layerUpdates.size>0){let at=qh(tt.width,tt.height,T.format,T.type);for(let Bt of T.layerUpdates){let Zt=tt.data.subarray(Bt*at/tt.data.BYTES_PER_ELEMENT,(Bt+1)*at/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Bt,tt.width,tt.height,1,ft,U,Zt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,U,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,ft,U,tt.data);else if(T.isData3DTexture)lt?(ut&&e.texStorage3D(s.TEXTURE_3D,$t,et,tt.width,tt.height,tt.depth),It&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,U,tt.data)):e.texImage3D(s.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,ft,U,tt.data);else if(T.isFramebufferTexture){if(ut)if(lt)e.texStorage2D(s.TEXTURE_2D,$t,et,tt.width,tt.height);else{let at=tt.width,Bt=tt.height;for(let Zt=0;Zt<$t;Zt++)e.texImage2D(s.TEXTURE_2D,Zt,et,at,Bt,0,ft,U,null),at>>=1,Bt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),tt.parentNode!==at){at.appendChild(tt),u.add(T),at.onpaint=Bt=>{let Zt=Bt.changedElements;for(let vt of u)Zt.includes(vt.image)&&(vt.needsUpdate=!0)},at.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let Zt=s.RGBA,vt=s.RGBA,ge=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Zt,vt,ge,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(lt&&ut){let at=Gt(pt[0]);e.texStorage2D(s.TEXTURE_2D,$t,et,at.width,at.height)}for(let at=0,Bt=pt.length;at<Bt;at++)J=pt[at],lt?It&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,ft,U,J):e.texImage2D(s.TEXTURE_2D,at,et,ft,U,J);T.generateMipmaps=!1}else if(lt){if(ut){let at=Gt(tt);e.texStorage2D(s.TEXTURE_2D,$t,et,at.width,at.height)}It&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,U,tt)}else e.texImage2D(s.TEXTURE_2D,0,et,ft,U,tt);S(T)&&T.mipmapsAutoUpdate===!0&&v(st),dt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Oe(N,T,G){if(T.image.length!==6)return;let st=Ht(N,T),it=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+G);let ct=i.get(it);if(it.version!==ct.__version||st===!0){e.activeTexture(s.TEXTURE0+G);let dt=te.getPrimaries(te.workingColorSpace),Q=T.colorSpace===Gn?null:te.getPrimaries(T.colorSpace),tt=T.colorSpace===Gn||dt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ft=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,et=[];for(let vt=0;vt<6;vt++)!ft&&!U?et[vt]=p(T.image[vt],!0,n.maxCubemapSize):et[vt]=U?T.image[vt].image:T.image[vt],et[vt]=Nt(T,et[vt]);let J=et[0],pt=r.convert(T.format,T.colorSpace),lt=r.convert(T.type),ut=b(T.internalFormat,pt,lt,T.normalized,T.colorSpace),It=T.isVideoTexture!==!0,$t=ct.__version===void 0||st===!0,at=it.dataReady,Bt=M(T,J);oe(s.TEXTURE_CUBE_MAP,T);let Zt;if(T.isDepthTexture){if(ut=y(T.format===Hn,T.type),$t)if(It)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,J.width,J.height,0,pt,lt,null)}else if(ft){It&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ut,J.width,J.height);for(let vt=0;vt<6;vt++){Zt=et[vt].mipmaps;for(let ge=0;ge<Zt.length;ge++){let Ke=Zt[ge];T.format!==an?pt!==null?It?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,0,0,Ke.width,Ke.height,pt,Ke.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,ut,Ke.width,Ke.height,0,Ke.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,0,0,Ke.width,Ke.height,pt,lt,Ke.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,ut,Ke.width,Ke.height,0,pt,lt,Ke.data)}}}else{if(Zt=T.mipmaps,It&&$t){Zt.length>0&&Bt++;let vt=Gt(et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ut,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(U){It?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et[vt].width,et[vt].height,pt,lt,et[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,et[vt].width,et[vt].height,0,pt,lt,et[vt].data);for(let ge=0;ge<Zt.length;ge++){let es=Zt[ge].image[vt].image;It?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,0,0,es.width,es.height,pt,lt,es.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,ut,es.width,es.height,0,pt,lt,es.data)}}else{It?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,pt,lt,et[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,pt,lt,et[vt]);for(let ge=0;ge<Zt.length;ge++){let Ke=Zt[ge];It?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,0,0,pt,lt,Ke.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,ut,pt,lt,Ke.image[vt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ct.__version=it.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function we(N,T,G,st,it,ct){let dt=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),tt=b(G.internalFormat,dt,Q,G.normalized,G.colorSpace),ft=i.get(T),U=i.get(G);if(U.__renderTarget=T,!ft.__hasExternalTextures){let et=Math.max(1,T.width>>ct),J=Math.max(1,T.height>>ct);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,ct,tt,et,J,T.depth,0,dt,Q,null):e.texImage2D(it,ct,tt,et,J,0,dt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),yt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,it,U.__webglTexture,0,Ee(T)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,it,U.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Hi(N,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,N),T.depthBuffer){let st=T.depthTexture,it=st&&st.isDepthTexture?st.type:null,ct=y(T.stencilBuffer,it),dt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(T),ct,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(T),ct,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ct,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,N)}else{let st=T.textures;for(let it=0;it<st.length;it++){let ct=st[it],dt=r.convert(ct.format,ct.colorSpace),Q=r.convert(ct.type),tt=b(ct.internalFormat,dt,Q,ct.normalized,ct.colorSpace);yt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(T),tt,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(T),tt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,tt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xe(N,T,G){let st=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(T.depthTexture);it.__renderTarget=T;let ct=st?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||ct.width!==T.width||ct.height!==T.height)&&(ct.width=T.width,ct.height=T.height,T.depthTexture.needsUpdate=!0),st?gt(T.depthTexture,0):ot(T.depthTexture,0);let dt=it.__webglTexture,Q=Ee(T),tt=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ft=T.depthTexture.format===Hn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Fn)yt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,tt,dt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ft,tt,dt,0);else if(T.depthTexture.format===Hn)yt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,tt,dt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ft,tt,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ti(N){let T=i.get(N),G=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let st=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",it)};st.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=st}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)Xe(T.__webglFramebuffer[st],N,st);else N.texture.mipmaps.length>0?Xe(T.__webglFramebuffer[0],N,0):Xe(T.__webglFramebuffer,N,0);else if(G){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=s.createRenderbuffer(),Hi(T.__webglDepthbuffer[st],N,!1);else{let it=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ct)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Hi(T.__webglDepthbuffer,N,!1);else{let it=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function wi(N,T,G){let st=i.get(N);T!==void 0&&we(st.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ti(N)}function gi(N){let T=N.texture,G=i.get(N),st=i.get(T);N.addEventListener("dispose",D),C(N);let it=N.textures,ct=N.isWebGLCubeRenderTarget===!0,dt=it.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=T.version,o.memory.textures++),ct){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let tt=0;tt<T.mipmaps.length;tt++)G.__webglFramebuffer[Q][tt]=s.createFramebuffer()}else G.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)G.__webglFramebuffer[Q]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(dt)for(let Q=0,tt=it.length;Q<tt;Q++){let ft=i.get(it[Q]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&yt(N)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let tt=it[Q];G.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let ft=r.convert(tt.format,tt.colorSpace),U=r.convert(tt.type),et=b(tt.internalFormat,ft,U,tt.normalized,tt.colorSpace,N.isXRRenderTarget===!0),J=Ee(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,et,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Hi(G.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),oe(s.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)we(G.__webglFramebuffer[Q][tt],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else we(G.__webglFramebuffer[Q],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(T)?v(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Q=0,tt=it.length;Q<tt;Q++){let ft=it[Q],U=i.get(ft),et=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(et=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,U.__webglTexture),oe(et,ft),we(G.__webglFramebuffer,N,ft,s.COLOR_ATTACHMENT0+Q,et,0),S(ft)&&v(et)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Q=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),oe(Q,T),T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)we(G.__webglFramebuffer[tt],N,T,s.COLOR_ATTACHMENT0,Q,tt);else we(G.__webglFramebuffer,N,T,s.COLOR_ATTACHMENT0,Q,0);S(T)?v(Q):T.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Ti(N)}function V(N){let T=N.textures;for(let G=0,st=T.length;G<st;G++){let it=T[G];if(S(it)&&it.mipmapsAutoUpdate===!0){let ct=E(N),dt=i.get(it).__webglTexture;e.bindTexture(ct,dt),v(ct),e.unbindTexture()}}}let si=[];function Me(N){if(N.samples>0){if(yt(N)===!1){let T=N.textures,G=N.width,st=N.height,it=s.COLOR_BUFFER_BIT,ct=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=i.get(N),Q=T.length>1;if(Q)for(let ft=0;ft<T.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ft=0;ft<T.length;ft++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let U=i.get(T[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,G,st,0,0,G,st,it,s.NEAREST),l===!0&&(si.length=0,si.push(s.COLOR_ATTACHMENT0+ft),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&si.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,si))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let ft=0;ft<T.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let U=i.get(T[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ee(N){return Math.min(n.maxSamples,N.samples)}function yt(N){let T=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ae(N){let T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function Nt(N,T){let G=N.colorSpace,st=N.format,it=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==qr&&G!==Gn&&(te.getTransfer(G)===ue?(st!==an||it!==Ai)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",G)),T}function Gt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=nt,this.setTexture2D=ot,this.setTexture2DArray=_t,this.setTexture3D=Pt,this.setTextureCube=gt,this.rebindTextures=wi,this.setupRenderTarget=gi,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ti,this.setupFrameBufferTexture=we,this.useMultisampledRTT=yt,this.dispose=B}function F_(s,t){function e(i,n=Gn){let r,o=te.getTransfer(n);if(i===Ai)return s.UNSIGNED_BYTE;if(i===nl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===sl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ph)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ih)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rh)return s.BYTE;if(i===Ch)return s.SHORT;if(i===pr)return s.UNSIGNED_SHORT;if(i===il)return s.INT;if(i===sn)return s.UNSIGNED_INT;if(i===rn)return s.FLOAT;if(i===on)return s.HALF_FLOAT;if(i===Lh)return s.ALPHA;if(i===Nh)return s.RGB;if(i===an)return s.RGBA;if(i===Fn)return s.DEPTH_COMPONENT;if(i===Hn)return s.DEPTH_STENCIL;if(i===Bh)return s.RED;if(i===rl)return s.RED_INTEGER;if(i===ms)return s.RG;if(i===ol)return s.RG_INTEGER;if(i===al)return s.RGBA_INTEGER;if(i===go||i===xo||i===yo||i===_o)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ll||i===cl||i===hl||i===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ul||i===fl||i===pl||i===ml||i===gl||i===vo||i===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ul||i===fl)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ml)return r.COMPRESSED_R11_EAC;if(i===gl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===vo)return r.COMPRESSED_RG11_EAC;if(i===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yl||i===_l||i===vl||i===Ml||i===Sl||i===bl||i===El||i===Tl||i===wl||i===Al||i===Rl||i===Cl||i===Pl||i===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_l)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===El)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ll||i===Nl||i===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ll)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dl||i===Fl||i===Mo||i===Ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new gn({vertexShader:O_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ht(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends pn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new ed,x={},p=e.getContextAttributes(),S=null,v=null,E=[],b=[],y=new Kt,M=null,C=null,A=new ci;A.viewport=new Ie;let L=new ci;L.viewport=new Ie;let D=[A,L],F=new Ja,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=E[Z];return ot===void 0&&(ot=new rr,E[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=E[Z];return ot===void 0&&(ot=new rr,E[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=E[Z];return ot===void 0&&(ot=new rr,E[Z]=ot),ot.getHandSpace()};function O(Z){let ot=b.indexOf(Z.inputSource);if(ot===-1)return;let _t=E[ot];_t!==void 0&&(_t.update(Z.inputSource,Z.frame,c||o),_t.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",X);for(let Z=0;Z<E.length;Z++){let ot=b[Z];ot!==null&&(b[Z]=null,E[Z].disconnect(ot))}P=null,B=null,g.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(S),f=null,d=null,u=null,n=null,v=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",k),n.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Pt=null,gt=null;p.depth&&(gt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=p.stencil?Hn:Fn,Pt=p.stencil?Ds:sn);let kt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ni(d.textureWidth,d.textureHeight,{format:an,type:Ai,depthTexture:new Un(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,_t),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ni(f.framebufferWidth,f.framebufferHeight,{format:an,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Et.setContext(n),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Z){for(let ot=0;ot<Z.removed.length;ot++){let _t=Z.removed[ot],Pt=b.indexOf(_t);Pt>=0&&(b[Pt]=null,E[Pt].disconnect(_t))}for(let ot=0;ot<Z.added.length;ot++){let _t=Z.added[ot],Pt=b.indexOf(_t);if(Pt===-1){for(let kt=0;kt<E.length;kt++)if(kt>=b.length){b.push(_t),Pt=kt;break}else if(b[kt]===null){b[kt]=_t,Pt=kt;break}if(Pt===-1)break}let gt=E[Pt];gt&&gt.connect(_t)}}function W(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let ot=Z.near,_t=Z.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),F.near=L.near=A.near=ot,F.far=L.far=A.far=_t,(P!==F.near||B!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,B=F.far),F.layers.mask=Z.layers.mask|6,A.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let Pt=Z.parent,gt=F.cameras;W(F,Pt);for(let kt=0;kt<gt.length;kt++)W(gt[kt],Pt);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,F,Pt)};function $(Z,ot,_t){_t===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(_t.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=nr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Z){return x[Z]};let j=null;function nt(Z,ot){if(h=ot.getViewerPose(c||o),m=ot,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Pt=!1;_t.length!==F.cameras.length&&(F.cameras.length=0,Pt=!0);for(let Lt=0;Lt<_t.length;Lt++){let oe=_t[Lt],Ht=null;if(f!==null)Ht=f.getViewport(oe);else{let ce=u.getViewSubImage(d,oe);Ht=ce.viewport,Lt===0&&(t.setRenderTargetTextures(v,ce.colorTexture,ce.depthStencilTexture),t.setRenderTarget(v))}let Ut=D[Lt];Ut===void 0&&(Ut=new ci,Ut.layers.enable(Lt),Ut.viewport=new Ie,D[Lt]=Ut),Ut.matrix.fromArray(oe.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(oe.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Lt===0&&(F.matrix.copy(Ut.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pt===!0&&F.cameras.push(Ut)}let gt=n.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Lt=u.getDepthInformation(_t[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,n.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Lt=0;Lt<_t.length;Lt++){let oe=_t[Lt].camera;if(oe){let Ht=x[oe];Ht||(Ht=new ro,x[oe]=Ht);let Ut=u.getCameraImage(oe);Ht.sourceTexture=Ut}}}}for(let _t=0;_t<E.length;_t++){let Pt=b[_t],gt=E[_t];Pt!==null&&gt!==void 0&&gt.update(Pt,ot,c||o)}j&&j(Z,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),m=null}let Et=new Ff;Et.setAnimationLoop(nt),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},z_=new be,qf=new Xt;qf.set(-1,0,0,0,1,0,0,0,1);function k_(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Vh(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function n(g,x,p,S,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,p,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===ii&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===ii&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let p=t.get(x),S=p.envMap,v=p.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qf),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,p,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*p,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,p){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ii&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=p.texture,g.transmissionSamplerSize.value.set(p.width,p.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let p=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(p.matrixWorld),g.nearDistance.value=p.shadow.camera.near,g.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function H_(s,t,e,i){let n={},r={};function o(p,S){let v=S.program;i.uniformBlockBinding(p,v,n[p.id])}function a(p,S){let v=n[p.id];v===void 0&&(m(p),v=l(p),n[p.id]=v,p.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(p,E);let b=t.render.frame;r[p.id]!==b&&(c(p),r[p.id]=b)}function l(p){let S=s.createBuffer(),v=p.__size,E=p.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,v,E),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(p){let S=n[p.id],v=p.uniforms,E=p.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,y=v.length;b<y;b++){let M=v[b];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)h(M[C],b,C,E);else h(M,b,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(p,S,v,E){if(d(p,S,v,E)===!0){let b=p.__offset,y=p.value;if(Array.isArray(y)){let M=0;for(let C=0;C<y.length;C++){let A=y[C],L=_(A,!0);u(A,p.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,p.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,p.__data)}}function u(p,S,v){typeof p=="number"||typeof p=="boolean"?S[v]=p:p.isMatrix3?(S[v]=p.elements[0],S[v+1]=p.elements[1],S[v+2]=p.elements[2],S[v+3]=0,S[v+4]=p.elements[3],S[v+5]=p.elements[4],S[v+6]=p.elements[5],S[v+7]=0,S[v+8]=p.elements[6],S[v+9]=p.elements[7],S[v+10]=p.elements[8],S[v+11]=0):ArrayBuffer.isView(p)?S.set(p.subarray(0,S.length-v),v):p.toArray(S,v)}function d(p,S,v,E){let b=p.value,y=S+"_"+v;if(Array.isArray(b)){E[y]===void 0&&(E[y]=[]);let M=E[y],C=!1;for(let A=0;A<b.length;A++)f(b[A],M,A)===!0&&(C=!0);return C}return f(b,E,y)}function f(p,S,v){if(S[v]===void 0)return typeof p=="number"||typeof p=="boolean"?S[v]=p:ArrayBuffer.isView(p)?S[v]=p.slice():S[v]=p.clone(),!0;{let E=S[v];if(typeof p=="number"||typeof p=="boolean"){if(E!==p)return S[v]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(E.equals(p)===!1)return E.copy(p),!0}}return!1}function m(p){let S=p.uniforms,v=0,E=16;for(let y=0,M=S.length;y<M;y++){let C=Array.isArray(S[y])?S[y]:[S[y]];for(let A=0,L=C.length;A<L;A++){let D=C[A],F=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(S[y])||Array.isArray(D.value),B=v;for(let k=0,X=F.length;k<X;k++){let W=F[k],$=_(W,P),j=v%E,nt=j%$.boundary,Et=j+nt;v+=nt,Et!==0&&E-Et<$.storage&&(v+=E-Et),k===0&&(B=v),v+=$.storage}let O=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new O((v-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let b=v%E;return b>0&&(v+=E-b),p.__size=v,p.__cache={},this}function _(p,S){let v={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(v.boundary=4,v.storage=4):p.isVector2?(v.boundary=8,v.storage=8):p.isVector3||p.isColor?(v.boundary=16,v.storage=12):p.isVector4?(v.boundary=16,v.storage=16):p.isMatrix3?(v.boundary=16,v.storage=48):p.isMatrix4?(v.boundary=16,v.storage=64):p.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(v.boundary=16,v.storage=p.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",p),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(p){let S=p.target;S.removeEventListener("dispose",g),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function x(){for(let p in n)s.deleteBuffer(n[p]);n={},r={}}return{bind:o,update:a,dispose:x}}var G_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yn=null;function V_(){return yn===null&&(yn=new La(G_,16,16,ms,on),yn.name="DFG_LUT",yn.minFilter=yi,yn.magFilter=yi,yn.wrapS=Vi,yn.wrapT=Vi,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}var Gl=class{constructor(t={}){let{canvas:e=rf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ai}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=f,g=new Set([al,ol,rl]),x=new Set([Ai,sn,pr,Ds,nl,sl]),p=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,b=null,y=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,D=null,F=null,P=null,B=null;this._outputColorSpace=Be;let O=0,k=0,X=null,W=-1,$=null,j=new Ie,nt=new Ie,Et=null,Z=new Dt(0),ot=0,_t=e.width,Pt=e.height,gt=1,kt=null,me=null,Lt=new Ie(0,0,_t,Pt),oe=new Ie(0,0,_t,Pt),Ht=!1,Ut=new hs,ce=new Na,ve=!1,Oe=!1,we=new be,Hi=new H,Xe=new Ie,Ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wi=!1;function gi(){return X===null?gt:1}let V=i;function si(w,z){return e.getContext(w,z)}let Me,Ee,yt,Ae,Nt,Gt,N,T,G,st,it,ct,dt,Q,tt,ft,U,et,J,pt,lt,ut,It;try{let w={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),V===null){let z="webgl2";if(V=si(z,w),V===null)throw si(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(w){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Vt("WebGLRenderer: "+w.message),w}function $t(){Me=new ty(V),Me.init(),lt=new F_(V,Me),Ee=new Vx(V,Me,t,lt),yt=new B_(V,Me),Ee.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),F=V.createFramebuffer(),P=V.createFramebuffer(),B=V.createFramebuffer(),Ae=new ny(V),Nt=new v_,Gt=new D_(V,Me,yt,Nt,Ee,lt,Ae),N=new Qx(A),T=new r0(V),ut=new Hx(V,T),G=new ey(V,T,Ae,ut),st=new ry(V,G,T,ut,Ae),et=new sy(V,Ee,Gt),tt=new Wx(Nt),it=new __(A,N,Me,Ee,ut,tt),ct=new k_(A,Nt),dt=new S_,Q=new R_(Me),U=new kx(A,N,yt,st,m,l),ft=new N_(A,st,Ee),It=new H_(V,Ae,Ee,yt),J=new Gx(V,Me,Ae),pt=new iy(V,Me,Ae),Ae.programs=it.programs,A.capabilities=Ee,A.extensions=Me,A.properties=Nt,A.renderLists=dt,A.shadowMap=ft,A.state=yt,A.info=Ae}_!==Ai&&(C=new ay(_,e.width,e.height,a,n,r));let at=new id(A,V);this.xr=at,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=Me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(w){w!==void 0&&(gt=w,this.setSize(_t,Pt,!1))},this.getSize=function(w){return w.set(_t,Pt)},this.setSize=function(w,z,K=!0){if(at.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=w,Pt=z,e.width=Math.floor(w*gt),e.height=Math.floor(z*gt),K===!0&&(e.style.width=w+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(_t*gt,Pt*gt).floor()},this.setDrawingBufferSize=function(w,z,K){_t=w,Pt=z,gt=K,e.width=Math.floor(w*K),e.height=Math.floor(z*K),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(_===Ai){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(Lt)},this.setViewport=function(w,z,K,q){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,z,K,q),yt.viewport(j.copy(Lt).multiplyScalar(gi()).round())},this.getScissor=function(w){return w.copy(oe)},this.setScissor=function(w,z,K,q){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,z,K,q),yt.scissor(nt.copy(oe).multiplyScalar(gi()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(w){yt.setScissorTest(Ht=w)},this.setOpaqueSort=function(w){kt=w},this.setTransparentSort=function(w){me=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,K=!0){let q=0;if(w){let Y=!1;if(X!==null){let xt=X.texture.format;Y=g.has(xt)}if(Y){let xt=X.texture.type,wt=x.has(xt),mt=U.getClearColor(),St=U.getClearAlpha(),Ct=mt.r,Yt=mt.g,jt=mt.b;wt?(p[0]=Ct,p[1]=Yt,p[2]=jt,p[3]=St,V.clearBufferuiv(V.COLOR,0,p)):(S[0]=Ct,S[1]=Yt,S[2]=jt,S[3]=St,V.clearBufferiv(V.COLOR,0,S))}else q|=V.COLOR_BUFFER_BIT}z&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),U.dispose(),dt.dispose(),Q.dispose(),Gt.dispose(),Nt.dispose(),N.dispose(),st.dispose(),G.dispose(),ut.dispose(),It.dispose(),it.dispose(),at.dispose(),at.removeEventListener("sessionstart",Vd),at.removeEventListener("sessionend",Wd),Ss.stop()};function Bt(w){w.preventDefault(),zh("WebGLRenderer: Context Lost."),L=!0}function Zt(){zh("WebGLRenderer: Context Restored."),L=!1;let w=Ae.autoReset,z=ft.enabled,K=ft.autoUpdate,q=ft.needsUpdate,Y=ft.type;$t(),Ae.autoReset=w,ft.enabled=z,ft.autoUpdate=K,ft.needsUpdate=q,ft.type=Y}function vt(w){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ge(w){let z=w.target;z.removeEventListener("dispose",ge),Ke(z)}function Ke(w){es(w),Nt.remove(w)}function es(w){let z=Nt.get(w).programs;z!==void 0&&(z.forEach(function(K){it.releaseProgram(K)}),w.isShaderMaterial&&it.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,K,q,Y,xt){z===null&&(z=Ti);let wt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,mt=om(w,z,K,q,Y);yt.setMaterial(q,wt);let St=K.index,Ct=1;if(q.wireframe===!0){if(St=G.getWireframeAttribute(K),St===void 0)return;Ct=2}let Yt=K.drawRange,jt=K.attributes.position,At=Yt.start*Ct,Qt=(Yt.start+Yt.count)*Ct;xt!==null&&(At=Math.max(At,xt.start*Ct),Qt=Math.min(Qt,(xt.start+xt.count)*Ct)),St!==null?(At=Math.max(At,0),Qt=Math.min(Qt,St.count)):jt!=null&&(At=Math.max(At,0),Qt=Math.min(Qt,jt.count));let ke=Qt-At;if(ke<0||ke===1/0)return;ut.setup(Y,q,mt,K,St);let Te,Se=J;if(St!==null&&(Te=T.get(St),Se=pt,Se.setIndex(Te)),Y.isMesh)q.wireframe===!0?(yt.setLineWidth(q.wireframeLinewidth*gi()),Se.setMode(V.LINES)):Se.setMode(V.TRIANGLES);else if(Y.isLine){let ri=q.linewidth;ri===void 0&&(ri=1),yt.setLineWidth(ri*gi()),Y.isLineSegments?Se.setMode(V.LINES):Y.isLineLoop?Se.setMode(V.LINE_LOOP):Se.setMode(V.LINE_STRIP)}else Y.isPoints?Se.setMode(V.POINTS):Y.isSprite&&Se.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Se.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ri=Y._multiDrawStarts,Rt=Y._multiDrawCounts,xi=Y._multiDrawCount,he=St?T.get(St).bytesPerElement:1,bs=Nt.get(q).currentProgram.getUniforms();for(let oi=0;oi<xi;oi++)bs.setValue(V,"_gl_DrawID",oi),Se.render(ri[oi]/he,Rt[oi])}else if(Y.isInstancedMesh)Se.renderInstances(At,ke,Y.count);else if(K.isInstancedBufferGeometry){let ri=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Rt=Math.min(K.instanceCount,ri);Se.renderInstances(At,ke,Rt)}else Se.render(At,ke)};function Gd(w,z,K,q){D!==null&&w.isNodeMaterial&&D.setObject(q,w),ve===!0&&tt.setState(w,K,!1),w.transparent===!0&&w.side===Le&&w.forceSinglePass===!1?(w.side=ii,w.needsUpdate=!0,Fr(w,z,q),w.side=ps,w.needsUpdate=!0,Fr(w,z,q),w.side=Le):Fr(w,z,q)}this.compile=function(w,z,K=null){K===null&&(K=w),D!==null&&D.renderStart(w,z,K),b=Q.get(K),b.init(z),M.push(b),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),w!==K&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Oe=this.localClippingEnabled,ve=tt.init(this.clippingPlanes,Oe),ve===!0&&tt.setGlobalState(this.clippingPlanes,z),D!==null&&ft.render(b.state.shadowsArray,K,z);let q=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xt=Y.material;if(xt)if(Array.isArray(xt))for(let wt=0;wt<xt.length;wt++){let mt=xt[wt];Gd(mt,K,z,Y),q.add(mt)}else Gd(xt,K,z,Y),q.add(xt)}),b=M.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(w,z,K=null){let q=this.compile(w,z,K);return new Promise(Y=>{function xt(){if(q.forEach(function(wt){let St=Nt.get(wt).currentProgram;(St===void 0||St.isReady())&&q.delete(wt)}),q.size===0){Y(w);return}setTimeout(xt,10)}Me.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Oc=null;function sm(w){Oc&&Oc(w)}function Vd(){Ss.stop()}function Wd(){Ss.start()}let Ss=new Ff;Ss.setAnimationLoop(sm),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(w){Oc=w,at.setAnimationLoop(w),w===null?Ss.stop():Ss.start()},at.addEventListener("sessionstart",Vd),at.addEventListener("sessionend",Wd),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(w,z);let K=at.enabled===!0&&at.isPresenting===!0,q=C!==null&&(X===null||K)&&C.begin(A,X);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(z),z=at.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,z,X),b=Q.get(w,M.length),b.init(z),b.state.textureUnits=Gt.getTextureUnits(),M.push(b),we.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ce.setFromArrayCamera(z):Ut.setFromProjectionMatrix(we,Wi,z.reversedDepth),Oe=this.localClippingEnabled,ve=tt.init(this.clippingPlanes,Oe),E=dt.get(w,y.length),E.init(),y.push(E),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let wt=A.xr.getDepthSensingMesh();wt!==null&&Uc(wt,z,-1/0,A.sortObjects)}Uc(w,z,0,A.sortObjects),E.finish(),D!==null&&D.updateLights(b.state.lightsArray),A.sortObjects===!0&&E.sort(kt,me),wi=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,wi&&U.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ve===!0&&tt.beginShadows();let Y=b.state.shadowsArray;if(ft.render(Y,w,z),ve===!0&&tt.endShadows(),(q&&C.hasRenderPass())===!1){let wt=E.opaque,mt=E.transmissive;if(b.setupLights(),z.isArrayCamera){let St=z.cameras;if(mt.length>0)for(let Ct=0,Yt=St.length;Ct<Yt;Ct++){let jt=St[Ct];qd(wt,mt,w,jt)}wi&&U.render(w);for(let Ct=0,Yt=St.length;Ct<Yt;Ct++){let jt=St[Ct];Xd(E,w,jt,jt.viewport)}}else mt.length>0&&qd(wt,mt,w,z),wi&&U.render(w),Xd(E,w,z)}X!==null&&k===0&&(Gt.updateMultisampleRenderTarget(X),Gt.updateRenderTargetMipmap(X)),q&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,z),ut.resetDefaultState(),W=-1,$=null,M.pop(),M.length>0?(b=M[M.length-1],Gt.setTextureUnits(b.state.textureUnits),ve===!0&&tt.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,D!==null&&D.renderEnd()};function Uc(w,z,K,q){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let wt=z.isArrayCamera?ce:Ut;if(!w.frustumCulled||w.intersectsFrustum(wt)){q&&Xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(we);let mt=st.update(w),St=w.material;St.visible&&E.push(w,mt,St,K,Xe.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let wt=z.isArrayCamera?ce:Ut;if(!w.frustumCulled||w.intersectsFrustum(wt)){let mt=st.update(w),St=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xe.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Xe.copy(mt.boundingSphere.center)),Xe.applyMatrix4(w.matrixWorld).applyMatrix4(we)),Array.isArray(St)){let Ct=mt.groups;for(let Yt=0,jt=Ct.length;Yt<jt;Yt++){let At=Ct[Yt],Qt=St[At.materialIndex];Qt&&Qt.visible&&E.push(w,mt,Qt,K,Xe.z,At,z)}}else St.visible&&E.push(w,mt,St,K,Xe.z,null,z)}}}let xt=w.children;for(let wt=0,mt=xt.length;wt<mt;wt++)Uc(xt[wt],z,K,q)}function Xd(w,z,K,q){let{opaque:Y,transmissive:xt,transparent:wt}=w;b.setupLightsView(K),ve===!0&&tt.setGlobalState(A.clippingPlanes,K),q&&yt.viewport(j.copy(q)),Y.length>0&&Yo(Y,z,K),xt.length>0&&Yo(xt,z,K),wt.length>0&&Yo(wt,z,K),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function qd(w,z,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let At=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new Ni(1,1,{generateMipmaps:!0,type:At?on:Ai,minFilter:kn,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let xt=b.state.transmissionRenderTarget[q.id],wt=q.viewport||j;xt.setSize(wt.z*A.transmissionResolutionScale,wt.w*A.transmissionResolutionScale);let mt=A.getRenderTarget(),St=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(xt),A.getClearColor(Z),ot=A.getClearAlpha(),ot<1&&A.setClearColor(16777215,.5),A.clear(),wi&&U.render(K);let Yt=A.toneMapping;A.toneMapping=xn;let jt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),ve===!0&&tt.setGlobalState(A.clippingPlanes,q),Yo(w,K,q),Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Qt=0,ke=z.length;Qt<ke;Qt++){let Te=z[Qt],{object:Se,geometry:ri,material:Rt,group:xi}=Te;if(Rt.side===Le&&Se.layers.test(q.layers)){let he=Rt.side;Rt.side=ii,Rt.needsUpdate=!0,Yd(Se,K,q,ri,Rt,xi),Rt.side=he,Rt.needsUpdate=!0,At=!0}}At===!0&&(Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt))}A.setRenderTarget(mt,St,Ct),A.setClearColor(Z,ot),jt!==void 0&&(q.viewport=jt),A.toneMapping=Yt}function Yo(w,z,K){let q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,xt=w.length;Y<xt;Y++){let wt=w[Y],{object:mt,geometry:St,group:Ct}=wt,Yt=wt.material;Yt.allowOverride===!0&&q!==null&&(Yt=q),mt.layers.test(K.layers)&&Yd(mt,z,K,St,Yt,Ct)}}function Yd(w,z,K,q,Y,xt){D!==null&&Y.isNodeMaterial&&D.setObject(w,Y),w.onBeforeRender(A,z,K,q,Y,xt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(A,z,K,q,w,xt),Y.transparent===!0&&Y.side===Le&&Y.forceSinglePass===!1?(Y.side=ii,Y.needsUpdate=!0,A.renderBufferDirect(K,z,q,Y,w,xt),Y.side=ps,Y.needsUpdate=!0,A.renderBufferDirect(K,z,q,Y,w,xt),Y.side=Le):A.renderBufferDirect(K,z,q,Y,w,xt),w.onAfterRender(A,z,K,q,Y,xt)}function Zd(w){let z=0;for(let K of w)K.texture!==null&&z++;return z}function Fr(w,z,K){z.isScene!==!0&&(z=Ti);let q=Nt.get(w),Y=b.state.lights,xt=b.state.shadowsArray,wt=Y.state.version,mt=it.getParameters(w,Y.state,xt,z,K,b.state.lightProbeGridArray),St=it.getProgramCacheKey(mt),Ct=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=N.get(w.envMap||q.environment,Yt),q.envMapRotation=q.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Ct===void 0&&(w.addEventListener("dispose",ge),Ct=new Map,q.programs=Ct,q.programVariants=new Map);let jt=Ct.get(St);if(jt!==void 0){if(q.currentProgram===jt&&q.lightsStateVersion===wt)return $d(w,mt),jt}else mt.uniforms=it.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,K,mt),w.onBeforeCompile(mt,A),jt=it.acquireProgram(mt,St),Ct.set(St,jt),q.uniforms=mt.uniforms;let At=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=tt.uniform),$d(w,mt),q.needsLights=lm(w),q.lightsStateVersion=wt,q.needsLights&&(At.ambientLightColor.value=Y.state.ambient,At.lightProbe.value=Y.state.probe,At.sunLights.value=Y.state.sun,At.sunLightShadows.value=Y.state.sunShadow,At.directionalLights.value=Y.state.directional,At.directionalLightShadows.value=Y.state.directionalShadow,At.spotLights.value=Y.state.spot,At.spotLightShadows.value=Y.state.spotShadow,At.rectAreaLights.value=Y.state.rectArea,At.ltc_1.value=Y.state.rectAreaLTC1,At.ltc_2.value=Y.state.rectAreaLTC2,At.pointLights.value=Y.state.point,At.pointLightShadows.value=Y.state.pointShadow,At.hemisphereLights.value=Y.state.hemi,At.sunShadowMatrix.value=Y.state.sunShadowMatrix,At.sunShadowCascade.value=Y.state.sunShadowCascade,At.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,At.spotLightMatrix.value=Y.state.spotLightMatrix,At.spotLightMap.value=Y.state.spotLightMap,At.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Zd(b.state.lightProbeGridArray),q.currentProgram=jt,q.uniformsList=null,jt}function rm(w,z,K,q,Y){let xt=Nt.get(w),wt=xt.currentProgram.id+","+q+","+Y,mt=xt.programVariants.get(wt);return mt===void 0?(mt=Fr(w,z,K),xt.programVariants.set(wt,mt)):(xt.currentProgram=mt,xt.uniformsList=null,xt.outputColorSpace=q,xt.toneMapping=Y),mt}function Kd(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=gr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function $d(w,z){let K=Nt.get(w);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function om(w,z,K,q,Y){z.isScene!==!0&&(z=Ti),Gt.resetTextureUnits();let xt=z.fog,wt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,mt=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:te.workingColorSpace,St=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ct=N.get(q.envMap||wt,St),Yt=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,jt=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),At=!!K.morphAttributes.position,Qt=!!K.morphAttributes.normal,ke=!!K.morphAttributes.color,Te=xn;q.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Te=A.toneMapping);let Se=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ri=Se!==void 0?Se.length:0,Rt=Nt.get(q),xi=b.state.lights;if(ve===!0&&(Oe===!0||w!==$)){let Ne=w===$&&q.id===W;tt.setState(q,w,Ne)}let he=!1,bs=!1;q.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==xi.state.version||Y.isBatchedMesh&&Rt.batching===!1||!Y.isBatchedMesh&&Rt.batching===!0||Y.isBatchedMesh&&Rt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Rt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Rt.instancing===!1||!Y.isInstancedMesh&&Rt.instancing===!0||Y.isSkinnedMesh&&Rt.skinning===!1||!Y.isSkinnedMesh&&Rt.skinning===!0||Y.isInstancedMesh&&Rt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Rt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Rt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Rt.instancingMorph===!1&&Y.morphTexture!==null||Rt.envMap!==Ct||q.fog===!0&&Rt.fog!==xt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==tt.numPlanes||Rt.numIntersection!==tt.numIntersection)||Rt.vertexAlphas!==Yt||Rt.vertexTangents!==jt||Rt.morphTargets!==At||Rt.morphNormals!==Qt||Rt.morphColors!==ke||Rt.morphTargetsCount!==ri||Rt.numLightProbeGrids!==Zd(b.state.lightProbeGridArray)?he=!0:(Rt.outputColorSpace!==mt||Rt.toneMapping!==Te)&&(bs=!0):(he=!0,Rt.__version=q.version);let oi=Rt.currentProgram;(he===!0||bs===!0)&&(oi=bs===!0?rm(q,z,Y,mt,Te):Fr(q,z,Y),D&&q.isNodeMaterial&&D.onUpdateProgram(q,oi,Rt));let Zo=!1,is=!1,Es=!1,ae=oi.getUniforms(),ti=Rt.uniforms;if(yt.useProgram(oi.program)&&(Zo=!0,is=!0,Es=!0),q.id!==W&&(W=q.id,is=!0),Zo||$!==w){yt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ae.setValue(V,"projectionMatrix",w.projectionMatrix),ae.setValue(V,"viewMatrix",w.matrixWorldInverse);let $e=ae.map.cameraPosition;$e!==void 0&&$e.setValue(V,Hi.setFromMatrixPosition(w.matrixWorld)),Ee.logarithmicDepthBuffer&&ae.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ae.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),$!==w&&($=w,is=!0,Es=!0)}if(Rt.needsLights&&(xi.state.sunShadowMap.length>0&&ae.setValue(V,"sunShadowMap",xi.state.sunShadowMap,Gt),xi.state.directionalShadowMap.length>0&&ae.setValue(V,"directionalShadowMap",xi.state.directionalShadowMap,Gt),xi.state.spotShadowMap.length>0&&ae.setValue(V,"spotShadowMap",xi.state.spotShadowMap,Gt),xi.state.pointShadowMap.length>0&&ae.setValue(V,"pointShadowMap",xi.state.pointShadowMap,Gt)),Y.isSkinnedMesh){ae.setOptional(V,Y,"bindMatrix"),ae.setOptional(V,Y,"bindMatrixInverse");let Ne=Y.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ae.setValue(V,"boneTexture",Ne.boneTexture,Gt))}Y.isBatchedMesh&&(ae.setOptional(V,Y,"batchingTexture"),ae.setValue(V,"batchingTexture",Y._matricesTexture,Gt),ae.setOptional(V,Y,"batchingIdTexture"),ae.setValue(V,"batchingIdTexture",Y._indirectTexture,Gt),ae.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ae.setValue(V,"batchingColorTexture",Y._colorsTexture,Gt));let Ji=K.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&et.update(Y,K,oi),(is||Rt.receiveShadow!==Y.receiveShadow)&&(Rt.receiveShadow=Y.receiveShadow,ae.setValue(V,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(ti.envMapIntensity.value=z.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=V_()),is){if(ae.setValue(V,"toneMappingExposure",A.toneMappingExposure),Rt.needsLights&&am(ti,Es),xt&&q.fog===!0&&ct.refreshFogUniforms(ti,xt),ct.refreshMaterialUniforms(ti,q,gt,Pt,b.state.transmissionRenderTarget[w.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ne=v,$e=0;for(let Cn of b.state.lightProbeGridArray)Cn.texture!==null&&(Ne.textures[$e]=Cn.texture,Ne.min[$e]=Cn.boundingBox.min,Ne.max[$e]=Cn.boundingBox.max,Ne.resolution[$e]=Cn.resolution,$e++);for(let Cn in Ne)Ne[Cn].length=$e;ti.probesSH.value=Ne.textures,ti.probesMin.value=Ne.min,ti.probesMax.value=Ne.max,ti.probesResolution.value=Ne.resolution}gr.upload(V,Kd(Rt),ti,Gt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(gr.upload(V,Kd(Rt),ti,Gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ae.setValue(V,"center",Y.center),ae.setValue(V,"modelViewMatrix",Y.modelViewMatrix),ae.setValue(V,"normalMatrix",Y.normalMatrix),ae.setValue(V,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Ne=q.uniformsGroups;for(let $e=0,Cn=Ne.length;$e<Cn;$e++){let jd=Ne[$e];It.update(jd,oi),It.bind(jd,oi)}}return oi}function am(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function lm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(w,z,K){let q=Nt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Nt.get(w.texture).__webglTexture=z,Nt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let K=Nt.get(w);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,K=0){X=w,O=z,k=K;let q=null,Y=!1,xt=!1;if(w){let mt=Nt.get(w);if(mt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(V.FRAMEBUFFER,mt.__webglFramebuffer),j.copy(w.viewport),nt.copy(w.scissor),Et=w.scissorTest,yt.viewport(j),yt.scissor(nt),yt.setScissorTest(Et),W=-1;return}else if(mt.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Gt.rebindTextures(w,Nt.get(w.texture).__webglTexture,Nt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Yt=w.depthTexture;if(mt.__boundDepthTexture!==Yt){if(Yt!==null&&Nt.has(Yt)&&(w.width!==Yt.image.width||w.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}let St=w.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(xt=!0);let Ct=Nt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ct[z])?q=Ct[z][K]:q=Ct[z],Y=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?q=Nt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ct)?q=Ct[K]:q=Ct,j.copy(w.viewport),nt.copy(w.scissor),Et=w.scissorTest}else j.copy(Lt).multiplyScalar(gt).floor(),nt.copy(oe).multiplyScalar(gt).floor(),Et=Ht;if(K!==0&&(q=F),yt.bindFramebuffer(V.FRAMEBUFFER,q)&&yt.drawBuffers(w,q),yt.viewport(j),yt.scissor(nt),yt.setScissorTest(Et),Y){let mt=Nt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,mt.__webglTexture,K)}else if(xt){let mt=z;for(let St=0;St<w.textures.length;St++){let Ct=Nt.get(w.textures[St]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+St,Ct.__webglTexture,K,mt)}}else if(w!==null&&K!==0){let mt=Nt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,mt.__webglTexture,K)}W=-1};function Jd(w){let z=Nt.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=Ee.textureFormatReadable(w.format),z.__typeReadable=Ee.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,K,q,Y,xt,wt,mt=0){if(!(w&&w.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt],Array.isArray(St)&&(St=St[0])),St){yt.bindFramebuffer(V.FRAMEBUFFER,St);try{let Ct=w.textures[mt],Yt=Ct.format,jt=Ct.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+mt);let At=Jd(Ct);if(At.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-q&&K>=0&&K<=w.height-Y&&V.readPixels(z,K,q,Y,lt.convert(Yt),lt.convert(jt),xt)}finally{let Ct=X!==null?Nt.get(X).__webglFramebuffer:null;yt.bindFramebuffer(V.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,z,K,q,Y,xt,wt,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt],Array.isArray(St)&&(St=St[0])),St)if(z>=0&&z<=w.width-q&&K>=0&&K<=w.height-Y){yt.bindFramebuffer(V.FRAMEBUFFER,St);let Ct=w.textures[mt],Yt=Ct.format,jt=Ct.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+mt);let At=Jd(Ct);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Qt),V.bufferData(V.PIXEL_PACK_BUFFER,xt.byteLength,V.STREAM_READ),V.readPixels(z,K,q,Y,lt.convert(Yt),lt.convert(jt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let ke=X!==null?Nt.get(X).__webglFramebuffer:null;yt.bindFramebuffer(V.FRAMEBUFFER,ke);let Te=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await af(V,Te,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Qt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,xt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Qt),V.deleteSync(Te),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,K=0){let q=Math.pow(2,-K),Y=Math.floor(w.image.width*q),xt=Math.floor(w.image.height*q),wt=z!==null?z.x:0,mt=z!==null?z.y:0;Gt.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,wt,mt,Y,xt),yt.unbindTexture()},this.copyTextureToTexture=function(w,z,K=null,q=null,Y=0,xt=0){let wt,mt,St,Ct,Yt,jt,At,Qt,ke,Te=w.isCompressedTexture?w.mipmaps[xt]:w.image;if(K!==null)wt=K.max.x-K.min.x,mt=K.max.y-K.min.y,St=K.isBox3?K.max.z-K.min.z:1,Ct=K.min.x,Yt=K.min.y,jt=K.isBox3?K.min.z:0;else{let ae=Math.pow(2,-Y);wt=Math.floor(Te.width*ae),mt=Math.floor(Te.height*ae),w.isDataArrayTexture?St=Te.depth:w.isData3DTexture?St=Math.floor(Te.depth*ae):St=1,Ct=0,Yt=0,jt=0}q!==null?(At=q.x,Qt=q.y,ke=q.z):(At=0,Qt=0,ke=0);let Se=lt.convert(z.format),ri=lt.convert(z.type),Rt;z.isData3DTexture?(Gt.setTexture3D(z,0),Rt=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Gt.setTexture2DArray(z,0),Rt=V.TEXTURE_2D_ARRAY):(Gt.setTexture2D(z,0),Rt=V.TEXTURE_2D),yt.activeTexture(V.TEXTURE0),yt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),yt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),yt.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let xi=yt.getParameter(V.UNPACK_ROW_LENGTH),he=yt.getParameter(V.UNPACK_IMAGE_HEIGHT),bs=yt.getParameter(V.UNPACK_SKIP_PIXELS),oi=yt.getParameter(V.UNPACK_SKIP_ROWS),Zo=yt.getParameter(V.UNPACK_SKIP_IMAGES);yt.pixelStorei(V.UNPACK_ROW_LENGTH,Te.width),yt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Te.height),yt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ct),yt.pixelStorei(V.UNPACK_SKIP_ROWS,Yt),yt.pixelStorei(V.UNPACK_SKIP_IMAGES,jt);let is=w.isDataArrayTexture||w.isData3DTexture,Es=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let ae=Nt.get(w),ti=Nt.get(z),Ji=Nt.get(ae.__renderTarget),Ne=Nt.get(ti.__renderTarget);yt.bindFramebuffer(V.READ_FRAMEBUFFER,Ji.__webglFramebuffer),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let $e=0;$e<St;$e++)is&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(w).__webglTexture,Y,jt+$e),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(z).__webglTexture,xt,ke+$e)),V.blitFramebuffer(Ct,Yt,Ct+wt,Yt+mt,At,Qt,At+wt,Qt+mt,V.DEPTH_BUFFER_BIT,V.NEAREST);yt.bindFramebuffer(V.READ_FRAMEBUFFER,null),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Nt.has(w)){let ae=Nt.get(w),ti=Nt.get(z);yt.bindFramebuffer(V.READ_FRAMEBUFFER,P),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,B);for(let Ji=0;Ji<St;Ji++)is?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ae.__webglTexture,Y,jt+Ji):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ae.__webglTexture,Y),Es?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ti.__webglTexture,xt,ke+Ji):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ti.__webglTexture,xt),Y!==0?V.blitFramebuffer(Ct,Yt,Ct+wt,Yt+mt,At,Qt,At+wt,Qt+mt,V.COLOR_BUFFER_BIT,V.NEAREST):Es?V.copyTexSubImage3D(Rt,xt,At,Qt,ke+Ji,Ct,Yt,wt,mt):V.copyTexSubImage2D(Rt,xt,At,Qt,Ct,Yt,wt,mt);yt.bindFramebuffer(V.READ_FRAMEBUFFER,null),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Es?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(Rt,xt,At,Qt,ke,wt,mt,St,Se,ri,Te.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Rt,xt,At,Qt,ke,wt,mt,St,Se,Te.data):V.texSubImage3D(Rt,xt,At,Qt,ke,wt,mt,St,Se,ri,Te):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,xt,At,Qt,wt,mt,Se,ri,Te.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,xt,At,Qt,Te.width,Te.height,Se,Te.data):V.texSubImage2D(V.TEXTURE_2D,xt,At,Qt,wt,mt,Se,ri,Te);yt.pixelStorei(V.UNPACK_ROW_LENGTH,xi),yt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,he),yt.pixelStorei(V.UNPACK_SKIP_PIXELS,bs),yt.pixelStorei(V.UNPACK_SKIP_ROWS,oi),yt.pixelStorei(V.UNPACK_SKIP_IMAGES,Zo),xt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Rt),yt.unbindTexture()},this.initRenderTarget=function(w){Nt.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){O=0,k=0,X=null,yt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Xl=class{constructor({fixedDt:t=1/60,onFixedUpdate:e,onRender:i}){this.fixedDt=t,this.onFixedUpdate=e,this.onRender=i,this.running=!1,this.rafId=null,this.lastTime=0,this.accumulator=0,this.timeScale=1,this.fps=60,this.frameCount=0,this.fpsTimer=0,this.ticksThisFrame=0}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now(),this.accumulator=0;let t=e=>{if(!this.running)return;this.rafId=requestAnimationFrame(t);let i=Math.min((e-this.lastTime)/1e3,.05);this.lastTime=e,this.frameCount+=1,this.fpsTimer+=i,this.fpsTimer>=.5&&(this.fps=Math.round(this.frameCount/this.fpsTimer),this.frameCount=0,this.fpsTimer=0);let n=i*this.timeScale;this.accumulator+=n;let r=0,o=4;for(;this.accumulator>=this.fixedDt&&r<o;)this.onFixedUpdate(this.fixedDt,i),this.accumulator-=this.fixedDt,r+=1;this.ticksThisFrame=r;let a=this.accumulator/this.fixedDt;this.onRender(i,a)};this.rafId=requestAnimationFrame(t)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}};var yr=["ANGLE_CURL","ARC_DRAW","HOOK_FLICK","IMPACT_STRIKE"],Xi={active:"#e0f2fe",MARSEILLE_TURN:"#facc15",PHANTOM_DRIBBLE:"#e879f9",SHOOT_STRAIGHT:"#22d3ee",SHOOT_CURL:"#fb923c",CUT:"#34d399",TAP_TOUCH:"#34d399",NONE:"#cbd5e1"},W_={PURE:"#fde047",CLEAN:"#22d3ee",MISHIT:"#f97316",WHIFF:"#fb7185"},Ao={cx:195,cy:650,r:64},sd=140,Zf=560,rd=780,X_=16,q_=20,Y_=24,Z_=190;function re(s,t,e){return Math.max(t,Math.min(e,s))}function Kf(s){return{cx:Number.isFinite(s?.cx)?s.cx:Ao.cx,cy:Number.isFinite(s?.cy)?s.cy:Ao.cy,r:Math.max(24,Number.isFinite(s?.r)?s.r:Ao.r)}}function K_(s,t){let{cx:e,cy:i}=t,n=1/0,r=s[0].x,o=s[0].y,a=0,l=0,c=0;for(let h=0;h<s.length-1;h++){let u=s[h],d=s[h+1],f=d.x-u.x,m=d.y-u.y,_=f*f+m*m,g=_>0?re(((e-u.x)*f+(i-u.y)*m)/_,0,1):0,x=u.x+f*g,p=u.y+m*g,S=Math.hypot(x-e,p-i);S<n&&(n=S,r=x,o=p,a=h,l=g,c=g<=.5?h:h+1)}return{dMin:n,hitX:r,hitY:o,hitSegIdx:a,hitS:l,impactIdx:c}}function $_(s,t,e,i,n=14){let{cx:r,cy:o,r:a}=t,l=[0];for(let f=1;f<s.length;f++)l.push(l[f-1]+Math.hypot(s[f].x-s[f-1].x,s[f].y-s[f-1].y));let c=l[l.length-1],h=[];if(c<=1e-6)for(let f=0;f<n;f++)h.push({x:(s[0].x-r)/a,y:(s[0].y-o)/a});else{let f=0;for(let m=0;m<n;m++){let _=c*m/(n-1);for(;f<s.length-2&&l[f+1]<_;)f++;let g=l[f],x=l[f+1]-g,p=x>0?re((_-g)/x,0,1):0,S=s[f].x+(s[f+1].x-s[f].x)*p,v=s[f].y+(s[f+1].y-s[f].y)*p;h.push({x:(S-r)/a,y:(v-o)/a})}}let u=0,d=1/0;for(let f=0;f<h.length;f++){let m=Math.hypot(h[f].x-e,h[f].y+i);m<d&&(d=m,u=f)}return{swingPoints:h,impactSampleIdx:u}}function nd(s){return s?s.type==="MARSEILLE_TURN"?Xi.MARSEILLE_TURN:s.type==="PHANTOM_DRIBBLE"?Xi.PHANTOM_DRIBBLE:s.type==="TAP_TOUCH"?s.direction===0?"#38bdf8":Xi.TAP_TOUCH:s.type==="CUT"?Xi.CUT:s.type==="SHOOT"?s.shotStyle==="IMPACT_STRIKE"&&s.contactGrade?W_[s.contactGrade]||Xi.SHOOT_STRAIGHT:s.curve===0?Xi.SHOOT_STRAIGHT:Xi.SHOOT_CURL:Xi.NONE:Xi.NONE}function J_(s){let t=[],e=s[0].x,i=s[0].x,n=0;for(let r=1;r<s.length;r++){let o=s[r].x;if(n===0){let a=o-e;Math.abs(a)>=6&&(n=a>0?1:-1,i=o)}else n>0?o>=i?i=o:i-o>=6&&(t.push(i-e),e=i,i=o,n=-1):o<=i?i=o:o-i>=6&&(t.push(i-e),e=i,i=o,n=1)}return n!==0&&t.push(i-e),t}function od(s,t,e,i){let n=e*e+i*i,r=0;if(n>0)for(let o=1;o<s.length-1;o++){let a=s[o],l=re(((a.x-t.x)*e+(a.y-t.y)*i)/n,0,1),c=t.x+e*l,h=a.x-c;Math.abs(h)>Math.abs(r)&&(r=h)}return r}function j_(s,t=null,e=0){let i=Kf(t),{cx:n,cy:r,r:o}=i,l=(Array.isArray(s)&&s.length>0?s:[{x:n,y:r,t:0}]).map((G,st)=>({x:Number.isFinite(G?.x)?G.x:n,y:Number.isFinite(G?.y)?G.y:r,t:Number.isFinite(G?.t)?G.t:st*16}));l.length===1&&l.push({x:l[0].x,y:l[0].y,t:l[0].t+16});let{hitX:c,hitY:h,hitSegIdx:u,impactIdx:d}=K_(l,i),f=(c-n)/o,m=(r-h)/o,_=Math.hypot(l[0].x-n,l[0].y-r),g=m;if(_<=.92*o&&Math.abs(l[0].x-n)<=.65*o){let G=(r-l[0].y)/o;if(G<=-.55||G>=.45){let st=l[l.length-1].x-l[0].x,it=l[l.length-1].y-l[0].y,dt=Math.abs(it)>Math.abs(st)*1.1?.65:.55;g=re(m*(1-dt)+G*dt,-1.2,1.2)}}let x=Math.hypot(f,g),p=Math.max(0,Number.isFinite(e)?e:0),S=0;for(let G=1;G<l.length;G++)if(Math.hypot(l[G].x-l[0].x,l[G].y-l[0].y)>14){S=G;break}let v=Math.max(0,d-2),E=Math.min(l.length-1,d+2);for(;Math.hypot(l[E].x-l[v].x,l[E].y-l[v].y)<18&&(v>0||E<l.length-1);)v>0&&v--,Math.hypot(l[E].x-l[v].x,l[E].y-l[v].y)<18&&E<l.length-1&&E++;let b=S>0&&(p>=80||l[S].t-l[0].t>90),y=v;if(b&&S<l.length-1)for(y=Math.max(v,S),E<=y&&(E=Math.min(l.length-1,y+1));E<l.length-1&&Math.hypot(l[E].x-l[y].x,l[E].y-l[y].y)<18;)E++;else for(;y<S&&y<E-1&&l[y+1].t-l[y].t>100;){let G=Math.max(1,l[y+1].t-l[y].t)/1e3;if(Math.hypot(l[y+1].x-l[y].x,l[y+1].y-l[y].y)/G<150)y++;else break}let M=Math.max(1,l[E].t-l[y].t);b&&y===0&&(M=Math.max(16,M-p));let C=M/1e3,A=(l[E].x-l[y].x)/C,L=(l[E].y-l[y].y)/C,D=Math.hypot(A,L),F=Math.atan2(A,Math.max(25,-L)),P=0,B=0;for(let G=S;G<=l.length-2;G++){let st=Math.max(0,l[G+1].t-l[G].t),it=Math.hypot(l[G+1].x-l[G].x,l[G+1].y-l[G].y);(st>0?it/(st/1e3):1/0)<150?(B+=st,B>P&&(P=B)):B=0}let O=l[l.length-1],k=0;if(u+1<l.length){k+=Math.hypot(l[u+1].x-c,l[u+1].y-h);for(let G=u+1;G<l.length-1;G++)k+=Math.hypot(l[G+1].x-l[G].x,l[G+1].y-l[G].y)}let X=Math.max(0,O.t-l[d].t),W=X>0?k/(X/1e3):0,$=Math.atan2(O.x-c,Math.max(15,h-O.y)),j=re(k/(1.35*o),0,1),nt=re(W/Math.max(220,D),0,1.15),Et=P<=60?0:re((P-60)/170,0,.65),Z=re((j*.58+re(nt,0,1)*.42)*(1-Et),0,1),{swingPoints:ot,impactSampleIdx:_t}=$_(l,i,f,g,14);if(x>1.38||D<180&&k<18)return{type:"SHOOT",shotStyle:"IMPACT_STRIKE",contactGrade:"WHIFF",speed:5.5,loft:1.3,curve:0,aimOffset:re(f*.45,-.8,.8),impact:{u:f,v:g,radial:x,quality:0,holdMs:Math.round(p),impactSpeedPxS:Math.round(D),midDwellMs:Math.round(P),followThrough:0,loftDeg:13,spinRpm:0,speedKmh:20,swingPoints:ot,impactSampleIdx:_t}};let Pt=x<=1.02?Math.sqrt(Math.max(.36,1-.45*x*x)):re(.68-(x-1.02)*1.15,.28,.68),gt=re((p-sd)/Zf,0,1),kt=re((D-280)/1150,.15,1),me=re((20.5+kt*8+gt*7.5)*Pt*(.66+.34*Z),8.5,36),Lt=l[0],oe=O.x-Lt.x,Ht=O.y-Lt.y,Ut=Math.atan2(oe,Math.max(30,-Ht)),ce=od(l,Lt,oe,Ht),ve=Math.abs(ce)<10?0:re(-ce/58,-1,1),Oe=re($-F,-1,1),we=Math.abs(Oe)<.12?0:re(Oe*.72,-.85,.85),Hi=(Lt.x-n)/o,Ti=Math.abs(ce)<12&&Math.abs(Oe)<.14&&Math.abs(Hi)<.3&&Math.abs(Ut)>.16?.15:1,wi=-f*.92*Ti,gi=ve*.75+we*.35+wi,V=Math.abs(gi)<.12?0:re(gi,-1.25,1.25),si=p>rd,Me=re(5.2-g*4.4+(si?3.2:0)-(P>145?1.4:0),1.4,10.8),Ee=Ut-ve*.12,yt=re(Ee/.56+(P>155?f>=0?.28:-.28:0),-1.15,1.15),Ae=Math.round(re(Pt*(.52+.48*Z)*(si?.72:1)*re(.45+.55*kt,.45,1)*100,5,100)),Nt="CLEAN";x>1.02||P>155||D<420||p>860||Ae<52?Nt="MISHIT":x<=.72&&D>=780&&Z>=.55&&P<=75&&p<=rd&&Ae>=78&&(Nt="PURE"),Nt==="MISHIT"&&(Ae=Math.min(Ae,58));let Gt=Math.round(me*3.6),N=Math.round(Math.atan2(Me,me)*180/Math.PI),T=Math.round(V*1650);return{type:"SHOOT",shotStyle:"IMPACT_STRIKE",contactGrade:Nt,speed:me,loft:Me,curve:V,aimOffset:yt,impact:{u:f,v:g,radial:x,quality:Ae,holdMs:Math.round(p),impactSpeedPxS:Math.round(D),midDwellMs:Math.round(P),followThrough:Z,loftDeg:N,spinRpm:T,speedKmh:Gt,overcharged:si,swingPoints:ot,impactSampleIdx:_t}}}function Yf(s,t=null,e=0,i={}){if(!Array.isArray(s)||s.length===0)return null;if(i?.allowTap===!0){let y=s[0],M=s[s.length-1],C=Math.hypot(M.x-y.x,M.y-y.y),A=0;for(let D=1;D<s.length;D++)A+=Math.hypot(s[D].x-s[D-1].x,s[D].y-s[D-1].y);let L=s.length>=2&&Number.isFinite(y.t)&&Number.isFinite(M.t)&&M.t>=y.t?M.t-y.t:Math.max(0,Number.isFinite(i?.holdMs)?i.holdMs:0);if(C<=q_&&A<=Y_&&L<=Z_){let D=Number.isFinite(i?.ballBounds?.cx)?i.ballBounds.cx:Number.isFinite(i?.viewportWidth)&&i.viewportWidth>0?i.viewportWidth*.5:Ao.cx,F=Number.isFinite(i?.ballBounds?.r)?i.ballBounds.r:Ao.r,P=re(F*.72,46,72);return{type:"TAP_TOUCH",direction:M.x<D-P?-1:M.x>D+P?1:0,x:M.x,y:M.y}}}if(s.length<2)return null;let n=yr.includes(i?.shotStyle)?i.shotStyle:"ANGLE_CURL",r=s[0],o=s[s.length-1],a=o.x-r.x,l=o.y-r.y,c=Math.hypot(a,l),h=r.x,u=r.x,d=r.y,f=r.y,m=0;for(let y=1;y<s.length;y++){let M=s[y],C=s[y-1];M.x<h&&(h=M.x),M.x>u&&(u=M.x),M.y<d&&(d=M.y),M.y>f&&(f=M.y),m+=Math.hypot(M.x-C.x,M.y-C.y)}let _=u-h,g=f-d,x=(h+u)*.5,p=(d+f)*.5;if(s.length>=8&&m>=120&&_>0&&g>0){let y=_/g,M=Math.max(_,g);if(y>=.38&&y<=2.6&&c<=.78*M){let C=0,A=null;for(let L=0;L<s.length;L++){let D=s[L].x-x,F=s[L].y-p;if(Math.hypot(D,F)<4)continue;let P=Math.atan2(F,D);if(A!==null){let B=P-A;for(;B>Math.PI;)B-=Math.PI*2;for(;B<-Math.PI;)B+=Math.PI*2;C+=B}A=P}if(Math.abs(C)>=3.8)return{type:"MARSEILLE_TURN",spinDir:C>=0?1:-1}}}let S=l<=-60,v=n==="IMPACT_STRIKE"?Kf(i?.ballBounds):null,E=!!(v&&l<=-68&&Math.abs(l)>=Math.abs(a)*.8&&o.y<=v.cy-.3*v.r);if(!S&&!E&&_>=60&&_>=g*1.45&&Math.abs(l)<=_*.65){let y=J_(s).filter(M=>Math.abs(M)>=26);for(let M=0;M<y.length-1;M++)if(y[M]*y[M+1]<0)return{type:"PHANTOM_DRIBBLE",firstDir:y[M]>=0?1:-1}}let b=Math.abs(a)>=38&&Math.abs(a)>Math.abs(l)*1.15&&!E;if(b){let y=a>0?1:-1;if(t&&typeof t.time=="number"&&e-t.time>=0&&e-t.time<=420&&y===-t.direction)return{type:"PHANTOM_DRIBBLE",firstDir:t.direction}}if(n==="IMPACT_STRIKE"){if(E)return j_(s,i?.ballBounds??null,i?.holdMs??0)}else if(n==="ARC_DRAW"){if(l<=-55&&Math.abs(l)>=Math.abs(a)*.45){let M=re(a/Math.max(100,Math.abs(l)),-1.15,1.15)*.92,C=Math.abs(M)<.08?0:re(M,-1,1),A=od(s,r,a,l);return{type:"SHOOT",curve:Math.abs(A)<12?0:re(-A/48,-1,1),aimOffset:C,shotStyle:n}}}else if(n==="HOOK_FLICK"){let y=Math.max(1,Math.min(s.length-2,Math.floor(s.length*.55))),M=s[y],C=M.y-r.y,A=M.x-r.x;if(l<=-50&&(Math.abs(l)>=Math.abs(a)*.42||C<=-35&&Math.abs(C)>=Math.abs(A)*.6)){let D=Math.atan2(M.x-r.x,Math.max(20,r.y-M.y)),P=Math.atan2(o.x-M.x,Math.max(12,M.y-o.y))-D,B=Math.abs(P)<.16?0:re(P/.65,-1,1),O=Math.abs(D)<.1?0:re(D/.65,-1,1);return{type:"SHOOT",curve:B,aimOffset:O,shotStyle:n}}}else if(l<=-55&&Math.abs(l)>=Math.abs(a)*.5){let y=re(a/Math.max(100,Math.abs(l)),-1.15,1.15),M=od(s,r,a,l),C=y*.85+re(M/70,-1,1)*.45;return{type:"SHOOT",curve:Math.abs(C)<.16?0:re(C,-1,1),aimOffset:0,shotStyle:n}}if(b){let M=Number.isFinite(r.t)&&Number.isFinite(o.t)&&o.t>r.t?Math.max(40,o.t-r.t):160,C=re((Math.abs(a)-38)/150,.35,1.35),A=Math.abs(a)/(M/1e3),L=re((A-320)/1400,-.1,.25),D=re(C*.88+L+.08,.35,1.35),F=D>=.92;return{type:"CUT",direction:a>0?1:-1,touchStrength:D,isHeavyTouch:F}}return null}var ql=class{constructor(t,e,i={}){this.canvasEl=t||null,this.onGesture=typeof e=="function"?e:()=>{},this.options={enableKeyboard:i.enableKeyboard!==!1,fadeDurationMs:i.fadeDurationMs??.28*1e3},this.enabled=!0,this.allowTap=i.allowTap!==!1,this.shotStyle=yr.includes(i.shotStyle)?i.shotStyle:"ANGLE_CURL",this.points=[],this.trails=[],this.ripples=[],this._lastCut=null,this._lastTap=null,this._activePointerId=null,this._ballBounds=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1,this._width=0,this._height=0,this._dpr=1,this._ctx=this.canvasEl&&typeof this.canvasEl.getContext=="function"?this.canvasEl.getContext("2d"):null,this._onPointerDown=n=>this._handlePointerDown(n),this._onPointerMove=n=>this._handlePointerMove(n),this._onPointerUp=n=>this._handlePointerUp(n),this._onPointerCancel=n=>this._handlePointerCancel(n),this._onKeyDown=n=>this._handleKeyDown(n),this.canvasEl&&typeof this.canvasEl.addEventListener=="function"&&(this.canvasEl.addEventListener("pointerdown",this._onPointerDown),this.canvasEl.addEventListener("pointermove",this._onPointerMove),this.canvasEl.addEventListener("pointerup",this._onPointerUp),this.canvasEl.addEventListener("pointercancel",this._onPointerCancel),this.resize()),this.options.enableKeyboard&&typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("keydown",this._onKeyDown)}_nowMs(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now()}_getCanvasPoint(t){let e=this.canvasEl&&typeof this.canvasEl.getBoundingClientRect=="function"?this.canvasEl.getBoundingClientRect():{left:0,top:0};return{x:t.clientX-e.left,y:t.clientY-e.top,t:this._nowMs()}}_pushTrail(t,e){!t||t.length<2||this.trails.push({points:t.slice(),color:e,age:0,duration:Math.max(.05,this.options.fadeDurationMs/1e3)})}_pushRipple(t,e,i,n){this.ripples.push({x:t,y:e,direction:i,color:n,age:0,duration:.28})}_handlePointerDown(t){if(!this.enabled||this._activePointerId!==null)return;this._activePointerId=t.pointerId;try{this.canvasEl?.setPointerCapture?.(t.pointerId)}catch{}let e=this._getCanvasPoint(t);this._holdStartMs=e.t,this._frozenHoldMs=0,this._dragStartedMoving=!1,this.points=[e]}_handlePointerMove(t){if(!this.enabled||t.pointerId!==this._activePointerId)return;let e=this._getCanvasPoint(t);if(!this._dragStartedMoving&&this.points.length>=1){let n=this.points[0];Math.hypot(e.x-n.x,e.y-n.y)>X_&&(this._dragStartedMoving=!0,this._frozenHoldMs=Math.max(0,e.t-(this._holdStartMs??e.t)))}let i=this.points[this.points.length-1];(!i||Math.hypot(e.x-i.x,e.y-i.y)>=2)&&this.points.push(e)}_handlePointerUp(t){if(t.pointerId!==this._activePointerId)return;try{this.canvasEl?.releasePointerCapture?.(t.pointerId)}catch{}let e=this._getCanvasPoint(t),i=this.points[this.points.length-1];(!i||e.x!==i.x||e.y!==i.y)&&this.points.push(e);let n=e.t,r=this._dragStartedMoving?this._frozenHoldMs:Math.max(0,n-(this._holdStartMs??n)),o=this.points;if(this.points=[],this._activePointerId=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1,!this.enabled)return;let a=Yf(o,this._lastCut,n,{shotStyle:this.shotStyle,ballBounds:this._ballBounds,holdMs:r,allowTap:this.allowTap,viewportWidth:this._width});if(a?.type==="TAP_TOUCH"){this._lastTap&&n-this._lastTap.time>=0&&n-this._lastTap.time<=380&&(a.direction!==0&&this._lastTap.direction!==0&&a.direction===-this._lastTap.direction?a.rapidSwitch=!0:a.direction===0&&this._lastTap.direction===0&&(a.rapidForward=!0)),this._lastTap={direction:a.direction,time:n},this._lastCut=null,this._pushRipple(a.x,a.y,a.direction,nd(a)),this.onGesture(a);return}this._lastTap=null,this._pushTrail(o,nd(a)),a&&(a.type==="CUT"?this._lastCut={direction:a.direction,time:n}:this._lastCut=null,this.onGesture(a))}_handlePointerCancel(t){if(t.pointerId===this._activePointerId){try{this.canvasEl?.releasePointerCapture?.(t.pointerId)}catch{}this._pushTrail(this.points,Xi.NONE),this.points=[],this._activePointerId=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1}}_handleKeyDown(t){if(!this.enabled||t.repeat)return;let e=t.target;if(e&&(e.isContentEditable||e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"))return;let i=null;switch(t.code){case"KeyA":case"ArrowLeft":i={type:"CUT",direction:-1};break;case"KeyD":case"ArrowRight":i={type:"CUT",direction:1};break;case"KeyO":i={type:"MARSEILLE_TURN",spinDir:1};break;case"KeyF":i={type:"PHANTOM_DRIBBLE",firstDir:1};break;case"KeyW":case"ArrowUp":i=this.shotStyle==="IMPACT_STRIKE"?{type:"SHOOT",curve:0,aimOffset:0,shotStyle:this.shotStyle,speed:27.5,loft:5.6,contactGrade:"CLEAN",impact:null}:{type:"SHOOT",curve:0,aimOffset:0,shotStyle:this.shotStyle};break;case"KeyQ":i=this.shotStyle==="IMPACT_STRIKE"?{type:"SHOOT",curve:-.78,aimOffset:0,shotStyle:this.shotStyle,speed:27.5,loft:5.6,contactGrade:"CLEAN",impact:null}:{type:"SHOOT",curve:-.78,aimOffset:0,shotStyle:this.shotStyle};break;case"KeyE":i=this.shotStyle==="IMPACT_STRIKE"?{type:"SHOOT",curve:.78,aimOffset:0,shotStyle:this.shotStyle,speed:27.5,loft:5.6,contactGrade:"CLEAN",impact:null}:{type:"SHOOT",curve:.78,aimOffset:0,shotStyle:this.shotStyle};break;default:return}(t.code==="ArrowLeft"||t.code==="ArrowRight"||t.code==="ArrowUp")&&t.preventDefault?.(),this.onGesture(i)}setEnabled(t){this.enabled=!!t,this.enabled||(this.points=[],this._activePointerId=null,this._lastCut=null,this._lastTap=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1)}setAllowTap(t){this.allowTap=!!t,this.allowTap||(this._lastTap=null)}setBallScreenBounds(t){if(!t){this._ballBounds=null;return}Number.isFinite(t.cx)&&Number.isFinite(t.cy)&&Number.isFinite(t.r)&&t.r>0&&(this._ballBounds={cx:t.cx,cy:t.cy,r:t.r})}getChargeState(t=this._nowMs()){let e=this._activePointerId!==null&&this._holdStartMs!==null,i=e?Math.max(0,this._dragStartedMoving?this._frozenHoldMs:t-this._holdStartMs):0,n=e&&this.enabled&&this.shotStyle==="IMPACT_STRIKE"&&!this._dragStartedMoving&&i>=sd,r=re((i-sd)/Zf,0,1),o=i>rd;return{isCharging:n,holdMs:i,chargeRatio:r,overcharged:o}}setShotStyle(t){return yr.includes(t)&&(this.shotStyle=t),this.shotStyle}getShotStyle(){return this.shotStyle}resize(){if(!this.canvasEl)return;let t=typeof this.canvasEl.getBoundingClientRect=="function"?this.canvasEl.getBoundingClientRect():null,e=t&&t.width>0?t.width:this.canvasEl.clientWidth||(typeof window<"u"?window.innerWidth:0),i=t&&t.height>0?t.height:this.canvasEl.clientHeight||(typeof window<"u"?window.innerHeight:0),n=re(typeof window<"u"&&window.devicePixelRatio||1,1,2);this._width=e,this._height=i,this._dpr=n,e>0&&i>0&&(this.canvasEl.width=Math.round(e*n),this.canvasEl.height=Math.round(i*n),this._ctx?.setTransform?.(n,0,0,n,0,0))}_drawSmoothStroke(t,e,i,n,r){if(!e||e.length<2)return;let o=()=>{t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let l=1;l<e.length-1;l++){let c=(e[l].x+e[l+1].x)*.5,h=(e[l].y+e[l+1].y)*.5;t.quadraticCurveTo(e[l].x,e[l].y,c,h)}let a=e[e.length-1];t.lineTo(a.x,a.y)};t.save(),t.lineCap="round",t.lineJoin="round",t.globalAlpha=n*.85,t.strokeStyle=i,t.shadowColor=i,t.shadowBlur=18,t.lineWidth=r*1.65,o(),t.stroke(),t.globalAlpha=n,t.strokeStyle="#ffffff",t.shadowBlur=6,t.lineWidth=Math.max(1.5,r*.52),o(),t.stroke(),t.restore()}_drawImpactReticle(t,e){let{cx:i,cy:n,r}=this._ballBounds;t.save(),t.beginPath(),t.setLineDash([6,6]),t.arc(i,n,r,0,Math.PI*2),t.strokeStyle="rgba(226, 232, 240, 0.34)",t.lineWidth=1.5,t.stroke(),t.setLineDash([]),t.beginPath(),t.arc(i,n,r*.45,0,Math.PI*2),t.strokeStyle="rgba(56, 189, 248, 0.28)",t.lineWidth=1.25,t.stroke(),t.fillStyle="rgba(248, 250, 252, 0.48)";let o=[[i,n,2],[i-r*.2,n,1.3],[i+r*.2,n,1.3],[i,n-r*.2,1.3],[i,n+r*.2,1.3]];for(let[l,c,h]of o)t.beginPath(),t.arc(l,c,h,0,Math.PI*2),t.fill();let a=this.getChargeState(e);if(a.isCharging){let l=r+8,c=-Math.PI*.5,h=c+Math.max(.06,a.chargeRatio)*Math.PI*2,u="#34d399",d=14;if(a.overcharged){let f=.5+.5*Math.sin(e*.025);u=f>.5?"#ef4444":"#fb7185",d=14+f*14}else a.chargeRatio>=.55&&(u="#fde047",d=18);t.beginPath(),t.arc(i,n,l,0,Math.PI*2),t.strokeStyle="rgba(15, 23, 42, 0.35)",t.lineWidth=4.5,t.stroke(),t.beginPath(),t.arc(i,n,l,c,h),t.lineCap="round",t.strokeStyle=u,t.shadowColor=u,t.shadowBlur=d,t.lineWidth=4.5,t.stroke()}t.restore()}renderTrail(t=0){let e=this._ctx;if(!e)return;let i=Math.max(0,Number.isFinite(t)?t:0);e.clearRect(0,0,this._width,this._height),this.enabled&&this.shotStyle==="IMPACT_STRIKE"&&this._ballBounds&&this._drawImpactReticle(e,this._nowMs());let n=[];for(let l=0;l<this.trails.length;l++){let c=this.trails[l];if(c.age+=i,c.age<c.duration){let h=1-c.age/c.duration,u=Math.pow(h,1.5);this._drawSmoothStroke(e,c.points,c.color,u,2+5*h),n.push(c)}}this.trails=n;let r=[];for(let l=0;l<this.ripples.length;l++){let c=this.ripples[l];if(c.age+=i,c.age<c.duration){let h=c.age/c.duration,u=12+h*34;e.save(),e.globalAlpha=(1-h)*.85,e.strokeStyle=c.color,e.lineWidth=Math.max(1.5,3.4*(1-h)),e.beginPath(),e.arc(c.x,c.y,u,0,Math.PI*2),e.stroke();let d=6+h*4;e.beginPath(),c.direction<0?(e.moveTo(c.x+d*.4,c.y-d),e.lineTo(c.x-d*.6,c.y),e.lineTo(c.x+d*.4,c.y+d)):c.direction>0?(e.moveTo(c.x-d*.4,c.y-d),e.lineTo(c.x+d*.6,c.y),e.lineTo(c.x-d*.4,c.y+d)):(e.moveTo(c.x-d,c.y+d*.4),e.lineTo(c.x,c.y-d*.6),e.lineTo(c.x+d,c.y+d*.4)),e.stroke(),e.restore(),r.push(c)}}this.ripples=r;let o=Xi.active,a=!1;if(this.points.length>=2){let l=this._nowMs(),c=this._dragStartedMoving?this._frozenHoldMs:Math.max(0,l-(this._holdStartMs??l)),h=Yf(this.points,this._lastCut,l,{shotStyle:this.shotStyle,ballBounds:this._ballBounds,holdMs:c,allowTap:!1,viewportWidth:this._width});o=h?nd(h):Xi.active,a=h?.type==="SHOOT",this._drawSmoothStroke(e,this.points,o,.95,a?7:6)}if(this.points.length>=1){let l=this.points[this.points.length-1];e.save(),e.fillStyle="#ffffff",e.shadowColor=o,e.shadowBlur=a?20:16,e.beginPath(),e.arc(l.x,l.y,a?7:5,0,Math.PI*2),e.fill(),e.restore()}}destroy(){this.canvasEl&&typeof this.canvasEl.removeEventListener=="function"&&(this.canvasEl.removeEventListener("pointerdown",this._onPointerDown),this.canvasEl.removeEventListener("pointermove",this._onPointerMove),this.canvasEl.removeEventListener("pointerup",this._onPointerUp),this.canvasEl.removeEventListener("pointercancel",this._onPointerCancel)),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("keydown",this._onKeyDown),this._ctx&&this._ctx.clearRect(0,0,this._width,this._height),this.points=[],this.trails=[],this.ripples=[],this._activePointerId=null,this._lastCut=null,this._lastTap=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1}};var $f=[523.25,587.33,659.25,783.99,880,1046.5],Yl=class{constructor(){this.ctx=null,this.muted=!1}unlock(){if(!(typeof window>"u")){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t}catch{this.ctx=null}}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}toggleMute(){return this.muted=!this.muted,this.muted}haptic(t=20){if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(t)}catch{}}_ready(){return this.muted?!1:(this.unlock(),!!this.ctx)}_createNoiseBuffer(t){let e=this.ctx.sampleRate,i=Math.max(1,Math.floor(e*t)),n=this.ctx.createBuffer(1,i,e),r=n.getChannelData(0);for(let o=0;o<i;o++)r[o]=Math.random()*2-1;return n}playKick(t=.6){if(!this._ready())return;let e=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle";let r=135+t*78;i.frequency.setValueAtTime(r,e),i.frequency.exponentialRampToValueAtTime(42,e+.11),n.gain.setValueAtTime(.28+t*.24,e),n.gain.exponentialRampToValueAtTime(.001,e+.13),i.connect(n),n.connect(this.ctx.destination),i.start(e),i.stop(e+.14);let o=this.ctx.createBufferSource();o.buffer=this._createNoiseBuffer(.06);let a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1400+t*600,e),a.Q.setValueAtTime(1.1,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.11+t*.08,e),l.gain.exponentialRampToValueAtTime(.001,e+.055),o.connect(a),a.connect(l),l.connect(this.ctx.destination),o.start(e)}playPostHit(){if(!this._ready())return;let t=this.ctx.currentTime;[420,695,1180,1740].forEach((e,i)=>{let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=i===0?"triangle":"sine",n.frequency.setValueAtTime(e,t),r.gain.setValueAtTime(.18/(i+1),t),r.gain.exponentialRampToValueAtTime(.001,t+(i===0?.5:.42)),n.connect(r),r.connect(this.ctx.destination),n.start(t),n.stop(t+.52)})}playTackle(){if(!this._ready())return;let t=this.ctx.currentTime,e=this._createNoiseBuffer(.16),i=e.getChannelData(0);for(let a=0;a<i.length;a++)i[a]*=1-a/i.length;let n=this.ctx.createBufferSource();n.buffer=e;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(950,t),r.frequency.exponentialRampToValueAtTime(320,t+.15);let o=this.ctx.createGain();o.gain.setValueAtTime(.24,t),o.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(r),r.connect(o),o.connect(this.ctx.destination),n.start(t)}playWhistle(t="kickoff"){if(!this._ready())return;let e=this.ctx.currentTime,i=t==="fulltime"?[[0,.16],[.22,.16],[.44,.42]]:[[0,.24]];for(let[n,r]of i){let o=this.ctx.createOscillator(),a=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(2750,e+n),a.frequency.setValueAtTime(34,e+n),l.gain.setValueAtTime(95,e+n),a.connect(l),l.connect(o.frequency),c.gain.setValueAtTime(.001,e+n),c.gain.linearRampToValueAtTime(.11,e+n+.02),c.gain.setValueAtTime(.11,e+n+r-.03),c.gain.exponentialRampToValueAtTime(.001,e+n+r),o.connect(c),c.connect(this.ctx.destination),o.start(e+n),a.start(e+n),o.stop(e+n+r+.02),a.stop(e+n+r+.02)}}playGoalCheer(){if(!this._ready())return;let t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((o,a)=>{let l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="triangle";let h=t+a*.055;l.frequency.setValueAtTime(o,h),c.gain.setValueAtTime(.001,h),c.gain.linearRampToValueAtTime(.12,h+.04),c.gain.exponentialRampToValueAtTime(.001,h+.78),l.connect(c),c.connect(this.ctx.destination),l.start(h),l.stop(h+.8)});let i=this.ctx.createBufferSource();i.buffer=this._createNoiseBuffer(1.1);let n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(720,t),n.frequency.exponentialRampToValueAtTime(1180,t+.35),n.frequency.exponentialRampToValueAtTime(520,t+1.08),n.Q.setValueAtTime(.7,t);let r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.14,t+.14),r.gain.exponentialRampToValueAtTime(.001,t+1.08),i.connect(n),n.connect(r),r.connect(this.ctx.destination),i.start(t)}playComboChime(t=1){if(!this._ready())return;let e=this.ctx.currentTime,i=Math.max(0,Math.min($f.length-1,Math.floor(t)-1)),n=$f[i],r=this.ctx.createOscillator(),o=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(n,e),o.type="triangle",o.frequency.setValueAtTime(n*2,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.06,e),l.gain.exponentialRampToValueAtTime(.001,e+.12),a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.18,e+.012),a.gain.exponentialRampToValueAtTime(.001,e+.34),r.connect(a),o.connect(l),l.connect(a),a.connect(this.ctx.destination),r.start(e),o.start(e),r.stop(e+.36),o.stop(e+.15)}playWhoosh(t="CUT"){if(!this._ready())return;let e=this.ctx.currentTime,i=String(t).toUpperCase(),n=i.includes("MARSEILLE")?.24:i.includes("PHANTOM")?.19:.14,r=i.includes("PHANTOM")?1650:i.includes("MARSEILLE")?760:1200,o=i.includes("MARSEILLE")?2100:380,a=this.ctx.createBufferSource();a.buffer=this._createNoiseBuffer(n);let l=this.ctx.createBiquadFilter();l.type="bandpass",l.Q.setValueAtTime(i.includes("MARSEILLE")?2.2:1.5,e),l.frequency.setValueAtTime(r,e),l.frequency.exponentialRampToValueAtTime(o,e+n);let c=this.ctx.createGain();c.gain.setValueAtTime(.001,e),c.gain.linearRampToValueAtTime(i.includes("CUT")?.16:.21,e+n*.3),c.gain.exponentialRampToValueAtTime(.001,e+n),a.connect(l),l.connect(c),c.connect(this.ctx.destination),a.start(e)}playBlock(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(118,t),e.frequency.exponentialRampToValueAtTime(38,t+.14),i.gain.setValueAtTime(.32,t),i.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(i),i.connect(this.ctx.destination),e.start(t),e.stop(t+.17)}playSave(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this._createNoiseBuffer(.09);let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1850,t),i.Q.setValueAtTime(1.2,t);let n=this.ctx.createGain();n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.085),e.connect(i),i.connect(n),n.connect(this.ctx.destination),e.start(t);let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(210,t),r.frequency.exponentialRampToValueAtTime(75,t+.08),o.gain.setValueAtTime(.18,t),o.gain.exponentialRampToValueAtTime(.001,t+.09),r.connect(o),o.connect(this.ctx.destination),r.start(t),r.stop(t+.1)}playZoneStart(){if(!this._ready())return;let t=this.ctx.currentTime;[261.63,392,523.25].forEach((e,i)=>{let n=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),o=this.ctx.createGain();n.type=i===0?"sawtooth":"triangle",n.frequency.setValueAtTime(e,t),n.frequency.exponentialRampToValueAtTime(e*2,t+.48),r.type="lowpass",r.frequency.setValueAtTime(600,t),r.frequency.exponentialRampToValueAtTime(3800,t+.45),o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(i===0?.09:.075,t+.12),o.gain.exponentialRampToValueAtTime(.001,t+.56),n.connect(r),r.connect(o),o.connect(this.ctx.destination),n.start(t),n.stop(t+.58)})}playPureStrike(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(148,t),e.frequency.exponentialRampToValueAtTime(34,t+.19),i.gain.setValueAtTime(.42,t),i.gain.exponentialRampToValueAtTime(.001,t+.21),e.connect(i),i.connect(this.ctx.destination),e.start(t),e.stop(t+.22);let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(260,t),n.frequency.exponentialRampToValueAtTime(64,t+.11),r.gain.setValueAtTime(.28,t),r.gain.exponentialRampToValueAtTime(.001,t+.12),n.connect(r),r.connect(this.ctx.destination),n.start(t),n.stop(t+.13),[760,1520].forEach((c,h)=>{let u=this.ctx.createOscillator(),d=this.ctx.createGain();u.type=h===0?"triangle":"sine",u.frequency.setValueAtTime(c,t),u.frequency.exponentialRampToValueAtTime(c*.42,t+.065),d.gain.setValueAtTime(h===0?.14:.085,t),d.gain.exponentialRampToValueAtTime(.001,t+.075),u.connect(d),d.connect(this.ctx.destination),u.start(t),u.stop(t+.08)});let o=this.ctx.createBufferSource();o.buffer=this._createNoiseBuffer(.065);let a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(2400,t),a.Q.setValueAtTime(1.1,t);let l=this.ctx.createGain();l.gain.setValueAtTime(.26,t),l.gain.exponentialRampToValueAtTime(.001,t+.06),o.connect(a),a.connect(l),l.connect(this.ctx.destination),o.start(t)}playMishit(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(104,t),e.frequency.exponentialRampToValueAtTime(42,t+.11),i.gain.setValueAtTime(.24,t),i.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(i),i.connect(this.ctx.destination),e.start(t),e.stop(t+.13);let n=this.ctx.createBufferSource();n.buffer=this._createNoiseBuffer(.11);let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(520,t),r.frequency.exponentialRampToValueAtTime(230,t+.1),r.Q.setValueAtTime(.9,t);let o=this.ctx.createGain();o.gain.setValueAtTime(.18,t),o.gain.exponentialRampToValueAtTime(.001,t+.105),n.connect(r),r.connect(o),o.connect(this.ctx.destination),n.start(t)}playWhiff(){if(!this._ready())return;let t=this.ctx.currentTime,e=.24,i=this.ctx.createBufferSource();i.buffer=this._createNoiseBuffer(e);let n=this.ctx.createBiquadFilter();n.type="bandpass",n.Q.setValueAtTime(2,t),n.frequency.setValueAtTime(260,t),n.frequency.exponentialRampToValueAtTime(1380,t+e*.44),n.frequency.exponentialRampToValueAtTime(240,t+e);let r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.22,t+e*.42),r.gain.exponentialRampToValueAtTime(.001,t+e),i.connect(n),n.connect(r),r.connect(this.ctx.destination),i.start(t)}playBallTap(t=!1){if(!this._ready())return;let e=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(t?240:210,e),i.frequency.exponentialRampToValueAtTime(92,e+.055),n.gain.setValueAtTime(.2,e),n.gain.exponentialRampToValueAtTime(.001,e+.06),i.connect(n),n.connect(this.ctx.destination),i.start(e),i.stop(e+.065);let r=this.ctx.createBufferSource();r.buffer=this._createNoiseBuffer(.03);let o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1600,e),o.Q.setValueAtTime(1.4,e);let a=this.ctx.createGain();a.gain.setValueAtTime(.11,e),a.gain.exponentialRampToValueAtTime(.001,e+.03),r.connect(o),o.connect(a),a.connect(this.ctx.destination),r.start(e)}};var xs=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new R);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new R);let i=this.elements,n=t.x,r=t.y,o=t.z;return e.x=i[0]*n+i[1]*r+i[2]*o,e.y=i[3]*n+i[4]*r+i[5]*o,e.z=i[6]*n+i[7]*r+i[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let i=this.elements,n=t.elements,r=e.elements,o=i[0],a=i[1],l=i[2],c=i[3],h=i[4],u=i[5],d=i[6],f=i[7],m=i[8],_=n[0],g=n[1],x=n[2],p=n[3],S=n[4],v=n[5],E=n[6],b=n[7],y=n[8];return r[0]=o*_+a*p+l*E,r[1]=o*g+a*S+l*b,r[2]=o*x+a*v+l*y,r[3]=c*_+h*p+u*E,r[4]=c*g+h*S+u*b,r[5]=c*x+h*v+u*y,r[6]=d*_+f*p+m*E,r[7]=d*g+f*S+m*b,r[8]=d*x+f*v+m*y,e}scale(t,e){e===void 0&&(e=new s);let i=this.elements,n=e.elements;for(let r=0;r!==3;r++)n[3*r+0]=t.x*i[3*r+0],n[3*r+1]=t.y*i[3*r+1],n[3*r+2]=t.z*i[3*r+2];return e}solve(t,e){e===void 0&&(e=new R);let i=3,n=4,r=[],o,a;for(o=0;o<i*n;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+n*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3,c=l,h,u=4,d;do{if(o=c-l,r[o+n*o]===0){for(a=o+1;a<c;a++)if(r[o+n*a]!==0){h=u;do d=u-h,r[d+n*o]+=r[d+n*a];while(--h);break}}if(r[o+n*o]!==0)for(a=o+1;a<c;a++){let f=r[o+n*a]/r[o+n*o];h=u;do d=u-h,r[d+n*a]=d<=o?0:r[d+n*a]-r[d+n*o]*f;while(--h)}}while(--l);if(e.z=r[2*n+3]/r[2*n+2],e.y=(r[1*n+3]-r[1*n+2]*e.z)/r[1*n+1],e.x=(r[0*n+3]-r[0*n+2]*e.z-r[0*n+1]*e.y)/r[0*n+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,i){if(i===void 0)return this.elements[e+3*t];this.elements[e+3*t]=i}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let i=0;i<9;i++)t+=this.elements[i]+",";return t}reverse(t){t===void 0&&(t=new s);let e=3,i=6,n=Q_,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)n[r+i*o]=this.elements[r+3*o];n[3]=1,n[9]=0,n[15]=0,n[4]=0,n[10]=1,n[16]=0,n[5]=0,n[11]=0,n[17]=1;let a=3,l=a,c,h=i,u;do{if(r=l-a,n[r+i*r]===0){for(o=r+1;o<l;o++)if(n[r+i*o]!==0){c=h;do u=h-c,n[u+i*r]+=n[u+i*o];while(--c);break}}if(n[r+i*r]!==0)for(o=r+1;o<l;o++){let d=n[r+i*o]/n[r+i*r];c=h;do u=h-c,n[u+i*o]=u<=r?0:n[u+i*o]-n[u+i*r]*d;while(--c)}}while(--a);r=2;do{o=r-1;do{let d=n[r+i*o]/n[r+i*r];c=i;do u=i-c,n[u+i*o]=n[u+i*o]-n[u+i*r]*d;while(--c)}while(o--)}while(--r);r=2;do{let d=1/n[r+i*r];c=i;do u=i-c,n[u+i*r]=n[u+i*r]*d;while(--c)}while(r--);r=2;do{o=2;do{if(u=n[e+o+i*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,u)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,i=t.y,n=t.z,r=t.w,o=e+e,a=i+i,l=n+n,c=e*o,h=e*a,u=e*l,d=i*a,f=i*l,m=n*l,_=r*o,g=r*a,x=r*l,p=this.elements;return p[0]=1-(d+m),p[1]=h-x,p[2]=u+g,p[3]=h+x,p[4]=1-(c+m),p[5]=f-_,p[6]=u-g,p[7]=f+_,p[8]=1-(c+d),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,i=t.elements,n;return i[0]=e[0],i[4]=e[4],i[8]=e[8],n=e[1],i[1]=e[3],i[3]=n,n=e[2],i[2]=e[6],i[6]=n,n=e[5],i[5]=e[7],i[7]=n,t}},Q_=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],R=class s{constructor(t,e,i){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),this.x=t,this.y=e,this.z=i}cross(t,e){e===void 0&&(e=new s);let i=t.x,n=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*n,e.y=l*i-o*r,e.z=o*n-a*i,e}set(t,e,i){return this.x=t,this.y=e,this.z=i,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new xs([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,i=this.z,n=Math.sqrt(t*t+e*e+i*i);if(n>0){let r=1/n;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return n}unit(t){t===void 0&&(t=new s);let e=this.x,i=this.y,n=this.z,r=Math.sqrt(e*e+i*i+n*n);return r>0?(r=1/r,t.x=e*r,t.y=i*r,t.z=n*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,i=this.z;return Math.sqrt(t*t+e*e+i*i)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-i)*(o-i)+(a-n)*(a-n))}distanceSquared(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-i)*(o-i)+(a-n)*(a-n)}scale(t,e){e===void 0&&(e=new s);let i=this.x,n=this.y,r=this.z;return e.x=t*i,e.y=t*n,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,i){return i===void 0&&(i=new s),i.x=this.x+t*e.x,i.y=this.y+t*e.y,i.z=this.z+t*e.z,i}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let i=this.length();if(i>0){let n=tv,r=1/i;n.set(this.x*r,this.y*r,this.z*r);let o=ev;Math.abs(n.x)<.9?(o.set(1,0,0),n.cross(o,t)):(o.set(0,1,0),n.cross(o,t)),n.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,i){let n=this.x,r=this.y,o=this.z;i.x=n+(t.x-n)*e,i.y=r+(t.y-r)*e,i.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Jf),Jf.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};R.ZERO=new R(0,0,0);R.UNIT_X=new R(1,0,0);R.UNIT_Y=new R(0,1,0);R.UNIT_Z=new R(0,0,1);var tv=new R,ev=new R,Jf=new R,Fi=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new R,this.upperBound=new R,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,i,n){let r=this.lowerBound,o=this.upperBound,a=i;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,jf),c=jf),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),n&&(r.x-=n,r.y-=n,r.z-=n,o.x+=n,o.y+=n,o.z+=n),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,i=this.upperBound,n=t.lowerBound,r=t.upperBound,o=n.x<=i.x&&i.x<=r.x||e.x<=r.x&&r.x<=i.x,a=n.y<=i.y&&i.y<=r.y||e.y<=r.y&&r.y<=i.y,l=n.z<=i.z&&i.z<=r.z||e.z<=r.z&&r.z<=i.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,i=this.upperBound,n=t.lowerBound,r=t.upperBound;return e.x<=n.x&&i.x>=r.x&&e.y<=n.y&&i.y>=r.y&&e.z<=n.z&&i.z>=r.z}getCorners(t,e,i,n,r,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),i.set(h.x,h.y,c.z),n.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let i=Qf,n=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],h=i[6],u=i[7];this.getCorners(n,r,o,a,l,c,h,u);for(let d=0;d!==8;d++){let f=i[d];t.pointToLocal(f,f)}return e.setFromPoints(i)}toWorldFrame(t,e){let i=Qf,n=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],h=i[6],u=i[7];this.getCorners(n,r,o,a,l,c,h,u);for(let d=0;d!==8;d++){let f=i[d];t.pointToWorld(f,f)}return e.setFromPoints(i)}overlapsRay(t){let{direction:e,from:i}=t,n=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-i.x)*n,l=(this.upperBound.x-i.x)*n,c=(this.lowerBound.y-i.y)*r,h=(this.upperBound.y-i.y)*r,u=(this.lowerBound.z-i.z)*o,d=(this.upperBound.z-i.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,d)),m=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,d));return!(m<0||f>m)}},jf=new R,Qf=[new R,new R,new R,new R,new R,new R,new R,new R],Ql=class{constructor(){this.matrix=[]}get(t,e){let{index:i}=t,{index:n}=e;if(n>i){let r=n;n=i,i=r}return this.matrix[(i*(i+1)>>1)+n-1]}set(t,e,i){let{index:n}=t,{index:r}=e;if(r>n){let o=r;r=n,n=o}this.matrix[(n*(n+1)>>1)+r-1]=i?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},tc=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;return i[t]===void 0&&(i[t]=[]),i[t].includes(e)||i[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return!!(i[t]!==void 0&&i[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let i=this._listeners;if(i[t]===void 0)return this;let n=i[t].indexOf(e);return n!==-1&&i[t].splice(n,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let i=this._listeners[t.type];if(i!==void 0){t.target=this;for(let n=0,r=i.length;n<r;n++)i[n].call(this,t)}return this}},Mi=class s{constructor(t,e,i,n){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),n===void 0&&(n=1),this.x=t,this.y=e,this.z=i,this.w=n}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let i=Math.sin(e*.5);return this.x=t.x*i,this.y=t.y*i,this.z=t.z*i,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new R),this.normalize();let e=2*Math.acos(this.w),i=Math.sqrt(1-this.w*this.w);return i<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/i,t.y=this.y/i,t.z=this.z/i),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let i=iv,n=nv;t.tangents(i,n),this.setFromAxisAngle(i,Math.PI)}else{let i=t.cross(e);this.x=i.x,this.y=i.y,this.z=i.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let i=this.x,n=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=i*h+o*a+n*c-r*l,e.y=n*h+o*l+r*a-i*c,e.z=r*h+o*c+i*l-n*a,e.w=o*h-i*a-n*l-r*c,e}inverse(t){t===void 0&&(t=new s);let e=this.x,i=this.y,n=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+i*i+n*n+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new R);let i=t.x,n=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*i+a*r-l*n,u=c*n+l*i-o*r,d=c*r+o*n-a*i,f=-o*i-a*n-l*r;return e.x=h*c+f*-o+u*-l-d*-a,e.y=u*c+f*-a+d*-o-h*-l,e.z=d*c+f*-l+h*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let i,n,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(i=2*Math.atan2(o,c),n=Math.PI/2,r=0),h<-.499&&(i=-2*Math.atan2(o,c),n=-Math.PI/2,r=0),i===void 0){let u=o*o,d=a*a,f=l*l;i=Math.atan2(2*a*c-2*o*l,1-2*d-2*f),n=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=i,t.z=n,t.x=r}setFromEuler(t,e,i,n){n===void 0&&(n="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(i/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(i/2);return n==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):n==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):n==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):n==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):n==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):n==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,i){i===void 0&&(i=new s);let n=this.x,r=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,u=t.w,d,f,m,_,g;return f=n*l+r*c+o*h+a*u,f<0&&(f=-f,l=-l,c=-c,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),m=Math.sin(d),_=Math.sin((1-e)*d)/m,g=Math.sin(e*d)/m):(_=1-e,g=e),i.x=_*n+g*l,i.y=_*r+g*c,i.z=_*o+g*h,i.w=_*a+g*u,i}integrate(t,e,i,n){n===void 0&&(n=new s);let r=t.x*i.x,o=t.y*i.y,a=t.z*i.z,l=this.x,c=this.y,h=this.z,u=this.w,d=e*.5;return n.x+=d*(r*u+o*h-a*c),n.y+=d*(o*u+a*l-r*h),n.z+=d*(a*u+r*c-o*l),n.w+=d*(-r*l-o*c-a*h),n}},iv=new R,nv=new R,sv={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Tt=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,i,n){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Tt.idCounter=0;Tt.types=sv;var fe=class s{constructor(t){t===void 0&&(t={}),this.position=new R,this.quaternion=new Mi,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new R),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,i,n){return n===void 0&&(n=new R),i.vsub(t,n),e.conjugate(tp),tp.vmult(n,n),n}static pointToWorldFrame(t,e,i,n){return n===void 0&&(n=new R),e.vmult(i,n),n.vadd(t,n),n}static vectorToWorldFrame(t,e,i){return i===void 0&&(i=new R),t.vmult(e,i),i}static vectorToLocalFrame(t,e,i,n){return n===void 0&&(n=new R),e.w*=-1,e.vmult(i,n),e.w*=-1,n}},tp=new Mi,ec=class s extends Tt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:i=[],normals:n=[],axes:r,boundingSphereRadius:o}=t;super({type:Tt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=i,this.faceNormals=n,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,i=this.uniqueEdges;i.length=0;let n=new R;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],n),n.normalize();let h=!1;for(let u=0;u!==i.length;u++)if(i[u].almostEquals(n)||i[u].almostEquals(n)){h=!0;break}h||i.push(n.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let n=0;n<this.faces[t].length;n++)if(!this.vertices[this.faces[t][n]])throw new Error(`Vertex ${this.faces[t][n]} not found!`);let e=this.faceNormals[t]||new R;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let i=this.vertices[this.faces[t][0]];if(e.dot(i)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let n=0;n<this.faces[t].length;n++)console.warn(`.vertices[${this.faces[t][n]}] = Vec3(${this.vertices[this.faces[t][n]].toString()})`)}}}getFaceNormal(t,e){let i=this.faces[t],n=this.vertices[i[0]],r=this.vertices[i[1]],o=this.vertices[i[2]];s.computeNormal(n,r,o,e)}static computeNormal(t,e,i,n){let r=new R,o=new R;e.vsub(t,o),i.vsub(e,r),r.cross(o,n),n.isZero()||n.normalize()}clipAgainstHull(t,e,i,n,r,o,a,l,c){let h=new R,u=-1,d=-Number.MAX_VALUE;for(let m=0;m<i.faces.length;m++){h.copy(i.faceNormals[m]),r.vmult(h,h);let _=h.dot(o);_>d&&(d=_,u=m)}let f=[];for(let m=0;m<i.faces[u].length;m++){let _=i.vertices[i.faces[u][m]],g=new R;g.copy(_),r.vmult(g,g),n.vadd(g,g),f.push(g)}u>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,i,n,r,o,a,l){let c=new R,h=new R,u=new R,d=new R,f=new R,m=new R,_=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let x=0;x!==g.uniqueAxes.length;x++){i.vmult(g.uniqueAxes[x],c);let p=g.testSepAxis(c,t,e,i,n,r);if(p===!1)return!1;p<_&&(_=p,o.copy(c))}else{let x=a?a.length:g.faces.length;for(let p=0;p<x;p++){let S=a?a[p]:p;c.copy(g.faceNormals[S]),i.vmult(c,c);let v=g.testSepAxis(c,t,e,i,n,r);if(v===!1)return!1;v<_&&(_=v,o.copy(c))}}if(t.uniqueAxes)for(let x=0;x!==t.uniqueAxes.length;x++){r.vmult(t.uniqueAxes[x],h);let p=g.testSepAxis(h,t,e,i,n,r);if(p===!1)return!1;p<_&&(_=p,o.copy(h))}else{let x=l?l.length:t.faces.length;for(let p=0;p<x;p++){let S=l?l[p]:p;h.copy(t.faceNormals[S]),r.vmult(h,h);let v=g.testSepAxis(h,t,e,i,n,r);if(v===!1)return!1;v<_&&(_=v,o.copy(h))}}for(let x=0;x!==g.uniqueEdges.length;x++){i.vmult(g.uniqueEdges[x],d);for(let p=0;p!==t.uniqueEdges.length;p++)if(r.vmult(t.uniqueEdges[p],f),d.cross(f,m),!m.almostZero()){m.normalize();let S=g.testSepAxis(m,t,e,i,n,r);if(S===!1)return!1;S<_&&(_=S,o.copy(m))}}return n.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,i,n,r,o){let a=this;s.project(a,t,i,n,ad),s.project(e,t,r,o,ld);let l=ad[0],c=ad[1],h=ld[0],u=ld[1];if(l<u||h<c)return!1;let d=l-u,f=h-c;return d<f?d:f}calculateLocalInertia(t,e){let i=new R,n=new R;this.computeLocalAABB(n,i);let r=i.x-n.x,o=i.y-n.y,a=i.z-n.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],i=this.faceNormals[t],n=this.vertices[e[0]];return-i.dot(n)}clipFaceAgainstHull(t,e,i,n,r,o,a){let l=new R,c=new R,h=new R,u=new R,d=new R,f=new R,m=new R,_=new R,g=this,x=[],p=n,S=x,v=-1,E=Number.MAX_VALUE;for(let A=0;A<g.faces.length;A++){l.copy(g.faceNormals[A]),i.vmult(l,l);let L=l.dot(t);L<E&&(E=L,v=A)}if(v<0)return;let b=g.faces[v];b.connectedFaces=[];for(let A=0;A<g.faces.length;A++)for(let L=0;L<g.faces[A].length;L++)b.indexOf(g.faces[A][L])!==-1&&A!==v&&b.connectedFaces.indexOf(A)===-1&&b.connectedFaces.push(A);let y=b.length;for(let A=0;A<y;A++){let L=g.vertices[b[A]],D=g.vertices[b[(A+1)%y]];L.vsub(D,c),h.copy(c),i.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[v]),i.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(L),i.vmult(f,f),e.vadd(f,f);let F=b.connectedFaces[A];m.copy(this.faceNormals[F]);let P=this.getPlaneConstantOfFace(F);_.copy(m),i.vmult(_,_);let B=P-_.dot(e);for(this.clipFaceAgainstPlane(p,S,_,B);p.length;)p.shift();for(;S.length;)p.push(S.shift())}m.copy(this.faceNormals[v]);let M=this.getPlaneConstantOfFace(v);_.copy(m),i.vmult(_,_);let C=M-_.dot(e);for(let A=0;A<p.length;A++){let L=_.dot(p[A])+C;if(L<=r&&(console.log(`clamped: depth=${L} to minDist=${r}`),L=r),L<=o){let D=p[A];if(L<=1e-6){let F={point:D,normal:_,depth:L};a.push(F)}}}}clipFaceAgainstPlane(t,e,i,n){let r,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=i.dot(l)+n;for(let h=0;h<a;h++){if(c=t[h],o=i.dot(c)+n,r<0)if(o<0){let u=new R;u.copy(c),e.push(u)}else{let u=new R;l.lerp(c,r/(r-o),u),e.push(u)}else if(o<0){let u=new R;l.lerp(c,r/(r-o),u),e.push(u),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new R);let i=this.vertices,n=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(i[r],n[r]),t.vadd(n[r],n[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let i=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let n=0;n<this.vertices.length;n++){let r=i[n];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new R);let i=this.faceNormals,n=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(i[r],n[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let i=0;i!==e.length;i++){let n=e[i].lengthSquared();n>t&&(t=n)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,i,n){let r=this.vertices,o,a,l,c,h,u,d=new R;for(let f=0;f<r.length;f++){d.copy(r[f]),e.vmult(d,d),t.vadd(d,d);let m=d;(o===void 0||m.x<o)&&(o=m.x),(c===void 0||m.x>c)&&(c=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(l===void 0||m.z<l)&&(l=m.z),(u===void 0||m.z>u)&&(u=m.z)}i.set(o,a,l),n.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new R);let e=this.vertices;for(let i=0;i<e.length;i++)t.vadd(e[i],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let i=this.vertices.length,n=this.vertices;if(e){for(let r=0;r<i;r++){let o=n[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<i;r++){let o=n[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,i=this.faces,n=this.faceNormals,r=null,o=new R;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=n[a],c=e[i[a][0]],h=new R;t.vsub(c,h);let u=l.dot(h),d=new R;o.vsub(c,d);let f=l.dot(d);if(u<0&&f>0||u>0&&f<0)return!1}return r?1:-1}static project(t,e,i,n,r){let o=t.vertices.length,a=ov,l=0,c=0,h=av,u=t.vertices;h.setZero(),fe.vectorToLocalFrame(i,n,e,a),fe.pointToLocalFrame(i,n,h,h);let d=h.dot(a);c=l=u[0].dot(a);for(let f=1;f<o;f++){let m=u[f].dot(a);m>l&&(l=m),m<c&&(c=m)}if(c-=d,l-=d,c>l){let f=c;c=l,l=f}r[0]=l,r[1]=c}},ad=[],ld=[],rv=new R,ov=new R,av=new R,Zn=class s extends Tt{constructor(t){super({type:Tt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,i=this.halfExtents.z,n=R,r=[new n(-t,-e,-i),new n(t,-e,-i),new n(t,e,-i),new n(-t,e,-i),new n(-t,-e,i),new n(t,-e,i),new n(t,e,i),new n(-t,e,i)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new n(0,0,1),new n(0,1,0),new n(1,0,0)],l=new ec({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new R),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,i){let n=t;i.x=1/12*e*(2*n.y*2*n.y+2*n.z*2*n.z),i.y=1/12*e*(2*n.x*2*n.x+2*n.z*2*n.z),i.z=1/12*e*(2*n.y*2*n.y+2*n.x*2*n.x)}getSideNormals(t,e){let i=t,n=this.halfExtents;if(i[0].set(n.x,0,0),i[1].set(0,n.y,0),i[2].set(0,0,n.z),i[3].set(-n.x,0,0),i[4].set(0,-n.y,0),i[5].set(0,0,-n.z),e!==void 0)for(let r=0;r!==i.length;r++)e.vmult(i[r],i[r]);return i}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,i){let n=this.halfExtents,r=[[n.x,n.y,n.z],[-n.x,n.y,n.z],[-n.x,-n.y,n.z],[-n.x,-n.y,-n.z],[n.x,-n.y,-n.z],[n.x,n.y,-n.z],[-n.x,n.y,-n.z],[n.x,-n.y,n.z]];for(let o=0;o<r.length;o++)gs.set(r[o][0],r[o][1],r[o][2]),e.vmult(gs,gs),t.vadd(gs,gs),i(gs.x,gs.y,gs.z)}calculateWorldAABB(t,e,i,n){let r=this.halfExtents;vn[0].set(r.x,r.y,r.z),vn[1].set(-r.x,r.y,r.z),vn[2].set(-r.x,-r.y,r.z),vn[3].set(-r.x,-r.y,-r.z),vn[4].set(r.x,-r.y,-r.z),vn[5].set(r.x,r.y,-r.z),vn[6].set(-r.x,r.y,-r.z),vn[7].set(r.x,-r.y,r.z);let o=vn[0];e.vmult(o,o),t.vadd(o,o),n.copy(o),i.copy(o);for(let a=1;a<8;a++){let l=vn[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>n.x&&(n.x=c),h>n.y&&(n.y=h),u>n.z&&(n.z=u),c<i.x&&(i.x=c),h<i.y&&(i.y=h),u<i.z&&(i.z=u)}}},gs=new R,vn=[new R,new R,new R,new R,new R,new R,new R,new R],Sd={DYNAMIC:1,STATIC:2,KINEMATIC:4},bd={AWAKE:0,SLEEPY:1,SLEEPING:2},qt=class s extends tc{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new R,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new R,this.previousPosition=new R,this.interpolatedPosition=new R,this.initPosition=new R,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new R,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new R,this.force=new R;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new R,this.quaternion=new Mi,this.initQuaternion=new Mi,this.previousQuaternion=new Mi,this.interpolatedQuaternion=new Mi,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new R,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new R,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new R,this.invInertia=new R,this.invInertiaWorld=new xs,this.invMassSolve=0,this.invInertiaSolve=new R,this.invInertiaWorldSolve=new xs,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new R(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new R(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Fi,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new R,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,i=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),n=this.sleepSpeedLimit**2;e===s.AWAKE&&i<n?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&i>n?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new R),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new R),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new R),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new R),this.quaternion.vmult(t,e),e}addShape(t,e,i){let n=new R,r=new Mi;return e&&n.copy(e),i&&r.copy(i),this.shapes.push(t),this.shapeOffsets.push(n),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,i=t.length,n=0;for(let r=0;r!==i;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),l=o.boundingSphereRadius;a+l>n&&(n=a+l)}this.boundingRadius=n}updateAABB(){let t=this.shapes,e=this.shapeOffsets,i=this.shapeOrientations,n=t.length,r=lv,o=cv,a=this.quaternion,l=this.aabb,c=hv;for(let h=0;h!==n;h++){let u=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(i[h],o),u.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let i=dv,n=uv;i.setRotationFromQuaternion(this.quaternion),i.transpose(n),i.scale(e,i),i.mmult(n,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new R),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let i=pv;e.cross(t,i),this.force.vadd(t,this.force),this.torque.vadd(i,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new R),this.type!==s.DYNAMIC)return;let i=mv,n=gv;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyForce(i,n)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new R),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let i=e,n=xv;n.copy(t),n.scale(this.invMass,n),this.velocity.vadd(n,this.velocity);let r=yv;i.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new R),this.type!==s.DYNAMIC)return;let i=_v,n=vv;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyImpulse(i,n)}updateMassProperties(){let t=Mv;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,i=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Zn.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!i?1/e.x:0,e.y>0&&!i?1/e.y:0,e.z>0&&!i?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let i=new R;return t.vsub(this.position,i),this.angularVelocity.cross(i,e),this.velocity.vadd(e,e),e}integrate(t,e,i){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let n=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;n.x+=a.x*f*d.x,n.y+=a.y*f*d.y,n.z+=a.z*f*d.z;let m=u.elements,_=this.angularFactor,g=l.x*_.x,x=l.y*_.y,p=l.z*_.z;r.x+=t*(m[0]*g+m[1]*x+m[2]*p),r.y+=t*(m[3]*g+m[4]*x+m[5]*p),r.z+=t*(m[6]*g+m[7]*x+m[8]*p),o.x+=n.x*t,o.y+=n.y*t,o.z+=n.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(i?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};qt.idCounter=0;qt.COLLIDE_EVENT_NAME="collide";qt.DYNAMIC=Sd.DYNAMIC;qt.STATIC=Sd.STATIC;qt.KINEMATIC=Sd.KINEMATIC;qt.AWAKE=bd.AWAKE;qt.SLEEPY=bd.SLEEPY;qt.SLEEPING=bd.SLEEPING;qt.wakeupEvent={type:"wakeup"};qt.sleepyEvent={type:"sleepy"};qt.sleepEvent={type:"sleep"};var lv=new R,cv=new Mi,hv=new Fi,dv=new xs,uv=new xs,fv=new xs,pv=new R,mv=new R,gv=new R,xv=new R,yv=new R,_v=new R,vv=new R,Mv=new R,ic=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,i){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&qt.STATIC)!==0||t.sleepState===qt.SLEEPING)&&((e.type&qt.STATIC)!==0||e.sleepState===qt.SLEEPING))}intersectionTest(t,e,i,n){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,i,n):this.doBoundingSphereBroadphase(t,e,i,n)}doBoundingSphereBroadphase(t,e,i,n){let r=Sv;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(i.push(t),n.push(e))}doBoundingBoxBroadphase(t,e,i,n){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(i.push(t),n.push(e))}makePairsUnique(t,e){let i=bv,n=Ev,r=Tv,o=t.length;for(let a=0;a!==o;a++)n[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=n[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;i[h]=a,i.keys.push(h)}for(let a=0;a!==i.keys.length;a++){let l=i.keys.pop(),c=i[l];t.push(n[c]),e.push(r[c]),delete i[l]}}setWorld(t){}static boundingSphereCheck(t,e){let i=new R;t.position.vsub(e.position,i);let n=t.shapes[0],r=e.shapes[0];return Math.pow(n.boundingSphereRadius+r.boundingSphereRadius,2)>i.lengthSquared()}aabbQuery(t,e,i){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},Sv=new R;new R;new Mi;new R;var bv={keys:[]},Ev=[],Tv=[];new R;var Q1=new R;new R;var fd=class extends ic{constructor(){super()}collisionPairs(t,e,i){let n=t.bodies,r=n.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=n[l],a=n[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,i)}aabbQuery(t,e,i){i===void 0&&(i=[]);for(let n=0;n<t.bodies.length;n++){let r=t.bodies[n];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&i.push(r)}return i}},Mr=class{constructor(){this.rayFromWorld=new R,this.rayToWorld=new R,this.hitNormalWorld=new R,this.hitPointWorld=new R,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,i,n,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(i),this.hitPointWorld.copy(n),this.shape=r,this.body=o,this.distance=a}},up,fp,pp,mp,gp,xp,yp,Ed={CLOSEST:1,ANY:2,ALL:4};up=Tt.types.SPHERE;fp=Tt.types.PLANE;pp=Tt.types.BOX;mp=Tt.types.CYLINDER;gp=Tt.types.CONVEXPOLYHEDRON;xp=Tt.types.HEIGHTFIELD;yp=Tt.types.TRIMESH;var qi=class s{get[up](){return this._intersectSphere}get[fp](){return this._intersectPlane}get[pp](){return this._intersectBox}get[mp](){return this._intersectConvex}get[gp](){return this._intersectConvex}get[xp](){return this._intersectHeightfield}get[yp](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new R),e===void 0&&(e=new R),this.from=t.clone(),this.to=e.clone(),this.direction=new R,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new Mr,this.hasHit=!1,this.callback=i=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new Mr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(ep),cd.length=0,t.broadphase.aabbQuery(t,ep,cd),this.intersectBodies(cd),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let i=this.checkCollisionResponse;if(i&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let n=wv,r=Av;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(i&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],n),n.vadd(t.position,n),this.intersectShape(l,r,n,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let i=0,n=t.length;!this.result.shouldStop&&i<n;i++)this.intersectBody(t[i])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,i,n){let r=this.from;if(Vv(r,this.direction,i)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,i,n,t)}_intersectBox(t,e,i,n,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,i,n,r)}_intersectPlane(t,e,i,n,r){let o=this.from,a=this.to,l=this.direction,c=new R(0,0,1);e.vmult(c,c);let h=new R;o.vsub(i,h);let u=h.dot(c);a.vsub(i,h);let d=h.dot(c);if(u*d>0||o.distanceTo(a)<u)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let m=new R,_=new R,g=new R;o.vsub(i,m);let x=-c.dot(m)/f;l.scale(x,_),o.vadd(_,g),this.reportIntersection(c,g,r,n,-1)}getAABB(t){let{lowerBound:e,upperBound:i}=t,n=this.to,r=this.from;e.x=Math.min(n.x,r.x),e.y=Math.min(n.y,r.y),e.z=Math.min(n.z,r.z),i.x=Math.max(n.x,r.x),i.y=Math.max(n.y,r.y),i.z=Math.max(n.z,r.z)}_intersectHeightfield(t,e,i,n,r){t.data,t.elementSize;let o=Rv;o.from.copy(this.from),o.to.copy(this.to),fe.pointToLocalFrame(i,e,o.from,o.from),fe.pointToLocalFrame(i,e,o.to,o.to),o.updateDirection();let a=Cv,l,c,h,u;l=c=0,h=u=t.data.length-1;let d=new Fi;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=l;f<h;f++)for(let m=c;m<u;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(f,m,!1),fe.pointToWorldFrame(i,e,t.pillarOffset,Zl),this._intersectConvex(t.pillarConvex,e,Zl,n,r,ip),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),fe.pointToWorldFrame(i,e,t.pillarOffset,Zl),this._intersectConvex(t.pillarConvex,e,Zl,n,r,ip)}}}_intersectSphere(t,e,i,n,r){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-i.x)+(a.y-o.y)*(o.y-i.y)+(a.z-o.z)*(o.z-i.z)),u=(o.x-i.x)**2+(o.y-i.y)**2+(o.z-i.z)**2-l**2,d=h**2-4*c*u,f=Pv,m=Iv;if(!(d<0))if(d===0)o.lerp(a,d,f),f.vsub(i,m),m.normalize(),this.reportIntersection(m,f,r,n,-1);else{let _=(-h-Math.sqrt(d))/(2*c),g=(-h+Math.sqrt(d))/(2*c);if(_>=0&&_<=1&&(o.lerp(a,_,f),f.vsub(i,m),m.normalize(),this.reportIntersection(m,f,r,n,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(i,m),m.normalize(),this.reportIntersection(m,f,r,n,-1))}}_intersectConvex(t,e,i,n,r,o){let a=Lv,l=np,c=o&&o.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,m=this.from,_=this.to,g=m.distanceTo(_),x=c?c.length:h.length,p=this.result;for(let S=0;!p.shouldStop&&S<x;S++){let v=c?c[S]:S,E=h[v],b=d[v],y=e,M=i;l.copy(u[E[0]]),y.vmult(l,l),l.vadd(M,l),l.vsub(m,l),y.vmult(b,a);let C=f.dot(a);if(Math.abs(C)<this.precision)continue;let A=a.dot(l)/C;if(!(A<0)){f.scale(A,Ri),Ri.vadd(m,Ri),ln.copy(u[E[0]]),y.vmult(ln,ln),M.vadd(ln,ln);for(let L=1;!p.shouldStop&&L<E.length-1;L++){Mn.copy(u[E[L]]),Sn.copy(u[E[L+1]]),y.vmult(Mn,Mn),y.vmult(Sn,Sn),M.vadd(Mn,Mn),M.vadd(Sn,Sn);let D=Ri.distanceTo(m);!(s.pointInTriangle(Ri,ln,Mn,Sn)||s.pointInTriangle(Ri,Mn,ln,Sn))||D>g||this.reportIntersection(a,Ri,r,n,v)}}}}_intersectTrimesh(t,e,i,n,r,o){let a=Dv,l=Hv,c=Gv,h=np,u=Fv,d=Ov,f=Uv,m=kv,_=zv,g=t.indices;t.vertices;let x=this.from,p=this.to,S=this.direction;c.position.copy(i),c.quaternion.copy(e),fe.vectorToLocalFrame(i,e,S,u),fe.pointToLocalFrame(i,e,x,d),fe.pointToLocalFrame(i,e,p,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();let v=d.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let E=0,b=l.length;!this.result.shouldStop&&E!==b;E++){let y=l[E];t.getNormal(y,a),t.getVertex(g[y*3],ln),ln.vsub(d,h);let M=u.dot(a),C=a.dot(h)/M;if(C<0)continue;u.scale(C,Ri),Ri.vadd(d,Ri),t.getVertex(g[y*3+1],Mn),t.getVertex(g[y*3+2],Sn);let A=Ri.distanceSquared(d);!(s.pointInTriangle(Ri,Mn,ln,Sn)||s.pointInTriangle(Ri,ln,Mn,Sn))||A>v||(fe.vectorToWorldFrame(e,a,_),fe.pointToWorldFrame(i,e,Ri,m),this.reportIntersection(_,m,r,n,y))}l.length=0}reportIntersection(t,e,i,n,r){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,c.set(o,a,t,e,i,n,l),c.hasHit=!0,this.callback(c);break;case s.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,i,n,l));break;case s.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,i,n,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,i,n){n.vsub(e,Us),i.vsub(e,Ro),t.vsub(e,hd);let r=Us.dot(Us),o=Us.dot(Ro),a=Us.dot(hd),l=Ro.dot(Ro),c=Ro.dot(hd),h,u;return(h=l*a-o*c)>=0&&(u=r*c-o*a)>=0&&h+u<r*l-o*o}};qi.CLOSEST=Ed.CLOSEST;qi.ANY=Ed.ANY;qi.ALL=Ed.ALL;var ep=new Fi,cd=[],Ro=new R,hd=new R,wv=new R,Av=new Mi,Ri=new R,ln=new R,Mn=new R,Sn=new R;new R;new Mr;var ip={faceList:[0]},Zl=new R,Rv=new qi,Cv=[],Pv=new R,Iv=new R,Lv=new R,Nv=new R,Bv=new R,np=new R,Dv=new R,Fv=new R,Ov=new R,Uv=new R,zv=new R,kv=new R;new Fi;var Hv=[],Gv=new fe,Us=new R,Kl=new R;function Vv(s,t,e){e.vsub(s,Us);let i=Us.dot(t);return t.scale(i,Kl),Kl.vadd(s,Kl),e.distanceTo(Kl)}var nc=class s extends ic{static checkBounds(t,e,i){let n,r;i===0?(n=t.position.x,r=e.position.x):i===1?(n=t.position.y,r=e.position.y):i===2&&(n=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=n+o;return r-a<l}static insertionSortX(t){for(let e=1,i=t.length;e<i;e++){let n=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=n.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=n}return t}static insertionSortY(t){for(let e=1,i=t.length;e<i;e++){let n=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=n.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=n}return t}static insertionSortZ(t){for(let e=1,i=t.length;e<i;e++){let n=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=n.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=n}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=i=>{e.push(i.body)},this._removeBodyHandler=i=>{let n=e.indexOf(i.body);n!==-1&&e.splice(n,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,i){let n=this.axisList,r=n.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=n[a];for(l=a+1;l<r;l++){let h=n[l];if(this.needBroadphaseCollision(c,h)){if(!s.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,i)}}}}sortList(){let t=this.axisList,e=this.axisIndex,i=t.length;for(let n=0;n!==i;n++){let r=t[n];r.aabbNeedsUpdate&&r.updateAABB()}e===0?s.insertionSortX(t):e===1?s.insertionSortY(t):e===2&&s.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,i=0,n=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let m=a[f],_=m.position.x;t+=_,e+=_*_;let g=m.position.y;i+=g,n+=g*g;let x=m.position.z;r+=x,o+=x*x}let h=e-t*t*c,u=n-i*i*c,d=o-r*r*c;h>u?h>d?this.axisIndex=0:this.axisIndex=2:u>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,i){i===void 0&&(i=[]),this.dirty&&(this.sortList(),this.dirty=!1);let n=this.axisIndex,r="x";n===1&&(r="y"),n===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&i.push(l)}return i}},sc=class{static defaults(t,e){t===void 0&&(t={});for(let i in e)i in t||(t[i]=e[i]);return t}},pd=class s{constructor(t,e,i){i===void 0&&(i={}),i=sc.defaults(i,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=i.collideConnected,i.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};pd.idCounter=0;var rc=class{constructor(){this.spatial=new R,this.rotational=new R}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Lo=class s{constructor(t,e,i,n){i===void 0&&(i=-1e6),n===void 0&&(n=1e6),this.id=s.idCounter++,this.minForce=i,this.maxForce=n,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new rc,this.jacobianElementB=new rc,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,i){let n=e,r=t,o=i;this.a=4/(o*(1+4*n)),this.b=4*n/(1+4*n),this.eps=4/(o*o*r*(1+4*n))}computeB(t,e,i){let n=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-n*e-o*i}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.position,o=n.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.velocity,o=n.velocity,a=i.angularVelocity,l=n.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.vlambda,o=n.vlambda,a=i.wlambda,l=n.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.force,o=i.torque,a=n.force,l=n.torque,c=i.invMassSolve,h=n.invMassSolve;return r.scale(c,sp),a.scale(h,rp),i.invInertiaWorldSolve.vmult(o,op),n.invInertiaWorldSolve.vmult(l,ap),t.multiplyVectors(sp,op)+e.multiplyVectors(rp,ap)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.invMassSolve,o=n.invMassSolve,a=i.invInertiaWorldSolve,l=n.invInertiaWorldSolve,c=r+o;return a.vmult(t.rotational,$l),c+=$l.dot(t.rotational),l.vmult(e.rotational,$l),c+=$l.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,i=this.jacobianElementB,n=this.bi,r=this.bj,o=Wv;n.vlambda.addScaledVector(n.invMassSolve*t,e.spatial,n.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,i.spatial,r.vlambda),n.invInertiaWorldSolve.vmult(e.rotational,o),n.wlambda.addScaledVector(t,o,n.wlambda),r.invInertiaWorldSolve.vmult(i.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Lo.idCounter=0;var sp=new R,rp=new R,op=new R,ap=new R,$l=new R,Wv=new R,md=class extends Lo{constructor(t,e,i){i===void 0&&(i=1e6),super(t,e,0,i),this.restitution=0,this.ri=new R,this.rj=new R,this.ni=new R}computeB(t){let e=this.a,i=this.b,n=this.bi,r=this.bj,o=this.ri,a=this.rj,l=Xv,c=qv,h=n.velocity,u=n.angularVelocity;n.force,n.torque;let d=r.velocity,f=r.angularVelocity;r.force,r.torque;let m=Yv,_=this.jacobianElementA,g=this.jacobianElementB,x=this.ni;o.cross(x,l),a.cross(x,c),x.negate(_.spatial),l.negate(_.rotational),g.spatial.copy(x),g.rotational.copy(c),m.copy(r.position),m.vadd(a,m),m.vsub(n.position,m),m.vsub(o,m);let p=x.dot(m),S=this.restitution+1,v=S*d.dot(x)-S*h.dot(x)+f.dot(c)-u.dot(l),E=this.computeGiMf();return-p*e-v*i-t*E}getImpactVelocityAlongNormal(){let t=Zv,e=Kv,i=$v,n=Jv,r=jv;return this.bi.position.vadd(this.ri,i),this.bj.position.vadd(this.rj,n),this.bi.getVelocityAtWorldPoint(i,t),this.bj.getVelocityAtWorldPoint(n,e),t.vsub(e,r),this.ni.dot(r)}},Xv=new R,qv=new R,Yv=new R,Zv=new R,Kv=new R,$v=new R,Jv=new R,jv=new R;var tw=new R,ew=new R;var iw=new R,nw=new R;new R;new R;var sw=new R,rw=new R;var ow=new R,aw=new R,oc=class extends Lo{constructor(t,e,i){super(t,e,-i,i),this.ri=new R,this.rj=new R,this.t=new R}computeB(t){this.a;let e=this.b;this.bi,this.bj;let i=this.ri,n=this.rj,r=Qv,o=tM,a=this.t;i.cross(a,r),n.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}},Qv=new R,tM=new R,bn=class s{constructor(t,e,i){i=sc.defaults(i,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=i.friction,this.restitution=i.restitution,this.contactEquationStiffness=i.contactEquationStiffness,this.contactEquationRelaxation=i.contactEquationRelaxation,this.frictionEquationStiffness=i.frictionEquationStiffness,this.frictionEquationRelaxation=i.frictionEquationRelaxation}};bn.idCounter=0;var cn=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};cn.idCounter=0;var lw=new R,cw=new R,hw=new R,dw=new R,uw=new R,fw=new R,pw=new R,mw=new R,gw=new R,xw=new R,yw=new R;var _w=new R,vw=new R;new R;new R;new R;var Mw=new R,Sw=new R,bw=new R;new qi;new R;var Ew=new R,Tw=new R,ww=[new R(1,0,0),new R(0,1,0),new R(0,0,1)],Aw=new R;var Rw=new R,Cw=new R,Pw=new R;var Iw=new R,Lw=new R,Nw=new R,Bw=new R;var Dw=new R,Fw=new R,Ow=new R;var No=class extends Tt{constructor(t){if(super({type:Tt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new R);let i=2*t*this.radius*this.radius/5;return e.x=i,e.y=i,e.z=i,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,i,n){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];i[l]=t[l]-r,n[l]=t[l]+r}}};var Uw=new R,zw=new R;var kw=new R,Hw=new R,Gw=new R,Vw=new R,Ww=new R,Xw=new R,qw=new R,Bo=class extends ec{constructor(t,e,i,n){if(t===void 0&&(t=1),e===void 0&&(e=1),i===void 0&&(i=1),n===void 0&&(n=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=n,o=[],a=[],l=[],c=[],h=[],u=Math.cos,d=Math.sin;o.push(new R(-e*d(0),-i*.5,e*u(0))),c.push(0),o.push(new R(-t*d(0),i*.5,t*u(0))),h.push(1);for(let m=0;m<r;m++){let _=2*Math.PI/r*(m+1),g=2*Math.PI/r*(m+.5);m<r-1?(o.push(new R(-e*d(_),-i*.5,e*u(_))),c.push(2*m+2),o.push(new R(-t*d(_),i*.5,t*u(_))),h.push(2*m+3),l.push([2*m,2*m+1,2*m+3,2*m+2])):l.push([2*m,2*m+1,1,0]),(r%2===1||m<r/2)&&a.push(new R(-d(g),0,u(g)))}l.push(c),a.push(new R(0,1,0));let f=[];for(let m=0;m<h.length;m++)f.push(h[h.length-m-1]);l.push(f),super({vertices:o,faces:l,axes:a}),this.type=Tt.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=i,this.numSegments=n}};var ac=class extends Tt{constructor(){super({type:Tt.types.PLANE}),this.worldNormal=new R,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new R),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,i,n){Vn.set(0,0,1),e.vmult(Vn,Vn);let r=Number.MAX_VALUE;i.set(-r,-r,-r),n.set(r,r,r),Vn.x===1?n.x=t.x:Vn.x===-1&&(i.x=t.x),Vn.y===1?n.y=t.y:Vn.y===-1&&(i.y=t.y),Vn.z===1?n.z=t.z:Vn.z===-1&&(i.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Vn=new R;var Yw=new R,Zw=new R,Kw=new R,$w=new R,Jw=new R,jw=new R,Qw=new R,tA=new R,eA=new R;var iA=new R,nA=new Fi;var sA=new R,rA=new Fi,oA=new R,aA=new R,lA=new R,cA=new R,hA=new R,dA=new R,uA=new R,fA=new Fi,pA=new R,mA=new fe,gA=new Fi,gd=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,i=e.indexOf(t);i!==-1&&e.splice(i,1)}removeAllEquations(){this.equations.length=0}},xd=class extends gd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let i=0,n=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,u,d,f,m,_,g;if(a!==0)for(let v=0;v!==c;v++)l[v].updateSolveMassProperties();let x=iM,p=nM,S=eM;x.length=a,p.length=a,S.length=a;for(let v=0;v!==a;v++){let E=o[v];S[v]=0,p[v]=E.computeB(h),x[v]=1/E.computeC()}if(a!==0){for(let b=0;b!==c;b++){let y=l[b],M=y.vlambda,C=y.wlambda;M.set(0,0,0),C.set(0,0,0)}for(i=0;i!==n;i++){m=0;for(let b=0;b!==a;b++){let y=o[b];u=p[b],d=x[b],g=S[b],_=y.computeGWlambda(),f=d*(u-_-y.eps*g),g+f<y.minForce?f=y.minForce-g:g+f>y.maxForce&&(f=y.maxForce-g),S[b]+=f,m+=f>0?f:-f,y.addToWlambda(f)}if(m*m<r)break}for(let b=0;b!==c;b++){let y=l[b],M=y.velocity,C=y.angularVelocity;y.vlambda.vmul(y.linearFactor,y.vlambda),M.vadd(y.vlambda,M),y.wlambda.vmul(y.angularFactor,y.wlambda),C.vadd(y.wlambda,C)}let v=o.length,E=1/h;for(;v--;)o[v].multiplier=S[v]*E}return i}},eM=[],iM=[],nM=[];var xA=qt.STATIC;var yd=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},_d=class extends yd{constructor(){super(...arguments),this.type=R}constructObject(){return new R}},Ce={sphereSphere:Tt.types.SPHERE,spherePlane:Tt.types.SPHERE|Tt.types.PLANE,boxBox:Tt.types.BOX|Tt.types.BOX,sphereBox:Tt.types.SPHERE|Tt.types.BOX,planeBox:Tt.types.PLANE|Tt.types.BOX,convexConvex:Tt.types.CONVEXPOLYHEDRON,sphereConvex:Tt.types.SPHERE|Tt.types.CONVEXPOLYHEDRON,planeConvex:Tt.types.PLANE|Tt.types.CONVEXPOLYHEDRON,boxConvex:Tt.types.BOX|Tt.types.CONVEXPOLYHEDRON,sphereHeightfield:Tt.types.SPHERE|Tt.types.HEIGHTFIELD,boxHeightfield:Tt.types.BOX|Tt.types.HEIGHTFIELD,convexHeightfield:Tt.types.CONVEXPOLYHEDRON|Tt.types.HEIGHTFIELD,sphereParticle:Tt.types.PARTICLE|Tt.types.SPHERE,planeParticle:Tt.types.PLANE|Tt.types.PARTICLE,boxParticle:Tt.types.BOX|Tt.types.PARTICLE,convexParticle:Tt.types.PARTICLE|Tt.types.CONVEXPOLYHEDRON,cylinderCylinder:Tt.types.CYLINDER,sphereCylinder:Tt.types.SPHERE|Tt.types.CYLINDER,planeCylinder:Tt.types.PLANE|Tt.types.CYLINDER,boxCylinder:Tt.types.BOX|Tt.types.CYLINDER,convexCylinder:Tt.types.CONVEXPOLYHEDRON|Tt.types.CYLINDER,heightfieldCylinder:Tt.types.HEIGHTFIELD|Tt.types.CYLINDER,particleCylinder:Tt.types.PARTICLE|Tt.types.CYLINDER,sphereTrimesh:Tt.types.SPHERE|Tt.types.TRIMESH,planeTrimesh:Tt.types.PLANE|Tt.types.TRIMESH},vd=class{get[Ce.sphereSphere](){return this.sphereSphere}get[Ce.spherePlane](){return this.spherePlane}get[Ce.boxBox](){return this.boxBox}get[Ce.sphereBox](){return this.sphereBox}get[Ce.planeBox](){return this.planeBox}get[Ce.convexConvex](){return this.convexConvex}get[Ce.sphereConvex](){return this.sphereConvex}get[Ce.planeConvex](){return this.planeConvex}get[Ce.boxConvex](){return this.boxConvex}get[Ce.sphereHeightfield](){return this.sphereHeightfield}get[Ce.boxHeightfield](){return this.boxHeightfield}get[Ce.convexHeightfield](){return this.convexHeightfield}get[Ce.sphereParticle](){return this.sphereParticle}get[Ce.planeParticle](){return this.planeParticle}get[Ce.boxParticle](){return this.boxParticle}get[Ce.convexParticle](){return this.convexParticle}get[Ce.cylinderCylinder](){return this.convexConvex}get[Ce.sphereCylinder](){return this.sphereConvex}get[Ce.planeCylinder](){return this.planeConvex}get[Ce.boxCylinder](){return this.boxConvex}get[Ce.convexCylinder](){return this.convexConvex}get[Ce.heightfieldCylinder](){return this.heightfieldCylinder}get[Ce.particleCylinder](){return this.particleCylinder}get[Ce.sphereTrimesh](){return this.sphereTrimesh}get[Ce.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new _d,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,i,n,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new md(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&i.collisionResponse&&n.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=i.material||t.material,h=n.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||i,a.sj=o||n,a}createFrictionEquationsFromContact(t,e){let i=t.bi,n=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||i.material,u=o.material||n.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let d=c*(a.frictionGravity||a.gravity).length(),f=i.invMass+n.invMass;f>0&&(f=1/f);let m=this.frictionEquationPool,_=m.length?m.pop():new oc(i,n,d*f),g=m.length?m.pop():new oc(i,n,d*f);return _.bi=g.bi=i,_.bj=g.bj=n,_.minForce=g.minForce=-d*f,_.maxForce=g.maxForce=d*f,_.ri.copy(t.ri),_.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(_.t,g.t),_.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),_.enabled=g.enabled=t.enabled,e.push(_,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let i=this.frictionResult[this.frictionResult.length-2],n=this.frictionResult[this.frictionResult.length-1];Os.setZero(),_r.setZero(),vr.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Os.vadd(e.ni,Os),_r.vadd(e.ri,_r),vr.vadd(e.rj,vr)):(Os.vsub(e.ni,Os),_r.vadd(e.rj,_r),vr.vadd(e.ri,vr));let o=1/t;_r.scale(o,i.ri),vr.scale(o,i.rj),n.ri.copy(i.ri),n.rj.copy(i.rj),Os.normalize(),Os.tangents(i.t,n.t)}getContacts(t,e,i,n,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=n,this.frictionResult=o;let l=oM,c=aM,h=sM,u=rM;for(let d=0,f=t.length;d!==f;d++){let m=t[d],_=e[d],g=null;m.material&&_.material&&(g=i.getContactMaterial(m.material,_.material)||null);let x=m.type&qt.KINEMATIC&&_.type&qt.STATIC||m.type&qt.STATIC&&_.type&qt.KINEMATIC||m.type&qt.KINEMATIC&&_.type&qt.KINEMATIC;for(let p=0;p<m.shapes.length;p++){m.quaternion.mult(m.shapeOrientations[p],l),m.quaternion.vmult(m.shapeOffsets[p],h),h.vadd(m.position,h);let S=m.shapes[p];for(let v=0;v<_.shapes.length;v++){_.quaternion.mult(_.shapeOrientations[v],c),_.quaternion.vmult(_.shapeOffsets[v],u),u.vadd(_.position,u);let E=_.shapes[v];if(!(S.collisionFilterMask&E.collisionFilterGroup&&E.collisionFilterMask&S.collisionFilterGroup)||h.distanceTo(u)>S.boundingSphereRadius+E.boundingSphereRadius)continue;let b=null;S.material&&E.material&&(b=i.getContactMaterial(S.material,E.material)||null),this.currentContactMaterial=b||g||i.defaultContactMaterial;let y=S.type|E.type,M=this[y];if(M){let C=!1;S.type<E.type?C=M.call(this,S,E,h,u,l,c,m,_,S,E,x):C=M.call(this,E,S,u,h,c,l,_,m,S,E,x),C&&x&&(i.shapeOverlapKeeper.set(S.id,E.id),i.bodyOverlapKeeper.set(m.id,_.id))}}}}}sphereSphere(t,e,i,n,r,o,a,l,c,h,u){if(u)return i.distanceSquared(n)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,l,t,e,c,h);n.vsub(i,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(i,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(n,d.rj),d.rj.vsub(l.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,i,n,r,o,a,l,c,h,u){let d=this.createContactEquation(a,l,t,e,c,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),i.vsub(n,Jl),d.ni.scale(d.ni.dot(Jl),lp),Jl.vsub(lp,d.rj),-Jl.dot(d.ni)<=t.radius){if(u)return!0;let f=d.ri,m=d.rj;f.vadd(i,f),f.vsub(a.position,f),m.vadd(n,m),m.vsub(l.position,m),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,i,n,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,i,n,r,o,a,l,t,e,u)}sphereBox(t,e,i,n,r,o,a,l,c,h,u){let d=this.v3pool,f=NM;i.vsub(n,jl),e.getSideNormals(f,o);let m=t.radius,_=!1,g=DM,x=FM,p=OM,S=null,v=0,E=0,b=0,y=null;for(let O=0,k=f.length;O!==k&&_===!1;O++){let X=PM;X.copy(f[O]);let W=X.length();X.normalize();let $=jl.dot(X);if($<W+m&&$>0){let j=IM,nt=LM;j.copy(f[(O+1)%3]),nt.copy(f[(O+2)%3]);let Et=j.length(),Z=nt.length();j.normalize(),nt.normalize();let ot=jl.dot(j),_t=jl.dot(nt);if(ot<Et&&ot>-Et&&_t<Z&&_t>-Z){let Pt=Math.abs($-W-m);if((y===null||Pt<y)&&(y=Pt,E=ot,b=_t,S=W,g.copy(X),x.copy(j),p.copy(nt),v++,u))return!0}}}if(v){_=!0;let O=this.createContactEquation(a,l,t,e,c,h);g.scale(-m,O.ri),O.ni.copy(g),O.ni.negate(O.ni),g.scale(S,g),x.scale(E,x),g.vadd(x,g),p.scale(b,p),g.vadd(p,O.rj),O.ri.vadd(i,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(n,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}let M=d.get(),C=BM;for(let O=0;O!==2&&!_;O++)for(let k=0;k!==2&&!_;k++)for(let X=0;X!==2&&!_;X++)if(M.set(0,0,0),O?M.vadd(f[0],M):M.vsub(f[0],M),k?M.vadd(f[1],M):M.vsub(f[1],M),X?M.vadd(f[2],M):M.vsub(f[2],M),n.vadd(M,C),C.vsub(i,C),C.lengthSquared()<m*m){if(u)return!0;_=!0;let W=this.createContactEquation(a,l,t,e,c,h);W.ri.copy(C),W.ri.normalize(),W.ni.copy(W.ri),W.ri.scale(m,W.ri),W.rj.copy(M),W.ri.vadd(i,W.ri),W.ri.vsub(a.position,W.ri),W.rj.vadd(n,W.rj),W.rj.vsub(l.position,W.rj),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult)}d.release(M),M=null;let A=d.get(),L=d.get(),D=d.get(),F=d.get(),P=d.get(),B=f.length;for(let O=0;O!==B&&!_;O++)for(let k=0;k!==B&&!_;k++)if(O%3!==k%3){f[k].cross(f[O],A),A.normalize(),f[O].vadd(f[k],L),D.copy(i),D.vsub(L,D),D.vsub(n,D);let X=D.dot(A);A.scale(X,F);let W=0;for(;W===O%3||W===k%3;)W++;P.copy(i),P.vsub(F,P),P.vsub(L,P),P.vsub(n,P);let $=Math.abs(X),j=P.length();if($<f[W].length()&&j<m){if(u)return!0;_=!0;let nt=this.createContactEquation(a,l,t,e,c,h);L.vadd(F,nt.rj),nt.rj.copy(nt.rj),P.negate(nt.ni),nt.ni.normalize(),nt.ri.copy(nt.rj),nt.ri.vadd(n,nt.ri),nt.ri.vsub(i,nt.ri),nt.ri.normalize(),nt.ri.scale(m,nt.ri),nt.ri.vadd(i,nt.ri),nt.ri.vsub(a.position,nt.ri),nt.rj.vadd(n,nt.rj),nt.rj.vsub(l.position,nt.rj),this.result.push(nt),this.createFrictionEquationsFromContact(nt,this.frictionResult)}}d.release(A,L,D,F,P)}planeBox(t,e,i,n,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,i,n,r,o,a,l,t,e,u)}convexConvex(t,e,i,n,r,o,a,l,c,h,u,d,f){let m=jM;if(!(i.distanceTo(n)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,i,r,n,o,m,d,f)){let _=[],g=QM;t.clipAgainstHull(i,r,e,n,o,m,-100,100,_);let x=0;for(let p=0;p!==_.length;p++){if(u)return!0;let S=this.createContactEquation(a,l,t,e,c,h),v=S.ri,E=S.rj;m.negate(S.ni),_[p].normal.negate(g),g.scale(_[p].depth,g),_[p].point.vadd(g,v),E.copy(_[p].point),v.vsub(i,v),E.vsub(n,E),v.vadd(i,v),v.vsub(a.position,v),E.vadd(n,E),E.vsub(l.position,E),this.result.push(S),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(S,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}}sphereConvex(t,e,i,n,r,o,a,l,c,h,u){let d=this.v3pool;i.vsub(n,UM);let f=e.faceNormals,m=e.faces,_=e.vertices,g=t.radius,x=!1;for(let p=0;p!==_.length;p++){let S=_[p],v=GM;o.vmult(S,v),n.vadd(v,v);let E=HM;if(v.vsub(i,E),E.lengthSquared()<g*g){if(u)return!0;x=!0;let b=this.createContactEquation(a,l,t,e,c,h);b.ri.copy(E),b.ri.normalize(),b.ni.copy(b.ri),b.ri.scale(g,b.ri),v.vsub(n,b.rj),b.ri.vadd(i,b.ri),b.ri.vsub(a.position,b.ri),b.rj.vadd(n,b.rj),b.rj.vsub(l.position,b.rj),this.result.push(b),this.createFrictionEquationsFromContact(b,this.frictionResult);return}}for(let p=0,S=m.length;p!==S&&x===!1;p++){let v=f[p],E=m[p],b=VM;o.vmult(v,b);let y=WM;o.vmult(_[E[0]],y),y.vadd(n,y);let M=XM;b.scale(-g,M),i.vadd(M,M);let C=qM;M.vsub(y,C);let A=C.dot(b),L=YM;if(i.vsub(y,L),A<0&&L.dot(b)>0){let D=[];for(let F=0,P=E.length;F!==P;F++){let B=d.get();o.vmult(_[E[F]],B),n.vadd(B,B),D.push(B)}if(CM(D,b,i)){if(u)return!0;x=!0;let F=this.createContactEquation(a,l,t,e,c,h);b.scale(-g,F.ri),b.negate(F.ni);let P=d.get();b.scale(-A,P);let B=d.get();b.scale(-g,B),i.vsub(n,F.rj),F.rj.vadd(B,F.rj),F.rj.vadd(P,F.rj),F.rj.vadd(n,F.rj),F.rj.vsub(l.position,F.rj),F.ri.vadd(i,F.ri),F.ri.vsub(a.position,F.ri),d.release(P),d.release(B),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult);for(let O=0,k=D.length;O!==k;O++)d.release(D[O]);return}else for(let F=0;F!==E.length;F++){let P=d.get(),B=d.get();o.vmult(_[E[(F+1)%E.length]],P),o.vmult(_[E[(F+2)%E.length]],B),n.vadd(P,P),n.vadd(B,B);let O=zM;B.vsub(P,O);let k=kM;O.unit(k);let X=d.get(),W=d.get();i.vsub(P,W);let $=W.dot(k);k.scale($,X),X.vadd(P,X);let j=d.get();if(X.vsub(i,j),$>0&&$*$<O.lengthSquared()&&j.lengthSquared()<g*g){if(u)return!0;let nt=this.createContactEquation(a,l,t,e,c,h);X.vsub(n,nt.rj),X.vsub(i,nt.ni),nt.ni.normalize(),nt.ni.scale(g,nt.ri),nt.rj.vadd(n,nt.rj),nt.rj.vsub(l.position,nt.rj),nt.ri.vadd(i,nt.ri),nt.ri.vsub(a.position,nt.ri),this.result.push(nt),this.createFrictionEquationsFromContact(nt,this.frictionResult);for(let Et=0,Z=D.length;Et!==Z;Et++)d.release(D[Et]);d.release(P),d.release(B),d.release(X),d.release(j),d.release(W);return}d.release(P),d.release(B),d.release(X),d.release(j),d.release(W)}for(let F=0,P=D.length;F!==P;F++)d.release(D[F])}}}planeConvex(t,e,i,n,r,o,a,l,c,h,u){let d=ZM,f=KM;f.set(0,0,1),r.vmult(f,f);let m=0,_=$M;for(let g=0;g!==e.vertices.length;g++)if(d.copy(e.vertices[g]),o.vmult(d,d),n.vadd(d,d),d.vsub(i,_),f.dot(_)<=0){if(u)return!0;let p=this.createContactEquation(a,l,t,e,c,h),S=JM;f.scale(f.dot(_),S),d.vsub(S,S),S.vsub(i,p.ri),p.ni.copy(f),d.vsub(n,p.rj),p.ri.vadd(i,p.ri),p.ri.vsub(a.position,p.ri),p.rj.vadd(n,p.rj),p.rj.vsub(l.position,p.rj),this.result.push(p),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(p,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,i,n,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,i,n,r,o,a,l,t,e,u)}sphereHeightfield(t,e,i,n,r,o,a,l,c,h,u){let d=e.data,f=t.radius,m=e.elementSize,_=dS,g=hS;fe.pointToLocalFrame(n,o,i,g);let x=Math.floor((g.x-f)/m)-1,p=Math.ceil((g.x+f)/m)+1,S=Math.floor((g.y-f)/m)-1,v=Math.ceil((g.y+f)/m)+1;if(p<0||v<0||x>d.length||S>d[0].length)return;x<0&&(x=0),p<0&&(p=0),S<0&&(S=0),v<0&&(v=0),x>=d.length&&(x=d.length-1),p>=d.length&&(p=d.length-1),v>=d[0].length&&(v=d[0].length-1),S>=d[0].length&&(S=d[0].length-1);let E=[];e.getRectMinMax(x,S,p,v,E);let b=E[0],y=E[1];if(g.z-f>y||g.z+f<b)return;let M=this.result;for(let C=x;C<p;C++)for(let A=S;A<v;A++){let L=M.length,D=!1;if(e.getConvexTrianglePillar(C,A,!1),fe.pointToWorldFrame(n,o,e.pillarOffset,_),i.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.sphereConvex(t,e.pillarConvex,i,_,r,o,a,l,t,e,u)),u&&D||(e.getConvexTrianglePillar(C,A,!0),fe.pointToWorldFrame(n,o,e.pillarOffset,_),i.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.sphereConvex(t,e.pillarConvex,i,_,r,o,a,l,t,e,u)),u&&D))return!0;if(M.length-L>2)return}}boxHeightfield(t,e,i,n,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,i,n,r,o,a,l,t,e,u)}convexHeightfield(t,e,i,n,r,o,a,l,c,h,u){let d=e.data,f=e.elementSize,m=t.boundingSphereRadius,_=lS,g=cS,x=aS;fe.pointToLocalFrame(n,o,i,x);let p=Math.floor((x.x-m)/f)-1,S=Math.ceil((x.x+m)/f)+1,v=Math.floor((x.y-m)/f)-1,E=Math.ceil((x.y+m)/f)+1;if(S<0||E<0||p>d.length||v>d[0].length)return;p<0&&(p=0),S<0&&(S=0),v<0&&(v=0),E<0&&(E=0),p>=d.length&&(p=d.length-1),S>=d.length&&(S=d.length-1),E>=d[0].length&&(E=d[0].length-1),v>=d[0].length&&(v=d[0].length-1);let b=[];e.getRectMinMax(p,v,S,E,b);let y=b[0],M=b[1];if(!(x.z-m>M||x.z+m<y))for(let C=p;C<S;C++)for(let A=v;A<E;A++){let L=!1;if(e.getConvexTrianglePillar(C,A,!1),fe.pointToWorldFrame(n,o,e.pillarOffset,_),i.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,i,_,r,o,a,l,null,null,u,g,null)),u&&L||(e.getConvexTrianglePillar(C,A,!0),fe.pointToWorldFrame(n,o,e.pillarOffset,_),i.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,i,_,r,o,a,l,null,null,u,g,null)),u&&L))return!0}}sphereParticle(t,e,i,n,r,o,a,l,c,h,u){let d=nS;if(d.set(0,0,1),n.vsub(i,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;let m=this.createContactEquation(l,a,e,t,c,h);d.normalize(),m.rj.copy(d),m.rj.scale(t.radius,m.rj),m.ni.copy(d),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,i,n,r,o,a,l,c,h,u){let d=tS;d.set(0,0,1),a.quaternion.vmult(d,d);let f=eS;if(n.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;let _=this.createContactEquation(l,a,e,t,c,h);_.ni.copy(d),_.ni.negate(_.ni),_.ri.set(0,0,0);let g=iS;d.scale(d.dot(n),g),n.vsub(g,g),_.rj.copy(g),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}boxParticle(t,e,i,n,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,i,n,r,o,a,l,t,e,u)}convexParticle(t,e,i,n,r,o,a,l,c,h,u){let d=-1,f=rS,m=oS,_=null,g=sS;if(g.copy(n),g.vsub(i,g),r.conjugate(cp),cp.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(i,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let x=0,p=t.faces.length;x!==p;x++){let S=[t.worldVertices[t.faces[x][0]]],v=t.worldFaceNormals[x];n.vsub(S[0],hp);let E=-v.dot(hp);if(_===null||Math.abs(E)<Math.abs(_)){if(u)return!0;_=E,d=x,f.copy(v)}}if(d!==-1){let x=this.createContactEquation(l,a,e,t,c,h);f.scale(_,m),m.vadd(n,m),m.vsub(i,m),x.rj.copy(m),f.negate(x.ni),x.ri.set(0,0,0);let p=x.ri,S=x.rj;p.vadd(n,p),p.vsub(l.position,p),S.vadd(i,S),S.vsub(a.position,S),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,i,n,r,o,a,l,c,h,u){return this.convexHeightfield(e,t,n,i,o,r,l,a,c,h,u)}particleCylinder(t,e,i,n,r,o,a,l,c,h,u){return this.convexParticle(e,t,n,i,o,r,l,a,c,h,u)}sphereTrimesh(t,e,i,n,r,o,a,l,c,h,u){let d=mM,f=gM,m=xM,_=yM,g=_M,x=vM,p=EM,S=pM,v=uM,E=TM;fe.pointToLocalFrame(n,o,i,g);let b=t.radius;p.lowerBound.set(g.x-b,g.y-b,g.z-b),p.upperBound.set(g.x+b,g.y+b,g.z+b),e.getTrianglesInAABB(p,E);let y=fM,M=t.radius*t.radius;for(let F=0;F<E.length;F++)for(let P=0;P<3;P++)if(e.getVertex(e.indices[E[F]*3+P],y),y.vsub(g,v),v.lengthSquared()<=M){if(S.copy(y),fe.pointToWorldFrame(n,o,S,y),y.vsub(i,v),u)return!0;let B=this.createContactEquation(a,l,t,e,c,h);B.ni.copy(v),B.ni.normalize(),B.ri.copy(B.ni),B.ri.scale(t.radius,B.ri),B.ri.vadd(i,B.ri),B.ri.vsub(a.position,B.ri),B.rj.copy(y),B.rj.vsub(l.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}for(let F=0;F<E.length;F++)for(let P=0;P<3;P++){e.getVertex(e.indices[E[F]*3+P],d),e.getVertex(e.indices[E[F]*3+(P+1)%3],f),f.vsub(d,m),g.vsub(f,x);let B=x.dot(m);g.vsub(d,x);let O=x.dot(m);if(O>0&&B<0&&(g.vsub(d,x),_.copy(m),_.normalize(),O=x.dot(_),_.scale(O,x),x.vadd(d,x),x.distanceTo(g)<t.radius)){if(u)return!0;let X=this.createContactEquation(a,l,t,e,c,h);x.vsub(g,X.ni),X.ni.normalize(),X.ni.scale(t.radius,X.ri),X.ri.vadd(i,X.ri),X.ri.vsub(a.position,X.ri),fe.pointToWorldFrame(n,o,x,x),x.vsub(l.position,X.rj),fe.vectorToWorldFrame(o,X.ni,X.ni),fe.vectorToWorldFrame(o,X.ri,X.ri),this.result.push(X),this.createFrictionEquationsFromContact(X,this.frictionResult)}}let C=MM,A=SM,L=bM,D=dM;for(let F=0,P=E.length;F!==P;F++){e.getTriangleVertices(E[F],C,A,L),e.getNormal(E[F],D),g.vsub(C,x);let B=x.dot(D);if(D.scale(B,x),g.vsub(x,x),B=x.distanceTo(g),qi.pointInTriangle(x,C,A,L)&&B<t.radius){if(u)return!0;let O=this.createContactEquation(a,l,t,e,c,h);x.vsub(g,O.ni),O.ni.normalize(),O.ni.scale(t.radius,O.ri),O.ri.vadd(i,O.ri),O.ri.vsub(a.position,O.ri),fe.pointToWorldFrame(n,o,x,x),x.vsub(l.position,O.rj),fe.vectorToWorldFrame(o,O.ni,O.ni),fe.vectorToWorldFrame(o,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}E.length=0}planeTrimesh(t,e,i,n,r,o,a,l,c,h,u){let d=new R,f=lM;f.set(0,0,1),r.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,d);let _=new R;_.copy(d),fe.pointToWorldFrame(n,o,_,d);let g=cM;if(d.vsub(i,g),f.dot(g)<=0){if(u)return!0;let p=this.createContactEquation(a,l,t,e,c,h);p.ni.copy(f);let S=hM;f.scale(g.dot(f),S),d.vsub(S,S),p.ri.copy(S),p.ri.vsub(a.position,p.ri),p.rj.copy(d),p.rj.vsub(l.position,p.rj),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}}},Os=new R,_r=new R,vr=new R,sM=new R,rM=new R,oM=new Mi,aM=new Mi,lM=new R,cM=new R,hM=new R,dM=new R,uM=new R;new R;var fM=new R,pM=new R,mM=new R,gM=new R,xM=new R,yM=new R,_M=new R,vM=new R,MM=new R,SM=new R,bM=new R,EM=new Fi,TM=[],Jl=new R,lp=new R,wM=new R,AM=new R,RM=new R;function CM(s,t,e){let i=null,n=s.length;for(let r=0;r!==n;r++){let o=s[r],a=wM;s[(r+1)%n].vsub(o,a);let l=AM;a.cross(t,l);let c=RM;e.vsub(o,c);let h=l.dot(c);if(i===null||h>0&&i===!0||h<=0&&i===!1){i===null&&(i=h>0);continue}else return!1}return!0}var jl=new R,PM=new R,IM=new R,LM=new R,NM=[new R,new R,new R,new R,new R,new R],BM=new R,DM=new R,FM=new R,OM=new R,UM=new R,zM=new R,kM=new R,HM=new R,GM=new R,VM=new R,WM=new R,XM=new R,qM=new R,YM=new R;new R;new R;var ZM=new R,KM=new R,$M=new R,JM=new R,jM=new R,QM=new R,tS=new R,eS=new R,iS=new R,nS=new R,cp=new Mi,sS=new R;new R;var rS=new R,hp=new R,oS=new R,aS=new R,lS=new R,cS=[0],hS=new R,dS=new R,lc=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let i=e;e=t,t=i}return t<<16|e}set(t,e){let i=this.getKey(t,e),n=this.current,r=0;for(;i>n[r];)r++;if(i!==n[r]){for(let o=n.length-1;o>=r;o--)n[o+1]=n[o];n[r]=i}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let i=this.current,n=this.previous,r=i.length,o=n.length,a=0;for(let l=0;l<r;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=h===n[a],c||dp(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=i[a]===h,c||dp(e,h)}}};function dp(s,t){s.push((t&4294901760)>>16,t&65535)}var dd=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,Md=class{constructor(){this.data={keys:[]}}get(t,e){let i=dd(t,e);return this.data[i]}set(t,e,i){let n=dd(t,e);this.get(t,e)||this.data.keys.push(n),this.data[n]=i}delete(t,e){let i=dd(t,e),n=this.data.keys.indexOf(i);n!==-1&&this.data.keys.splice(n,1),delete this.data[i]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let i=e.pop();delete t[i]}}},cc=class extends tc{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new R,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new R,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new fd,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new xd,this.constraints=[],this.narrowphase=new vd(this),this.collisionMatrix=new Ql,this.collisionMatrixPrevious=new Ql,this.bodyOverlapKeeper=new lc,this.shapeOverlapKeeper=new lc,this.contactmaterials=[],this.contactMaterialTable=new Md,this.defaultMaterial=new cn("default"),this.defaultContactMaterial=new bn(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,i){i instanceof Mr?this.raycastClosest(t,e,{skipBackfaces:!0},i):this.raycastAll(t,e,{skipBackfaces:!0},i)}raycastAll(t,e,i,n){return i===void 0&&(i={}),i.mode=qi.ALL,i.from=t,i.to=e,i.callback=n,ud.intersectWorld(this,i)}raycastAny(t,e,i,n){return i===void 0&&(i={}),i.mode=qi.ANY,i.from=t,i.to=e,i.result=n,ud.intersectWorld(this,i)}raycastClosest(t,e,i,n){return i===void 0&&(i={}),i.mode=qi.CLOSEST,i.from=t,i.to=e,i.result=n,ud.intersectWorld(this,i)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof qt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,i=this.bodies,n=i.indexOf(t);if(n!==-1){i.splice(n,1);for(let r=0;r!==i.length;r++)i[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let i=0;i<e.length;i++){let n=e[i].shapes;for(let r=0;r<n.length;r++){let o=n[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let i=Ze.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let n=i-this.lastCallTime;this.step(t,n,e)}this.lastCallTime=i}step(t,e,i){if(i===void 0&&(i=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let n=Ze.now(),r=0;for(;this.accumulator>=t&&r<i&&(this.internalStep(t),this.accumulator-=t,r++,!(Ze.now()-n>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,i=gS,n=xS,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=qt.DYNAMIC,d=-1/0,f=this.constraints,m=mS;l.length();let _=l.x,g=l.y,x=l.z,p=0;for(c&&(d=Ze.now()),p=0;p!==r;p++){let F=o[p];if(F.type===u){let P=F.force,B=F.mass;P.x+=B*_,P.y+=B*g,P.z+=B*x}}for(let F=0,P=this.subsystems.length;F!==P;F++)this.subsystems[F].update();c&&(d=Ze.now()),i.length=0,n.length=0,this.broadphase.collisionPairs(this,i,n),c&&(h.broadphase=Ze.now()-d);let S=f.length;for(p=0;p!==S;p++){let F=f[p];if(!F.collideConnected)for(let P=i.length-1;P>=0;P-=1)(F.bodyA===i[P]&&F.bodyB===n[P]||F.bodyB===i[P]&&F.bodyA===n[P])&&(i.splice(P,1),n.splice(P,1))}this.collisionMatrixTick(),c&&(d=Ze.now());let v=pS,E=e.length;for(p=0;p!==E;p++)v.push(e[p]);e.length=0;let b=this.frictionEquations.length;for(p=0;p!==b;p++)m.push(this.frictionEquations[p]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(i,n,this,e,v,this.frictionEquations,m),c&&(h.narrowphase=Ze.now()-d),c&&(d=Ze.now()),p=0;p<this.frictionEquations.length;p++)a.addEquation(this.frictionEquations[p]);let y=e.length;for(let F=0;F!==y;F++){let P=e[F],B=P.bi,O=P.bj,k=P.si,X=P.sj,W;if(B.material&&O.material?W=this.getContactMaterial(B.material,O.material)||this.defaultContactMaterial:W=this.defaultContactMaterial,W.friction,B.material&&O.material&&(B.material.friction>=0&&O.material.friction>=0&&B.material.friction*O.material.friction,B.material.restitution>=0&&O.material.restitution>=0&&(P.restitution=B.material.restitution*O.material.restitution)),a.addEquation(P),B.allowSleep&&B.type===qt.DYNAMIC&&B.sleepState===qt.SLEEPING&&O.sleepState===qt.AWAKE&&O.type!==qt.STATIC){let $=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),j=O.sleepSpeedLimit**2;$>=j*2&&(B.wakeUpAfterNarrowphase=!0)}if(O.allowSleep&&O.type===qt.DYNAMIC&&O.sleepState===qt.SLEEPING&&B.sleepState===qt.AWAKE&&B.type!==qt.STATIC){let $=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),j=B.sleepSpeedLimit**2;$>=j*2&&(O.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(B,O,!0),this.collisionMatrixPrevious.get(B,O)||(Co.body=O,Co.contact=P,B.dispatchEvent(Co),Co.body=B,O.dispatchEvent(Co)),this.bodyOverlapKeeper.set(B.id,O.id),this.shapeOverlapKeeper.set(k.id,X.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Ze.now()-d,d=Ze.now()),p=0;p!==r;p++){let F=o[p];F.wakeUpAfterNarrowphase&&(F.wakeUp(),F.wakeUpAfterNarrowphase=!1)}for(S=f.length,p=0;p!==S;p++){let F=f[p];F.update();for(let P=0,B=F.equations.length;P!==B;P++){let O=F.equations[P];a.addEquation(O)}}a.solve(t,this),c&&(h.solve=Ze.now()-d),a.removeAllEquations();let M=Math.pow;for(p=0;p!==r;p++){let F=o[p];if(F.type&u){let P=M(1-F.linearDamping,t),B=F.velocity;B.scale(P,B);let O=F.angularVelocity;if(O){let k=M(1-F.angularDamping,t);O.scale(k,O)}}}this.dispatchEvent(fS),c&&(d=Ze.now());let A=this.stepnumber%(this.quatNormalizeSkip+1)===0,L=this.quatNormalizeFast;for(p=0;p!==r;p++)o[p].integrate(t,A,L);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Ze.now()-d),this.stepnumber+=1,this.dispatchEvent(uS);let D=!0;if(this.allowSleep)for(D=!1,p=0;p!==r;p++){let F=o[p];F.sleepTick(this.time),F.sleepState!==qt.SLEEPING&&(D=!0)}this.hasActiveBodies=D}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Wn,Xn),t){for(let r=0,o=Wn.length;r<o;r+=2)Po.bodyA=this.getBodyById(Wn[r]),Po.bodyB=this.getBodyById(Wn[r+1]),this.dispatchEvent(Po);Po.bodyA=Po.bodyB=null}if(e){for(let r=0,o=Xn.length;r<o;r+=2)Io.bodyA=this.getBodyById(Xn[r]),Io.bodyB=this.getBodyById(Xn[r+1]),this.dispatchEvent(Io);Io.bodyA=Io.bodyB=null}Wn.length=Xn.length=0;let i=this.hasAnyEventListener("beginShapeContact"),n=this.hasAnyEventListener("endShapeContact");if((i||n)&&this.shapeOverlapKeeper.getDiff(Wn,Xn),i){for(let r=0,o=Wn.length;r<o;r+=2){let a=this.getShapeById(Wn[r]),l=this.getShapeById(Wn[r+1]);qn.shapeA=a,qn.shapeB=l,a&&(qn.bodyA=a.body),l&&(qn.bodyB=l.body),this.dispatchEvent(qn)}qn.bodyA=qn.bodyB=qn.shapeA=qn.shapeB=null}if(n){for(let r=0,o=Xn.length;r<o;r+=2){let a=this.getShapeById(Xn[r]),l=this.getShapeById(Xn[r+1]);Yn.shapeA=a,Yn.shapeB=l,a&&(Yn.bodyA=a.body),l&&(Yn.bodyB=l.body),this.dispatchEvent(Yn)}Yn.bodyA=Yn.bodyB=Yn.shapeA=Yn.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let i=0;i!==e;i++){let n=t[i];n.force,n.torque,n.force.set(0,0,0),n.torque.set(0,0,0)}}};new Fi;var ud=new qi,Ze=globalThis.performance||{};if(!Ze.now){let s=Date.now();Ze.timing&&Ze.timing.navigationStart&&(s=Ze.timing.navigationStart),Ze.now=()=>Date.now()-s}new R;var uS={type:"postStep"},fS={type:"preStep"},Co={type:qt.COLLIDE_EVENT_NAME,body:null,contact:null},pS=[],mS=[],gS=[],xS=[],Wn=[],Xn=[],Po={type:"beginContact",bodyA:null,bodyB:null},Io={type:"endContact",bodyA:null,bodyB:null},qn={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Yn={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var rt={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},En=27.5,Sr=5.6,_p=-12.5,_S=.08,vS=.23,Ad=.27,MS=18,ys=1,_s=2,hc=4,Td=8,vp=1/120,SS=4,Mp=.45,bS=.1,ES=.18,TS=.15,wS=3.2,wd=-20,br={turf:{friction:.38,restitution:.62},post:{friction:.1,restitution:.85},net:{friction:.8,restitution:.12},defender:{friction:.3,restitution:.55},gk:{friction:.35,restitution:.55}};function vs(s,t,e){return Math.max(t,Math.min(e,s))}var dc=class{constructor(){this.world=new cc,this.world.broadphase=new nc(this.world),this.world.gravity.set(0,_p,0),this.world.allowSleep=!1,this.world.solver.iterations=10,this.modifiers={gravityScale:1,frictionScale:1,restitutionScale:1,curveScale:1},this.materials={ball:new cn("ball"),turf:new cn("turf"),post:new cn("post"),net:new cn("net"),defender:new cn("defender"),gk:new cn("gk")},this.contactMaterials={turf:new bn(this.materials.ball,this.materials.turf,{...br.turf}),post:new bn(this.materials.ball,this.materials.post,{...br.post}),net:new bn(this.materials.ball,this.materials.net,{...br.net}),defender:new bn(this.materials.ball,this.materials.defender,{...br.defender}),gk:new bn(this.materials.ball,this.materials.gk,{...br.gk})};for(let t of Object.values(this.contactMaterials))this.world.addContactMaterial(t);this.world.defaultContactMaterial.friction=.35,this.world.defaultContactMaterial.restitution=.5,this.inFlight=!1,this.hitPost=!1,this.resolved=!1,this.shotCurve=0,this.shotAimOffset=0,this.shotDistance=0,this.shotContactGrade=null,this.shotSpeed=En,this.shotLoft=Sr,this.shotImpact=null,this.feverBoost=!1,this.flightTime=0,this._simTime=0,this._lastPostTime=-1,this._pendingEvents=[],this.defenderBodies=new Map,this.gkBody=null,this._gkDims={width:1.35,height:2,depth:.95},this._buildEnvironment(),this._buildBall(),this._buildGoalkeeper(),this._onPreStep=()=>this._applyMagnusForce(),this.world.addEventListener("preStep",this._onPreStep),this.resetRun([])}_buildEnvironment(){let t=new qt({mass:0,material:this.materials.turf,collisionFilterGroup:_s,collisionFilterMask:ys});t.addShape(new ac),t.quaternion.setFromEuler(-Math.PI/2,0,0),t.userData={role:"turf"},this.world.addBody(t);let e=new Bo(rt.postRadius,rt.postRadius,rt.goalHeight,12),i=(u,d,f,m,_)=>{let g=new qt({mass:0,material:this.materials.post,collisionFilterGroup:_s,collisionFilterMask:ys});return g.addShape(m),g.position.set(u,d,f),_&&g.quaternion.setFromEuler(_[0],_[1],_[2]),g.userData={role:"post"},this.world.addBody(g),g};i(-rt.halfGoalWidth,rt.goalHeight/2,rt.goalZ,e),i(rt.halfGoalWidth,rt.goalHeight/2,rt.goalZ,e);let n=new Bo(rt.postRadius,rt.postRadius,rt.halfGoalWidth*2,12);i(0,rt.goalHeight,rt.goalZ,n,[0,0,Math.PI/2]);let r=new No(rt.postRadius);i(-rt.halfGoalWidth,rt.goalHeight,rt.goalZ,r),i(rt.halfGoalWidth,rt.goalHeight,rt.goalZ,r);let o=.125,a=(u,d,f,m,_,g)=>{let x=new qt({mass:0,material:this.materials.net,collisionFilterGroup:_s,collisionFilterMask:ys});x.addShape(new Zn(new R(u,d,f))),x.position.set(m,_,g),x.userData={role:"net"},this.world.addBody(x)};a(rt.halfGoalWidth+o*2,rt.goalHeight/2+o,o,0,rt.goalHeight/2,rt.goalZ-rt.goalDepth-o),a(rt.halfGoalWidth+o*2,o,rt.goalDepth/2+o,0,rt.goalHeight+o,rt.goalZ-rt.goalDepth/2),a(o,rt.goalHeight/2+o,rt.goalDepth/2+o,-rt.halfGoalWidth-o,rt.goalHeight/2,rt.goalZ-rt.goalDepth/2),a(o,rt.goalHeight/2+o,rt.goalDepth/2+o,rt.halfGoalWidth+o,rt.goalHeight/2,rt.goalZ-rt.goalDepth/2);let l=.4,c=(u,d,f,m,_,g)=>{let x=new qt({mass:0,material:this.materials.turf,collisionFilterGroup:_s,collisionFilterMask:ys});x.addShape(new Zn(new R(u,d,f))),x.position.set(m,_,g),x.userData={role:"board"},this.world.addBody(x)},h=Math.max(Math.abs(rt.startZ),Math.abs(rt.goalZ))+7;c(l,1.5,h,-rt.halfWidth-l,1.5,0),c(l,1.5,h,rt.halfWidth+l,1.5,0),c(rt.halfWidth+l*2,4,l,0,4,rt.goalZ-6-l),c(rt.halfWidth+l*2,2,l,0,2,rt.startZ+6+l)}_buildBall(){this.ballBody=new qt({mass:Mp,material:this.materials.ball,linearDamping:bS,angularDamping:ES,collisionFilterGroup:ys,collisionFilterMask:_s}),this.ballBody.addShape(new No(rt.ballRadius)),this.ballBody.userData={role:"ball"},this.world.addBody(this.ballBody),this.ballBody.addEventListener("collide",t=>this._handleBallCollide(t))}_buildGoalkeeper(){let{width:t,height:e,depth:i}=this._gkDims;this.gkBody=new qt({mass:0,type:qt.KINEMATIC,material:this.materials.gk,collisionFilterGroup:0,collisionFilterMask:0}),this.gkBody.addShape(new Zn(new R(t/2,e/2,i/2))),this.gkBody.position.set(0,wd,0),this.gkBody.userData={role:"gk"},this.world.addBody(this.gkBody)}_replaceBoxShape(t,e,i,n){for(;t.shapes.length>0;)t.removeShape(t.shapes[0]);t.addShape(new Zn(new R(e/2,i/2,n/2))),t.updateBoundingRadius()}_handleBallCollide(t){let e=t.body,i=e?.userData?.role;if(i){if(i==="post"){if(this._simTime-this._lastPostTime>=TS){this._lastPostTime=this._simTime,this.hitPost=!0;let n=t.contact?Math.abs(t.contact.getImpactVelocityAlongNormal()):0,r=Math.max(n,this.ballBody.velocity.length());this._pendingEvents.push({type:"post",speed:r})}return}!this.inFlight||this.resolved||(i==="defender"?(this.resolved=!0,this._pendingEvents.push({type:"blocked",defenderId:e.userData.defenderId})):i==="gk"&&(this.resolved=!0,this._pendingEvents.push({type:"saved"})))}}_applyMagnusForce(){if(!this.inFlight||this.resolved||this.ballBody.position.y<=rt.ballRadius+.05||Math.abs(this.shotCurve)<=.01)return;let t=this.ballBody.velocity.x,e=this.ballBody.velocity.z,i=Math.hypot(t,e);if(i<.5)return;let n=-e/i,r=t/i,o=this.shotCurve*MS*(this.feverBoost?1.35:1)*Math.min(1.3,i/En)*Mp*this.modifiers.curveScale;this.ballBody.force.x+=n*o,this.ballBody.force.z+=r*o}_computeMissCm(t,e){let i=Math.max(0,Math.abs(t)-rt.halfGoalWidth),n=Math.max(0,e-rt.goalHeight);return Math.max(1,Math.round(Math.hypot(i,n)*100))}setModifiers({gravityScale:t=1,frictionScale:e=1,restitutionScale:i=1,curveScale:n=1}={}){this.modifiers={gravityScale:t,frictionScale:e,restitutionScale:i,curveScale:n},this.world.gravity.set(0,_p*t,0);for(let[r,o]of Object.entries(this.contactMaterials)){let a=br[r];o.friction=Math.max(0,a.friction*e),o.restitution=vs(a.restitution*i,0,.98)}}resetRun(t=[]){for(let e of this.defenderBodies.values())this.world.removeBody(e.body);this.defenderBodies.clear();for(let e of t)this.syncDefenderBody(e.id,e.x??0,e.z??0,e.radius??.62,e.height??1.85,e.active!==!1,e.baseY??0);this.gkBody.position.set(0,wd,0),this.gkBody.velocity.set(0,0,0),this.gkBody.collisionFilterGroup=0,this.gkBody.collisionFilterMask=0,this.gkBody.updateAABB(),this.ballBody.position.set(0,rt.ballRadius,rt.startZ-1.2),this.ballBody.velocity.set(0,0,0),this.ballBody.angularVelocity.set(0,0,0),this.ballBody.force.set(0,0,0),this.ballBody.torque.set(0,0,0),this.ballBody.quaternion.set(0,0,0,1),this.ballBody.collisionFilterMask=_s,this.ballBody.updateAABB(),this.ballBody.wakeUp(),this.inFlight=!1,this.hitPost=!1,this.resolved=!1,this.shotCurve=0,this.shotAimOffset=0,this.shotDistance=0,this.shotContactGrade=null,this.shotSpeed=En,this.shotLoft=Sr,this.shotImpact=null,this.feverBoost=!1,this.flightTime=0,this._lastPostTime=-1,this._pendingEvents=[]}setBallDribbleTarget(t,e,i=1/60){if(this.inFlight)return;let n=Math.max(i,vp),r=t-this.ballBody.position.x,o=e-this.ballBody.position.z,a=Math.max(n,.065),l=r/a,c=o/a,h=24,u=Math.hypot(l,c);if(u>h){let d=h/u;l*=d,c*=d}this.ballBody.velocity.x=l,this.ballBody.velocity.z=c,this.ballBody.position.y<rt.ballRadius&&(this.ballBody.position.y=rt.ballRadius,this.ballBody.velocity.y=Math.max(0,this.ballBody.velocity.y)),this.ballBody.angularVelocity.set(c/rt.ballRadius,0,-l/rt.ballRadius),this.ballBody.wakeUp()}shootFixedPower(t,e=0,i=!1,n=0,r=0){let o=Number.isFinite(n)?n:0,a=vs(Number.isFinite(e)?e:0,-1,1),l=vs(Number.isFinite(r)?r:0,-1,1),c=o-l*vS,h=-Math.sin(c),u=-Math.cos(c);this.inFlight=!0,this.resolved=!1,this.hitPost=!1,this.shotCurve=a,this.shotAimOffset=l,this.shotContactGrade=null,this.shotSpeed=En,this.shotLoft=Sr,this.shotImpact=null,this.feverBoost=!!i,this.shotDistance=Math.hypot(t.x,Math.max(0,t.z-rt.goalZ)),this.flightTime=0,this._lastPostTime=-1,this._pendingEvents=[],this.ballBody.collisionFilterMask=_s|hc|Td,this.ballBody.position.set(t.x+h*.9,rt.ballRadius+.06,t.z+u*.9),this.ballBody.force.set(0,0,0),this.ballBody.torque.set(0,0,0);let d=c+a*_S,f=-Math.sin(d)*En,m=Sr,_=-Math.cos(d)*En;this.ballBody.velocity.set(f,m,_),this.ballBody.angularVelocity.set(0,-a*18,0),this.ballBody.updateAABB(),this.ballBody.wakeUp()}shootWithImpact(t,e={}){let{speed:i=En,loft:n=Sr,curve:r=0,aimYaw:o=0,aimOffset:a=0,contactGrade:l="CLEAN",feverBoost:c=!1,impact:h=null}=e,u=Number.isFinite(o)?o:0,d=vs(Number.isFinite(i)?i:En,5,36),f=vs(Number.isFinite(n)?n:Sr,1,11.5),m=vs(Number.isFinite(r)?r:0,-1.25,1.25),_=vs(Number.isFinite(a)?a:0,-1.15,1.15),g=u-_*Ad,x=-Math.sin(g),p=-Math.cos(g);this.inFlight=!0,this.resolved=!1,this.hitPost=!1,this.shotCurve=m,this.shotAimOffset=_,this.shotContactGrade=l,this.shotSpeed=d,this.shotLoft=f,this.shotImpact=h,this.feverBoost=!!c,this.shotDistance=Math.hypot(t.x,Math.max(0,t.z-rt.goalZ)),this.flightTime=0,this._lastPostTime=-1,this._pendingEvents=[],this.ballBody.collisionFilterMask=_s|hc|Td,this.ballBody.position.set(t.x+x*.9,rt.ballRadius+.06,t.z+p*.9),this.ballBody.force.set(0,0,0),this.ballBody.torque.set(0,0,0);let S=g+m*.068,v=-Math.sin(S)*d,E=f,b=-Math.cos(S)*d;this.ballBody.velocity.set(v,E,b),this.ballBody.angularVelocity.set((f-5.2)*2.4,-m*18,0),this.ballBody.updateAABB(),this.ballBody.wakeUp()}syncDefenderBody(t,e,i,n=.62,r=1.85,o=!0,a=0){let l=Number.isFinite(a)?a:0,c=n*2.05,h=.9,u=this.defenderBodies.get(t);if(u)(Math.abs(u.width-c)>.01||Math.abs(u.height-r)>.01)&&(this._replaceBoxShape(u.body,c,r,h),u.width=c,u.height=r,u.depth=h);else{let d=new qt({mass:0,type:qt.KINEMATIC,material:this.materials.defender,collisionFilterGroup:o?hc:0,collisionFilterMask:o?ys:0});d.addShape(new Zn(new R(c/2,r/2,h/2))),d.userData={role:"defender",defenderId:t},this.world.addBody(d),u={body:d,width:c,height:r,depth:h},this.defenderBodies.set(t,u)}o?(u.body.position.set(e,l+r/2,i),u.body.collisionFilterGroup=hc,u.body.collisionFilterMask=ys):(u.body.position.set(e,wd,i),u.body.collisionFilterGroup=0,u.body.collisionFilterMask=0),u.body.velocity.set(0,0,0),u.body.updateAABB()}syncGoalkeeperBody(t,e,i,n=1.35,r=2){(Math.abs(this._gkDims.width-n)>.01||Math.abs(this._gkDims.height-r)>.01)&&(this._replaceBoxShape(this.gkBody,n,r,.95),this._gkDims={width:n,height:r,depth:.95}),this.gkBody.position.set(t,e,i),this.gkBody.velocity.set(0,0,0),this.gkBody.collisionFilterGroup=Td,this.gkBody.collisionFilterMask=ys,this.gkBody.updateAABB()}step(t){let e=vs(Number.isFinite(t)?t:0,0,.1);this._pendingEvents=[],e>0&&(this.world.step(vp,e,SS),this._simTime+=e,this.inFlight&&!this.resolved&&(this.flightTime+=e));let i=this._pendingEvents;if(this._pendingEvents=[],this.inFlight&&!this.resolved){let n=this.ballBody.position,r=this.ballBody.velocity,o=n.z<rt.goalZ-rt.ballRadius*.4,a=Math.abs(n.x)<rt.halfGoalWidth-rt.ballRadius*.1,l=n.y<rt.goalHeight-rt.ballRadius*.1;if(o&&a&&l){this.resolved=!0;let c=n.x,h=n.y,u=Math.abs(c)>rt.halfGoalWidth-1.35&&h>rt.goalHeight-1.15;i.push({type:"goal",meta:{distance:this.shotDistance,curve:this.shotCurve,aimOffset:this.shotAimOffset,contactGrade:this.shotContactGrade,speed:this.shotSpeed,loft:this.shotLoft,topCorner:u,postAndIn:this.hitPost,impactX:c,impactY:h}})}else n.z<rt.goalZ-.55?(this.resolved=!0,i.push({type:this.hitPost?"post_miss":"wide",missCm:this._computeMissCm(n.x,n.y)})):this.hitPost&&r.z>.5&&n.z>rt.goalZ+.2?(this.resolved=!0,i.push({type:"post_miss",missCm:this._computeMissCm(n.x,n.y)})):this.shotContactGrade==="WHIFF"&&this.flightTime>1.05?(this.resolved=!0,i.push({type:"whiff"})):this.flightTime>wS&&(this.resolved=!0,i.push({type:"wide",missCm:100}))}return i}getBallTransform(){let t=this.ballBody.position,e=this.ballBody.quaternion,i=this.ballBody.velocity;return{pos:{x:t.x,y:t.y,z:t.z},quat:{x:e.x,y:e.y,z:e.z,w:e.w},vel:{x:i.x,y:i.y,z:i.z},spinY:this.shotCurve,inFlight:this.inFlight}}};var Do={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,ballRadius:.34},uc={PRESSER:{color:"#ef4444"},MARKER:{color:"#f97316"},BLOCKER:{color:"#a855f7"},GK:{color:"#facc15"}};function Wt(s,t,e){return Math.max(t,Math.min(e,s))}function AS(s,t,e,i,n,r){let o=n-e,a=r-i,l=o*o+a*a;if(l<1e-8)return Math.hypot(s-e,t-i);let c=Wt(((s-e)*o+(t-i)*a)/l,0,1);return Math.hypot(s-(e+o*c),t-(i+a*c))}var fc=class{constructor(t=Do){this.pitch={...Do,...t},this.wave=1,this.isSpecialWave=null,this.isShotLab=!1,this.isFreeKick=!1,this.labDefenderMode=null,this.labTime=0,this.defenders=[],this.gk=null,this.spawnWave(1)}_makeDefender(t,e,i,n,r,o=null){return{id:t,role:e,number:i,color:uc[e].color,x:n,y:0,z:r,vx:0,vz:0,facing:0,active:!1,warning:!1,beaten:!1,stunTimer:0,stunVelX:0,runCycle:0,wallOffsetX:o,sliding:!1,slideUsed:!1,slideTimer:0,slideVx:0,slideVz:0,jumping:!1,jumpTimer:0,wallRole:null}}_snapshotDefender(t){return{id:t.id,role:t.role,number:t.number,color:t.color,x:t.x,y:t.y??0,z:t.z,vx:t.vx,vz:t.vz,facing:t.facing,active:t.active,warning:t.warning,beaten:t.beaten,stunTimer:t.stunTimer,stunVelX:t.stunVelX,runCycle:t.runCycle,sliding:!!t.sliding,jumping:!!t.jumping,wallRole:t.wallRole??null}}spawnWave(t=1){if(this.wave=Math.max(1,Math.floor(t)),this.isShotLab=!1,this.isFreeKick=!1,this.labDefenderMode=null,this.labTime=0,this.wave%3===0?this.isSpecialWave=this.wave/3%2===1?"GOLDEN":"WALL":this.isSpecialWave=null,this.isSpecialWave==="WALL"){let e=[-2.2,-.75,.75,2.2],i=[3,4,5,6];this.defenders=e.map((n,r)=>this._makeDefender(`def-wall-${r+1}`,"BLOCKER",i[r],n,-13,n))}else this.wave===1?this.defenders=[this._makeDefender("def-1","PRESSER",4,.4,16),this._makeDefender("def-2","MARKER",5,-1.6,2),this._makeDefender("def-3","BLOCKER",6,.8,-11)]:this.wave===2?this.defenders=[this._makeDefender("def-1","PRESSER",4,.5,18),this._makeDefender("def-2","MARKER",5,-1.8,6),this._makeDefender("def-3","PRESSER",3,2,-4),this._makeDefender("def-4","BLOCKER",6,-.6,-15)]:this.wave<5?this.defenders=[this._makeDefender("def-1","PRESSER",4,-.6,20),this._makeDefender("def-2","MARKER",5,1.8,11),this._makeDefender("def-3","PRESSER",3,-2,2),this._makeDefender("def-4","MARKER",2,1.2,-7),this._makeDefender("def-5","BLOCKER",6,-.5,-16)]:this.defenders=[this._makeDefender("def-1","PRESSER",4,-.8,20),this._makeDefender("def-2","MARKER",5,2.1,13),this._makeDefender("def-3","PRESSER",3,-2.2,6),this._makeDefender("def-4","MARKER",2,1.6,-1),this._makeDefender("def-5","PRESSER",8,-1.5,-9),this._makeDefender("def-6","BLOCKER",6,.4,-16)];return this.gk={id:"gk-1",role:"GK",number:1,color:uc.GK.color,x:0,y:0,z:this.pitch.goalZ+1.8,vx:0,vz:0,facing:0,diveDir:0,diveProgress:0,reactionTimer:0,reacting:!1,rushActive:!1,angleClosing:!1,blockWidth:1.24,diveSpeed:4.4,startDiveX:0,targetDiveX:0,beaten:!1,stunTimer:0,runCycle:0},{defenders:this.getDefenders(),goalkeeper:this.getGoalkeeper(),isSpecialWave:this.isSpecialWave}}spawnShotLab({strikerX:t=0,distance:e=20,defenderMode:i="SWAY"}={}){this.isShotLab=!0,this.isFreeKick=!1,this.labDefenderMode=i,this.isSpecialWave=null,this.labTime=0,this.wave=2;let n=Wt(Number.isFinite(t)?t:0,-8.5,8.5),r=Wt(this.pitch.goalZ+(Number.isFinite(e)?e:20),this.pitch.goalZ+10,this.pitch.startZ);if(i==="NONE"||i==="GK_RUSH")this.defenders=[];else{let h=Math.min(.65,5.8/Math.max(6,r-this.pitch.goalZ)),u=n*(1-h),d=r+(this.pitch.goalZ-r)*h,f=i==="STATIC",m=f?Wt(u+.65,-4.5,4.5):u,_=f?m:Wt(u,-5.5,5.5),g=this._makeDefender("lab-blocker-1","BLOCKER",6,_,d);g.labMode=f?"STATIC":"SWAY",g.labBaseX=m,g.labAmp=f?0:2.35,g.facing=Math.atan2(n-_,r-d),this.defenders=[g]}let o=i==="GK_RUSH",a=0,l=this.pitch.goalZ+1.8,c=0;if(o){l=Wt(r-4.5,-29,-18);let h=Math.max(.01,r-this.pitch.goalZ),u=Wt((l-this.pitch.goalZ)/h,0,1);a=Wt(n*u,-2.8,2.8),c=Math.atan2(n-a,r-l)}return this.gk={id:"gk-1",role:"GK",number:1,color:uc.GK.color,x:a,y:0,z:l,vx:0,vz:0,facing:c,diveDir:0,diveProgress:0,reactionTimer:0,reacting:!1,rushActive:!1,angleClosing:o,blockWidth:o?1.68:1.24,diveSpeed:4.5,startDiveX:a,targetDiveX:a,beaten:!1,stunTimer:0,runCycle:0},{defenders:this.getDefenders(),goalkeeper:this.getGoalkeeper(),isSpecialWave:null}}spawnFreeKick({strikerX:t=-2.5,distance:e=21,wallCount:i=3}={}){this.isFreeKick=!0,this.isShotLab=!1,this.labDefenderMode=null,this.isSpecialWave=null,this.labTime=0;let n=Wt(Number.isFinite(t)?t:-2.5,-7,7),r=Wt(this.pitch.goalZ+(Number.isFinite(e)?e:21),this.pitch.goalZ+14,this.pitch.startZ),o=Math.round(Wt(Number.isFinite(i)?i:3,3,4)),l=(n>=0?1.85:-1.85)-n,c=this.pitch.goalZ-r,h=Math.hypot(l,c)||1,u=l/h,d=c/h,f=n+u*9.15,m=r+d*9.15,_=-d,g=u,x=-this.pitch.halfWidth+.8,p=this.pitch.halfWidth-.8,S=this.pitch.goalZ+2.5,v=this.pitch.startZ+4;this.defenders=[];for(let y=0;y<o;y+=1){let M=(y-(o-1)/2)*.95,C=Wt(f+_*M,x,p),A=Wt(m+g*M,S,v),L=this._makeDefender(`fk-wall-${y+1}`,"BLOCKER",3+y,C,A,M);L.wallRole="FK_WALL",L.active=!0,L.jumping=!1,L.jumpTimer=0,L.y=0,L.facing=Math.atan2(n-C,r-A),this.defenders.push(L)}let E=n>=0?-1.45:1.45,b=this.pitch.goalZ+1.8;return this.gk={id:"gk-1",role:"GK",number:1,color:uc.GK.color,x:E,y:0,z:b,vx:0,vz:0,facing:Math.atan2(n-E,r-b),diveDir:0,diveProgress:0,reactionTimer:0,reacting:!1,rushActive:!1,angleClosing:!1,blockWidth:1.24,diveSpeed:4.5,startDiveX:E,targetDiveX:E,beaten:!1,stunTimer:0,runCycle:0},{defenders:this.getDefenders(),goalkeeper:this.getGoalkeeper(),isSpecialWave:null}}applyPhantomStun(t,e,i=1){let n=this.defenders.filter(h=>h.beaten||h.z>=e?!1:Math.hypot(h.x-t,h.z-e)<=8.5);if(n.length===0)return[];let r=n.filter(h=>h.role==="BLOCKER"),o=r.length>0?r:n,a=o[0],l=Math.hypot(a.x-t,a.z-e);for(let h=1;h<o.length;h+=1){let u=Math.hypot(o[h].x-t,o[h].z-e);u<l&&(l=u,a=o[h])}let c=i<0?1:-1;return a.stunTimer=1.15,a.stunVelX=c*6.6,a.active=!1,a.warning=!1,a.sliding=!1,a.slideTimer=0,[a.id]}onShotFired(t,e,i=0,n=27.5,r=0,o=0){let a=Number.isFinite(r)?r:0,l=Wt(Number.isFinite(o)?o:0,-1,1),c=Number.isFinite(i)?i:0,h=Math.max(5,Number.isFinite(n)?n:27.5),d=a-l*.23+c*.068,f=-Math.sin(d)*h,m=-Math.cos(d)*h,_=this.pitch.goalZ+1.8,g=Math.max(.05,(_-e)/Math.min(-1,m)),x=Math.hypot(f,m),p=x>1e-6?-m/x:1,S=c*18,v=t+f*g+.5*S*.56*p*g*g,E=Math.abs(c)>=.35?.04:0;if(this.isFreeKick){for(let b of this.defenders)b.wallRole==="FK_WALL"&&(b.jumping=!0,b.jumpTimer=.55);this.gk.reactionTimer=.23+E,this.gk.diveSpeed=4.5}else this.gk.reactionTimer=this.isShotLab?.21+E:Math.max(.15,.22-(this.wave-1)*.014)+E,this.gk.diveSpeed=this.isShotLab?4.5:Math.min(6.2,4.4+(this.wave-1)*.34);this.gk.startDiveX=this.gk.x,this.gk.targetDiveX=Wt(v,-3.25,3.25),this.gk.diveDir=Math.sign(this.gk.targetDiveX-this.gk.x),this.gk.diveProgress=0,this.gk.reacting=!0,this.gk.rushActive=!1}update(t,e,i=!1,n=null){let r=[];if(t<=0)return r;let o=-this.pitch.halfWidth+.8,a=this.pitch.halfWidth-.8,l=this.pitch.goalZ+2.5,c=this.pitch.startZ+4,h=e.skill==="MARSEILLE"&&e.elapsed-e.lastSkillTime<=.25,u=e.skill==="MARSEILLE"&&e.elapsed-e.lastSkillTime<=.22,d=!!e.isCharging&&!this.isShotLab&&!this.isFreeKick,f=d?1.25:1,m=d?1.42:1.05,_=n?.x??n?.pos?.x??e.ballTarget?.x??e.x,g=n?.z??n?.pos?.z??e.ballTarget?.z??e.z-1.25;this.isShotLab&&(this.labTime+=t);for(let p of this.defenders){let S=!1;if(this.isFreeKick){if(p.wallRole==="FK_WALL"){if(p.jumping||p.jumpTimer>0){p.jumpTimer=Math.max(0,p.jumpTimer-t);let v=1-p.jumpTimer/.55;p.y=Math.sin(Wt(v,0,1)*Math.PI)*.56,p.jumpTimer===0&&(p.jumping=!1,p.y=0)}else p.y=0,p.jumping=!1;p.active=!0,p.vx=0,p.vz=0}continue}if(p.stunTimer>0)p.stunTimer=Math.max(0,p.stunTimer-t),p.active=!1,p.warning=!1,p.sliding=!1,p.x=Wt(p.x+p.stunVelX*t,o,a),p.vx=p.stunVelX,p.vz=0,p.stunVelX*=Math.exp(-2.6*t);else if(this.isShotLab)if(p.labMode==="SWAY"){let v=Wt(p.labBaseX+Math.sin(this.labTime*1.65)*p.labAmp,-5.5,5.5);p.vx=(v-p.x)/Math.max(t,1e-4),p.x=v,p.vz=0,p.facing=Math.atan2(e.x-p.x,e.z-p.z),p.runCycle+=Math.abs(p.vx)*t*.9}else p.labMode==="STATIC"&&(p.vx=0,p.vz=0,p.facing=Math.atan2(e.x-p.x,e.z-p.z));else if(p.beaten){p.active=!1,p.warning=!1,p.sliding=!1,p.vx*=Math.exp(-5*t),p.vz*=Math.exp(-5*t),p.x=Wt(p.x+p.vx*t,o,a),p.z=Wt(p.z+p.vz*t,l,c);continue}else if(!i&&!e.hasShot){let v=e.z-p.z,E=e.x-p.x,b=Math.hypot(E,v);if(p.role==="PRESSER")if(p.active=v<15&&v>-1,p.sliding){p.slideTimer=Math.max(0,p.slideTimer-t),p.vx=p.slideVx,p.vz=p.slideVz;let y=Math.exp(-1.6*t);p.slideVx*=y,p.slideVz*=y,p.facing=Math.atan2(p.slideVx,p.slideVz),p.warning=!0,p.active=!0,p.slideTimer===0&&(S=!0)}else if(p.warning=p.active&&b<6.5,p.active&&!p.slideUsed&&b<6.4&&v>1.8){let y=_-p.x,M=g-p.z,C=Math.hypot(y,M),A=C>1e-4?y/C:0,L=C>1e-4?M/C:1;p.sliding=!0,p.slideUsed=!0,p.slideTimer=.48,p.slideVx=A*9.2,p.slideVz=L*9.2,p.vx=p.slideVx,p.vz=p.slideVz,p.facing=Math.atan2(p.slideVx,p.slideVz),p.warning=!0}else if(p.active){let y=4+this.wave*.25;p.vx=Wt(E*3.5,-2.8,2.8),p.vz=v>0?Math.min(y,Math.max(1.5,v*2.5)):0,p.facing=Math.atan2(E,v),p.runCycle+=Math.hypot(p.vx,p.vz)*t*.95}else p.vx=0,p.vz=0;else if(p.role==="MARKER")p.active=v<16&&v>-1,p.warning=b<5,p.active?(p.vx=Wt(E*6,-5.4,5.4),p.vz=b<14&&v>0?2.4+this.wave*.18:0,p.facing=Math.atan2(E,v),p.runCycle+=Math.hypot(p.vx,p.vz)*t*.95):(p.vx=0,p.vz=0);else if(p.role==="BLOCKER"){p.active=v<22&&v>-1,p.warning=b<5.5;let y=p.wallOffsetX!==null,M=y?Wt(e.x*.35+p.wallOffsetX,-7.5,7.5):e.x*.72,C=y?3.2:4.2;p.vx=Wt((M-p.x)*4.5,-C,C),!y&&p.z>-18&&v<18?p.vz=-Math.min(2.3,(p.z+18)*1.4):p.vz=0,p.facing=Math.atan2(E,v),p.runCycle+=Math.hypot(p.vx,p.vz)*t*.9}p.active&&d&&!p.sliding&&(p.vx*=f,p.vz*=f),p.x=Wt(p.x+p.vx*t,o,a),p.z=Wt(p.z+p.vz*t,l,c)}else p.warning=!1,p.sliding=!1,p.vx*=Math.exp(-6*t),p.vz*=Math.exp(-6*t);if(!this.isShotLab&&!this.isFreeKick&&!e.hasShot&&!p.beaten){if(e.z<p.z-.85){p.beaten=!0,p.active=!1,p.warning=!1,p.sliding=!1;let v=e.elapsed-e.lastSkillTime<=.45&&e.lastSkillType!=="NONE",E=Math.abs(e.x-p.x)<1.35;r.push({type:"dodged",defender:this._snapshotDefender(p),perfectTiming:v,closeShave:E,slideDodged:!!p.slideUsed,skill:e.lastSkillType})}else if(p.stunTimer<=0){let v=Math.hypot(_-p.x,g-p.z),E=Math.hypot(e.x-p.x,e.z-p.z);p.sliding?!u&&(v<1.05||E<.88)&&r.push({type:"tackled",reason:"slide_tackle",defender:this._snapshotDefender(p)}):e.ballExposed&&p.active?v<1.22&&r.push({type:"tackled",reason:"heavy_touch",defender:this._snapshotDefender(p)}):!(p.role==="PRESSER"&&(e.skill==="CUT"||e.skill==="TAP_TOUCH"||e.skill==="MARSEILLE")||p.role==="MARKER"&&e.skill==="MARSEILLE"||p.role==="BLOCKER"&&h)&&E<m&&r.push({type:"tackled",reason:"tackle",defender:this._snapshotDefender(p)})}}S&&(p.sliding=!1,p.warning=!1)}let x=this.defenders.reduce((p,S)=>!S.beaten&&S.z<e.z?p+1:p,0);return this._updateGoalkeeper(t,e,i,n,r,x),r}_updateGoalkeeper(t,e,i,n,r,o=0){let a=this.gk,l=this.pitch.goalZ+1.8;if(!i){let u=e.x-a.x,d=e.z-a.z;if(a.facing=Math.atan2(u,d),this.isFreeKick){a.angleClosing=!1,a.rushActive=!1,a.vx=0,a.vz=0,a.z=l;return}if(this.isShotLab&&this.labDefenderMode==="GK_RUSH"){let f=Wt(e.z-4.2,-29,-17),m=Math.max(.01,e.z-this.pitch.goalZ),_=Wt((f-this.pitch.goalZ)/m,0,1),x=Wt(e.x*_,-2.8,2.8)-a.x,p=f-a.z,S=Math.hypot(x,p);if(S>.005){let v=Math.min(5.8,S*6.5),E=Math.min(S,v*t);a.vx=x/S*(E/t),a.vz=p/S*(E/t),a.x=Wt(a.x+a.vx*t,-2.8,2.8),a.z=Wt(a.z+a.vz*t,-29,-17),a.runCycle+=E*.85}else a.vx=0,a.vz=0;a.angleClosing=!0,a.blockWidth=1.68,a.rushActive=!1}else if(!this.isShotLab&&!e.hasShot&&o===0&&e.z<-16){a.angleClosing=!0,a.rushActive=!0,a.blockWidth=1.68;let f=e.z-this.pitch.goalZ;if(f<6.5){let m=Math.hypot(u,d);m>.01&&(a.vx=u/m*5.8,a.vz=d/m*5.8,a.x=Wt(a.x+a.vx*t,-3.6,3.6),a.z=Wt(a.z+a.vz*t,l,this.pitch.goalZ+9),a.runCycle+=5.8*t*.95),Math.hypot(e.x-a.x,e.z-a.z)<1.15&&r.push({type:"tackled",defender:this.getGoalkeeper()})}else{let m=Wt(Math.min(-25.5,e.z-3.2),l,this.pitch.goalZ+9),_=Math.max(.01,f),g=Wt((m-this.pitch.goalZ)/_,0,1),p=Wt(e.x*g,-2.8,2.8)-a.x,S=m-a.z,v=Math.hypot(p,S);if(v>.005){let E=Math.min(6.2,v*4.5),b=Math.min(v,E*t);a.vx=p/v*(b/t),a.vz=S/v*(b/t),a.x=Wt(a.x+a.vx*t,-2.8,2.8),a.z=Wt(a.z+a.vz*t,l,this.pitch.goalZ+9),a.runCycle+=b*.95}else a.vx=0,a.vz=0}}else if(!this.isShotLab&&!e.hasShot&&e.z-this.pitch.goalZ<8.5){a.angleClosing=!1,a.blockWidth=1.24,a.rushActive=!0;let f=Math.hypot(u,d);f>.01&&(a.vx=u/f*5.8,a.vz=d/f*5.8,a.x=Wt(a.x+a.vx*t,-3.6,3.6),a.z=Wt(a.z+a.vz*t,l,this.pitch.goalZ+9),a.runCycle+=5.8*t*.95),Math.hypot(e.x-a.x,e.z-a.z)<1.05&&r.push({type:"tackled",defender:this.getGoalkeeper()})}else{a.angleClosing=!1,a.blockWidth=1.24,a.rushActive=!1;let f=Wt(e.x*.45,-2.6,2.6),m=Wt((f-a.x)*5,-4.5,4.5);a.vx=m,a.vz=Wt((l-a.z)*4,-4,4),a.x=Wt(a.x+a.vx*t,-2.6,2.6),a.z=a.z+a.vz*t,a.runCycle+=Math.abs(a.vx)*t*.8}return}if(a.rushActive=!1,a.reactionTimer>0){a.reactionTimer=Math.max(0,a.reactionTimer-t),a.vx=0,a.vz=0,n&&(a.facing=Math.atan2(n.x-a.x,n.z-a.z));return}let c=a.targetDiveX-a.x;if(Math.abs(c)>.01){let u=Math.sign(c)*Math.min(Math.abs(c),a.diveSpeed*t);a.x=Wt(a.x+u,-3.5,3.5),a.vx=u/t,a.diveDir=Math.sign(c)}else a.vx=0;let h=Math.abs(a.targetDiveX-a.startDiveX);h>.15?a.diveProgress=Wt(Math.abs(a.x-a.startDiveX)/h,0,1):a.diveProgress=Wt(a.diveProgress+t*3,0,1)}getDefenders(){return this.defenders.map(t=>this._snapshotDefender(t))}getGoalkeeper(){let t=this.gk;return{id:t.id,role:"GK",number:1,color:t.color,x:t.x,y:t.y,z:t.z,facing:t.facing,diveDir:t.diveDir,diveProgress:t.diveProgress,reacting:!!t.reacting,rushActive:t.rushActive,angleClosing:!!t.angleClosing,blockWidth:t.blockWidth??1.24,beaten:!1,stunTimer:0,runCycle:t.runCycle}}getLaneTelemetry(t,e){let i=0,n=[];for(let o of this.defenders)!o.beaten&&o.z<e&&(i+=1,o.stunTimer<=0&&n.push(o));let r=o=>{for(let a of n)if(AS(a.x,a.z,t,e,o,this.pitch.goalZ)<=1.15)return!1;return!0};return{defendersAhead:i,distanceToGoal:Math.round(Math.hypot(t,Math.max(0,e-this.pitch.goalZ))*10)/10,openAngles:{left:r(-2.4),center:r(0),right:r(2.4)}}}};function Si(s,t,e){return Math.max(t,Math.min(e,s))}function pc(s){return s<0?-1:1}var mc=class{constructor(t=Do){this.pitch={...Do,...t},this.reset(1)}reset(t=1){let e=Math.max(1,Math.floor(t));this.wave=e,this.x=0,this.z=this.pitch.startZ,this.baseSpeed=8.2+Math.min(1.4,(e-1)*.25),this.vx=0,this.vz=-this.baseSpeed,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,this.skillDir=1,this.targetX=0,this.hasShot=!1,this.runCycle=0,this.lastSkillTime=-99,this.lastSkillType="NONE",this.elapsed=0,this.facingYaw=0,this.shotLabStationary=!1,this.isCharging=!1,this.touchStrength=.65,this.isHeavyTouch=!1,this.ballExposedTimer=0,this.burstTimer=0,this.lastForwardTapTime=-99}setupShotLabSpot({x:t=0,distance:e=20,gkX:i=0}={}){this.shotLabStationary=!0,this.isCharging=!1,this.hasShot=!1,this.x=Si(Number.isFinite(t)?t:0,-8.5,8.5),this.targetX=this.x,this.z=Si(this.pitch.goalZ+(Number.isFinite(e)?e:20),this.pitch.goalZ+10,this.pitch.startZ),this.vx=0,this.vz=0,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,this.lastSkillTime=-99,this.lastSkillType="NONE",this.elapsed=0,this.touchStrength=.65,this.isHeavyTouch=!1,this.ballExposedTimer=0,this.burstTimer=0,this.lastForwardTapTime=-99;let n=Si((Number.isFinite(i)?i:0)*.3,-1.8,1.8);this.facingYaw=Math.atan2(this.x-n,Math.max(4.5,this.z-this.pitch.goalZ))}setupFreeKickSpot({x:t=-2.5,distance:e=21,gkX:i=1.45}={}){let n=Si(Number.isFinite(t)?t:-2.5,-7,7),r=Si(Number.isFinite(e)?e:21,14,this.pitch.startZ-this.pitch.goalZ),o=Number.isFinite(i)?i:1.45;this.setupShotLabSpot({x:n,distance:r,gkX:o})}triggerGesture(t,e=null){if(!t||this.hasShot)return{accepted:!1,skill:this.skill,stunnedIds:[]};switch(t.type){case"TAP_TOUCH":{let i=t.direction===0?0:pc(t.direction);if(i===0){let n=!!t.rapidForward||this.elapsed-this.lastForwardTapTime<=.45;return this.lastForwardTapTime=this.elapsed,this.targetX=this.x,this.skill="TAP_TOUCH",this.skillDuration=.22,this.skillTimer=.22,this.skillDir=0,this.burstTimer=.24,this.touchStrength=.45,this.isHeavyTouch=!1,this.ballExposedTimer=n?.24:0,this.lastSkillTime=this.elapsed,this.lastSkillType="TAP_TOUCH",{accepted:!0,skill:"TAP_TOUCH",direction:0,rapidForward:n,stunnedIds:[]}}return this.targetX=Si(this.x+i*1.15,-8.5,8.5),this.skill="TAP_TOUCH",this.skillDuration=.19,this.skillTimer=.19,this.skillDir=i,this.touchStrength=.35,this.isHeavyTouch=!1,this.ballExposedTimer=0,this.lastSkillTime=this.elapsed,this.lastSkillType="TAP_TOUCH",{accepted:!0,skill:"TAP_TOUCH",direction:i,rapidSwitch:!!t.rapidSwitch,stunnedIds:[]}}case"CUT":{let i=pc(t.direction??1),n=Si(Number.isFinite(t.touchStrength)?t.touchStrength:.65,.35,1.35),r=!!t.isHeavyTouch||n>=.92,o=1.45+n*2.35;return this.targetX=Si(this.x+i*o,-8.5,8.5),this.skill="CUT",this.skillDuration=r?.38:.24,this.skillTimer=this.skillDuration,this.skillDir=i,this.touchStrength=n,this.isHeavyTouch=r,this.ballExposedTimer=r?.42:0,this.lastSkillTime=this.elapsed,this.lastSkillType="CUT",{accepted:!0,skill:"CUT",isHeavyTouch:r,touchStrength:n,stunnedIds:[]}}case"MARSEILLE_TURN":{let i=pc(t.spinDir??t.direction??1);return this.skill="MARSEILLE",this.skillDuration=.48,this.skillTimer=.48,this.skillDir=i,this.targetX=Si(this.x+i*1.6,-8.5,8.5),this.lastSkillTime=this.elapsed,this.lastSkillType="MARSEILLE",{accepted:!0,skill:"MARSEILLE",stunnedIds:[]}}case"PHANTOM_DRIBBLE":{let i=pc(t.firstDir??t.direction??1);return this.skill="PHANTOM",this.skillDuration=.46,this.skillTimer=.46,this.skillDir=i,this.targetX=Si(this.x+i*1.4,-8.5,8.5),this.lastSkillTime=this.elapsed,this.lastSkillType="PHANTOM",{accepted:!0,skill:"PHANTOM",stunnedIds:e?.applyPhantomStun?e.applyPhantomStun(this.x,this.z,i):[]}}case"SHOOT":return this.hasShot=!0,this.isCharging=!1,this.burstTimer=0,this.vx=0,this.vz=0,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,this.isHeavyTouch=!1,this.ballExposedTimer=0,{accepted:!0,skill:"SHOOT",stunnedIds:[],curve:t.curve??0,aimYaw:this.facingYaw,aimOffset:t.aimOffset??0,shotStyle:t.shotStyle??"ANGLE_CURL",speed:t.speed,loft:t.loft,contactGrade:t.contactGrade,impact:t.impact??null,originPos:{x:this.x,y:0,z:this.z}};default:return{accepted:!1,skill:this.skill,stunnedIds:[]}}}update(t,e=0,i=!1){if(t<=0)return;if(this.elapsed+=t,this.isCharging=!!i&&!this.hasShot,this.hasShot){this.vx=0,this.vz=0;return}let n=this.x,r=this.z;if(!this.shotLabStationary){let f=1;this.skill==="MARSEILLE"?f=.78:this.skill==="PHANTOM"&&(f=.8);let m=this.baseSpeed*f;this.burstTimer>0&&(m*=1.28),this.isCharging&&(m*=.55);let _=this.pitch.goalZ+2.2;this.z=Math.max(_,this.z-m*t),this.z<-14&&this.skill!=="CUT"&&(this.targetX*=Math.exp(-.28*t))}let o=this.skill==="TAP_TOUCH"?16.5:this.skill==="CUT"?14:9.5,a=1-Math.exp(-o*t),l=this.pitch.halfWidth-1;this.x=Si(this.x+(this.targetX-this.x)*a,-l,l);let c=this.skillDuration>0?Si(1-this.skillTimer/this.skillDuration,0,1):0,h=Si((Number.isFinite(e)?e:0)*.3,-1.8,1.8),u=Math.atan2(this.x-h,Math.max(4.5,this.z-this.pitch.goalZ)),d=this.skill==="CUT"?u-this.skillDir*.14*Math.sin(c*Math.PI):this.skill==="TAP_TOUCH"&&this.skillDir!==0?u-this.skillDir*.08*Math.sin(c*Math.PI):u;this.facingYaw+=(d-this.facingYaw)*(1-Math.exp(-8.5*t)),this.vx=(this.x-n)/t,this.vz=this.shotLabStationary?0:(this.z-r)/t,this.runCycle+=this.shotLabStationary?Math.abs(this.vx)*t*.8:Math.abs(this.vz)*t*.9,this.skillTimer>0&&(this.skillTimer=Math.max(0,this.skillTimer-t),this.skillTimer===0&&(this.skill="NONE",this.skillDuration=0)),this.burstTimer>0&&(this.burstTimer=Math.max(0,this.burstTimer-t)),this.ballExposedTimer=Math.max(0,this.ballExposedTimer-t),this.ballExposedTimer===0&&(this.isHeavyTouch=!1)}getBallDribbleTarget(){let t=this.skillDuration>0?Si(1-this.skillTimer/this.skillDuration,0,1):0,e=0,i=1.32;if(this.ballExposedTimer>0&&this.isHeavyTouch){let l=Math.sin((1-this.ballExposedTimer/.42)*Math.PI);i=1.32+1.55*l,e=this.skillDir*.85*l}else this.ballExposedTimer>0?(i=1.32+.85*Math.sin((1-this.ballExposedTimer/.24)*Math.PI),e=0):this.skill==="TAP_TOUCH"?this.skillDir===0?(i=1.32+.58*Math.sin(t*Math.PI),e=0):(i=1.18,e=this.skillDir*.18*Math.sin(t*Math.PI)):this.skill==="CUT"?(i=1.26,e=this.skillDir*.26*Math.sin(t*Math.PI)):this.skill==="PHANTOM"?e=this.skillDir*.34*Math.sin(t*Math.PI*2):this.skill==="MARSEILLE"&&(e=this.skillDir*.16*Math.sin(t*Math.PI*2),i=1.12);let n=-Math.sin(this.facingYaw),r=-Math.cos(this.facingYaw),o=Math.cos(this.facingYaw),a=-Math.sin(this.facingYaw);return{x:this.x+n*i+o*e,z:this.z+r*i+a*e}}getState(){return{x:this.x,z:this.z,vx:this.vx,vz:this.vz,facingYaw:this.facingYaw,skill:this.skill,skillProgress:this.skillDuration>0?Si(1-this.skillTimer/this.skillDuration,0,1):0,skillDir:this.skillDir,hasShot:this.hasShot,isCharging:this.isCharging,runCycle:this.runCycle,lastSkillTime:this.lastSkillTime,lastSkillType:this.lastSkillType,elapsed:this.elapsed,touchStrength:this.touchStrength,isHeavyTouch:this.isHeavyTouch,ballExposed:this.ballExposedTimer>0,ballTarget:this.getBallDribbleTarget()}}};var pi={CUT:120,TAP_TOUCH:100,MARSEILLE:220,PHANTOM:280,PERFECT_TIMING:150,CLOSE_SHAVE:150,GOAL_BASE:500,DEFENDER_THREADED:180,CURVE_GOAL:250,TOP_CORNER:300,POST_AND_IN:400,FREE_KICK_BASE:1200},Sp="striker_pov_leaderboard_v1",bp=10;function RS(s){if(s&&typeof s.getItem=="function")return s;try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{return null}return null}function Ep(s){return{name:((s?.name?String(s.name).trim():"")||"PLAYER").slice(0,20),score:Math.max(0,Math.round(Number(s?.score)||0)),wave:Math.max(1,Math.floor(Number(s?.wave)||1)),maxCombo:Math.max(0,Math.floor(Number(s?.maxCombo)||0)),longestGoal:Math.max(0,Math.round((Number(s?.longestGoal)||0)*10)/10),date:s?.date||new Date().toISOString()}}var Fo=class{constructor(t=null){this._storage=RS(t),this._memoryEntries=[],this._entries=this._load()}_load(){if(!this._storage)return this._memoryEntries.map(t=>({...t}));try{let t=this._storage.getItem(Sp);if(!t)return[];let e=JSON.parse(t);return Array.isArray(e)?e.map(Ep).sort((i,n)=>n.score-i.score||n.wave-i.wave).slice(0,bp):[]}catch{return[]}}_save(){if(!this._storage){this._memoryEntries=this._entries.map(t=>({...t}));return}try{this._storage.setItem(Sp,JSON.stringify(this._entries))}catch{this._memoryEntries=this._entries.map(t=>({...t}))}}getEntries(){return this._entries.map(t=>({...t}))}addEntry(t){let e=this._entries.length>0?this._entries[0].score:0,i=this._entries.length>0,n=Ep(t),o=[...this._entries,n].sort((h,u)=>u.score-h.score||u.wave-h.wave).slice(0,bp);this._entries=o,this._save();let a=o.indexOf(n),l=a>=0?a+1:null,c=l===1&&(i?n.score>e:n.score>0);return{rank:l,isNewBest:c,entries:this.getEntries()}}getTargetToBeat(t=0){if(this._entries.length===0)return null;let e=this._entries[0];if(t>e.score)return{targetName:e.name,targetScore:e.score,diff:t-e.score,isLeading:!0};let i=e;for(let n=this._entries.length-1;n>=0;n-=1)if(this._entries[n].score>=t){i=this._entries[n];break}return{targetName:i.name,targetScore:i.score,diff:Math.max(0,i.score-t),isLeading:!1}}},gc=class{constructor(t=null){this.leaderboard=t||new Fo,this.maxHearts=3,this.startNewGame("STRIKER")}startNewGame(t="STRIKER"){let e=t?String(t).trim():"";this.playerName=e||"STRIKER",this.hearts=this.maxHearts,this.wave=1,this.score=0,this.comboCount=0,this.maxCombo=0,this.comboMultiplier=1,this.inZone=!1,this.longestGoal=0,this.goalsScored=0,this.skillsLanded=0,this.passedRecordMidRun=!1,this.lastMissReason=null;let i=this.leaderboard.getEntries();return this._initialRecordScore=i.length>0?i[0].score:0,this.getSnapshot()}startNextWave(){return this.getSnapshot()}_checkBeatRecordNow(){return!this.passedRecordMidRun&&this._initialRecordScore>0&&this.score>this._initialRecordScore?(this.passedRecordMidRun=!0,!0):!1}recordDodge({skill:t="NONE",perfectTiming:e=!1,closeShave:i=!1}={}){let n=[],r=0;if(t&&Object.prototype.hasOwnProperty.call(pi,t)){let u=pi[t];r+=u,n.push({label:t,points:u}),this.skillsLanded+=1}e&&(r+=pi.PERFECT_TIMING,n.push({label:"PERFECT_TIMING",points:pi.PERFECT_TIMING})),i&&(r+=pi.CLOSE_SHAVE,n.push({label:"CLOSE_SHAVE",points:pi.CLOSE_SHAVE}));let o=this.inZone?2:1,a=Math.round(r*this.comboMultiplier*o);this.score+=a,this.comboCount+=1,this.comboCount>this.maxCombo&&(this.maxCombo=this.comboCount),this.comboMultiplier=Math.min(4,1+Math.floor(this.comboCount)*.5);let l=this.inZone;this.comboCount>=3&&(this.inZone=!0);let c=!l&&this.inZone,h=this._checkBeatRecordNow();return{points:a,breakdown:n,comboCount:this.comboCount,comboMultiplier:this.comboMultiplier,inZone:this.inZone,enteredZone:c,beatRecordNow:h}}recordGoal({distance:t=0,defendersAheadAtShot:e=0,curve:i=0,topCorner:n=!1,postAndIn:r=!1,isSpecialWave:o=null}={}){let a=Math.max(0,Number(t)||0),l=[{label:"GOAL_BASE",points:pi.GOAL_BASE}],c=pi.GOAL_BASE,h=a>18?Math.round((a-18)*30):0;h>0&&(c+=h,l.push({label:"LONG_RANGE",points:h}));let u=Math.max(0,Math.floor(e))*pi.DEFENDER_THREADED;u>0&&(c+=u,l.push({label:"DEFENDER_THREADED",points:u}));let d=Math.abs(i)>.2?pi.CURVE_GOAL:0;d>0&&(c+=d,l.push({label:"CURVE_GOAL",points:d})),n&&(c+=pi.TOP_CORNER,l.push({label:"TOP_CORNER",points:pi.TOP_CORNER})),r&&(c+=pi.POST_AND_IN,l.push({label:"POST_AND_IN",points:pi.POST_AND_IN}));let f=o==="WALL"?2:1,m=this.inZone?2:1,_=this.comboMultiplier*m*f,g=Math.round(c*_);this.score+=g,this.goalsScored+=1,this.longestGoal=Math.max(this.longestGoal,Math.round(a*10)/10);let x=!1;o==="GOLDEN"&&this.hearts<this.maxHearts&&(this.hearts+=1,x=!0),this.wave+=1;let p=this._checkBeatRecordNow();return{points:g,basePoints:c,totalMultiplier:_,waveMult:f,zoneMult:m,breakdown:l,healedHeart:x,hearts:this.hearts,wave:this.wave,score:this.score,beatRecordNow:p}}recordFreeKickGoal({distance:t=21,curve:e=0,topCorner:i=!1,postAndIn:n=!1,contactGrade:r="CLEAN"}={}){let o=Math.max(0,Number(t)||0),a=[{label:"FREE_KICK_BASE",points:pi.FREE_KICK_BASE}],l=pi.FREE_KICK_BASE,c=Math.abs(e)>.2?300:0;c>0&&(l+=c,a.push({label:"CURVE_GOAL",points:c})),i&&(l+=350,a.push({label:"TOP_CORNER",points:350})),n&&(l+=400,a.push({label:"POST_AND_IN",points:400})),r==="PURE"&&(l+=300,a.push({label:"PURE_STRIKE",points:300}));let h=o>22?Math.round((o-22)*30):0;h>0&&(l+=h,a.push({label:"LONG_RANGE",points:h})),this.score+=l,this.goalsScored+=1,this.longestGoal=Math.max(this.longestGoal,Math.round(o*10)/10);let u=!1;this.hearts<this.maxHearts&&(this.hearts+=1,u=!0);let d=this._checkBeatRecordNow();return{points:l,breakdown:a,healedHeart:u,beatRecordNow:d}}recordMiss(t="MISS"){return this.hearts=Math.max(0,this.hearts-1),this.comboCount=0,this.comboMultiplier=1,this.inZone=!1,this.lastMissReason=t,{hearts:this.hearts,gameOver:this.hearts===0,reason:t}}finalizeGame(){let t={name:this.playerName,score:this.score,wave:this.wave,maxCombo:this.maxCombo,longestGoal:this.longestGoal,goalsScored:this.goalsScored,skillsLanded:this.skillsLanded},e=this.leaderboard.addEntry({name:this.playerName,score:this.score,wave:this.wave,maxCombo:this.maxCombo,longestGoal:this.longestGoal});return{rank:e.rank,isNewBest:e.isNewBest,entries:e.entries,summary:t}}getSnapshot(){return{playerName:this.playerName,hearts:this.hearts,maxHearts:this.maxHearts,wave:this.wave,score:this.score,comboCount:this.comboCount,maxCombo:this.maxCombo,comboMultiplier:this.comboMultiplier,inZone:this.inZone,longestGoal:this.longestGoal,goalsScored:this.goalsScored,skillsLanded:this.skillsLanded,passedRecordMidRun:this.passedRecordMidRun,targetToBeat:this.leaderboard.getTargetToBeat(this.score)}}};var Tp={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},Oo=Math.PI/180,CS=1.66,PS=68,IS=-11.2*Oo,Rd=.82,Cd=8*Oo,xc=class{constructor(t,e,i=Tp){this.camera=t,this.scene=e,this.pitch={...Tp,...i},this.baseHeight=CS,this.baseFov=PS,this.basePitch=IS,this.camera.rotation.order="YXZ",this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.rigGroup=new ye,this.rigGroup.name="FirstPersonCleatsRig";let n=wp("left"),r=wp("right");this.leftFoot=n.group,this.rightFoot=r.group,this._leftAccentMats=n.accentMats,this._rightAccentMats=r.accentMats,this.leftFoot.position.set(-.32,0,-.6),this.rightFoot.position.set(.32,0,-.6),this.rigGroup.add(this.leftFoot,this.rightFoot),this.scene.add(this.rigGroup),this._leftShadow=Ap(),this._rightShadow=Ap(),this.rigGroup.add(this._leftShadow,this._rightShadow),this._time=0,this._runCycle=0,this._shake=0,this._fovPunch=0,this._currentFov=this.baseFov,this._currentRoll=0,this._currentYaw=0,this._currentPitch=this.basePitch,this._currentCamPos=new H(0,this.baseHeight,this.pitch.startZ+Rd),this._currentLook=new H(0,.72,this.pitch.startZ-14),this._desiredCamPos=new H,this._desiredLook=new H,this._tmpForward=new H,this._euler=new nn(0,0,0,"YXZ"),this._lookMatrix=new be,this._lookQuat=new hi,this._up=new H(0,1,0),this._lastSkill=null,this._skillElapsed=0,this._skillDir=1,this._lastHasShot=!1,this._kickElapsed=-1,this._kickSide=1,this._lastMode="TITLE",this._zoneGlow=0,this._hasSnapped=!1}addShake(t=.25){let e=Number.isFinite(t)?Math.max(0,t):.25;this._shake=Math.min(1,Math.max(this._shake,e)+e*.25)}triggerFovPunch(t=8){let e=Number.isFinite(t)?t:8;this._fovPunch=Math.min(16,Math.max(-8,Math.max(this._fovPunch,e)))}reset(){this._shake=0,this._fovPunch=0,this._currentRoll=0,this._currentYaw=0,this._currentPitch=this.basePitch,this._lastSkill=null,this._skillElapsed=0,this._lastHasShot=!1,this._kickElapsed=-1,this._hasSnapped=!1}update(t,e={},i=null,n="DRIBBLE",r=!1){let o=Math.min(Math.max(t||0,0),.05);this._time+=o;let a=e.pos?.x??e.x??0,l=e.pos?.y??e.y??0,c=e.pos?.z??e.z??this.pitch.startZ,h=e.vel?.x??e.vx??0,u=e.vel?.z??e.vz??-7.5,d=e.speed??Math.hypot(h,u),f=se.clamp(d/9.5,0,1.35);Number.isFinite(e.runCycle)?this._runCycle=e.runCycle:n==="DRIBBLE"&&(this._runCycle+=o*Math.max(2.2,d*1.12));let m=e.activeSkill??e.skill??e.move??null,_=typeof m=="string"?m.toUpperCase():null;_!==this._lastSkill?(this._lastSkill=_,this._skillElapsed=0,_==="CUT_LEFT"||_==="LEFT"?this._skillDir=-1:_==="CUT_RIGHT"||_==="RIGHT"?this._skillDir=1:Number.isFinite(e.skillDir)&&e.skillDir!==0?this._skillDir=Math.sign(e.skillDir):Math.abs(h)>.4?this._skillDir=Math.sign(h):this._skillDir=-this._skillDir):_&&(this._skillElapsed+=o);let x=_==="TAP_TOUCH",p=x&&e.skillDir===0?0:Number.isFinite(e.skillDir)&&e.skillDir!==0?Math.sign(e.skillDir):Number.isFinite(e.cutDir)&&e.cutDir!==0?Math.sign(e.cutDir):this._skillDir,S=Number.isFinite(e.skillTimer)&&Number.isFinite(e.skillDuration)&&e.skillDuration>0,v=_!==null&&_.includes("MARSEILLE"),E=_!==null&&_.includes("PHANTOM"),b=!x&&(_!==null&&(_.includes("CUT")||_==="FEINT")||Number.isFinite(e.cutTimer)&&e.cutTimer>0),y=v?.56:E?.44:x?.2:.34,M=S?se.clamp(1-e.skillTimer/e.skillDuration,0,1):se.clamp(this._skillElapsed/y,0,1),C=!!e.hasShot;if(C&&!this._lastHasShot){this._kickElapsed=0;let j=i?.spin?.y??i?.angVel?.y??e.lastCurve??0;this._kickSide=j<-.5?-1:1}else!C&&n==="DRIBBLE"&&(this._kickElapsed=-1);this._lastHasShot=C,this._kickElapsed>=0&&(this._kickElapsed+=o),this._shake=Math.max(0,this._shake-o*2.9),this._fovPunch*=Math.exp(-o*7.5),Math.abs(this._fovPunch)<.05&&(this._fovPunch=0);let A=r?1:0;this._zoneGlow=se.lerp(this._zoneGlow,A,1-Math.exp(-o*6));let L=.5+.5*Math.sin(this._time*10),D=this._zoneGlow>.02?2282478:3718648,F=this._zoneGlow>.02?16436245:3718648;for(let j of this._leftAccentMats)j.emissive.setHex(D),j.emissiveIntensity=.25+this._zoneGlow*(.95+L*.45);for(let j of this._rightAccentMats)j.emissive.setHex(F),j.emissiveIntensity=.25+this._zoneGlow*(.95+L*.45);n!==this._lastMode&&(n==="TITLE"||n==="DRIBBLE"?this._hasSnapped=!1:n==="SHOT_CAM"&&(this._currentCamPos.copy(this.camera.position),this._tmpForward.set(0,0,-1).applyQuaternion(this.camera.quaternion),this._currentLook.copy(this.camera.position).addScaledVector(this._tmpForward,18),this._euler.setFromQuaternion(this.camera.quaternion,"YXZ"),this._currentRoll=this._euler.z),this._lastMode=n);let P=Number.isFinite(e.facingYaw)?e.facingYaw:Math.atan2(a,Math.max(4.5,c-this.pitch.goalZ)),B=this._shake*this._shake,O=Math.sin(this._time*67.3)*.16*B,k=Math.cos(this._time*83.1)*.14*B,X=Math.sin(this._time*54.7)*.045*B;n==="TITLE"?(this._updateTitleCamera(o,O,k,X),this.rigGroup.visible=!1):n==="DRIBBLE"?(this._updateDribbleCamera(o,a,l,c,h,P,f,v,E,b,x,p,M,e,r,O,k,X),this.rigGroup.visible=!0,this._updateCleats(a,l,c,P,i,f,v,E,b,x,p,M)):(this._updateShotCamera(o,a,l,c,P,i,r,O,k,X),this.rigGroup.visible=this._kickElapsed>=0&&this._kickElapsed<.7,this.rigGroup.visible&&this._updateCleats(a,l,c,P,i,.25,!1,!1,!1,!1,1,0));let W=r&&n!=="TITLE"?3.5:0,$=n==="TITLE"?58:n==="SHOT_CAM"?62+this._fovPunch*.6+W*.5:this.baseFov+this._fovPunch+W;this._currentFov=se.lerp(this._currentFov,$,1-Math.exp(-o*12)),Math.abs(this.camera.fov-this._currentFov)>.02&&(this.camera.fov=this._currentFov,this.camera.updateProjectionMatrix())}_updateTitleCamera(t,e,i,n){let r=this._time,o=Math.sin(r*.34)*.72,a=1.34+Math.sin(r*.62)*.04,l=-10+Math.cos(r*.34)*.25;if(this._desiredCamPos.set(o+e,a+i,l),this._desiredLook.set(Math.sin(r*.34)*.22,.05,-28),!this._hasSnapped)this._currentCamPos.copy(this._desiredCamPos),this._currentLook.copy(this._desiredLook),this._hasSnapped=!0;else{let c=1-Math.exp(-t*4.5);this._currentCamPos.lerp(this._desiredCamPos,c),this._currentLook.lerp(this._desiredLook,c)}this.camera.position.copy(this._currentCamPos),this.camera.lookAt(this._currentLook),this.camera.rotation.z+=n}_updateDribbleCamera(t,e,i,n,r,o,a,l,c,h,u,d,f,m,_,g,x,p){let S=a*(_?.052:.044),v=Math.abs(Math.sin(this._runCycle))*S,E=Math.cos(this._runCycle)*S*.55,b=0,y=0;if(c){let nt=Math.sin(f*Math.PI);b=Math.sin(f*Math.PI*2)*.22*d*nt,y=-Math.sin(f*Math.PI*2)*(5.5*Oo)*d*nt}let M=l?(.5-.5*Math.cos(f*Math.PI))*Math.PI*2*d:0,C=l?o+M:o,A=0;if(h){let nt=Math.sin(f*Math.PI);A=-d*Cd*Math.max(.55,nt)}else u?A=d!==0?-d*(3.8*Oo)*Math.sin(f*Math.PI):0:l?A=-d*(6.5*Oo)*Math.sin(f*Math.PI):c?A=y:A=se.clamp(-r*.014,-Cd*.72,Cd*.72);let L=Math.sin(this._runCycle*2)*.008*a,D=this._kickElapsed>=0&&this._kickElapsed<.25?Math.sin(this._kickElapsed/.25*Math.PI)*.055:0,F=this.basePitch+L+D,B=(Number.isFinite(m.stunTimer)&&m.stunTimer>0?1:0)?Math.sin(this._time*24)*.08:0,O=-Math.sin(o),k=-Math.cos(o),X=Math.cos(o),W=-Math.sin(o),$=E+b+g;if(this._desiredCamPos.set(e-O*Rd+X*$,i+this.baseHeight+v+x,n-k*Rd+W*$),!this._hasSnapped||this._currentCamPos.distanceTo(this._desiredCamPos)>5)this._currentCamPos.copy(this._desiredCamPos),this._currentYaw=C,this._currentPitch=F,this._currentRoll=A,this._hasSnapped=!0;else{let nt=1-Math.exp(-t*18);this._currentCamPos.lerp(this._desiredCamPos,nt),l?this._currentYaw=C:this._currentYaw=LS(this._currentYaw,C,1-Math.exp(-t*12)),this._currentPitch=se.lerp(this._currentPitch,F,1-Math.exp(-t*12)),this._currentRoll=se.lerp(this._currentRoll,A,1-Math.exp(-t*14))}let j=l?C:this._currentYaw;this.camera.position.copy(this._currentCamPos),this._euler.set(this._currentPitch,j,this._currentRoll+B+p,"YXZ"),this.camera.quaternion.setFromEuler(this._euler)}_updateShotCamera(t,e,i,n,r,o,a,l,c,h){let u=o?.pos?.x??e,d=o?.pos?.y??.34,f=o?.pos?.z??n-4,m=Math.max(0,f-this.pitch.goalZ),_=se.clamp(1-m/Math.max(6,n-this.pitch.goalZ),0,1),g=-Math.sin(r),x=-Math.cos(r),p=se.clamp(-u*.28,-2.2,2.2),S=u*.44+p*.35,v=se.lerp(5.2,9.8,_),E=se.lerp(1.4,3.6,_),b=e-g*E,y=n-x*E,M=Math.max(this.pitch.goalZ+12.2,Math.min(n+3.4,f+v)),C=se.smoothstep(_,0,.62),A=se.lerp(b,S,C*.85),L=2+Math.min(1.45,Math.max(0,d*.32))+_*.45,D=se.lerp(y,M,C);this._desiredCamPos.set(A+l,Math.max(1.5,L+c),D);let F=se.lerp(u*.72,u*.36,_),P=se.clamp(se.lerp(Math.max(.85,d*.75+.5),1.4,_),.75,2.65),B=se.lerp(Math.min(f-5,this.pitch.goalZ+6),this.pitch.goalZ,.65);this._desiredLook.set(F,P,B);let O=1-Math.exp(-t*5.2),k=1-Math.exp(-t*8);this._currentCamPos.lerp(this._desiredCamPos,O),this._currentLook.lerp(this._desiredLook,k),this.camera.position.copy(this._currentCamPos),this._lookMatrix.lookAt(this._currentCamPos,this._currentLook,this._up),this._lookQuat.setFromRotationMatrix(this._lookMatrix),this._euler.setFromQuaternion(this._lookQuat,"YXZ");let X=a?se.clamp(-u*.008,-.04,.04):0;this._currentRoll=se.lerp(this._currentRoll,X,1-Math.exp(-t*7)),this._euler.z=this._currentRoll+h,this.camera.quaternion.setFromEuler(this._euler)}_updateCleats(t,e,i,n,r,o,a,l,c,h,u,d){this.rigGroup.position.set(t,e,i);let f=a?(.5-.5*Math.cos(d*Math.PI))*Math.PI*2*u:0;this.rigGroup.rotation.y=a?n+f:n;let m=-.6;if(r?.pos){let B=r.pos.x-t,O=r.pos.z-i,k=B*Math.sin(n)+O*Math.cos(n);m=se.clamp(Math.max(-.6,k+.56),-.6,-.2)}let _=this._runCycle,g=Math.sin(_)*.14*Math.min(1,o),x=Math.max(0,Math.cos(_))*.11*Math.min(1,o),p=Math.max(0,-Math.cos(_))*.11*Math.min(1,o),S=-.32,v=x,E=m+g,b=-Math.max(0,Math.cos(_))*.18*o,y=.08,M=0,C=.32,A=p,L=m-g,D=-Math.max(0,-Math.cos(_))*.18*o,F=-.08,P=0;if(c){let B=Math.sin(d*Math.PI),O=B*.22;u<0?(C-=O*.9,A+=B*.1,L-=B*.1,F=.42*B,P=.28*B,S-=B*.12):(S+=O*.9,v+=B*.1,E-=B*.1,y=-.42*B,M=-.28*B,C+=B*.12)}else if(h){let B=Math.sin(d*Math.PI);u<0?(C-=B*.16,A+=B*.06,L-=B*.09,F=.28*B):u>0?(S+=B*.16,v+=B*.06,E-=B*.09,y=-.28*B):(L-=B*.14,A+=B*.05,D=.22*B)}else if(a){let B=Math.sin(d*Math.PI),O=Math.sin(d*Math.PI*2);S=-.28+O*.2*u,C=.28+O*.2*u,v=Math.max(0,O)*.13,A=Math.max(0,-O)*.13,E=m-B*.1,L=m+B*.08,b=-.26*B,D=-.24*B,y=.35*u*B,F=-.35*u*B}else if(l){let B=Math.sin(d*Math.PI),O=Math.max(0,Math.sin(d*Math.PI*2)),k=Math.max(0,-Math.sin(d*Math.PI*2));S=-.3+O*.2*u,C=.3-k*.2*u,v=O*.12,A=k*.12,E=m-(O*.12+.04*B),L=m-(k*.12+.04*B),y=-.38*O*u,F=.38*k*u,M=-.22*O*u,P=.22*k*u}if(this._kickElapsed>=0&&this._kickElapsed<.65){let B=this._kickElapsed/.65,O=Math.sin(Math.min(1,B*1.65)*Math.PI),k=B<.2?-Math.sin(B/.2*Math.PI)*.38:0,X=B>=.15?Math.sin(Math.min(1,(B-.15)/.5)*Math.PI*.72):0;this._kickSide>=0?(C=.24-X*.24,A=.04+O*.34+X*.18,L=m+k-X*.78,D=.52*X-.38*Math.max(0,-k),F=.38*X,P=.22*X,S=-.36,v=0,E=m+.05,b=.04):(S=-.24+X*.24,v=.04+O*.34+X*.18,E=m+k-X*.78,b=.52*X-.38*Math.max(0,-k),y=-.38*X,M=-.22*X,C=.36,A=0,L=m+.05,D=.04)}this.leftFoot.position.set(S,v,E),this.leftFoot.rotation.set(b,y,M,"YXZ"),this.rightFoot.position.set(C,A,L),this.rightFoot.rotation.set(D,F,P,"YXZ"),this._leftShadow.position.set(S,.025,E),this._leftShadow.scale.setScalar(Math.max(.62,1-v*1.1)),this._leftShadow.material.opacity=Math.max(.12,.36-v*.65),this._rightShadow.position.set(C,.025,L),this._rightShadow.scale.setScalar(Math.max(.62,1-A*1.1)),this._rightShadow.material.opacity=Math.max(.12,.36-A*.65)}dispose(){this.rigGroup.parent?.remove(this.rigGroup),this.rigGroup.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}};function LS(s,t,e){let i=(t-s+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),s+i*e}function wp(s){let t=new ye;t.name=s==="left"?"LeftCleat":"RightCleat";let e=new ne({color:1920728,roughness:.3,metalness:.2}),i=new ne({color:16317180,roughness:.36,metalness:.06}),n=new ne({color:3718648,emissive:3718648,emissiveIntensity:.25,roughness:.25,metalness:.35}),r=new ne({color:988970,roughness:.55,metalness:.25}),o=new ne({color:14870768,roughness:.2,metalness:.85}),a=new ne({color:15857145,roughness:.78}),l=new ht(new ie(.145,.028,.35),r);l.position.set(0,.032,0),l.castShadow=!0,t.add(l);let c=new Ge(.011,.008,.024,6),h=[[-.046,.012,-.125],[.046,.012,-.125],[-.05,.012,-.02],[.05,.012,-.02],[-.042,.012,.115],[.042,.012,.115]];for(let[E,b,y]of h){let M=new ht(c,o);M.position.set(E,b,y),t.add(M)}let u=new ht(new ie(.14,.088,.28),e);u.position.set(0,.082,.025),u.castShadow=!0,t.add(u);let d=new ui(.072,12,10);d.scale(.98,.62,1.38);let f=new ht(d,i);f.position.set(0,.07,-.115),f.castShadow=!0,t.add(f);let m=new ht(new ie(.148,.022,.17),i);m.position.set(0,.084,-.01),m.rotation.x=.09,t.add(m);let _=s==="left"?-1:1;for(let E of[-1,1]){let b=new ht(new ie(.012,.026,.21),n);b.position.set(E*.072,.095,.02),b.rotation.x=-.14,t.add(b)}let g=new ht(new ie(.146,.105,.075),i);g.position.set(0,.092,.135),t.add(g);let x=new ht(new ie(.068,.018,.135),n);x.position.set(0,.128,-.025),x.rotation.x=.28,t.add(x);let p=new ht(new Ge(.062,.072,.052,12),n);p.position.set(_*-.002,.132,.11),t.add(p);let S=new ht(new Ge(.062,.056,.14,12),a);S.position.set(0,.18,.15),S.rotation.x=.42,t.add(S);let v=new ht(new Ge(.064,.062,.028,12),e);return v.position.set(0,.228,.171),v.rotation.x=.42,t.add(v),{group:t,accentMats:[n]}}function Ap(){let s=new zn(.19,16);s.scale(.85,1.45,1);let t=new de({color:330260,transparent:!0,opacity:.34,depthWrite:!1}),e=new ht(s,t);return e.rotation.x=-Math.PI/2,e.position.y=.025,e}var Rp={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},yc=32,Cp=-44,NS=44,_c=NS-Cp;function Pp(s,t=Rp){let e={...Rp,...t},i=new ye;i.name="StrikerStadium",i.add(BS());let n=new ei(160,180),r=new ne({color:726563,roughness:.96,metalness:0}),o=new ht(n,r);o.rotation.x=-Math.PI/2,o.position.y=-.04,o.receiveShadow=!0,i.add(o);let a=DS(1024,2048,e);a.anisotropy=8,a.colorSpace=Be;let l=new ei(yc,_c),c=new ne({map:a,roughness:.86,metalness:.02}),h=new ht(l,c);h.rotation.x=-Math.PI/2,h.position.y=0,h.receiveShadow=!0,i.add(h);let u=[];for(let Et of[-1,1]){let{group:Z,cloth:ot}=FS(Et*e.halfWidth,e.goalZ);i.add(Z),u.push({cloth:ot,phase:Et>0?1.4:0})}let d=OS(e);i.add(d.group);let f=zS(e);i.add(f.group);let m=HS(e);i.add(m.group);let _=[[-17.2,-39.5],[17.2,-39.5],[-17.2,16],[17.2,16]],g=[];for(let[Et,Z]of _){let{tower:ot,beamMat:_t}=VS(Et,Z,e.goalZ);i.add(ot),g.push(_t)}let x=new Is(2282478,1.4,26,1.5);x.position.set(-e.halfGoalWidth-2,5.2,e.goalZ+2.5);let p=new Is(1096065,1.4,26,1.5);p.position.set(e.halfGoalWidth+2,5.2,e.goalZ+2.5);let S=new Is(16498468,0,48,1.2);S.position.set(0,12,e.goalZ+12),i.add(x,p,S),s.add(i);let v=!1,E=null,b={left:0,center:0,right:0},y={left:0,center:0,right:0},M=0,C=0,A=new Dt(1096065),L=new Dt(2282478),D=new Dt(16436245),F=new Dt(16096779),P=new Dt(3462041),B=new Dt(16638023),O=new Dt(3718648),k=new Dt,X=new Dt;function W(Et={}){for(let Z of["left","center","right"]){let ot=Et[Z];typeof ot=="boolean"?b[Z]=ot?1:0:Number.isFinite(ot)?b[Z]=se.clamp(ot,0,1):b[Z]=0}}function $(Et){v=!!Et}function j(Et){E=typeof Et=="string"?Et.toUpperCase():null}function nt(Et=.016,Z=0){let ot=Math.min(Math.max(Et||0,0),.08),_t=1-Math.exp(-ot*6.5);M=se.lerp(M,v?1:0,_t),C=se.lerp(C,E==="GOLDEN"?1:0,_t);let Pt=1-Math.exp(-ot*8.5),gt=.5+.5*Math.sin(Z*5.2),kt=.5+.5*Math.sin(Z*9);for(let Ht of["left","center","right"]){y[Ht]=se.lerp(y[Ht],b[Ht],Pt);let Ut=y[Ht],ce=d.openStrips[Ht],ve=d.openCrossbars[Ht],Oe=d.openSheets[Ht];k.copy(P).lerp(B,Math.max(M,C*.8)),ce.material.color.copy(k),ce.material.opacity=Ut*(.58+gt*.24),ve.material.color.copy(k),ve.material.opacity=Ut*(.55+gt*.26),Oe.material.color.copy(k),Oe.material.opacity=Ut*(.1+gt*.06)}let me=Math.max(M,C*.72);for(let Ht=0;Ht<d.targetRings.length;Ht++){let Ut=d.targetRings[Ht],ce=Ht===0?k:X;M>.1?ce.copy(L).lerp(D,.5+.5*Math.sin(Z*7+Ht*Math.PI)):C>.1?ce.copy(O).lerp(D,C):ce.copy(O),Ut.outer.material.color.copy(ce),Ut.outer.material.emissive.copy(ce),Ut.outer.material.emissiveIntensity=.35+me*(1.55+kt*.9),Ut.outer.material.opacity=.36+me*.58,Ut.inner.material.color.copy(ce),Ut.inner.material.opacity=.14+me*(.34+kt*.16);let ve=1+me*(.04+kt*.08);Ut.group.scale.setScalar(ve)}let Lt=Math.max(C*.55,M*.32);d.postMat.emissive.copy(C>M?F:L),d.postMat.emissiveIntensity=Lt*(.65+gt*.35),f.scrollTex.offset.x=Z*(v?.18:.085)%1,k.copy(L).lerp(D,Math.max(M,C)),X.copy(A).lerp(M>C?L:F,Math.max(M,C)),f.boardMat.emissive.copy(k),f.boardMat.emissiveIntensity=.55+M*.45+C*.5,m.fasciaMat.color.copy(X),m.fasciaMat.emissive.copy(X),m.fasciaMat.emissiveIntensity=.85+M*.6+C*.7,x.color.copy(L).lerp(D,Math.max(M*.75,C)),p.color.copy(A).lerp(M>C?L:F,Math.max(M,C)),x.intensity=1.35+M*1.1+C*1,p.intensity=1.35+M*1.1+C*1,S.intensity=C*2.8+M*1.35,S.color.copy(F).lerp(D,.5+.5*gt);let oe=k.setHex(14742270).lerp(D,C*.45);for(let Ht of g)Ht.color.copy(oe),Ht.opacity=.055+M*.02+C*.028;for(let Ht of u)Ht.cloth.rotation.y=Math.sin(Z*4.2+Ht.phase)*.28+.15}return nt(0,0),{stadiumGroup:i,setOpenAngles:W,setZoneMode:$,setSpecialWave:j,update:nt}}function BS(){let s=document.createElement("canvas");s.width=64,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#040914"),e.addColorStop(.32,"#09152c"),e.addColorStop(.56,"#132a4f"),e.addColorStop(.72,"#1e3a5f"),e.addColorStop(1,"#0b1623"),t.fillStyle=e,t.fillRect(0,0,64,256);let i=new Bi(s);i.colorSpace=Be;let n=new ht(new ui(125,24,16),new de({map:i,side:ii,fog:!1,depthWrite:!1}));return n.name="TwilightSkyDome",n}function DS(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t;let n=i.getContext("2d"),r=y=>(y+yc/2)/yc*s,o=y=>(y-Cp)/_c*t,a=18,l=t/a;for(let y=0;y<a;y++)n.fillStyle=y%2===0?"#1b7f46":"#156c3b",n.fillRect(0,y*l,s,l+1);let c=n.createLinearGradient(r(-e.halfGoalWidth-2),0,r(e.halfGoalWidth+2),0);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,"rgba(134,239,172,0.08)"),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.fillRect(0,0,s,t),n.fillStyle="rgba(5, 22, 16, 0.36)",n.fillRect(0,0,r(-e.halfWidth),t),n.fillRect(r(e.halfWidth),0,s-r(e.halfWidth),t),n.fillRect(0,0,s,o(e.goalZ)),n.fillRect(0,o(e.startZ+6),s,t-o(e.startZ+6)),n.fillStyle="rgba(255,255,255,0.028)";for(let y=0;y<6500;y++){let M=Math.random()*s,C=Math.random()*t;n.fillRect(M,C,2,3)}n.strokeStyle="rgba(248, 252, 250, 0.92)",n.lineWidth=7;let h=r(-e.halfWidth),u=r(e.halfWidth),d=o(e.goalZ),f=o(e.startZ+6);n.strokeRect(h,d,u-h,f-d);let m=Math.min(e.halfWidth-2.2,10.2);n.strokeRect(r(-m),d,r(m)-r(-m),o(e.goalZ+16.5)-d);let g=e.halfGoalWidth+2.1;n.strokeRect(r(-g),d,r(g)-r(-g),o(e.goalZ+5.5)-d);let p=o(e.goalZ+11);n.fillStyle="rgba(248, 252, 250, 0.95)",n.beginPath(),n.arc(r(0),p,9,0,Math.PI*2),n.fill();let S=o(e.goalZ+19.6)-o(e.goalZ+11);n.beginPath(),n.arc(r(0),p,S,.56,Math.PI-.56),n.stroke();let v=o(6);n.beginPath(),n.moveTo(h,v),n.lineTo(u,v),n.stroke(),n.beginPath(),n.arc(r(0),v,128,0,Math.PI*2),n.stroke();let E=26;n.beginPath(),n.arc(h,d,E,0,Math.PI/2),n.stroke(),n.beginPath(),n.arc(u,d,E,Math.PI/2,Math.PI),n.stroke(),n.fillStyle="rgba(255, 255, 255, 0.7)",n.beginPath(),n.arc(r(0),o(e.startZ),12,0,Math.PI*2),n.fill();let b=[{dist:30,z:e.goalZ+30,tint:"rgba(226, 232, 240, 0.34)",label:"30M"},{dist:20,z:e.goalZ+20,tint:"rgba(125, 211, 252, 0.42)",label:"20M"},{dist:12,z:e.goalZ+12,tint:"rgba(253, 224, 71, 0.44)",label:"12M"}];for(let y of b){let M=o(y.z);n.save(),n.strokeStyle=y.tint,n.lineWidth=y.dist===12?6:5,n.setLineDash([22,18]),n.beginPath(),n.moveTo(h+16,M),n.lineTo(u-16,M),n.stroke(),n.restore(),n.save(),n.fillStyle=y.tint,n.font="800 38px system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="bottom",n.fillText(y.label,r(-9.2),M-10),n.fillText(y.label,r(9.2),M-10),n.restore()}return new Bi(i)}function FS(s,t){let e=new ye;e.position.set(s,0,t);let i=new ht(new Ge(.035,.04,1.55,8),new ne({color:16707722,roughness:.4}));i.position.y=.775,e.add(i);let n=new ei(.46,.3);n.translate(.23,0,0);let r=new ht(n,new de({color:16347926,side:Le}));return r.position.y=1.38,e.add(r),{group:e,cloth:r}}function OS(s){let t=new ye;t.name="TargetGoal";let e=s.postRadius,i=s.halfGoalWidth,n=s.goalHeight,r=s.goalDepth,o=s.goalZ,a=new ne({color:16317180,roughness:.22,metalness:.48,emissive:2282478,emissiveIntensity:0}),l=new Ge(e,e,n,16);for(let C of[-1,1]){let A=new ht(l,a);A.position.set(C*i,n/2,o),A.castShadow=!0,t.add(A);let L=new ht(new ui(e*1.04,12,10),a);L.position.set(C*i,n,o),t.add(L)}let c=new Ge(e,e,i*2,16),h=new ht(c,a);h.rotation.z=Math.PI/2,h.position.set(0,n,o),h.castShadow=!0,t.add(h);let u=new ne({color:9741240,roughness:.35,metalness:.6}),d=o-r;for(let C of[-1,1]){let A=new ht(new Ge(.06,.06,n,10),u);A.position.set(C*i,n/2,d),t.add(A);let L=new ht(new Ge(.06,.06,r,10),u);L.rotation.x=Math.PI/2,L.position.set(C*i,n,o-r/2),t.add(L);let D=new ht(new Ge(.055,.055,r,8),u);D.rotation.x=Math.PI/2,D.position.set(C*i,.055,o-r/2),t.add(D)}let f=new ht(new Ge(.055,.055,i*2,10),u);f.rotation.z=Math.PI/2,f.position.set(0,.055,d),t.add(f);let m=US();m.wrapS=fn,m.wrapT=fn,m.repeat.set(9,4);let _=new ne({map:m,transparent:!0,opacity:.72,side:Le,roughness:.9,depthWrite:!1}),g=new ht(new ei(i*2,n),_);g.position.set(0,n/2,d),t.add(g);let x=new ht(new ei(i*2,r),_);x.rotation.x=Math.PI/2,x.position.set(0,n,o-r/2),t.add(x);let p=new ei(r,n);for(let C of[-1,1]){let A=new ht(p,_);A.rotation.y=Math.PI/2,A.position.set(C*i,n/2,o-r/2),t.add(A)}let S=(i*2-e*2)/3,v={},E={},b={},y=[{key:"left",cx:-S},{key:"center",cx:0},{key:"right",cx:S}];for(let{key:C,cx:A}of y){let L=new ht(new ei(S-.16,.24),new de({color:3462041,transparent:!0,opacity:0,blending:vi,depthWrite:!1,side:Le}));L.rotation.x=-Math.PI/2,L.position.set(A,.032,o+.16),t.add(L),v[C]=L;let D=new ht(new ie(S-.14,.085,.12),new de({color:3462041,transparent:!0,opacity:0,blending:vi,depthWrite:!1}));D.position.set(A,n-e-.06,o+.06),t.add(D),E[C]=D;let F=new ht(new ei(S-.2,n-e*1.4),new de({color:3462041,transparent:!0,opacity:0,blending:vi,depthWrite:!1,side:Le}));F.position.set(A,(n-e)/2,o-.06),t.add(F),b[C]=F}let M=[];for(let C of[-1,1]){let A=new ye;A.position.set(C*(i-.78),n-.72,o+.05);let L=new ht(new Ps(.54,.052,12,28),new ne({color:3718648,emissive:3718648,emissiveIntensity:.35,transparent:!0,opacity:.36,roughness:.2}));A.add(L);let D=new ht(new mn(.18,.26,20),new de({color:3718648,transparent:!0,opacity:.14,side:Le,blending:vi,depthWrite:!1}));A.add(D),t.add(A),M.push({group:A,outer:L,inner:D})}return{group:t,postMat:a,openStrips:v,openCrossbars:E,openSheets:b,targetRings:M}}function US(){let s=document.createElement("canvas");s.width=128,s.height=128;let t=s.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(241, 245, 249, 0.88)",t.lineWidth=4;let e=32;for(let i=0;i<=128;i+=e)t.beginPath(),t.moveTo(i,0),t.lineTo(i,128),t.stroke(),t.beginPath(),t.moveTo(0,i),t.lineTo(128,i),t.stroke();return new Bi(s)}function zS(s){let t=new ye;t.name="LEDBoards";let e=kS();e.wrapS=fn,e.wrapT=Vi,e.repeat.set(8,1),e.colorSpace=Be;let i=new ne({map:e,emissive:2282478,emissiveMap:e,emissiveIntensity:.55,roughness:.35,metalness:.25}),n=.88,r=.28,o=new ie(r,n,_c);for(let c of[-1,1]){let h=new ht(o,i);h.position.set(c*(s.halfWidth+1.45),n/2,0),h.receiveShadow=!0,t.add(h)}let a=s.halfWidth+1.45-(s.halfGoalWidth+.85),l=new ie(a,n,r);for(let c of[-1,1]){let h=new ht(l,i);h.position.set(c*(s.halfGoalWidth+.85+a/2),n/2,s.goalZ-3),t.add(h)}return{group:t,scrollTex:e,boardMat:i}}function kS(){let s=document.createElement("canvas");s.width=512,s.height=96;let t=s.getContext("2d");return t.fillStyle="#071324",t.fillRect(0,0,512,96),t.fillStyle="#0ea5e9",t.fillRect(0,0,512,10),t.fillStyle="#10b981",t.fillRect(0,86,512,10),t.fillStyle="#e0f2fe",t.font="800 34px system-ui, -apple-system, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STRIKER POV  \u2022  BEND IT",256,50),new Bi(s)}function HS(s){let t=new ye;t.name="Grandstands";let e=GS();e.wrapS=fn,e.wrapT=fn,e.repeat.set(4,1),e.colorSpace=Be;let i=new ne({map:e,roughness:.9,metalness:.05}),n=new ne({color:1976635,roughness:.88}),r=yc+10;for(let h=0;h<4;h++){let u=1.45*(h+1),d=new ht(new ie(r,u,1.9),h===0?n:i);d.position.set(0,u/2,-40.2-h*1.9),d.receiveShadow=!0,t.add(d)}let o=new ht(new ie(r+3,.5,9.6),new ne({color:988970,roughness:.55,metalness:.35}));o.position.set(0,9.4,-43.2),o.rotation.x=.09,t.add(o);let a=new ne({color:1096065,emissive:1096065,emissiveIntensity:.9,roughness:.25}),l=new ht(new ie(r+3.1,.28,.35),a);l.position.set(0,8.95,-38.4),t.add(l);let c=_c-6;for(let h of[-1,1]){for(let d=0;d<3;d++){let f=1.3*(d+1),m=new ht(new ie(1.75,f,c),d===0?n:i);m.position.set(h*(s.halfWidth+3.1+d*1.75),f/2,0),t.add(m)}let u=new ht(new ie(.24,.22,c),a);u.position.set(h*(s.halfWidth+2.3),1.48,0),t.add(u)}return{group:t,fasciaMat:a}}function GS(){let s=document.createElement("canvas");s.width=512,s.height=128;let t=s.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,512,128);let e=["#1d4ed8","#e11d48","#f8fafc","#0ea5e9","#f59e0b","#334155","#475569"];for(let i=0;i<12;i++){let n=i*10.5+4;for(let r=0;r<64;r++){let o=r*8+i%2*3;Math.random()>.12&&(t.fillStyle=e[(i*7+r*13+Math.floor(Math.random()*5))%e.length],t.fillRect(o,n,5.5,6.5))}}return new Bi(s)}function VS(s,t,e){let i=new ye;i.position.set(s,0,t);let n=new ne({color:3359061,roughness:.42,metalness:.72}),r=new ht(new Ge(.22,.42,18.5,10),n);r.position.y=9.25,i.add(r);let o=new ht(new ie(3.6,1.5,.45),new ne({color:16317180,emissive:14742270,emissiveIntensity:1.7,roughness:.2}));o.position.y=18.5,o.lookAt(0,1,e*.45),i.add(o);let a=new de({color:14742270,transparent:!0,opacity:.055,blending:vi,depthWrite:!1,side:Le}),l=new or(8.2,26,14,1,!0);l.translate(0,-13,0);let c=new ht(l,a);c.position.y=18.3;let h=0-s,u=e*.35-t,d=-18.3,f=new H(h,d,u).normalize();return c.quaternion.setFromUnitVectors(new H(0,-1,0),f),i.add(c),{tower:i,beamMat:a}}var WS=.34,Ms=22,vc=class{constructor(t,e=WS){this.scene=t,this.radius=e,this.group=new ye,this.group.name="SoccerBall";let i=XS();i.colorSpace=Be,i.anisotropy=4;let n=new ui(this.radius,28,22),r=new ne({map:i,roughness:.28,metalness:.06});this.mesh=new ht(n,r),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.group.add(this.mesh),this.auraMesh=new ht(new ui(this.radius*1.24,18,14),new de({color:2282478,transparent:!0,opacity:0,blending:vi,depthWrite:!1})),this.group.add(this.auraMesh);let o=new mn(.12,this.radius*1.18,24),a=new de({color:330518,transparent:!0,opacity:.42,side:Le,depthWrite:!1});this.groundRing=new ht(o,a),this.groundRing.rotation.x=-Math.PI/2,this.groundRing.position.y=.028;let l=new ht(new zn(this.radius*.72,20),new de({color:132631,transparent:!0,opacity:.28,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.026,this._groundCore=l,t.add(this.group),t.add(this.groundRing),t.add(this._groundCore),this.trailGroup=new ye,this.trailGroup.name="BallFlightTrail",this._trailSegGeo=new Ge(1,.86,1,8,1,!1),this._trailSegments=[],this._trailPoints=[],this._trailSampleTimer=0;for(let c=0;c<Ms;c++){let h=new de({color:3718648,transparent:!0,opacity:0,blending:vi,depthWrite:!1}),u=new ht(this._trailSegGeo,h);u.visible=!1,this.trailGroup.add(u),this._trailSegments.push(u),this._trailPoints.push(new H)}this._trailHead=0,this._trailLength=0,this._wasInFlight=!1,this._lastPos=new H(0,this.radius,32),this._hasLastPos=!1,t.add(this.trailGroup),this._showVectors=!1,this.velArrow=new hr(new H(0,0,-1),new H,1.5,2278750,.42,.22),this.magnusArrow=new hr(new H(1,0,0),new H,1,16096779,.36,.2),this.velArrow.visible=!1,this.magnusArrow.visible=!1,t.add(this.velArrow,this.magnusArrow),this._upAxis=new H(0,1,0),this._tmpA=new H,this._tmpB=new H,this._tmpDir=new H,this._tmpVel=new H,this._tmpSpin=new H,this._tmpMagnus=new H,this._rotAxis=new H,this._deltaQuat=new hi,this._colorA=new Dt,this._colorB=new Dt}setShowVectors(t){this._showVectors=!!t,this._showVectors||(this.velArrow.visible=!1,this.magnusArrow.visible=!1)}clearTrail(){this._trailHead=0,this._trailLength=0,this._trailSampleTimer=0;for(let t=0;t<Ms;t++)this._trailSegments[t].visible=!1,this._trailSegments[t].material.opacity=0}sync(t,e=.016,{inZone:i=!1,isGoldenWave:n=!1}={}){if(!t?.pos)return;let r=Math.min(Math.max(e||0,0),.08),{pos:o,quat:a,vel:l}=t,c=t.radius??this.radius;if(this._hasLastPos&&Math.hypot(o.x-this._lastPos.x,o.y-this._lastPos.y,o.z-this._lastPos.z)>4.2&&this.clearTrail(),this._lastPos.set(o.x,o.y,o.z),this._hasLastPos=!0,this.group.position.set(o.x,o.y,o.z),a&&Number.isFinite(a.w))this.mesh.quaternion.set(a.x,a.y,a.z,a.w);else if(l&&r>0){let p=Math.hypot(l.x,l.z);p>.08&&(this._rotAxis.set(l.z,0,-l.x).normalize(),this._deltaQuat.setFromAxisAngle(this._rotAxis,p*r/c),this.mesh.quaternion.premultiply(this._deltaQuat))}this.groundRing.position.set(o.x,.028,o.z),this._groundCore.position.set(o.x,.026,o.z);let h=Math.max(0,o.y-c),u=Math.max(.42,1-h*.11);this.groundRing.scale.setScalar(u),this._groundCore.scale.setScalar(Math.max(.38,1-h*.13)),this.groundRing.material.opacity=Math.max(.1,.42-h*.045),this._groundCore.material.opacity=Math.max(.06,.28-h*.038),i?(this.auraMesh.material.color.setHex(2282478),this.auraMesh.material.opacity=t.inFlight?.34:.18,this.auraMesh.scale.setScalar(t.inFlight?1.12:1)):n?(this.auraMesh.material.color.setHex(16498468),this.auraMesh.material.opacity=t.inFlight?.28:.14,this.auraMesh.scale.setScalar(1.04)):this.auraMesh.material.opacity=0;let d=t.spin??t.angVel??t.omega,f=d?.x??0,m=d?.y??t.curve??0,_=d?.z??0,g=Math.abs(m)>1.2||Math.abs(t.curve??0)>.2,x=!!t.inFlight;if(x){this._wasInFlight||(this.clearTrail(),this._pushTrailPoint(o.x,o.y,o.z),this._trailSampleTimer=0),this._trailSampleTimer+=r;let p=this._getTrailPoint(0),S=p?Math.hypot(o.x-p.x,o.y-p.y,o.z-p.z):1;(this._trailSampleTimer>=.016||S>=.42)&&(this._pushTrailPoint(o.x,o.y,o.z),this._trailSampleTimer=0),this._updateTrailMeshes(o,i,n,g)}else(this._wasInFlight||this._trailLength>0)&&this.clearTrail();if(this._wasInFlight=x,this._showVectors&&l){this._tmpVel.set(l.x,l.y,l.z);let p=this._tmpVel.length();if(p>.35){this.velArrow.visible=!0,this.velArrow.position.set(o.x,o.y,o.z),this._tmpDir.copy(this._tmpVel).divideScalar(p),this.velArrow.setDirection(this._tmpDir);let v=se.clamp(p*.14,.85,4.2);this.velArrow.setLength(v,Math.min(.45,v*.28),.22)}else this.velArrow.visible=!1;t.magnusForce?this._tmpMagnus.set(t.magnusForce.x,t.magnusForce.y,t.magnusForce.z):(this._tmpSpin.set(f,m,_),this._tmpMagnus.crossVectors(this._tmpSpin,this._tmpVel));let S=this._tmpMagnus.length();if(S>.6&&p>1.2){this.magnusArrow.visible=!0,this.magnusArrow.position.set(o.x,o.y,o.z),this._tmpMagnus.divideScalar(S),this.magnusArrow.setDirection(this._tmpMagnus);let v=se.clamp(Math.sqrt(S)*.18,.7,3);this.magnusArrow.setLength(v,Math.min(.38,v*.3),.2)}else this.magnusArrow.visible=!1}else this.velArrow.visible=!1,this.magnusArrow.visible=!1}_pushTrailPoint(t,e,i){this._trailHead=(this._trailHead+1)%Ms,this._trailPoints[this._trailHead].set(t,e,i),this._trailLength<Ms&&this._trailLength++}_getTrailPoint(t){if(t>=this._trailLength)return null;let e=(this._trailHead-t+Ms*2)%Ms;return this._trailPoints[e]}_updateTrailMeshes(t,e,i,n){e?(this._colorA.setHex(16638023),this._colorB.setHex(2282478)):i?(this._colorA.setHex(16707722),this._colorB.setHex(16096779)):n?(this._colorA.setHex(16486972),this._colorB.setHex(15680580)):(this._colorA.setHex(8246268),this._colorB.setHex(165063));for(let r=0;r<Ms;r++){let o=this._trailSegments[r],a=r===0?this._tmpA.set(t.x,t.y,t.z):this._getTrailPoint(r-1),l=r===0?this._getTrailPoint(0):this._getTrailPoint(r);if(!a||!l){o.visible=!1;continue}this._tmpDir.subVectors(a,l);let c=this._tmpDir.length();if(c<.04){o.visible=!1;continue}let h=r/Math.max(1,Ms-1),u=this.radius*se.lerp(e?.78:.62,.09,h);o.visible=!0,this._tmpB.addVectors(a,l).multiplyScalar(.5),o.position.copy(this._tmpB),this._tmpDir.divideScalar(c),o.quaternion.setFromUnitVectors(this._upAxis,this._tmpDir),o.scale.set(u,c*1.12,u),o.material.color.copy(this._colorA).lerp(this._colorB,h),o.material.opacity=(1-h)*(1-h)*(e?.78:n?.68:.56)}}dispose(){this.group.parent?.remove(this.group),this.groundRing.parent?.remove(this.groundRing),this._groundCore.parent?.remove(this._groundCore),this.trailGroup.parent?.remove(this.trailGroup),this.velArrow.parent?.remove(this.velArrow),this.magnusArrow.parent?.remove(this.magnusArrow),this.mesh.material.map&&this.mesh.material.map.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.auraMesh.geometry.dispose(),this.auraMesh.material.dispose(),this.groundRing.geometry.dispose(),this.groundRing.material.dispose(),this._groundCore.geometry.dispose(),this._groundCore.material.dispose(),this._trailSegGeo.dispose();for(let t of this._trailSegments)t.material.dispose();this.velArrow.line.geometry.dispose(),this.velArrow.line.material.dispose(),this.velArrow.cone.geometry.dispose(),this.velArrow.cone.material.dispose(),this.magnusArrow.line.geometry.dispose(),this.magnusArrow.line.material.dispose(),this.magnusArrow.cone.geometry.dispose(),this.magnusArrow.cone.material.dispose()}};function XS(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d");t.fillStyle="#f8fafc",t.fillRect(0,0,512,256),t.strokeStyle="#94a3b8",t.lineWidth=3;for(let i=0;i<=512;i+=64)t.beginPath(),t.moveTo(i,0),t.lineTo(i,256),t.stroke();t.beginPath(),t.moveTo(0,64),t.lineTo(512,64),t.moveTo(0,128),t.lineTo(512,128),t.moveTo(0,192),t.lineTo(512,192),t.stroke(),t.strokeStyle="#0ea5e9",t.lineWidth=6,t.beginPath(),t.moveTo(0,128);for(let i=0;i<=512;i+=16)t.lineTo(i,128+Math.sin(i/512*Math.PI*4)*34);t.stroke(),t.fillStyle="#0f172a";let e=[[64,52],[192,52],[320,52],[448,52],[0,128],[128,128],[256,128],[384,128],[512,128],[64,204],[192,204],[320,204],[448,204]];for(let[i,n]of e)qS(t,i,n,24,5);return t.fillRect(0,0,512,14),t.fillRect(0,242,512,14),new Bi(s)}function qS(s,t,e,i,n){s.beginPath();for(let r=0;r<n;r++){let o=r/n*Math.PI*2-Math.PI/2,a=t+Math.cos(o)*i,l=e+Math.sin(o)*i;r===0?s.moveTo(a,l):s.lineTo(a,l)}s.closePath(),s.fill()}var Mc={PRESSER:{jersey:15680580,jerseyHex:"#ef4444",accent:16557477,accentHex:"#ffffff",shorts:1973038,socks:14427686,scale:1,shoulderScale:1},MARKER:{jersey:16347926,jerseyHex:"#f97316",accent:16701354,accentHex:"#0f172a",shorts:1579035,socks:15357964,scale:.99,shoulderScale:.98},BLOCKER:{jersey:11032055,jerseyHex:"#a855f7",accent:15324671,accentHex:"#ffffff",shorts:988970,socks:9647082,scale:1.07,shoulderScale:1.15},GK:{jersey:16436245,jerseyHex:"#facc15",accent:1120295,accentHex:"#0f172a",shorts:988970,socks:15381256,scale:1.05,shoulderScale:1.08}},Ip=[15843995,14723456,13010524,9262372],Uo=class{constructor(t,e="PRESSER",i=4){this.scene=t,this.role=typeof e=="string"&&Mc[e.toUpperCase()]?e.toUpperCase():"PRESSER",this.number=i;let n=Mc[this.role];this.root=new ye,this.root.name=`Defender_${this.role}_${i}`,this.bodyPivot=new ye,this.bodyPivot.scale.setScalar(n.scale),this.root.add(this.bodyPivot);let r=Ip[Math.abs(Math.floor(i))%Ip.length],o=new ne({color:r,roughness:.72}),a=new ne({color:i%2===0?988970:4136203,roughness:.85}),l=new ne({color:n.jersey,roughness:.52,metalness:.08}),c=new ne({color:n.accent,roughness:.45}),h=new ne({color:n.shorts,roughness:.72}),u=new ne({color:n.socks,roughness:.7}),d=new ne({color:988970,roughness:.4,metalness:.2});this._jerseyMat=l,this._textures=[];let f=.56*n.shoulderScale,m=new ht(new ie(f,.74,.36),l);m.position.y=1.18,m.castShadow=!0,this.bodyPivot.add(m);let _=new ht(new ie(f+.03,.1,.38),c);_.position.y=1.48,this.bodyPivot.add(_);let g=YS(i,n.jerseyHex,n.accentHex);g.colorSpace=Be,this._textures.push(g);let x=new de({map:g}),p=new ht(new ei(.36,.42),x);p.position.set(0,1.16,.186),this.bodyPivot.add(p);let S=new ht(new ei(.36,.42),x);S.rotation.y=Math.PI,S.position.set(0,1.16,-.186),this.bodyPivot.add(S);let v=new ht(new ie(.52*n.shoulderScale*.96,.31,.35),h);v.position.y=.72,v.castShadow=!0,this.bodyPivot.add(v),this.headGroup=new ye,this.headGroup.position.set(0,1.78,0);let E=new ht(new ui(.23,14,12),o);E.castShadow=!0,this.headGroup.add(E);let b=new ht(new ui(.244,14,10,0,Math.PI*2,0,Math.PI*.56),a);b.position.set(0,.03,-.02),this.headGroup.add(b);let y=new de({color:16317180}),M=new de({color:988970}),C=new ui(.038,8,8),A=new ui(.022,8,8);for(let k of[-.078,.078]){let X=new ht(C,y);X.position.set(k,.02,.195),this.headGroup.add(X);let W=new ht(A,M);W.position.set(k,.018,.222),this.headGroup.add(W)}this.bodyPivot.add(this.headGroup);let L=this.role==="GK"?new ne({color:16777215,roughness:.35}):o,D=f/2+.095;this._armOffsetX=D,this.leftArmPivot=Lp(-D,l,L,this.role==="GK"),this.rightArmPivot=Lp(D,l,L,this.role==="GK"),this.bodyPivot.add(this.leftArmPivot,this.rightArmPivot),this.leftLegPivot=Np(-.14,o,u,d,c),this.rightLegPivot=Np(.14,o,u,d,c),this.bodyPivot.add(this.leftLegPivot,this.rightLegPivot),this._shadow=new ht(new zn(.46,18),new de({color:264466,transparent:!0,opacity:.38,depthWrite:!1})),this._shadow.rotation.x=-Math.PI/2,this._shadow.position.y=.024,this.root.add(this._shadow);let F=this.role==="BLOCKER"?12616956:16707722;this._baseWarnColor=F,this.warningRing=new ht(new mn(.62,.86,28),new de({color:F,transparent:!0,opacity:0,side:Le,blending:vi,depthWrite:!1})),this.warningRing.rotation.x=-Math.PI/2,this.warningRing.position.y=.042,this.warningRing.visible=!1,this.root.add(this.warningRing),this._warningPulseRing=new ht(new mn(.84,.96,28),new de({color:n.jersey,transparent:!0,opacity:0,side:Le,blending:vi,depthWrite:!1})),this._warningPulseRing.rotation.x=-Math.PI/2,this._warningPulseRing.position.y=.038,this._warningPulseRing.visible=!1,this.root.add(this._warningPulseRing),this.dizzyHalo=new ye,this.dizzyHalo.position.set(0,2.26,0);let P=new ht(new Ps(.32,.022,8,22),new de({color:3718648,transparent:!0,opacity:.82}));P.rotation.x=Math.PI/2,this.dizzyHalo.add(P);let B=new de({color:16638023}),O=new oo(.085,0);for(let k=0;k<3;k++){let X=k/3*Math.PI*2,W=new ht(O,B);W.position.set(Math.cos(X)*.34,.04,Math.sin(X)*.34),this.dizzyHalo.add(W)}this.dizzyHalo.visible=!1,this.root.add(this.dizzyHalo),this._runCycle=Math.random()*Math.PI*2,this._lastTime=0,t.add(this.root)}sync(t={},e=0){let i=t.pos?.x??t.x??0,n=t.pos?.z??t.z??0,r=!!t.jumping,o=!!t.sliding,a=t.pos?.y??t.y,l=r&&Number.isFinite(a)?a:0;this.root.position.set(i,l,n),Number.isFinite(t.facing)?this.root.rotation.y=t.facing:this.root.rotation.y=0;let c=this._lastTime>0?Math.min(.08,Math.max(0,e-this._lastTime)):.016;this._lastTime=e;let h=t.vel?.x??t.vx??0,u=t.vel?.z??t.vz??0,d=t.speed??Math.hypot(h,u),f=se.clamp(d/6.5,0,1.2);Number.isFinite(t.runCycle)?this._runCycle=t.runCycle:this._runCycle+=c*(2.5+f*9.5);let m=t.stunTimer??0,_=!!t.beaten,g=!!t.warning,x=!!t.angleClosing,p=typeof t.role=="string"&&t.role.length>0?t.role.toUpperCase():this.role,S=se.clamp(t.diveProgress??0,0,1),v=t.diveDir?Math.sign(t.diveDir):1,E=this.role==="GK"&&S>.01;if(this.bodyPivot.position.set(0,0,0),this.bodyPivot.rotation.set(0,0,0),this.headGroup.rotation.set(0,0,0),this.leftArmPivot.position.set(-this._armOffsetX,1.44,0),this.rightArmPivot.position.set(this._armOffsetX,1.44,0),this.leftArmPivot.rotation.set(0,0,0),this.rightArmPivot.rotation.set(0,0,0),this.leftLegPivot.position.set(-.14,.62,0),this.rightLegPivot.position.set(.14,.62,0),this.leftLegPivot.rotation.set(0,0,0),this.rightLegPivot.rotation.set(0,0,0),this._shadow.position.y=.024-l,this.warningRing.position.y=.042-l,this._warningPulseRing.position.y=.038-l,this.warningRing.material.color.setHex(this._baseWarnColor),this._warningPulseRing.material.color.setHex(Mc[this.role].jersey),o&&m<=0&&!_?(this._jerseyMat.emissive.setHex(15680580),this._jerseyMat.emissiveIntensity=.3+.22*Math.sin(e*24)):(this._jerseyMat.emissive.setHex(g?Mc[this.role].jersey:0),this._jerseyMat.emissiveIntensity=g?.25+.2*Math.sin(e*16):0),E){let y=Math.sin(S*Math.PI);this.bodyPivot.position.y=.28+y*.62,this.bodyPivot.rotation.z=-v*(1.28*Math.min(1,S*1.35)),this.bodyPivot.rotation.x=.14,this.leftArmPivot.rotation.x=-2.85,this.rightArmPivot.rotation.x=-2.85,this.leftArmPivot.rotation.z=.14,this.rightArmPivot.rotation.z=-.14,this.leftLegPivot.rotation.x=.22,this.rightLegPivot.rotation.x=-.12,this._shadow.scale.set(1.85,.72,1),this._shadow.material.opacity=Math.max(.14,.36-y*.16),this.dizzyHalo.visible=!1}else if(m>0){let y=Math.sin(e*13.5),M=Number.isFinite(t.stunDir)&&t.stunDir!==0?Math.sign(t.stunDir):1;this.bodyPivot.position.y=-.16+Math.abs(y)*.04,this.bodyPivot.rotation.z=M*.34+y*.14,this.bodyPivot.rotation.x=-.24,this.headGroup.rotation.z=-y*.22,this.leftArmPivot.rotation.z=-.95-y*.25,this.rightArmPivot.rotation.z=.95-y*.25,this.leftArmPivot.rotation.x=-.4,this.rightArmPivot.rotation.x=.35,this.leftLegPivot.rotation.x=.32,this.rightLegPivot.rotation.x=-.36,this.leftLegPivot.rotation.z=-.18,this.rightLegPivot.rotation.z=.22,this.dizzyHalo.visible=!0,this.dizzyHalo.rotation.y=e*6.5,this.dizzyHalo.position.set(M*.24,2.08+y*.04,-.18),this._shadow.scale.setScalar(1),this._shadow.material.opacity=.34}else if(_)this.bodyPivot.position.y=-.26,this.bodyPivot.rotation.x=.42,this.headGroup.rotation.x=.38,this.leftArmPivot.rotation.x=-.58,this.rightArmPivot.rotation.x=-.58,this.leftArmPivot.rotation.z=-.18,this.rightArmPivot.rotation.z=.18,this.leftLegPivot.rotation.x=-.28,this.rightLegPivot.rotation.x=-.28,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(.95),this._shadow.material.opacity=.26;else if(o)this.bodyPivot.position.set(0,.24,.42),this.bodyPivot.rotation.x=-1.12,this.headGroup.rotation.x=.65,this.rightLegPivot.rotation.set(-.18,0,.06),this.leftLegPivot.rotation.set(.42,0,-.78),this.leftArmPivot.rotation.set(.45,0,-1.18),this.rightArmPivot.rotation.set(.35,0,1.18),this.dizzyHalo.visible=!1,this._shadow.scale.set(1.25,1.95,1),this._shadow.material.opacity=.42;else if(r){this.bodyPivot.position.y=-.05,this.bodyPivot.rotation.x=.04,this.headGroup.rotation.x=.14,this.leftArmPivot.position.set(-this._armOffsetX+.04,1.42,.08),this.rightArmPivot.position.set(this._armOffsetX-.04,1.42,.05),this.leftArmPivot.rotation.set(-.72,0,.66),this.rightArmPivot.rotation.set(-.66,0,-.66),this.leftLegPivot.position.set(-.12,.62,0),this.rightLegPivot.position.set(.12,.62,0),this.leftLegPivot.rotation.set(-.16,0,.03),this.rightLegPivot.rotation.set(-.16,0,-.03),this.dizzyHalo.visible=!1;let y=Math.max(.5,1-l*.35);this._shadow.scale.setScalar(y),this._shadow.material.opacity=Math.max(.14,.38-l*.18)}else if(p==="GK"&&x){this.bodyPivot.position.y=-.1,this.bodyPivot.rotation.x=.16,this.headGroup.rotation.x=-.14,this.leftArmPivot.rotation.z=-1.08,this.rightArmPivot.rotation.z=1.08,this.leftArmPivot.rotation.x=-.28+Math.sin(e*6)*.08,this.rightArmPivot.rotation.x=-.28-Math.sin(e*6)*.08;let y=Math.sin(this._runCycle)*.22*f;this.leftLegPivot.position.set(-.18,.62,0),this.rightLegPivot.position.set(.18,.62,0),this.leftLegPivot.rotation.x=y,this.rightLegPivot.rotation.x=-y,this.leftLegPivot.rotation.z=-.34,this.rightLegPivot.rotation.z=.34,this.dizzyHalo.visible=!1,this._shadow.scale.set(1.48,.96,1),this._shadow.material.opacity=.44}else if(this.role==="BLOCKER"){let y=Math.sin(this._runCycle*1.1)*.045;this.bodyPivot.position.y=-.06+Math.abs(y),this.bodyPivot.rotation.x=.14,this.leftArmPivot.rotation.z=-1.12,this.rightArmPivot.rotation.z=1.12,this.leftArmPivot.rotation.x=-.26+Math.sin(e*5)*.1,this.rightArmPivot.rotation.x=-.26-Math.sin(e*5)*.1;let M=Math.sin(this._runCycle)*.32*Math.max(.25,f);this.leftLegPivot.rotation.x=M,this.rightLegPivot.rotation.x=-M,this.leftLegPivot.rotation.z=-.18,this.rightLegPivot.rotation.z=.18,this.dizzyHalo.visible=!1,this._shadow.scale.set(1.18,.96,1),this._shadow.material.opacity=.4}else if(this.role==="GK"){let y=Math.abs(Math.sin(e*5.2))*.06;this.bodyPivot.position.y=-.08+y,this.bodyPivot.rotation.x=.18,this.leftArmPivot.rotation.z=-.68,this.rightArmPivot.rotation.z=.68,this.leftArmPivot.rotation.x=-.82,this.rightArmPivot.rotation.x=-.82;let M=Math.sin(this._runCycle)*.25*f;this.leftLegPivot.rotation.x=M,this.rightLegPivot.rotation.x=-M,this.leftLegPivot.rotation.z=-.16,this.rightLegPivot.rotation.z=.16,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(1.08),this._shadow.material.opacity=.38}else{let y=Math.sin(this._runCycle)*.78*Math.max(.18,f);this.bodyPivot.position.y=Math.abs(Math.sin(this._runCycle))*.08*f,this.bodyPivot.rotation.x=.16*f+(g?.16:0),this.leftArmPivot.rotation.x=-y*.85,this.rightArmPivot.rotation.x=y*.85,this.leftArmPivot.rotation.z=g?-.35:-.1,this.rightArmPivot.rotation.z=g?.35:.1,this.leftLegPivot.rotation.x=y,this.rightLegPivot.rotation.x=-y,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(1),this._shadow.material.opacity=.38}let b=(g||o)&&m<=0&&!_;if(this.warningRing.visible=b,this._warningPulseRing.visible=b,b)if(o){this.warningRing.material.color.setHex(16720962),this._warningPulseRing.material.color.setHex(15680580);let y=.5+.5*Math.sin(e*26);this.warningRing.scale.setScalar(1+y*.3),this.warningRing.material.opacity=.72+y*.28;let M=e*4.2%1;this._warningPulseRing.scale.setScalar(.9+M*1.1),this._warningPulseRing.material.opacity=(1-M)*.85}else{let y=.5+.5*Math.sin(e*18);this.warningRing.scale.setScalar(.95+y*.18),this.warningRing.material.opacity=.55+y*.4;let M=e*2.6%1;this._warningPulseRing.scale.setScalar(.85+M*.85),this._warningPulseRing.material.opacity=(1-M)*.65}}dispose(){this.root.parent?.remove(this.root);let t=new Set,e=new Set;this.root.traverse(i=>{i.geometry&&t.add(i.geometry),i.material&&(Array.isArray(i.material)?i.material.forEach(n=>e.add(n)):e.add(i.material))});for(let i of t)i.dispose();for(let i of e)i.dispose();for(let i of this._textures)i.dispose();this._textures.length=0}};function Lp(s,t,e,i){let n=new ye;n.position.set(s,1.44,0);let r=new ht(new ie(.17,.28,.17),t);r.position.y=-.14,r.castShadow=!0,n.add(r);let o=new ht(new ie(.145,.3,.145),e);if(o.position.y=-.41,o.castShadow=!0,n.add(o),i){let a=new ht(new ie(.2,.19,.19),e);a.position.set(0,-.58,.02),n.add(a)}return n}function Np(s,t,e,i,n){let r=new ye;r.position.set(s,.62,0);let o=new ht(new ie(.19,.26,.19),t);o.position.y=-.13,o.castShadow=!0,r.add(o);let a=new ht(new ie(.175,.28,.175),e);a.position.y=-.39,a.castShadow=!0,r.add(a);let l=new ht(new ie(.184,.05,.184),n);l.position.y=-.29,r.add(l);let c=new ht(new ie(.19,.12,.32),i);return c.position.set(0,-.56,.06),c.castShadow=!0,r.add(c),r}function YS(s,t,e){let i=document.createElement("canvas");i.width=128,i.height=128;let n=i.getContext("2d");return n.fillStyle=t,n.fillRect(0,0,128,128),n.fillStyle="rgba(255, 255, 255, 0.14)",n.fillRect(50,0,28,128),n.fillStyle=e,n.font="900 78px system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(s),64,68),new Bi(i)}var Id="striker_pov_player_name_v1",kp="striker_pov_shot_style_v2",Hp="striker_pov_fk_tutorial_v1",wn={ANGLE_CURL:{shortLabel:"A \uBC29\uD5A5",hint:"\u2191 \uC9C1\uC120 \xB7 \u2197 \uC6B0\uCE21 \uAC10\uC544\uCC28\uAE30 \xB7 \u2196 \uC88C\uCE21 \uAC10\uC544\uCC28\uAE30",strip:"\uD0ED \uC794\uBC1C \xB7 \u2190\u2192 \uBCFC\uD130\uCE58 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2191/\u2196/\u2197 \uC29B"},ARC_DRAW:{shortLabel:"B \uADA4\uC801",hint:"\u2197 \uB300\uAC01 \uC9C1\uC120\uAC15\uC29B \xB7 ( \uC6B0\uCE21 \uAC10\uAE30 \xB7 ) \uC88C\uCE21 \uAC10\uAE30",strip:"\uD0ED \uC794\uBC1C \xB7 \u2190\u2192 \uBCFC\uD130\uCE58 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2197/( ) \uC29B"},HOOK_FLICK:{shortLabel:"C \uB05D\uAEBE\uAE30",hint:"\uC704\uB85C \uAE0B\uB2E4 \uB05D\uC5D0\uC11C \u2192 \uC6B0\uCE21\uAC10\uAE30 \xB7 \u2190 \uC88C\uCE21\uAC10\uAE30",strip:"\uD0ED \uC794\uBC1C \xB7 \u2190\u2192 \uBCFC\uD130\uCE58 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2191\u2192/\u2190 \uC29B"},IMPACT_STRIKE:{shortLabel:"D \uC784\uD329\uD2B8",hint:"\uCD9C\uBC1C \uC804 \uAFB9(\uBC31\uC2A4\uC719) \u2192 \uACF5\uC744 \uD1B5\uACFC\uD574 \uC704\uB85C \uC2A4\uC640\uC774\uD504! (\uC606\uBA74=\uAC10\uAE30 \xB7 \uC544\uB7AB\uBA74=\uCE69)",strip:"\uD0ED \uC794\uBC1C \xB7 \u2190\u2192 \uBCFC\uD130\uCE58 \xB7 \u21C4 \uD32C\uD140 \xB7 \uACF5 \uC704\uB85C \uC29B"}},Bp=new H,Dp=new H,Fp=new H,ZS={gravityScale:1,frictionScale:1,restitutionScale:1,curveScale:1},KS=document.getElementById("canvas-container"),Ho=document.getElementById("gesture-canvas"),ki=new jr;ki.background=new Dt(396572);ki.fog=new Jr(529190,.0082);var Oi=new ci(68,window.innerWidth/Math.max(1,window.innerHeight),.2,180),$S=()=>window.innerWidth<768,An=new Gl({antialias:!0,powerPreference:"high-performance"});An.setSize(window.innerWidth,window.innerHeight);An.setPixelRatio(Math.min(window.devicePixelRatio||1,2));An.shadowMap.enabled=!0;An.shadowMap.type=ja;An.toneMapping=po;An.toneMappingExposure=1.12;KS.appendChild(An.domElement);var JS=new lo(14412542,995100,.95);ki.add(JS);var Ki=new lr(16317180,1.48);Ki.position.set(14,34,24);Ki.castShadow=!0;var Gp=$S()?1024:2048;Ki.shadow.mapSize.width=Gp;Ki.shadow.mapSize.height=Gp;Ki.shadow.camera.near=4;Ki.shadow.camera.far=110;Ki.shadow.camera.left=-22;Ki.shadow.camera.right=22;Ki.shadow.camera.top=42;Ki.shadow.camera.bottom=-42;Ki.shadow.bias=-5e-4;ki.add(Ki);var Vp=new lr(3718648,.52);Vp.position.set(-18,16,-28);ki.add(Vp);var ni=Pp(ki,rt),bt=new Yl,xe=new dc,De=new mc(rt),Fe=new fc(rt),Wp=new Fo,pe=new gc(Wp),_e=new xc(Oi,ki,rt),$n=new vc(ki,rt.ballRadius),Ac=new Map,Jn=null;function jS(){for(let s of Ac.values())s.dispose();Ac.clear(),Jn&&(Jn.dispose(),Jn=null)}function Cc(s,t){jS();for(let e of s){let i=new Uo(ki,e.role,e.number);i.sync({...e,stunDir:e.stunVelX?Math.sign(e.stunVelX):1},Tr),Ac.set(e.id,i)}t&&(Jn=new Uo(ki,"GK",t.number),Jn.sync(t,Tr))}function QS(s){let t=Fe.getDefenders();for(let e of t){let i=Ac.get(e.id);i&&i.sync({...e,stunDir:e.stunVelX?Math.sign(e.stunVelX):1},s)}Jn&&Jn.sync(Fe.getGoalkeeper(),s)}function Pr(){let s=Fe.getDefenders();for(let r of s)xe.syncDefenderBody(r.id,r.x,r.z,.62,1.85,r.active&&!r.beaten&&r.stunTimer<=0,r.y??0);let t=Fe.getGoalkeeper(),e=!!t.reacting&&(t.diveProgress??0)>=.25,i=e?1.5:1.82,n=e?.78:.91;xe.syncGoalkeeperBody(t.x,n,t.z,t.blockWidth??1.24,i)}function tb(s){let t=s.spinY||0;return{...s,curve:t,spin:{x:0,y:-t*18,z:0}}}var bc=[],eb=new ie(.22,.22,.05);function Sc(s=0,t=1.6,e=!1){let i=e?[16436245,16096779,2282478,16317180,16707722]:[2282478,3462041,16436245,16317180,3718648];for(let n=0;n<48;n++){let r=new de({color:i[n%i.length],side:Le}),o=new ht(eb,r);o.position.set(s+(Math.random()-.5)*4.2,Math.max(.8,t)+(Math.random()-.3)*1.6,rt.goalZ+(Math.random()-.5)*1.8),ki.add(o),bc.push({mesh:o,vx:(Math.random()-.5)*9.5,vy:4.5+Math.random()*8.5,vz:2+Math.random()*8.5,rx:(Math.random()-.5)*11,ry:(Math.random()-.5)*11,life:1.9+Math.random()*.6})}}function ib(s){for(let t=bc.length-1;t>=0;t--){let e=bc[t];if(e.life-=s,e.life<=0){ki.remove(e.mesh),e.mesh.material.dispose(),bc.splice(t,1);continue}e.vy-=12.5*s,e.mesh.position.x+=e.vx*s,e.mesh.position.y+=e.vy*s,e.mesh.position.z+=e.vz*s,e.mesh.rotation.x+=e.rx*s,e.mesh.rotation.y+=e.ry*s}}var I={zoneVignette:document.getElementById("zone-vignette"),impactFlash:document.getElementById("impact-flash"),hudTop:document.getElementById("hud-top"),scoreValue:document.getElementById("score-value"),beatTarget:document.getElementById("beat-target"),comboPill:document.getElementById("combo-pill"),comboValue:document.getElementById("combo-value"),comboMult:document.getElementById("combo-mult"),waveBadge:document.getElementById("wave-badge"),btnWavePrev:document.getElementById("btn-wave-prev"),btnWaveNext:document.getElementById("btn-wave-next"),defAhead:document.getElementById("def-ahead"),defChip:document.querySelector(".tele-def"),goalDist:document.getElementById("goal-dist"),heartsRow:document.getElementById("hearts-row"),btnMute:document.getElementById("btn-mute"),btnLab:document.getElementById("btn-lab"),btnRestart:document.getElementById("btn-restart"),btnHudHome:document.getElementById("btn-hud-home"),shotLabTop:document.getElementById("shot-lab-top"),shotLabTelemetry:document.getElementById("shot-lab-telemetry"),btnLabMute:document.getElementById("btn-lab-mute"),btnLabPhysics:document.getElementById("btn-lab-physics"),btnShotLabHome:document.getElementById("btn-shot-lab-home"),btnFkGuide:document.getElementById("btn-fk-guide"),fkTutorialModal:document.getElementById("fk-tutorial-modal"),fkTutorialCanvas:document.getElementById("fk-tutorial-canvas"),btnFkStart:document.getElementById("btn-fk-start"),shotLabPanel:document.getElementById("shot-lab-panel"),shotStyleHint:document.getElementById("shot-style-hint"),shotStyleBtns:Array.from(document.querySelectorAll("[data-shot-style]")),labPosBtns:Array.from(document.querySelectorAll("[data-lab-pos]")),labDistBtns:Array.from(document.querySelectorAll("[data-lab-dist]")),labDefBtns:Array.from(document.querySelectorAll("[data-lab-def]")),btnLabVec:document.getElementById("btn-lab-vec"),physicsLab:document.getElementById("physics-lab"),btnLabClose:document.getElementById("btn-lab-close"),btnLabReset:document.getElementById("btn-lab-reset"),sliderGravity:document.getElementById("slider-gravity"),valGravity:document.getElementById("val-gravity"),sliderFriction:document.getElementById("slider-friction"),valFriction:document.getElementById("val-friction"),sliderRestitution:document.getElementById("slider-restitution"),valRestitution:document.getElementById("val-restitution"),sliderCurve:document.getElementById("slider-curve"),valCurve:document.getElementById("val-curve"),toggleVectors:document.getElementById("toggle-vectors"),waveBanner:document.getElementById("wave-banner"),waveBannerKicker:document.getElementById("wave-banner-kicker"),waveBannerTitle:document.getElementById("wave-banner-title"),calloutLayer:document.getElementById("callout-layer"),impactCard:document.getElementById("impact-card"),impactGrade:document.getElementById("impact-grade"),impactCanvas:document.getElementById("impact-analyzer-canvas"),impSpd:document.getElementById("imp-spd"),impSpin:document.getElementById("imp-spin"),impLoft:document.getElementById("imp-loft"),impTiming:document.getElementById("imp-timing"),skillToast:document.getElementById("skill-toast"),resolutionCard:document.getElementById("resolution-card"),resKicker:document.getElementById("res-kicker"),resTitle:document.getElementById("res-title"),resPoints:document.getElementById("res-points"),resSub:document.getElementById("res-sub"),resChips:document.getElementById("res-chips"),recordToast:document.getElementById("record-toast"),gestureStrip:document.getElementById("gesture-strip"),overlayTitle:document.getElementById("overlay-title"),titleDemoCanvas:document.getElementById("title-demo-canvas"),playerNameInput:document.getElementById("player-name-input"),btnStart:document.getElementById("btn-start"),btnPractice:document.getElementById("btn-practice"),btnShotLab:document.getElementById("btn-shot-lab"),btnFreeKick:document.getElementById("btn-freekick"),btnTitleGuide:document.getElementById("btn-title-guide"),titleGuideSheet:document.getElementById("title-guide-sheet"),btnTitleGuideClose:document.getElementById("btn-title-guide-close"),titleTickerViewport:document.querySelector(".title-ticker-viewport"),titleTickerGroupA:document.getElementById("title-ticker-group-a"),titleTickerGroupB:document.getElementById("title-ticker-group-b"),btnTitleBoard:document.getElementById("btn-title-board"),titleBoardSheet:document.getElementById("title-board-sheet"),btnTitleBoardClose:document.getElementById("btn-title-board-close"),titleLeaderboard:document.getElementById("title-leaderboard"),overlayGameOver:document.getElementById("overlay-gameover"),goRecordBadge:document.getElementById("go-record-badge"),goScore:document.getElementById("go-score"),goRankPill:document.getElementById("go-rank-pill"),goName:document.getElementById("go-name"),goStatWave:document.getElementById("go-stat-wave"),goStatGoals:document.getElementById("go-stat-goals"),goStatCombo:document.getElementById("go-stat-combo"),goStatLongest:document.getElementById("go-stat-longest"),gameoverLeaderboard:document.getElementById("gameover-leaderboard"),btnRematch:document.getElementById("btn-rematch"),btnShare:document.getElementById("btn-share"),btnHome:document.getElementById("btn-home"),toast:document.getElementById("toast")},Ot="MATCH",Ft="TITLE",bi=0,Tr=0,Ci=1,Tn=null,Pi=!1,Fd=2,jn=!1,Ld=0,Ir=0,Ve=0,mi=null,Zi=0,Yi=0,zo=0,ko=0,Ec=0,Tc=0,wr=0,zi=!1,Ar=!1,Rr=!1,Lr=3;function Od(s){let t=Math.max(1,Math.floor(Number(s)||1)),e=t%100;if(e>=11&&e<=13)return`${t}th`;switch(t%10){case 1:return`${t}st`;case 2:return`${t}nd`;case 3:return`${t}rd`;default:return`${t}th`}}function Rn(s){Ar=!!s,Ar&&(Rr=!1,I.titleGuideSheet?.classList.add("hidden")),I.titleBoardSheet&&I.titleBoardSheet.classList.toggle("hidden",!Ar)}function Qn(s){Rr=!!s,Rr&&(Ar=!1,I.titleBoardSheet?.classList.add("hidden")),I.titleGuideSheet&&I.titleGuideSheet.classList.toggle("hidden",!Rr)}function nb(s){if(!I.titleTickerGroupA||!I.titleTickerGroupB)return;let t=()=>{let e=document.createDocumentFragment(),i=document.createElement("span");i.className="ticker-live-tag",i.textContent="LIVE RANKING",e.appendChild(i);let n=()=>{let r=document.createElement("span");r.className="ticker-sep",r.textContent="\xB7",e.appendChild(r)};if(s&&s.length>0)s.forEach((r,o)=>{let a=o+1;n();let l=document.createElement("span");l.className=a===1?"ticker-item is-top":"ticker-item";let c=document.createElement("b");c.textContent=Od(a);let h=document.createTextNode(r.name),u=document.createElement("em");u.textContent=`${r.score.toLocaleString()} PTS`,l.append(c,h,u),e.appendChild(l)});else{let r=["\uC544\uC9C1 \uB4F1\uB85D\uB41C \uAE30\uB85D\uC774 \uC5C6\uC5B4\uC694","\uCCAB \uBC88\uC9F8 1st \uC2A4\uD2B8\uB77C\uC774\uCEE4\uC5D0 \uB3C4\uC804\uD558\uC138\uC694","\uACF5 \uC606\uC744 \uAC10\uC544 \uCC28 \uCF54\uB108\uB97C \uB178\uB824\uBCF4\uC138\uC694"];for(let o of r){n();let a=document.createElement("span");a.className="ticker-item",a.textContent=o,e.appendChild(a)}}return n(),e};I.titleTickerGroupA.replaceChildren(t()),I.titleTickerGroupB.replaceChildren(t())}var Ui={x:0,y:rt.ballRadius,z:-14.8},Op=3.6,wc=0,Nd=-1,Rc=!1,Up=new hi;function sb(){if(!I.titleDemoCanvas)return;let s=window.innerWidth,t=Math.max(1,window.innerHeight),e=Math.min(window.devicePixelRatio||1,2);I.titleDemoCanvas.width=Math.round(s*e),I.titleDemoCanvas.height=Math.round(t*e)}function rb(){if(!I.titleDemoCanvas)return;let s=I.titleDemoCanvas.getContext("2d");s&&(s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,I.titleDemoCanvas.width,I.titleDemoCanvas.height)),Rc=!1}function ob(s,t){if(s>=1.18&&s<2.95){let e=Math.min(1,(s-1.18)/1.28),i=t*2.25*e-t*4.55*e*e,n=e<1?rt.ballRadius+3.42*e-1.94*e*e:Math.max(rt.ballRadius,1.7-(s-2.46)*2.1),r=Ui.z-20.2*e,o=(t*2.25-t*9.1*e)/1.28,a=e<1?(3.42-3.88*e)/1.28:0,l=e<1?-20.2/1.28:0;return{pos:{x:i,y:n,z:r},quat:Up,vel:{x:o,y:a,z:l},inFlight:s<2.55,curve:-t*1.35,spin:{x:0,y:t*24,z:0}}}return{pos:{x:Ui.x,y:Ui.y,z:Ui.z},quat:Up,vel:{x:0,y:0,z:0},inFlight:!1,curve:0,spin:{x:0,y:t*.8,z:0}}}function ab(s,t,e){if(!I.titleDemoCanvas)return;let i=I.titleDemoCanvas.getContext("2d");if(!i)return;let n=window.innerWidth,r=Math.max(1,window.innerHeight),o=Math.min(window.devicePixelRatio||1,2);if(i.setTransform(o,0,0,o,0,0),i.clearRect(0,0,n,r),Ft!=="TITLE"||Ar||Rr||!e){Rc=!1;return}let a=(m,_,g)=>Math.max(_,Math.min(g,m)),l=m=>m<.5?4*m*m*m:1-Math.pow(-2*m+2,3)/2,c=m=>1-Math.pow(1-m,3),h=(m,_,g,x)=>{let p=1-x;return{x:p*p*m.x+2*p*x*_.x+x*x*g.x,y:p*p*m.y+2*p*x*_.y+x*x*g.y}},u=e.cx,d=e.cy,f=a(e.r,24,44);if(s<1.42){let m=s<1.18?.6+.32*Math.sin(s*9):1-a((s-1.18)/.24,0,1);i.save(),i.strokeStyle=`rgba(255, 255, 255, ${m*.22})`,i.lineWidth=1.25,i.beginPath(),i.arc(u,d,f+7,0,Math.PI*2),i.stroke(),i.strokeStyle=`rgba(52, 211, 153, ${m})`,i.lineWidth=3.2,i.lineCap="round",i.beginPath(),t>0?i.arc(u,d,f+7,-.82,.82):i.arc(u,d,f+7,Math.PI-.82,Math.PI+.82),i.stroke();let _=t>0?"\uC6B0\uCE21 \uC606\uBA74 \uAC10\uC544\uCC28\uAE30":"\uC88C\uCE21 \uC606\uBA74 \uAC10\uC544\uCC28\uAE30";i.font='700 11px "Pretendard", "Noto Sans KR", -apple-system, sans-serif';let x=i.measureText(_).width+16,p=22,S=u-x*.5,v=d+f+16;i.fillStyle=`rgba(6, 12, 22, ${m*.72})`,i.beginPath(),typeof i.roundRect=="function"?i.roundRect(S,v,x,p,11):i.rect(S,v,x,p),i.fill(),i.fillStyle=`rgba(248, 250, 252, ${m*.92})`,i.textAlign="center",i.textBaseline="middle",i.fillText(_,u,v+p*.5+.5),i.restore()}if(s>=1.12&&s<1.98){let m=a((s-1.12)/.86,0,1),_=u+t*f*.92,g=d-f*.06;i.save(),i.strokeStyle=`rgba(52, 211, 153, ${(1-m)*.9})`,i.lineWidth=2.4,i.beginPath(),i.arc(_,g,6+c(m)*26,0,Math.PI*2),i.stroke(),i.strokeStyle=`rgba(255, 255, 255, ${(1-m)*.95})`,i.lineWidth=1.6,i.beginPath(),i.arc(_,g,3+c(m)*16,0,Math.PI*2),i.stroke();let x=a(1-(s-1.35)/.62,0,1);if(x>.02){let p=f+15,S=-Math.PI*.82,v=-Math.PI*.18;i.strokeStyle=`rgba(52, 211, 153, ${x})`,i.fillStyle=`rgba(52, 211, 153, ${x})`,i.lineWidth=2.5,i.lineCap="round",i.beginPath(),t>0?i.arc(u,d,p,v,S,!0):i.arc(u,d,p,S,v,!1),i.stroke();let E=t>0?S:v,b=E+(t>0?-Math.PI/2:Math.PI/2),y=u+Math.cos(E)*p,M=d+Math.sin(E)*p;i.beginPath(),i.moveTo(y,M),i.lineTo(y-Math.cos(b-.55)*6.5,M-Math.sin(b-.55)*6.5),i.lineTo(y-Math.cos(b+.55)*6.5,M-Math.sin(b+.55)*6.5),i.closePath(),i.fill()}i.restore()}if(s>=.35&&s<1.9){let m=a((s-.35)/.95,0,1),_=l(m),g=a((s-.35)/.15,0,1),x=s>1.38?1-a((s-1.38)/.52,0,1):1,p=g*x,S={x:u+t*f*.42,y:d+f*2.15},v={x:u+t*f*1.88,y:d+f*.12},E={x:u-t*f*.96,y:d-f*2.4},b=26,y=Math.max(0,_-.62),M=h(S,v,E,_);for(let C=1;C<=b;C++){let A=y+(_-y)*(C-1)/b,L=y+(_-y)*C/b;if(L<=A)continue;let D=h(S,v,E,A),F=h(S,v,E,L),P=C/b;i.save(),i.lineCap="round",i.strokeStyle=`rgba(52, 211, 153, ${p*P*.5})`,i.lineWidth=2.8+P*11,i.beginPath(),i.moveTo(D.x,D.y),i.lineTo(F.x,F.y),i.stroke(),i.strokeStyle=`rgba(255, 255, 255, ${p*P*.94})`,i.lineWidth=1.4+P*4.8,i.beginPath(),i.moveTo(D.x,D.y),i.lineTo(F.x,F.y),i.stroke(),i.restore()}s<=1.42&&(i.save(),i.globalAlpha=p,i.fillStyle="rgba(255, 255, 255, 0.22)",i.beginPath(),i.arc(M.x,M.y,12,0,Math.PI*2),i.fill(),i.strokeStyle="#34d399",i.lineWidth=2.2,i.beginPath(),i.arc(M.x,M.y,8.5,0,Math.PI*2),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.arc(M.x,M.y,4,0,Math.PI*2),i.fill(),i.restore())}Rc=!0}var Go=null,Er={...ZS},Ei=db(),ze={x:0,distance:20,defenderMode:"SWAY"},Nr=null;function Pc(){return Pi||Ot==="FREE_KICK"||Ot==="SHOT_LAB"&&ze.defenderMode==="FREE_KICK"}function lb(){try{return window.localStorage?.getItem(Hp)==="1"}catch{return!1}}function cb(){try{window.localStorage?.setItem(Hp,"1")}catch{}}function Vo(){if(!I.btnFkGuide)return;let s=Pc()&&Ft!=="TITLE"&&Ft!=="GAME_OVER";I.btnFkGuide.classList.toggle("hidden",!s),I.btnFkGuide.classList.toggle("shot-lab-pos",Ot==="SHOT_LAB")}function Xp(){I.fkTutorialModal&&(jn=!0,Ld=0,I.fkTutorialModal.classList.remove("hidden"),Pe.setEnabled(!1),Zp(0))}function hb(){cb(),jn=!1,I.fkTutorialModal&&I.fkTutorialModal.classList.add("hidden"),Pe.setEnabled(!zi&&Ft==="DRIBBLE")}function Ud(){lb()||Xp()}function db(){try{let s=window.localStorage?.getItem(kp);return yr.includes(s)?s:"IMPACT_STRIKE"}catch{return"IMPACT_STRIKE"}}function ub(s){try{window.localStorage?.setItem(kp,s)}catch{}}function fb(){try{let s=window.localStorage?.getItem(Id);return s?s.slice(0,12):""}catch{return""}}function qp(s){try{s?window.localStorage?.setItem(Id,s):window.localStorage?.removeItem(Id)}catch{}}function zd(){return(I.playerNameInput?.value.trim()||""||"STRIKER").slice(0,12)}function Ic(s,t){s.classList.remove(t),s.offsetWidth,s.classList.add(t)}function zs(s){I.impactFlash.className="",I.impactFlash.offsetWidth,I.impactFlash.className=`flash-${s}`}function Ue(s,t="cyan",e=.85){I.skillToast.textContent=s,I.skillToast.className=`skill-toast ${t}`,Ic(I.skillToast,t),zo=e}function hn(){I.skillToast.classList.add("hidden"),zo=0}function Bd(s=1.6){I.recordToast.classList.remove("hidden"),Ic(I.recordToast,"record-banner"),Ec=s}function Yp(s,t=2){I.toast.textContent=s,I.toast.classList.remove("hidden"),Tc=t}function Lc(){I.waveBanner.classList.add("hidden")}function pb(s,t,e){I.waveBanner.className="wave-banner";let i=Ot==="PRACTICE";t==="GOLDEN"?(I.waveBanner.classList.add("golden"),I.waveBannerKicker.textContent=i?"PRACTICE \xB7 \u2605 GOLDEN":"\u2605 GOLDEN WAVE",I.waveBannerTitle.textContent=i?`WAVE ${s} \xB7 ${e} DEF`:"\uACE8 \uB123\uC73C\uBA74 +1\u2665"):t==="WALL"?(I.waveBanner.classList.add("wall"),I.waveBannerKicker.textContent=i?"PRACTICE \xB7 \u{1F9F1} THE WALL":"\u{1F9F1} THE WALL",I.waveBannerTitle.textContent=`\uC810\uC218 x2 \xB7 WAVE ${s}`):(I.waveBannerKicker.textContent=i?`PRACTICE \xB7 WAVE ${s}`:`WAVE ${s}`,I.waveBannerTitle.textContent=`${e} DEF`)}function Wo(){I.resolutionCard.classList.add("hidden")}function $i(){ko=0,I.impactCard&&I.impactCard.classList.add("hidden"),I.calloutLayer&&I.calloutLayer.classList.remove("has-impact")}var mb={PURE:"#fde047",CLEAN:"#22d3ee",MISHIT:"#f59e0b",WHIFF:"#fb7185"};function gb(s=0,t=0){let e=Math.max(-1.25,Math.min(1.25,Number.isFinite(s)?s:0)),i=Math.max(-1.15,Math.min(1.15,Number.isFinite(t)?t:0)),n=Math.max(-.75,Math.min(.75,-e*.55)),r=0,o=[];for(let a=0;a<14;a+=1){let l=a/13,c=l-.5,h=n+i*c*.7+e*(c*.42+c*c*.65),u=1.1-l*2.2;o.push({x:h,y:u})}return{contactGrade:"PURE",impact:{u:n,v:r,radial:Math.abs(n),quality:94,holdMs:0,impactSpeedPxS:1100,midDwellMs:0,followThrough:.9,loftDeg:11,spinRpm:Math.round(e*1650),speedKmh:99,swingPoints:o,impactSampleIdx:6}}}function Zp(s=0){let t=I.fkTutorialCanvas;if(!t)return;let e=t.getContext("2d");if(!e)return;let i=t.width,n=t.height,r=i*.5,o=n*.49,a=45;e.clearRect(0,0,i,n);let l=e.createRadialGradient(r,o,a*.5,r,o,a*1.9);l.addColorStop(0,"rgba(34, 211, 238, 0.14)"),l.addColorStop(1,"rgba(4, 9, 20, 0)"),e.fillStyle=l,e.fillRect(0,0,i,n);let c=e.createRadialGradient(r-12,o-14,5,r,o,a);c.addColorStop(0,"#334155"),c.addColorStop(.62,"#1e293b"),c.addColorStop(1,"#090f1d"),e.save(),e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fillStyle=c,e.fill(),e.strokeStyle="rgba(226, 232, 240, 0.42)",e.lineWidth=1.5,e.stroke(),e.save(),e.beginPath(),e.arc(r,o,a-1,0,Math.PI*2),e.clip();let h=a*.36;e.strokeStyle="rgba(148, 163, 184, 0.24)",e.lineWidth=1,e.beginPath();for(let b=0;b<5;b++){let y=-Math.PI/2+b*Math.PI*2/5,M=r+Math.cos(y)*h,C=o+Math.sin(y)*h;b===0?e.moveTo(M,C):e.lineTo(M,C)}e.closePath(),e.fillStyle="rgba(148, 163, 184, 0.1)",e.fill(),e.stroke();for(let b=0;b<5;b++){let y=-Math.PI/2+b*Math.PI*2/5;e.beginPath(),e.moveTo(r+Math.cos(y)*h,o+Math.sin(y)*h),e.lineTo(r+Math.cos(y)*a,o+Math.sin(y)*a),e.stroke()}e.restore();let u=[{x:r,y:o,rad:12,color:"#fde047"},{x:r+a*.64,y:o,rad:10,color:"#22d3ee"},{x:r-a*.64,y:o,rad:10,color:"#fb923c"},{x:r,y:o+a*.66,rad:10,color:"#34d399"}];for(let b of u)e.save(),e.beginPath(),e.arc(b.x,b.y,b.rad,0,Math.PI*2),e.fillStyle=b.color,e.globalAlpha=.28,e.fill(),e.globalAlpha=.95,e.lineWidth=1.6,e.strokeStyle=b.color,e.shadowColor=b.color,e.shadowBlur=10,e.stroke(),e.beginPath(),e.arc(b.x,b.y,3.2,0,Math.PI*2),e.fillStyle="#ffffff",e.fill(),e.restore();e.save(),e.font="800 10px Pretendard, -apple-system, sans-serif",e.textAlign="center",e.textBaseline="middle",e.strokeStyle="rgba(253, 224, 71, 0.72)",e.lineWidth=1.2,e.beginPath(),e.moveTo(r,o-12),e.lineTo(r,25),e.stroke(),e.fillStyle="#fde047",e.fillText("\uC911\uC559(\uB178\uB791) \uC815\uD0C0 \uB4DC\uB77C\uC774\uBE0C",r,14),e.strokeStyle="rgba(34, 211, 238, 0.72)",e.beginPath(),e.moveTo(r+a*.64+10,o),e.lineTo(r+a+14,o),e.stroke(),e.fillStyle="#22d3ee",e.fillText("\uC6B0\uCE21\uBA74(\uC2DC\uC548)",i-34,o-8),e.fillStyle="#cffafe",e.fillText("\u21BA \uC67C\uCABD \uAC10\uC544\uCC28\uAE30",i-36,o+7),e.strokeStyle="rgba(251, 146, 60, 0.72)",e.beginPath(),e.moveTo(r-a*.64-10,o),e.lineTo(r-a-14,o),e.stroke(),e.fillStyle="#fb923c",e.fillText("\uC88C\uCE21\uBA74(\uC8FC\uD669)",34,o-8),e.fillStyle="#ffedd5",e.fillText("\u21BB \uC624\uB978\uCABD \uAC10\uC544\uCC28\uAE30",36,o+7),e.strokeStyle="rgba(52, 211, 153, 0.72)",e.beginPath(),e.moveTo(r,o+a*.66+10),e.lineTo(r,n-22),e.stroke(),e.fillStyle="#34d399",e.fillText("\uC544\uB7AB\uBA74(\uC5D0\uBA54\uB784\uB4DC) \u2B06 \uCE69\uC29B",r,n-12),e.restore();let d=s*.75%1,f={x:r+38,y:o+54},m={x:r+34,y:o-2},_={x:r+4,y:o-58},g=b=>{let y=1-b;return{x:y*y*f.x+2*y*b*m.x+b*b*_.x,y:y*y*f.y+2*y*b*m.y+b*b*_.y}};e.save(),e.setLineDash([4,4]),e.strokeStyle="rgba(34, 211, 238, 0.38)",e.lineWidth=2,e.beginPath(),e.moveTo(f.x,f.y),e.quadraticCurveTo(m.x,m.y,_.x,_.y),e.stroke(),e.setLineDash([]);let x=Math.max(.08,d);e.strokeStyle="#22d3ee",e.shadowColor="#22d3ee",e.shadowBlur=10,e.lineWidth=3,e.lineCap="round",e.beginPath();let p=16;for(let b=0;b<=p;b++){let y=g(x*b/p);b===0?e.moveTo(y.x,y.y):e.lineTo(y.x,y.y)}e.stroke();let S=g(x),v=g(Math.max(0,x-.06)),E=Math.atan2(S.y-v.y,S.x-v.x);e.fillStyle="#ffffff",e.beginPath(),e.moveTo(S.x,S.y),e.lineTo(S.x-Math.cos(E-.52)*7,S.y-Math.sin(E-.52)*7),e.lineTo(S.x-Math.cos(E+.52)*7,S.y-Math.sin(E+.52)*7),e.closePath(),e.fill(),e.restore(),e.restore()}function zp(s){let t=s?.impact;if(!t||!I.impactCard||!I.impactCanvas)return;let e=(s.contactGrade||"CLEAN").toUpperCase(),i=e.toLowerCase(),n=mb[e]||"#22d3ee";I.impactGrade.className=`impact-grade ${i}`,I.impactGrade.textContent=e==="WHIFF"?"WHIFF 0%":`${e} ${t.quality}%`,I.impSpd.textContent=String(t.speedKmh??0);let r=t.spinRpm??0;I.impSpin.textContent=`${r>0?"+":""}${r}`,I.impLoft.textContent=`${t.loftDeg??0}\xB0`,I.impTiming.textContent=`${((t.holdMs??0)/1e3).toFixed(1)}s/${t.midDwellMs??0}ms`,I.impactCard.className=`impact-card grade-${i}${Ot==="SHOT_LAB"?" shot-lab-pos":""}`,Ic(I.impactCard,"impact-pop"),I.calloutLayer&&I.calloutLayer.classList.add("has-impact"),ko=Ot==="SHOT_LAB"?0:2.6;let o=I.impactCanvas.getContext("2d");if(!o)return;let a=I.impactCanvas.width,l=Math.abs(r)>=80,c=a*.5,h=l?a*.535:a*.5,u=l?34:37;o.clearRect(0,0,a,a);let d=o.createRadialGradient(c-10,h-12,4,c,h,u);d.addColorStop(0,"#273549"),d.addColorStop(.65,"#111c2e"),d.addColorStop(1,"#070d19"),o.save(),o.beginPath(),o.arc(c,h,u,0,Math.PI*2),o.fillStyle=d,o.fill(),o.strokeStyle="rgba(148, 163, 184, 0.36)",o.lineWidth=1.25,o.stroke(),o.save(),o.beginPath(),o.arc(c,h,u-1,0,Math.PI*2),o.clip();let f=u*.36;o.strokeStyle="rgba(148, 163, 184, 0.2)",o.lineWidth=1,o.beginPath();for(let x=0;x<5;x++){let p=-Math.PI/2+x*Math.PI*2/5,S=c+Math.cos(p)*f,v=h+Math.sin(p)*f;x===0?o.moveTo(S,v):o.lineTo(S,v)}o.closePath(),o.fillStyle="rgba(148, 163, 184, 0.08)",o.fill(),o.stroke();for(let x=0;x<5;x++){let p=-Math.PI/2+x*Math.PI*2/5;o.beginPath(),o.moveTo(c+Math.cos(p)*f,h+Math.sin(p)*f),o.lineTo(c+Math.cos(p)*u,h+Math.sin(p)*u),o.stroke()}o.setLineDash([2,3]),o.strokeStyle="rgba(148, 163, 184, 0.18)",o.beginPath(),o.moveTo(c-u,h),o.lineTo(c+u,h),o.moveTo(c,h-u),o.lineTo(c,h+u),o.stroke(),o.setLineDash([]),o.restore(),o.beginPath(),o.arc(c,h,u*.45,0,Math.PI*2),o.strokeStyle="rgba(34, 211, 238, 0.38)",o.lineWidth=1.2,o.stroke();let m=Array.isArray(t.swingPoints)?t.swingPoints:[];if(m.length>=2){let x=Math.max(0,Math.min(m.length-1,t.impactSampleIdx??Math.floor(m.length/2))),p=v=>Math.max(4,Math.min(a-4,c+v*u)),S=v=>Math.max(4,Math.min(a-4,h+v*u));if(x>=1){o.save(),o.lineCap="round",o.lineJoin="round",o.strokeStyle="#38bdf8",o.shadowColor="#38bdf8",o.shadowBlur=7,o.lineWidth=2.2,o.beginPath(),o.moveTo(p(m[0].x),S(m[0].y));for(let v=1;v<=x;v++)o.lineTo(p(m[v].x),S(m[v].y));o.stroke(),o.restore()}if(x<m.length-1){o.save(),o.lineCap="round",o.lineJoin="round",o.strokeStyle=n,o.shadowColor=n,o.shadowBlur=10,o.lineWidth=2.8,o.beginPath(),o.moveTo(p(m[x].x),S(m[x].y));for(let M=x+1;M<m.length;M++)o.lineTo(p(m[M].x),S(m[M].y));o.stroke();let v=m[m.length-2],E=m[m.length-1],b=p(E.x)-p(v.x),y=S(E.y)-S(v.y);if(Math.hypot(b,y)>1.5){let M=Math.atan2(y,b),C=p(E.x),A=S(E.y);o.fillStyle=n,o.beginPath(),o.moveTo(C,A),o.lineTo(C-Math.cos(M-.55)*5.5,A-Math.sin(M-.55)*5.5),o.lineTo(C-Math.cos(M+.55)*5.5,A-Math.sin(M+.55)*5.5),o.closePath(),o.fill()}o.restore()}}let _=Math.max(7,Math.min(a-7,c+(t.u??0)*u)),g=Math.max(7,Math.min(a-7,h-(t.v??0)*u));if(o.save(),o.beginPath(),o.arc(_,g,7.5,0,Math.PI*2),o.fillStyle=n,o.globalAlpha=.28,o.fill(),o.globalAlpha=1,o.beginPath(),o.arc(_,g,4.2,0,Math.PI*2),o.fillStyle=n,o.shadowColor=n,o.shadowBlur=12,o.fill(),o.beginPath(),o.arc(_,g,1.8,0,Math.PI*2),o.fillStyle="#ffffff",o.fill(),o.restore(),l){let x=r<0,p=x?"#22d3ee":"#fb923c",S=u+6,v=-Math.PI*.78,E=-Math.PI*.22;o.save(),o.strokeStyle=p,o.fillStyle=p,o.shadowColor=p,o.shadowBlur=8,o.lineWidth=2.1,o.lineCap="round",o.beginPath(),x?o.arc(c,h,S,E,v,!0):o.arc(c,h,S,v,E,!1),o.stroke();let b=x?v:E,y=b+(x?-Math.PI*.5:Math.PI*.5),M=c+Math.cos(b)*S,C=h+Math.sin(b)*S;o.beginPath(),o.moveTo(M,C),o.lineTo(M-Math.cos(y-.55)*5.8,C-Math.sin(y-.55)*5.8),o.lineTo(M-Math.cos(y+.55)*5.8,C-Math.sin(y+.55)*5.8),o.closePath(),o.fill(),o.shadowBlur=0,o.font="800 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",o.textAlign="center",o.textBaseline="middle";let A=x?"\u21BA":"\u21BB";o.fillText(`${A} ${Math.abs(r)}rpm`,c,9.5),o.restore()}o.restore()}function Kn({variant:s,kicker:t,title:e,points:i=null,sub:n="",chips:r=[]}){I.resolutionCard.className=`resolution-card ${s}`,I.resKicker.textContent=t,I.resTitle.textContent=e,i!==null?(I.resPoints.textContent=`+${i.toLocaleString()}`,I.resPoints.classList.remove("hidden")):I.resPoints.classList.add("hidden"),n?(I.resSub.textContent=n,I.resSub.classList.remove("hidden")):I.resSub.classList.add("hidden"),I.resChips.replaceChildren();for(let o of r){let a=document.createElement("span");a.className=`bonus-chip ${o.tone||""}`.trim(),a.textContent=o.label,I.resChips.appendChild(a)}}function Kp(s,t,e=!1){let i=e?s-Lr:0;I.heartsRow.replaceChildren();for(let n=0;n<t;n++){let r=document.createElement("span");r.className="heart-icon",n<s||r.classList.add("empty"),i>0&&n===s-1&&r.classList.add("heal"),i<0&&n===s&&r.classList.add("lost"),r.textContent="\u2764\uFE0F",I.heartsRow.appendChild(r)}Lr=s}function $p(){I.heartsRow.replaceChildren();let s=document.createElement("span");s.className="infinity-badge",s.textContent="\u221E \uBB34\uD55C",I.heartsRow.appendChild(s)}function Jp(s,t,e=null){if(s.replaceChildren(),!t||t.length===0){let i=document.createElement("li");i.className="board-empty",i.textContent="\uCCAB \uAE30\uB85D\uC744 \uC138\uC6CC\uBCF4\uC138\uC694!",s.appendChild(i);return}t.forEach((i,n)=>{let r=n+1,o=document.createElement("li");o.className="board-row",r===1&&o.classList.add("top-one"),e!==null&&r===e&&o.classList.add("current-run");let a=document.createElement("span");a.className="board-rank",a.textContent=Od(r);let l=document.createElement("span");l.className="board-name",l.textContent=i.name;let c=document.createElement("span");c.className="board-meta",c.textContent=`W${i.wave}`;let h=document.createElement("span");h.className="board-score",h.textContent=i.score.toLocaleString(),o.append(a,l,c,h),s.appendChild(o)})}function kd(s){let t=pe.getSnapshot();if(I.scoreValue.textContent=t.score.toLocaleString(),Ot==="FREE_KICK")I.beatTarget.classList.add("hidden");else if(Ot==="PRACTICE")I.beatTarget.classList.remove("hidden","leading"),I.beatTarget.textContent="\u267E\uFE0F PRACTICE";else{let i=t.targetToBeat;i?(I.beatTarget.classList.remove("hidden"),i.isLeading?(I.beatTarget.classList.add("leading"),I.beatTarget.textContent=`\u{1F451} #1 +${i.diff.toLocaleString()}`):(I.beatTarget.classList.remove("leading"),I.beatTarget.textContent=i.diff===0?`TIED ${i.targetName}`:`Beat ${i.targetName} \xB7 ${i.diff.toLocaleString()}`)):I.beatTarget.classList.add("hidden")}Ot!=="FREE_KICK"&&(t.comboCount>0||t.inZone)?(I.comboPill.classList.remove("hidden"),I.comboValue.textContent=String(t.comboCount),I.comboMult.textContent=t.inZone?"ZONE x2":`x${t.comboMultiplier.toFixed(1)}`,I.comboPill.classList.toggle("zone",t.inZone)):(I.comboPill.classList.add("hidden"),I.comboPill.classList.remove("zone")),I.zoneVignette.classList.toggle("active",Ot!=="FREE_KICK"&&t.inZone&&Ft!=="TITLE"&&Ft!=="GAME_OVER"),Ot==="FREE_KICK"?(I.waveBadge.className="tele-chip tele-wave freekick",I.waveBadge.textContent="\u26BD FREE KICK"):Pi?(I.waveBadge.className="tele-chip tele-wave freekick",I.waveBadge.textContent="\u26BD FK BONUS"):Tn==="GOLDEN"?(I.waveBadge.className="tele-chip tele-wave golden",I.waveBadge.textContent=`\u2605 GOLDEN W${Ci}`):Tn==="WALL"?(I.waveBadge.className="tele-chip tele-wave wall",I.waveBadge.textContent=`WALL x2 W${Ci}`):(I.waveBadge.className="tele-chip tele-wave",I.waveBadge.textContent=`W${Ci}`);let e=s.defendersAhead;e===0?(I.defChip.classList.add("one-v-one"),I.defAhead.textContent="1v1!"):(I.defChip.classList.remove("one-v-one"),I.defAhead.textContent=String(e)),I.goalDist.textContent=`${Math.round(s.distanceToGoal)}m`,Ot==="FREE_KICK"?I.heartsRow.classList.add("hidden"):(I.heartsRow.classList.remove("hidden"),Ot==="PRACTICE"?I.heartsRow.querySelector(".infinity-badge")||$p():t.hearts!==Lr&&Kp(t.hearts,t.maxHearts,!0))}function Br(s){Pi=!1,Zi=0,Yi=0,We.timeScale=1,mi=null,Ir=0,Ve=0,wr=0,Wo(),hn(),Pe.setShotStyle(Ei),Pe.setAllowTap(!Pc());let t=wn[Ei]||wn.IMPACT_STRIKE;I.gestureStrip&&(I.gestureStrip.textContent=t.strip);let e=Fe.spawnWave(s);Ci=s,Tn=e.isSpecialWave,ni.setSpecialWave(Tn),ni.setZoneMode(pe.inZone),xe.resetRun(e.defenders),De.reset(s),$n.clearTrail(),_e.reset(),Cc(e.defenders,e.goalkeeper),Pr();let i=Fe.getLaneTelemetry(De.x,De.z);ni.setOpenAngles(i.openAngles),kd(i),Ft="WAVE_INTRO",bi=.55,Pe.setEnabled(!1),I.hudTop.classList.remove("hidden"),I.gestureStrip.classList.remove("hidden"),Vo(),pb(s,Tn,e.defenders.length),bt.playWhistle("kickoff")}function jp({strikerX:s=-2.5,distance:t=21,wallCount:e=3,bannerKicker:i="\u26A1 BONUS ROUND",bannerTitle:n="FREE KICK BONUS!",introDuration:r=.85}={}){Zi=0,Yi=0,We.timeScale=1,mi=null,Ir=0,Ve=0,wr=0,Nr=null,Wo(),hn(),$i(),Tn=null,ni.setSpecialWave(null),ni.setZoneMode(Ot!=="FREE_KICK"&&pe.inZone);let o=Fe.spawnFreeKick({strikerX:s,distance:t,wallCount:e});De.setupFreeKickSpot({x:s,distance:t,gkX:o.goalkeeper.x}),xe.resetRun(o.defenders);let a=De.getBallDribbleTarget();xe.ballBody.position.set(a.x,rt.ballRadius,a.z),xe.ballBody.velocity.set(0,0,0),xe.ballBody.angularVelocity.set(0,0,0),xe.ballBody.updateAABB(),Cc(o.defenders,o.goalkeeper),Pr(),$n.clearTrail(),_e.reset(),Pe.setShotStyle("IMPACT_STRIKE"),Pe.setAllowTap(!1),I.gestureStrip&&(I.gestureStrip.textContent="\uACF5 \uC704\uB97C \uAFB9(\uBC31\uC2A4\uC719) \u2192 \uD0C0\uC810\xB7\uC2A4\uC719\xB7\uD314\uB85C\uC2A4\uB8E8\uB85C \uD504\uB9AC\uD0A5!");let l=Fe.getLaneTelemetry(De.x,De.z);ni.setOpenAngles(l.openAngles),kd(l),Ft="WAVE_INTRO",bi=r,Pe.setEnabled(!1),I.hudTop.classList.remove("hidden"),I.gestureStrip.classList.remove("hidden"),I.waveBanner.className="wave-banner freekick",I.waveBannerKicker.textContent=i,I.waveBannerTitle.textContent=n,Vo(),bt.playWhistle("kickoff"),Ud()}function xb(s){Pi=!0,Fd=s,jp({strikerX:-2.5,distance:21,wallCount:3,bannerKicker:"\u26A1 BONUS ROUND",bannerTitle:"FREE KICK BONUS!",introDuration:.9})}function Qp(){Pi=!1;let s=Math.round((-6+Math.random()*12)*10)/10,t=Math.round((18+Math.random()*7)*10)/10,e=3;jp({strikerX:s,distance:t,wallCount:e,bannerKicker:"\u26BD FREE KICK PRACTICE",bannerTitle:`${Math.round(t)}M \xB7 WALL ${e}`,introDuration:.55})}function Nc(){bt.unlock(),Ot="FREE_KICK",Pi=!1,ts(!1),Rn(!1),Qn(!1),$i(),I.overlayTitle.classList.add("hidden"),I.overlayGameOver.classList.add("hidden"),I.shotLabTop.classList.add("hidden"),I.shotLabPanel.classList.add("hidden"),I.recordToast.classList.add("hidden"),I.hudTop.classList.remove("hidden"),I.gestureStrip.classList.remove("hidden"),I.btnHudHome.classList.remove("hidden"),I.btnWavePrev.classList.add("hidden"),I.btnWaveNext.classList.add("hidden"),pe.startNewGame(zd()),Lr=pe.maxHearts,Go=null,Qp()}function Dr(s,{announce:t=!1}={}){Ei=yr.includes(s)?s:"IMPACT_STRIKE",ub(Ei),typeof Pe<"u"&&Pe&&Pe.setShotStyle(Ei);let e=wn[Ei]||wn.IMPACT_STRIKE;for(let i of I.shotStyleBtns)i.classList.toggle("active",i.dataset.shotStyle===Ei);I.shotStyleHint&&(I.shotStyleHint.textContent=e.hint),I.gestureStrip&&(I.gestureStrip.textContent=e.strip),Ot==="SHOT_LAB"&&Ft==="DRIBBLE"&&I.shotLabTelemetry&&(I.shotLabTelemetry.textContent=`${e.shortLabel} \xB7 SWIPE TO SHOOT`),t&&Ue(e.shortLabel,"cyan",.65)}function Bc(){for(let s of I.labPosBtns)s.classList.toggle("active",Number(s.dataset.labPos)===ze.x);for(let s of I.labDistBtns)s.classList.toggle("active",Number(s.dataset.labDist)===ze.distance);for(let s of I.labDefBtns)s.classList.toggle("active",s.dataset.labDef===ze.defenderMode);I.btnLabVec&&I.btnLabVec.classList.toggle("active",!!I.toggleVectors?.checked)}function Xo(){Pi=!1,Zi=0,Yi=0,We.timeScale=1,mi=null,Ir=0,Ve=0,wr=0,Nr=null,Lc(),Wo(),hn(),ni.setSpecialWave(null),ni.setZoneMode(!1);let s=ze.defenderMode==="FREE_KICK",t=s?Fe.spawnFreeKick({strikerX:ze.x,distance:ze.distance,wallCount:3}):Fe.spawnShotLab({strikerX:ze.x,distance:ze.distance,defenderMode:ze.defenderMode});s?De.setupFreeKickSpot({x:ze.x,distance:ze.distance,gkX:t.goalkeeper.x}):De.setupShotLabSpot({x:ze.x,distance:ze.distance,gkX:Fe.getGoalkeeper().x}),xe.resetRun(t.defenders);let e=De.getBallDribbleTarget();xe.ballBody.position.set(e.x,rt.ballRadius,e.z),xe.ballBody.velocity.set(0,0,0),xe.ballBody.angularVelocity.set(0,0,0),xe.ballBody.updateAABB(),Cc(t.defenders,t.goalkeeper),Pr(),$n.clearTrail(),_e.reset();let i=Fe.getLaneTelemetry(De.x,De.z);ni.setOpenAngles(i.openAngles),Ft="DRIBBLE",Pe.setAllowTap(!s),Pe.setEnabled(!zi&&!jn),Vo();let n=wn[Ei]||wn.IMPACT_STRIKE;I.shotLabTelemetry.textContent=s?`${n.shortLabel} \xB7 \u26BD FREE KICK \xB7 SWIPE TO SHOOT`:`${n.shortLabel} \xB7 SWIPE TO SHOOT`}function tm(){bt.unlock(),Ot="SHOT_LAB",Pi=!1,ts(!1),Rn(!1),Qn(!1),$i(),I.overlayTitle.classList.add("hidden"),I.overlayGameOver.classList.add("hidden"),I.hudTop.classList.add("hidden"),I.gestureStrip.classList.add("hidden"),I.recordToast.classList.add("hidden"),I.zoneVignette.classList.remove("active"),I.shotLabTop.classList.remove("hidden"),I.shotLabPanel.classList.remove("hidden"),Dr(Ei),Bc(),Xo(),ze.defenderMode==="FREE_KICK"&&Ud()}function Dc(s=1){bt.unlock(),Ot="PRACTICE",Pi=!1,ts(!1),Rn(!1),Qn(!1),$i(),I.overlayTitle.classList.add("hidden"),I.overlayGameOver.classList.add("hidden"),I.shotLabTop.classList.add("hidden"),I.shotLabPanel.classList.add("hidden"),I.recordToast.classList.add("hidden"),I.hudTop.classList.remove("hidden"),I.gestureStrip.classList.remove("hidden"),I.btnHudHome.classList.remove("hidden"),I.btnWavePrev.classList.remove("hidden"),I.btnWaveNext.classList.remove("hidden"),I.heartsRow.classList.remove("hidden"),Dr(Ei),pe.startNewGame(zd()),Lr=pe.maxHearts,$p(),Go=null,Br(s)}function Cr(){bt.unlock(),Ot="MATCH",Pi=!1,ts(!1),Rn(!1),Qn(!1),$i();let s=zd();qp(s),I.playerNameInput.value=s,I.shotLabTop.classList.add("hidden"),I.shotLabPanel.classList.add("hidden"),I.overlayTitle.classList.add("hidden"),I.overlayGameOver.classList.add("hidden"),I.recordToast.classList.add("hidden"),I.btnHudHome.classList.add("hidden"),I.btnWavePrev.classList.add("hidden"),I.btnWaveNext.classList.add("hidden"),I.heartsRow.classList.remove("hidden"),Dr(Ei);let t=pe.startNewGame(s);Lr=t.hearts,Kp(t.hearts,t.maxHearts,!1),Go=null,Br(1)}function Fc(){Ot="MATCH",Pi=!1,Ft="TITLE",ts(!1),Rn(!1),Qn(!1),jn=!1,I.fkTutorialModal?.classList.add("hidden"),$i(),We.timeScale=1,Zi=0,Yi=0,mi=null,Pe.setEnabled(!1),Lc(),Wo(),hn(),I.recordToast.classList.add("hidden"),I.zoneVignette.classList.remove("active"),I.hudTop.classList.add("hidden"),I.btnHudHome.classList.add("hidden"),I.btnWavePrev.classList.add("hidden"),I.btnWaveNext.classList.add("hidden"),I.heartsRow.classList.remove("hidden"),I.shotLabTop.classList.add("hidden"),I.shotLabPanel.classList.add("hidden"),I.gestureStrip.classList.add("hidden"),I.overlayGameOver.classList.add("hidden"),I.overlayTitle.classList.remove("hidden"),Vo();let s=Fe.spawnShotLab({strikerX:0,distance:18,defenderMode:"NONE"});Ci=1,Tn=null,ni.setSpecialWave(null),ni.setZoneMode(!1),xe.resetRun(s.defenders),xe.ballBody.position.set(Ui.x,Ui.y,Ui.z),xe.ballBody.velocity.set(0,0,0),xe.ballBody.angularVelocity.set(0,0,0),xe.ballBody.updateAABB(),De.reset(1),$n.clearTrail(),_e.reset(),Cc(s.defenders,s.goalkeeper),Pr(),wc=0,Nd=-1;let t=Wp.getEntries();Jp(I.titleLeaderboard,t),nb(t)}function yb(){let s=pe.finalizeGame();Go=s,Pi=!1,Ft="GAME_OVER",We.timeScale=1,Zi=0,Pe.setEnabled(!1),$i(),Lc(),Wo(),hn(),Vo(),I.zoneVignette.classList.remove("active"),I.gestureStrip.classList.add("hidden"),I.overlayGameOver.classList.remove("hidden"),I.goRecordBadge.classList.toggle("hidden",!s.isNewBest),I.goScore.textContent=s.summary.score.toLocaleString(),I.goRankPill.textContent=s.rank?Od(s.rank):"TOP 10+",I.goName.textContent=s.summary.name,I.goStatWave.textContent=`W${s.summary.wave}`,I.goStatGoals.textContent=String(s.summary.goalsScored),I.goStatCombo.textContent=`${s.summary.maxCombo}x`,I.goStatLongest.textContent=`${s.summary.longestGoal.toFixed(1)}m`,Jp(I.gameoverLeaderboard,s.entries,s.rank),bt.playWhistle("fulltime")}function _b(s){if(bt.unlock(),Ft!=="DRIBBLE"||zi||jn||Pc()&&s.type!=="SHOOT")return;let t=De.triggerGesture(s,Fe);if(t.accepted){if(s.type==="TAP_TOUCH")bt.playBallTap(t.direction===0),bt.haptic(10),_e.triggerFovPunch(t.direction===0?4.2:2),t.direction===0?Ue(t.rapidForward?"BURST! \uBCFC \uC8FC\uC758":"PUSH!","cyan",.45):Ue(t.rapidSwitch?"TOK-TOK!":"TOK!","emerald",.45);else if(s.type==="CUT")bt.playWhoosh("CUT"),bt.haptic(16),_e.triggerFovPunch(3.5),t.isHeavyTouch?Ue("HEAVY TOUCH! \uBCFC\uD130\uCE58\uAC00 \uAE38\uC5C8\uC5B4\uC694!","amber",.9):Ue("TOUCH!","emerald",.65);else if(s.type==="MARSEILLE_TURN")bt.playWhoosh("MARSEILLE"),bt.haptic([18,22,20]),_e.triggerFovPunch(6.5),Ue("MARSEILLE 360\xB0!","gold",.85);else if(s.type==="PHANTOM_DRIBBLE")bt.playWhoosh("PHANTOM"),bt.haptic([16,18,16]),_e.triggerFovPunch(7.5),t.stunnedIds&&t.stunnedIds.length>0?(_e.addShake(.2),Ue("ANKLE BREAKER!","magenta",.95)):Ue("PHANTOM!","magenta",.78);else if(s.type==="SHOOT"){Ir=Fe.getLaneTelemetry(t.originPos.x,t.originPos.z).defendersAhead,Ve=Math.max(-1.25,Math.min(1.25,t.curve??0));let i=t.aimOffset??0,n=Ot!=="SHOT_LAB"&&Ot!=="FREE_KICK"&&pe.inZone,r=t.shotStyle||Ei,o=(wn[r]||wn.IMPACT_STRIKE).shortLabel,l=Math.round(i*((r==="IMPACT_STRIKE"?Ad:.23)*180/Math.PI)),c=Math.abs(Ve)<.05?"STRAIGHT":Ve>0?"RIGHT CURL":"LEFT CURL",h=`aim ${l>0?"+":""}${l}\xB0`,u=`curve ${Ve>=0?"+":""}${Ve.toFixed(2)}`;if(r==="IMPACT_STRIKE"&&t.impact){let d=t.impact,f=t.contactGrade||"CLEAN";xe.shootWithImpact(t.originPos,{speed:t.speed,loft:t.loft,curve:Ve,aimYaw:t.aimYaw,aimOffset:i,contactGrade:f,feverBoost:n,impact:d}),Fe.onShotFired(t.originPos.x,t.originPos.z,Ve,t.speed,t.aimYaw,i),zp(t);let m=`${d.spinRpm>0?"+":""}${d.spinRpm}rpm`;Nr={styleShort:o,curveText:c,aimDeg:l,aimStr:h,curveStr:u,distM:Math.round(Math.hypot(t.originPos.x,Math.max(0,t.originPos.z-rt.goalZ)))},Ot==="SHOT_LAB"&&(I.shotLabTelemetry.textContent=`${o} \xB7 ${f} ${d.quality}% \xB7 ${d.speedKmh}km/h \xB7 ${m}`),Ft="SHOT_FLIGHT",Pe.setEnabled(!1),f==="PURE"?(bt.playPureStrike(),bt.haptic([34,14,28]),_e.addShake(n?.3:.22),_e.triggerFovPunch(n?10.5:7.5),Ue(`PURE STRIKE! ${d.quality}%`,"gold",.85)):f==="MISHIT"?(bt.playMishit(),bt.haptic([18,22,14]),_e.addShake(.11),_e.triggerFovPunch(3),Ue(`MISHIT ${d.quality}%`,"amber",.72)):f==="WHIFF"?(bt.playWhiff(),bt.haptic(14),_e.addShake(.06),Ue("WHIFF!","amber",.65)):(bt.playKick(n?1:.82),bt.haptic(n?[28,18,22]:26),_e.addShake(n?.24:.14),_e.triggerFovPunch(n?9.5:5.5),Math.abs(Ve)>=.12?Ue(Ve<0?"\u2190 CURVE SHOT!":"CURVE SHOT! \u2192","amber",.75):Ue(`CLEAN ${d.quality}%`,"cyan",.65))}else xe.shootFixedPower(t.originPos,Ve,n,t.aimYaw,i),Fe.onShotFired(t.originPos.x,t.originPos.z,Ve,En,t.aimYaw,i),zp(gb(Ve,i)),Nr={styleShort:o,curveText:c,aimDeg:l,aimStr:h,curveStr:u,distM:Math.round(Math.hypot(t.originPos.x,Math.max(0,t.originPos.z-rt.goalZ)))},Ot==="SHOT_LAB"&&(I.shotLabTelemetry.textContent=`${o} \xB7 ${c} \xB7 ${h} \xB7 ${u}`),Ft="SHOT_FLIGHT",Pe.setEnabled(!1),bt.playKick(n?1:.78),bt.haptic(n?[28,18,22]:26),_e.addShake(n?.24:.14),_e.triggerFovPunch(n?9.5:5.5),Math.abs(Ve)>=.05?Ue(Ve<0?"\u2190 CURVE SHOT!":"CURVE SHOT! \u2192","amber",.75):Math.abs(l)>=3?Ue(`AIM ${l>0?"+":""}${l}\xB0!`,"cyan",.65):Ot==="SHOT_LAB"&&Ue("STRAIGHT SHOT!","cyan",.65)}}}function vb(s){let t=pe.recordDodge({skill:s.skill,perfectTiming:s.perfectTiming,closeShave:s.closeShave});bt.playComboChime(t.comboCount),Ic(I.comboPill,"pop"),t.enteredZone?(bt.playZoneStart(),ni.setZoneMode(!0),_e.triggerFovPunch(10),zs("zone"),Ue("\u26A1 ZONE MODE x2!","gold",1.15)):s.slideDodged?(s.perfectTiming?(Zi=.16,We.timeScale=.35,_e.triggerFovPunch(8),bt.haptic([20,18,28])):bt.haptic(20),Ue("SLIDE DODGED!","gold",.9)):s.perfectTiming?(Zi=.16,We.timeScale=.35,_e.triggerFovPunch(8),bt.haptic([20,18,28]),Ue(s.closeShave?`PERFECT & CLOSE! +${t.points}`:`PERFECT! +${t.points}`,"cyan",.85)):s.closeShave&&(bt.haptic(20),Ue(`CLOSE SHAVE! +${t.points}`,"emerald",.78)),t.beatRecordNow&&Ot!=="PRACTICE"&&Ot!=="FREE_KICK"&&Bd(1.65)}function em(s=null){if(Nr)return Nr;let t=s?.curve??Ve,e=s?.aimOffset??0,i=Math.round(e*(.23*180/Math.PI)),n=Math.abs(t)<.05?"STRAIGHT":t>0?"RIGHT CURL":"LEFT CURL";return{styleShort:(wn[Ei]||wn.ANGLE_CURL).shortLabel,curveText:n,aimDeg:i,aimStr:`aim ${i>0?"+":""}${i}\xB0`,curveStr:`curve ${t>=0?"+":""}${t.toFixed(2)}`,distM:Math.round(s?.distance??ze.distance)}}function Dd(s,t={}){Pe.setEnabled(!1),Zi=0,Yi=0,We.timeScale=1;let e="MISS",i="WIDE!",n="",r=.32,o="miss",a="WIDE";if(s==="blocked")bt.playBlock(),e="DEFLECTED",i="BLOCKED!",n="\uC218\uBE44\uC218\uC5D0\uAC8C \uB9C9\uD614\uC5B4\uC694",r=.35,a="BLOCKED";else if(s==="saved")bt.playSave(),e="KEEPER",i="SUPER SAVE!",n="\uACE8\uD0A4\uD37C \uC120\uBC29!",r=.35,a="SAVED";else if(s==="tackled")bt.playTackle(),t?.reason==="slide_tackle"?(e="SLIDE TACKLE",i="SLIDE TACKLED!",n="\uC2AC\uB77C\uC774\uB529 \uD0DC\uD074\uC5D0 \uAC78\uB838\uC5B4\uC694"):t?.reason==="heavy_touch"?(e="HEAVY TOUCH",i="\uBCFC\uC774 \uAE38\uC5C8\uC5B4\uC694! \uBE8F\uAE40",n="\uC9E7\uC740 \uBCFC\uD130\uCE58\uB85C \uB3CC\uD30C\uD558\uC138\uC694"):(e="DISPOSSESSED",i="TACKLED!",n="\uD0C0\uC774\uBC0D\uC744 \uB193\uCCE4\uC5B4\uC694"),r=.42,a="TACKLED";else if(s==="whiff")bt.playWhiff(),e="MISSED CONTACT",i="WHIFF! / \uD5DB\uBCFC!",n="\uACF5\uC744 \uBE57\uCCE4\uC5B4\uC694!",r=.14,a="WHIFF";else if(s==="post_miss")o="post",e="POST CLANG!!",i="SO CLOSE!",n=t.missCm?`${t.missCm}cm OFF!`:"\uACE8\uB300\uB97C \uB9DE\uACE0 \uD295\uACBC\uC5B4\uC694",r=.38,a="POST";else{let c=Math.max(1,Math.round(t.missCm||100));e=c<=90?"RAZOR CLOSE":"OFF TARGET",i=c<=90?"SO CLOSE!":"WIDE!",n=c<=90?`${c}cm OFF!`:`${(c/100).toFixed(1)}m OFF`,r=.28,a="WIDE"}if(_e.addShake(r),bt.haptic([50,28,50]),zs(s==="post_miss"?"post":"miss"),hn(),Ot==="SHOT_LAB"){let c=em();I.shotLabTelemetry.textContent=`${c.styleShort} \xB7 ${c.curveText} \xB7 ${c.aimStr} \xB7 ${c.curveStr} \xB7 ${a}`,Kn({variant:o,kicker:`SHOT LAB \xB7 ${a}`,title:i,sub:`${c.curveText} \xB7 ${n}`,chips:[{label:c.aimStr,tone:"cyan"},{label:c.curveStr,tone:"amber"},{label:`${c.distM}m`,tone:"emerald"},{label:a,tone:o==="post"?"gold":"magenta"}]}),Ft="RESOLUTION",bi=1.15,mi={kind:"RESET_SHOT_LAB"};return}if(Ot==="FREE_KICK"){Kn({variant:o,kicker:`FREE KICK \xB7 ${a}`,title:i,sub:n,chips:[{label:"NEXT SPOT",tone:"cyan"}]}),Ft="RESOLUTION",bi=1.15,mi={kind:"NEXT_FREE_KICK"};return}if(Pi){Kn({variant:o,kicker:`FREE KICK BONUS \xB7 ${a}`,title:i,sub:n,chips:[{label:"NO \u2665 LOST \xB7 NEXT WAVE",tone:"cyan"}]}),Ft="RESOLUTION",bi=1.25,mi={kind:"NEXT_WAVE",wave:Fd};return}if(Ot==="PRACTICE"){pe.comboCount=0,pe.comboMultiplier=1,pe.inZone=!1,pe.hearts=pe.maxHearts,ni.setZoneMode(!1),Kn({variant:o,kicker:e,title:i,sub:n,chips:[{label:"\u221E RETRY",tone:"cyan"}]}),Ft="RESOLUTION",bi=1,mi={kind:"RETRY_WAVE",wave:Ci};return}let l=pe.recordMiss(s.toUpperCase());ni.setZoneMode(!1),Kn({variant:o,kicker:e,title:i,sub:n,chips:l.gameOver?[{label:"GAME OVER",tone:"magenta"}]:[]}),Ft="RESOLUTION",bi=1.25,mi=l.gameOver?{kind:"GAME_OVER"}:{kind:"RETRY_WAVE",wave:pe.wave}}function Mb(s){if(Pe.setEnabled(!1),Zi=0,Ot==="SHOT_LAB"){bt.playGoalCheer(),bt.haptic([40,20,50,20,85]),_e.addShake(.42),zs("goal"),Sc(s.impactX,s.impactY,!1);let a=em(s),l=Math.round(s.distance??a.distM);I.shotLabTelemetry.textContent=`${a.styleShort} \xB7 ${a.curveText} \xB7 ${a.aimStr} \xB7 ${a.curveStr} \xB7 GOAL!`;let c=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":"GOAL!!";hn(),Kn({variant:"goal",kicker:"SHOT LAB \xB7 GOAL",title:c,sub:`${a.curveText} \xB7 ${a.aimStr} \xB7 ${a.curveStr}`,chips:[{label:a.aimStr,tone:"cyan"},{label:a.curveStr,tone:"amber"},{label:`${l}m`,tone:"emerald"},{label:"GOAL!",tone:"gold"}]}),Ft="RESOLUTION",bi=1.15,Yi=.35,We.timeScale=.55,mi={kind:"RESET_SHOT_LAB"};return}if(Ot==="FREE_KICK"){let a=pe.recordFreeKickGoal({distance:s.distance,curve:s.curve,topCorner:s.topCorner,postAndIn:s.postAndIn,contactGrade:s.contactGrade||"CLEAN"});pe.hearts=pe.maxHearts,bt.playGoalCheer(),bt.haptic([40,20,50,20,85]),_e.addShake(.42),zs("goal"),Sc(s.impactX,s.impactY,!0);let c=[{label:`${Math.round(s.distance)}M`,tone:"emerald"},...Math.abs(s.curve||0)>.2?[{label:"CURVE",tone:"amber"}]:[],...s.topCorner?[{label:"TOP CORNER!",tone:"gold"}]:[],...s.postAndIn?[{label:"POST & IN!",tone:"gold"}]:[],{label:"NEXT SPOT",tone:"cyan"}],h=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":"FREE KICK GOAL!!";hn(),Kn({variant:"goal",kicker:"FREE KICK \xB7 GOAL",title:h,points:a.points,chips:c}),Ft="RESOLUTION",bi=1.45,Yi=.4,We.timeScale=.5,mi={kind:"NEXT_FREE_KICK"};return}if(Pi){let a=Ot==="PRACTICE",l=a?null:pe.recordFreeKickGoal({distance:s.distance,curve:s.curve,topCorner:s.topCorner,postAndIn:s.postAndIn,contactGrade:s.contactGrade||"CLEAN"});bt.playGoalCheer(),bt.haptic([40,20,50,20,85]),_e.addShake(.42),zs("goal"),Sc(s.impactX,s.impactY,!0);let c=Math.round(s.distance),h=[];if(l){for(let d of l.breakdown)d.label==="FREE_KICK_BASE"?h.push({label:`FK +${d.points}`,tone:"emerald"}):d.label==="CURVE_GOAL"?h.push({label:`CURVE +${d.points}`,tone:"amber"}):d.label==="TOP_CORNER"?h.push({label:`TOP CORNER! +${d.points}`,tone:"gold"}):d.label==="POST_AND_IN"?h.push({label:`POST & IN! +${d.points}`,tone:"gold"}):d.label==="PURE_STRIKE"?h.push({label:`PURE +${d.points}`,tone:"gold"}):d.label==="LONG_RANGE"&&h.push({label:`${c}M SNIPE! +${d.points}`,tone:"gold"});l.healedHeart&&h.push({label:"+1 HEART!",tone:"gold"}),l.beatRecordNow&&(h.push({label:"NEW #1 RECORD!",tone:"gold"}),Bd(1.8))}else h.push({label:`${c}M FREE KICK`,tone:"emerald"}),Math.abs(s.curve||0)>.2&&h.push({label:"CURVE!",tone:"amber"}),s.topCorner&&h.push({label:"TOP CORNER!",tone:"gold"});let u=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":"FREE KICK GOAL!!";hn(),Kn({variant:"goal",kicker:a?"PRACTICE \xB7 FREE KICK CLEAR":"FREE KICK BONUS CLEAR",title:u,points:l?l.points:null,chips:h}),Ft="RESOLUTION",bi=1.65,Yi=.45,We.timeScale=.48,mi={kind:"NEXT_WAVE",wave:Fd};return}let t=pe.recordGoal({distance:s.distance,defendersAheadAtShot:Ir,curve:s.curve,topCorner:s.topCorner,postAndIn:s.postAndIn,isSpecialWave:Tn}),e=Ot==="PRACTICE";e&&(pe.hearts=pe.maxHearts),bt.playGoalCheer(),bt.haptic([40,20,50,20,85]),_e.addShake(.42),zs("goal"),Sc(s.impactX,s.impactY,Tn==="GOLDEN"||pe.inZone);let i=Math.round(s.distance),n=[];for(let a of t.breakdown)a.label==="GOAL_BASE"?n.push({label:`GOAL +${a.points}`,tone:"emerald"}):a.label==="DEFENDER_THREADED"?n.push({label:`${Ir} THREADED +${a.points}`,tone:"cyan"}):a.label==="LONG_RANGE"?n.push({label:`${i}M SNIPE! +${a.points}`,tone:"gold"}):a.label==="CURVE_GOAL"?n.push({label:`CURVE +${a.points}`,tone:"amber"}):a.label==="TOP_CORNER"?n.push({label:`TOP CORNER! +${a.points}`,tone:"gold"}):a.label==="POST_AND_IN"&&n.push({label:`POST & IN! +${a.points}`,tone:"gold"});t.zoneMult===2&&n.push({label:"ZONE x2!",tone:"cyan"}),t.waveMult===2&&n.push({label:"WALL x2!",tone:"magenta"}),!e&&t.healedHeart&&n.push({label:"+1 HEART!",tone:"gold"}),!e&&t.beatRecordNow&&(n.push({label:"NEW #1 RECORD!",tone:"gold"}),Bd(1.8));let r=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":i>=24?`${i}M ROCKET!`:"GOAL!!";hn(),Kn({variant:"goal",kicker:e?`PRACTICE \xB7 W${Ci} CLEAR`:`WAVE ${Ci} CLEAR`,title:r,points:t.points,sub:t.totalMultiplier>1?`MULTIPLIER x${t.totalMultiplier.toFixed(1)}`:"",chips:n}),Ft="RESOLUTION",bi=1.65,Yi=.45,We.timeScale=.48;let o=e?Ci+1:t.wave;mi=Ci%2===0?{kind:"FREE_KICK_BONUS",nextWave:o}:{kind:"NEXT_WAVE",wave:o}}function Sb(s){for(let t of s)t.type==="post"?(bt.playPostHit(),_e.addShake(.45),bt.haptic([45,25,45]),zs("post"),Ue("POST CLANG!!","gold",.9)):Ft==="SHOT_FLIGHT"&&(t.type==="goal"?Mb(t.meta):(t.type==="blocked"||t.type==="saved"||t.type==="wide"||t.type==="post_miss"||t.type==="whiff")&&Dd(t.type,t))}var We=new Xl({fixedDt:1/60,onFixedUpdate:s=>{if(!(zi||jn))if(Ft==="DRIBBLE"){let t=Fe.getGoalkeeper().x,e=Pe.getChargeState(performance.now());De.update(s,t,e.isCharging);let i=De.getState(),n=De.getBallDribbleTarget();xe.setBallDribbleTarget(n.x,n.z,s);let r=xe.getBallTransform(),o=Fe.update(s,i,!1,r.pos);for(let a of o)if(a.type==="dodged")vb(a);else if(a.type==="tackled"&&Ft==="DRIBBLE"){Dd("tackled",a);break}Pr(),xe.step(s),!Pc()&&Ot!=="SHOT_LAB"&&Ft==="DRIBBLE"&&De.z<=rt.goalZ+2.45?(wr+=s,wr>.55&&Dd("tackled")):wr=0}else if(Ft==="SHOT_FLIGHT"){let t=De.getState(),e=xe.getBallTransform();Fe.update(s,t,!0,e.pos),Pr();let i=xe.step(s);Sb(i)}else Ft==="RESOLUTION"&&xe.step(s)},onRender:s=>{let t=zi||jn,e=t?0:s;if(jn&&(Ld+=s,Zp(Ld)),!t){if(Tr+=s,Ft==="WAVE_INTRO")bi-=s,bi<=0&&(Lc(),Ft="DRIBBLE",Pe.setEnabled(!0));else if(Ft==="RESOLUTION"&&(bi-=s,bi<=0&&mi)){let h=mi;mi=null,h.kind==="FREE_KICK_BONUS"?xb(h.nextWave):h.kind==="NEXT_FREE_KICK"?Qp():h.kind==="NEXT_WAVE"?(pe.startNextWave(),Br(h.wave)):h.kind==="RETRY_WAVE"?Br(h.wave):h.kind==="GAME_OVER"?yb():h.kind==="RESET_SHOT_LAB"&&Xo()}if(Zi>0)Zi=Math.max(0,Zi-s),We.timeScale=.35;else if(Ft==="SHOT_FLIGHT"){let h=xe.getBallTransform(),u=h.pos.z<rt.goalZ+10&&h.pos.z>rt.goalZ-1.5,d=Math.abs(Ve)>.15||Ot!=="SHOT_LAB"&&Ot!=="FREE_KICK"&&pe.inZone,f=u&&d?.42:1;We.timeScale+=(f-We.timeScale)*Math.min(1,s*9)}else Ft==="RESOLUTION"&&Yi>0?(Yi=Math.max(0,Yi-s),We.timeScale+=(1-We.timeScale)*Math.min(1,s*5)):We.timeScale=1;zo>0&&(zo-=s,zo<=0&&hn()),ko>0&&(ko-=s,ko<=0&&$i()),Ec>0&&(Ec-=s,Ec<=0&&I.recordToast.classList.add("hidden"))}Tc>0&&(Tc-=s,Tc<=0&&I.toast.classList.add("hidden"));let i=xe.getBallTransform(),n=tb(i),r=De.getState(),o={...r,skillDuration:1,skillTimer:1-(r.skillProgress??0),lastCurve:Ve},a=Ft==="TITLE"||Ft==="GAME_OVER"?"TITLE":Ft==="SHOT_FLIGHT"||Ft==="RESOLUTION"&&r.hasShot?"SHOT_CAM":"DRIBBLE",l=Ot!=="SHOT_LAB"&&Ot!=="FREE_KICK"&&pe.inZone&&a!=="TITLE";if(_e.update(e,o,n,a,l),Ft==="DRIBBLE"||Ft==="WAVE_INTRO"){Oi.updateMatrixWorld();let h=i.pos,u=Bp.set(h.x,h.y,h.z).project(Oi),d=Dp.copy(Oi.position).set(1,0,0).applyQuaternion(Oi.quaternion).multiplyScalar(rt.ballRadius),f=Fp.set(h.x+d.x,h.y+d.y,h.z+d.z).project(Oi),m=Ho.clientWidth||window.innerWidth,_=Ho.clientHeight||window.innerHeight;if(u.z>=-1&&u.z<=1){let g=(u.x*.5+.5)*m,x=(-u.y*.5+.5)*_,p=(f.x*.5+.5)*m,S=(-f.y*.5+.5)*_,v=Math.max(28,Math.min(115,Math.hypot(p-g,S-x)));Pe.setBallScreenBounds({cx:g,cy:x,r:v})}}if(Ft==="TITLE"){wc+=e;let h=Math.floor(wc/Op),u=wc%Op,d=h%2===0?1:-1;h!==Nd&&($n.clearTrail(),Nd=h);let f=ob(u,d);if($n.sync(f,e,{inZone:!1,isGoldenWave:!1}),Jn){let v=Fe.getGoalkeeper(),E=0,b=!1;if(u>=1.32&&u<2.95){let y=Math.min(1,(u-1.32)/.85);E=1-Math.pow(1-y,3),u>2.55&&(E*=Math.max(0,1-(u-2.55)/.38)),b=u<2.75}Jn.sync({...v,x:-d*1.45*E,reacting:b,diveDir:-d,diveProgress:E},Tr)}Oi.updateMatrixWorld();let m=Bp.set(Ui.x,Ui.y,Ui.z).project(Oi),_=Dp.set(1,0,0).applyQuaternion(Oi.quaternion).multiplyScalar(rt.ballRadius),g=Fp.set(Ui.x+_.x,Ui.y+_.y,Ui.z+_.z).project(Oi),x=window.innerWidth,p=Math.max(1,window.innerHeight),S=null;if(m.z>=-1&&m.z<=1){let v=(m.x*.5+.5)*x,E=(-m.y*.5+.5)*p,b=(g.x*.5+.5)*x,y=(-g.y*.5+.5)*p;S={cx:v,cy:E,r:Math.hypot(b-v,y-E)}}ab(u,d,S)}else $n.sync(n,e*We.timeScale,{inZone:l,isGoldenWave:Ot!=="SHOT_LAB"&&Ot!=="FREE_KICK"&&Tn==="GOLDEN"}),QS(Tr),Rc&&rb();let c=Fe.getLaneTelemetry(De.x,De.z);Ft==="DRIBBLE"||Ft==="WAVE_INTRO"?ni.setOpenAngles(c.openAngles):Ft==="TITLE"&&ni.setOpenAngles({left:.4,center:.7,right:.4}),ni.update(e,Tr),t||ib(s),(Ot==="MATCH"||Ot==="PRACTICE"||Ot==="FREE_KICK")&&Ft!=="TITLE"&&Ft!=="GAME_OVER"&&kd(c),Pe.renderTrail(e),An.render(ki,Oi)}}),Pe=new ql(Ho,_b,{shotStyle:Ei}),im=s=>{s.preventDefault()};Ho.addEventListener("touchstart",im,{passive:!1});Ho.addEventListener("touchmove",im,{passive:!1});var bb=fb();I.playerNameInput.value=bb;I.playerNameInput.addEventListener("input",()=>{let s=I.playerNameInput.value.trim();qp(s)});I.btnStart.addEventListener("click",Cr);I.btnPractice&&I.btnPractice.addEventListener("click",()=>Dc(1));I.btnShotLab.addEventListener("click",tm);I.btnFreeKick&&I.btnFreeKick.addEventListener("click",Nc);I.btnTitleGuide&&I.btnTitleGuide.addEventListener("click",()=>{bt.unlock(),bt.haptic(10),Qn(!0)});I.btnTitleGuideClose&&I.btnTitleGuideClose.addEventListener("click",()=>Qn(!1));I.titleGuideSheet&&I.titleGuideSheet.addEventListener("click",s=>{s.target===I.titleGuideSheet&&Qn(!1)});if(I.titleTickerViewport){let s=()=>{bt.unlock(),bt.haptic(10),Rn(!0)};I.titleTickerViewport.addEventListener("click",s),I.titleTickerViewport.addEventListener("keydown",t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),s())})}I.btnTitleBoard&&I.btnTitleBoard.addEventListener("click",()=>{bt.unlock(),bt.haptic(10),Rn(!0)});I.btnTitleBoardClose&&I.btnTitleBoardClose.addEventListener("click",()=>Rn(!1));I.titleBoardSheet&&I.titleBoardSheet.addEventListener("click",s=>{s.target===I.titleBoardSheet&&Rn(!1)});I.btnShotLabHome.addEventListener("click",Fc);I.btnHudHome.addEventListener("click",Fc);I.btnWavePrev.addEventListener("click",()=>{Ot==="PRACTICE"&&(bt.unlock(),bt.haptic(12),Br(Math.max(1,Ci-1)))});I.btnWaveNext.addEventListener("click",()=>{Ot==="PRACTICE"&&(bt.unlock(),bt.haptic(12),Br(Math.min(12,Ci+1)))});I.btnRematch.addEventListener("click",Cr);I.btnHome.addEventListener("click",Fc);I.btnRestart.addEventListener("click",()=>{Ot==="FREE_KICK"?Nc():Ot==="PRACTICE"?Dc(Ci):Cr()});I.btnFkGuide&&I.btnFkGuide.addEventListener("click",()=>{bt.unlock(),bt.haptic(12),Xp()});I.btnFkStart&&I.btnFkStart.addEventListener("click",()=>{bt.unlock(),bt.haptic(14),hb()});if(I.fkTutorialModal){let s=t=>{t.stopPropagation()};I.fkTutorialModal.addEventListener("pointerdown",s),I.fkTutorialModal.addEventListener("pointermove",s),I.fkTutorialModal.addEventListener("pointerup",s),I.fkTutorialModal.addEventListener("touchstart",s,{passive:!0}),I.fkTutorialModal.addEventListener("touchmove",s,{passive:!0})}function Eb(s){let t=s?"\u{1F507}":"\u{1F50A}";I.btnMute.textContent=t,I.btnMute.classList.toggle("active",s),I.btnLabMute&&(I.btnLabMute.textContent=t,I.btnLabMute.classList.toggle("active",s))}function Hd(){let s=bt.toggleMute();Eb(s)}I.btnMute.addEventListener("click",Hd);I.btnLabMute.addEventListener("click",Hd);function ts(s){zi=!!s,I.physicsLab.classList.toggle("hidden",!zi),I.btnLab.classList.toggle("active",zi),I.btnLabPhysics&&I.btnLabPhysics.classList.toggle("active",zi),Pe.setEnabled(!zi&&!jn&&Ft==="DRIBBLE")}I.btnLab.addEventListener("click",()=>ts(!zi));I.btnLabPhysics.addEventListener("click",()=>ts(!zi));I.btnLabClose.addEventListener("click",()=>ts(!1));function qo(){Er={gravityScale:parseFloat(I.sliderGravity.value),frictionScale:parseFloat(I.sliderFriction.value),restitutionScale:parseFloat(I.sliderRestitution.value),curveScale:parseFloat(I.sliderCurve.value)},I.valGravity.textContent=`${Er.gravityScale.toFixed(2)}x`,I.valFriction.textContent=`${Er.frictionScale.toFixed(2)}x`,I.valRestitution.textContent=`${Er.restitutionScale.toFixed(2)}x`,I.valCurve.textContent=`${Er.curveScale.toFixed(2)}x`,xe.setModifiers(Er)}I.sliderGravity.addEventListener("input",qo);I.sliderFriction.addEventListener("input",qo);I.sliderRestitution.addEventListener("input",qo);I.sliderCurve.addEventListener("input",qo);I.toggleVectors.addEventListener("change",()=>{let s=!!I.toggleVectors.checked;$n.setShowVectors(s),I.btnLabVec&&I.btnLabVec.classList.toggle("active",s)});I.btnLabVec.addEventListener("click",()=>{bt.unlock(),bt.haptic(12);let s=!I.toggleVectors.checked;I.toggleVectors.checked=s,$n.setShowVectors(s),I.btnLabVec.classList.toggle("active",s)});for(let s of I.shotStyleBtns)s.addEventListener("click",()=>{bt.unlock(),bt.haptic(12),$i(),Dr(s.dataset.shotStyle,{announce:!0})});for(let s of I.labPosBtns)s.addEventListener("click",()=>{bt.unlock(),bt.haptic(12),$i(),ze.x=Number(s.dataset.labPos)||0,Bc(),Xo()});for(let s of I.labDistBtns)s.addEventListener("click",()=>{bt.unlock(),bt.haptic(12),$i(),ze.distance=Number(s.dataset.labDist)||20,Bc(),Xo()});for(let s of I.labDefBtns)s.addEventListener("click",()=>{bt.unlock(),bt.haptic(12),$i(),ze.defenderMode=s.dataset.labDef||"SWAY",ze.defenderMode==="FREE_KICK"&&Dr("IMPACT_STRIKE"),Bc(),Xo(),ze.defenderMode==="FREE_KICK"&&Ud()});I.btnLabReset.addEventListener("click",()=>{I.sliderGravity.value="1",I.sliderFriction.value="1",I.sliderRestitution.value="1",I.sliderCurve.value="1",qo(),Yp("\uBB3C\uB9AC \uC124\uC815 \uCD08\uAE30\uD654 \uC644\uB8CC",1.4)});async function Tb(){let s=Go?.summary||pe.getSnapshot(),e=`\u26BD STRIKER POV
${s.name||s.playerName||"STRIKER"} \xB7 ${s.score.toLocaleString()} PTS
Wave ${s.wave} \xB7 ${s.goalsScored}\uACE8 \xB7 Best ${s.maxCombo}x \xB7 ${Number(s.longestGoal||0).toFixed(1)}m`;try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")await navigator.clipboard.writeText(e);else throw new Error("Clipboard unavailable")}catch{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select();try{document.execCommand("copy")}catch{}document.body.removeChild(i)}Yp("\u{1F4CB} \uC810\uC218\uAC00 \uBCF5\uC0AC\uB410\uC5B4\uC694!",2)}I.btnShare.addEventListener("click",Tb);window.addEventListener("keydown",s=>{let t=s.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT"){s.key==="Enter"&&Ft==="TITLE"&&(s.preventDefault(),Cr());return}if(s.key==="Escape"&&(Ar||Rr)){Rn(!1),Qn(!1);return}s.code==="KeyL"?ts(!zi):s.code==="KeyM"?Hd():s.code==="KeyR"&&Ot==="FREE_KICK"&&Ft!=="TITLE"?Nc():s.code==="KeyR"&&Ot==="PRACTICE"&&Ft!=="TITLE"?Dc(Ci):(s.code==="KeyR"&&Ot==="MATCH"&&Ft==="GAME_OVER"||s.code==="Enter"&&Ot==="MATCH"&&(Ft==="TITLE"||Ft==="GAME_OVER"))&&Cr()});function nm(){let s=window.innerWidth,t=Math.max(1,window.innerHeight);Oi.aspect=s/t,Oi.updateProjectionMatrix(),An.setSize(s,t),An.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Pe.resize(),sb()}window.addEventListener("resize",nm);nm();Dr(Ei);var Pd=new URLSearchParams(window.location.search).get("mode");Pd==="shotlab"?tm():Pd==="practice"?Dc(1):Pd==="freekick"?Nc():Fc();We.start();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
